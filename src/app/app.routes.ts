import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    title: 'MogTrade - Intelligent & seamless trading',
    loadComponent: () => import('./features/landing/landing.page').then((m) => m.LandingPage),
  },
];

// export const routes: Routes = [
//   {
//     path: '',
//     loadComponent: () => import('./features/landing/landing-page').then(m => m.LandingPageComponent),
//     title: 'MogTrade - Intelligent Trading Platform'
//   },
//   {
//     path: 'login',
//     loadComponent: () => import('./features/auth/login/login-page').then(m => m.LoginPageComponent),
//     title: 'Sign In - MogTrade'
//   },
//   {
//     path: 'signup',
//     loadComponent: () => import('./features/auth/signup/signup-page').then(m => m.SignupPageComponent),
//     title: 'Sign Up - MogTrade'
//   },
//   {
//     path: 'features',
//     loadComponent: () => import('./features/features/features-page').then(m => m.FeaturesPageComponent),
//     title: 'Features - MogTrade'
//   },
//   {
//     path: 'pricing',
//     loadComponent: () => import('./features/pricing/pricing-page').then(m => m.PricingPageComponent),
//     title: 'Pricing - MogTrade'
//   },
//   {
//     path: 'docs',
//     loadComponent: () => import('./features/docs/docs-page').then(m => m.DocsPageComponent),
//     title: 'Documentation - MogTrade'
//   },
//   {
//     path: 'about',
//     loadComponent: () => import('./features/about/about-page').then(m => m.AboutPageComponent),
//     title: 'About - MogTrade'
//   },
//   {
//     path: 'demo',
//     loadComponent: () => import('./features/demo/demo-page').then(m => m.DemoPageComponent),
//     title: 'Demo - MogTrade'
//   },
//   {
//     path: 'ai-features',
//     loadComponent: () => import('./features/ai/ai-features-page').then(m => m.AiFeaturesPageComponent),
//     title: 'AI Features - MogTrade'
//   },
//   {
//     path: 'contact',
//     loadComponent: () => import('./features/contact/contact-page').then(m => m.ContactPageComponent),
//     title: 'Contact - MogTrade'
//   },
//   // Placeholder routes for footer links
//   {
//     path: 'integrations',
//     redirectTo: '/features',
//     pathMatch: 'full'
//   },
//   {
//     path: 'api-docs',
//     redirectTo: '/docs',
//     pathMatch: 'full'
//   },
//   {
//     path: 'changelog',
//     redirectTo: '/docs',
//     pathMatch: 'full'
//   },
//   {
//     path: 'blog',
//     redirectTo: '/about',
//     pathMatch: 'full'
//   },
//   {
//     path: 'careers',
//     redirectTo: '/about',
//     pathMatch: 'full'
//   },
//   {
//     path: 'press',
//     redirectTo: '/about',
//     pathMatch: 'full'
//   },
//   {
//     path: 'help',
//     redirectTo: '/docs',
//     pathMatch: 'full'
//   },
//   {
//     path: 'community',
//     redirectTo: '/contact',
//     pathMatch: 'full'
//   },
//   {
//     path: 'webinars',
//     redirectTo: '/docs',
//     pathMatch: 'full'
//   },
//   {
//     path: 'security',
//     redirectTo: '/features',
//     pathMatch: 'full'
//   },
//   {
//     path: 'privacy',
//     redirectTo: '/contact',
//     pathMatch: 'full'
//   },
//   {
//     path: 'terms',
//     redirectTo: '/contact',
//     pathMatch: 'full'
//   },
//   {
//     path: 'cookies',
//     redirectTo: '/contact',
//     pathMatch: 'full'
//   },
//   {
//     path: 'compliance',
//     redirectTo: '/contact',
//     pathMatch: 'full'
//   },
//   // Wildcard redirect to landing page
//   {
//     path: '**',
//     redirectTo: '',
//     pathMatch: 'full'
//   }
// ];
