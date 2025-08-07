export type UserStatus = 'all' | 'active' | 'inactive';

export interface UsersFilter {
  search: string;
  status: UserStatus;
}
