import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ExportOrderSummaryComponent } from './export-order-summary.component';

describe('ExportOrderSummaryComponent', () => {
  let component: ExportOrderSummaryComponent;
  let fixture: ComponentFixture<ExportOrderSummaryComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ExportOrderSummaryComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(ExportOrderSummaryComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
