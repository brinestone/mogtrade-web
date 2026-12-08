import { TestBed, ComponentFixture } from '@angular/core/testing';
import { ResetSentPage } from './reset-sent.page';
import { ActivatedRoute } from '@angular/router';

describe('ResetSentPage', () => {
  let fixture: ComponentFixture<ResetSentPage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ResetSentPage],
      providers: [
        { provide: ActivatedRoute, useValue: { snapshot: { queryParams: { email: 'test@example.com' } } } },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(ResetSentPage);
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should display email in template', () => {
    const emailDisplay = fixture.nativeElement.querySelector('strong');
    expect(emailDisplay?.textContent).toBe('test@example.com');
  });

  it('should have resend email button', () => {
    const button = fixture.nativeElement.querySelector('button');
    expect(button).toBeTruthy();
    expect(button?.textContent).toContain('Resend Email');
  });
});