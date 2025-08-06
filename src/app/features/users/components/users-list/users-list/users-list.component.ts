import { Component, input } from '@angular/core';
import { UserCardComponent } from '../../user-card/user-card/user-card.component';
import { User } from '../../../models/users.interface';
import { NgFor } from '@angular/common';

@Component({
  selector: 'app-users-list',
  standalone: true,
  imports: [ UserCardComponent, NgFor ],
  templateUrl: './users-list.component.html',
  styleUrl: './users-list.component.scss'
})
export class UsersListComponent {
  users = input<User[]>();
}
