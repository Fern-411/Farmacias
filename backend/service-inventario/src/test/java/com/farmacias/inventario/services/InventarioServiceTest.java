package com.farmacias.inventario.services;

import com.farmacias.inventario.model.Inventario;
import com.farmacias.inventario.model.Medicamento;
import com.farmacias.inventario.model.Sucursal;
import com.farmacias.inventario.repository.InventarioRepository;
import com.farmacias.inventario.repository.MedicamentoRepository;
import com.farmacias.inventario.repository.SucursalRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.util.List;
import java.util.Map;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class InventarioServiceTest {

    @Mock
    private MedicamentoRepository medicamentoRepository;

    @Mock
    private SucursalRepository sucursalRepository;

    @Mock
    private InventarioRepository inventarioRepository;

    private InventarioService inventarioService;

    @BeforeEach
    void setUp() {
        inventarioService = new InventarioService(
                medicamentoRepository,
                sucursalRepository,
                inventarioRepository,
                new HaversineGeoService());
    }

    @Test
    @DisplayName(" Buscador debe retornar inventarios con stock disponible")
    void buscar_DeberiaRetornarInventariosConStock() {
        Medicamento medicamento = new Medicamento();
        medicamento.setId(1L);
        medicamento.setNombreComercial("Amoxidal 500 mg");

        Sucursal sucursal = new Sucursal();
        sucursal.setId(1L);
        sucursal.setCodigo("SUC-001");
        sucursal.setNombre("InkaFarma - San Isidro Las Begonias");
        sucursal.setLatitud(-12.0935);
        sucursal.setLongitud(-77.0255);

        Inventario inventario = new Inventario();
        inventario.setId(1L);
        inventario.setMedicamento(medicamento);
        inventario.setSucursal(sucursal);
        inventario.setStockActual(145);

        when(medicamentoRepository.findByNombreComercialContainingIgnoreCase("Amoxidal")).thenReturn(List.of(medicamento));
        when(inventarioRepository.findAll()).thenReturn(List.of(inventario));

        List<Map<String, Object>> resultado = inventarioService.buscar("Amoxidal");

        assertTrue(resultado.size() == 1);
        assertEquals(145, ((Number) resultado.get(0).get("stockDisponible")).intValue());
    }

    @Test
    @DisplayName(" Buscador debe retornar lista vacia cuando no hay stock")
    void buscar_DeberiaRetornarListaVaciaSinStock() {
        Medicamento medicamento = new Medicamento();
        medicamento.setId(1L);
        medicamento.setNombreComercial("Amoxidal 500 mg");

        Inventario inventario = new Inventario();
        inventario.setId(1L);
        inventario.setMedicamento(medicamento);
        inventario.setSucursal(new Sucursal());
        inventario.setStockActual(0);

        when(medicamentoRepository.findByNombreComercialContainingIgnoreCase("Amoxidal")).thenReturn(List.of(medicamento));
        when(inventarioRepository.findAll()).thenReturn(List.of(inventario));

        List<Map<String, Object>> resultado = inventarioService.buscar("Amoxidal");

        assertTrue(resultado.isEmpty());
    }
}
