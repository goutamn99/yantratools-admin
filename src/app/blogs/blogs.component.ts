import { Component } from '@angular/core';
import { WebapiService } from '../webapi.service';
import { CommonModule } from '@angular/common';
import { NgxPaginationModule } from 'ngx-pagination';

@Component({
  selector: 'app-blogs',
  standalone: true,
  imports: [CommonModule,NgxPaginationModule],
  templateUrl: './blogs.component.html',
  styleUrl: './blogs.component.css'
})
export class BlogsComponent {

  token:any='';
  blogList:any;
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
   this.getAllBlogsAdmin(this.token);

 }

 getAllBlogsAdmin(token:any){
   this.webapiService.getAllBlogsAdmin(token,this.filter).subscribe((res: any) => {
     // console.log(res,'--');
   if(res.success){
   this.blogList = res.data
   this.total = res.total;
   }
   else{
   this.blogList = {};
   }
   });
 }

 deleteBlog(id:any){
  let conf = confirm("Are you sure you want to delete this Blog?");

  if(conf){
    this.webapiService.deleteBlogById(id,this.token).subscribe((res: any) => {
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
    this.getAllBlogsAdmin(this.token);
    this.p = event;
  }


}
