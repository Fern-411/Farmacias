package com.farmacias.inventario.services;

import com.farmacias.inventario.model.Inventario;
import com.farmacias.inventario.model.Medicamento;
import com.farmacias.inventario.model.Sucursal;
import com.farmacias.inventario.repository.InventarioRepository;
import com.farmacias.inventario.repository.MedicamentoRepository;
import com.farmacias.inventario.repository.SucursalRepository;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.Comparator;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Service
public class InventarioService {

    public static final double RADIO_MAXIMO_KM = 10.0;
    private static final double LAT_REF = -12.0935;
    private static final double LNG_REF = -77.0255;

    private final MedicamentoRepository medicamentoRepository;
    private final SucursalRepository sucursalRepository;
    private final InventarioRepository inventarioRepository;
    private final HaversineGeoService geoService;

    public InventarioService(MedicamentoRepository medicamentoRepository,
                             SucursalRepository sucursalRepository,
                             InventarioRepository inventarioRepository,
                             HaversineGeoService geoService) {
        this.medicamentoRepository = medicamentoRepository;
        this.sucursalRepository = sucursalRepository;
        this.inventarioRepository = inventarioRepository;
        this.geoService = geoService;
    }

    /**
     * Busca disponibilidad de un medicamento en sucursales cercanas (< 10 km) con stock.
     */
    public List<Map<String, Object>> buscar(String medicamento) {
        List<Map<String, Object>> resultado = new ArrayList<>();

        List<Medicamento> medicamentos = medicamentoRepository.findByNombreComercialContainingIgnoreCase(medicamento);
        if (medicamentos == null || medicamentos.isEmpty()) {
            return resultado;
        }

        List<Inventario> inventarios = inventarioRepository.findAll();
        for (Medicamento med : medicamentos) {
            for (Inventario inv : inventarios) {
                if (inv.getMedicamento() == null || inv.getMedicamento().getId() == null) {
                    continue;
                }
                if (!inv.getMedicamento().getId().equals(med.getId())) {
                    continue;
                }
                if (inv.getStockActual() == null || inv.getStockActual() <= 0) {
                    continue;
                }
                Sucursal sucursal = inv.getSucursal();
                if (sucursal == null) {
                    continue;
                }
                double distanciaKm = geoService.calcularDistancia(LAT_REF, LNG_REF, sucursal.getLatitud(), sucursal.getLongitud());
                if (distanciaKm > RADIO_MAXIMO_KM) {
                    continue;
                }
                Map<String, Object> respuesta = new HashMap<>();
                respuesta.put("medicamentoId", med.getId());
                respuesta.put("codigoEan", med.getCodigoEan());
                respuesta.put("medicamentoNombre", med.getNombreComercial());
                respuesta.put("nombreSucursal", sucursal.getNombre());
                respuesta.put("codigoSucursal", sucursal.getCodigo());
                respuesta.put("distanciaKm", distanciaKm);
                respuesta.put("stockDisponible", inv.getStockActual());
                resultado.add(respuesta);
            }
        }

        resultado.sort(Comparator.comparing(m -> ((Number) m.get("distanciaKm")).doubleValue()));
        return resultado;
    }
}
