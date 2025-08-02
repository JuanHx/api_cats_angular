export interface LoginResponse {
  token: string;
  tipo: string;
  id: number;
  nombre: string;
  correo: string;
  fechaCreacion: Date;
  fechaActualizacion: Date;
}
