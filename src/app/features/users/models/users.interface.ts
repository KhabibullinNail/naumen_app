import { Avatar } from "./users-avatar.interface";
import { UserStatus } from "./users-status.enum";

export interface User {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  status: UserStatus;
  birthday: string;
  skills: string[];
  avatar: Avatar[];
}
