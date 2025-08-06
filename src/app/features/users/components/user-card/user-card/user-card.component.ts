import { User } from '../../../models/users.interface';
import { Assets } from '../../../../../shared/enums/assets.enum';
import { Component, inject, input } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { UserDialogComponent } from '../../user-dialog/user-dialog/user-dialog.component';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-user-card',
  standalone: true,
  imports: [ CommonModule ],
  templateUrl: './user-card.component.html',
  styleUrl: './user-card.component.scss'
})
export class UserCardComponent {
  readonly user = input<User>();
  readonly assets = Assets
  readonly dialog = inject(MatDialog);

  openDialog() {
    this.dialog.open(UserDialogComponent, {
      autoFocus: true,
      data: {
        email: this.user()?.email,
      }
    });
  }

 onImageError(event: Event) {
    const imgElement = event.target as HTMLImageElement;
    imgElement.src = this.assets.UserAvatarPlaceholder;
  }
}
