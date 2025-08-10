import { Component } from '@angular/core';
import { WebapiService } from '../webapi.service';
import { CommonModule } from '@angular/common';
import { NgxPaginationModule } from 'ngx-pagination';
import { NgxSpinnerService } from 'ngx-spinner';


@Component({
  selector: 'app-model-data',
  standalone: true,
  imports: [CommonModule,NgxPaginationModule],
  templateUrl: './model-data.component.html',
  styleUrl: './model-data.component.css'
})
export class ModelDataComponent {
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
    if(this.p == 1){
      this.spinner.show();
    }
    this.imageUrl = this.webapiService.imageUrl;
   this.getAllModelCallBackAdmin(this.token);

 }

 getAllModelCallBackAdmin(token:any){
  this.webapiService.getAllModelCallBackAdmin(token,this.filter).subscribe((res: any) => {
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
   this.getAllModelCallBackAdmin(this.token);
   this.p = event;
 }

}
