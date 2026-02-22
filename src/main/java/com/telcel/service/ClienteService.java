package com.telcel.service;

import java.util.List;
import java.util.Optional;

import com.telcel.modelo.Cliente;

public interface ClienteService {
	
	public List<Cliente> getClientes();
	public Optional<Cliente> getById(int id);
	public Cliente saveCliente(Cliente cliente);
	public void deleteCliente(int id);
	

}
