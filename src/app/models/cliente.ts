export interface Cliente {
  id: number;
  nombre: string;
  apepat: string;
  apemat: string;
  fechaNac: string;
  edad?: number;  // 👈 el ? la hace opcional
  celular: string;
  correo: string;
  nss: string;
  curp: string;
}