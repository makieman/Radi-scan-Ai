import { Injectable, signal, computed } from '@angular/core';
import { UserRole, User } from './types';

const MOCK_USERS: Record<UserRole, User> = {
  Doctor: { name: 'Dr. Sarah Johnson', role: 'Doctor' },
  Radiologist: { name: 'Alex Chen, RT', role: 'Radiologist' },
};

@Injectable({ providedIn: 'root' })
export class AuthService {
  currentUser = signal<User | null>(null);

  currentUserRole = computed(() => this.currentUser()?.role ?? null);

  login(role: UserRole) {
    this.currentUser.set(MOCK_USERS[role]);
  }

  logout() {
    this.currentUser.set(null);
  }
}
