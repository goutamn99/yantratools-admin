import { Injectable } from '@angular/core';
import { HttpClient,HttpHeaders } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class WebapiService {
  //private url = 'http://localhost:3000/';
  private url = 'https://yantratools.com:3000/';
  //public imageUrl = "https://yantratools.com:3000/assets/";
   public imageUrl = "https://d1utvfg27pmj9q.cloudfront.net/";
  // public pdfUrl ='http://localhost:3000/public/invoice/'   //https://d1utvfg27pmj9q.cloudfront.net/
  public pdfUrl =  'https://yantratools.com:3000/public/invoice/';
  public exportUrl =  'https://yantratools.com:3000/public/exports/';
  // public exportUrl =  'http://localhost:3000/public/exports/';
  public frontUrl = "https://yantratools.com/";

  constructor(private http: HttpClient) { }

  isLogedIn(){
    if (typeof sessionStorage !== "undefined") {
      // return sessionStorage.getItem('token');
      const token = sessionStorage.getItem('token');
      return token !== null && token.length > 140;
    }
    else{
      return false;
    }

  }

  login(data:any) {
    return this.http.post(this.url + "api/v1/adminLogin",data);
  }

  getAdminDashboard(token:any) {
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });
    return this.http.get(this.url + "api/v1/getAdminDashboard",{ headers });
  }

  getSideBarDataAdmin(token:any) {
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });
    return this.http.get(this.url + "api/v1/getSideBarDataAdmin",{ headers });
  }


  getAllBrandsAdmin(token:any,data:any) {
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });
    return this.http.post(this.url + "api/v1/getAllBrandsAdmin",data,{ headers });
  }

  getAllCategorysAdmin(token:any,data:any) {
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });
    return this.http.post(this.url + "api/v1/getAllCategorysAdmin",data,{ headers });
  }
  getAllSubcatsAdmin(token:any,data:any) {
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });
    return this.http.post(this.url + "api/v1/getAllSubcatsAdmin",data,{ headers });
  }
  getAllSubSubcatsAdmin(token:any,data:any) {
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });
    return this.http.post(this.url + "api/v1/getAllSubSubcatsAdmin",data,{ headers });
  }

  getAllInhouseProductAdmin(token:any,data:any) {
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });
    return this.http.post(this.url + "api/v1/getAllInhouseProductAdmin",data,{ headers });
  }

  getAllDigitalProductAdmin(token:any,data:any) {
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });
    return this.http.post(this.url + "api/v1/getAllDigitalProductAdmin",data,{ headers });
  }

  getAllReviewsAdmin(token:any,data:any) {
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });
    return this.http.post(this.url + "api/v1/getAllReviewsAdmin",data,{ headers });
  }

  getAllQuestionsAdmin(token:any,data:any) {
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });
    return this.http.post(this.url + "api/v1/getAllQuestionsAdmin",data,{ headers });
  }

  getAllOrdersAdmin(token:any,data:any) {
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });
    return this.http.post(this.url + "api/v1/getAllOrdersAdmin",data,{ headers });
  }

  getAllUnshippedOrdersAdmin(token:any,data:any) {
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });
    return this.http.post(this.url + "api/v1/getAllUnshippedOrdersAdmin",data,{ headers });
  }

  getOrderbyOrderCode(token:any,data:any) {
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });
    return this.http.post(this.url + "api/v1/getOrderbyOrderCodeAdmin",data,{ headers });
  }

  getAllPickupPointOrdersAdmin(token:any,data:any) {
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });
    return this.http.post(this.url + "api/v1/getAllPickupPointOrdersAdmin",data,{ headers });
  }

  getAllSalesOrderAdmin(token:any,data:any) {
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });
    return this.http.post(this.url + "api/v1/getAllSalesOrderAdmin",data,{ headers });
  }

  getAllReqCallBackAdmin(token:any,data:any) {
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });
    return this.http.post(this.url + "api/v1/getAllReqCallBackAdmin",data,{ headers });
  }
  getAllModelCallBackAdmin(token:any,data:any) {
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });
    return this.http.post(this.url + "api/v1/getAllModelCallBackAdmin",data,{ headers });
  }
  getAllStaffAdmin(token:any,data:any) {
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });
    return this.http.post(this.url + "api/v1/getAllStaffAdmin",data,{ headers });
  }

  getAllRoleAdmin(token:any,data:any) {
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });
    return this.http.post(this.url + "api/v1/getAllRoleAdmin",data,{ headers });
  }

  getAllSellersAdmin(token:any,data:any) {
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });
    return this.http.post(this.url + "api/v1/getAllSellersAdmin",data,{ headers });
  }

  getAllCustomersAdmin(token:any,data:any) {
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });
    return this.http.post(this.url + "api/v1/getAllCustomersAdmin",data,{ headers });
  }


  getAllConversationAdmin(token:any,data:any) {
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });
    return this.http.post(this.url + "api/v1/getAllConversationAdmin",data,{ headers });
  }

  getAllBlogsAdmin(token:any,data:any) {
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });
    return this.http.post(this.url + "api/v1/getAllBlogsAdmin",data,{ headers });
  }

  getAllBannerByPosition(token:any,data:any) {
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });
    return this.http.post(this.url + "api/v1/getAllBannerByPosition",data,{ headers });
  }


  getAllCmsCategoryAdmin(token:any,data:any) {
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });
    return this.http.post(this.url + "api/v1/getAllCmsCategoryAdmin",data,{ headers });
  }

  getAllCmsSubCategoryAdmin(token:any,data:any) {
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });
    return this.http.post(this.url + "api/v1/getAllCmsSubCategoryAdmin",data,{ headers });
  }

  getAllCmsSubSubCategoryAdmin(token:any,data:any) {
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });
    return this.http.post(this.url + "api/v1/getAllCmsSubSubCategoryAdmin",data,{ headers });
  }
  // =----------------------------

  getUserWithDeafultAddress(token:any) {
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });
    return this.http.get(this.url + "api/v1/getUserWithDeafultAddress",{ headers });
  }

  getSidebarData(token:any) {
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });
    return this.http.get(this.url + "api/v1/getSidebarData",{ headers });
  }
  getUserData(token:any) {
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });
    return this.http.get(this.url + "api/v1/getUserData",{ headers });
  }
  getUserProfileData(token:any) {
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });
    return this.http.get(this.url + "api/v1/getUserProfileData",{ headers });
  }
  getAllOrdersByUser(token:any,data:any) {
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });
    return this.http.post(this.url + "api/v1/getAllOrdersByUser",data,{ headers });
  }
  getWishlistByUser(token:any,data:any) {
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });
    return this.http.post(this.url + "api/v1/getWishlistByUser",data,{ headers });
  }

  insertWishList(token:any,data:any) {
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });
    return this.http.post(this.url + "api/v1/insertWishList",data,{ headers });
  }

  getAllConversationByUser(token:any,data:any) {
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });
    return this.http.post(this.url + "api/v1/getAllConversationByUser",data,{ headers });
  }
  checkoutOrder(token:any,data:any) {
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });
    return this.http.post(this.url + "api/v1/checkoutOrder",data,{ headers });
  }
  checkoutDone(token:any,data:any) {
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });
    return this.http.post(this.url + "api/v1/checkoutDone",data,{ headers });
  }

  getAllCategories(token:any) {
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });
    return this.http.get(this.url + "api/v1/getAllCategories",{ headers });
  }
  getAllRoles(token:any) {
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });
    return this.http.get(this.url + "api/v1/getAllRoles",{ headers });
  }

  getAllSlider(token:any) {
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });
    return this.http.get(this.url + "api/v1/getAllSlider",{ headers });
  }

  getAllCategoriesV2(token:any) {
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });
    return this.http.get(this.url + "api/v1/getAllCategoriess",{ headers });
  }

  getAllHomeCategoriesV2(token:any) {
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });
    return this.http.get(this.url + "api/v1/getAllHomeCategoriess",{ headers });
  }

  getAllBrandsV2(token:any) {
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });
    return this.http.get(this.url + "api/v1/getAllBrandss",{ headers });
  }


  getHomeCategoryAdmin(token:any) {
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });
    return this.http.get(this.url + "api/v1/getHomeCategoryAdmin",{ headers });
  }
  getAllBrands(token:any) {
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });
    return this.http.get(this.url + "api/v1/getAllBrands",{ headers });
  }


  getAllSubCatbyCat(id:any,token:any) {
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });
    return this.http.get(this.url + "api/v1/getAllSubCatbyCat/" + id,{headers});
  }

  getAllSubSubCatbySubCat(id:any,token:any) {
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });
    return this.http.get(this.url + "api/v1/getAllSubSubCatbySubCat/" + id,{headers});
  }

  createProduct(token:any,data:any) {
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });
    return this.http.post(this.url + "api/v1/createProduct",data,{ headers });
  }

  createBrands(token:any,data:any) {
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });
    return this.http.post(this.url + "api/v1/createBrands",data,{ headers });
  }

  createSlider(token:any,data:any) {
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });
    return this.http.post(this.url + "api/v1/createSlider",data,{ headers });
  }

  createHomeCategory(token:any,data:any) {
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });
    return this.http.post(this.url + "api/v1/createHomeCategory",data,{ headers });
  }
  createBanner(token:any,data:any) {
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });
    return this.http.post(this.url + "api/v1/createBanner",data,{ headers });
  }
  createPolicy(token:any,data:any) {
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });
    return this.http.post(this.url + "api/v1/createPolicy",data,{ headers });
  }

  createStaff(token:any,data:any) {
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });
    return this.http.post(this.url + "api/v1/createStaff",data,{ headers });
  }
  createRole(token:any,data:any) {
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });
    return this.http.post(this.url + "api/v1/createRole",data,{ headers });
  }
  createCategory(token:any,data:any) {
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });
    return this.http.post(this.url + "api/v1/createCategory",data,{ headers });
  }
  createQuestion(token:any,data:any) {
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });
    return this.http.post(this.url + "api/v1/createQuestion",data,{ headers });
  }
  createMessage(token:any,data:any) {
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });
    return this.http.post(this.url + "api/v1/createMessage",data,{ headers });
  }
  uploadS3Images(data:any) {
    return this.http.post(this.url + "api/v1/uploadImagesS3", data);
  }

  uploadProductMetaImages(data:any) {
    return this.http.post(this.url + "api/v1/uploadProductMetaImages", data);
  }
  uploadBrandImages(data:any) {
    return this.http.post(this.url + "api/v1/uploadBrandImage", data);
  }
  uploadProductPDF(data:any) {
    return this.http.post(this.url + "api/v1/uploadProductPDF", data);
  }
  uploadProductImages(data:any) {
    return this.http.post(this.url + "api/v1/uploadProductImages", data);
  }
  uploadCatBanner(data:any) {
    return this.http.post(this.url + "api/v1/uploadCatBanner", data);
  }
  uploadBlogImage(data:any) {
    return this.http.post(this.url + "api/v1/uploadBlogImage", data);
  }
  uploadCatIcon(data:any) {
    return this.http.post(this.url + "api/v1/uploadCatIcon", data);
  }
  getProductById(id:any,token:any) {
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });
    return this.http.get(this.url + "api/v1/getProductById/" + id,{headers});
  }
  getProductQuestionById(id:any,token:any) {
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });
    return this.http.get(this.url + "api/v1/getProductQuestionById/" + id,{headers});
  }

  getConvById(id:any,token:any) {
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });
    return this.http.get(this.url + "api/v1/getConvById/" + id,{headers});
  }

  getBrandbyId(id:any,token:any) {
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });
    return this.http.get(this.url + "api/v1/getBrandbyId/" + id,{headers});
  }

  getSliderbyId(id:any,token:any) {
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });
    return this.http.get(this.url + "api/v1/getSliderbyId/" + id,{headers});
  }

  getBannerbyId(id:any,token:any) {
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });
    return this.http.get(this.url + "api/v1/getBannerbyId/" + id,{headers});
  }

  deleteProductById(id:any,token:any) {
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });
    return this.http.get(this.url + "api/v1/deleteProductById/" + id,{headers});
  }

  deleteSliderById(id:any,token:any) {
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });
    return this.http.get(this.url + "api/v1/deleteSliderById/" + id,{headers});
  }
  deleteHomeCatById(id:any,token:any) {
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });
    return this.http.get(this.url + "api/v1/deleteHomeCatById/" + id,{headers});
  }
  deleteBannerById(id:any,token:any) {
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });
    return this.http.get(this.url + "api/v1/deleteBannerById/" + id,{headers});
  }
  deleteProductQuestionById(id:any,token:any) {
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });
    return this.http.get(this.url + "api/v1/deleteProductQuestionById/" + id,{headers});
  }
  deleteBrandById(id:any,token:any) {
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });
    return this.http.get(this.url + "api/v1/deleteBrandById/" + id,{headers});
  }

  deleteStaffById(id:any,token:any) {
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });
    return this.http.get(this.url + "api/v1/deleteStaffById/" + id,{headers});
  }
  deleteRoleById(id:any,token:any) {
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });
    return this.http.get(this.url + "api/v1/deleteRoleById/" + id,{headers});
  }
  deleteOrderById(id:any,token:any) {
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });
    return this.http.get(this.url + "api/v1/deleteOrderById/" + id,{headers});
  }


  deleteUserById(id:any,token:any) {
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });
    return this.http.get(this.url + "api/v1/deleteUserById/" + id,{headers});
  }

  deleteConvById(id:any,token:any) {
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });
    return this.http.get(this.url + "api/v1/deleteConvById/" + id,{headers});
  }


  getCategorybyId(id:any,token:any) {
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });
    return this.http.get(this.url + "api/v1/getCategorybyId/" + id,{headers});
  }


  getStaffById(id:any,token:any) {
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });
    return this.http.get(this.url + "api/v1/getStaffById/" + id,{headers});
  }

  getRoleById(id:any,token:any) {
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });
    return this.http.get(this.url + "api/v1/getRoleById/" + id,{headers});
  }

  getPolicyByNameAdmin(id:any,token:any) {
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });
    return this.http.get(this.url + "api/v1/getPolicyByNameAdmin/" + id,{headers});
  }

  createBlogs(token:any,data:any) {
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });
    return this.http.post(this.url + "api/v1/createBlogs",data,{ headers });
  }

  getBlogById(id:any,token:any) {
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });
    return this.http.get(this.url + "api/v1/getBlogById/" + id,{headers});
  }

  deleteCategoryById(id:any,token:any) {
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });
    return this.http.get(this.url + "api/v1/deleteCategoryById/" + id,{headers});
  }

  deleteBlogById(id:any,token:any) {
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });
    return this.http.get(this.url + "api/v1/deleteBlogById/" + id,{headers});
  }


  updateFeaturedById(data:any,token:any) {
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });
    return this.http.post(this.url + "api/v1/updateFeaturedById/",data,{headers});
  }
  updateProductKeys(data:any,token:any) {
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });
    return this.http.post(this.url + "api/v1/updateProductKeys/",data,{headers});
  }

  updateSliderKeys(data:any,token:any) {
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });
    return this.http.post(this.url + "api/v1/updateSliderKeys/",data,{headers});
  }
  updateHomeCatKeys(data:any,token:any) {
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });
    return this.http.post(this.url + "api/v1/updateHomeCatKeys/",data,{headers});
  }
  updateBannerKeys(data:any,token:any) {
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });
    return this.http.post(this.url + "api/v1/updateBannerKeys/",data,{headers});
  }

  updateProductReviewKeys(data:any,token:any) {
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });
    return this.http.post(this.url + "api/v1/updateProductReviewKeys/",data,{headers});
  }

  updateProductQuestionKeys(data:any,token:any) {
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });
    return this.http.post(this.url + "api/v1/updateProductQuestionKeys/",data,{headers});
  }

  updateOrderKeys(data:any,token:any) {
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });
    return this.http.post(this.url + "api/v1/updateOrderKeys/",data,{headers});
  }
  createSubCategory(token:any,data:any) {
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });
    return this.http.post(this.url + "api/v1/createSubCategory",data,{ headers });
  }
  getSubCategorybyId(id:any,token:any) {
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });
    return this.http.get(this.url + "api/v1/getSubCategorybyId/" + id,{headers});
  }

  deleteSubCategoryById(id:any,token:any) {
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });
    return this.http.get(this.url + "api/v1/deleteSubCategoryById/" + id,{headers});
  }

  createSubSubCategory(token:any,data:any) {
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });
    return this.http.post(this.url + "api/v1/createSubSubCategory",data,{ headers });
  }
  getSubSubCategorybyId(id:any,token:any) {
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });
    return this.http.get(this.url + "api/v1/getSubSubCategorybyId/" + id,{headers});
  }

  deleteSubSubCategoryById(id:any,token:any) {
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });
    return this.http.get(this.url + "api/v1/deleteSubSubCategoryById/" + id,{headers});
  }

  updateOrderPaymentStatus(token:any,data:any) {
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });
    return this.http.post(this.url + "api/v1/updateOrderPaymentStatus",data,{ headers });
  }

  updateOrderPaymentMode(token:any,data:any) {
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });
    return this.http.post(this.url + "api/v1/updateOrderPaymentMode",data,{ headers });
  }
  updateOrderDeliveryStatus(token:any,data:any) {
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });
    return this.http.post(this.url + "api/v1/updateOrderDeliveryStatus",data,{ headers });
  }
  generateCustomerInvoice (token:any,data:any){
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });
    return this.http.post(this.url + "api/v1/generateCustomerInvoice ",data,{ headers });
  }

  exportAllProduct(){
    return this.http.get(this.url+"api/v1/exportAllProduct",{ responseType: 'arraybuffer' });
  }

  exportOrderSummaryByYear(token:any,data:any) {
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });
    return this.http.post(this.url + "api/v1/orderAnalyticsSummary",data,{ headers});
  }
  getUserById(token:any) {
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });
    return this.http.get(this.url + "api/v1/getUserById",{ headers });
  }

  updateUserById(token:any,data:any) {
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });
    return this.http.post(this.url + "api/v1/updateUserById",data,{ headers });
  }

  getYearListOrders(token:any) {
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });
    return this.http.get(this.url + "api/v1/getYearListOrders",{ headers });
  }

  //shipment apis

  getCourierListByCategory(id:any,token:any) {
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });
    return this.http.get(this.url + "api/v1/getAllCourierList/" + id,{headers});
  }
  insertOrder(token:any,data:any) {
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });
    return this.http.post(this.url + "api/v1/insertOrder",data,{ headers });
  }
  getShippingRates(token:any,data:any) {
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });
    return this.http.post(this.url + "api/v1/getShippingRates",data,{ headers });
  }
  manifestSingleOrder(token:any,data:any) {
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });
    return this.http.post(this.url + "api/v1/manifestSingleOrder",data,{ headers });
  }
  getShipmentDataById(token:any,data:any) {
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });
    return this.http.post(this.url + "api/v1/getShipmentDataById",data,{ headers });
  }

  cancelOrder(token:any,data:any) {
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });
    return this.http.post(this.url + "api/v1/cancelOrder",data,{ headers });
  }

  getShipmentDataByIdV2(token: any, data: any) {
    const headers = new HttpHeaders({
      Authorization: `Bearer ${token}`
    });
  
    return this.http.post(this.url + "api/v1/getShipmentDataByIdV2", data, {
      headers,
      responseType: 'arraybuffer' // Return as binary data
    });
  }

  addShippingWarehouse(token:any,data:any) {
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });
    return this.http.post(this.url + "api/v1/addShippingWarehouse",data,{ headers });
  }

  viewShippingWarehouse(token:any,data:any) {
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });
    return this.http.post(this.url + "api/v1/viewShippingWarehouse",data,{ headers });
  }

  deleteWarehouseById(id:any,token:any) {
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });
    return this.http.get(this.url + "api/v1/deleteWarehouseById/" + id,{headers});
  }

  getAllWarehouses(token:any) {
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });
    return this.http.get(this.url + "api/v1/getAllWarehouses",{ headers });
  }

  // Coupon APIs
  getAllCouponsAdmin(token:any,data:any) {
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });
    return this.http.post(this.url + "api/v1/getAllCouponsAdmin",data,{ headers });
  }

  createCoupon(token:any,data:any) {
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });
    return this.http.post(this.url + "api/v1/createCoupon",data,{ headers });
  }

  getCouponById(id:any,token:any) {
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });
    return this.http.get(this.url + "api/v1/getCouponById/" + id,{headers});
  }

  updateCoupon(token:any,data:any) {
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });
    return this.http.post(this.url + "api/v1/updateCoupon",data,{ headers });
  }

  deleteCouponById(id:any,token:any) {
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });
    return this.http.get(this.url + "api/v1/deleteCouponById/" + id,{headers});
  }
}
