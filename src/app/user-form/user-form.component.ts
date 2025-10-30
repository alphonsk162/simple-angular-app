import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms'; 
import { UserService } from '../user.service';

@Component({
  selector: 'app-user-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './user-form.component.html',
  styleUrls: ['./user-form.component.css']
})
export class UserFormComponent {
  name = '';
  email = '';
  submitted = false;

  // users: any[] = [];

  constructor(private userService: UserService) {}

  onSubmit() {
    if (this.name && this.email) {
      const newUser = { name: this.name, email: this.email };
      
      this.userService.addUser(newUser);

      // this.users = this.userService.getUsers();

      // console.log('User added:', this.users);

      this.submitted = true;
      setTimeout(() => {
        this.name = '';
        this.email = '';
        this.submitted = false;
      }, 2000);
    }
  }
}


