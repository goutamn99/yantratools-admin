import { Component } from '@angular/core';
import { WebapiService } from '../../webapi.service';
import { CommonModule } from '@angular/common';
import { NgxPaginationModule } from 'ngx-pagination';
import { Router,ActivatedRoute } from '@angular/router';
import { NgxSpinnerService } from 'ngx-spinner';

@Component({
  selector: 'app-details',
  standalone: true,
  imports: [CommonModule,NgxPaginationModule],
  templateUrl: './details.component.html',
  styleUrl: './details.component.css'
})
export class DetailsComponent {

  orderData:any=[];
  token:any='';
  imageUrl:string=''
  pdfUrl:any='';
  frontUrl:any=''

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

  updateRead(id:any){
    let val = {
      viewed: 1,
      ord_id:id
    }
      this.webapiService.updateOrderKeys(val,this.token).subscribe((res: any) => {
      });

   }


  getOrderbyOrderCode(token:any,id:any){
    this.webapiService.getOrderbyOrderCode(token,{code:id}).subscribe((res: any) => {
      console.log(res.data,'--');
    if(res.success){
      if(res.data){
        this.updateRead(res?.data?.order?.ord_id);
        this.orderData = res?.data
      }

    }
    else{
    this.orderData = [];
    }
    });
  }

  formatMongoDate(dateString:any) {
    const date = new Date(dateString);

  // Convert to IST (UTC + 5:30)
  const istOffset = 5.5 * 60 * 60 * 1000; // Offset in milliseconds
  const istDate = new Date(date.getTime() - istOffset);

  // Format the date parts
  const day = String(istDate.getDate()).padStart(2, '0');
  const month = String(istDate.getMonth() + 1).padStart(2, '0'); // Months are 0-based
  const year = istDate.getFullYear();
  const hours = String(istDate.getHours()).padStart(2, '0');
  const minutes = String(istDate.getMinutes()).padStart(2, '0');

  // Return formatted string
  return `${day}/${month}/${year}, ${hours}:${minutes}`;

  }

  changePaymentStatus(e:any){
  //  console.log(e.target.value);
   let val = {
    value: e.target.value,
    idtoupdate:this.orderData?.order.ord_id
   }

   this.webapiService.updateOrderPaymentStatus(this.token,val).subscribe((res: any) => {
    // console.log(res,'--');
  if(res.success){
    alert(res.msg);
    location.reload();
  }
  else{
    alert(res.msg);
  }
  });
}


changePaymentMode(e:any){
  //  console.log(e.target.value);
   let val = {
    value: e.target.value,
    idtoupdate:this.orderData?.order.ord_id
   }

   this.webapiService.updateOrderPaymentMode(this.token,val).subscribe((res: any) => {
    // console.log(res,'--');
  if(res.success){
    alert(res.msg);
    location.reload();
  }
  else{
    alert(res.msg);
  }
  });
}

  changeDeliveryStatus(e:any) {
  //  console.log(e.target.value);
   let val = {
    value: e.target.value,
    idtoupdate:this.orderData?.order.ord_id
   }

   this.webapiService.updateOrderDeliveryStatus(this.token,val).subscribe((res: any) => {
    // console.log(res,'--');
    if(res.success){
      alert(res.msg);
      location.reload();
    }
    else{
      alert(res.msg);
    }
  });

  }

  generateInvoice(code:any){
   this.spinner.show();
    let val={
      code
    }
    this.webapiService.generateCustomerInvoice(this.token,val).subscribe((res: any) => {
      // console.log(res,'--');
       if(res.success){
        this.spinner.hide();
        let path = `${this.pdfUrl}${res.path}`;
        window.open(path,'_blank');
       }
       else{
        this.spinner.hide();
        console.log('pdf not genrated');

       }
    });
  }

  formatPrice(price: number): string {
    // Convert the number to a string with comma as thousands separator and two decimal places
    const formattedNumber = price.toLocaleString('en-IN', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    });

    // Return the formatted string with "RS." prefix
    return `Rs.${formattedNumber}`;
}

stringToNumber(number: number){
  return Number(number);
}

sumOfPrices(data:any,key:any){
  let sum = 0;
  for (const val of data) {

    if(key == 'price'){
      sum += Number(val?.price);
    }
    else if(key == 'tax'){
      sum += Number(val?.tax);
    }
    else if(key == 'shipping'){
      sum += Number(val?.shipping_cost);
    }

  }

  return sum;
}

}
