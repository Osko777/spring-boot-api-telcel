import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { Cliente } from '../../models/cliente';
import { ClientesService } from '../../services/clientes.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-listar-clientes',
  imports: [CommonModule],
  templateUrl: './listar-clientes.component.html',
  styleUrl: './listar-clientes.component.css'
})
export class ListarClientesComponent {

  clientes:Cliente[] = [];

  constructor(private clienteService:ClientesService, private router:Router){}

  ngOnInit():void{
    this.obtenerCliente();
  }

  obtenerCliente(){
    this.clienteService.listar().subscribe(data=>{
      this.clientes = data;
    });
  }

  agregar(){
    this.router.navigate(['/agregar']);
  }

  editar(id:number){
    this.router.navigate(['/editar', id])
  }

  eliminar(id:number){
    if(confirm('¿Realmente desea eliminar este registro?')){
      this.clienteService.eliminar(id).subscribe({
        next:()=>{
          alert('Cliente eliminado correctamente');
          this.obtenerCliente();
        },
        error:err=>{
          console.error(err);
          alert('Error al eliminar el registro');
        }
      });
    }
  }

}
