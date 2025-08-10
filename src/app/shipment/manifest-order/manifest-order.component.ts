import { Component } from '@angular/core';
import { WebapiService } from '../../webapi.service';
import { CommonModule } from '@angular/common';
import { NgxPaginationModule } from 'ngx-pagination';
import { Router,ActivatedRoute } from '@angular/router';
import { NgxSpinnerService } from 'ngx-spinner';
import { FormsModule } from '@angular/forms';


@Component({
  selector: 'app-manifest-order',
  standalone: true,
  imports: [CommonModule,FormsModule],
  templateUrl: './manifest-order.component.html',
  styleUrl: './manifest-order.component.css'
})
export class ManifestOrderComponent {

  formData:any={};
  orderData:any=[];
  token:any='';
  imageUrl:string=''
  pdfUrl:any='';
  frontUrl:any='';
  courierList:any=[];
  
  constructor(private webapiService: WebapiService,private router:Router,private activatedRoute: ActivatedRoute,private spinner:NgxSpinnerService) {
    this.imageUrl = this.webapiService.imageUrl;
    this.pdfUrl = this.webapiService.pdfUrl;
    this.frontUrl = this.webapiService.frontUrl;
  }


  ngOnInit():void{
    this.activatedRoute.params.subscribe(params => {
      if(params['id']){
        this.getOrderbyOrderCode(this.token,params['id']);
      }
      else{
         this.router.navigate(['/']);
      }
    });
  }

  getOrderbyOrderCode(token:any,id:any){
    this.webapiService.getOrderbyOrderCode(token,{code:id}).subscribe((res: any) => {
    if(res.success){
      if(res.data){
        this.orderData = res?.data
      }

    }
    else{
    this.orderData = [];
    }
    });
  }

  getShippingRates(e:any){
    this.spinner.show();
   if(e.target.value == 'undefined'){
    this.spinner.hide();
     alert('Please select category');
     this.courierList = [];
   }
   else{
    let val = {
      system_order_id:this.orderData?.order?.shipping_order_id,
      shipment_category: e.target.value,

    }
   this.webapiService.getShippingRates(this.token,val).subscribe((res: any) => {
    if(res.success){
    this.spinner.hide();
      this.courierList = res.data;
    }
    else{
      this.courierList = [];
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

  manifestShipment(data:any){
    this.spinner.show();
    data.system_order_id = this.orderData?.order?.shipping_order_id;
    data.order_id = this.orderData?.order?.ord_id;
    this.webapiService.manifestSingleOrder(this.token,data).subscribe((res: any) => {
      if(res.success){
      this.spinner.hide();
      alert(res.message);
      }
      else{
      this.spinner.hide();
      alert(res.message);
      }
      },(error:any)=>{
        this.spinner.hide();
        alert(error.error?.message);
      });
  }


}
