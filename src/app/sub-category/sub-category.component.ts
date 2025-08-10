import { Component } from '@angular/core';
import { WebapiService } from '../webapi.service';
import { CommonModule } from '@angular/common';
import { NgxPaginationModule } from 'ngx-pagination';

@Component({
  selector: 'app-sub-category',
  standalone: true,
  imports: [CommonModule,NgxPaginationModule],
  templateUrl: './sub-category.component.html',
  styleUrl: './sub-category.component.css'
})
export class SubCategoryComponent {

  token:any='';
  subcategoryList:any;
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
   this.getAllSubcatsAdmin(this.token);

 }

 getAllSubcatsAdmin(token:any){
   this.webapiService.getAllSubcatsAdmin(token,this.filter).subscribe((res: any) => {
     // console.log(res,'--');
   if(res.success){
   this.subcategoryList = res.data
   this.total = res.total;
   }
   else{
   this.subcategoryList = {};
   }
   });
 }

 search(e:any){
  if(e.target.value){
   this.filter.search = e.target.value;
   this.getAllSubcatsAdmin(this.token);
  }
  else{
   this.filter.search = '';
   this.getAllSubcatsAdmin(this.token);
  }
 }

 deleteSubcategoryById(id:any){
  let conf = confirm("Are you sure you want to delete this SubCategory?");

  if(conf){
    this.webapiService.deleteSubCategoryById(id,this.token).subscribe((res: any) => {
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
   this.getAllSubcatsAdmin(this.token);
   this.p = event;
 }

}
