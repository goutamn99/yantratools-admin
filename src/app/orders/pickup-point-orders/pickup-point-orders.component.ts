import { Component } from '@angular/core';
import { WebapiService } from '../../webapi.service';
import { CommonModule } from '@angular/common';
import { NgxPaginationModule } from 'ngx-pagination';
import { NgxSpinnerService } from 'ngx-spinner';

@Component({
  selector: 'app-pickup-point-orders',
  standalone: true,
  imports: [CommonModule,NgxPaginationModule],
  templateUrl: './pickup-point-orders.component.html',
  styleUrl: './pickup-point-orders.component.css'
})
export class PickupPointOrdersComponent {

  token:any='';
  ordersList:any;
  filter:any={
    size:10,
    pageNo:1,
    payment_type:'',
    delivery_type:'',
    search:''
  }
  total:any=0;
  p=1;
  imageUrl:any='';

  constructor(private webapiService: WebapiService,private spinner:NgxSpinnerService) {

  }

  ngOnInit():void {
    this.imageUrl = this.webapiService.imageUrl;
   this.getAllPickupPointOrdersAdmin(this.token);

 }

 getAllPickupPointOrdersAdmin(token:any){
   this.webapiService.getAllPickupPointOrdersAdmin(token,this.filter).subscribe((res: any) => {
     // console.log(res,'--');
   if(res.success){
    this.spinner.hide();
   this.ordersList = res.data
   this.total = res.total;
   }
   else{
    this.spinner.hide();
   this.ordersList = [];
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

  onTableDataChange(event: any) {
    this.spinner.show();
    this.filter.pageNo = event;
    this.getAllPickupPointOrdersAdmin(this.token);
    this.p = event;
  }

}
