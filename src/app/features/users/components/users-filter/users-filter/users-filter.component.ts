import { Component, computed, EventEmitter, Output, signal } from '@angular/core';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';

@Component({
  selector: 'app-users-filter',
  standalone: true,
  imports: [
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule
  ],
  templateUrl: './users-filter.component.html',
  styleUrl: './users-filter.component.scss'
})
export class UsersFilterComponent {
  private search = signal('');
  private status = signal<'all' | 'active' | 'inactive'>('all');

  readonly filter = computed(() => ({
    search: this.search(),
    status: this.status()
  }));

  @Output() readonly filterChange = new EventEmitter<{ search: string; status: string }>();

  onSearchChange(value: string) {
    this.search.set(value);
    this.emitFilterChange();
  }

  onStatusChange(value: 'all' | 'active' | 'inactive') {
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
