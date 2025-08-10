import { Component } from '@angular/core';
import { WebapiService } from '../webapi.service';
import { CommonModule } from '@angular/common';
import { NgxPaginationModule } from 'ngx-pagination';

@Component({
  selector: 'app-cms-sub-category',
  standalone: true,
  imports: [CommonModule,NgxPaginationModule],
  templateUrl: './cms-sub-category.component.html',
  styleUrl: './cms-sub-category.component.css'
})
export class CmsSubCategoryComponent {

  token:any='';
  subcategoryList:any;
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
   this.getAllCmsSubCategoryAdmin(this.token);

 }

 getAllCmsSubCategoryAdmin(token:any){
   this.webapiService.getAllCmsSubCategoryAdmin(token,this.filter).subscribe((res: any) => {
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

  onTableDataChange(event: any) {
    this.filter.pageNo = event;
    this.getAllCmsSubCategoryAdmin(this.token);
    this.p = event;
  }

}
