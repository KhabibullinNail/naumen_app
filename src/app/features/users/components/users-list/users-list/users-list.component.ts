import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { UserCardComponent } from '../../user-card/user-card/user-card.component';
import { User } from '../../../models/users.interface';
import { NgFor } from '@angular/common';

@Component({
  selector: 'app-users-list',
  standalone: true,
  imports: [ UserCardComponent, NgFor ],
  templateUrl: './users-list.component.html',
  styleUrls: ['./users-list.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class UsersListComponent {
  readonly users = input<User[]>();
}
