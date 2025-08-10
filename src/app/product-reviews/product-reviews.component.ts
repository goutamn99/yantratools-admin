import { Component } from '@angular/core';
import { WebapiService } from '../webapi.service';
import { CommonModule } from '@angular/common';
import { NgxPaginationModule } from 'ngx-pagination';
import { NgxSpinnerService } from 'ngx-spinner';

@Component({
  selector: 'app-product-reviews',
  standalone: true,
  imports: [CommonModule,NgxPaginationModule],
  templateUrl: './product-reviews.component.html',
  styleUrl: './product-reviews.component.css'
})
export class ProductReviewsComponent {

  token:any='';
  reviewList:any;
  filter:any={
    size:10,
    pageNo:1,
    sort_by:''
  }
  total:any=0;
  p=1;
  imageUrl:any='';
  frontUrl:any='';

  constructor(private webapiService: WebapiService,private spinner:NgxSpinnerService) {

  }

  ngOnInit():void {
    this.imageUrl = this.webapiService.imageUrl;
    this.frontUrl = this.webapiService.frontUrl;
   this.getAllReviewsAdmin(this.token);

 }

 getAllReviewsAdmin(token:any){
   this.webapiService.getAllReviewsAdmin(token,this.filter).subscribe((res: any) => {
     // console.log(res,'--');
   if(res.success){
    this.spinner.hide();
   this.reviewList = res.data
   this.total = res.total;
   }
   else{
    this.spinner.hide();
   this.reviewList = [];
   }
   });
 }

  selectSearch(e:any){
    if(e.target.value){
     this.filter.sort_by = e.target.value;
     this.getAllReviewsAdmin(this.token);
    }
    else{
     this.filter.search = '';
     this.getAllReviewsAdmin(this.token);
    }
  }

  updatePublished(e:any,id:any){

    let conf = confirm("Are you sure you want to update?");

    let val = {
      status: e.target.value == 1 ? 0 : 1,
      prd_id:id
    }

    if(conf){
      this.webapiService.updateProductReviewKeys(val,this.token).subscribe((res: any) => {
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
    this.spinner.show();
    this.filter.pageNo = event;
    this.getAllReviewsAdmin(this.token);
    this.p = event;
  }

}
