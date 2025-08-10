import { Routes } from '@angular/router';
import { LoginComponent } from './login/login.component';
import { DashboardComponent } from './dashboard/dashboard.component';
import { BrandsComponent } from './brands/brands.component';
import { CategoryComponent } from './category/category.component';
import { SubCategoryComponent } from './sub-category/sub-category.component';
import { SubSubCategoryComponent } from './sub-sub-category/sub-sub-category.component';
import { InhouseProductsComponent } from './inhouse-products/inhouse-products.component';
import { DigitalProductsComponent } from './digital-products/digital-products.component';
import { BulkImportComponent } from './bulk-import/bulk-import.component';
import { ProductReviewsComponent } from './product-reviews/product-reviews.component';
import { ProductQuestionsComponent } from './product-questions/product-questions.component';
import { FlashDealComponent } from './flash-deal/flash-deal.component';
import { OrdersComponent } from './orders/orders.component';
import { DetailsComponent } from './orders/details/details.component';
import { PickupPointOrdersComponent } from './orders/pickup-point-orders/pickup-point-orders.component';
import { SalesComponent } from './orders/sales/sales.component';
import { RequestCallbackComponent } from './request-callback/request-callback.component';
import { SellersComponent } from './sellers/sellers.component';
import { CustomersComponent } from './customers/customers.component';
import { ConversationComponent } from './conversation/conversation.component';
import { BlogsComponent } from './blogs/blogs.component';
import { CmsCategoryComponent } from './cms-category/cms-category.component';
import { CmsSubCategoryComponent } from './cms-sub-category/cms-sub-category.component';
import { CmsSubSubCategoryComponent } from './cms-sub-sub-category/cms-sub-sub-category.component';
import { AddProductComponent } from './inhouse-products/add-product/add-product.component';
import { authGuard } from './auth.guard';
import { AddBrandsComponent } from './brands/add-brands/add-brands.component';
import { AddCategoryComponent } from './category/add-category/add-category.component';
import { AddSubcategoryComponent } from './sub-category/add-subcategory/add-subcategory.component';
import { AddSubSubcategoryComponent } from './sub-sub-category/add-sub-subcategory/add-sub-subcategory.component';
import { ModelDataComponent } from './model-data/model-data.component';
import { EditQuestionComponent } from './product-questions/edit-question/edit-question.component';
import { AddBlogsComponent } from './blogs/add-blogs/add-blogs.component';
import { SupportTicketComponent } from './support-ticket/support-ticket.component';
import { ViewTicketComponent } from './support-ticket/view-ticket/view-ticket.component';
import { ShowConversationComponent } from './conversation/show-conversation/show-conversation.component';
import { PolicyPageComponent } from './policy-page/policy-page.component';
import { StaffComponent } from './staff/staff.component';
import { AddStaffComponent } from './staff/add-staff/add-staff.component';
import { AddRolesComponent } from './roles/add-roles/add-roles.component';
import { RolesComponent } from './roles/roles.component';
import { HomeSettingComponent } from './home-setting/home-setting.component';
import { AddSliderComponent } from './home-setting/add-slider/add-slider.component';
import { AddBannerComponent } from './home-setting/add-banner/add-banner.component';
import { AddHomeCatComponent } from './home-setting/add-home-cat/add-home-cat.component';
import { BulkExportComponent } from './bulk-export/bulk-export.component';
import { ProfileComponent } from './profile/profile.component';
import { SeoSettingComponent } from './seo-setting/seo-setting.component';
import { ExportOrderSummaryComponent } from './export-order-summary/export-order-summary.component';
import { CreateShipmentComponent } from './shipment/create-shipment/create-shipment.component';
import { ManifestOrderComponent } from './shipment/manifest-order/manifest-order.component';
import { UnshippedComponent } from './shipment/unshipped/unshipped.component';
import { WarehouseComponent } from './shipment/warehouse/warehouse.component';
import { AddWarehouseComponent } from './shipment/warehouse/add-warehouse/add-warehouse.component';
import { CouponsComponent } from './coupons/coupons.component';
import { AddCouponComponent } from './coupons/add-coupon/add-coupon.component';

