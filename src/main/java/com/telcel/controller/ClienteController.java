package com.telcel.controller;

import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.telcel.modelo.Cliente;
import com.telcel.service.ClienteService;

import lombok.RequiredArgsConstructor;

import java.util.List;
import java.util.Optional;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;

@CrossOrigin(origins = "*", maxAge = 3600)
@RestController
@RequestMapping({"/api/v1/telcel"})
@RequiredArgsConstructor
public class ClienteController {
	
	private final ClienteService service;
	
	@GetMapping("/listar")
	public List<Cliente> getClientes() {
		List<Cliente> clientes = (List<Cliente>) service.getClientes();
		return clientes;
	}
	
	@GetMapping("/{id}")
	public ResponseEntity<Cliente> getClienteById(@PathVariable int id) {
	    Optional<Cliente> cliente = service.getById(id);
	    if(cliente.isPresent()) {
	        return ResponseEntity.ok(cliente.get());
	    } else {
	        return ResponseEntity.notFound().build();
	    }
	}
	
	@PostMapping("/save")
	public ResponseEntity<Cliente> saveCliente(@RequestBody Cliente cliente) {
		cliente = service.saveCliente(cliente);
		return new ResponseEntity<>(cliente, HttpStatus.CREATED);
	}
	
	@PutMapping("/update/{id}")
	public ResponseEntity<Cliente> updateCliente(@RequestBody Cliente cliente, @PathVariable int id) {
	    cliente.setId(id);
	    cliente = service.saveCliente(cliente);
	    return new ResponseEntity<>(cliente, HttpStatus.CREATED);
	}
	
	@DeleteMapping("/delete/{id}")
	public ResponseEntity<Void> deleteCliente(@PathVariable int id){
		Optional<Cliente> cliente = service.getById(id);
		if(cliente.isPresent()) {
			service.deleteCliente(id);
			return ResponseEntity.ok().build();
		}else {
			return ResponseEntity.notFound().build();
		}
	}
}
