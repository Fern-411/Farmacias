-- Datos iniciales del microservicio de Inventario (H2 / PostgreSQL)

INSERT INTO sucursales (id, codigo, marca, nombre, direccion, distrito, departamento, telefono, latitud, longitud, es_centro_distribucion, activo) VALUES
(1, 'SUC-001', 'InkaFarma', 'InkaFarma - San Isidro Las Begonias', 'Av. Javier Prado Este 123', 'San Isidro', 'Lima', '01-445500', -12.0935, -77.0255, FALSE, TRUE),
(2, 'SUC-002', 'Mifarma', 'Mifarma - Miraflores Ovalo Gutiérrez', 'Av. Grau 1080', 'Miraflores', 'Lima', '01-445600', -12.0667, -77.0333, FALSE, TRUE),
(3, 'SUC-003', 'InkaFarma', 'InkaFarma - Javier Prado Este', 'Av. Javier Prado Este 900', 'Jesus Maria', 'Lima', '01-445700', -12.0333, -77.0600, FALSE, TRUE);

INSERT INTO medicamentos (id, codigo_ean, codigo_can, nombre_comercial, principio_activo, marca_comercial, categoria, presentacion, laboratorio, precio_unitario, registro_sanitario, requiere_receta, umbral_minimo, umbral_seguridad, consumo_promedio_diario) VALUES
(1, '775012345001', 'CAN-MED-001', 'Amoxidal 500 mg', 'Amoxicilina Trihidrato', 'Roemmers', 'Antibióticos', 'Caja x 100 Capsulas', 'Laboratorios Roemmers S.A.', 38.50, 'EN-04892 DIGEMID', TRUE, 15, 15, 6.0);

INSERT INTO inventarios (id, medicamento_id, sucursal_id, stock_actual) VALUES
(1, 1, 1, 145),
(2, 1, 2, 80),
(3, 1, 3, 210);
