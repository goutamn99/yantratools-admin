import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InhouseProductsComponent } from './inhouse-products.component';

describe('InhouseProductsComponent', () => {
  let component: InhouseProductsComponent;
  let fixture: ComponentFixture<InhouseProductsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [InhouseProductsComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(InhouseProductsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
