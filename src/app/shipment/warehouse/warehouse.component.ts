import { Component } from '@angular/core';
import { WebapiService } from '../../webapi.service';
import { CommonModule } from '@angular/common';
import { NgxPaginationModule } from 'ngx-pagination';

@Component({
  selector: 'app-warehouse',
  standalone: true,
  imports: [CommonModule,NgxPaginationModule],
  templateUrl: './warehouse.component.html',
  styleUrl: './warehouse.component.css'
})
export class WarehouseComponent {

  token:any='';
  warehouseList:any;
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
   this.getAllWarehouses(this.token);

 }

 getAllWarehouses(token:any){
   this.webapiService.viewShippingWarehouse(token,this.filter).subscribe((res: any) => {
    //  console.log(res,'--');
   if(res.success){
   this.warehouseList = res.data
   this.total = res.total;
   }
   else{
   this.warehouseList = {};
   }
   });
 }

 deleteBlog(id:any){
  let conf = confirm("Are you sure you want to delete this Warehouse?");

  if(conf){
    this.webapiService.deleteWarehouseById(id,this.token).subscribe((res: any) => {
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
    this.filter.pageNo = event;
    this.getAllWarehouses(this.token);
    this.p = event;
  }

}
