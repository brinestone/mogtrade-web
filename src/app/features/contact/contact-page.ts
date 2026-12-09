import { signal, computed } from '@angular/core';
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { NavbarComponent } from '@app/shared/components/navbar/navbar';

@Component({
  selector: 'app-contact-page',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink, NavbarComponent],
  template: `
    <app-navbar />
    <main class="page-content" role="main">
      <section class="page-hero">
        <div class="container">
          <h1 i18n="@@contact.title">Contact Us</h1>
          <p class="page-description" i18n="@@contact.description">
            Have questions? We'd love to hear from you. Choose the best way to get in touch.
          </p>
        </div>
      </section>
      <section class="contact-content">
        <div class="container">
          <div class="contact-grid">
            <div class="contact-info">
              <h2 i18n="@@contact.getInTouch">Get in Touch</h2>
              <p i18n="@@contact.infoText">
                Our team is here to help. Whether you have questions about features, 
                need technical support, or want to discuss enterprise solutions, 
                we'll get back to you within 24 hours.
              </p>
              <div class="contact-methods">
                <div class="contact-method" *ngFor="let method of contactMethods()">
                  <div class="method-icon" [style.background]="method.gradient">
                    <svg [innerHTML]="method.icon"></svg>
                  </div>
                  <div class="method-details">
                    <h3 [attr.data-i18n]="method.titleKey">{{ method.title }}</h3>
                    <p [attr.data-i18n]="method.descKey">{{ method.description }}</p>
                    <a *ngIf="method.link" [href]="method.link" [attr.data-i18n]="method.ctaKey">{{ method.cta }}</a>
                  </div>
                </div>
              </div>
              <div class="office-hours">
                <h4 i18n="@@contact.officeHours">Office Hours</h4>
                <p i18n="@@contact.hours">Mon–Fri, 9am–6pm EST</p>
                <p i18n="@@contact.responseTime">Typical response: <strong>under 4 hours</strong></p>
              </div>
            </div>
            <div class="contact-form-wrapper">
              <div class="contact-card">
                <header class="form-header">
                  <h3 i18n="@@contact.form.title">Send us a Message</h3>
                  <p i18n="@@contact.form.subtitle">Fill out the form and we'll get back to you</p>
                </header>
                <form [formGroup]="contactForm" (ngSubmit)="onSubmit()" class="contact-form">
                  <div class="form-row">
                    <div class="form-group">
                      <label for="firstName" i18n="@@contact.form.firstName">First Name</label>
                      <input type="text" id="firstName" formControlName="firstName" class="form-input" placeholder="John">
                      @if (contactForm.get('firstName')?.invalid && contactForm.get('firstName')?.touched) {
                        <span class="form-error" i18n="@@contact.form.firstNameError">First name is required</span>
                      }
                    </div>
                    <div class="form-group">
                      <label for="lastName" i18n="@@contact.form.lastName">Last Name</label>
                      <input type="text" id="lastName" formControlName="lastName" class="form-input" placeholder="Doe">
                      @if (contactForm.get('lastName')?.invalid && contactForm.get('lastName')?.touched) {
                        <span class="form-error" i18n="@@contact.form.lastNameError">Last name is required</span>
                      }
                    </div>
                  </div>
                  <div class="form-group">
                    <label for="email" i18n="@@contact.form.email">Email</label>
                    <input type="email" id="email" formControlName="email" class="form-input" placeholder="you@example.com">
                    @if (contactForm.get('email')?.invalid && contactForm.get('email')?.touched) {
                      <span class="form-error" i18n="@@contact.form.emailError">Valid email is required</span>
                    }
                  </div>
                  <div class="form-group">
                    <label for="company" i18n="@@contact.form.company">Company (Optional)</label>
                    <input type="text" id="company" formControlName="company" class="form-input" placeholder="Acme Corp">
                  </div>
                  <div class="form-group">
                    <label for="subject" i18n="@@contact.form.subject">Subject</label>
                    <select id="subject" formControlName="subject" class="form-select">
                      <option value="" disabled i18n="@@contact.form.selectSubject">Select a topic</option>
                      <option value="general" i18n="@@contact.form.subjectGeneral">General Inquiry</option>
                      <option value="support" i18n="@@contact.form.subjectSupport">Technical Support</option>
                      <option value="sales" i18n="@@contact.form.subjectSales">Sales & Enterprise</option>
                      <option value="partnership" i18n="@@contact.form.subjectPartnership">Partnership</option>
                      <option value="press" i18n="@@contact.form.subjectPress">Press & Media</option>
                      <option value="careers" i18n="@@contact.form.subjectCareers">Careers</option>
                      <option value="other" i18n="@@contact.form.subjectOther">Other</option>
                    </select>
                    @if (contactForm.get('subject')?.invalid && contactForm.get('subject')?.touched) {
                      <span class="form-error" i18n="@@contact.form.subjectError">Please select a subject</span>
                    }
                  </div>
                  <div class="form-group">
                    <label for="message" i18n="@@contact.form.message">Message</label>
                    <textarea id="message" formControlName="message" class="form-textarea" placeholder="Tell us how we can help..." rows="5"></textarea>
                    @if (contactForm.get('message')?.invalid && contactForm.get('message')?.touched) {
                      <span class="form-error" i18n="@@contact.form.messageError">Message is required (min 10 characters)</span>
                    }
                  </div>
                  <div class="form-group checkbox-group">
                    <label class="checkbox-label">
                      <input type="checkbox" formControlName="newsletter" class="checkbox">
                      <span i18n="@@contact.form.newsletter">Subscribe to product updates and trading insights</span>
                    </label>
                  </div>
                  <button type="submit" class="btn btn-primary btn-block" [disabled]="contactForm.invalid || isSubmitting()">
                    @if (isSubmitting()) {
                      <span class="btn-spinner" aria-hidden="true"></span>
                      <span i18n="@@contact.form.sending">Sending...</span>
                    } @else {
                      <span i18n="@@contact.form.submit">Send Message</span>
                    }
                  </button>
                  @if (submitStatus() === 'success') {
                    <div class="form-success" i18n="@@contact.form.success">Thanks! We'll get back to you soon.</div>
                  } @else if (submitStatus() === 'error') {
                    <div class="form-error-msg" i18n="@@contact.form.error">Something went wrong. Please try again.</div>
                  }
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section class="faq-section">
        <div class="container">
          <h2 class="section-title" i18n="@@contact.faq.title">Quick Answers</h2>
          <div class="faq-grid">
            <details class="faq-item" *ngFor="let faq of faqs()">
              <summary class="faq-question" [attr.data-i18n]="faq.qKey">{{ faq.question }}</summary>
              <div class="faq-answer" [attr.data-i18n]="faq.aKey">{{ faq.answer }}</div>
            </details>
          </div>
        </div>
      </section>
    </main>
  `,
  styles: [`
    .page-content {
      min-height: calc(100vh - 64px);
    }

    .container {
      max-width: 1280px;
      margin: 0 auto;
      padding: 0 1.5rem;
    }

    .page-hero {
      padding: 6rem 0 4rem;
      text-align: center;
      background: linear-gradient(180deg, var(--surface-color, #fff) 0%, color-mix(in srgb, var(--primary-color, #3b82f6) 3%, transparent) 100%);
    }

    .page-hero h1 {
      font-size: clamp(2.5rem, 5vw, 4rem);
      font-weight: 800;
      color: var(--text-primary, #111827);
      margin: 0 0 1rem;
    }

    .page-description {
      font-size: 1.25rem;
      color: var(--text-secondary, #6b7280);
      max-width: 600px;
      margin: 0 auto;
    }

    .contact-content {
      padding: 2rem 0 6rem;
    }

    .contact-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 4rem;
      align-items: start;
    }

    .contact-info h2 {
      font-size: clamp(1.75rem, 3vw, 2.25rem);
      font-weight: 700;
      color: var(--text-primary, #111827);
      margin: 0 0 1rem;
    }

    .contact-info > p {
      font-size: 1.125rem;
      line-height: 1.7;
      color: var(--text-secondary, #6b7280);
      margin: 0 0 2rem;
    }

    .contact-methods {
      display: flex;
      flex-direction: column;
      gap: 1.5rem;
      margin-bottom: 2rem;
    }

    .contact-method {
      display: flex;
      gap: 1rem;
    }

    .method-icon {
      flex-shrink: 0;
      width: 48px;
      height: 48px;
      display: flex;
      align-items: center;
      justify-content: center;
      border-radius: 0.75rem;
    }

    .method-icon svg {
      width: 24px;
      height: 24px;
      color: white;
    }

    .method-details h3 {
      font-size: 1rem;
      font-weight: 600;
      color: var(--text-primary, #111827);
      margin: 0 0 0.25rem;
    }

    .method-details p {
      font-size: 0.875rem;
      color: var(--text-secondary, #6b7280);
      margin: 0 0 0.5rem;
    }

    .method-details a {
      font-size: 0.875rem;
      font-weight: 500;
      color: var(--primary-color, #3b82f6);
      text-decoration: none;
    }

    .method-details a:hover {
      text-decoration: underline;
    }

    .office-hours {
      padding-top: 1.5rem;
      border-top: 1px solid var(--border-color, #e5e7eb);
    }

    .office-hours h4 {
      font-size: 0.875rem;
      font-weight: 600;
      color: var(--text-primary, #111827);
      margin: 0 0 0.5rem;
    }

    .office-hours p {
      font-size: 0.875rem;
      color: var(--text-secondary, #6b7280);
      margin: 0.25rem 0;
    }

    .contact-form-wrapper {
      position: sticky;
      top: 100px;
    }

    .contact-card {
      background: var(--surface-color, #fff);
      border: 1px solid var(--border-color, #e5e7eb);
      border-radius: 1rem;
      padding: 2rem;
      box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
    }

    .form-header {
      margin-bottom: 1.5rem;
    }

    .form-header h3 {
      font-size: 1.25rem;
      font-weight: 700;
      color: var(--text-primary, #111827);
      margin: 0 0 0.5rem;
    }

    .form-header p {
      font-size: 0.875rem;
      color: var(--text-secondary, #6b7280);
      margin: 0;
    }

    .contact-form {
      display: flex;
      flex-direction: column;
      gap: 1.25rem;
    }

    .form-row {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 1rem;
    }

    .form-group {
      display: flex;
      flex-direction: column;
      gap: 0.375rem;
    }

    .form-group label {
      font-size: 0.875rem;
      font-weight: 500;
      color: var(--text-primary, #111827);
    }

    .form-input,
    .form-select,
    .form-textarea {
      width: 100%;
      padding: 0.75rem 1rem;
      font-size: 1rem;
      font-family: inherit;
      color: var(--text-primary, #111827);
      background: var(--surface-color, #fff);
      border: 1px solid var(--border-color, #e5e7eb);
      border-radius: 0.5rem;
      outline: none;
      transition: all 0.15s ease;
    }

    .form-input::placeholder,
    .form-textarea::placeholder {
      color: var(--text-muted, #9ca3af);
    }

    .form-input:hover,
    .form-select:hover,
    .form-textarea:hover {
      border-color: var(--primary-color, #3b82f6);
    }

    .form-input:focus,
    .form-select:focus,
    .form-textarea:focus {
      border-color: var(--primary-color, #3b82f6);
      box-shadow: 0 0 0 3px var(--primary-light, #dbeafe);
    }

    .form-textarea {
      min-height: 120px;
      resize: vertical;
    }

    .form-error {
      font-size: 0.75rem;
      color: var(--error-color, #ef4444);
    }

    .checkbox-group {
      margin-top: 0.5rem;
    }

    .checkbox-label {
      display: flex;
      align-items: flex-start;
      gap: 0.5rem;
      font-size: 0.875rem;
      color: var(--text-secondary, #6b7280);
      cursor: pointer;
      line-height: 1.5;
    }

    .checkbox {
      width: 18px;
      height: 18px;
      accent-color: var(--primary-color, #3b82f6);
      margin-top: 0.125rem;
      flex-shrink: 0;
    }

    .btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 0.5rem;
      width: 100%;
      padding: 0.875rem 1.5rem;
      font-size: 1rem;
      font-weight: 600;
      border-radius: 0.5rem;
      border: 1px solid transparent;
      cursor: pointer;
      transition: all 0.15s ease;
      text-decoration: none;
    }

    .btn-block {
      width: 100%;
    }

    .btn-primary {
      background: var(--primary-color, #3b82f6);
      color: white;
    }

    .btn-primary:hover:not(:disabled) {
      background: var(--primary-dark, #2563eb);
    }

    .btn-primary:disabled {
      opacity: 0.6;
      cursor: not-allowed;
    }

    .btn-spinner {
      width: 18px;
      height: 18px;
      border: 2px solid rgba(255, 255, 255, 0.3);
      border-top-color: white;
      border-radius: 50%;
      animation: spin 0.8s linear infinite;
    }

    @keyframes spin {
      to { transform: rotate(360deg); }
    }

    .form-success {
      padding: 0.75rem 1rem;
      background: color-mix(in srgb, var(--success-color, #10b981) 10%, transparent);
      color: var(--success-color, #10b981);
      border-radius: 0.5rem;
      font-size: 0.875rem;
      text-align: center;
      animation: fadeIn 0.3s ease-out;
    }

    .form-error-msg {
      padding: 0.75rem 1rem;
      background: color-mix(in srgb, var(--error-color, #ef4444) 10%, transparent);
      color: var(--error-color, #ef4444);
      border-radius: 0.5rem;
      font-size: 0.875rem;
      text-align: center;
      animation: fadeIn 0.3s ease-out;
    }

    @keyframes fadeIn {
      from { opacity: 0; transform: translateY(-4px); }
      to { opacity: 1; transform: translateY(0); }
    }

    .faq-section {
      padding: 6rem 0;
      background: var(--surface-color, #fff);
      border-top: 1px solid var(--border-color, #e5e7eb);
    }

    .section-title {
      font-size: clamp(2rem, 3vw, 2.5rem);
      font-weight: 700;
      color: var(--text-primary, #111827);
      text-align: center;
      margin: 0 0 2rem;
    }

    .faq-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
      gap: 1rem;
      max-width: 800px;
      margin: 0 auto;
    }

    .faq-item {
      background: var(--surface-color, #fff);
      border: 1px solid var(--border-color, #e5e7eb);
      border-radius: 0.75rem;
      overflow: hidden;
    }

    .faq-question {
      display: flex;
      align-items: center;
      justify-content: space-between;
      width: 100%;
      padding: 1.25rem 1.5rem;
      font-size: 1rem;
      font-weight: 600;
      color: var(--text-primary, #111827);
      background: transparent;
      border: none;
      cursor: pointer;
      text-align: left;
      list-style: none;
    }

    .faq-question::-webkit-details-marker {
      display: none;
    }

    .faq-question::after {
      content: '+';
      font-size: 1.25rem;
      font-weight: 600;
      color: var(--text-muted, #9ca3af);
      transition: transform 0.2s ease;
    }

    details[open] .faq-question::after {
      transform: rotate(45deg);
    }

    .faq-answer {
      padding: 0 1.5rem 1.5rem;
      font-size: 0.9375rem;
      line-height: 1.7;
      color: var(--text-secondary, #6b7280);
    }

    @media (max-width: 768px) {
      .contact-grid {
        grid-template-columns: 1fr;
        gap: 2rem;
      }

      .contact-form-wrapper {
        position: static;
      }

      .form-row {
        grid-template-columns: 1fr;
      }
    }

    @media (prefers-color-scheme: dark) {
      .contact-card {
        background: var(--surface-color, #1f2937);
        border-color: var(--border-color, #374151);
      }

      .form-input,
      .form-select,
      .form-textarea {
        background: var(--surface-color, #1f2937);
        border-color: var(--border-color, #374151);
      }

      .form-input:hover,
      .form-select:hover,
      .form-textarea:hover {
        border-color: var(--primary-color, #60a5fa);
      }

      .form-input:focus,
      .form-select:focus,
      .form-textarea:focus {
        border-color: var(--primary-color, #60a5fa);
        box-shadow: 0 0 0 3px var(--primary-light, #1e3a5f);
      }

      .office-hours {
        border-color: var(--border-color, #374151);
      }

      .faq-item {
        background: var(--surface-color, #1f2937);
        border-color: var(--border-color, #374151);
      }
    }
  `]
})
export class ContactPageComponent {
  readonly contactForm: FormGroup;
  readonly isSubmitting = signal(false);
  readonly submitStatus = signal<'idle' | 'success' | 'error'>('idle');

