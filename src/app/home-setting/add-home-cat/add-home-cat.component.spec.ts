import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddHomeCatComponent } from './add-home-cat.component';

describe('AddHomeCatComponent', () => {
  let component: AddHomeCatComponent;
  let fixture: ComponentFixture<AddHomeCatComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AddHomeCatComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(AddHomeCatComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
