import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ConsoleLayoutLayout } from './console-layout.layout';

describe('ConsoleLayoutLayout', () => {
  let component: ConsoleLayoutLayout;
  let fixture: ComponentFixture<ConsoleLayoutLayout>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ConsoleLayoutLayout],
    }).compileComponents();

    fixture = TestBed.createComponent(ConsoleLayoutLayout);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
