import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Cliente } from '../../models/cliente';
import { ActivatedRoute, Router } from '@angular/router';
import { ClientesService } from '../../services/clientes.service';

@Component({
  selector: 'app-editar-clientes',
  imports: [FormsModule],
  templateUrl: './editar-clientes.component.html',
  styleUrl: './editar-clientes.component.css'
})
export class EditarClientesComponent {

  cliente:Cliente={id:0,nombre:'',apepat:'',apemat:'',fechaNac:'',celular:'', correo:'', nss:'',curp:''};

  constructor(private route:ActivatedRoute, private router:Router, private clienteService:ClientesService) {}

  ngOnInit():void{
    this.route.params.subscribe(params=>{
        const id= +params['id'];
        if(id>0){
            this.clienteService.obtenerId(id).subscribe({
                next: (data)=>{
                    this.cliente = data;
                    this.isLoaded=true;
                },
                error: (err)=>{
                    console.error('Error al obtener cliente:', err);
                    alert('Error al cargar datos: ' + err.status);
                }
            });
        }
    });
}

  isLoaded=false;

  actualizar(){
    if(!this.isLoaded){
      alert('Cargando datos, espere por favor...');
    }
    if(this.cliente.nombre && this.cliente.apepat && this.cliente.apemat && 
      this.cliente.fechaNac && this.cliente.celular && this.cliente.correo &&
      this.cliente.nss && this.cliente.curp){
        console.log('actualizando cliente');
        this.clienteService.actualizar(this.cliente.id, this.cliente).subscribe(()=>{
          this.router.navigate(['/listar']);
        })
      }else{
        alert('Uno o mas campos estan vacios');
      }
    }
  }
