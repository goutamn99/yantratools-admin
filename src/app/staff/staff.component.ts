import { Component } from '@angular/core';
import { WebapiService } from '../webapi.service';
import { CommonModule } from '@angular/common';
import { NgxPaginationModule } from 'ngx-pagination';

@Component({
  selector: 'app-staff',
  standalone: true,
  imports: [CommonModule,NgxPaginationModule],
  templateUrl: './staff.component.html',
  styleUrl: './staff.component.css'
})
export class StaffComponent {

  token:any='';
  requestList:any;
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
   this.getAllStaffAdmin(this.token);

 }

 getAllStaffAdmin(token:any){
  this.webapiService.getAllStaffAdmin(token,this.filter).subscribe((res: any) => {
    // console.log(res,'--');
  if(res.success){
  this.requestList = res.data
  this.total = res.total;
  }
  else{
  this.requestList = [];
  }
  });
}

deleteStaff(id:any){
  let conf = confirm("Are you sure you want to delete this Staff?");

  if(conf){
    this.webapiService.deleteStaffById(id,this.token).subscribe((res: any) => {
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
   this.getAllStaffAdmin(this.token);
   this.p = event;
 }

}
