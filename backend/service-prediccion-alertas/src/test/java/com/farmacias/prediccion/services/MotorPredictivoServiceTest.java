package com.farmacias.prediccion.services;

import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;

import static org.junit.jupiter.api.Assertions.assertEquals;

class MotorPredictivoServiceTest {

    private final MotorPredictivoService motorPredictivoService = new MotorPredictivoService();

    @Test
    @DisplayName(" Calcula los dias de autonomia con el stock y el consumo promedio")
    void calcularAutonomiaDias_DeberiaCalcularStockSobreConsumo() {
        double autonomia = motorPredictivoService.calcularAutonomiaDias(60, 10.0);
        assertEquals(6.0, autonomia, 0.0001);
    }

    @Test
    @DisplayName(" Si el consumo promedio es cero se retorna un valor seguro")
    void calcularAutonomiaDias_ConConsumoCero_DeberiaRetornarCien() {
        double autonomia = motorPredictivoService.calcularAutonomiaDias(60, 0.0);
        assertEquals(99.0, autonomia, 0.0001);
    }

    @Test
    @DisplayName(" Clasifica el semaforo FEFO segun los dias para vencer")
    void clasificarSemaforoFefo_DeberiaClasificarPorDiasParaVencer() {
        assertEquals("ROJO_CRITICO", motorPredictivoService.clasificarSemaforoFefo(15));
        assertEquals("NARANJA_ALERTA", motorPredictivoService.clasificarSemaforoFefo(45));
        assertEquals("AMARILLO_ATENCION", motorPredictivoService.clasificarSemaforoFefo(75));
        assertEquals("VERDE_OPTIMO", motorPredictivoService.clasificarSemaforoFefo(120));
    }
}
