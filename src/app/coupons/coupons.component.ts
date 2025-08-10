import { Component } from '@angular/core';
import { WebapiService } from '../webapi.service';
import { CommonModule } from '@angular/common';
import { NgxPaginationModule } from 'ngx-pagination';

@Component({
  selector: 'app-coupons',
  standalone: true,
  imports: [CommonModule, NgxPaginationModule],
  templateUrl: './coupons.component.html',
  styleUrl: './coupons.component.css'
})
export class CouponsComponent {
  token: any = '';
  couponList: any;
  filter: any = {
    size: 10,
    pageNo: 1,
    search: ''
  }
  total: any = 0;
  p = 1;

  constructor(private webapiService: WebapiService) {}

  ngOnInit(): void {
    this.getAllCouponsAdmin(this.token);
  }

  getAllCouponsAdmin(token: any) {
    this.webapiService.getAllCouponsAdmin(token, this.filter).subscribe((res: any) => {
      if (res.success) {
        this.couponList = res.data;
        this.total = res.total;
      } else {
        this.couponList = [];
      }
    });
  }

  search(e: any) {
    if (e.target.value) {
      this.filter.search = e.target.value;
      this.getAllCouponsAdmin(this.token);
    } else {
      this.filter.search = '';
      this.getAllCouponsAdmin(this.token);
    }
  }

  deleteCoupon(id: any) {
    let conf = confirm("Are you sure you want to delete this Coupon?");
    if (conf) {
      this.webapiService.deleteCouponById(id, this.token).subscribe((res: any) => {
        if (res.success) {
          alert(res.msg);
          location.reload();
        } else {
          alert(res.msg);
        }
      });
    }
  }

  onTableDataChange(event: any) {
    this.filter.pageNo = event;
    this.getAllCouponsAdmin(this.token);
    this.p = event;
  }
}