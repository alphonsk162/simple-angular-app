import { Injectable } from '@angular/core';
import { User } from './user.model';

@Injectable({
  providedIn: 'root'
})
export class UserService {
  private users: User[] = [
    { id: 1, name: 'Hari H', email: 'hari@gmail.com' },
  ];
  
  getUsers(): User[] {
return [...this.users];
  }

  addUser(user: Omit<User, 'id'>): void {
    const newId = this.users.length > 0 ? Math.max(...this.users.map(u => u.id)) + 1 : 1;
    const newUser: User = { id: newId, ...user };
    this.users.push(newUser);
  }
  
}