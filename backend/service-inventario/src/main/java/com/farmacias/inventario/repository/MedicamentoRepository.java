package com.farmacias.inventario.repository;

import com.farmacias.inventario.model.Medicamento;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface MedicamentoRepository extends JpaRepository<Medicamento, Long> {
    List<Medicamento> findByNombreComercialContainingIgnoreCase(String nombreComercial);
}
