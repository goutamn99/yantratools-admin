import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { WebapiService } from '../../webapi.service';
import { CKEditorModule } from '@ckeditor/ckeditor5-angular';
import ClassicEditor from '@ckeditor/ckeditor5-build-classic';
import { ActivatedRoute,Router } from '@angular/router';
@Component({
  selector: 'app-add-product',
  standalone: true,
  imports: [CommonModule,FormsModule,CKEditorModule],
  templateUrl: './add-product.component.html',
  styleUrl: './add-product.component.css'
})
export class AddProductComponent {
  public Editor = ClassicEditor;
  imagePreviews: string[] = []; // Array to store image previews
  selectedFiles: File[] = [];
  selectedUploadedFiles: any = [];
  imagePreview: string | ArrayBuffer | null = null;
  token:any=''
  formData:any={
    description:'Start writing..',
    min_qty:0,
    unit_price:0,
    purchase_price:0,
    tax:0,
    discount:0,
    current_stock:0
  };
  categoryList:any;
  brandList:any;
  subCategoryList:any;
  subsubCategoryList:any;
  description:string=''
  editPhotos:any=[];
  imageUrl:any=''
  editFlag:boolean=false;
  constructor(private webapiService: WebapiService,private router:Router,private activatedRoute: ActivatedRoute){

  }

  ngOnInit():void{
    this.activatedRoute.params.subscribe(params => {
      if(params['id']){
        this.editFlag = true;
        this.getProductDetails(params['id']);
      }
      this.imageUrl = this.webapiService.imageUrl;
      // if(this.productDetail?.detailedProduct?.video_link){
      //   let url = `https://www.youtube.com/embed/${this.productDetail?.detailedProduct?.video_link}`
      //   this.safeUrl = this.sanitizer.bypassSecurityTrustResourceUrl(url);
      // }
    });
    this.getAllCategories(this.token);
    this.getAllBrands(this.token);
  }

  getDiscountPrice(e:any,data:any){
  if(e.target.value > 0 && data.unit_price){
     this.formData.purchase_price = Number(data.unit_price - e.target.value);
  }
  else{
    this.formData.purchase_price = Number(data.unit_price);
  }
  }

  getProductDetails(id:any){
    this.webapiService.getProductById(id,this.token).subscribe((res: any) => {
      if(res.success){
        this.formData = res.data;
        this.editPhotos = JSON.parse(res.data?.photos);
        this.getSubCategoryByCatV2(res.data?.category_id);
        this.getSubSubCategoryByCatV2(res.data?.subcategory_id);
      }
    });
  }

  onFileSelected(event: any) {
    const file: File = event.target.files[0]; // Get the first file (one at a time)

    // Check if the file is an image
    if (file && file.type.startsWith('image/')) {
      // this.selectedFiles.push(file);
      const formData = new FormData();
    formData.append('image', file);
    formData.append('path', 'uploads/products/photos');
    this.uploadPhotos(formData);// Add the file to the selected files array

      // Create image preview
      const reader = new FileReader();
      reader.onload = (e: any) => {
        this.imagePreviews.push(e.target.result); // Add the preview to the array
      };
      reader.readAsDataURL(file);
    }
    else{
      alert('Image file only!!');
    }

    // Reset the input field so the same file can be selected again if needed
    event.target.value = '';
  }

  onFileSelectedV2(event: any) {
    const file = event.target.files[0]; // Get the selected file

    const formData = new FormData();
    formData.append('image', file);
    formData.append('path', 'uploads/products/meta');
    this.uploadMetaImage(formData);

    if (file) {
      const reader = new FileReader(); // Create a FileReader

      reader.onload = () => {
        this.imagePreview = reader.result; // Read the image and store its result
      };

      reader.readAsDataURL(file); // Convert image file to a data URL for preview
    }
  }

  uploadMetaImage(data:any){
    this.webapiService.uploadS3Images(data).subscribe((res: any) => {
      if (res.status == "ok") {
        //  console.log(res);
         this.formData.meta_img = `uploads/products/meta/${res.imageName}`;
      }
    });
  }

