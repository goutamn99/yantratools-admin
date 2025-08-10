import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { WebapiService } from '../../../webapi.service';
import { Router,ActivatedRoute } from '@angular/router';
@Component({
  selector: 'app-add-warehouse',
  standalone: true,
  imports: [CommonModule,FormsModule],
  templateUrl: './add-warehouse.component.html',
  styleUrl: './add-warehouse.component.css'
})
export class AddWarehouseComponent {

  formData:any = {};
  token:string ='';

  
  constructor(private webapiservice:WebapiService,private router:Router,private activatedRoute: ActivatedRoute){

  }

  saveWarehouse(data:any){
    this.webapiservice.addShippingWarehouse(this.token,data).subscribe((res: any) => {
     console.log(res,'--');
     if(res.success){
       alert(res.message);
       location.href = '/warehouse';
     }
     else{
       alert(res.msg);
     }
   });
 
   }

}
