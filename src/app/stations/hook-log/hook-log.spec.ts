import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HookLog } from './hook-log';

describe('HookLog', () => {
  let component: HookLog;
  let fixture: ComponentFixture<HookLog>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HookLog],
    }).compileComponents();

    fixture = TestBed.createComponent(HookLog);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