  onPdfFileSelected(event: any){
    const file = event.target.files[0]; // Get the selected file

    const formData = new FormData();
    formData.append('image', file);
    formData.append('path', 'uploads/products/pdf');
    this.uploadPDF(formData);
  }

  uploadPDF(data:any){
    this.webapiService.uploadS3Images(data).subscribe((res: any) => {
      if (res.status == "ok") {
        //  console.log(res);
         this.formData.pdf = `uploads/products/pdf/${res.imageName}`;
      }
    });
  }

  uploadPhotos(data:any){
    this.webapiService.uploadS3Images(data).subscribe((res: any) => {
      if (res.status == "ok") {
        //  console.log(res);
         let path  = `uploads/products/photos/${res.imageName}`;
         this.selectedUploadedFiles.push(path);
      }
    });
  }

  removeImage(index: number): void {
    this.imagePreviews.splice(index, 1);   // Remove the preview from the array
    // this.selectedFiles.splice(index, 1);
    this.selectedUploadedFiles.splice(index, 1);   // Remove the file from the selected files array
    // Remove the file from the selected files array
  }

  removeEditImage(index: number): void {
    this.editPhotos.splice(index, 1);
  }


  getAllCategories(token:any){
    this.webapiService.getAllCategories(token).subscribe((res: any) => {
      // console.log(res,'--');
    if(res.success){
     this.categoryList = res.data
    }
    else{
     this.categoryList = [];
    }
    });
  }

  getAllBrands(token:any){
    this.webapiService.getAllBrands(token).subscribe((res: any) => {
      // console.log(res,'--');
    if(res.success){
     this.brandList = res.data
    }
    else{
     this.brandList = [];
    }
    });
  }

  getSubCategoryByCat(e:any){
    if(e.target.value){
      this.webapiService.getAllSubCatbyCat(e.target.value,this.token).subscribe((res: any) => {
        // console.log(res,'--');
      if(res.success){
       this.subCategoryList = res.data
      }
      else{
       this.subCategoryList = [];
      }
      });
    }
  }

  getSubSubCategoryByCat(e:any){
    if(e.target.value){
      this.webapiService.getAllSubSubCatbySubCat(e.target.value,this.token).subscribe((res: any) => {
        // console.log(res,'--');
      if(res.success){
       this.subsubCategoryList = res.data
      }
      else{
       this.subsubCategoryList = [];
      }
      });
    }
  }


  getSubCategoryByCatV2(e:any){
    if(e){
      this.webapiService.getAllSubCatbyCat(e,this.token).subscribe((res: any) => {
        // console.log(res,'--');
      if(res.success){
       this.subCategoryList = res.data
      }
      else{
       this.subCategoryList = [];
      }
      });
    }
  }

  getSubSubCategoryByCatV2(e:any){
    if(e){
      this.webapiService.getAllSubSubCatbySubCat(e,this.token).subscribe((res: any) => {
        // console.log(res,'--');
      if(res.success){
       this.subsubCategoryList = res.data
      }
      else{
       this.subsubCategoryList = [];
      }
      });
    }
  }

  saveProduct(data:any){

    if(!data.prd_id){
      data.added_by = 'admin';
    }

    if(this.selectedUploadedFiles?.length > 0 && this.editPhotos.length < 1){
      data.photos = JSON.stringify(this.selectedUploadedFiles)
    }
    else if(this.selectedUploadedFiles?.length > 0 && this.editPhotos?.length > 0){
      let final = [...this.editPhotos, ...this.selectedUploadedFiles];
      data.photos = JSON.stringify(final);
    }
    else if(this.editPhotos?.length > 0 && this.selectedUploadedFiles.length < 1){
      data.photos = JSON.stringify(this.editPhotos);
    }
    else{
      data.photos = "[]"
    }
    this.webapiService.createProduct(this.token,data).subscribe((res: any) => {
      console.log(res,'--');
      if(res.success){
        alert(res.msg);
        location.href = '/inhouse-products';
      }
      else{
        alert(res.msg);
      }
    });

  }
}
