import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FormCarburantsComponent } from './form-carburants.component';

describe('FormCarburantsComponent', () => {
  let component: FormCarburantsComponent;
  let fixture: ComponentFixture<FormCarburantsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FormCarburantsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FormCarburantsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
