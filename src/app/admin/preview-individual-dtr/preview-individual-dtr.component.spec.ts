import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { PreviewIndividualDtrComponent } from './preview-individual-dtr.component';

describe('PreviewIndividualDtrComponent', () => {
  let component: PreviewIndividualDtrComponent;
  let fixture: ComponentFixture<PreviewIndividualDtrComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ PreviewIndividualDtrComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(PreviewIndividualDtrComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
