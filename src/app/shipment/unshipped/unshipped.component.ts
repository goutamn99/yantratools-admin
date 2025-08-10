import { Component,ViewChild,ElementRef } from '@angular/core';
import { WebapiService } from '../../webapi.service';
import { CommonModule } from '@angular/common';
import { NgxPaginationModule } from 'ngx-pagination';
import { NgxSpinnerService } from 'ngx-spinner';
import * as FileSaver from 'file-saver';

@Component({
  selector: 'app-unshipped',
  standalone: true,
  imports: [CommonModule,NgxPaginationModule],
  templateUrl: './unshipped.component.html',
  styleUrl: './unshipped.component.css'
})
export class UnshippedComponent {

   @ViewChild('startDate') startDateInput!: ElementRef;
    @ViewChild('endDate') endDateInput!: ElementRef;
    token:any='';
    ordersList:any;
    filter:any={
      size:10,
      pageNo:1,
      payment_type:'',
      delivery_type:'',
      search:'',
      startDate:'',
      endDate:'',
    }
    total:any=0;
    p=1;
    imageUrl:any='';
    pdfUrl:any=''
  
  
    constructor(private webapiService: WebapiService,private spinner:NgxSpinnerService) {
  
    }
  
    ngOnInit():void {
  
      if(sessionStorage.getItem('filterStartDate') && sessionStorage.getItem('filterEndDate')){
        this.filter.startDate = sessionStorage.getItem('filterStartDate');
        this.filter.endDate = sessionStorage.getItem('filterEndDate');
      }
  
      this.imageUrl = this.webapiService.imageUrl;
      this.pdfUrl = this.webapiService.pdfUrl;
     this.getAllOrdersAdmin(this.token);
  
   }
  
   ngAfterViewInit(): void {
    if(sessionStorage.getItem('filterStartDate') && sessionStorage.getItem('filterEndDate')){
      this.startDateInput.nativeElement.value = sessionStorage.getItem('filterStartDate');
      this.endDateInput.nativeElement.value = sessionStorage.getItem('filterEndDate');
      
    }
  }
  
   getAllOrdersAdmin(token:any){
     this.webapiService.getAllUnshippedOrdersAdmin(token,this.filter).subscribe((res: any) => {
      //  console.log(res.data,'--');
     if(res.success){
      this.spinner.hide();
     this.ordersList = res.data
     this.total = res.total;
     }
     else{
      this.spinner.hide();
     this.ordersList = {};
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
  
    selectSearch(e:any){
      if(e.target.value){
       this.filter.search = e.target.value;
       this.getAllOrdersAdmin(this.token);
      }
      else{
       this.filter.search = '';
       this.getAllOrdersAdmin(this.token);
      }
    }
  
    onSelectPayment(e:any){
     if(e.target.value){
      this.filter.payment_type = e.target.value;
      this.getAllOrdersAdmin(this.token);
     }
    }
  
    onSelectDelivery(e:any){
      if(e.target.value){
        this.filter.delivery_type = e.target.value;
        this.getAllOrdersAdmin(this.token);
       }
    }
  
  
   getStartDate(e:any){
    if(e.target.value){
      this.filter.startDate = e.target.value;
     }
     else{
      this.filter.startDate = '';
     }
     this.checkAndFetchOrders();
   }
  
   getEndDate(e:any){
    if(e.target.value){
      this.filter.endDate = e.target.value;
     }
     else{
      this.filter.endDate = '';
     }
     this.checkAndFetchOrders();
   }
  
   checkAndFetchOrders() {
    if (this.filter.startDate && this.filter.endDate) {
      const startDate = new Date(this.filter.startDate);
      const endDate = new Date(this.filter.endDate);
  
      // Calculate the difference in days
      const timeDifference = Math.abs(endDate.getTime() - startDate.getTime());
      const dayDifference = timeDifference / (1000 * 3600 * 24);
  
      if (dayDifference <= 60) {
        this.getAllOrdersAdmin(this.token);
        sessionStorage.setItem('filterStartDate',this.filter.startDate );
        sessionStorage.setItem('filterEndDate',this.filter.endDate );
      } else {
        alert("Date range should not exceed 60 days.");
      }
    }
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
  
    generateAWB(ord_id:any,shpId:any,type:any){
      let confm = confirm("Are you sure you want to generate AWB?");
      if(confm){
        let val = {
          "shipment_data_id":type,
          "system_order_id":shpId,
          "order_id":ord_id
        }
    
        this.webapiService.getShipmentDataById(this.token,val).subscribe((res: any) => {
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
    cancelOrder(ord_id:any,awbId:any){
      if(!awbId){
    alert('AWB not genrate yet!!');
      }
      else{
        let confm = confirm("Are you sure you want to Cancel Order?");
        if(confm){
          let val = {
            "order_id":ord_id,
            "awbs":[
                awbId
            ]
          }
          this.webapiService.cancelOrder(this.token,val).subscribe((res: any) => {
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
  
    }
  
    generateLabel(ord_id: any, shpId: any, type: any) {
      let confm = confirm("Are you sure you want to generate Label?");
      if(confm){
        let val = {
          "shipment_data_id": type,
          "system_order_id": shpId,
          "order_id": ord_id
        };
      
        this.webapiService.getShipmentDataByIdV2(this.token, val).subscribe(
          (res: ArrayBuffer) => {
            // Create a Blob for PDF
            const blob = new Blob([res], { type: 'application/pdf' });
      
            // Open PDF in a new tab
            const fileURL = URL.createObjectURL(blob);
            window.open(fileURL, '_blank');
      
            // Optional: Save as file
            FileSaver.saveAs(blob, `Label_${shpId}.pdf`);
          },
          (error: any) => {
            this.spinner.hide();
            alert(error.error?.message || "Failed to generate label");
          }
        );
      }
      
    }
  
    updateUnread(id:any){
  
      let conf = confirm("Are you sure you want to update?");
  
      let val = {
        viewed: 0,
        ord_id:id
      }
  
      if(conf){
        this.webapiService.updateOrderKeys(val,this.token).subscribe((res: any) => {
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
  
     deleteOrder(id:any){
      let conf = confirm("Are you sure you want to delete this Order?");
  
      if(conf){
        this.webapiService.deleteOrderById(id,this.token).subscribe((res: any) => {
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
  
    onTableDataChange(event: any) {
      this.spinner.show();
      this.filter.pageNo = event;
      this.getAllOrdersAdmin(this.token);
      this.p = event;
    }

}
