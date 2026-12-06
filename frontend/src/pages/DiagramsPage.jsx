import React, { useState, useEffect } from 'react';
import {
  Layers,
  FileText,
  Workflow,
  Server,
  Calendar,
  Building2,
  GitBranch,
  ShieldCheck,
  Activity,
  Wrench,
  CheckCircle2,
  Terminal
} from 'lucide-react';
import { checkAuthHealthApi } from '../services/api';

export default function DiagramsPage() {
  const [activeSection, setActiveSection] = useState('contexto_canvas');
  const [gatewayOnline, setGatewayOnline] = useState(null);

  useEffect(() => {
    let active = true;
    checkAuthHealthApi()
      .then((ok) => { if (active) setGatewayOnline(ok); })
      .catch(() => { if (active) setGatewayOnline(false); });
    return () => { active = false; };
  }, []);

  const sections = [
    { id: 'contexto_canvas', label: '1. Contexto, FODA & Canvas', icon: Building2 },
    { id: 'alternativas', label: '2. 3 Alternativas (>50% Java)', icon: GitBranch },
    { id: 'gestion', label: '3. Charter, WBS & Gantt', icon: Calendar },
    { id: 'analisis_srs', label: '4. Casos de Uso & SRS', icon: FileText },
    { id: 'diseno_arq', label: '5. BPMN, MVC & DER (8 Tablas)', icon: Workflow },
    { id: 'pruebas_seguridad', label: '6. Pruebas & Seguridad (S13–S14)', icon: ShieldCheck },
    { id: 'despliegue_monitoreo', label: '7. Despliegue & Monitoreo (S15–S16)', icon: Activity },
    { id: 'mantenimiento_final', label: '8. Mantenimiento, Versionamiento & S18', icon: Wrench }
  ];

  const canvasBlocks = [
    { title: '1. Problema', color: 'border-red-300 bg-red-50/70', items: ['Quiebres de stock (18% en sedes de alta demanda).', 'Sobrestock y mermas por caducidad (24% en periferia).', 'S/ 1.8M anuales en pérdidas y llamadas manuales.'] },
    { title: '2. Solución SIIP', color: 'border-blue-300 bg-blue-50/70', items: ['Sincronización multi-sede en tiempo real (PostgreSQL 16).', 'Buscador geocercano Haversine (<10 km).', 'Alertas predictivas FEFO (90/60/30d) y GRE SUNAT QR.'] },
    { title: '3. Propuesta de Valor', color: 'border-emerald-300 bg-emerald-50/70', items: ['"El medicamento correcto, en la sede correcta, en el momento preciso."', 'Reducción del 22% en mermas económicas.', 'Atención continua sin rechazar recetas en ventanilla.'] },
    { title: '4. Ventaja Competitiva', color: 'border-purple-300 bg-purple-50/70', items: ['Sinergia directa entre InkaFarma y Mifarma (>2,200 locales).', 'Algoritmo geodésico y FEFO a medida (>50% Java).', 'Integración nativa GRE SUNAT + BPA DIGEMID.'] },
    { title: '5. Segmento de Usuarios', color: 'border-amber-300 bg-amber-50/70', items: ['Químicos Farmacéuticos (Ventanilla).', 'Administradores de Centro de Distribución (Huachipa).', 'Supervisores Regionales y Auditores DIGEMID.'] },
    { title: '6. Métricas Clave (KPI)', color: 'border-cyan-300 bg-cyan-50/70', items: ['Tasa de quiebre de stock < 5%.', 'Reducción de mermas por vencimiento -22%.', 'Latencia de consulta Haversine < 50 ms (medido: 14.24 ms).'] },
    { title: '7. Canales y Despliegue', color: 'border-indigo-300 bg-indigo-50/70', items: ['Aplicación Web SPA React 19 + Nginx (:8088).', 'API Gateway Spring Cloud (:8080) sobre Docker.', 'Reportes ejecutivos Apache POI (.xlsx) y alertas en vivo.'] },
    { title: '8. Estructura de Costos', color: 'border-slate-300 bg-slate-50', items: ['S/ 0 en licencias (Stack 100% Open Source).', 'Infraestructura Cloud Docker + PostgreSQL 16 (~S/ 45,000 proyecto).', 'Mantenimiento automatizado (Cron + GitHub Actions).'] },
    { title: '9. Retorno / Beneficios', color: 'border-teal-300 bg-teal-50/70', items: ['Recuperación de ventas por quiebres evitados en ventanilla.', 'Ahorro proyectado > S/ 396,000/año en mermas evitadas.', 'Cero multas DIGEMID gracias a trazabilidad FEFO/Kardex.'] }
  ];

  return (
    <div className="space-y-6 w-full">

      {/* Header */}
      <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2 text-blue-600 text-xs font-bold uppercase tracking-wider mb-1">
            <Layers className="w-4 h-4" />
            <span>Avance Proyecto Final (S18) • Rúbrica SI53-PROY-2026A</span>
          </div>
          <h1 className="text-xl font-extrabold text-slate-900">
            Ingeniería, Arquitectura, Despliegue, Monitoreo y Mantenimiento del Sistema
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Documentación viva alineada al 100% con el código fuente, microservicios Java Spring Boot y entrega final UTP.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-2 items-start sm:items-center">
          <div className="px-3 py-1.5 rounded-xl text-[11px] font-bold bg-indigo-50 border border-indigo-200 text-indigo-800">
            Versión: v2.0.0 (SemVer / Git)
          </div>
          <div className={`px-3 py-1.5 rounded-xl text-[11px] font-bold border ${
            gatewayOnline
              ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
              : 'bg-slate-100 border-slate-200 text-slate-700'
          }`}>
            {gatewayOnline ? '● Actuator / API Gateway: ONLINE' : '○ Modo Local Sincronizado'}
          </div>
          <div className="bg-blue-50 border border-blue-200 px-4 py-2 rounded-2xl text-xs text-blue-900 font-bold">
            Ronny Fernando Mendoza Paucar (U25302314)
          </div>
        </div>
      </div>

      {/* Nav Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 border-b border-slate-200">
        {sections.map(sec => {
          const Icon = sec.icon;
          const isActive = activeSection === sec.id;
          return (
            <button
              key={sec.id}
              onClick={() => setActiveSection(sec.id)}
              className={'flex items-center space-x-2 px-3.5 py-2 rounded-2xl text-xs font-bold whitespace-nowrap transition cursor-pointer ' + (
                isActive
                  ? 'bg-slate-900 text-white shadow-md'
                  : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
              )}
            >
              <Icon className="w-4 h-4" />
              <span>{sec.label}</span>
            </button>
          );
        })}
      </div>

      {/* Section Content */}
      <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-6">

        {/* 1. CONTEXTO, FODA & CANVAS */}
        {activeSection === 'contexto_canvas' && (
          <div className="space-y-6">
            <h2 className="text-lg font-black text-slate-900 flex items-center gap-2">
              <Building2 className="w-5 h-5 text-blue-600" />
              1. Análisis del Contexto de Farmacias Peruanas S.A., FODA y Lean Canvas
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
              <div className="p-4 bg-blue-50/60 rounded-2xl border border-blue-200 space-y-1.5">
                <div className="font-black text-blue-900 uppercase">Misión Corporativa</div>
                <p className="text-slate-700 leading-relaxed">
                  Proveer acceso ininterrumpido a productos farmacéuticos y de bienestar con los más altos estándares de calidad DIGEMID, precios competitivos y asesoría experta en cada punto de venta.
                </p>
              </div>
              <div className="p-4 bg-emerald-50/60 rounded-2xl border border-emerald-200 space-y-1.5">
                <div className="font-black text-emerald-900 uppercase">Visión Corporativa</div>
                <p className="text-slate-700 leading-relaxed">
                  Consolidarse como la red líder nacional en salud y bienestar (InkaFarma &amp; Mifarma, &gt;2,200 locales), garantizando accesibilidad geográfica total sin quiebres de stock en ventanilla.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-3 text-xs">
              <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-2xl">
                <div className="font-black text-emerald-900 mb-1">Fortalezas (F)</div>
                <ul className="space-y-1 text-slate-700 list-disc pl-4">
                  <li>Red nacional &gt;2,200 boticas y CDs (Huachipa/Lurín).</li>
                  <li>Químico Farmacéutico colegiado en cada sede.</li>
                </ul>
              </div>
              <div className="p-3 bg-amber-50 border border-amber-200 rounded-2xl">
                <div className="font-black text-amber-900 mb-1">Debilidades (D)</div>
                <ul className="space-y-1 text-slate-700 list-disc pl-4">
                  <li>Desbalance horizontal: 18% quiebres vs 24% sobrestock.</li>
                  <li>Pérdidas de S/ 1.8M/año por caducidad sin alerta FEFO.</li>
                </ul>
              </div>
              <div className="p-3 bg-blue-50 border border-blue-200 rounded-2xl">
                <div className="font-black text-blue-900 mb-1">Oportunidades (O)</div>
                <ul className="space-y-1 text-slate-700 list-disc pl-4">
                  <li>Analítica predictiva y algoritmos geoespaciales.</li>
                  <li>Digitalización tributaria GRE con código QR SUNAT.</li>
                </ul>
              </div>
              <div className="p-3 bg-red-50 border border-red-200 rounded-2xl">
                <div className="font-black text-red-900 mb-1">Amenazas (A)</div>
                <ul className="space-y-1 text-slate-700 list-disc pl-4">
                  <li>Fiscalización BPA DIGEMID (D.S. N° 014-2011-SA).</li>
                  <li>Fuga de pacientes hacia competidores por falta de stock.</li>
                </ul>
              </div>
            </div>

            <div>
              <h3 className="text-sm font-extrabold text-slate-900 mb-3">Lean Canvas del Modelo de Negocio (9 Bloques)</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
                {canvasBlocks.map(b => (
                  <div key={b.title} className={`p-3.5 rounded-2xl border ${b.color}`}>
                    <div className="font-black text-slate-900 mb-1.5">{b.title}</div>
                    <ul className="space-y-1 text-slate-700 list-disc pl-4">
                      {b.items.map(it => <li key={it}>{it}</li>)}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* 2. 3 ALTERNATIVAS DE SOLUCIÓN */}
        {activeSection === 'alternativas' && (
          <div className="space-y-5">
            <h2 className="text-lg font-black text-slate-900 flex items-center gap-2">
              <GitBranch className="w-5 h-5 text-purple-600" />
              2. Planteamiento y Comparativa de 3 Alternativas de Solución (&ge;50% en Java)
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
              <div className="p-4 bg-emerald-50/70 rounded-2xl border-2 border-emerald-500 space-y-2">
                <div className="flex justify-between items-center">
                  <span className="font-black text-emerald-900">Alternativa 1 (SELECCIONADA)</span>
                  <span className="px-2 py-0.5 bg-emerald-600 text-white rounded-full text-[10px] font-bold">70% Java</span>
                </div>
                <div className="font-bold text-slate-900">Microservicios Spring Boot + React 19 + PostgreSQL</div>
                <p className="text-slate-700">API Gateway (:8080) + 4 microservicios independientes (Auth, Inventario, Predicción, Traslados) dockerizados.</p>
                <div className="font-semibold text-emerald-900 pt-1 border-t border-emerald-200">
                  5 Pantallas: Login RBAC, Dashboard KPI, Buscador Haversine &lt;10km, Alertas FEFO, Traslados &amp; GRE QR.
                </div>
              </div>

              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-2">
                <div className="flex justify-between items-center">
                  <span className="font-black text-slate-800">Alternativa 2</span>
                  <span className="px-2 py-0.5 bg-slate-700 text-white rounded-full text-[10px] font-bold">90% Java</span>
                </div>
                <div className="font-bold text-slate-900">Monolito Tradicional Java EE / JSF</div>
                <p className="text-slate-700">Un único archivo .war sobre WildFly con vistas server-side JSF. Escalabilidad vertical limitada y punto único de fallo.</p>
                <div className="font-semibold text-slate-600 pt-1 border-t border-slate-200">
                  5 Pantallas: Login clásico, Menú estático, CRUD Productos, Reporte tabular, Kardex básico.
                </div>
              </div>

              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-2">
                <div className="flex justify-between items-center">
                  <span className="font-black text-slate-800">Alternativa 3</span>
                  <span className="px-2 py-0.5 bg-slate-700 text-white rounded-full text-[10px] font-bold">50% Java</span>
                </div>
                <div className="font-bold text-slate-900">ERP Cloud Comercial + Middleware Java</div>
                <p className="text-slate-700">Licenciamiento propietario conectado mediante broker Java. Alto costo por usuario (&gt;2,500 farmacéuticos) y baja flexibilidad.</p>
                <div className="font-semibold text-slate-600 pt-1 border-t border-slate-200">
                  5 Pantallas: Monitor Middleware, Maestro ERP, Planificador, Asignador Logístico, Visor Logs.
                </div>
              </div>
            </div>
          </div>
        )}

        {/* 3. PROJECT CHARTER, WBS & GANTT */}
        {activeSection === 'gestion' && (
          <div className="space-y-5">
            <h2 className="text-lg font-black text-slate-900 flex items-center gap-2">
              <Calendar className="w-5 h-5 text-cyan-600" />
              3. Herramientas de Gestión: Project Charter, WBS Jerárquico y Gantt (Semanas 1–18)
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-3 text-xs">
              <div className="p-3 bg-slate-50 rounded-2xl border border-slate-200">
                <div className="font-bold text-slate-500">Proyecto</div>
                <div className="font-black text-slate-900">SIIP - Farmacias Peruanas</div>
              </div>
              <div className="p-3 bg-slate-50 rounded-2xl border border-slate-200">
                <div className="font-bold text-slate-500">Jefe de Proyecto / Autor</div>
                <div className="font-black text-slate-900">Mendoza Paucar Ronny Fernando</div>
              </div>
              <div className="p-3 bg-slate-50 rounded-2xl border border-slate-200">
                <div className="font-bold text-slate-500">Presupuesto / Stack</div>
                <div className="font-black text-slate-900">S/ 45,000 (Open Source)</div>
              </div>
              <div className="p-3 bg-slate-50 rounded-2xl border border-slate-200">
                <div className="font-bold text-slate-500">Meta Principal</div>
                <div className="font-black text-emerald-700">-22% mermas y &lt;5% quiebres</div>
              </div>
            </div>

            <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 text-xs space-y-3">
              <div className="font-bold text-slate-800 uppercase">Estructura WBS y Cronograma Completo (Semanas 01 a 18):</div>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
                <div className="p-3 bg-white rounded-xl border border-slate-200">
                  <div className="font-bold text-blue-900">1.1–1.2 Planificación y Análisis</div>
                  <p className="text-slate-600 mt-1">Project Charter, FODA, Lean Canvas, 3 Alternativas, Casos de Uso y SRS (Sem. 1–6).</p>
                </div>
                <div className="p-3 bg-white rounded-xl border border-slate-200">
                  <div className="font-bold text-purple-900">1.3–1.4 MVC, BD &amp; Microservicios</div>
                  <p className="text-slate-600 mt-1">MVC (S09), PostgreSQL 16 (8 tablas), Git/GitHub (S11), React 19 + Java Spring Boot (Sem. 7–12).</p>
                </div>
                <div className="p-3 bg-white rounded-xl border border-slate-200">
                  <div className="font-bold text-emerald-900">1.5 Pruebas, Seguridad &amp; Despliegue</div>
                  <p className="text-slate-600 mt-1">TDD JUnit 5 + Node Tests (S13), OWASP/BCrypt/Guava (S14), Maven + Docker Compose (S15).</p>
                </div>
                <div className="p-3 bg-white rounded-xl border border-slate-200">
                  <div className="font-bold text-amber-900">1.6 Monitoreo, Mant. &amp; Entrega Final</div>
                  <p className="text-slate-600 mt-1">Actuator/Prometheus/Logback (S16), Cron Jobs &amp; Backups (S17) y Sustentación Final (S18).</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* 4. ANÁLISIS: CASOS DE USO & SRS */}
        {activeSection === 'analisis_srs' && (
          <div className="space-y-6">
            <h2 className="text-lg font-black text-slate-900 flex items-center gap-2">
              <FileText className="w-5 h-5 text-blue-600" />
              4. Análisis Formal: Casos de Uso UML y Especificación SRS (IEEE 830)
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-mono font-bold bg-blue-100 text-blue-800 px-2 py-0.5 rounded">CU01</span>
                  <span className="text-[10px] text-slate-500 font-bold uppercase">Actor: Químico Farmacéutico</span>
                </div>
                <h3 className="font-extrabold text-slate-900 text-sm">Consultar Inventario Global y Sedes Cercanas (&lt;10km)</h3>
                <p className="text-slate-600">Busca fármacos por nombre/EAN y ordena por distancia geodésica Haversine las farmacias cercanas con stock.</p>
              </div>
              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-mono font-bold bg-amber-100 text-amber-800 px-2 py-0.5 rounded">CU02 / CU04</span>
                  <span className="text-[10px] text-slate-500 font-bold uppercase">Actor: Motor Predictivo SIIP</span>
                </div>
                <h3 className="font-extrabold text-slate-900 text-sm">Alertas Predictivas de Quiebre y Caducidad FEFO</h3>
                <p className="text-slate-600">Calcula CPD, días de autonomía (&le;7d) y semáforo FEFO a 90/60/30 días para reducir mermas en 22%.</p>
              </div>
              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-mono font-bold bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded">CU03 / CU05</span>
                  <span className="text-[10px] text-slate-500 font-bold uppercase">Actor: Admin CD &amp; QF</span>
                </div>
                <h3 className="font-extrabold text-slate-900 text-sm">Traslados Express y Guía de Remisión Electrónica SUNAT</h3>
                <p className="text-slate-600">Transacción atómica entre sucursales, actualización de Kardex BPA DIGEMID y emisión de GRE con QR.</p>
              </div>
              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-mono font-bold bg-purple-100 text-purple-800 px-2 py-0.5 rounded">CU06 / CU07</span>
                  <span className="text-[10px] text-slate-500 font-bold uppercase">Actor: Todos / Gerencia</span>
                </div>
                <h3 className="font-extrabold text-slate-900 text-sm">Autenticación PostgreSQL RBAC y Dashboard Ejecutivo</h3>
                <p className="text-slate-600">Acceso con 5 roles RBAC, BCrypt, bloqueo Guava a los 5 intentos, reportes Apache POI y KPIs en tiempo real.</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
              <div className="p-4 bg-blue-50/50 rounded-2xl border border-blue-200">
                <div className="font-black text-blue-900 mb-2">Requisitos Funcionales (SRS - IEEE 830)</div>
                <ul className="space-y-1 text-slate-700 list-disc pl-4">
                  <li><strong>RF-01:</strong> Autenticación RBAC (5 roles) respaldada en PostgreSQL 16.</li>
                  <li><strong>RF-02:</strong> Buscador geocercano de stock en radio &lt;10 km (Haversine).</li>
                  <li><strong>RF-03:</strong> Cálculo automático de autonomía y alertas FEFO (90/60/30d).</li>
                  <li><strong>RF-04:</strong> Flujo de traslado inter-sedes, Kardex BPA y GRE SUNAT QR.</li>
                  <li><strong>RF-05:</strong> Exportación de reportes auditables Excel con Apache POI.</li>
                </ul>
              </div>
              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200">
                <div className="font-black text-slate-900 mb-2">Requisitos No Funcionales (SRS - IEEE 830)</div>
                <ul className="space-y-1 text-slate-700 list-disc pl-4">
                  <li><strong>RNF-01 Rendimiento:</strong> Respuesta /buscar &lt; 200 ms (medido: 14.24 ms).</li>
                  <li><strong>RNF-02 Seguridad:</strong> BCrypt, Guava Lockout (5 intentos), Anti-XSS/SQLi, OWASP.</li>
                  <li><strong>RNF-03 Disponibilidad:</strong> 99.9% vía contenedores Docker (restart: always).</li>
                  <li><strong>RNF-04 Observabilidad:</strong> Actuator + Prometheus + Logback rotativo 30d.</li>
                  <li><strong>RNF-05 Mantenibilidad:</strong> Backups automáticos 02:00 AM y CI/CD GitHub.</li>
                </ul>
              </div>
            </div>
          </div>
        )}

        {/* 5. DISEÑO: BPMN, MVC & DER */}
        {activeSection === 'diseno_arq' && (
          <div className="space-y-5">
            <h2 className="text-lg font-black text-slate-900 flex items-center gap-2">
              <Workflow className="w-5 h-5 text-emerald-600" />
              5. Diseño de la Solución: BPMN 2.0, Microservicios MVC y Base de Datos PostgreSQL (8 Tablas)
            </h2>

            <div className="bg-slate-900 text-slate-200 p-4 rounded-2xl font-mono text-xs space-y-1.5">
              <div className="text-cyan-400 font-bold">BPMN 2.0: Flujo Ventanilla -&gt; Microservicios -&gt; Despacho</div>
              <div>1. [Ventanilla QF] Consulta fármaco -&gt; ¿Stock local = 0? -&gt; Activa búsqueda Haversine (&lt;10 km)</div>
              <div>2. [ms-inventario (:8081)] Retorna sedes cercanas con stock real ordenadas por distancia</div>
              <div>3. [ms-prediccion (:8082)] Evalúa CPD, autonomía y prioridad FEFO (ROJO/NARANJA/AMARILLO/VERDE)</div>
              <div className="text-emerald-400 font-bold">4. [ms-traslados (:8083)] Aprueba traslado, actualiza Kardex BPA y emite GRE SUNAT con QR</div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-1.5">
                <span className="font-bold text-blue-800 uppercase">Vista (Frontend SPA)</span>
                <p className="text-slate-700">Construida en <strong>React 19 + Vite + Tailwind CSS + Recharts</strong> conectada vía <code>api.js</code> al API Gateway.</p>
              </div>
              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-1.5">
                <span className="font-bold text-purple-800 uppercase">Controlador + Servicios Java</span>
                <p className="text-slate-700">Microservicios <strong>Spring Boot 3.2.3</strong> con <strong>Google Guava</strong>, <strong>Apache POI</strong>, <strong>Apache Commons</strong> y <strong>Logback</strong>.</p>
              </div>
              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-1.5">
                <span className="font-bold text-emerald-800 uppercase">Modelo (PostgreSQL 16)</span>
                <p className="text-slate-700">8 tablas: <code>sucursales</code>, <code>roles</code>, <code>usuarios</code>, <code>medicamentos</code>, <code>inventarios</code>, <code>lotes_caducidad</code>, <code>traslados</code>, <code>auditoria_eventos</code>.</p>
              </div>
            </div>
          </div>
        )}

        {/* 6. PRUEBAS & SEGURIDAD (S13-S14) */}
        {activeSection === 'pruebas_seguridad' && (
          <div className="space-y-5">
            <h2 className="text-lg font-black text-slate-900 flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-emerald-600" />
              6. Pruebas de Software (TDD) y Seguridad OWASP (Semanas 13 y 14)
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
              <div className="p-4 bg-emerald-50/60 rounded-2xl border border-emerald-200 space-y-2">
                <div className="font-black text-emerald-900">Pruebas Unitarias y de Integración (100% PASS)</div>
                <ul className="space-y-1 text-slate-700 list-disc pl-4">
                  <li><strong>service-auth:</strong> <code>AuthServiceImplTest</code> (4 tests BCrypt/Guava) + <code>SanitizadorTextoTest</code> (3 tests XSS/SQLi).</li>
                  <li><strong>service-inventario:</strong> <code>HaversineGeoServiceTest</code> (3 tests) + <code>InventarioServiceTest</code> (2 tests).</li>
                  <li><strong>service-prediccion &amp; traslados:</strong> <code>MotorPredictivoServiceTest</code> (3 tests FEFO) + <code>GuiaRemisionServiceTest</code> (1 test GRE).</li>
                  <li><strong>Frontend:</strong> <code>node --test</code> (9/9 PASS) + <code>Oxlint</code> (0 errores en 26 archivos).</li>
                </ul>
              </div>
              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-2">
                <div className="font-black text-slate-900">Defensa en Profundidad (OWASP Top 10 &amp; Ley 29733)</div>
                <ul className="space-y-1 text-slate-700 list-disc pl-4">
                  <li><strong>Criptografía:</strong> BCrypt con salt dinámico y variables <code>.env</code> excluidas en <code>.gitignore</code>.</li>
                  <li><strong>Anti-Fuerza Bruta:</strong> Google Guava Cache (bloqueo 15 min al 5to fallo) + RateLimiter cliente.</li>
                  <li><strong>Anti-Inyección:</strong> Spring Data JPA (PreparedStatement) + <code>sanitizeInput()</code> + Honeypot.</li>
                  <li><strong>Cumplimiento Legal:</strong> Checklist 40/40 puntos y derechos ARCO (Ley N° 29733).</li>
                </ul>
              </div>
            </div>
          </div>
        )}

        {/* 7. DESPLIEGUE & MONITOREO (S15-S16) */}
        {activeSection === 'despliegue_monitoreo' && (
          <div className="space-y-5">
            <h2 className="text-lg font-black text-slate-900 flex items-center gap-2">
              <Activity className="w-5 h-5 text-blue-600" />
              7. Despliegue (Maven/Docker) y Monitoreo (Actuator/Prometheus/Logback)
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-2">
                <div className="font-black text-slate-900 flex items-center gap-1.5">
                  <Server className="w-4 h-4 text-blue-600" /> Despliegue Contenerizado &amp; CI/CD (S15)
                </div>
                <ul className="space-y-1 text-slate-700 list-disc pl-4">
                  <li><strong>Maven Multi-módulo:</strong> <code>backend/pom.xml</code> (JDK 17, Spring Boot 3.2.3).</li>
                  <li><strong>Docker Compose:</strong> 8 contenedores en <code>siip-network</code> (Frontend :8088, Gateway :8080, MS :8081–8084, Postgres :5445, pgAdmin :5055).</li>
                  <li><strong>GitHub Actions:</strong> <code>ci-cd.yml</code> valida compilación y pruebas en cada push/PR.</li>
                </ul>
              </div>
              <div className="p-4 bg-blue-50/50 rounded-2xl border border-blue-200 space-y-2">
                <div className="font-black text-blue-900 flex items-center gap-1.5">
                  <Terminal className="w-4 h-4 text-blue-600" /> Observabilidad y Métricas Reales (S16)
                </div>
                <ul className="space-y-1 text-slate-700 list-disc pl-4">
                  <li><strong>Actuator + Prometheus:</strong> <code>/actuator/health</code> (UP), CPU <code>0.06%</code>, JVM Heap <code>~126.2 MB</code>.</li>
                  <li><strong>Latencia medida (<code>/buscar</code>):</strong> <code>14.24 ms</code> promedio (máx. <code>179.08 ms</code>) en 20 peticiones.</li>
                  <li><strong>Logback en 5 servicios:</strong> Niveles <code>INFO/WARN/ERROR</code> con rotación 30d en <code>logs/archive/</code>.</li>
                  <li><strong>Plan SLA:</strong> Documentado en <code>docs/PLAN_DE_MONITOREO.md</code> (quiebre &lt;5%, p95 &lt;150ms).</li>
                </ul>
              </div>
            </div>
          </div>
        )}

        {/* 8. MANTENIMIENTO & SUSTENTACIÓN (S17-S18) */}
        {activeSection === 'mantenimiento_final' && (
          <div className="space-y-5">
            <h2 className="text-lg font-black text-slate-900 flex items-center gap-2">
              <Wrench className="w-5 h-5 text-amber-600" />
              8. Mantenimiento Automatizado (S17) y Cierre de Proyecto Final (S18)
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
              <div className="p-4 bg-amber-50/70 rounded-2xl border border-amber-200 space-y-1.5">
                <div className="font-black text-amber-900">02:00 AM • Backups PostgreSQL</div>
                <p className="text-slate-700"><code>scripts/backup-db.ps1</code> y <code>.sh</code> ejecutan <code>pg_dump</code> automático sobre <code>siip-postgres-db</code> con retención de 7 días.</p>
              </div>
              <div className="p-4 bg-emerald-50/70 rounded-2xl border border-emerald-200 space-y-1.5">
                <div className="font-black text-emerald-900">03:00 AM • Limpieza de Logs</div>
                <p className="text-slate-700"><code>scripts/limpiar-logs.ps1</code> y <code>.sh</code> depuran logs mayores a 30 días. Registrado con <code>programar-tareas.ps1</code> y <code>crontab.txt</code>.</p>
              </div>
              <div className="p-4 bg-blue-50/70 rounded-2xl border border-blue-200 space-y-1.5">
                <div className="font-black text-blue-900">06:00 AM • Cron CI/CD Pruebas</div>
                <p className="text-slate-700"><code>.github/workflows/tests.yml</code> ejecuta diariamente Maven JUnit 5 + Frontend Oxlint, Node Tests y Vite Build.</p>
              </div>
            </div>

            <div className="p-4 bg-indigo-50/70 rounded-2xl border border-indigo-200 text-xs space-y-2">
              <div className="font-black text-indigo-900">Control de Versionamiento Git/GitHub (SemVer v2.0.0 + PRs #1–#9)</div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-slate-700">
                <div><strong>Ramas y PRs:</strong> 9 Pull Requests integrados (<code>feature/01..08</code> y <code>test/09</code>) + flujo colaborativo en <code>main</code> (&gt;64 commits).</div>
                <div><strong>Tags SemVer:</strong> <code>v1.0.0</code> (Base PRs) → <code>v1.1.0</code> (PostgreSQL/Guava) → <code>v1.2.0</code> (TDD/OWASP) → <code>v1.3.0</code> (Actuator/Cron) → <code>v2.0.0</code> (Final S18).</div>
                <div><strong>Trazabilidad:</strong> <code>CHANGELOG.md</code>, <code>docs/PRUEBAS_VERSIONAMIENTO_GIT.md</code> y validación CI en cada commit.</div>
              </div>
            </div>

            <div className="p-4 bg-slate-900 text-white rounded-2xl text-xs space-y-2">
              <div className="font-black text-cyan-300 flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                Guión de Sustentación Oral (Rúbrica SI53-PROY-2026A — 20/20 Pts)
              </div>
              <p className="text-slate-300 leading-relaxed">
                1. Contexto InkaFarma/Mifarma y Canvas (2 min) → 2. 3 Alternativas y Arquitectura Microservicios/MVC (3 min) → 3. Demo en Vivo: Login RBAC, Buscador Haversine &lt;10 km, FEFO y GRE SUNAT QR (4 min) → 4. Pruebas TDD y Seguridad OWASP (2 min) → 5. Despliegue Docker, Monitoreo Actuator/Prometheus/Logback y Mantenimiento Cron/Backups (3 min) → 6. Conclusiones y Viabilidad (1 min).
              </p>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
