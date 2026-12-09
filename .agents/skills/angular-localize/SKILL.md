
---
name: angular-localize
description: Comprehensive guide for setting up, extracting, translating, and building multi-locale Angular applications using @angular/localize.
---

# `@angular/localize` Skill

Use this skill when implementing internationalization (i18n) in Angular applications with `@angular/localize`, including setup, template `i18n` attributes, `$localize` tagged templates, ICU expressions, message extraction, and multi-locale builds.

---

## 1. Installation & Setup

Install the `@angular/localize` package via Angular CLI (automatically adds the polyfill import to `angular.json` and `tsconfig.app.json`):

```bash
ng add @angular/localize
```

Verify that `@angular/localize/init` is present in `tsconfig.app.json` (and `tsconfig.spec.json` if running unit tests with `$localize`):

```json
{
  "compilerOptions": {
    "types": ["@angular/localize"]
  }
}
```

---

## 2. Marking Text for Translation

### A. In Component Templates (`i18n`)

Add the `i18n` attribute to any HTML element. Always include a **meaning**, **description**, and a stable **custom ID** (`@@customId`) to prevent translation loss when text changes slightly.

**Format:** `i18n="[meaning|]description@@id"`

```html
<!-- Basic element with description and custom ID -->
<h1 i18n="Main page welcome header@@home.welcomeTitle">
  Welcome to our platform!
</h1>

<!-- With meaning + description + custom ID -->
<button i18n="Action button to submit form|Submit button on registration page@@auth.submitBtn">
  Create Account
</button>

<!-- Translating HTML attributes (i18n-<attribute>) -->
<img
  src="logo.png"
  alt="Company Logo"
  i18n-alt="Brand logo alt text@@brand.logoAlt"
/>

<!-- Translating text without creating a wrapper DOM element -->
<ng-container i18n="Status message@@status.loading">
  Loading your dashboard...
</ng-container>
```

### B. ICU Expressions (Plurals & Select)

Use ICU message syntax for dynamic pluralization and gender/category selection:

```html
<!-- Pluralization -->
<span i18n="Unread notification count@@notifications.unreadCount">
  {count, plural, =0 {No unread messages} =1 {1 unread message} other {{{count}} unread messages}}
</span>

<!-- Select (gender/role/enum) -->
<span i18n="User role label@@user.roleLabel">
  {role, select, admin {Administrator} editor {Content Editor} other {Viewer}}
</span>
```

### C. In TypeScript Code (`$localize`)

Use the `$localize` tagged template literal for strings in services, components, or validation messages:

```typescript
// Syntax: $localize`:[meaning|]description@@id:Default text ${variable}:placeholderName:`

const welcomeToast = $localize`:Toast greeting@@toast.welcome:Welcome back, ${userName}:userName:!`;

const itemCount = $localize`:Item summary@@cart.itemCount:{count, plural, =0 {Empty cart} =1 {1 item} other {{{count}} items}}`;
```

---

## 3. Extracting Translation Source Files

Extract all `i18n` and `$localize` messages into a source translation file (XLIFF 1.2, XLIFF 2.0, or JSON):

```bash
# Default (creates src/locale/messages.xlf)
ng extract-i18n

# Recommended: JSON or XLIFF 2.0 in a dedicated locale folder
ng extract-i18n --output-path src/locale --format xlf2
```

Copy the generated `messages.xlf` file for each target locale (e.g., `messages.fr.xlf`, `messages.es.xlf`) and populate `<target>` tags.

---

## 4. Configuring Multi-Locale Builds (`angular.json`)

Configure `i18n` and build configurations in `angular.json`:

```json
{
  "projects": {
    "my-app": {
      "i18n": {
        "sourceLocale": "en-US",
        "locales": {
          "fr": {
            "translation": "src/locale/messages.fr.xlf",
            "baseHref": "/fr/"
          },
          "de": {
            "translation": "src/locale/messages.de.xlf",
            "baseHref": "/de/"
          }
        }
      },
      "architect": {
        "build": {
          "options": {
            "localize": true,
            "i18nMissingTranslation": "warning"
          },
          "configurations": {
            "production": {
              "localize": true
            },
            "fr": {
              "localize": ["fr"]
            }
          }
        },
        "serve": {
          "configurations": {
            "fr": {
              "buildTarget": "my-app:build:development,fr"
            }
          }
        }
      }
    }
  }
}
```

### Common CLI Commands

```bash
# Serve a specific locale during development (note: ng serve only serves one locale at a time)
ng serve --configuration=fr

# Build all configured locales into dist/<project>/browser/<locale>/
ng build --localize
```

---

## 5. Runtime Locale Injection (`LOCALE_ID`)

Inject `LOCALE_ID` to format dates, numbers, and currencies or conditionally adjust logic per locale:

```typescript
import { Component, Inject, LOCALE_ID } from '@angular/core';
import { CurrencyPipe, DatePipe } from '@angular/common';

@Component({
  selector: 'app-summary',
  standalone: true,
  imports: [CurrencyPipe, DatePipe],
  template: `
    <p>Current Locale: {{ locale }}</p>
    <p>{{ today | date:'fullDate' }}</p>
    <p>{{ price | currency:'EUR' }}</p>
  `
})
export class SummaryComponent {
  today = new Date();
  price = 49.99;

  constructor(@Inject(LOCALE_ID) public locale: string) {}
}
```

---

## 6. Best Practices & Pitfalls

1. **Always use `@@customId`:** Without an explicit ID, Angular generates a hash based on content and markup. Any whitespace change breaks existing translations.
2. **Never concatenate translated strings:** Word order varies across languages. Always include placeholders inside a single `$localize` or `i18n` block.
3. **Strict missing translation checks in CI:** Set `"i18nMissingTranslation": "error"` in production builds to catch untranslated keys before deployment.
4. **Routing & SSR:** Because `@angular/localize` compiles separate bundles per locale (e.g., `/en-US/`, `/fr/`), configure your reverse proxy (Nginx, Caddy, Cloudflare) or Angular SSR server to route requests based on the URL prefix or `Accept-Language` header.
