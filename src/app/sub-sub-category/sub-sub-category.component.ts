import { Component } from '@angular/core';
import { WebapiService } from '../webapi.service';
import { CommonModule } from '@angular/common';
import { NgxPaginationModule } from 'ngx-pagination';


@Component({
  selector: 'app-sub-sub-category',
  standalone: true,
  imports: [CommonModule,NgxPaginationModule],
  templateUrl: './sub-sub-category.component.html',
  styleUrl: './sub-sub-category.component.css'
})
export class SubSubCategoryComponent {
  token:any='';
  subsubcategoryList:any;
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
   this.getAllSubSubcatsAdmin(this.token);

 }

 getAllSubSubcatsAdmin(token:any){
   this.webapiService.getAllSubSubcatsAdmin(token,this.filter).subscribe((res: any) => {
     // console.log(res,'--');
   if(res.success){
   this.subsubcategoryList = res.data
   this.total = res.total;
   }
   else{
   this.subsubcategoryList = {};
   }
   });
 }

 search(e:any){
  if(e.target.value){
   this.filter.search = e.target.value;
   this.getAllSubSubcatsAdmin(this.token);
  }
  else{
   this.filter.search = '';
   this.getAllSubSubcatsAdmin(this.token);
  }
 }

 deleteSubSubCategory(id:any){
  let conf = confirm("Are you sure you want to delete this SubCategory?");

  if(conf){
    this.webapiService.deleteSubSubCategoryById(id,this.token).subscribe((res: any) => {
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

 onTableDataChange(event: any) {
   this.filter.pageNo = event;
   this.getAllSubSubcatsAdmin(this.token);
   this.p = event;
 }

}
