import { Component } from '@angular/core';
import { WebapiService } from '../webapi.service';
import { CommonModule } from '@angular/common';
import { NgxPaginationModule } from 'ngx-pagination';
import { NgxSpinnerService } from 'ngx-spinner';

@Component({
  selector: 'app-product-questions',
  standalone: true,
  imports: [CommonModule,NgxPaginationModule],
  templateUrl: './product-questions.component.html',
  styleUrl: './product-questions.component.css'
})
export class ProductQuestionsComponent {

  token:any='';
  quesList:any;
  filter:any={
    size:10,
    pageNo:1,
  }
  total:any=0;
  p=1;
  imageUrl:any='';
  frontUrl:any=''

  constructor(private webapiService: WebapiService,private spinner:NgxSpinnerService) {

  }

  ngOnInit():void {
    this.frontUrl = this.webapiService.frontUrl;
    this.imageUrl = this.webapiService.imageUrl;
   this.getAllQuestionsAdmin(this.token);

 }

 getAllQuestionsAdmin(token:any){
   this.webapiService.getAllQuestionsAdmin(token,this.filter).subscribe((res: any) => {
     // console.log(res,'--');
   if(res.success){
    this.spinner.hide();
   this.quesList = res.data
   this.total = res.total;
   }
   else{
    this.spinner.hide();
   this.quesList = [];
   }
   });
 }

 deleteQuestion(id:any){
  let conf = confirm("Are you sure you want to delete this Question?");

  if(conf){
    this.webapiService.deleteProductQuestionById(id,this.token).subscribe((res: any) => {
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

 updatePublished(e:any,id:any){

  let conf = confirm("Are you sure you want to update?");

  let val = {
    status: e.target.value == 1 ? 0 : 1,
    prd_id:id
  }

  if(conf){
    this.webapiService.updateProductQuestionKeys(val,this.token).subscribe((res: any) => {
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
    this.getAllQuestionsAdmin(this.token);
    this.p = event;
  }

}
