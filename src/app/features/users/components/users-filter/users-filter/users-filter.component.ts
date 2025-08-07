import { ChangeDetectionStrategy, Component, computed, EventEmitter, Output, signal } from '@angular/core';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { UsersFilter, UserStatus } from '../../../models/users-filter.model';

@Component({
  selector: 'app-users-filter',
  standalone: true,
  imports: [
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule
  ],
  templateUrl: './users-filter.component.html',
  styleUrls: ['./users-filter.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class UsersFilterComponent {
  private search = signal('');
  private status = signal<'all' | 'active' | 'inactive'>('all');

  readonly filter = signal<UsersFilter>({
    search: '',
    status: 'all',
  });

  @Output() readonly filterChange = new EventEmitter<UsersFilter>();

  onSearchChange(value: string) {
    this.search.set(value);
    this.emitFilterChange();
  }

  onStatusChange(value: UserStatus) {
    this.status.set(value);
    this.emitFilterChange();
  }

  private emitFilterChange() {
    this.filterChange.emit({
      search: this.search(),
      status: this.status()
    });
  }
}
