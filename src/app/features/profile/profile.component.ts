import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../core/services/auth.service';
import { NavBarComponent } from '../../shared/components/navbar/nav-bar/nav-bar.component';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [CommonModule, NavBarComponent],
  templateUrl: './profile.component.html',
  styleUrl: './profile.component.css'
})
export class ProfileComponent implements OnInit {
  userInfo: any = null;
  loading = false;
  error: string | null = null;

  constructor(private authService: AuthService) {}

  ngOnInit(): void {
    this.loadUserInfo();
  }

  loadUserInfo(): void {
    this.loading = true;
    this.error = null;

    // Simular carga de información del usuario
    // En un caso real, esto vendría de un servicio de usuario
    setTimeout(() => {
      this.userInfo = {
        id: 1,
        nombre: 'Usuario Demo',
        correo: 'usuario@demo.com',
        fechaRegistro: new Date('2024-01-15'),
        ultimoAcceso: new Date(),
        estado: 'Activo',
        rol: 'Usuario',
        preferencias: {
          tema: 'Claro',
          notificaciones: true,
          idioma: 'Español'
        },
        estadisticas: {
          sesionesIniciadas: 25,
          razasExploradas: 12,
          favoritos: 8
        }
      };
      this.loading = false;
    }, 1000);
  }

  getTokenInfo(): any {
    const token = this.authService.getToken();
    if (!token) return null;

    try {
      // Decodificar el token JWT (solo para mostrar información)
      const payload = JSON.parse(atob(token.split('.')[1]));
      return {
        expiracion: new Date(payload.exp * 1000),
        emitido: new Date(payload.iat * 1000),
        issuer: payload.iss || 'N/A',
        subject: payload.sub || 'N/A'
      };
    } catch (error) {
      return null;
    }
  }

  logout(): void {
    this.authService.logout();
  }

  formatDate(date: Date): string {
    return date.toLocaleDateString('es-ES', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  }
}
