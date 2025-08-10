import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { WebapiService } from '../../webapi.service';
import { Router,ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-add-roles',
  standalone: true,
  imports: [CommonModule,FormsModule],
  templateUrl: './add-roles.component.html',
  styleUrl: './add-roles.component.css'
})
export class AddRolesComponent {

  formData:any = {};
  token:string ='';
  permissionArr:any=[];
  constructor(private webapiservice:WebapiService,private router:Router,private activatedRoute: ActivatedRoute){
  }

  ngOnInit():void{
    this.activatedRoute.params.subscribe(params => {
      if(params['id']){
        this.getRoleDetails(params['id']);
      }

    });
  }

  getRoleDetails(id:any){
    this.webapiservice.getRoleById(id,this.token).subscribe((res: any) => {
      if (res.success) {
         this.formData = res.data
         let arr = JSON.parse(res.data?.permissions);
         this.permissionArr = [...arr];
        //  console.log(this.permissionArr,'--');
      }
    });
  }

  getPermissions(e:any){
    if(e.target.checked){
      // console.log(e.target.value,'--');
      this.permissionArr.push(e.target.value);
    }
    else{
      // console.log(e.target.value,'uncheked');
      let index = this.permissionArr.indexOf(e.target.value);
      this.permissionArr.splice(index, 1);
    }
  }

  checkForPermission(num: any): boolean {
    if (this.permissionArr.length > 0) {
      if (this.permissionArr.indexOf(num.toString()) !== -1) { // Check if the element exists
        return true;
      } else {
        return false;
      }
    }
    return false; // Handle case where the array is empty
  }

  saveRole(data:any){
    data.permissions = JSON.stringify(this.permissionArr);
    this.webapiservice.createRole(this.token,data).subscribe((res: any) => {
      // console.log(res,'--');
      if(res.success){
        alert(res.message);
        location.href = '/roles';
      }
      else{
        alert(res.msg);
      }
    });

  }

}
