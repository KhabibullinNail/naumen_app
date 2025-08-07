import { User } from '../../../models/users.interface';
import { Assets } from '../../../../../shared/enums/assets.enum';
import { ChangeDetectionStrategy, Component, inject, input } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { UserDialogComponent } from '../../user-dialog/user-dialog/user-dialog.component';
import { NgStyle } from '@angular/common';

@Component({
  selector: 'app-user-card',
  standalone: true,
  imports: [ NgStyle ],
  templateUrl: './user-card.component.html',
  styleUrl: './user-card.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class UserCardComponent {
  readonly user = input<User>();
  readonly assets = Assets
  private readonly dialog = inject(MatDialog);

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
