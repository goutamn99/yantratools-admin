import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CmsSubSubCategoryComponent } from './cms-sub-sub-category.component';

describe('CmsSubSubCategoryComponent', () => {
  let component: CmsSubSubCategoryComponent;
  let fixture: ComponentFixture<CmsSubSubCategoryComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CmsSubSubCategoryComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(CmsSubSubCategoryComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
