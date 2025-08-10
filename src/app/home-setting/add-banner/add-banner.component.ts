import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { WebapiService } from '../../webapi.service';
import { Router,ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-add-banner',
  standalone: true,
  imports: [CommonModule,FormsModule],
  templateUrl: './add-banner.component.html',
  styleUrl: './add-banner.component.css'
})
export class AddBannerComponent {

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
        this.getBannerDetails(params['id']);
      }

    });

  }

  getBannerDetails(id:any){
    this.webapiservice.getBannerbyId(id,this.token).subscribe((res: any) => {
      console.log(res,'--');
      if(res.success){
        this.formData = res.data;
      }
    });
  }

  onImageSelected(event: any) {
    const file = event.target.files[0]; // Get the selected file
    const formData = new FormData();
    formData.append('image', file);
    formData.append('path', 'uploads/banners');
    this.uploadSliderImage(formData);

    if (file) {
      const reader = new FileReader(); // Create a FileReader

      reader.onload = () => {
        this.imagePreview = reader.result; // Read the image and store its result
      };

      reader.readAsDataURL(file); // Convert image file to a data URL for preview
    }
  }

  uploadSliderImage(data:any){
    this.webapiservice.uploadS3Images(data).subscribe((res: any) => {
      if (res.status == "ok") {
        //  console.log(res);
         this.formData.photo = `uploads/banners/${res.imageName}`;
      }
    });
  }

  saveBanner(data:any){
    // console.log(data,'--');
    this.webapiservice.createBanner(this.token,data).subscribe((res: any) => {
      // console.log(res,'--');
      if(res.success){
        alert(res.message);
        location.href = '/frontend_settings';
      }
      else{
        alert(res.msg);
      }
    });

  }
}
