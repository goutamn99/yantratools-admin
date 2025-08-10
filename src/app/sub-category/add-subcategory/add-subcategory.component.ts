import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { WebapiService } from '../../webapi.service';
import { Router,ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-add-subcategory',
  standalone: true,
  imports: [CommonModule,FormsModule],
  templateUrl: './add-subcategory.component.html',
  styleUrl: './add-subcategory.component.css'
})
export class AddSubcategoryComponent {
  token:any='';
  categoryList:any;
  formData:any={};
  constructor(private webapiService: WebapiService,private router:Router,private activatedRoute: ActivatedRoute) {

  }

  ngOnInit():void {
    this.getAllCategories(this.token);
    this.activatedRoute.params.subscribe(params => {
      if(params['id']){
        this.getSubCategoryDetails(params['id']);
      }

    });
 }

 getSubCategoryDetails(id:any){
  this.webapiService.getSubCategorybyId(id,this.token).subscribe((res: any) => {
    if (res.success) {
       console.log(res);
       this.formData = res.data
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


saveSubCategory(data:any){
  console.log(data);
  this.webapiService.createSubCategory(this.token,data).subscribe((res: any) => {
   console.log(res,'--');
   if(res.success){
     alert(res.message);
     location.href = '/subcategories';
   }
   else{
     alert(res.msg);
   }
 });
  }
}
