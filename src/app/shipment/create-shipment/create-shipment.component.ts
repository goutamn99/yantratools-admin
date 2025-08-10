import { Component } from '@angular/core';
import { WebapiService } from '../../webapi.service';
import { CommonModule } from '@angular/common';
import { NgxPaginationModule } from 'ngx-pagination';
import { Router,ActivatedRoute } from '@angular/router';
import { NgxSpinnerService } from 'ngx-spinner';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-create-shipment',
  standalone: true,
  imports: [CommonModule,FormsModule],
  templateUrl: './create-shipment.component.html',
  styleUrl: './create-shipment.component.css'
})
export class CreateShipmentComponent {
  formData:any={};
  orderData:any=[];
  token:any='';
  imageUrl:string=''
  pdfUrl:any='';
  frontUrl:any='';
  courierList:any=[];
  dimensionList:any=[];
  warehouseList:any=[];
  
  constructor(private webapiService: WebapiService,private router:Router,private activatedRoute: ActivatedRoute,private spinner:NgxSpinnerService) {
    this.imageUrl = this.webapiService.imageUrl;
    this.pdfUrl = this.webapiService.pdfUrl;
    this.frontUrl = this.webapiService.frontUrl;
  }


  ngOnInit():void{
    this.formData.split_number = 1;
    this.dimensionList = [
      {
        length:'',
        width:'',
        weight:'',
        height:''
      },
      {
        length:'',
        width:'',
        weight:'',
        height:''
      }
    ]
    this.activatedRoute.params.subscribe(params => {
      if(params['id']){
        this.getOrderbyOrderCode(this.token,params['id']);
      }
      else{
         this.router.navigate(['/']);
      }
    });

    this.getAllWarehouses(this.token);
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

  getAllWarehouses(token:any){
    this.webapiService.getAllWarehouses(token).subscribe((res: any) => {
    if(res.success){
     this.warehouseList = res.data
    }
    else{
     this.warehouseList = [];
    }
    });
  }
  changeSplit(e: any) {
    const count = Number(e.target.value); // Convert input to number
  
    if (!isNaN(count) && count > 0) {
      this.dimensionList = []; // Reset the list before pushing new objects
  
      for (let i = 0; i < count; i++) {
        this.dimensionList.push({
          length:'',
          width:'',
          weight:'',
          height:''
        });
      }
    }
  }
  

  // getCourierList(e:any){
  //   this.spinner.show();
  //  if(e.target.value == 'undefined'){
  //   this.spinner.hide();
  //    alert('Please select category');
  //    this.courierList = [];
  //  }
  //  else{
  //  this.webapiService.getCourierListByCategory(e.target.value,this.token).subscribe((res: any) => {
  //   if(res.success){
  //   this.spinner.hide();
  //     this.courierList = res.data;
  //   }
  //   else{
  //     this.courierList = [];
  //   }
  //   });
  //  }

   
  // }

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

  createShipment(data:any){
    this.spinner.show();
    data.orderId = this.orderData?.order?.code
    data.dimensionList = this.dimensionList
    
    this.webapiService.insertOrder(this.token,data).subscribe((res: any) => {
      if(res.success){
      this.spinner.hide();
      alert(res.message);
      location.href = '/unshipped';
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
