import { Component } from '@angular/core';
import { WebapiService } from '../webapi.service';
import { CommonModule } from '@angular/common';
import { NgxPaginationModule } from 'ngx-pagination';
import { NgxSpinnerService } from 'ngx-spinner';

@Component({
  selector: 'app-request-callback',
  standalone: true,
  imports: [CommonModule,NgxPaginationModule],
  templateUrl: './request-callback.component.html',
  styleUrl: './request-callback.component.css'
})
export class RequestCallbackComponent {

  token:any='';
  requestList:any;
  filter:any={
    size:10,
    pageNo:1,
  }
  total:any=0;
  p=1;
  imageUrl:any='';

  constructor(private webapiService: WebapiService,private spinner:NgxSpinnerService) {

  }

  ngOnInit():void {
    this.imageUrl = this.webapiService.imageUrl;
   this.getAllReqCallBackAdmin(this.token);

 }

 getAllReqCallBackAdmin(token:any){
   this.webapiService.getAllReqCallBackAdmin(token,this.filter).subscribe((res: any) => {
     // console.log(res,'--');
   if(res.success){
    this.spinner.hide();
   this.requestList = res.data
   this.total = res.total;
   }
   else{
    this.spinner.hide();
   this.requestList = [];
   }
   });
 }


  onTableDataChange(event: any) {
    this.spinner.show();
    this.filter.pageNo = event;
    this.getAllReqCallBackAdmin(this.token);
    this.p = event;
  }

  formatDateV2(dateString:any){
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
    return `${day}/${month}/${year}`;
  }

}
