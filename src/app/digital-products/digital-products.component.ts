import { Component } from '@angular/core';
import { WebapiService } from '../webapi.service';
import { CommonModule } from '@angular/common';
import { NgxPaginationModule } from 'ngx-pagination';

@Component({
  selector: 'app-digital-products',
  standalone: true,
  imports: [CommonModule,NgxPaginationModule],
  templateUrl: './digital-products.component.html',
  styleUrl: './digital-products.component.css'
})
export class DigitalProductsComponent {

  token:any='';
  digitalList:any;
  filter:any={
    size:10,
    pageNo:1,
  }
  total:any=0;
  p=1;
  imageUrl:any='';

  constructor(private webapiService: WebapiService) {

  }

  ngOnInit():void {
    this.imageUrl = this.webapiService.imageUrl;
   this.getAllDigitalProductAdmin(this.token);

 }

 getAllDigitalProductAdmin(token:any){
   this.webapiService.getAllDigitalProductAdmin(token,this.filter).subscribe((res: any) => {
     // console.log(res,'--');
   if(res.success){
   this.digitalList = res.data
   this.total = res.total;
   }
   else{
   this.digitalList = {};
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
   this.filter.pageNo = event;
   this.getAllDigitalProductAdmin(this.token);
   this.p = event;
 }

}
