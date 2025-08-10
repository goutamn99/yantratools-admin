import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CmsSubCategoryComponent } from './cms-sub-category.component';

describe('CmsSubCategoryComponent', () => {
  let component: CmsSubCategoryComponent;
  let fixture: ComponentFixture<CmsSubCategoryComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CmsSubCategoryComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(CmsSubCategoryComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
