package com.farmacias.inventario.services;

import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;

@ExtendWith(MockitoExtension.class)
class HaversineGeoServiceTest {

    @InjectMocks
    private HaversineGeoService haversineGeoService;

    @Test
    @DisplayName("Calculo de distancia Haversine entre dos puntos cercanos")
    void calcularDistancia_DeberiaRetornarDistanciaKm() {
        double distancia = haversineGeoService.calcularDistancia(-12.0935, -77.0255, -12.0667, -77.0333);
        assertTrue(distancia > 0.0 && distancia <= 10.0);
    }

    @Test
    @DisplayName(" Distancia Haversine debe ser simetrica entre los dos puntos")
    void calcularDistancia_DeberiaSerSimetrica() {
        double d1 = haversineGeoService.calcularDistancia(-12.0935, -77.0255, -12.0667, -77.0333);
        double d2 = haversineGeoService.calcularDistancia(-12.0667, -77.0333, -12.0935, -77.0255);
        assertEquals(d1, d2, 0.0001);
    }

    @Test
    @DisplayName(" Distancia Haversine entre el mismo punto debe ser cero")
    void calcularDistancia_SamePoint_DeberiaRetornarCero() {
        double distancia = haversineGeoService.calcularDistancia(-12.0935, -77.0255, -12.0935, -77.0255);
        assertEquals(0.0, distancia, 0.0001);
    }
}
