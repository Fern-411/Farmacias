package com.farmacias.traslados.controllers;

import com.farmacias.traslados.services.GuiaRemisionService;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.*;

@RestController
@RequestMapping("/api/v1/traslados")
@CrossOrigin(origins = "*")
public class TrasladosController {

    private static final Logger log = LoggerFactory.getLogger(TrasladosController.class);
    private final GuiaRemisionService guiaService;

    public TrasladosController(GuiaRemisionService guiaService) {
        this.guiaService = guiaService;
    }

    @PostMapping("/{id}/aprobar")
    public ResponseEntity<Map<String, Object>> aprobarTraslado(@PathVariable Long id) {
        if (id == null || id <= 0) {
            log.warn("Intento de aprobar traslado con ID invalido: {}", id);
            return ResponseEntity.badRequest().body(Map.of("error", "ID de traslado invalido"));
        }

        try {
            log.info("Aprobando traslado {} y emitiendo Guia de Remision Electronica SUNAT", id);
            Map<String, Object> guia = guiaService.emitirGuiaRemision(id, "20509872134", "Logistica InkaFarma/Mifarma Express");

            Map<String, Object> resp = new HashMap<>();
            resp.put("trasladoId", id);
            resp.put("nuevoEstado", "APROBADO_EN_TRANSITO");
            resp.put("guiaRemision", guia);
            return ResponseEntity.ok(resp);
        } catch (Exception e) {
            log.error("Error al emitir guia de remision para traslado {}: {}", id, e.getMessage());
            return ResponseEntity.internalServerError().body(Map.of("error", "Error interno generando GRE SUNAT"));
        }
    }
}
