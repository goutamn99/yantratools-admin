import { Component } from '@angular/core';
import { WebapiService } from '../../webapi.service';

@Component({
  selector: 'app-admin-nav',
  standalone: true,
  imports: [],
  templateUrl: './admin-nav.component.html',
  styleUrl: './admin-nav.component.css'
})
export class AdminNavComponent {
  frontUrl:any;
  token:any='';
  sidebarList:any;

  constructor(public webapiService:WebapiService){

  }

  ngOnInit():void{
    this.getSideBarDataAdmin(this.token);

    this.frontUrl = this.webapiService.frontUrl;
  }

  getSideBarDataAdmin(token:any){
    this.webapiService.getSideBarDataAdmin(token).subscribe((res: any) => {
      console.log(res,'--');
      if(res.success){
        this.sidebarList = res.data;
      }
    });
  }

  logOut()
  {
    sessionStorage.removeItem('token');
    sessionStorage.removeItem('user_type');
    sessionStorage.removeItem('permission');
    location.href='/';
  }

}
