import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { AdjustDtrComponent } from './adjust-dtr.component';

describe('AdjustDtrComponent', () => {
  let component: AdjustDtrComponent;
  let fixture: ComponentFixture<AdjustDtrComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ AdjustDtrComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(AdjustDtrComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
