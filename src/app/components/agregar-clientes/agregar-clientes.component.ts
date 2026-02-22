import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Cliente } from '../../models/cliente';
import { Router } from '@angular/router';
import { ClientesService } from '../../services/clientes.service';

@Component({
  selector: 'app-agregar-clientes',
  imports: [FormsModule],
  templateUrl: './agregar-clientes.component.html',
  styleUrl: './agregar-clientes.component.css'
})
export class AgregarClientesComponent {

  
  cliente:Cliente={id:0,nombre:'',apepat:'',apemat:'',fechaNac:'',celular:'', correo:'', nss:'',curp:''};

  constructor( private router:Router, private clienteService:ClientesService) {}

  guardar(){
    if(this.cliente.nombre && this.cliente.apepat && this.cliente.apemat && 
        this.cliente.fechaNac && this.cliente.celular && this.cliente.correo &&
        this.cliente.nss && this.cliente.curp){
          this.clienteService.agregar(this.cliente).subscribe(()=>{
          this.router.navigate(['/listar']);
          });
    }
    else{
      alert('Uno o mas campos estan vacios');
    }
  }

}
