import { TestBed, ComponentFixture } from '@angular/core/testing';
import { PasswordInput } from './password-input';
import { vi, describe, it, expect, beforeEach } from 'vitest';

describe('PasswordInput', () => {
  let component: PasswordInput;
  let fixture: ComponentFixture<PasswordInput>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PasswordInput],
    }).compileComponents();

    fixture = TestBed.createComponent(PasswordInput);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should render password input with default type password', () => {
    const input = fixture.nativeElement.querySelector('input');
    expect(input).toBeTruthy();
    expect(input.type).toBe('password');
  });

  it('should have default placeholder', () => {
    const input = fixture.nativeElement.querySelector('input');
    expect(input.placeholder).toBe('********');
  });

  it('should accept custom placeholder', () => {
    fixture.componentRef.setInput('placeholder', 'Enter password');
    fixture.detectChanges();
    const input = fixture.nativeElement.querySelector('input');
    expect(input.placeholder).toBe('Enter password');
  });

  it('should accept custom inputId', () => {
    fixture.componentRef.setInput('inputId', 'custom-password');
    fixture.detectChanges();
    const input = fixture.nativeElement.querySelector('input');
    expect(input.id).toBe('custom-password');
  });

  it('should accept custom autocomplete', () => {
    fixture.componentRef.setInput('autocomplete', 'current-password');
    fixture.detectChanges();
    const input = fixture.nativeElement.querySelector('input');
    expect(input.autocomplete).toBe('current-password');
  });

  it('should be disabled when disabled input is true', () => {
    fixture.componentRef.setInput('disabled', true);
    fixture.detectChanges();
    const input = fixture.nativeElement.querySelector('input');
    expect(input.disabled).toBe(true);
  });

  it('should be readonly when readonly input is true', () => {
    fixture.componentRef.setInput('readonly', true);
    fixture.detectChanges();
    const input = fixture.nativeElement.querySelector('input');
    expect(input.readOnly).toBe(true);
  });

  it('should toggle to text type when eye button is clicked', () => {
    const eyeButton = fixture.nativeElement.querySelector('button');
    expect(eyeButton).toBeTruthy();

    eyeButton.click();
    fixture.detectChanges();

    const input = fixture.nativeElement.querySelector('input');
    expect(input.type).toBe('text');
  });

  it('should toggle back to password type when eye button is clicked again', () => {
    const eyeButton = fixture.nativeElement.querySelector('button');
    
    eyeButton.click();
    fixture.detectChanges();
    let input = fixture.nativeElement.querySelector('input');
    expect(input.type).toBe('text');

    eyeButton.click();
    fixture.detectChanges();
    input = fixture.nativeElement.querySelector('input');
    expect(input.type).toBe('password');
  });

  it('should update value signal when input changes', () => {
    const input = fixture.nativeElement.querySelector('input');
    input.value = 'test123';
    input.dispatchEvent(new Event('input'));
    fixture.detectChanges();

    expect(component.value()).toBe('test123');
  });

  it('should have data-testid attribute', () => {
    const input = fixture.nativeElement.querySelector('input');
    expect(input.getAttribute('data-testid')).toBe('password-field');
  });
});