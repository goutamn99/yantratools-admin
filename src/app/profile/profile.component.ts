import { Component } from '@angular/core';
import { WebapiService } from '../webapi.service';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';


@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [CommonModule,FormsModule],
  templateUrl: './profile.component.html',
  styleUrl: './profile.component.css'
})
export class ProfileComponent {
  token:any='';
  formData:any={};

  constructor(private webapiService: WebapiService){

  }
  ngOnInit():void {
    if(typeof sessionStorage !== 'undefined'){
      this.token = sessionStorage.getItem('token');
    }

    this.getUserById(this.token);
  }

  getUserById(token:any){
    this.webapiService.getUserById(token).subscribe((res: any) => {
      console.log(res,'--');
      if(res.success){
        this.formData = res.data;
      }
      else{
        this.formData = {};
      }

    });
  }

  saveProfile(data:any){

    if(data.newPass == data.confPass){
      this.webapiService.updateUserById(this.token,data).subscribe((res: any) => {
        // console.log(res,'--');
        if(res.success){
          alert(res.msg);
          sessionStorage.removeItem('token');
          sessionStorage.removeItem('user_type');
          location.href = '/';
        }
        else{
          alert('something went wrong');
        }
      });
    }
    else{
      alert('password and Confirm password should be the same!!')
    }

  }

}
