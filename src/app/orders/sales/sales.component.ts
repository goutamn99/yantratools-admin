import { Component } from '@angular/core';
import { WebapiService } from '../../webapi.service';
import { CommonModule } from '@angular/common';
import { NgxPaginationModule } from 'ngx-pagination';

@Component({
  selector: 'app-sales',
  standalone: true,
  imports: [CommonModule,NgxPaginationModule],
  templateUrl: './sales.component.html',
  styleUrl: './sales.component.css'
})
export class SalesComponent {

  token:any='';
  salesList:any;
  filter:any={
    size:10,
    pageNo:1,
    search:''
  }
  total:any=0;
  p=1;
  imageUrl:any='';

  constructor(private webapiService: WebapiService) {

  }

  ngOnInit():void {
    this.imageUrl = this.webapiService.imageUrl;
   this.getAllSalesOrderAdmin(this.token);

 }

 getAllSalesOrderAdmin(token:any){
   this.webapiService.getAllSalesOrderAdmin(token,this.filter).subscribe((res: any) => {
     // console.log(res,'--');
   if(res.success){
   this.salesList = res.data
   this.total = res.total;
   }
   else{
   this.salesList = {};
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
  return `Rs.${formattedNumber}`;
}

getStrToNumber(num:any){
   return Number(num);
}

 selectSearch(e:any){
  if(e.target.value){
   this.filter.search = e.target.value;
   this.getAllSalesOrderAdmin(this.token);
  }
  else{
   this.filter.search = '';
   this.getAllSalesOrderAdmin(this.token);
  }
}


  onTableDataChange(event: any) {
    this.filter.pageNo = event;
    this.getAllSalesOrderAdmin(this.token);
    this.p = event;
  }

}
