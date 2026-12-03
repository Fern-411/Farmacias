package com.farmacias.inventario.controllers;

import com.farmacias.inventario.services.HaversineGeoService;
import com.farmacias.inventario.services.InventarioService;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.*;

@RestController
@RequestMapping("/api/v1/inventario")
@CrossOrigin(origins = "*")
public class InventarioController {

    private static final Logger log = LoggerFactory.getLogger(InventarioController.class);

    private final HaversineGeoService geoService;
    private final InventarioService inventarioService;

    public InventarioController(HaversineGeoService geoService, InventarioService inventarioService) {
        this.geoService = geoService;
        this.inventarioService = inventarioService;
    }

    @GetMapping("/cercanos")
    public ResponseEntity<Map<String, Object>> buscarStockCercano(
            @RequestParam Long sucursalId,
            @RequestParam String query,
            @RequestParam(defaultValue = "-12.0935") double lat,
            @RequestParam(defaultValue = "-77.0255") double lng) {

        Map<String, Object> response = new HashMap<>();
        response.put("sucursalConsultaId", sucursalId);
        response.put("criterioBusqueda", query);
        response.put("radioMaximoKm", 10.0);
        response.put("status", "SUCCESS");
        response.put("timestamp", new Date());
        
        return ResponseEntity.ok(response);
    }

    /**
     * Endpoint compatible con CU01: Búsqueda de disponibilidad en sucursales cercanas (<10 km)
     */
    @GetMapping("/buscar")
    public ResponseEntity<List<Map<String, Object>>> buscar(@RequestParam String medicamento) {
        List<Map<String, Object>> resultado = new ArrayList<>();

        log.info("Buscando medicamento: {}", medicamento);

        try {
            resultado = inventarioService.buscar(medicamento);

            boolean sinStock = resultado.stream()
                    .allMatch(s -> ((Number) s.get("stockDisponible")) == null
                            || ((Number) s.get("stockDisponible")).intValue() <= 0);
            if (sinStock) {
                log.warn("No hay stock disponible para el medicamento: {}", medicamento);
            }

            return ResponseEntity.ok(resultado);
        } catch (Exception e) {
            log.error("Error en la busqueda del medicamento {}: {}", medicamento, e.getMessage());
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
        }
    }
}
