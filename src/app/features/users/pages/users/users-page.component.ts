import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { NgIf } from '@angular/common';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { UsersListComponent } from '../../components/users-list/users-list/users-list.component';
import { UsersFilterComponent } from '../../components/users-filter/users-filter/users-filter.component';
import { UsersStore } from '../../state/users.store';
import { UsersFilter } from '../../models/users-filter.model';

@Component({
  selector: 'app-users-page',
  standalone: true,
  imports: [
    UsersListComponent,
    UsersFilterComponent,
    NgIf,
    MatProgressSpinnerModule
  ],
  templateUrl: './users-page.component.html',
  styleUrls: ['./users-page.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class UsersPageComponent {

  readonly store = inject(UsersStore);

  readonly filterSignal = signal<UsersFilter>({
    search: '',
    status: 'all',
  });

  readonly filteredUsers = computed(() => {
    const users = this.store.users();
    const { search, status } = this.filterSignal();

    return users.filter((user) => {
      const matchesName = `${user.firstName} ${user.lastName}`
        .toLowerCase()
        .includes(search.toLowerCase());

      const matchesStatus =
        status === 'all'
          ? true
          : status === 'active'
          ? user.status
          : !user.status;

      return matchesName && matchesStatus;
    });
  });

  ngOnInit() {
    this.store.loadUsers();
  }

  onFilterChange(filter: UsersFilter) {
    this.filterSignal.set(filter);
  }
}
