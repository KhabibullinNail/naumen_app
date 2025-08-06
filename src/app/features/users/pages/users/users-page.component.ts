import { Component, computed, inject, signal, ViewChild } from '@angular/core';
import { UsersListComponent } from '../../components/users-list/users-list/users-list.component';
import { UsersFilterComponent } from '../../components/users-filter/users-filter/users-filter.component';
import { UsersStore } from '../../state/users.store';
import { NgIf } from '@angular/common';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';

@Component({
  selector: 'app-users-page',
  standalone: true,
  imports: [ UsersListComponent, UsersFilterComponent, NgIf, MatProgressSpinnerModule ],
  templateUrl: './users-page.component.html',
  styleUrl: './users-page.component.scss'
})
export class UsersPageComponent {
   store = inject(UsersStore);

  constructor() {
    this.store.loadUsers();
  }
  usersSignal = this.store.users; 

  readonly filter = signal<{ search: string; status: string }>({ search: '', status: 'all' });

readonly filteredUsers = computed(() => {
  const users = this.store.users();
  const { search, status } = this.filter();

  return users.filter(user => {
    const matchesName = `${user.firstName} ${user.lastName}`.toLowerCase().includes(search.toLowerCase());
    const matchesStatus =
      status === 'all' ? true :
      status === 'active' ? user.status :
      !user.status;

    return matchesName && matchesStatus;
  });
});

onFilterChange(filter: { search: string; status: string }) {
  this.filter.set(filter);
}
}
