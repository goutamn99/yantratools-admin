import { Component } from '@angular/core';
import { WebapiService } from '../webapi.service';
import { CommonModule } from '@angular/common';
import { NgxPaginationModule } from 'ngx-pagination';

@Component({
  selector: 'app-cms-sub-sub-category',
  standalone: true,
  imports: [CommonModule,NgxPaginationModule],
  templateUrl: './cms-sub-sub-category.component.html',
  styleUrl: './cms-sub-sub-category.component.css'
})
export class CmsSubSubCategoryComponent {

  token:any='';
  subsubcategoryList:any;
  filter:any={
    size:10,
    pageNo:1,
  }
  total:any=0;
  p=1;
  imageUrl:any='';

  constructor(private webapiService: WebapiService) {

  }

  ngOnInit():void {
    this.imageUrl = this.webapiService.imageUrl;
   this.getAllCmsSubSubCategoryAdmin(this.token);

 }

 getAllCmsSubSubCategoryAdmin(token:any){
   this.webapiService.getAllCmsSubSubCategoryAdmin(token,this.filter).subscribe((res: any) => {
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

  onTableDataChange(event: any) {
    this.filter.pageNo = event;
    this.getAllCmsSubSubCategoryAdmin(this.token);
    this.p = event;
  }

}
