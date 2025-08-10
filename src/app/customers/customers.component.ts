import { Component } from '@angular/core';
import { WebapiService } from '../webapi.service';
import { CommonModule } from '@angular/common';
import { NgxPaginationModule } from 'ngx-pagination';
import { NgxSpinnerService } from 'ngx-spinner';

@Component({
  selector: 'app-customers',
  standalone: true,
  imports:[CommonModule,NgxPaginationModule],
  templateUrl: './customers.component.html',
  styleUrl: './customers.component.css'
})
export class CustomersComponent {

  token:any='';
  customerList:any;
  filter:any={
    size:10,
    pageNo:1,
    search:'',
  }
  total:any=0;
  p=1;
  imageUrl:any='';


  constructor(private webapiService: WebapiService,private spinner:NgxSpinnerService) {

  }

  ngOnInit():void {
    this.imageUrl = this.webapiService.imageUrl;
   this.getAllCustomersAdmin(this.token);

 }

 getAllCustomersAdmin(token:any){
   this.webapiService.getAllCustomersAdmin(token,this.filter).subscribe((res: any) => {
     // console.log(res,'--');
   if(res.success){
    this.spinner.hide();
   this.customerList = res.data
   this.total = res.total;
   }
   else{
    this.spinner.hide();
   this.customerList = [];
   }
   });
 }

 search(e:any){
  if(e.target.value){
   this.filter.search = e.target.value;
   this.getAllCustomersAdmin(this.token);
  }
  else{
   this.filter.search = '';
   this.getAllCustomersAdmin(this.token);
  }
 }

 deleteUser(id:any){
  let conf = confirm("Are you sure you want to delete this User?");

  if(conf){
    this.webapiService.deleteUserById(id,this.token).subscribe((res: any) => {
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
 }

  onTableDataChange(event: any) {
    this.spinner.show();
    this.filter.pageNo = event;
    this.getAllCustomersAdmin(this.token);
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
