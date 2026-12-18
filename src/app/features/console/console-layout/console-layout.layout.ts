import { Component, inject, signal } from '@angular/core';
import { Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { SignedOut, SignOut } from '@app/features/auth/store/actions';
import {
  isSignedIn,
  principalInitials,
  selectPrincipal,
  selectUserName,
} from '@app/features/auth/store/selectors';
import { NavBar } from '@app/shared/components';
import { actionsInProgress } from '@app/utils';
import { NgIcon, provideIcons } from '@ng-icons/core';
import {
  lucideChevronDown,
  lucideLayoutDashboard,
  lucideLogOut,
  lucideMenu,
  lucidePieChart,
  lucideSettings,
  lucideShoppingBag,
  lucideUser,
  lucideWallet,
  lucideX,
} from '@ng-icons/lucide';
import { dispatch, select, Store } from '@ngxs/store';
import { HlmAvatarImports } from '@spartan-ng/helm/avatar';
import { HlmButton } from '@spartan-ng/helm/button';
import {
  HlmDropdownMenu,
  HlmDropdownMenuItem,
  HlmDropdownMenuSeparator,
  HlmDropdownMenuTrigger,
} from '@spartan-ng/helm/dropdown-menu';
import {
  HlmSidebar,
  HlmSidebarContent,
  HlmSidebarGroup,
  HlmSidebarGroupContent,
  HlmSidebarGroupLabel,
  HlmSidebarHeader,
  HlmSidebarMenu,
  HlmSidebarMenuButton,
  HlmSidebarMenuItem,
  HlmSidebarTrigger,
  HlmSidebarWrapper,
} from '@spartan-ng/helm/sidebar';

type NavItem = {
  label: string;
  icon: string;
  path: string;
};

@Component({
  imports: [
    RouterLink,
    RouterLinkActive,
    RouterOutlet,
    NavBar,
    NgIcon,
    HlmButton,
    HlmSidebarWrapper,
    HlmSidebar,
    HlmSidebarHeader,
    HlmSidebarContent,
    HlmSidebarGroup,
    HlmSidebarGroupLabel,
    HlmDropdownMenuTrigger,
    HlmSidebarGroupContent,
    HlmSidebarMenu,
    HlmSidebarMenuItem,
    HlmSidebarMenuButton,
    HlmSidebarTrigger,
    HlmDropdownMenu,
    HlmDropdownMenuItem,
    HlmDropdownMenuSeparator,
    HlmAvatarImports,
  ],
  viewProviders: [
    provideIcons({
      lucideLayoutDashboard,
      lucideShoppingBag,
      lucidePieChart,
      lucideChevronDown,
      lucideWallet,
      lucideSettings,
      lucideMenu,
      lucideX,
      lucideLogOut,
      lucideUser,
    }),
  ],
  selector: 'mt-console-layout',
  styleUrl: './console-layout.layout.scss',
  templateUrl: './console-layout.layout.html',
})
export class ConsoleLayoutLayout {
  protected readonly router = inject(Router);
  private readonly store = inject(Store);

  protected readonly signOut = dispatch(SignOut);
  protected readonly signingOut = actionsInProgress(SignOut);
  readonly sidebarOpen = signal(false);
  readonly mobileMenuOpen = signal(false);

  readonly navItems = signal<NavItem[]>([
    {
      label: $localize`:@@console.nav.dashboard:Dashboard`,
      icon: 'lucideLayoutDashboard',
      path: '/console/dashboard',
    },
    {
      label: $localize`:@@console.nav.orders:Orders`,
      icon: 'lucideShoppingBag',
      path: '/console/orders',
    },
    {
      label: $localize`:@@console.nav.portfolio:Portfolio`,
      icon: 'lucidePieChart',
      path: '/console/portfolio',
    },
    {
      label: $localize`:@@console.nav.wallet:Wallet`,
      icon: 'lucideWallet',
      path: '/console/wallet',
    },
  ]);

  protected readonly footerItems = signal<NavItem[]>([
    {
      label: $localize`:@@console.nav.settings:Settings`,
      icon: 'lucideSettings',
      path: '/console/settings',
    },
  ]);

  readonly userName = this.store.selectSignal(selectUserName);
  protected readonly initials = select(principalInitials);
  protected readonly principal = select(selectPrincipal);
  readonly signedIn = this.store.selectSignal(isSignedIn);

  toggleSidebar(): void {
    this.sidebarOpen.update((v) => !v);
  }

  toggleMobileMenu(): void {
    this.mobileMenuOpen.update((v) => !v);
  }

  closeMobileMenu(): void {
    this.mobileMenuOpen.set(false);
  }

  logout(): void {
    this.store.dispatch(new SignedOut());
  }

  get mobileMenuAriaLabel(): string {
    return this.mobileMenuOpen()
      ? $localize`:@@console.header.closeMenu:Close menu`
      : $localize`:@@console.header.openMenu:Open menu`;
  }
}
