import { Injectable } from '@angular/core';
import { User } from './user.model';

@Injectable({
  providedIn: 'root'
})
export class UserService {
  
  getUsers(): User[] {
    return [
      { id: 1, name: 'Hari H', email: 'hari@gmail.com' },
    ];
  }
}