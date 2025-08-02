import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';
import { NavBarComponent } from '../../shared/components/navbar/nav-bar/nav-bar.component';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, NavBarComponent],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css'
})
export class DashboardComponent {

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }

  goToCats(): void {
    this.router.navigate(['/cats']);
  }

  goToProfile(): void {
    this.router.navigate(['/profile']);
  }

  checkTokenStatus(): void {
    const token = this.authService.getToken();
    const isAuthenticated = this.authService.isAuthenticated();

    alert(`Estado del Token:\n\nPresente: ${token ? 'Sí' : 'No'}\nAutenticado: ${isAuthenticated ? 'Sí' : 'No'}`);
  }
}
