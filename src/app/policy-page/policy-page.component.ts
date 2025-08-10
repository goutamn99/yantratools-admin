import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router,ActivatedRoute } from '@angular/router';
import { WebapiService } from '../webapi.service';
import { CKEditorModule } from '@ckeditor/ckeditor5-angular';
import ClassicEditor from '@ckeditor/ckeditor5-build-classic';

@Component({
  selector: 'app-policy-page',
  standalone: true,
  imports: [CommonModule,FormsModule,CKEditorModule],
  templateUrl: './policy-page.component.html',
  styleUrl: './policy-page.component.css'
})
export class PolicyPageComponent {
  formData:any = {};
  token:string ='';
  policyList:any={};
  public Editor = ClassicEditor;

  constructor(private webapiservice:WebapiService,private router:Router,private activatedRoute: ActivatedRoute){

  }

  ngOnInit():void{
    this.activatedRoute.params.subscribe(params => {
      if(params['id']){
        this.getPolicyDetails(params['id']);
      }

    });
  }

  getPolicyDetails(id:any){
    this.webapiservice.getPolicyByNameAdmin(id,this.token).subscribe((res: any) => {
      if (res.success) {
         this.policyList = res.data
         this.formData = res.data
      }
    });
  }

  ucFirstReplace(str: string): string {
    if (!str) return '';

    // Replace underscores with spaces
    str = str.replace(/_/g, ' ');

    // Capitalize the first letter
    return str.charAt(0).toUpperCase() + str.slice(1);
  }

  savePolicy(data:any){
    this.webapiservice.createPolicy(this.token,data).subscribe((res: any) => {
      console.log(res,'--');
      if(res.success){
         alert(res.message);
         location.href=`/policy/${data.name}`;
      }
      else{
        alert(res.message);
      }
    });
  }
}
