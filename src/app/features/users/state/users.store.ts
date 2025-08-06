import { Injectable, computed, inject, signal } from '@angular/core';
import { UsersApiService } from '../services/users-api.service';
import { User } from '../models/users.interface';

@Injectable({
  providedIn: 'root'
})
export class UsersStore {
  private readonly usersApi = inject(UsersApiService);

  private readonly _users = signal<User[]>([]);
  private readonly _loading = signal(false);
  private readonly _error = signal<string | null>(null);

  readonly users = computed(() => this._users());
  readonly loading = computed(() => this._loading());
  readonly error = computed(() => this._error());

  loadUsers(): void {
    this._loading.set(true);
    this._error.set(null);

    this.usersApi.getUsers().subscribe({
      next: users => {
        this._users.set(users);
        this._loading.set(false);
      },
      error: err => {
        this._error.set('Failed to load users');
        this._loading.set(false);
      }
    });
  }
}
