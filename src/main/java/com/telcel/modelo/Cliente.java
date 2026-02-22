package com.telcel.modelo;

import java.time.LocalDate;
import java.time.Period;

import com.fasterxml.jackson.annotation.JsonFormat;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.SequenceGenerator;
import jakarta.persistence.Table;
import jakarta.persistence.Transient;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@Table(name = "CLIENTE")
@NoArgsConstructor
@AllArgsConstructor
@Data
public class Cliente {
	
	@Id
	@Column(name = "ID_CLIENTE")
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	private int id;
	
	@Column(name = "NOMBRE")
	private String nombre;
	
	@Column(name = "APEPAT")
	private String apepat;
	
	@Column(name = "APEMAT")
	private String apemat;
	
	@Column(name = "FECHANAC")
	@JsonFormat(pattern = "yyyy-MM-dd")
	private LocalDate fechaNac;
	
	@Column(name = "CELULAR")
	private String celular;
	
	@Column(name = "CORREO")
	private String correo;
	
	@Column(name = "NSS")
	private String nss;
	
	@Column(name = "CURP")
	private String curp;
	
	@Transient
    private int edad;

    public int getEdad() {
        if (this.fechaNac == null) return 0;
        return Period.between(this.fechaNac, LocalDate.now()).getYears();
    }
	

}
