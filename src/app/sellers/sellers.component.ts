import { Component } from '@angular/core';
import { WebapiService } from '../webapi.service';
import { CommonModule } from '@angular/common';
import { NgxPaginationModule } from 'ngx-pagination';

@Component({
  selector: 'app-sellers',
  standalone: true,
  imports: [CommonModule,NgxPaginationModule],
  templateUrl: './sellers.component.html',
  styleUrl: './sellers.component.css'
})
export class SellersComponent {

  token:any='';
  sellerList:any;
  filter:any={
    size:10,
    pageNo:1,
    search:'',
    status:''
  }
  total:any=0;
  p=1;
  imageUrl:any='';


  constructor(private webapiService: WebapiService) {

  }

  ngOnInit():void {
    this.imageUrl = this.webapiService.imageUrl;
   this.getAllSellersAdmin(this.token);

 }

 getAllSellersAdmin(token:any){
   this.webapiService.getAllSellersAdmin(token,this.filter).subscribe((res: any) => {
     // console.log(res,'--');
   if(res.success){
   this.sellerList = res.data
   this.total = res.total;
   }
   else{
   this.sellerList = {};
   }
   });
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
   this.getAllSellersAdmin(this.token);
  }
  else{
   this.filter.search = '';
   this.getAllSellersAdmin(this.token);
  }
 }

 selectSearch(e:any){
  if(e.target.value){
   this.filter.status = e.target.value;
   this.getAllSellersAdmin(this.token);
  }
  else{
   this.filter.status = '';
   this.getAllSellersAdmin(this.token);
  }
}


  onTableDataChange(event: any) {
    this.filter.pageNo = event;
    this.getAllSellersAdmin(this.token);
    this.p = event;
  }


}
