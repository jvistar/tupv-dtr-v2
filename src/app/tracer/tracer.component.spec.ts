import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { TracerComponent } from './tracer.component';

describe('TracerComponent', () => {
  let component: TracerComponent;
  let fixture: ComponentFixture<TracerComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ TracerComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(TracerComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
