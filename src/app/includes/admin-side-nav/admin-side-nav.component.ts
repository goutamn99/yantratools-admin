import { Component } from '@angular/core';
import { RouterLink,Router } from '@angular/router';
import { WebapiService } from '../../webapi.service';
import { routes } from '../../app.routes';
import { CommonModule } from '@angular/common';
import * as FileSaver from 'file-saver';

@Component({
  selector: 'app-admin-side-nav',
  standalone: true,
  imports: [CommonModule,RouterLink],
  templateUrl: './admin-side-nav.component.html',
  styleUrl: './admin-side-nav.component.css'
})
export class AdminSideNavComponent {
   token:any='';
   sidebarList:any;
   permission:any=[];
   userType:any='';
  constructor(private webapiService: WebapiService,private router:Router){
      this.getSideBarDataAdmin(this.token);
  }

  ngOnInit():void{

    if(typeof sessionStorage !== 'undefined'){
      let perm:any = sessionStorage.getItem('permission');
      this.userType = sessionStorage.getItem('user_type');
      this.permission = JSON.parse(perm);
    }

  }

  getSideBarDataAdmin(token:any){
    this.webapiService.getSideBarDataAdmin(token).subscribe((res: any) => {
      console.log(res,'--');
      if(res.success){
        this.sidebarList = res.data;
      }
    });
  }

  exportAppData(){
    this.webapiService.exportAllProduct().subscribe((res: any) => {
      console.log(res);
    const blob = new Blob([res], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
     FileSaver.saveAs(blob, 'Products.xlsx');
    });
  }

  hasPermission(permissionId: any) {
    if(permissionId){
      return this.permission?.includes(`${permissionId}`);
    }
  }

  areActiveRoutes(inp:any) :string | undefined {
   if(this.router.url.split('/')[1] == inp){
    return 'active-link';
   }
   else{
    return '';
   }
  }
}