export const routes: Routes = [
  {path:'', component: LoginComponent},
  {path:'profile', component: ProfileComponent,canActivate: [authGuard]},
  {path:'dashboard', component: DashboardComponent,canActivate: [authGuard]},
  {path:'brands', component: BrandsComponent,canActivate: [authGuard]},
  {path:'categories',component:CategoryComponent,canActivate: [authGuard]},
  {path:'subcategories', component: SubCategoryComponent,canActivate: [authGuard]},
  {path:'subsubcategories',component:SubSubCategoryComponent,canActivate: [authGuard]},
  {path:'inhouse-products',component:InhouseProductsComponent,canActivate: [authGuard]},
  {path:'digital-products', component:DigitalProductsComponent,canActivate: [authGuard]},
  {path:'product-bulk-upload',component:BulkImportComponent,canActivate: [authGuard]},
  {path:'product-bulk-export',component:BulkExportComponent,canActivate: [authGuard]},
  {path:'product-reviews',component:ProductReviewsComponent,canActivate: [authGuard]},
  {path:'product-questions',component:ProductQuestionsComponent,canActivate: [authGuard]},
  {path:'edit-questions/:id',component:EditQuestionComponent,canActivate: [authGuard]},
  {path:'flash-deals',component:FlashDealComponent,canActivate: [authGuard]},
  {path:'orders',component:OrdersComponent,canActivate: [authGuard]},
  {path:'detail/:id',component:DetailsComponent,canActivate: [authGuard]},
  {path:'create-shipment/:id',component:CreateShipmentComponent,canActivate: [authGuard]},
  {path:'manifest-order/:id',component:ManifestOrderComponent,canActivate: [authGuard]},
  {path:'orders_by_pickup_point',component:PickupPointOrdersComponent,canActivate: [authGuard]},
  {path:'sales',component:SalesComponent,canActivate: [authGuard]},
  {path:'request_callback',component:RequestCallbackComponent,canActivate: [authGuard]},
  {path:'model_callback',component:ModelDataComponent,canActivate: [authGuard]},
  {path:'sellers',component:SellersComponent,canActivate: [authGuard]},
  {path:'add-staff',component:AddStaffComponent,canActivate: [authGuard]},
  {path:'add-staff/:id',component:AddStaffComponent,canActivate: [authGuard]},
  {path:'staff',component:StaffComponent,canActivate: [authGuard]},
  {path:'add-role',component:AddRolesComponent,canActivate: [authGuard]},
  {path:'add-role/:id',component:AddRolesComponent,canActivate: [authGuard]},
  {path:'roles',component:RolesComponent,canActivate: [authGuard]},
  {path:'customers',component:CustomersComponent,canActivate: [authGuard]},
  {path:'conversations',component:ConversationComponent,canActivate: [authGuard]},
  {path:'blogs',component:BlogsComponent,canActivate: [authGuard]},
  {path:'add-blogs',component:AddBlogsComponent,canActivate: [authGuard]},
  {path:'add-blogs/:id',component:AddBlogsComponent,canActivate: [authGuard]},
  {path:'cms-category', component:CmsCategoryComponent,canActivate: [authGuard]},
  {path:'cms-subcategory',component:CmsSubCategoryComponent,canActivate: [authGuard]},
  {path:'cms-subsubcategory',component:CmsSubSubCategoryComponent,canActivate: [authGuard]},
  {path:'add-product',component:AddProductComponent,canActivate: [authGuard]},
  {path:'add-product/:id',component:AddProductComponent,canActivate: [authGuard]},
  {path:'add-brand',component:AddBrandsComponent,canActivate: [authGuard]},
  {path:'add-brand/:id',component:AddBrandsComponent,canActivate: [authGuard]},
  {path:'add-category',component:AddCategoryComponent,canActivate: [authGuard]},
  {path:'add-category/:id',component:AddCategoryComponent,canActivate: [authGuard]},
  {path:'add-subcategory',component:AddSubcategoryComponent,canActivate: [authGuard]},
  {path:'add-subcategory/:id',component:AddSubcategoryComponent,canActivate: [authGuard]},
  {path:'add-subsubcategory',component:AddSubSubcategoryComponent,canActivate: [authGuard]},
  {path:'add-subsubcategory/:id',component:AddSubSubcategoryComponent,canActivate: [authGuard]},
  {path:'support-ticket',component:SupportTicketComponent,canActivate: [authGuard]},
  {path:'support-ticket/:id',component:ViewTicketComponent,canActivate: [authGuard]},
  {path:'view-conversation/:id',component:ShowConversationComponent,canActivate: [authGuard]},
  {path:'policy/:id',component:PolicyPageComponent,canActivate: [authGuard]},
  {path:'frontend_settings',component:HomeSettingComponent,canActivate: [authGuard]},
  {path:'add-slider',component:AddSliderComponent,canActivate: [authGuard]},
  {path:'add-slider/:id',component:AddSliderComponent,canActivate: [authGuard]},
  {path:'add-banner',component:AddBannerComponent,canActivate: [authGuard]},
  {path:'add-banner/:id',component:AddBannerComponent,canActivate: [authGuard]},
  {path:'add-homecat',component:AddHomeCatComponent,canActivate: [authGuard]},
  {path:'seosetting',component:SeoSettingComponent,canActivate: [authGuard]},
  {path:'export-order-summary',component:ExportOrderSummaryComponent,canActivate: [authGuard]},
  {path:'unshipped',component:UnshippedComponent,canActivate: [authGuard]},
  {path:'warehouse',component:WarehouseComponent,canActivate: [authGuard]},
  {path:'add-warehouse',component:AddWarehouseComponent,canActivate: [authGuard]},
  {path:'coupons',component:CouponsComponent,canActivate: [authGuard]},
  {path:'add-coupon',component:AddCouponComponent,canActivate: [authGuard]},
  {path:'add-coupon/:id',component:AddCouponComponent,canActivate: [authGuard]},


];
