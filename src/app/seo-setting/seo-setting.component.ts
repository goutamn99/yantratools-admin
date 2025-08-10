import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
@Component({
  selector: 'app-seo-setting',
  standalone: true,
  imports: [CommonModule,FormsModule],
  templateUrl: './seo-setting.component.html',
  styleUrl: './seo-setting.component.css'
})
export class SeoSettingComponent {
  formData:any={};

  saveSeoSetting(data:any){
   console.log(data,'--');

  }
}
