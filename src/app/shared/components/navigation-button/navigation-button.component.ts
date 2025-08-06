import { Component } from '@angular/core';
import { Router, NavigationEnd } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { CommonModule } from '@angular/common';
import { filter } from 'rxjs';
import { MainPath } from '../../../core/enums/main-path.enum';

@Component({
  selector: 'app-navigation-button',
  standalone: true,
  imports: [
    MatButtonModule, 
    CommonModule
  ],
  templateUrl: './navigation-button.component.html',
  styleUrl: './navigation-button.component.scss'
})
export class NavigationButtonComponent {
   MainPath = MainPath;
   
   isOnUsersPage = false;

   pathLabels = {
    [MainPath.Root]: 'Go To The Main Page',
    [MainPath.Users]: 'Go To The Users Page',
  };

  constructor(private router: Router) {
    this.router.events.pipe(
      filter(event => event instanceof NavigationEnd)
    ).subscribe((event: NavigationEnd) => {
      const currentPath = event.urlAfterRedirects.replace(/^\//, '');
      this.isOnUsersPage = currentPath.startsWith(MainPath.Users);
    });
  }

  togglePage() {
    if (this.isOnUsersPage) {
      this.router.navigate([`/${MainPath.Root}`]);
    } else {
      this.router.navigate([`/${MainPath.Users}`]);
    }
  }
}
