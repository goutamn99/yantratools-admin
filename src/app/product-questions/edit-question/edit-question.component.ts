import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { WebapiService } from '../../webapi.service';
import { Router,ActivatedRoute } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-edit-question',
  standalone: true,
  imports: [CommonModule,FormsModule],
  templateUrl: './edit-question.component.html',
  styleUrl: './edit-question.component.css'
})
export class EditQuestionComponent {
  token:any='';
  formData:any={};
  productList:any={};
  questionList:any={};
  userList:any={};
  frontUrl:any='';
  constructor(private webapiService: WebapiService,private router:Router,private activatedRoute: ActivatedRoute){

  }

  ngOnInit() {
    this.frontUrl = this.webapiService.frontUrl;
    this.activatedRoute.params.subscribe(params => {
      if(params['id']){
        this.getQuestionDetails(params['id']);
      }

    });
  }

  getQuestionDetails(id:any){
    this.webapiService.getProductQuestionById(id,this.token).subscribe((res: any) => {
      if(res.success){
        this.formData = res.data;
        this.questionList = res.data
        this.productList = res.product;
        this.userList = res.user;
      }
    });
  }

  saveQuestion(data:any){
    // console.log(data);
    this.webapiService.createQuestion(this.token,data).subscribe((res: any) => {
      if(res.success){
       alert(res.message);
       location.href = '/product-questions';
      }
      else{
        alert(res.message);
      }
    });
  }

}
