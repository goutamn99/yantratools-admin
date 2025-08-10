import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { WebapiService } from '../../webapi.service';
import { Router,ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-add-category',
  standalone: true,
  imports: [CommonModule,FormsModule],
  templateUrl: './add-category.component.html',
  styleUrl: './add-category.component.css'
})
export class AddCategoryComponent {

  formData:any = {};
  imageUrl:string =''
  imagePreview: string | ArrayBuffer | null = null;
  iconPreview: string | ArrayBuffer | null = null;
  token:string ='';


  constructor(private webapiservice:WebapiService,private router:Router,private activatedRoute: ActivatedRoute){

    this.imageUrl = this.webapiservice.imageUrl;
  }

  ngOnInit():void{
    this.activatedRoute.params.subscribe(params => {
      if(params['id']){
        this.getCategoryDetails(params['id']);
      }

    });
  }

  getCategoryDetails(id:any){
    this.webapiservice.getCategorybyId(id,this.token).subscribe((res: any) => {
      if (res.success) {
         console.log(res);
         this.formData = res.data
      }
    });
  }

  onImageSelected(event: any) {
    const file = event.target.files[0]; // Get the selected file
    const formData = new FormData();
    formData.append('image', file);
    formData.append('path', 'uploads/categories/banner');
    this.uploadCatImage(formData);

    if (file) {
      const reader = new FileReader(); // Create a FileReader

      reader.onload = () => {
        this.imagePreview = reader.result; // Read the image and store its result
      };

      reader.readAsDataURL(file); // Convert image file to a data URL for preview
    }
  }

  onIconSelected(event: any) {
    const file = event.target.files[0]; // Get the selected file
    const formData = new FormData();
    formData.append('image', file);
    formData.append('path', 'uploads/categories/icon');
    this.uploadCatIcon(formData);

    if (file) {
      const reader = new FileReader(); // Create a FileReader

      reader.onload = () => {
        this.imagePreview = reader.result; // Read the image and store its result
      };

      reader.readAsDataURL(file); // Convert image file to a data URL for preview
    }
  }

  uploadCatImage(data:any){
    this.webapiservice.uploadS3Images(data).subscribe((res: any) => {
      if (res.status == "ok") {
        //  console.log(res);
         this.formData.banner = `uploads/categories/banner/${res.imageName}`;
      }
    });
  }

    uploadCatIcon(data:any){
    this.webapiservice.uploadS3Images(data).subscribe((res: any) => {
      if (res.status == "ok") {
        //  console.log(res);
         this.formData.icon = `uploads/categories/icon/${res.imageName}`;
      }
    });
  }

  saveCategory(data:any){
    console.log(data);
   this.webapiservice.createCategory(this.token,data).subscribe((res: any) => {
    // console.log(res,'--');
    if(res.success){
      alert(res.message);
      location.href = '/categories';
    }
    else{
      alert(res.msg);
    }
  });

  }


}
