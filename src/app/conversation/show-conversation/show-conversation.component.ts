import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { WebapiService } from '../../webapi.service';
import { Router,ActivatedRoute } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CKEditorModule } from '@ckeditor/ckeditor5-angular';
import ClassicEditor from '@ckeditor/ckeditor5-build-classic';

@Component({
  selector: 'app-show-conversation',
  standalone: true,
  imports: [CommonModule,FormsModule,CKEditorModule],
  templateUrl: './show-conversation.component.html',
  styleUrl: './show-conversation.component.css'
})
export class ShowConversationComponent {
  public Editor = ClassicEditor;
  token:any='';
  formData:any={};
  frontUrl:any='';
  convList:any={};
  senderList:any={};
  receiverList:any={};
  messageList:any=[];
  imageUrl:any=''
  constructor(private webapiService: WebapiService,private router:Router,private activatedRoute: ActivatedRoute){

  }

  ngOnInit() {
    this.imageUrl = this.webapiService.imageUrl;
    this.frontUrl = this.webapiService.frontUrl;
    this.activatedRoute.params.subscribe(params => {
      if(params['id']){
        this.getConversationById(params['id']);
      }

    });
  }

  getConversationById(id:any){
    this.webapiService.getConvById(id,this.token).subscribe((res: any) => {
      if(res.success){
        this.convList = res.data;
        this.senderList = res.sender;
        this.receiverList = res.receiver;
        this.messageList = res.messages;
      }
    });
  }

  saveReply(data:any){
    data.conversation_id = this.convList?.conv_id;
    data.sender_id = this.convList?.sender_id;
    data.user_id = 9;
    data.sender_viewed = 0;
    data.receiver_viewed = 0;
    console.log(data);
    this.webapiService.createMessage(this.token,data).subscribe((res: any) => {
      if(res.success){
        alert(res.message);
        location.href = '/conversations';
      }
      else{
        alert(res.msg);
      }
    });
  }

}
