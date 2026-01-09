import { Component, OnInit } from '@angular/core';
import { User } from 'src/app/models/user.model';
import { UserService } from './user.service';
import { AuthService } from '../../login/auth.service';

@Component({
  selector: 'app-manage-users',
  templateUrl: './manage-users.component.html',
  styleUrls: ['./manage-users.component.css'],
})
export class ManageUsersComponent implements OnInit {
  users: User[] = [];
  currentUserId!: number;
  constructor(private userService: UserService, private authService : AuthService) {}

  ngOnInit(): void {
    this.currentUserId = this.authService.getCurrentUser().id;

    this.getUsers();
  }

  getUsers() {
    this.userService.getallUsers().subscribe((res) => {
      // console.log(users);
      this.users = res.data;
    });
  }

  changeStatus(user: any) {
    const newStatus = user.status === 'ACTIVE' ? 'BLOCKED' : 'ACTIVE';

    this.userService.updateStatus(user.id, newStatus).subscribe(() => {
      user.status = newStatus;
    });
  }
}
