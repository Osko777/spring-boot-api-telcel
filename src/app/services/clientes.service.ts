import { HttpClient, HttpHeaders } from '@angular/common/http';  // 👈 agregar HttpHeaders
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Cliente } from '../models/cliente';

@Injectable({
  providedIn: 'root'
})
export class ClientesService {

  private baseURL = "http://localhost:7575/api/v1/telcel";
  private usuario: string = '';
  private password: string = '';

  constructor(private http: HttpClient) { }

  setCredenciales(usuario: string, password: string) {
  localStorage.setItem('usuario', usuario);
  localStorage.setItem('password', password);
}

private getHeaders(): HttpHeaders {
  const usuario = localStorage.getItem('usuario') || '';
  const password = localStorage.getItem('password') || '';
  const credenciales = btoa(`${usuario}:${password}`);
  return new HttpHeaders({ 'Authorization': `Basic ${credenciales}` });
}

  listar(): Observable<Cliente[]> {
    return this.http.get<Cliente[]>(`${this.baseURL}/listar`, 
      { headers: this.getHeaders() });
  }

  agregar(cliente: Cliente): Observable<Cliente> {
    return this.http.post<Cliente>(`${this.baseURL}/save`, cliente,
        { headers: this.getHeaders() });
}

  obtenerId(id: number): Observable<Cliente> {
    return this.http.get<Cliente>(`${this.baseURL}/${id}`, 
      { headers: this.getHeaders() });
  }

  actualizar(id: number, cliente: Cliente): Observable<Cliente> {
    return this.http.put<Cliente>(`${this.baseURL}/update/${id}`, cliente,
        { headers: this.getHeaders() });
}

  eliminar(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseURL}/delete/${id}`,
        { headers: this.getHeaders() });
}
}