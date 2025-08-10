import { Component } from '@angular/core';
import { WebapiService } from '../webapi.service';
import { CommonModule } from '@angular/common';
import { NgxPaginationModule } from 'ngx-pagination';


@Component({
  selector: 'app-roles',
  standalone: true,
  imports: [CommonModule,NgxPaginationModule],
  templateUrl: './roles.component.html',
  styleUrl: './roles.component.css'
})
export class RolesComponent {

  token:any='';
  roleList:any;
  filter:any={
    size:10,
    pageNo:1,
  }
  total:any=0;
  p=1;
  imageUrl:any='';

  constructor(private webapiService: WebapiService) {

  }

  ngOnInit():void {
    this.imageUrl = this.webapiService.imageUrl;
   this.getAllRoleAdmin(this.token);

 }

 getAllRoleAdmin(token:any){
  this.webapiService.getAllRoleAdmin(token,this.filter).subscribe((res: any) => {
    // console.log(res,'--');
  if(res.success){
  this.roleList = res.data
  this.total = res.total;
  }
  else{
  this.roleList = [];
  }
  });
}

deleteRole(id:any){
  let conf = confirm("Are you sure you want to delete this Role?");

  if(conf){
    this.webapiService.deleteRoleById(id,this.token).subscribe((res: any) => {
      console.log(res,'--');
      if(res.success){
        alert(res.msg);
        location.reload();
      }
      else{
        alert(res.msg);
      }

    });
  }
 }

 onTableDataChange(event: any) {
   this.filter.pageNo = event;
   this.getAllRoleAdmin(this.token);
   this.p = event;
 }

}
