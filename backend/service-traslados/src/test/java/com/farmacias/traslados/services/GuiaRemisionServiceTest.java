package com.farmacias.traslados.services;

import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;

import java.util.Map;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNotNull;

class GuiaRemisionServiceTest {

    private final GuiaRemisionService guiaRemisionService = new GuiaRemisionService();

    @Test
    @DisplayName(" La guia de remision debe tener numero, emisor, estado y hash")
    void emitirGuiaRemision_DeberiaRetornarGuiaCompleta() {
        Map<String, Object> guia = guiaRemisionService.emitirGuiaRemision(7L, "20123456789", "Transportes Perez");

        assertEquals("GR-001-0000007", guia.get("numeroGuia"));
        assertEquals("20123456789", guia.get("rucEmisor"));
        assertEquals("Transportes Perez", guia.get("transportista"));
        assertEquals("EMITIDA_VALIDADA_SUNAT", guia.get("estado"));
        assertNotNull(guia.get("codigoHashQr"));
    }
}
