package com.telcel.service;

import java.util.List;
import java.util.Optional;

import org.springframework.stereotype.Service;

import com.telcel.modelo.Cliente;
import com.telcel.repository.ClienteRepository;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class ClienteImpl implements ClienteService{
	
	private final ClienteRepository repository;

	@Override
	public List<Cliente> getClientes() {
		return repository.findAll();
	}

	@Override
	public Optional<Cliente> getById(int id) {
		return repository.findById(id);
	}

	@Override
	public Cliente saveCliente(Cliente cliente) {
		return repository.save(cliente);
	}

	@Override
	public void deleteCliente(int id) {
		repository.deleteById(id);
	}

}
