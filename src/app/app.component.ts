import { UserService } from '../user.service';
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  users: any[] = [];
  filterOptions = {
    departments: [],
    ages: [],
    cities: []
  };
  filters = {
    name: '',
    email: '',
    department: '',
    age: '',
    city: ''
  };
  page = 1;
  limit = 10;
  totalPages = 1;

  constructor(private userService: UserService) {}

  ngOnInit(): void {
    this.loadFilterOptions();
    this.loadUsers();
  }

  loadFilterOptions(): void {
    this.userService.getFilterOptions().subscribe(options => {
      this.filterOptions = options;
    });
  }

  loadUsers(): void {
    this.userService.getUsers({ ...this.filters, page: this.page, limit: this.limit }).subscribe(response => {
      this.users = response.users;
      this.totalPages = response.totalPages;
    });
  }

  onFilterChange(): void {
    this.page = 1;
    this.loadUsers();
  }

  changePage(newPage: number): void {
    if (newPage >= 1 && newPage <= this.totalPages) {
      this.page = newPage;
      this.loadUsers();
    }
  }
}
