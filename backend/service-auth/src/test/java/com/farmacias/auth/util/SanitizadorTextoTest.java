package com.farmacias.auth.util;

import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;

import static org.junit.jupiter.api.Assertions.assertDoesNotThrow;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertThrows;

class SanitizadorTextoTest {

    @Test
    @DisplayName(" El sanitizer debe eliminar las etiquetas HTML de la entrada")
    void limpiar_DebeEliminarEtiquetasHtml() {
        String resultado = SanitizadorTexto.limpiar("<script>alert('xss')</script>");

        assertFalse(resultado.contains("<"));
        assertFalse(resultado.contains(">"));
    }

    @Test
    @DisplayName(" El sanitizer debe eliminar los caracteres de inyeccion SQL")
    void limpiar_DebeEliminarCaracteresDeInyeccionSql() {
        String resultado = SanitizadorTexto.limpiar("O'Brian'; DROP TABLE usuarios; --");

        assertFalse(resultado.contains("'"));
        assertFalse(resultado.contains(";"));
        assertFalse(resultado.contains("\""));
    }

    @Test
    @DisplayName(" validarRequerido debe aceptar un texto limpio y rechazar uno vacio")
    void validarRequerido_DebeAceptarLimpioYRechazarVacio() {
        assertDoesNotThrow(() -> SanitizadorTexto.validarRequerido("  usuario_123 ", "Username"));

        assertThrows(IllegalArgumentException.class, () -> SanitizadorTexto.validarRequerido("   ", "Password"));
    }
}
