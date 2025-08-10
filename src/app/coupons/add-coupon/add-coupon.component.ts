import { Component } from '@angular/core';
import { WebapiService } from '../../webapi.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-add-coupon',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './add-coupon.component.html',
  styleUrl: './add-coupon.component.css'
})
export class AddCouponComponent {
  token: any = '';
  couponId: any = '';
  isEdit: boolean = false;
  
  couponData: any = {
    code: '',
    type: 'percentage',
    discount: '',
    valid_from: '',
    valid_to: '',
    status: 'active'
  };

  constructor(
    private webapiService: WebapiService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.couponId = this.route.snapshot.paramMap.get('id');
    if (this.couponId) {
      this.isEdit = true;
      this.getCouponById();
    }
  }

  getCouponById() {
    this.webapiService.getCouponById(this.couponId, this.token).subscribe((res: any) => {
      if (res.success) {
        this.couponData = res.data;
        // Format dates for input fields
        this.couponData.valid_from = this.formatDateForInput(this.couponData.valid_from);
        this.couponData.valid_to = this.formatDateForInput(this.couponData.valid_to);
      }
    });
  }

  formatDateForInput(dateString: string): string {
    const date = new Date(dateString);
    return date.toISOString().slice(0, 10);
  }

  saveCoupon() {
    if (!this.validateForm()) {
      return;
    }

    const formData = { ...this.couponData };
    
    if (this.isEdit) {
      this.webapiService.createCoupon(this.token, formData).subscribe((res: any) => {
        if (res.success) {
          alert('Coupon updated successfully');
          this.router.navigate(['/coupons']);
        } else {
          alert(res.msg || 'Error updating coupon');
        }
      });
    } else {
      this.webapiService.createCoupon(this.token, formData).subscribe((res: any) => {
        if (res.success) {
          alert('Coupon created successfully');
          this.router.navigate(['/coupons']);
        } else {
          alert(res.msg || 'Error creating coupon');
        }
      });
    }
  }

  validateForm(): boolean {
    if (!this.couponData.code.trim()) {
      alert('Coupon code is required');
      return false;
    }
    if (!this.couponData.discount || this.couponData.discount <= 0) {
      alert('Discount amount must be greater than 0');
      return false;
    }
    if (this.couponData.type === 'percentage' && this.couponData.discount > 100) {
      alert('Percentage discount cannot exceed 100%');
      return false;
    }
    if (!this.couponData.valid_from) {
      alert('Valid from date is required');
      return false;
    }
    if (!this.couponData.valid_to) {
      alert('Valid to date is required');
      return false;
    }
    if (new Date(this.couponData.valid_from) >= new Date(this.couponData.valid_to)) {
      alert('Valid to date must be after valid from date');
      return false;
    }
    return true;
  }
}