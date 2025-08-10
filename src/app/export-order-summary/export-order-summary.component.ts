import { Component } from '@angular/core';
import { WebapiService } from '../webapi.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { NgxSpinnerService } from 'ngx-spinner';
import * as FileSaver from 'file-saver';

@Component({
  selector: 'app-export-order-summary',
  standalone: true,
  imports: [CommonModule,FormsModule],
  templateUrl: './export-order-summary.component.html',
  styleUrl: './export-order-summary.component.css'
})
export class ExportOrderSummaryComponent {
   formData:any={};
  token: any='';
  yearList:any=[];
  exportUrl:string='';
  headerData:any=[];
  rowData:any=[];//
  constructor(private webapiService: WebapiService,private spinner:NgxSpinnerService){
    this.exportUrl = this.webapiService.exportUrl;
   this.getYearListOrder();
  }

  exportData(data:any){
    this.spinner.show();
    if(!data.year){
      alert('Please Select year!!');
      this.spinner.hide();
      return;
    }
    this.webapiService.exportOrderSummaryByYear(this.token,data).subscribe((res: any) => {
      //  console.log(res,'--');
       if(res.data){
       this.spinner.hide();
       console.log(res.data[0]);
       this.headerData = res.data[0]; // First row as headers
       this.rowData = res.data.slice(1);

       }
       else{
        alert('file Not Generated');
        this.headerData = [];
        this.rowData = [];
         this.spinner.hide();

       }

    })

  }

  getYearListOrder(){
    this.webapiService.getYearListOrders(this.token).subscribe((res: any) => {
    console.log(res,'--');
    if(res.data){
      this.yearList = res.data;
    }
    else{
      this.yearList = [];
    }

    });
  }

}
