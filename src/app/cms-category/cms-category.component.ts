import { Component } from '@angular/core';
import { WebapiService } from '../webapi.service';
import { CommonModule } from '@angular/common';
import { NgxPaginationModule } from 'ngx-pagination';

@Component({
  selector: 'app-cms-category',
  standalone: true,
  imports: [CommonModule,NgxPaginationModule],
  templateUrl: './cms-category.component.html',
  styleUrl: './cms-category.component.css'
})
export class CmsCategoryComponent {

  token:any='';
  categoryList:any;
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
   this.getAllCmsCategoryAdmin(this.token);

 }

 getAllCmsCategoryAdmin(token:any){
   this.webapiService.getAllCmsCategoryAdmin(token,this.filter).subscribe((res: any) => {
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

  onTableDataChange(event: any) {
    this.filter.pageNo = event;
    this.getAllCmsCategoryAdmin(this.token);
    this.p = event;
  }


}
