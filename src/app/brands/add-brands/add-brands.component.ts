import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { WebapiService } from '../../webapi.service';
import { Router,ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-add-brands',
  standalone: true,
  imports: [CommonModule,FormsModule],
  templateUrl: './add-brands.component.html',
  styleUrl: './add-brands.component.css'
})
export class AddBrandsComponent {
  formData:any = {};
  imageUrl:string =''
  imagePreview: string | ArrayBuffer | null = null;
  token:string ='';

  constructor(private webapiservice:WebapiService,private router:Router,private activatedRoute: ActivatedRoute){
    this.imageUrl = this.webapiservice.imageUrl;
  }

  ngOnInit():void{
    this.activatedRoute.params.subscribe(params => {
      if(params['id']){
        this.getBrandDetails(params['id']);
      }

    });

  }

  getBrandDetails(id:any){
    this.webapiservice.getBrandbyId(id,this.token).subscribe((res: any) => {
      console.log(res,'--');
      if(res.success){
        this.formData = res.data;
      }
    });
  }

  onFileSelectedV2(event: any) {
    const file = event.target.files[0]; // Get the selected file
    const formData = new FormData();
    formData.append('image', file);
    formData.append('path', 'uploads/brands');
    this.uploadBrandsImage(formData);

    if (file) {
      const reader = new FileReader(); // Create a FileReader

      reader.onload = () => {
        this.imagePreview = reader.result; // Read the image and store its result
      };

      reader.readAsDataURL(file); // Convert image file to a data URL for preview
    }
  }

  uploadBrandsImage(data:any){
    this.webapiservice.uploadS3Images(data).subscribe((res: any) => {
      if (res.status == "ok") {
        //  console.log(res);
         this.formData.logo = `uploads/brands/${res.imageName}`;
      }
    });
  }

  saveBrand(data:any){
  //  console.log(data);
   this.webapiservice.createBrands(this.token,data).subscribe((res: any) => {
    console.log(res,'--');
    if(res.success){
      alert(res.message);
      location.href = '/brands';
    }
    else{
      alert(res.msg);
    }
  });

  }

}
