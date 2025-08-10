import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { WebapiService } from '../../webapi.service';
import { Router,ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-add-home-cat',
  standalone: true,
  imports: [CommonModule,FormsModule],
  templateUrl: './add-home-cat.component.html',
  styleUrl: './add-home-cat.component.css'
})
export class AddHomeCatComponent {
  formData:any = {};
  token:string ='';
  categoryList: any=[];
  homeCatList: any=[];

  constructor(private webapiservice:WebapiService,private router:Router,private activatedRoute: ActivatedRoute){

  }

  ngOnInit() {
    this.getAllCategories(this.token);
    this.getAllhomeCategories(this.token)
  }
  getAllCategories(token:any){
    this.webapiservice.getAllCategoriesV2(token).subscribe((res: any) => {
      // console.log(res,'--');
    if(res.success){
     this.categoryList = res.data
    }
    else{
     this.categoryList = [];
    }
    });
  }

  getAllhomeCategories(token:any){
    this.webapiservice.getAllHomeCategoriesV2(token).subscribe((res: any) => {
      // console.log(res,'--');
    if(res.success){
     this.homeCatList = res.data
    }
    else{
     this.homeCatList = [];
    }
    });
  }

  saveHomeCategory(data:any){

    if(data.category_id){
      // console.log(data);
      this.webapiservice.createHomeCategory(this.token,data).subscribe((res: any) => {
        // console.log(res,'--');
        if(res.success){
          alert(res.message);
          location.href = '/frontend_settings';
        }
        else{
          alert(res.msg);
        }
      });
    }
    else{
      alert('Category Cannot be empty');
    }

  }
}
