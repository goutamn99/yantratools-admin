import { Component } from '@angular/core';
import { WebapiService } from '../webapi.service';
import { CommonModule } from '@angular/common';
import { NgxPaginationModule } from 'ngx-pagination';
import { NgxSpinnerService } from 'ngx-spinner';

@Component({
  selector: 'app-inhouse-products',
  standalone: true,
  imports: [CommonModule,NgxPaginationModule],
  templateUrl: './inhouse-products.component.html',
  styleUrl: './inhouse-products.component.css'
})
export class InhouseProductsComponent {

  token:any='';
  inhouseList:any;
  filter:any={
    size:10,
    pageNo:1,
    search:'',
    sort_by:'',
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
   this.getAllInhouseProductAdmin(this.token);

 }

 getAllInhouseProductAdmin(token:any){
   this.webapiService.getAllInhouseProductAdmin(token,this.filter).subscribe((res: any) => {
     // console.log(res,'--');
   if(res.success){
    this.spinner.hide();
   this.inhouseList = res.data
   this.total = res.total;
   }
   else{
    this.spinner.hide();
   this.inhouseList = {};
   }
   });
 }

 deleteProduct(id:any){
  let conf = confirm("Are you sure you want to delete this product?");

  if(conf){
    this.webapiService.deleteProductById(id,this.token).subscribe((res: any) => {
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


 updateDeal(e:any,id:any){

  let conf = confirm("Are you sure you want to update?");

  let val = {
    todays_deal: e.target.value == 1 ? 0 : 1,
    prd_id:id
  }

  if(conf){
    this.webapiService.updateProductKeys(val,this.token).subscribe((res: any) => {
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

 updatePublished(e:any,id:any){

  let conf = confirm("Are you sure you want to update?");

  let val = {
    published: e.target.value == 1 ? 0 : 1,
    prd_id:id
  }

  if(conf){
    this.webapiService.updateProductKeys(val,this.token).subscribe((res: any) => {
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
    prd_id:id
  }

  if(conf){
    this.webapiService.updateProductKeys(val,this.token).subscribe((res: any) => {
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

 updateBestselling(e:any,id:any){
  let conf = confirm("Are you sure you want to update?");

  let val = {
    is_best_selling: e.target.value == 1 ? 0 : 1,
    prd_id:id
  }

  if(conf){
    this.webapiService.updateProductKeys(val,this.token).subscribe((res: any) => {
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

 formatPrice(price: number): string {
  let formattedNumber = '';
  // Convert the number to a string with comma as thousands separator and two decimal places
  formattedNumber = price?.toLocaleString('en-IN', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
});
  // Return the formatted string with "RS." prefix
  return `${formattedNumber}`;
}

 search(e:any){
  if(e.target.value){
   this.filter.search = e.target.value;
   this.getAllInhouseProductAdmin(this.token);
  }
  else{
   this.filter.search = '';
   this.getAllInhouseProductAdmin(this.token);
  }
 }

 selectSearch(e:any){
   if(e.target.value){
    this.filter.sort_by = e.target.value;
    this.getAllInhouseProductAdmin(this.token);
   }
   else{
    this.filter.sort_by = '';
    this.getAllInhouseProductAdmin(this.token);
   }
 }


 onTableDataChange(event: any) {
  // this.spinner.show();
   this.filter.pageNo = event;
   this.getAllInhouseProductAdmin(this.token);
   this.p = event;
 }

}
