import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PickupPointOrdersComponent } from './pickup-point-orders.component';

describe('PickupPointOrdersComponent', () => {
  let component: PickupPointOrdersComponent;
  let fixture: ComponentFixture<PickupPointOrdersComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PickupPointOrdersComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(PickupPointOrdersComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
