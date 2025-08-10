import { Component } from '@angular/core';
import { WebapiService } from '../webapi.service';
import { CommonModule } from '@angular/common';
import { NgxPaginationModule } from 'ngx-pagination';

@Component({
  selector: 'app-category',
  standalone: true,
  imports: [CommonModule,NgxPaginationModule],
  templateUrl: './category.component.html',
  styleUrl: './category.component.css'
})
export class CategoryComponent {

  token:any='';
  categoryList:any;
  filter:any={
    size:10,
    pageNo:1,
    search:''
  }
  total:any=0;
  p=1;
  imageUrl:any='';

  constructor(private webapiService: WebapiService) {

  }

  ngOnInit():void {
    this.imageUrl = this.webapiService.imageUrl;
   this.getAllCategorysAdmin(this.token);

 }

 getAllCategorysAdmin(token:any){
   this.webapiService.getAllCategorysAdmin(token,this.filter).subscribe((res: any) => {
     // console.log(res,'--');
   if(res.success){
   this.categoryList = res.data
   this.total = res.total;
   }
   else{
   this.categoryList = {};
   }
   });
 }

 deleteCategory(id:any){
  let conf = confirm("Are you sure you want to delete this Category?");

  if(conf){
    this.webapiService.deleteCategoryById(id,this.token).subscribe((res: any) => {
      console.log(res,'--');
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

 updateFeatured(e:any,id:any){
  let conf = confirm("Are you sure you want to update?");

  let val = {
    featured: e.target.value == 1 ? 0 : 1,
    category_id:id
  }

  if(conf){
    this.webapiService.updateFeaturedById(val,this.token).subscribe((res: any) => {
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

 search(e:any){
  if(e.target.value){
   this.filter.search = e.target.value;
   this.getAllCategorysAdmin(this.token);
  }
  else{
   this.filter.search = '';
   this.getAllCategorysAdmin(this.token);
  }
 }

 onTableDataChange(event: any) {
   this.filter.pageNo = event;
   this.getAllCategorysAdmin(this.token);
   this.p = event;
 }

}
