import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ManifestOrderComponent } from './manifest-order.component';

describe('ManifestOrderComponent', () => {
  let component: ManifestOrderComponent;
  let fixture: ComponentFixture<ManifestOrderComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ManifestOrderComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(ManifestOrderComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
