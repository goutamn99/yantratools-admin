import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { WebapiService } from '../../webapi.service';
import { Router,ActivatedRoute } from '@angular/router';
import { CKEditorModule } from '@ckeditor/ckeditor5-angular';
import ClassicEditor from '@ckeditor/ckeditor5-build-classic';

@Component({
  selector: 'app-add-blogs',
  standalone: true,
  imports: [CommonModule,FormsModule,CKEditorModule],
  templateUrl: './add-blogs.component.html',
  styleUrl: './add-blogs.component.css'
})
export class AddBlogsComponent {
  public Editor = ClassicEditor;
  formData:any = {};
  imageUrl:string =''
  imagePreview: string | ArrayBuffer | null = null;
  token:string ='';

  constructor(private webapiservice:WebapiService,private router:Router,private activatedRoute: ActivatedRoute){

    this.imageUrl = this.webapiservice.imageUrl;
  }

  ngOnInit():void{
    this.activatedRoute.params.subscribe(params => {
      if(params['id']){
        this.getBlogDetails(params['id']);
      }

    });
  }

  getBlogDetails(id:any){
    this.webapiservice.getBlogById(id,this.token).subscribe((res: any) => {
      if (res.success) {
         console.log(res);
         this.formData = res.data
      }
    });
  }

  onImageSelected(event: any) {
    let filesize = event.target.files[0].size / (1024 * 1024);

    if(filesize > 1){
      alert('File should be less or equal to 1MB');
      event.target.value = '';
      return;
    }
    const file = event.target.files[0]; // Get the selected file
    const formData = new FormData();
    formData.append('image', file);
    formData.append('path', 'uploads/blog-image');
    this.uploadBlogImage(formData);

    if (file) {
      const reader = new FileReader(); // Create a FileReader

      reader.onload = () => {
        this.imagePreview = reader.result; // Read the image and store its result
      };

      reader.readAsDataURL(file); // Convert image file to a data URL for preview
    }
  }


  uploadBlogImage(data:any){
    this.webapiservice.uploadS3Images(data).subscribe((res: any) => {
      if (res.status == "ok") {
        //  console.log(res);
         this.formData.blog_image = `uploads/blog-image/${res.imageName}`;
      }
    });
  }


  saveBlog(data:any){
   this.webapiservice.createBlogs(this.token,data).subscribe((res: any) => {
    // console.log(res,'--');
    if(res.success){
      alert(res.message);
      location.href = '/blogs';
    }
    else{
      alert(res.msg);
    }
  });

  }

}
