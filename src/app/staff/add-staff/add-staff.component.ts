import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { WebapiService } from '../../webapi.service';
import { Router,ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-add-staff',
  standalone: true,
  imports: [CommonModule,FormsModule],
  templateUrl: './add-staff.component.html',
  styleUrl: './add-staff.component.css'
})
export class AddStaffComponent {
  formData:any = {};
  token:string ='';
  roleList:any=[]

  constructor(private webapiservice:WebapiService,private router:Router,private activatedRoute: ActivatedRoute){
  }

  ngOnInit():void{
    this.activatedRoute.params.subscribe(params => {
      if(params['id']){
        this.getStaffDetails(params['id']);
      }

    });
    this.getAllRoles(this.token);
  }

  getAllRoles(token:any){
    this.webapiservice.getAllRoles(token).subscribe((res: any) => {
      // console.log(res,'--');
    if(res.success){
     this.roleList = res.data
    }
    else{
     this.roleList = [];
    }
    });
  }

  getStaffDetails(id:any){
    this.webapiservice.getStaffById(id,this.token).subscribe((res: any) => {
      if (res.success) {
         console.log(res);
         this.formData = res.data
         this.formData.name = res?.data?.user?.name;
         this.formData.email = res?.data?.user?.email;
         this.formData.phone = res?.data?.user?.phone;
      }
    });
  }

  saveStaff(data:any){
    if(data.staff_id){
      data.oldPassword = this.formData?.user?.password;
    }
    console.log(data);
    this.webapiservice.createStaff(this.token,data).subscribe((res: any) => {
      // console.log(res,'--');
      if(res.success){
        alert(res.message);
        location.href = '/staff';
      }
      else{
        alert(res.msg);
      }
    });

  }


}