  constructor(private fb: FormBuilder) {
    this.contactForm = this.fb.group({
      firstName: ['', Validators.required],
      lastName: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      company: [''],
      subject: ['', Validators.required],
      message: ['', [Validators.required, Validators.minLength(10)]],
      newsletter: [false]
    });
  }

  onSubmit(): void {
    if (this.contactForm.invalid) {
      this.contactForm.markAllAsTouched();
      return;
    }

    this.isSubmitting.set(true);
    this.submitStatus.set('idle');

    // Simulate API call
    setTimeout(() => {
      this.isSubmitting.set(false);
      this.submitStatus.set('success');
      this.contactForm.reset();
    }, 1500);
  }

  readonly contactMethods = signal([
    {
      title: 'General Support',
      titleKey: 'contact.methods.support.title',
      description: 'Technical issues, account help, and general questions',
      descKey: 'contact.methods.support.desc',
      icon: `<path d="M18 8A6 6 0 0 0 6 8C4.89 8 4 8.89 4 10V18A2 2 0 0 0 6 20H18A2 2 0 0 0 20 18V10C20 8.89 19.11 8 18 8Z"></path><path d="M13.73 21A2 2 0 0 1 12 23A2 2 0 0 1 10.27 21"></path><path d="M12.66 14.23A4 4 0 0 0 12 12.23"></path>`,
      gradient: 'linear-gradient(135deg, #3b82f6, #1d4ed8)',
      cta: 'Email Support',
      ctaKey: 'contact.methods.support.cta',
      link: 'mailto:support@mogtrade.com'
    },
    {
      title: 'Sales & Enterprise',
      titleKey: 'contact.methods.sales.title',
      description: 'Custom plans, volume pricing, and dedicated support',
      descKey: 'contact.methods.sales.desc',
      icon: `<path d="M21 15A2 2 0 0 1 19.24 15.84L12 21.67 4.76 15.84A2 2 0 0 1 3 15V9A2 2 0 0 1 4.76 8.16L12 2.33 19.24 8.16A2 2 0 0 1 21 9V15Z"></path><path d="M15 9V9A2 2 0 0 0 9 9"></path>`,
      gradient: 'linear-gradient(135deg, #10b981, #059669)',
      cta: 'Contact Sales',
      ctaKey: 'contact.methods.sales.cta',
      link: 'mailto:sales@mogtrade.com'
    },
    {
      title: 'Partnerships',
      titleKey: 'contact.methods.partnership.title',
      description: 'API partnerships, integrations, and platform collaborations',
      descKey: 'contact.methods.partnership.desc',
      icon: `<path d="M12 2L2 7L12 12L22 7L12 2Z"></path><path d="M2 17L12 22L22 17"></path>`,
      gradient: 'linear-gradient(135deg, #8b5cf6, #7c3aed)',
      cta: 'Partner With Us',
      ctaKey: 'contact.methods.partnership.cta',
      link: 'mailto:partners@mogtrade.com'
    },
    {
      title: 'Press & Media',
      titleKey: 'contact.methods.press.title',
      description: 'Press inquiries, brand assets, and interview requests',
      descKey: 'contact.methods.press.desc',
      icon: `<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path><path d="M6.5 2H20V20H6.5A2.5 2.5 0 0 1 4 17.5V19.5"></path><path d="M10 15H18"></path><path d="M10 11H18"></path><path d="M10 7H14"></path>`,
      gradient: 'linear-gradient(135deg, #f59e0b, #d97706)',
      cta: 'Press Kit',
      ctaKey: 'contact.methods.press.cta',
      link: 'mailto:press@mogtrade.com'
    }
  ]);

  readonly faqs = signal([
    {
      question: 'How long does it take to get a response?',
      qKey: 'contact.faq.q1',
      answer: 'We typically respond within 4 hours during business hours (Mon-Fri, 9am-6pm EST). For urgent technical issues, please mention "URGENT" in your subject line.',
      aKey: 'contact.faq.a1'
    },
    {
      question: 'Do you offer phone support?',
      qKey: 'contact.faq.q2',
      answer: 'Phone support is available for Enterprise customers. All other plans receive priority email and live chat support.',
      aKey: 'contact.faq.a2'
    },
    {
      question: 'Can I schedule a demo with the team?',
      qKey: 'contact.faq.q3',
      answer: 'Absolutely! Select "Sales & Enterprise" as your subject and mention you\'d like a demo. Our team will reach out to schedule a personalized walkthrough.',
      aKey: 'contact.faq.a3'
    },
    {
      question: 'Where can I find the API documentation?',
      qKey: 'contact.faq.q4',
      answer: 'Our complete API documentation is available at /docs/api. You can also access the OpenAPI spec directly from the developer portal.',
      aKey: 'contact.faq.a4'
    }
  ]);
}