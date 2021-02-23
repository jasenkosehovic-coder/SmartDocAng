import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { AllroomAllotmentComponent } from './allroom-allotment.component';

describe('AllroomAllotmentComponent', () => {
  let component: AllroomAllotmentComponent;
  let fixture: ComponentFixture<AllroomAllotmentComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ AllroomAllotmentComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(AllroomAllotmentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
