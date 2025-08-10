import { Component } from '@angular/core';
import { WebapiService } from '../webapi.service';
import { CommonModule } from '@angular/common';
import { NgxPaginationModule } from 'ngx-pagination';

@Component({
  selector: 'app-conversation',
  standalone: true,
  imports: [CommonModule,NgxPaginationModule],
  templateUrl: './conversation.component.html',
  styleUrl: './conversation.component.css'
})
export class ConversationComponent {

  token:any='';
  convList:any;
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
   this.getAllConversationAdmin(this.token);

 }

 getAllConversationAdmin(token:any){
   this.webapiService.getAllConversationAdmin(token,this.filter).subscribe((res: any) => {
     // console.log(res,'--');
   if(res.success){
   this.convList = res.data
   this.total = res.total;
   }
   else{
   this.convList = {};
   }
   });
 }

  onTableDataChange(event: any) {
    this.filter.pageNo = event;
    this.getAllConversationAdmin(this.token);
    this.p = event;
  }

  deleteConversation(id:any){
    let conf = confirm("Are you sure you want to delete this User?");

    if(conf){
      this.webapiService.deleteConvById(id,this.token).subscribe((res: any) => {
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


}
