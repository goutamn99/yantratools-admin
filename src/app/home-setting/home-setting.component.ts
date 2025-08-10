import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router,ActivatedRoute } from '@angular/router';
import { WebapiService } from '../webapi.service';

@Component({
  selector: 'app-home-setting',
  standalone: true,
  imports: [CommonModule,FormsModule],
  templateUrl: './home-setting.component.html',
  styleUrl: './home-setting.component.css'
})
export class HomeSettingComponent {
  token:string ='';
  sliderList:any=[];
  banner1List:any=[];
  banner2List:any=[];
  homeCatList:any=[];
  categoryList:any=[];
  brandList:any=[];
  imageUrl:any='';
  constructor(private webapiservice:WebapiService,private router:Router,private activatedRoute: ActivatedRoute){

  }

  ngOnInit():void{
    this.imageUrl = this.webapiservice.imageUrl;
   this.getAllSlider(this.token);
   this.getAllBannerOne(this.token,1);
   this.getAllBannerTwo(this.token,2);
   this.getHomeCategoryAdmin(this.token);
   this.getAllCategoriesV2(this.token);
   this.getAllBrandsV2(this.token);
  }

  getAllSlider(token:any){
    this.webapiservice.getAllSlider(token).subscribe((res: any) => {
      // console.log(res,'--');
    if(res.success){
     this.sliderList = res.data
    }
    else{
     this.sliderList = [];
    }
    });
  }
  getAllCategoriesV2(token:any){
    this.webapiservice.getAllCategoriesV2(token).subscribe((res: any) => {
      // console.log(res,'--');
    if(res.success){
     this.categoryList = res.data
    }
    else{
     this.categoryList = [];
    }
    });
  }
  getAllBrandsV2(token:any){
    this.webapiservice.getAllBrandsV2(token).subscribe((res: any) => {
      // console.log(res,'--');
    if(res.success){
     this.brandList = res.data
    }
    else{
     this.brandList = [];
    }
    });
  }

  getHomeCategoryAdmin(token:any){
    this.webapiservice.getHomeCategoryAdmin(token).subscribe((res: any) => {
      // console.log(res,'--');
    if(res.success){
     this.homeCatList = res.data
    }
    else{
     this.homeCatList = [];
    }
    });
  }

  getAllBannerOne(token:any,pos:any){
    let val = {
      pos:pos
    }
    this.webapiservice.getAllBannerByPosition(token,val).subscribe((res: any) => {
      // console.log(res,'--');
    if(res.success){
     this.banner1List = res.data
    }
    else{
     this.banner1List = [];
    }
    });
  }

  getAllBannerTwo(token:any,pos:any){
    let val = {
      pos:pos
    }
    this.webapiservice.getAllBannerByPosition(token,val).subscribe((res: any) => {
      // console.log(res,'--');
    if(res.success){
     this.banner2List = res.data
    }
    else{
     this.banner2List = [];
    }
    });
  }

  updateSliderPublished(e:any,id:any){

    let conf = confirm("Are you sure you want to update?");

    let val = {
      published: e.target.value == 1 ? 0 : 1,
      slider_id:id
    }

    if(conf){
      this.webapiservice.updateSliderKeys(val,this.token).subscribe((res: any) => {
        if(res.success){
          alert(res.msg);
          location.reload();
        }
        else{
          alert(res.msg);
        }

      });
    }

   }

   updateHomeCatPublished(e:any,id:any){

    let conf = confirm("Are you sure you want to update?");

    let val = {
      status: e.target.value == 1 ? 0 : 1,
      homecat_id:id
    }

    if(conf){
      this.webapiservice.updateHomeCatKeys(val,this.token).subscribe((res: any) => {
        if(res.success){
          alert(res.msg);
          location.reload();
        }
        else{
          alert(res.msg);
        }

      });
    }

   }

   updateBannerPublished(e:any,id:any){

    let conf = confirm("Are you sure you want to update?");

    let val = {
      published: e.target.value == 1 ? 0 : 1,
      banner_id:id
    }

    if(conf){
      this.webapiservice.updateBannerKeys(val,this.token).subscribe((res: any) => {
        if(res.success){
          alert(res.msg);
          location.reload();
        }
        else{
          alert(res.msg);
        }

      });
    }

   }

   deleteHomeCat(id:any){
    let conf = confirm("Are you sure you want to delete this Home Category?");

    if(conf){
      this.webapiservice.deleteHomeCatById(id,this.token).subscribe((res: any) => {
        // console.log(res,'--');
        if(res.success){
          alert(res.msg);
          location.reload();
        }
        else{
          alert(res.msg);
        }

      });
    }
   }
   deleteSlider(id:any){
    let conf = confirm("Are you sure you want to delete this slider?");

    if(conf){
      this.webapiservice.deleteSliderById(id,this.token).subscribe((res: any) => {
        // console.log(res,'--');
        if(res.success){
          alert(res.msg);
          location.reload();
        }
        else{
          alert(res.msg);
        }

      });
    }
   }

   deleteBanner(id:any){
    let conf = confirm("Are you sure you want to delete this banner?");

    if(conf){
      this.webapiservice.deleteBannerById(id,this.token).subscribe((res: any) => {
        // console.log(res,'--');
        if(res.success){
          alert(res.msg);
          location.reload();
        }
        else{
          alert(res.msg);
        }

      });
    }
   }
}


