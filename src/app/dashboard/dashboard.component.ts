import { Component } from '@angular/core';
import { WebapiService } from '../webapi.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css'
})
export class DashboardComponent {

  token:any='';
  dashData:any;
  permission:any=[];
  userType:any='';


  constructor(private webapiService:WebapiService){
  }

  ngOnInit():void{

    if(typeof sessionStorage !== 'undefined'){
      let perm:any = sessionStorage.getItem('permission');
      this.permission = JSON.parse(perm);
      this.userType = sessionStorage.getItem('user_type');
    }
     this.getAdminDashboard();
  }

  hasPermission(permissionId: any){

    if(permissionId){
      return this.permission?.includes(`${permissionId}`);
    }
  }

  getAdminDashboard(){
    this.webapiService.getAdminDashboard(this.token).subscribe((res: any) => {
      // console.log(res,'--');
    if(res.success){
    this.dashData = res.data
    }
    else{
    this.dashData = {};
    }
    });
  }

}
