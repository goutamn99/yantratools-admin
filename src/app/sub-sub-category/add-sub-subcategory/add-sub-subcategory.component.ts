import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { WebapiService } from '../../webapi.service';
import { Router,ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-add-sub-subcategory',
  standalone: true,
  imports: [CommonModule,FormsModule],
  templateUrl: './add-sub-subcategory.component.html',
  styleUrl: './add-sub-subcategory.component.css'
})
export class AddSubSubcategoryComponent {

  token:any='';
  formData:any={};
  categoryList:any;
  subCategoryList:any;
  constructor(private webapiService: WebapiService,private router:Router,private activatedRoute: ActivatedRoute) {

  }

  ngOnInit():void {
    this.getAllCategories(this.token);
    this.activatedRoute.params.subscribe(params => {
      if(params['id']){
        this.getSubSubCategoryDetails(params['id']);
      }

    });
 }

 getSubSubCategoryDetails(id:any){
  this.webapiService.getSubSubCategorybyId(id,this.token).subscribe((res: any) => {
    if (res.success) {
       this.formData = res.data
       this.getSubCategoryById(res?.data?.sub_category_id);
    }
  });
}

 getAllCategories(token:any){
  this.webapiService.getAllCategories(token).subscribe((res: any) => {
    // console.log(res,'--');
  if(res.success){
   this.categoryList = res.data
  }
  else{
   this.categoryList = [];
  }
  });
}

getSubCategoryByCat(e:any){
  if(e.target.value){
    this.webapiService.getAllSubCatbyCat(e.target.value,this.token).subscribe((res: any) => {
      // console.log(res,'--');
    if(res.success){
     this.subCategoryList = res.data
    }
    else{
     this.subCategoryList = [];
    }
    });
  }
}

getSubCategoryById(e:any){
  if(e){
    this.webapiService.getSubCategorybyId(e,this.token).subscribe((res: any) => {
    if(res.success){
      this.formData.category_id = res?.data?.category_id;
      this.getSubCategoryByCatV2(res?.data?.category_id);
    }
    });
  }
}
getSubCategoryByCatV2(e:any){
  if(e){
    this.webapiService.getAllSubCatbyCat(e,this.token).subscribe((res: any) => {
      // console.log(res,'--');
    if(res.success){
     this.subCategoryList = res.data
    }
    else{
     this.subCategoryList = [];
    }
    });
  }
}

saveSubSubCategory(data:any){
  // console.log(data);
  this.webapiService.createSubSubCategory(this.token,data).subscribe((res: any) => {
   console.log(res,'--');
   if(res.success){
     alert(res.message);
     location.href = '/subsubcategories';
   }
   else{
     alert(res.msg);
   }
 });
  }
}
