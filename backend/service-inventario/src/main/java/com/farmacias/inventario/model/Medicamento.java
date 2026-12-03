package com.farmacias.inventario.model;

import jakarta.persistence.*;
import lombok.*;
import java.math.BigDecimal;

@Entity
@Table(name = "medicamentos")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Medicamento {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, unique = true, length = 30)
    private String codigoEan;

    @Column(length = 30)
    private String codigoCan;

    @Column(nullable = false, length = 150)
    private String nombreComercial;

    @Column(length = 150)
    private String principioActivo;

    @Column(length = 100)
    private String marcaComercial;

    @Column(length = 50)
    private String categoria;

    @Column(length = 100)
    private String presentacion;

    @Column(length = 100)
    private String laboratorio;

    @Column(nullable = false, precision = 10, scale = 2)
    private BigDecimal precioUnitario;

    @Column(length = 50)
    private String registroSanitario;

    @Column(nullable = false)
    private Boolean requiereReceta;

    @Column(nullable = false)
    private Integer umbralMinimo;

    @Column(nullable = false)
    private Integer umbralSeguridad;

    @Column(nullable = false, precision = 5, scale = 1)
    private Double consumoPromedioDiario;
}
