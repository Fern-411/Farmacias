package com.farmacias.inventario.model;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "sucursales")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Sucursal {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, unique = true, length = 20)
    private String codigo;

    @Column(length = 50)
    private String marca;

    @Column(nullable = false, length = 150)
    private String nombre;

    @Column(length = 250)
    private String direccion;

    @Column(length = 100)
    private String distrito;

    @Column(length = 100)
    private String departamento;

    @Column(length = 50)
    private String telefono;

    @Column(nullable = false)
    private Double latitud;

    @Column(nullable = false)
    private Double longitud;

    @Column(name = "es_centro_distribucion", nullable = false)
    private Boolean esCentroDistribucion;

    @Column(nullable = false)
    private Boolean activo;
}
