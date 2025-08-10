import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { WebapiService } from '../webapi.service';
import { NgxSpinnerService } from 'ngx-spinner';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule,FormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {
  formData:any={};


  constructor(private webapiService:WebapiService,private spinner:NgxSpinnerService){

  }

  ngOnInit(){
    if(typeof sessionStorage !== 'undefined'){
      if(sessionStorage.getItem('token')){
        location.href = '/dashboard';
      }
    }
  }

  login(data:any){
    this.spinner.show();
    this.webapiService.login(data).subscribe((res: any) => {
      if(res.success){
        if(typeof sessionStorage !== 'undefined'){
          sessionStorage.setItem('token',res.token);
          sessionStorage.setItem('user_type',res.user_type);
          if(res.role){
            sessionStorage.setItem('permission',res.role);
          }
        }
        this.spinner.hide();
        // this.router.navigate(['/user_dashboard']);
        location.href='/dashboard';
      }
      else{
        alert(res.msg);
        this.spinner.hide();
      }
    });

  }

}
