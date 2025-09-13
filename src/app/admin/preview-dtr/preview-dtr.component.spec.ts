import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { PreviewDtrComponent } from './preview-dtr.component';

describe('PreviewDtrComponent', () => {
  let component: PreviewDtrComponent;
  let fixture: ComponentFixture<PreviewDtrComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ PreviewDtrComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(PreviewDtrComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
