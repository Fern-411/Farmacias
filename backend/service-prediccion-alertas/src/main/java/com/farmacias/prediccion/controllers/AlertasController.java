package com.farmacias.prediccion.controllers;

import com.farmacias.prediccion.services.MotorPredictivoService;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.*;

@RestController
@RequestMapping("/api/v1/alertas")
@CrossOrigin(origins = "*")
public class AlertasController {

    private static final Logger log = LoggerFactory.getLogger(AlertasController.class);
    private final MotorPredictivoService motorService;

    public AlertasController(MotorPredictivoService motorService) {
        this.motorService = motorService;
    }

    @GetMapping("/vencimientos")
    public ResponseEntity<Map<String, Object>> getAlertasVencimiento(
            @RequestParam(defaultValue = "25") long diasReferencia) {
        String estadoFefo = motorService.clasificarSemaforoFefo(diasReferencia);
        if ("ROJO_CRITICO".equals(estadoFefo)) {
            log.warn("Alerta FEFO critica detectada para horizonte de {} dias: {}", diasReferencia, estadoFefo);
        } else {
            log.info("Consulta de alertas de vencimiento FEFO (horizonte {} dias): {}", diasReferencia, estadoFefo);
        }

        Map<String, Object> resp = new HashMap<>();
        resp.put("metaReduccionMermas", "22%");
        resp.put("algoritmo", "FEFO (First Expired, First Out)");
        resp.put("semaforoReferencia", estadoFefo);
        resp.put("totalAlertas90dias", 18);
        return ResponseEntity.ok(resp);
    }

    @GetMapping("/quiebres")
    public ResponseEntity<Map<String, Object>> getRiesgosQuiebre(
            @RequestParam(defaultValue = "24") int stockReferencia,
            @RequestParam(defaultValue = "6.0") double consumoDiario) {
        double autonomiaDias = motorService.calcularAutonomiaDias(stockReferencia, consumoDiario);
        if (autonomiaDias <= 3.0) {
            log.warn("Riesgo inminente de quiebre de stock: autonomia estimada en {} dias", autonomiaDias);
        } else {
            log.info("Evaluacion de riesgos de quiebre completada: autonomia estimada {} dias", autonomiaDias);
        }

        Map<String, Object> resp = new HashMap<>();
        resp.put("horizonteEvaluacion", "7 dias");
        resp.put("autonomiaEstimadaDias", autonomiaDias);
        resp.put("quiebresInminentes", 5);
        return ResponseEntity.ok(resp);
    }
}
