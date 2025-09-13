import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { ScannedLogsComponent } from './scanned-logs.component';

describe('ScannedLogsComponent', () => {
  let component: ScannedLogsComponent;
  let fixture: ComponentFixture<ScannedLogsComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ ScannedLogsComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ScannedLogsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
