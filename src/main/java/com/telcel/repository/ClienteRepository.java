package com.telcel.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.telcel.modelo.Cliente;

public interface ClienteRepository extends JpaRepository<Cliente, Integer>{

}
