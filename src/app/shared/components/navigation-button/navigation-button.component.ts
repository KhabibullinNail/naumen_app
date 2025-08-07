import { ChangeDetectionStrategy, Component, computed, DestroyRef, inject, signal } from '@angular/core';
import { Router, NavigationEnd } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { filter } from 'rxjs/operators';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { MainPath } from '../../../core/enums/main-path.enum';

@Component({
  selector: 'app-navigation-button',
  standalone: true,
  imports: [MatButtonModule],
  templateUrl: './navigation-button.component.html',
  styleUrl: './navigation-button.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class NavigationButtonComponent {
  private readonly router = inject(Router);
  private readonly destroyRef = inject(DestroyRef);

  readonly MainPath = MainPath;

  private readonly currentUrl = signal<string>('');

  ngOnInit(): void {
    this.listenToRouterEvents();
  }

  private listenToRouterEvents(): void {
    this.router.events
      .pipe(
        filter(event => event instanceof NavigationEnd),
        takeUntilDestroyed(this.destroyRef)
      )
      .subscribe((event: NavigationEnd) => {
        this.currentUrl.set(event.urlAfterRedirects.replace(/^\//, ''));
      });
  }

  readonly isOnUsersPage = computed(() =>
    this.currentUrl().startsWith(MainPath.Users)
  );

  readonly pathLabels = {
    [MainPath.Root]: 'Go To The Main Page',
    [MainPath.Users]: 'Go To The Users Page',
  };

  togglePage() {
    const targetPath = this.isOnUsersPage() ? MainPath.Root : MainPath.Users;
    this.router.navigate([`/${targetPath}`]);
  }
}
