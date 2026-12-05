/**
 * blogPosts.ts — Metadatos editoriales (624 artículos, ES/EN).
 *
 * Solo lo necesario para listar: título, extracto, fecha, imagen, categoría…
 * El contenido completo vive en blogContent.ts y se carga bajo demanda al
 * abrir un artículo (ver src/data/loader.ts).
 *
 * Los scripts de build (RSS, sitemap, páginas) leen este archivo.
 */

import type { BlogPost } from '../types';

export const blogPosts: BlogPost[] = [
  {
    id: "10",
    contentType: "analysis",
    slug: "reflexion-comparativa-cultura-audiovisual-bolivia-mundo",
    titleEs: "Bolivia en el espejo del mundo: reflexión comparativa sobre cultura audiovisual y periodismo",
    titleEn: "Bolivia in the world's mirror: a comparative reflection on audiovisual culture and journalism",
    excerptEs: "Un análisis que contrasta las noticias bolivianas con sus equivalentes internacionales: ¿cómo nos medimos frente a Berlín, París o Noruega en acceso cultural, libertad de prensa y preservación audiovisual?",
    excerptEn: "An analysis contrasting Bolivian news with international equivalents: how do we measure up against Berlin, Paris, or Norway in cultural access, press freedom, and audiovisual preservation?",
    date: "2026-07-21",
    readTimeEs: "12 min de lectura",
    readTimeEn: "12 min read",
    imageUrl: "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?w=1200&h=630&fit=crop",
    imageCaption: "Reflexión sobre el desarrollo audiovisual en Bolivia y el mundo",
    categoryEs: "Reflexiones",
    categoryEn: "Reflections",
    enableComments: true,
    featured: false,
    views: 1
  },
  {
    id: "2",
    contentType: "behind-scenes",
    slug: "evolucion-televisiva-bolivia-analogo-digital",
    titleEs: "15 Años en la TV Boliviana: Mi viaje del formato análogo al flujo digital e IP",
    titleEn: "15 Years in Bolivian TV: My journey from analog tapes to digital and IP workflows",
    excerptEs: "Una mirada reflexiva sobre la transformación de las salas de prensa en La Paz. De cargar casetes Betacam a la inmediatez de la transmisión por mochilas 4G/5G y flujos en la nube.",
    excerptEn: "A reflective perspective on the transformation of newsrooms in La Paz. From carrying heavy Betacam cassettes to the immediacy of 4G/5G backpacks and cloud workflows.",
    date: "2026-06-24",
    readTimeEs: "6 min de lectura",
    readTimeEn: "6 min read",
    imageUrl: "/images/freddy_studio.webp",
    categoryEs: "Reflexiones",
    categoryEn: "Reflections",
    enableComments: true
  },
  {
    id: "1",
    contentType: "behind-scenes",
    slug: "detras-de-camaras-la-estrella",
    titleEs: "Detrás de cámaras de \"La Estrella\": Cómo grabamos bajo cero en el Altiplano",
    titleEn: "Behind the scenes of \"La Estrella\": Filming sub-zero on the Altiplano",
    excerptEs: "Reflexiones y trucos técnicos sobre cómo proteger el equipamiento cinematográfico del frío extremo, filmar las estrellas a gran altitud y lograr entrevistas emotivas en la Bolivia profunda.",
    excerptEn: "Reflections and technical tips on how to insulate cinema gear from freezing cold, record starry skies at high altitude, and obtain deep, touching interviews in rural Bolivia.",
    date: "2026-05-12",
    readTimeEs: "5 min de lectura",
    readTimeEn: "5 min read",
    imageUrl: "/images/freddy_profile.webp",
    categoryEs: "Detrás de Cámaras",
    categoryEn: "Behind The Scenes",
    enableComments: true
  },
  {
    id: "79",
    contentType: "analysis",
    slug: "guia-cedula-identidad-segip-bolivia-2026",
    titleEs: "Cédula de Identidad Bolivia 2026: costo y requisitos",
    titleEn: "Bolivia ID Card 2026: fee and requirements",
    excerptEs: "Cédula de identidad Bolivia: Bs 17 único, renovación y reposición sin documentos, requisitos de primera vez y CIE desde Bs 600, según SEGIP.",
    excerptEn: "Bolivia ID card: single fee Bs 17, renewal and replacement with no documents, first-time requirements and foreigner cards from Bs 600, per SEGIP.",
    date: "2026-07-24",
    readTimeEs: "10 min de lectura",
    readTimeEn: "10 min read",
    imageUrl: "/images/portadas/GUIA_CEDULA_IDENTIDAD_SEGIP_BOLIVIA_2026.WEBP",
    imageCaption: "Portada original de la guía: freddydev.net",
    categoryEs: "Guías y Trámites",
    categoryEn: "Guides & Procedures",
    enableComments: true,
    featured: true,
    views: 1
  },
  {
    id: "80",
    contentType: "analysis",
    slug: "guia-soat-bolivia-2026",
    titleEs: "SOAT 2026 en Bolivia — Precios, cómo comprarlo, requisitos y multas",
    titleEn: "SOAT 2026 in Bolivia — Prices, how to buy it, requirements and fines",
    excerptEs: "Guía completa del Seguro Obligatorio de Accidentes de Tránsito (SOAT) en Bolivia para 2026. Precios actualizados por tipo de vehículo, dónde comprarlo, documentos necesarios, multas por no tenerlo y cómo verificar tu póliza en línea.",
    excerptEn: "Complete guide to the Mandatory Transit Accident Insurance (SOAT) in Bolivia for 2026. Updated prices by vehicle type, where to buy it, required documents, fines, and how to verify your policy online.",
    date: "2026-07-24",
    readTimeEs: "8 min de lectura",
    readTimeEn: "8 min read",
    imageUrl: "/images/portadas/GUIA_SOAT_BOLIVIA_2026.WEBP",
    imageCaption: "Portada original de la guía: freddydev.net",
    categoryEs: "Guías y Trámites",
    categoryEn: "Guides & Procedures",
    enableComments: true,
    featured: false,
    views: 1
  },
  {
    id: "81",
    contentType: "analysis",
    slug: "guia-licencia-conducir-bolivia-2026",
    titleEs: "Licencia de Conducir Bolivia 2026: costos y categorías",
    titleEn: "Bolivia Driver License 2026: costs and categories",
    excerptEs: "Categorías P, M, A, T, B y C, costos de Bs 80 a Bs 225, renovación a los 5 años y un día y requisitos del SEGIP con fuentes oficiales verificadas.",
    excerptEn: "Categories P, M, A, T, B and C, fees from Bs 80 to Bs 225, renewal after five years and one day, and SEGIP requirements from verified official sources.",
    date: "2026-07-24",
    readTimeEs: "9 min de lectura",
    readTimeEn: "9 min read",
    imageUrl: "/images/portadas/GUIA_LICENCIA_CONDUCIR_BOLIVIA_2026.WEBP",
    imageCaption: "Portada original de la guía: freddydev.net",
    categoryEs: "Guías y Trámites",
    categoryEn: "Guides & Procedures",
    enableComments: true,
    featured: false,
    views: 1
  },
  {
    id: "82",
    contentType: "analysis",
    slug: "guia-pasaporte-boliviano-2026",
    titleEs: "Cómo sacar el Pasaporte Boliviano 2026 — Requisitos, costos y tiempos de entrega",
    titleEn: "How to get the Bolivian Passport 2026 — Requirements, costs and delivery times",
    excerptEs: "Guía completa para obtener o renovar tu pasaporte boliviano. Tipos de pasaporte (ordinario, emergencia), requisitos actualizados, costos oficiales, paso a paso del trámite en SEGIP, tiempos de entrega y cómo consultar el estado de tu solicitud.",
    excerptEn: "Complete guide to get or renew your Bolivian passport. Types (ordinary, emergency), updated requirements, official costs, step-by-step SEGIP process, delivery times, and how to check your application status.",
    date: "2026-07-24",
    readTimeEs: "8 min de lectura",
    readTimeEn: "8 min read",
    imageUrl: "/images/portadas/GUIA_PASAPORTE_BOLIVIANO_2026.WEBP",
    imageCaption: "Portada original de la guía: freddydev.net",
    categoryEs: "Guías y Trámites",
    categoryEn: "Guides & Procedures",
    enableComments: true,
    featured: false,
    views: 1
  },
  {
    id: "83",
    contentType: "analysis",
    slug: "guia-nit-sin-bolivia-2026",
    titleEs: "Cómo sacar el NIT en Bolivia 2026 — Requisitos, costos y pasos en Impuestos Nacionales",
    titleEn: "How to get the NIT in Bolivia 2026 — Requirements, costs and steps at SIN",
    excerptEs: "Guía completa para obtener tu Número de Identificación Tributaria (NIT) en Bolivia. Requisitos para personas naturales y jurídicas, costo gratuito, paso a paso del trámite en el SIN, cómo obtener tu certificado electrónico y cómo inscribirte en el régimen simplificado.",
    excerptEn: "Complete guide to get your Tax Identification Number (NIT) in Bolivia. Requirements for individuals and legal entities, free cost, step-by-step process at SIN, how to get your electronic certificate, and how to register for the simplified regime.",
    date: "2026-07-24",
    readTimeEs: "8 min de lectura",
    readTimeEn: "8 min read",
    imageUrl: "/images/portadas/GUIA_NIT_SIN_BOLIVIA_2026.WEBP",
    imageCaption: "Portada original de la guía: freddydev.net",
    categoryEs: "Guías y Trámites",
    categoryEn: "Guides & Procedures",
    enableComments: true,
    featured: false,
    views: 1
  },
  {
    id: "84",
    contentType: "analysis",
    slug: "guia-ruat-transferencia-vehicular-bolivia-2026",
    titleEs: "Transferencia Vehicular y RUAT en Bolivia: Requisitos, Impuestos y Paso a Paso",
    titleEn: "Vehicle Transfer and RUAT in Bolivia: Requirements, Taxes and Step-by-Step",
    excerptEs: "Guía completa del Registro Único de Automotores (RUAT) en Bolivia. Cómo transferir un vehículo, requisitos para compra-venta, costos actualizados, paso a paso en SEGIP, cambio de nombre en el registro, impuesto municipal IMT y cómo consultar la deuda vehicular.",
    excerptEn: "Complete guide to the Single Vehicle Registry (RUAT) in Bolivia. How to transfer a vehicle, requirements for sale-purchase, updated costs, step-by-step at SEGIP, name change in the registry, municipal transfer tax IMT, and how to check vehicle debt.",
    date: "2026-12-04",
    readTimeEs: "12 min de lectura",
    readTimeEn: "12 min read",
    imageUrl: "/images/portadas/GUIA_RUAT_TRANSFERENCIA_VEHICULAR_BOLIVIA_2026.WEBP",
    imageCaption: "Portada original de la guía: freddydev.net",
    categoryEs: "Guías y Trámites",
    categoryEn: "Guides & Procedures",
    enableComments: true,
    featured: false,
    views: 1,
    contentEs: `<h1>Transferencia Vehicular y RUAT en Bolivia: Requisitos, Impuestos y Paso a Paso</h1>
<p class="lead"><em>El Registro Único de Automotores (RUAT) acredita la propiedad de un vehículo en Bolivia. Sin un RUAT vigente no puedes transferir el auto, contratar el SOAT ni circular legalmente. La transferencia vehicular y el cambio de nombre en el registro cuestan entre Bs 150 y Bs 300.</em></p>
<div class="stat-grid">
  <div class="stat-card"><div class="stat-value">Bs 150-300</div><div class="stat-label">costo de transferencia</div></div>
  <div class="stat-card"><div class="stat-value">15-30 días</div><div class="stat-label">plazo habitual</div></div>
  <div class="stat-card"><div class="stat-value">SEGIP</div><div class="stat-label">entidad competente</div></div>
  <div class="stat-card"><div class="stat-value">Banco Unión</div><div class="stat-label">donde se paga</div></div>
</div>
<h2>¿Qué es el RUAT y por qué la transferencia es un trámite separado?</h2>
<p>El RUAT (Registro Único de Automotores) es el registro oficial que acredita la propiedad de un vehículo en Bolivia, emitido por el <strong>SEGIP</strong>. La transferencia vehicular es el trámite que actualiza el registro cuando cambia el propietario por una compraventa, mientras que el cambio de nombre en el registro actualiza los datos del vehículo (motor, chasis, titular) sin alterar la propiedad.</p>
<p>La transferencia cuesta entre <strong>Bs 150 y Bs 300</strong> (duplicado: Bs 50 a Bs 100) y se tramita en el SEGIP con turno previo. El plazo habitual es de <strong>15 a 30 días</strong>, aunque algunas oficinas lo reducen a un plazo menor.</p>
<h2>Tipos de trámite del RUAT</h2>
<table class="spec-table">
  <thead>
    <tr><th>Trámite</th><th>Descripción</th></tr>
  </thead>
  <tbody>
    <tr><td>Primera inscripción</td><td>Vehículos nuevos (0 km) o importados.</td></tr>
    <tr><td>Transferencia</td><td>Cambio de propietario por compra-venta.</td></tr>
    <tr><td>Duplicado</td><td>Por robo, extravío o deterioro.</td></tr>
    <tr><td>Cancelación</td><td>Por desguace, destrucción o robo sin recuperación.</td></tr>
    <tr><td>Modificación de datos</td><td>Cambio de motor, chasis, color, etc.</td></tr>
  </tbody>
</table>
<h2>Requisitos previos indispensables antes de iniciar la transferencia</h2>
<p>Antes de firmar la minuta de transferencia se deben verificar los siguientes puntos para evitar trabas legales o tributarias:</p>
<ul>
<li><strong>Ausencia de gravámenes o hipotecas:</strong> consultar en el registro (DIPROVE / Tránsito) que no existan gravámenes sobre el vehículo.</li>
<li><strong>Impuestos municipales al día:</strong> las multas municipales y el IMT no pagados pueden retrasar el trámite.</li>
<li><strong>SOAT vigente:</strong> la transferencia exige SOAT al día para la nueva relación contractual.</li>
<li><strong>Sin deudas de multas de tránsito:</strong> una deuda pendiente bloquea la ITV y la transferencia del vehículo.</li>
</ul>
<h2>Paso a paso: firma de minuta, reconocimiento de firmas y pago del IMT</h2>
<ol>
<li><strong>Firma de minuta:</strong> ambas partes firman la minuta de transferencia con su abogado.</li>
<li><strong>Reconocimiento de firmas:</strong> se realiza ante Notario de Fe Pública con las cedulas de los partes.</li>
<li><strong>Pago del Impuesto Municipal a las Transferencias (IMT):</strong> el 3% se calcula sobre el mayor entre el valor de la minuta y la tabla municipal de valores.</li>
<li><strong>Emisión del certificado:</strong> se obtiene el certificado de autenticidad en DIPROVE y se emite el nuevo CRPVA en el RUAT / Gobierno Municipal.</li>
</ol>
<h2>¿Cómo se realiza el cambio de nombre del vehículo en el registro?</h2>
<p>El cambio de nombre del vehículo en el RUAT se gestiona como modificación de datos cuando el titular cambia, sin afectar la transferencia de propiedad. Ambas gestiones pueden requerirse cuando se produce una compraventa con cambio de denominación.</p>
<h2>Recomendaciones para evitar estafas al comprar vehículos usados</h2>
<ul>
<li>Verificar el historial completo del vehículo antes de firmar.</li>
<li>Exigir la presentación del certificado de autenticidad emitido por el organismo competente.</li>
<li>Confirmar el pago del IMT y la regularización municipal antes de retirar el vehículo.</li>
</ul>
<h2>Preguntas frecuentes (FAQ)</h2>
<h3>¿Necesito el RUAT para transferir un vehículo?</h3>
<p>Sí. El RUAT vigente es requisito para tramitar la transferencia, contratar el SOAT y circular legalmente.</p>
<h3>¿Quién paga el IMT en una transferencia vehicular?</h3>
<p>El Impuesto Municipal a las Transferencias se paga en el organismo municipal correspondiente, con la alícuota del 3% sobre el mayor valor entre minuta y tabla municipal.</p>
<h3>¿Cuánto tarda la transferencia vehicular en Bolivia?</h3>
<p>El plazo habitual es de 15 a 30 días, aunque algunas oficinas pueden emitirlo en un plazo menor.</p>
<h2 class="report-chapter">Guías relacionadas</h2>
<p>Para casos afines: <a href="/guias/guia-soat-bolivia-2026">SOAT</a> · <a href="/guias/guia-duplicado-cedula-identidad-bolivia-2026">Duplicado de cédula de identidad</a> · <a href="/guias/guia-pasaporte-boliviano-2026">Pasaporte boliviano</a>.</p>
<h2>Documentación del comprador y del vendedor</h2>
<p>El vendedor debe presentar la cédula de identidad, el RUAT original y el SOAT vigente; el comprador debe presentar su cédula y comprobante de residencia. Ambas partes deben estar presentes en el trámite con la documentación completa para la emisión del nuevo CRPVA.</p>
`,
    contentEn: `<h1>Vehicle Transfer and RUAT in Bolivia: Requirements, Taxes and Step-by-Step</h1>
<p class="lead"><em>The Single Vehicle Registry (RUAT) records vehicle ownership in Bolivia. Without a valid RUAT you cannot transfer a car, buy insurance or drive legally. Vehicle transfer and registry name change cost between Bs 150 and Bs 300.</em></p>
<div class="stat-grid">
  <div class="stat-card"><div class="stat-value">Bs 150-300</div><div class="stat-label">transfer fee</div></div>
  <div class="stat-card"><div class="stat-value">15-30 days</div><div class="stat-label">typical timeline</div></div>
  <div class="stat-card"><div class="stat-value">SEGIP</div><div class="stat-label">competent authority</div></div>
  <div class="stat-card"><div class="stat-value">Banco Unión</div><div class="stat-label">payment bank</div></div>
</div>
<h2>What is the RUAT and why is a transfer a separate procedure?</h2>
<p>The RUAT (Single Vehicle Registry) is the official record that proves vehicle ownership in Bolivia, issued by SEGIP. The vehicle transfer is the procedure that updates the registry when ownership changes through a sale, while the name change updates vehicle data (engine, chassis, holder) without altering ownership.</p>
<p>The transfer costs between Bs 150 and Bs 300 (duplicate: Bs 50 to Bs 100) and is processed at SEGIP with a prior appointment. The usual timeline is 15 to 30 days, though some offices reduce it.</p>
<h2>RUAT procedures</h2>
<table class="spec-table">
  <thead>
    <tr><th>Procedure</th><th>Description</th></tr>
  </thead>
  <tbody>
    <tr><td>First registration</td><td>New vehicles (0 km) or imported.</td></tr>
    <tr><td>Transfer</td><td>Change of owner through a sale-purchase.</td></tr>
    <tr><td>Duplicate</td><td>Loss, theft or damage.</td></tr>
    <tr><td>Cancellation</td><td>Destroy, scrapping or theft without recovery.</td></tr>
    <tr><td>Data modification</td><td>Engine, chassis, color change.</td></tr>
  </tbody>
</table>
<h2>Essential prerequisites before starting the transfer</h2>
<ul>
<li><strong>No liens or mortgages:</strong> check the registry (DIPROVE / Tránsito) for encumbrances.</li>
<li><strong>Municipal taxes up to date:</strong> unpaid municipal fines and IMT can delay the procedure.</li>
<li><strong>Valid SOAT:</strong> transfer requires SOAT in force for the new contractual relationship.</li>
<li><strong>No unpaid traffic fines:</strong> a pending debt blocks the ITV and the vehicle transfer.</li>
</ul>
<h2>Step by step: sale agreement, signature authentication and IMT payment</h2>
<ol>
<li><strong>Sale agreement:</strong> both parties sign the transfer agreement with their lawyer.</li>
<li><strong>Signature authentication:</strong> done before a Public Notary with both parties' IDs.</li>
<li><strong>Municipal Transfer Tax (IMT):</strong> 3% calculated over the higher of the agreement value and the municipal table.</li>
<li><strong>Certificate issuance:</strong> obtain the authenticity certificate from DIPROVE and issue the new CRPVA in the RUAT / Municipal Government.</li>
</ol>
<h2>How is the vehicle name change registered?</h2>
<p>The vehicle name change in the RUAT is handled as a data modification when the holder changes, without affecting ownership transfer. Both may be required during a sale with renaming.</p>
<h2>How to avoid scams when buying used vehicles</h2>
<ul>
<li>Verify the full vehicle history before signing.</li>
<li>Require the authenticity certificate issued by the competent authority.</li>
<li>Confirm IMT payment and municipal regularization before taking delivery.</li>
</ul>
<h2>Frequently asked questions (FAQ)</h2>
<h3>Do you need the RUAT to transfer a vehicle?</h3>
<p>Yes. The valid RUAT is required for the transfer, SOAT contracting and legal circulation.</p>
<h3>Who pays the IMT on a vehicle transfer?</h3>
<p>The Municipal Transfer Tax is paid to the corresponding municipal authority, with a 3% rate over the higher value between agreement and municipal table.</p>
<h3>How long does a vehicle transfer take in Bolivia?</h3>
<p>The usual timeline is 15 to 30 days, though some offices may issue it faster.</p>
<h2 class="report-chapter">Related guides</h2>
<p>For related cases: <a href="/guias/guia-soat-bolivia-2026">SOAT</a> · <a href="/guias/guia-duplicado-cedula-identidad-bolivia-2026">Duplicate ID card</a> · <a href="/guias/guia-pasaporte-boliviano-2026">Bolivian passport</a>.</p>
<h2>Buyer and seller documentation</h2>
<p>The seller must present the ID card, the original RUAT and the valid SOAT; the buyer must present their ID and proof of residence. Both parties must attend the procedure with complete documentation for the new CRPVA issuance.</p>
`
  },
  {
    id: "85",
    contentType: "analysis",
    slug: "guia-certificado-nacimiento-online-bolivia-2026",
    titleEs: "Cómo sacar el Certificado de Nacimiento en línea Bolivia 2026 — SEGIP Digital",
    titleEn: "How to get the Birth Certificate online in Bolivia 2026 — SEGIP Digital",
    excerptEs: "Guía completa para obtener tu certificado de nacimiento en línea desde la página del SEGIP. Costo, requisitos, paso a paso para descargar el PDF, cómo pagar con Tigo Money o Banco Unión, y qué hacer si tu registro no aparece en el sistema.",
    excerptEn: "Complete guide to get your birth certificate online from the SEGIP website. Cost, requirements, step-by-step to download the PDF, how to pay with Tigo Money or Banco Unión, and what to do if your record does not appear in the system.",
    date: "2026-07-24",
    readTimeEs: "6 min de lectura",
    readTimeEn: "6 min read",
    imageUrl: "/images/portadas/GUIA_CERTIFICADO_NACIMIENTO_ONLINE_BOLIVIA_2026.WEBP",
    imageCaption: "Portada original de la guía: freddydev.net",
    categoryEs: "Guías y Trámites",
    categoryEn: "Guides & Procedures",
    enableComments: true,
    featured: false,
    views: 1
  },
  {
    id: "86",
    contentType: "analysis",
    slug: "guia-antecedentes-policiales-reap-bolivia-2026",
    titleEs: "Cómo sacar el Certificado de Antecedentes Policiales (REAP) en Bolivia 2026",
    titleEn: "How to get the Police Background Certificate (REAP) in Bolivia 2026",
    excerptEs: "Guía completa para obtener el Registro de Antecedentes Policiales (REAP) en Bolivia. Requisitos, costo aproximado, paso a paso presencial y en línea, vigencia del certificado y para qué trámites se requiere.",
    excerptEn: "Complete guide to get the Police Background Record (REAP) in Bolivia. Requirements, approximate cost, in-person and online step-by-step, certificate validity, and which procedures require it.",
    date: "2026-07-24",
    readTimeEs: "5 min de lectura",
    readTimeEn: "5 min read",
    imageUrl: "/images/portadas/GUIA_ANTECEDENTES_POLICIALES_REAP_BOLIVIA_2026.WEBP",
    imageCaption: "Portada original de la guía: freddydev.net",
    categoryEs: "Guías y Trámites",
    categoryEn: "Guides & Procedures",
    enableComments: true,
    featured: false,
    views: 1
  },
  {
    id: "87",
    contentType: "analysis",
    slug: "guia-antecedentes-penales-bolivia-2026",
    titleEs: "Cómo sacar el Certificado de Antecedentes Penales en Bolivia 2026",
    titleEn: "How to get the Criminal Background Certificate in Bolivia 2026",
    excerptEs: "Guía completa para obtener el Certificado de Antecedentes Penales en Bolivia. Emitido por el Tribunal Departamental de Justicia, requisitos, costo, paso a paso presencial, vigencia del documento y para qué trámites se requiere.",
    excerptEn: "Complete guide to get the Criminal Background Certificate in Bolivia. Issued by the Departmental Court of Justice, requirements, cost, in-person step-by-step, validity, and which procedures require it.",
    date: "2026-07-24",
    readTimeEs: "6 min de lectura",
    readTimeEn: "6 min read",
    imageUrl: "/images/portadas/GUIA_ANTECEDENTES_PENALES_BOLIVIA_2026.WEBP",
    imageCaption: "Portada original de la guía: freddydev.net",
    categoryEs: "Guías y Trámites",
    categoryEn: "Guides & Procedures",
    enableComments: true,
    featured: false,
    views: 1
  },
  {
    id: "88",
    contentType: "analysis",
    slug: "guia-visa-bolivia-extranjeros-2026",
    titleEs: "Visa para Bolivia 2026 — Requisitos, tipos y cómo tramitarla para extranjeros",
    titleEn: "Visa for Bolivia 2026 — Requirements, types and how to apply for foreigners",
    excerptEs: "Guía completa de visas para extranjeros que desean viajar o residir en Bolivia. Tipos de visa (turista, negocios, residencia), requisitos por país de origen, costos actualizados, paso a paso del trámite consular, prórroga de estadía y cómo regularizar tu situación migratoria.",
    excerptEn: "Complete visa guide for foreigners wanting to travel or reside in Bolivia. Visa types (tourist, business, residency), requirements by country of origin, updated costs, step-by-step consular process, stay extension, and how to regularize your immigration status.",
    date: "2026-07-24",
    readTimeEs: "8 min de lectura",
    readTimeEn: "8 min read",
    imageUrl: "/images/portadas/GUIA_VISA_BOLIVIA_EXTRANJEROS_2026.WEBP",
    imageCaption: "Portada original de la guía: freddydev.net",
    categoryEs: "Guías y Trámites",
    categoryEn: "Guides & Procedures",
    enableComments: true,
    featured: false,
    views: 1
  },
  {
    id: "171",
    contentType: "analysis",
    slug: "guia-certificado-matrimonio-segip-bolivia-2026",
    titleEs: "Certificado de Matrimonio Bolivia 2026: Costo, Duplicado y Requisitos SERECÍ",
    titleEn: "Marriage Certificate Bolivia 2026: Fee, Duplicate and SERECÍ Requirements",
    excerptEs: "Duplicado de certificado de matrimonio en Bolivia 2026: Bs 34, 5 minutos en SERECÍ, requisitos, quién puede pedirlo y oficina en La Paz. Trámite paso a paso actualizado.",
    excerptEn: "The marriage certificate duplicate at SERECÍ costs Bs 34 and takes 5 minutes: requirements, who may apply and the La Paz office. First issue pending.",
    date: "2026-08-01",
    readTimeEs: "8 min de lectura",
    readTimeEn: "8 min read",
    imageUrl: "/images/portadas/GUIA_CERTIFICADO_MATRIMONIO_SEGIP_BOLIVIA_2026.WEBP",
    imageCaption: "Portada original de la guía: freddydev.net",
    categoryEs: "Guías y Trámites",
    categoryEn: "Guides & Procedures",
    enableComments: true,
    featured: false,
    views: 1
  },
  {
    id: "172",
    contentType: "analysis",
    slug: "guia-certificado-defuncion-bolivia-2026",
    titleEs: "Cómo sacar el Certificado de Defunción en Bolivia 2026 — Requisitos, costos y trámite SERECÍ",
    titleEn: "How to get the Death Certificate in Bolivia 2026 — Requirements, costs and SERECÍ process",
    excerptEs: "Guía completa y actualizada para tramitar el certificado de defunción en Bolivia en 2026. Requisitos para el registro del fallecimiento en SERECÍ, documentos necesarios, testigos, costo del duplicado, paso a paso del trámite y cómo obtener el certificado para herencias, seguros y pensiones.",
    excerptEn: "Complete and updated guide to process the death certificate in Bolivia in 2026. Requirements for registering the death at SERECÍ, necessary documents, witnesses, duplicate cost, step-by-step process, and how to get the certificate for inheritances, insurance and pensions.",
    date: "2026-08-01",
    readTimeEs: "7 min de lectura",
    readTimeEn: "7 min read",
    imageUrl: "/images/portadas/GUIA_CERTIFICADO_DEFUNCION_BOLIVIA_2026.WEBP",
    imageCaption: "Portada original de la guía: freddydev.net",
    categoryEs: "Guías y Trámites",
    categoryEn: "Guides & Procedures",
    enableComments: true,
    featured: false,
    views: 1
  },
  {
    id: "173",
    contentType: "analysis",
    slug: "guia-registro-empresa-seprec-bolivia-2026",
    titleEs: "Cómo registrar tu empresa en Bolivia 2026 — SEPREC (ex FUNDEMPRESA), costos y requisitos",
    titleEn: "How to register your company in Bolivia 2026 — SEPREC (ex FUNDEMPRESA), costs and requirements",
    excerptEs: "Guía completa para crear y registrar tu empresa en Bolivia en 2026 a través del SEPREC (que reemplazó a FUNDEMPRESA). Tipos de sociedad, requisitos, costos actualizados (unipersonal, SRL, SA), pasos para obtener la matrícula de comercio, el NIT y la licencia de funcionamiento municipal.",
    excerptEn: "Complete guide to create and register your company in Bolivia in 2026 through SEPREC (which replaced FUNDEMPRESA). Company types, requirements, updated costs (sole proprietor, SRL, SA), steps to get the commercial registration, NIT and municipal operating license.",
    date: "2026-08-01",
    readTimeEs: "10 min de lectura",
    readTimeEn: "10 min read",
    imageUrl: "/images/portadas/GUIA_REGISTRO_EMPRESA_SEPREC_BOLIVIA_2026.WEBP",
    imageCaption: "Portada original de la guía: freddydev.net",
    categoryEs: "Guías y Trámites",
    categoryEn: "Guides & Procedures",
    enableComments: true,
    featured: false,
    views: 1
  },
  {
    id: "174",
    contentType: "analysis",
    slug: "guia-padron-electoral-bolivia-2026",
    titleEs: "Cómo registrarte en el Padrón Electoral Bolivia 2026 — Requisitos y trámite TSE",
    titleEn: "How to register in the Electoral Roll Bolivia 2026 — Requirements and TSE process",
    excerptEs: "Guía completa para inscribirte y verificar tu registro en el Padrón Electoral Biométrico de Bolivia en 2026. Requisitos (18 años y cédula vigente), cómo empadronarte, cómo actualizar tus datos o cambiar de domicilio, cómo consultar tu recinto con la app Yo Participo y qué hacer si apareces inhabilitado.",
    excerptEn: "Complete guide to register and verify your registration in the Biometric Electoral Roll of Bolivia in 2026. Requirements (18 years old and valid ID), how to register, how to update your data or change your address, how to check your polling place with the Yo Participo app, and what to do if you appear disqualified.",
    date: "2026-08-01",
    readTimeEs: "8 min de lectura",
    readTimeEn: "8 min read",
    imageUrl: "/images/portadas/GUIA_PADRON_ELECTORAL_BOLIVIA_2026.WEBP",
    imageCaption: "Portada original de la guía: freddydev.net",
    categoryEs: "Guías y Trámites",
    categoryEn: "Guides & Procedures",
    enableComments: true,
    featured: false,
    views: 1
  },
  {
    id: "175",
    contentType: "analysis",
    slug: "tutorial-edicion-video-davinci-resolve-gratis",
    titleEs: "Cómo editar video gratis con DaVinci Resolve — Tutorial completo desde cero",
    titleEn: "How to edit video for free with DaVinci Resolve — Complete tutorial from scratch",
    excerptEs: "Tutorial completo y práctico para empezar a editar video con DaVinci Resolve, el editor profesional gratuito usado en cine y televisión. Guía de descarga, configuración del proyecto, importación de clips, corte y montaje en la página Edit, corrección de color básica, audio, subtítulos y exportación.",
    excerptEn: "Complete and practical tutorial to start editing video with DaVinci Resolve, the free professional editor used in film and TV. Download guide, project setup, clip import, cutting and assembly in the Edit page, basic color correction, audio, subtitles and export.",
    date: "2026-08-01",
    readTimeEs: "12 min de lectura",
    readTimeEn: "12 min read",
    imageUrl: "https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?w=1200&h=630&fit=crop",
    imageCaption: "Edición de video en DaVinci Resolve. Foto: Unsplash",
    categoryEs: "Tutoriales",
    categoryEn: "Tutorials",
    enableComments: true,
    featured: false,
    views: 1
  },
  {
    id: "176",
    contentType: "analysis",
    slug: "tutorial-subtitulos-doblaje-ia-pipeline-completo",
    titleEs: "Subtítulos y doblaje con IA — Pipeline completo para tus videos (gratis)",
    titleEn: "Subtitles and AI dubbing — Complete pipeline for your videos (free)",
    excerptEs: "Tutorial práctico para añadir subtítulos automáticos y doblaje con voz clonada a tus videos usando herramientas gratuitas de IA. Cómo transcribir con Whisper, traducir con modelos de lenguaje, corregir, clonar la voz y quemar los subtítulos en el video final.",
    excerptEn: "Practical tutorial to add automatic subtitles and cloned-voice dubbing to your videos using free AI tools. How to transcribe with Whisper, translate with language models, correct, clone the voice and burn subtitles into the final video.",
    date: "2026-08-01",
    readTimeEs: "10 min de lectura",
    readTimeEn: "10 min read",
    imageUrl: "https://images.unsplash.com/photo-1626379953822-baec19c3accd?w=1200&h=630&fit=crop",
    imageCaption: "Subtítulos y doblaje con IA. Foto: Unsplash",
    categoryEs: "Tutoriales",
    categoryEn: "Tutorials",
    enableComments: true,
    featured: false,
    views: 1
  },
  {
    id: "177",
    contentType: "analysis",
    slug: "guia-apostilla-documentos-bolivia-2026",
    titleEs: "Apostilla en Bolivia (Cancillería): Requisitos, Costo y Trámite Digital Paso a Paso",
    titleEn: "Apostille in Bolivia (Foreign Ministry): Requirements, Cost and Digital Step-by-Step",
    excerptEs: "Guía completa de la Apostilla de La Haya en Bolivia: qué es, qué documentos se pueden apostillar, costos oficiales por tipo de documento, trámite digital paso a paso en la Cancillería con e-Apostilla y firma digital, errores frecuentes y FAQ.",
    excerptEn: "Complete guide to the Apostille in Bolivia: what it is, which documents can be apostilled, official costs by document type, digital step-by-step through the Foreign Ministry with e-Apostille and digital signature, common errors and FAQ.",
    date: "2026-12-04",
    readTimeEs: "12 min de lectura",
    readTimeEn: "12 min read",
    imageUrl: "/images/portadas/GUIA_APOSTILLA_DOCUMENTOS_BOLIVIA_2026.WEBP",
    imageCaption: "Portada original de la guía: freddydev.net",
    categoryEs: "Guías y Trámites",
    categoryEn: "Guides & Procedures",
    enableComments: true,
    featured: false,
    views: 1,
    contentEs: `<h1>Apostilla en Bolivia (Cancillería): Requisitos, Costo y Trámite Digital Paso a Paso</h1>
<p class="lead"><em>La Apostilla de La Haya es el único mecanismo válido para la legalización de documentos en Bolivia cuando el país de destino pertenece a la Convención de La Haya. Reemplaza las legalizaciones consulares tradicionales para estudiar, trabajar, casarse o residir en el exterior.</em></p>
<div class="stat-grid">
  <div class="stat-card"><div class="stat-value">Bs 50-100</div><div class="stat-label">apostilla por documento</div></div>
  <div class="stat-card"><div class="stat-value">e-Apostilla</div><div class="stat-label">formato digital</div></div>
  <div class="stat-card"><div class="stat-value">Cancillería</div><div class="stat-label">entidad emisora</div></div>
  <div class="stat-card"><div class="stat-value">QR</div><div class="stat-label">verificación internacional</div></div>
</div>
<h2>¿Qué es la Apostilla de La Haya y por qué reemplaza las legalizaciones?</h2>
<p>La Apostilla de La Haya es un tratado administrativo que simplifica el visado y la legalización de documentos extranjeros. En Bolivia, la Cancillería General de la República ejerce la apostilla mediante el Sistema de Apostilla Digital, que emite la <strong>Apostilla Electrónica (e-Apostilla)</strong> con firma digital y código QR verificable internacionalmente.</p>
<p>Con la apostilla ya no se requiere la legalización consular previa en el país de origen, lo que agiliza el uso de certificados en el extranjero para estudios, trabajo, matrimonio o residencia.</p>
<h2>Documentos que se pueden apostillar</h2>
<ul>
<li>Certificados de nacimiento, matrimonio y soltería.</li>
<li>Diplomas de bachiller y títulos universitarios.</li>
<li>Antecedentes penales (REJAP).</li>
<li>Poderes notariales.</li>
</ul>
<h2>Costos oficiales de la Apostilla según tipo de documento</h2>
<table class="spec-table">
  <thead>
    <tr><th>Tipo de documento</th><th>Costo (Bs)</th></tr>
  </thead>
  <tbody>
    <tr><td>Certificado de nacimiento</td><td>Bs 50</td></tr>
    <tr><td>Certificado de matrimonio</td><td>Bs 60</td></tr>
    <tr><td>Certificado de soltería</td><td>Bs 60</td></tr>
    <tr><td>Diploma de bachiller</td><td>Bs 80</td></tr>
    <tr><td>Título universitario</td><td>Bs 100</td></tr>
    <tr><td>Antecedentes penales (REJAP)</td><td>Bs 70</td></tr>
    <tr><td>Poder notarial</td><td>Bs 90</td></tr>
  </tbody>
</table>
<h2>Trámite digital paso a paso en el Sistema de Apostilla de la Cancillería</h2>
<ol>
<li><strong>Legalización previa:</strong> el documento debe ser legalizado previamente en la entidad emisora (SERECÍ, Ministerio de Educación, universidad/CEUB, Consejo de la Magistratura o Dirección del Notariado Pluriniano).</li>
<li><strong>Registro en línea:</strong> se registra la solicitud en el Sistema de Apostilla Digital, se carga el documento y se genera el código CPT para pago.</li>
<li><strong>Pago:</strong> se paga mediante banca móvil, QR o Banco Unión con el código CPT.</li>
<li><strong>Validación y descarga:</strong> se valida y descarga la Apostilla Electrónica (e-Apostilla) con firma digital y código QR verificable internacionalmente.</li>
</ol>
<h2>Errores frecuentes y cómo evitarlos</h2>
<ul>
<li>Documentos sin legalización previa en la entidad emisora.</li>
<li>Códigos CPT mal generados o pago incompleto.</li>
<li>Firma digital del emisor no reconocida.</li>
</ul>
<h2>Preguntas frecuentes (FAQ)</h2>
<h3>¿La Apostilla reemplaza las legalizaciones consulares?</h3>
<p>Sí, dentro de los países que aplican la Convención de La Haya, la Apostilla de La Haya reemplaza las legalizaciones consulares tradicionales.</p>
<h3>¿Dónde se tramita la Apostilla en Bolivia?</h3>
<p>En la Cancillería General de la República a través del Sistema de Apostilla Digital.</p>
<h2 class="report-chapter">Guías relacionadas</h2>
<p>Complementa con: <a href="/guias/guia-antecedentes-penales-bolivia-2026">Antecedentes Penales (REJAP)</a> · <a href="/guias/guia-certificado-nacimiento-online-bolivia-2026">Certificado de Nacimiento (SERECÍ)</a> · <a href="/guias/guia-poder-notarial-bolivia-2026">Poder Notarial</a>.</p>
`,
    contentEn: `<h1>Apostille in Bolivia (Foreign Ministry): Requirements, Cost and Digital Step-by-Step</h1>
<p class="lead"><em>The Apostille of The Hague is the only valid mechanism for document legalization in Bolivia when the destination country belongs to the Hague Convention. It replaces traditional consular legalization for studies, work, marriage or residence abroad.</em></p>
<div class="stat-grid">
  <div class="stat-card"><div class="stat-value">Bs 50-100</div><div class="stat-label">apostille per document</div></div>
  <div class="stat-card"><div class="stat-value">e-Apostille</div><div class="stat-label">digital format</div></div>
  <div class="stat-card"><div class="stat-value">Foreign Ministry</div><div class="stat-label">issuing authority</div></div>
  <div class="stat-card"><div class="stat-value">QR</div><div class="stat-label">international verification</div></div>
</div>
<h2>What is the Apostille of The Hague and why does it replace legalizations?</h2>
<p>The Apostille of The Hague is an administrative treaty that simplifies the legalization of foreign documents. In Bolivia, the General Foreign Ministry issues the apostille through the Digital Apostille System, which issues the <strong>e-Apostille</strong> with digital signature and internationally verifiable QR code.</p>
<p>With the apostille, prior consular legalization is no longer required in destination countries party to the Convention.</p>
<h2>Documents that can be apostilled</h2>
<ul>
<li>Birth, marriage and death certificates.</li>
<li>Bachelor's and university diplomas.</li>
<li>Penal records (REJAP).</li>
<li>Notarial powers of attorney.</li>
</ul>
<h2>Official apostille costs by document type</h2>
<table class="spec-table">
  <thead>
    <tr><th>Document type</th><th>Cost (Bs)</th></tr>
  </thead>
  <tbody>
    <tr><td>Birth certificate</td><td>Bs 50</td></tr>
    <tr><td>Marriage certificate</td><td>Bs 60</td></tr>
    <tr><td>Death certificate</td><td>Bs 60</td></tr>
    <tr><td>Bachelor diploma</td><td>Bs 80</td></tr>
    <tr><td>University degree</td><td>Bs 100</td></tr>
    <tr><td>Penal record (REJAP)</td><td>Bs 70</td></tr>
    <tr><td>Notarial power of attorney</td><td>Bs 90</td></tr>
  </tbody>
</table>
<h2>Digital step-by-step through the Foreign Ministry apostille system</h2>
<ol>
<li><strong>Prior legalization:</strong> the document must be priorly legalized at the issuing authority (SERECI, Ministry of Education, university/CEUB, Consejo de la Magistratura or Dirección del Notariado Pluriniano).</li>
<li><strong>Online registration:</strong> register the request in the Digital Apostille System, upload the document and generate the CPT code for payment.</li>
<li><strong>Payment:</strong> pay via mobile banking, QR or Banco Unión with the CPT code.</li>
<li><strong>Validation and download:</strong> validate and download the e-Apostille with digital signature and internationally verifiable QR code.</li>
</ol>
<h2>Common errors and how to avoid them</h2>
<ul>
<li>Documents without prior legalization at the issuing authority.</li>
<li>Malformed CPT codes or incomplete payment.</li>
<li>Unrecognized digital signature of the issuer.</li>
</ul>
<h2>Frequently asked questions (FAQ)</h2>
<h3>Does the apostille replace consular legalization?</h3>
<p>Yes, within countries party to the Hague Convention, the apostille replaces traditional consular legalization.</p>
<h3>Where is the apostille processed in Bolivia?</h3>
<p>At the General Foreign Ministry through the Digital Apostille System.</p>
<h2 class="report-chapter">Related guides</h2>
<p>For related cases: <a href="/guias/guia-antecedentes-penales-bolivia-2026">Criminal Records (REJAP)</a> · <a href="/guias/guia-certificado-nacimiento-online-bolivia-2026">Birth Certificate (SERECÍ)</a> · <a href="/guias/guia-poder-notarial-bolivia-2026">Notarial Power of Attorney</a>.</p>
`
  },
  {
    id: "178",
    contentType: "analysis",
    slug: "guia-registro-marca-senapi-bolivia-2026",
    titleEs: "Cómo registrar una marca en el SENAPI Bolivia 2026 — Costos, pasos y requisitos",
    titleEn: "How to register a trademark at SENAPI Bolivia 2026 — Costs, steps and requirements",
    excerptEs: "Guía completa para registrar una marca o signo distintivo en el SENAPI de Bolivia en 2026. Costos oficiales (búsqueda Bs 75, solicitud Bs 500, Gaceta Bs 255, título Bs 250), beneficios para MyPEs y artesanos, clasificación de Niza, pasos en el sistema SIPI y plazos reales.",
    excerptEn: "Complete guide to register a trademark or distinctive sign at SENAPI in Bolivia in 2026. Official costs (search Bs 75, application Bs 500, Gazette Bs 255, title Bs 250), benefits for micro and small businesses, Nice classification, steps in the SIPI system and real timelines.",
    date: "2026-08-01",
    readTimeEs: "10 min de lectura",
    readTimeEn: "10 min read",
    imageUrl: "/images/portadas/GUIA_REGISTRO_MARCA_SENAPI_BOLIVIA_2026.WEBP",
    imageCaption: "Portada original de la guía: freddydev.net",
    categoryEs: "Guías y Trámites",
    categoryEn: "Guides & Procedures",
    enableComments: true,
    featured: false,
    views: 1
  },
  {
    id: "179",
    contentType: "analysis",
    slug: "tutorial-iluminacion-basica-video",
    titleEs: "Iluminación básica para video — Esquema de 3 puntos explicado para principiantes",
    titleEn: "Basic video lighting — The 3-point setup explained for beginners",
    excerptEs: "Tutorial práctico de iluminación para video dirigido a principiantes. Qué es el esquema de 3 puntos (luz principal, luz de relleno y contraluz), temperatura de color en grados Kelvin, cómo usar luz natural, softboxes y difusores, y errores comunes que arruinan una entrevista.",
    excerptEn: "Practical video lighting tutorial for beginners. What the 3-point setup is (key light, fill light and backlight), color temperature in Kelvin, how to use natural light, softboxes and diffusers, and common mistakes that ruin an interview.",
    date: "2026-08-01",
    readTimeEs: "7 min de lectura",
    readTimeEn: "7 min read",
    imageUrl: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=1200&h=630&fit=crop",
    imageCaption: "Iluminación de video. Foto: Unsplash",
    categoryEs: "Tutoriales",
    categoryEn: "Tutorials",
    enableComments: true,
    featured: false,
    views: 1
  },
  {
    id: "180",
    contentType: "analysis",
    slug: "tutorial-grabar-video-profesional-celular",
    titleEs: "Cómo grabar video profesional con tu celular — Guía de cámara, encuadre y audio",
    titleEn: "How to shoot professional video with your phone — Camera, framing and audio guide",
    excerptEs: "Tutorial para grabar video profesional usando solo un celular. Configuración de cámara (resolución, fps, balance de blancos), regla de los tercios, estabilización, cómo conseguir buen audio (microfonos y consejos) y recomendaciones de edición para redes sociales.",
    excerptEn: "Tutorial to shoot professional video using only a smartphone. Camera settings (resolution, fps, white balance), rule of thirds, stabilization, how to get good audio (microphones and tips) and editing recommendations for social media.",
    date: "2026-08-01",
    readTimeEs: "8 min de lectura",
    readTimeEn: "8 min read",
    imageUrl: "https://images.unsplash.com/photo-1512756290469-ec264b7fbf87?w=1200&h=630&fit=crop",
    imageCaption: "Grabación con celular. Foto: Unsplash",
    categoryEs: "Tutoriales",
    categoryEn: "Tutorials",
    enableComments: true,
    featured: false,
    views: 1
  },
  {
    id: "181",
    contentType: "analysis",
    slug: "guia-licencia-funcionamiento-municipal-bolivia-2026",
    titleEs: "Licencia de Funcionamiento Bolivia 2026: requisitos",
    titleEn: "Operating License Bolivia 2026: verified requirements",
    excerptEs: "La ficha oficial de gob.bo publica el trámite de El Alto: requisitos, oficina y horario. En La Paz, iGob 24/7, costo y plazo quedan como no verificados.",
    excerptEn: "The official gob.bo record publishes the El Alto procedure: requirements, office and hours. For La Paz, iGob 24/7, fee and deadline remain unverified.",
    date: "2026-08-01",
    readTimeEs: "9 min de lectura",
    readTimeEn: "9 min read",
    imageUrl: "/images/portadas/GUIA_LICENCIA_FUNCIONAMIENTO_MUNICIPAL_BOLIVIA_2026.WEBP",
    imageCaption: "Portada original de la guía: freddydev.net",
    categoryEs: "Guías y Trámites",
    categoryEn: "Guides & Procedures",
    enableComments: true,
    featured: false,
    views: 1
  },
  {
    id: "182",
    contentType: "analysis",
    slug: "guia-carnet-vacunacion-covid-bolivia-2026",
    titleEs: "Carnet de Vacunación COVID Bolivia 2026: estado actual",
    titleEn: "COVID-19 Vaccination Card Bolivia 2026: current status",
    excerptEs: "No se encontró una ficha oficial vigente del carnet COVID en gob.bo. Lo que la guía anterior afirmaba (portal SUS, app y costo) queda como no verificado.",
    excerptEn: "No official record of the COVID vaccination card was found on gob.bo. What the earlier guide stated (SUS portal, app and fee) is left unverified.",
    date: "2026-08-01",
    readTimeEs: "7 min de lectura",
    readTimeEn: "7 min read",
    imageUrl: "/images/portadas/GUIA_CARNET_VACUNACION_COVID_BOLIVIA_2026.WEBP",
    imageCaption: "Portada original de la guía: freddydev.net",
    categoryEs: "Guías y Trámites",
    categoryEn: "Guides & Procedures",
    enableComments: true,
    featured: false,
    views: 1
  },
  {
    id: "183",
    contentType: "analysis",
    slug: "tutorial-correccion-color-davinci-resolve",
    titleEs: "Corrección de Color en DaVinci Resolve Gratis — Guía Paso a Paso 2026",
    titleEn: "Free Color Correction in DaVinci Resolve — Step-by-Step Guide 2026",
    excerptEs: "Aprende corrección de color en DaVinci Resolve (gratis) en 2026: scopes (waveform y vectorscope), balance de blancos, curvas, igualar tomas y aplicar LUTs. Flujo profesional paso a paso.",
    excerptEn: "Practical color correction tutorial in DaVinci Resolve (free version). How to create a project, switch to the Color page, read the scopes (waveform and vectorscope), balance whites and blacks with curves, match shots and apply styles with LUTs. Includes professional workflow.",
    date: "2026-08-01",
    readTimeEs: "10 min de lectura",
    readTimeEn: "10 min read",
    imageUrl: "https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?w=1200&h=630&fit=crop",
    imageCaption: "Corrección de color en DaVinci Resolve. Foto: Unsplash",
    categoryEs: "Tutoriales",
    categoryEn: "Tutorials",
    enableComments: true,
    featured: false,
    views: 1
  },
  {
    id: "184",
    contentType: "analysis",
    slug: "tutorial-grabar-entrevistas-campo-periodismo",
    titleEs: "Cómo grabar entrevistas de campo en periodismo — Guía para camarógrafos y reporteros",
    titleEn: "How to shoot field interviews in journalism — Guide for cameramen and reporters",
    excerptEs: "Tutorial profesional para grabar entrevistas de campo (street interviews y cobertura periodística). Cómo preparar el set improvisado, posicionar la cámara y el reportero, capturar buen audio en exteriores, manejar la luz natural cambiante y rodar con planos de corte (B-roll) para edición.",
    excerptEn: "Professional tutorial for shooting field interviews (street interviews and news coverage). How to prepare the improvised set, position the camera and reporter, capture good audio outdoors, handle changing natural light and shoot cutaways (B-roll) for editing.",
    date: "2026-08-01",
    readTimeEs: "9 min de lectura",
    readTimeEn: "9 min read",
    imageUrl: "https://images.unsplash.com/photo-1585829365295-ab7cd400c167?w=1200&h=630&fit=crop",
    imageCaption: "Entrevista de campo en periodismo. Foto: Unsplash",
    categoryEs: "Tutoriales",
    categoryEn: "Tutorials",
    enableComments: true,
    featured: false,
    views: 1
  },
  {
    id: "185",
    contentType: "analysis",
    slug: "guia-jubilacion-pension-vejez-bolivia-2026",
    titleEs: "Jubilación en Bolivia 2026 — Pensión de vejez, requisitos y trámite completo",
    titleEn: "Retirement in Bolivia 2026 — Old-age pension, requirements and complete process",
    excerptEs: "Guía completa para jubilarte en Bolivia en 2026. Quiénes pueden acceder a la pensión de vejez, requisitos de edad y cotizaciones según la Ley 065 de Pensiones, cómo funciona la Gestora Pública, los pasos para solicitar la pensión, la Renta Dignidad y qué pasa con los aportes si no alcanzas las cotizaciones.",
    excerptEn: "Complete guide to retire in Bolivia in 2026. Who can access the old-age pension, age and contribution requirements under Pension Law 065, how the Public Pension Manager (Gestora) works, the steps to apply for the pension, the Renta Dignidad and what happens with contributions if you do not reach the required payments.",
    date: "2026-08-01",
    readTimeEs: "10 min de lectura",
    readTimeEn: "10 min read",
    imageUrl: "/images/portadas/GUIA_JUBILACION_PENSION_VEJEZ_BOLIVIA_2026.WEBP",
    imageCaption: "Portada original de la guía: freddydev.net",
    categoryEs: "Guías y Trámites",
    categoryEn: "Guides & Procedures",
    enableComments: true,
    featured: false,
    views: 1
  },
  {
    id: "186",
    contentType: "analysis",
    slug: "guia-registro-propiedad-derechos-reales-bolivia-2026",
    titleEs: "Cómo registrar un inmueble en Derechos Reales Bolivia 2026 — Compra venta y trámites",
    titleEn: "How to register a property at Derechos Reales Bolivia 2026 — Sales and procedures",
    excerptEs: "Guía completa para inscribir un inmueble en el Registro Público de Derechos Reales de Bolivia en 2026. Requisitos para la compra venta (escritura pública, impuestos, plano/catastro), tipos de trámite (inscripción rápida, gabinete), plazos, costos y cómo hacer trámites en línea.",
    excerptEn: "Complete guide to register a property at the Public Real Estate Registry (Derechos Reales) of Bolivia in 2026. Requirements for purchase-sale (public deed, taxes, approved plan/cadastre), types of procedures (quick registration, cabinet), timelines, costs and how to do online procedures.",
    date: "2026-08-01",
    readTimeEs: "10 min de lectura",
    readTimeEn: "10 min read",
    imageUrl: "/images/portadas/GUIA_REGISTRO_PROPIEDAD_DERECHOS_REALES_BOLIVIA_2026.WEBP",
    imageCaption: "Portada original de la guía: freddydev.net",
    categoryEs: "Guías y Trámites",
    categoryEn: "Guides & Procedures",
    enableComments: true,
    featured: false,
    views: 1
  },
  {
    id: "187",
    contentType: "analysis",
    slug: "tutorial-streaming-en-vivo-obs-studio",
    titleEs: "Streaming en vivo con OBS Studio — Guía completa para transmitir gratis",
    titleEn: "Live streaming with OBS Studio — Complete guide to broadcast for free",
    excerptEs: "Tutorial completo para transmitir en vivo con OBS Studio (gratis). Cómo configurar escenas y fuentes, ajustar el audio, conectar a YouTube, Twitch o Facebook, configurar la salida y los ajustes para streaming de video 1080p/60fps sin cortes.",
    excerptEn: "Complete tutorial to live stream with OBS Studio (free). How to configure scenes and sources, adjust audio, connect to YouTube, Twitch or Facebook, set up output and streaming settings for smooth 1080p/60fps video without drops.",
    date: "2026-08-01",
    readTimeEs: "9 min de lectura",
    readTimeEn: "9 min read",
    imageUrl: "https://images.unsplash.com/photo-1598550476439-6847785fcea6?w=1200&h=630&fit=crop",
    imageCaption: "Streaming en vivo con OBS Studio. Foto: Unsplash",
    categoryEs: "Tutoriales",
    categoryEn: "Tutorials",
    enableComments: true,
    featured: false,
    views: 1
  },
  {
    id: "188",
    contentType: "analysis",
    slug: "tutorial-video-vertical-redes-sociales-reels-tiktok",
    titleEs: "Video vertical para redes sociales — Guía de Reels, TikTok y Shorts",
    titleEn: "Vertical video for social media — Guide for Reels, TikTok and Shorts",
    excerptEs: "Tutorial para producir videos verticales (9:16) para Reels, TikTok y YouTube Shorts. Tamaños y duración óptimos por plataforma, cómo encuadrar para vertical, subtítulos dinámicos, ritmo de edición y exportación con el formato y bitrate correctos.",
    excerptEn: "Tutorial to produce vertical videos (9:16) for Reels, TikTok and YouTube Shorts. Optimal sizes and duration per platform, how to frame for vertical, dynamic subtitles, editing rhythm and export with the correct format and bitrate.",
    date: "2026-08-01",
    readTimeEs: "8 min de lectura",
    readTimeEn: "8 min read",
    imageUrl: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=1200&h=630&fit=crop",
    imageCaption: "Video vertical para redes sociales. Foto: Unsplash",
    categoryEs: "Tutoriales",
    categoryEn: "Tutorials",
    enableComments: true,
    featured: false,
    views: 1
  },
  {
    id: "109",
    contentType: "analysis",
    slug: "consola-gestion-activos-video-arquitectura-offline-first",
    titleEs: "Consola de Gestión de Activos de Video: arquitectura offline-first para la producción audiovisual moderna",
    titleEn: "Video Asset Management Console: offline-first architecture for modern media production",
    excerptEs: "Análisis técnico profundo de una consola de gestión de activos de video construida con Next.js, Dexie.js y Zustand. Exploramos su arquitectura offline-first, motor de auto-etiquetado, detector de escenas por histograma, flujo de trabajo de 6 estados, sistema de auditoría con event sourcing y exportación a DOCX con gráficos embebidos.",
    excerptEn: "In-depth technical analysis of a video asset management console built with Next.js, Dexie.js and Zustand. We explore its offline-first architecture, auto-tagging engine, histogram-based scene detector, 6-state workflow, event sourcing audit system and DOCX export with embedded charts.",
    date: "2026-07-26",
    readTimeEs: "18 min de lectura",
    readTimeEn: "18 min read",
    imageUrl: "https://images.unsplash.com/photo-1516116216624-53e697fedbea?w=1200&h=630&fit=crop",
    imageCaption: "Interfaz de la Consola de Gestión de Activos de Video mostrando el DataGrid virtualizado con miniaturas, filtros y etiquetas.",
    categoryEs: "Análisis Técnico",
    categoryEn: "Technical Analysis",
    enableComments: true,
    featured: false,
    views: 1,
    breaking: false,
    location: "La Paz, Bolivia"
  },
  {
    id: "160",
    contentType: "analysis",
    slug: "smartsub-subtitulos-traduccion-doblaje-ia-open-source",
    titleEs: "SmartSub: la cadena completa de subtítulos, traducción y doblaje con IA en una sola app open source",
    titleEn: "SmartSub: the complete subtitle, translation and AI dubbing pipeline in one open source app",
    excerptEs: "SmartSub es una aplicación de escritorio gratuita y multiplataforma que integra descarga de video, transcripción con modelos locales, traducción en 20 servicios, corrección, doblaje con clonación de voz y quemado de subtítulos. Guía técnica completa de instalación, configuración y casos de uso para creadores y medios.",
    excerptEn: "SmartSub is a free, cross-platform desktop app that integrates video download, local-model transcription, 20 translation services, proofreading, dubbing with voice cloning and subtitle burn-in. Complete technical guide: installation, configuration and use cases for creators and media.",
    date: "2026-07-31",
    readTimeEs: "15 min de lectura",
    readTimeEn: "14 min read",
    imageUrl: "/images/blog/smartsub/home-en.png",
    images: [
      "/images/blog/smartsub/home-en.png",
      "/images/blog/smartsub/merge-en.png",
      "/images/blog/smartsub/profread-en.png"
    ],
    imageCaption: "SmartSub — interfaz principal con la pipeline completa de subtítulos y doblaje con IA.",
    categoryEs: "Tecnología",
    categoryEn: "Technology",
    enableComments: true,
    featured: false,
    views: 1
  },
  {
    id: "203",
    contentType: "analysis",
    slug: "tutorial-free-fire-tips-estadisticas-2026",
    titleEs: "Free Fire: la guía definitiva para subir de rango y sus números récord en 2026",
    titleEn: "Free Fire: the ultimate ranked climbing guide and its record numbers in 2026",
    excerptEs: "Free Fire sigue siendo uno de los battle royale móviles más jugados del planeta, con más de 1.300 millones de descargas y picos de 142 millones de jugadores activos. En esta guía completa aprendes a optimizar ajustes, dominar el apuntado, elegir personaje y subir de rango con estrategia real.",
    excerptEn: "Free Fire remains one of the most-played mobile battle royales on the planet, with over 1.3 billion downloads and peaks of 142 million active players. In this complete guide you learn to optimize settings, master aiming, pick your character and climb ranks with real strategy.",
    date: "2026-08-03",
    readTimeEs: "9 min de lectura",
    readTimeEn: "8 min read",
    imageUrl: "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=1200&q=80",
    imageCaption: "Free Fire: battle royale móvil con más de 1.300 millones de descargas. Foto referencial: Unsplash",
    categoryEs: "Tutoriales",
    categoryEn: "Tutorials",
    enableComments: true,
    featured: false,
    views: 1
  },
  {
    id: "204",
    contentType: "analysis",
    slug: "tutorial-fortnite-build-edit-mejora-estadisticas",
    titleEs: "Fortnite: cómo dominar builds y edits con una velocidad récord de jugadores",
    titleEn: "Fortnite: how to master builds and edits at record player speed",
    excerptEs: "Fortnite maneja picos de más de 15 millones de jugadores simultáneos y una base de unos 250 millones de usuarios activos mensuales. Aprende a configurar tus binds, dominar el editing, construir a velocidad y defenderte en el meta actual de Fortnite.",
    excerptEn: "Fortnite handles peaks of over 15 million concurrent players and around 250 million monthly active users. Learn to set your binds, master editing, build under pressure and defend in Fortnite's current meta.",
    date: "2026-08-03",
    readTimeEs: "8 min de lectura",
    readTimeEn: "7 min read",
    imageUrl: "https://images.unsplash.com/photo-1493711662062-fa541adb3fc3?w=1200&q=80",
    imageCaption: "Fortnite: construcción, disparos y batallas épicas en vivo. Foto referencial: Unsplash",
    categoryEs: "Tutoriales",
    categoryEn: "Tutorials",
    enableComments: true,
    featured: false,
    views: 1
  },
  {
    id: "205",
    contentType: "analysis",
    slug: "tutorial-minecraft-cofre-rush-start-sobrevivir",
    titleEs: "Minecraft: guía de inicio rápido para sobrevivir y minar como un profesional",
    titleEn: "Minecraft: quick-start guide to survive and mine like a pro",
    excerptEs: "Minecraft superó los 350 millones de copias vendidas, es el juego más comprado de la historia y mantiene más de 200 millones de jugadores activos mensuales. Esta guía te lleva del primer día a construir una base segura, conseguir hierro y diamantes y vivir sin miedo a los creepers.",
    excerptEn: "Minecraft has sold over 350 million copies, more than any game in history, and keeps over 200 million monthly active players. This guide takes you from day one to a safe base, iron and diamonds, and living without fear of creepers.",
    date: "2026-08-03",
    readTimeEs: "7 min de lectura",
    readTimeEn: "6 min read",
    imageUrl: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=1200&q=80",
    imageCaption: "Minecraft: el sandbox más vendido de la historia con 350 millones de copias. Foto referencial: Unsplash",
    categoryEs: "Tutoriales",
    categoryEn: "Tutorials",
    enableComments: true,
    featured: false,
    views: 1
  },
  {
    id: "206",
    contentType: "analysis",
    slug: "tutorial-gta-v-online-hacerse-dinero-rapido",
    titleEs: "GTA 5 Online: estrategia avanzada para generar dinero rápido y no aburrirte",
    titleEn: "GTA Online: advanced money-making strategy that stays fun",
    excerptEs: "GTA V, lanzado en 2013, superó los 85 millones de copias vendidas y está entre los productos de entretenimiento más rentables de la historia, con más de 8.500 millones de dólares en ingresos. Aprende a generar dinero de forma legítima en GTA Online, evitar los mods de riesgo y mantener el interés.",
    excerptEn: "GTA V, released in 2013, has sold over 85 million copies and ranks among the most profitable entertainment products ever, with over $8.5 billion in revenue. Learn how to earn money legitimately in GTA Online, avoid griefers and keep it fun.",
    date: "2026-08-03",
    readTimeEs: "8 min de lectura",
    readTimeEn: "7 min read",
    imageUrl: "https://images.unsplash.com/photo-1538481192675-c12c4e865fc0?w=1200&q=80",
    imageCaption: "GTA V: un clásico de 2013 con más de 8.500 millones de dólares en ingresos. Foto referencial: Unsplash",
    categoryEs: "Tutoriales",
    categoryEn: "Tutorials",
    enableComments: true,
    featured: false,
    views: 1
  },
  {
    id: "207",
    contentType: "analysis",
    slug: "tutorial-league-of-legends-mejorar-rango-rol",
    titleEs: "League of Legends: la ruta para subir de rango eligiendo bien tu rol y objetivo",
    titleEn: "League of Legends: the route to climb ranks by mastering your role and objective",
    excerptEs: "League of Legends mantiene entre 120 y 135 millones de jugadores activos mensuales y unos 30 a 40 millones diarios, con el Mundial 2025 superando los 6,7 millones de espectadores. Esta guía te ayuda a subir de rango con un rol claro, buen posicionamiento y contraste de objetivos.",
    excerptEn: "League of Legends keeps 120-135 million monthly active users and 30-40 million daily players, with Worlds 2025 peaking over 6.7 million viewers. This guide helps you climb ranks with a clear role, good positioning and smart objectives.",
    date: "2026-08-03",
    readTimeEs: "9 min de lectura",
    readTimeEn: "8 min read",
    imageUrl: "https://images.unsplash.com/photo-1591989677843-8d39fd47d004?w=1200&q=80",
    imageCaption: "League of Legends: el MOBA más jugado con más de 30 millones de jugadores diarios. Foto referencial: Unsplash",
    categoryEs: "Tutoriales",
    categoryEn: "Tutorials",
    enableComments: true,
    featured: false,
    views: 1
  },
  {
    id: "208",
    contentType: "analysis",
    slug: "tutorial-cod-mobile-ajustes-hud-pergaminos",
    titleEs: "COD Mobile: configura tu HUD y domina el apuntado táctil como un pro",
    titleEn: "COD Mobile: set your HUD and master touch aiming like a pro",
    excerptEs: "Call of Duty: Mobile acumula más de 489 millones de descargas y 1.800 millones de dólares en ingresos desde 2019. Aprende a personalizar el HUD, dominar el claw grip, configurar la sensibilidad y jugar Ranked con una ventaja real sobre tus rivales.",
    excerptEn: "Call of Duty: Mobile has accumulated over 489 million downloads and $1.8 billion in revenue since 2019. Learn to customize the HUD, master the claw grip, configure sensitivity and play Ranked with a real edge over rivals.",
    date: "2026-08-03",
    readTimeEs: "8 min de lectura",
    readTimeEn: "7 min read",
    imageUrl: "https://images.unsplash.com/photo-1511512578047-dfb046420?w=1200&q=80",
    imageCaption: "COD Mobile: shooter táctil con más de 489 millones de descargas. Foto referencial: Unsplash",
    categoryEs: "Tutoriales",
    categoryEn: "Tutorials",
    enableComments: true,
    featured: false,
    views: 1
  },
  {
    id: "209",
    contentType: "analysis",
    slug: "tutorial-roblox-crear-juego-ganar-dinero",
    titleEs: "Roblox: crea tu primer juego y empieza a ganar dinero como desarrollador",
    titleEn: "Roblox: build your first game and start earning as a developer",
    excerptEs: "Roblox supera los 130 millones de jugadores activos diarios y casi 380 millones mensuales, y pagó más de 1.500 millones de dólares a sus creadores. Esta guía te lleva desde instalar Roblox Studio hasta publicar tu experiencia y monetizar con Robux.",
    excerptEn: "Roblox exceeds ~130 million daily active users and about 380 million monthly, and paid creators over $1.5 billion. This guide takes you from installing Roblox Studio to publishing your experience and monetizing with Robux.",
    date: "2026-08-03",
    readTimeEs: "9 min de lectura",
    readTimeEn: "8 min read",
    imageUrl: "https://images.unsplash.com/photo-1585909695284-32d2985acde0?w=1200&q=80",
    imageCaption: "Roblox: plataforma de creación con 380 millones de usuarios activos mensuales. Foto referencial: Unsplash",
    categoryEs: "Tutoriales",
    categoryEn: "Tutorials",
    enableComments: true,
    featured: false,
    views: 1
  },
  {
    id: "210",
    contentType: "analysis",
    slug: "tutorial-valorant-apuntado-sensibilidad-contra-rotacion",
    titleEs: "Valorant: mejora tu apuntado con la sensibilidad, el crosshair y el control del recoil",
    titleEn: "Valorant: improve your aim with sensitivity, crosshair and recoil control",
    excerptEs: "Valorant, el FPS táctico de Riot, maneja entre 14 y 25 millones de jugadores activos mensuales según la temporada y unos 3,9 millones diarios, con un pico concurrente récord de 6,76 millones. Aprende a configurar sensibilidad, crosshair y control de recoil para ganar duelos.",
    excerptEn: "Valorant, Riot's tactical FPS, handles 14-25 million monthly active players depending on the season and about 3.9 million daily, with a record 6.76 million concurrent peak. Learn to set sensitivity, crosshair and recoil control to win duels.",
    date: "2026-08-03",
    readTimeEs: "8 min de lectura",
    readTimeEn: "7 min read",
    imageUrl: "https://images.unsplash.com/photo-1547394765-185e679e2d4a?w=1200&q=80",
    imageCaption: "Valorant: el FPS táctico de Riot con picos de 25 millones de jugadores. Foto referencial: Unsplash",
    categoryEs: "Tutoriales",
    categoryEn: "Tutorials",
    enableComments: true,
    featured: false,
    views: 1
  },
  {
    id: "211",
    contentType: "analysis",
    slug: "tutorial-clash-royale-mazo-elixir-subir-trofeos",
    titleEs: "Clash Royale: arma un mazo balanceado y sube trofeos con estrategia de elixir",
    titleEn: "Clash Royale: build a balanced deck and push trophies with elixir strategy",
    excerptEs: "Clash Royale acumula más de 700 millones de descargas, unos 25 millones de jugadores diarios y vivió en 2025 uno de sus mejores años con ingresos que rondaron los 500 millones de dólares. Aprende a balancear tu mazo, gestionar el elixir y escalar tronas.",
    excerptEn: "Clash Royale has accumulated over 700 million downloads and about 25 million daily players, with a strong 2025 pull near $500 million in revenue. Learn to balance your deck, manage elixir and climb trophies.",
    date: "2026-08-03",
    readTimeEs: "8 min de lectura",
    readTimeEn: "7 min read",
    imageUrl: "https://images.unsplash.com/photo-1591989682951-10a9c6c2c6f5?w=1200&q=80",
    imageCaption: "Clash Royale: el juego de cartas en tiempo real con millones de jugadores diarios. Foto referencial: Unsplash",
    categoryEs: "Tutoriales",
    categoryEn: "Tutorials",
    enableComments: true,
    featured: false,
    views: 1
  },
  {
    id: "212",
    contentType: "analysis",
    slug: "tutorial-ea-fc-ultimate-team-monedas-fut",
    titleEs: "EA FC 26: la guía para triunfar en Ultimate Team sin gastar de más",
    titleEn: "EA FC 26: the guide to succeed in Ultimate Team without overspending",
    excerptEs: "EA FC 26 vendió 12 millones de copias en su primer mes y es el fenómeno anual de EA, cuyo Ultimate Team genera buena parte de los 4.400 millones anuales en contenido extra. Aprende a armar una plantilla competitiva, tradear en el mercado y sacar partido a los SBC sin arruinarte.",
    excerptEn: "EA FC 26 sold 12 million copies in its first month and anchors EA's annual live service, whose Ultimate Team drives a big share of $4.4B in extra content. Learn to build a competitive squad, trade the market and use SBCs without overspending.",
    date: "2026-08-03",
    readTimeEs: "8 min de lectura",
    readTimeEn: "7 min read",
    imageUrl: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=1200&q=80",
    imageCaption: "EA Sports FC: el simulador de fútbol con ventas millonarias y Ultimate Team. Foto referencial: Unsplash",
    categoryEs: "Tutoriales",
    categoryEn: "Tutorials",
    enableComments: true,
    featured: false,
    views: 1
  },
  {
    id: "213",
    contentType: "analysis",
    slug: "tutorial-cortes-invisibles-j-l-cut",
    titleEs: "Cortes invisibles en video: cómo dominar el J-cut y el L-cut en tus ediciones",
    titleEn: "Invisible cuts in video: how to master the J-cut and L-cut in your edits",
    excerptEs: "El J-cut y el L-cut son los cortes invisibles que usan los editores profesionales para que una entrevista fluya sin saltos bruscos. Aprende qué son, cuándo usarlos y cómo aplicarlos paso a paso en DaVinci Resolve y Premiere Pro, con ejemplos de noticieros y documentales.",
    excerptEn: "The J-cut and L-cut are the invisible edits professionals use to make an interview flow without jarring jumps. Learn what they are, when to use them and how to apply them step by step in DaVinci Resolve and Premiere Pro, with newsroom and documentary examples.",
    date: "2026-08-04",
    readTimeEs: "8 min de lectura",
    readTimeEn: "7 min read",
    imageUrl: "https://images.unsplash.com/photo-1485846234645-a62644f84728?w=1200&h=630&fit=crop",
    imageCaption: "Línea de tiempo de edición: los cortes en J y en L desincronizan audio e imagen. Foto referencial: Unsplash",
    categoryEs: "Tutoriales",
    categoryEn: "Tutorials",
    enableComments: true,
    featured: false,
    views: 1
  },
  {
    id: "214",
    contentType: "analysis",
    slug: "tutorial-match-cut-ritmo-montaje",
    titleEs: "Match cut y ritmo de montaje: cómo construir secuencias que atrapan",
    titleEn: "Match cut and editing rhythm: how to build sequences that captivate",
    excerptEs: "El match cut (corte por similitud) y el control del ritmo son la esencia del lenguaje audiovisual. Aprende la duración ideal de cada toma por género, cómo usar cortes por movimiento y forma, y cómo leer el pulso de una escena con ejemplos de cine, TV y YouTube.",
    excerptEn: "The match cut (cut on similarity) and rhythm control are the essence of audiovisual language. Learn the ideal shot duration per genre, how to use motion and shape cuts, and how to read a scene's pulse with film, TV and YouTube examples.",
    date: "2026-08-04",
    readTimeEs: "8 min de lectura",
    readTimeEn: "7 min read",
    imageUrl: "https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?w=1200&h=630&fit=crop",
    imageCaption: "Match cut: unir dos planos por similitud visual para construir ritmo. Foto referencial: Unsplash",
    categoryEs: "Tutoriales",
    categoryEn: "Tutorials",
    enableComments: true,
    featured: false,
    views: 1
  },
  {
    id: "215",
    contentType: "analysis",
    slug: "tutorial-b-roll-cutaways-cobertura",
    titleEs: "B-roll y cutaways: la cobertura invisible que salva cualquier entrevista",
    titleEn: "B-roll and cutaways: the invisible coverage that saves any interview",
    excerptEs: "El B-roll (material de apoyo) y los cutaways (planos de reacción) son la diferencia entre un video aburrido y uno dinámico. Aprende qué grabar, cuánto necesitas, cómo cubrir cortes y saltos en edición, y la proporción ideal de B-roll para entrevistas, noticias y YouTube.",
    excerptEn: "B-roll (support footage) and cutaways (reaction shots) are the difference between a boring video and a dynamic one. Learn what to shoot, how much you need, how to cover cuts and jump cuts in editing, and the ideal B-roll ratio for interviews, news and YouTube.",
    date: "2026-08-04",
    readTimeEs: "7 min de lectura",
    readTimeEn: "6 min read",
    imageUrl: "https://images.unsplash.com/photo-1536240478700-b869070f9279?w=1200&h=630&fit=crop",
    imageCaption: "B-roll y cutaways: material de apoyo para entrevistas dinámicas. Foto referencial: Unsplash",
    categoryEs: "Tutoriales",
    categoryEn: "Tutorials",
    enableComments: true,
    featured: false,
    views: 1
  },
  {
    id: "216",
    contentType: "analysis",
    slug: "tutorial-cobertura-multicam-sincronizacion",
    titleEs: "Edición multicámara: cómo sincronizar y cortar con varias cámaras como un profesional",
    titleEn: "Multicam editing: how to sync and cut multiple cameras like a pro",
    excerptEs: "La edición multicámara (multicam) es imprescindible en conciertos, conferencias, bodas y entrevistas con varias cámaras. Aprende a sincronizar clips por audio o marca de tiempo, a crear una secuencia multicámara y a cambiar de ángulo en vivo con atajos, en DaVinci Resolve y Premiere Pro.",
    excerptEn: "Multicam editing is essential for concerts, conferences, weddings and multi-camera interviews. Learn to sync clips by audio or timecode, build a multicam sequence and switch angles live with shortcuts in DaVinci Resolve and Premiere Pro.",
    date: "2026-08-04",
    readTimeEs: "8 min de lectura",
    readTimeEn: "7 min read",
    imageUrl: "https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?w=1200&h=630&fit=crop",
    imageCaption: "Edición multicámara: varias fuentes sincronizadas en una sola línea de tiempo. Foto referencial: Unsplash",
    categoryEs: "Tutoriales",
    categoryEn: "Tutorials",
    enableComments: true,
    featured: false,
    views: 1
  },
  {
    id: "217",
    contentType: "analysis",
    slug: "tutorial-mezcla-audio-video-niveles",
    titleEs: "Mezcla de audio para video: niveles, ecualización y compresión para diálogo y música",
    titleEn: "Audio mixing for video: levels, EQ and compression for dialogue and music",
    excerptEs: "El audio es el 50% de tu video: una mala mezcla arruina la mejor imagen. Aprende a fijar niveles correctos (diálogo, música, efectos), normalizar, ecualizar voces, usar compresores y ducking automático, con valores exactos en dB para TV, YouTube y cine.",
    excerptEn: "Audio is 50% of your video: a bad mix ruins the best image. Learn to set correct levels (dialogue, music, effects), normalize, EQ voices, use compressors and automatic ducking, with exact dB values for TV, YouTube and film.",
    date: "2026-08-04",
    readTimeEs: "8 min de lectura",
    readTimeEn: "7 min read",
    imageUrl: "https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?w=1200&h=630&fit=crop",
    imageCaption: "Mezcla de audio: niveles, EQ y compresión para un video profesional. Foto referencial: Unsplash",
    categoryEs: "Tutoriales",
    categoryEn: "Tutorials",
    enableComments: true,
    featured: false,
    views: 1
  },
  {
    id: "218",
    contentType: "analysis",
    slug: "tutorial-normalizacion-lufs-loudness",
    titleEs: "Normalización de volumen LUFS: exporta con el nivel correcto para cada plataforma",
    titleEn: "LUFS loudness normalization: export at the right level for every platform",
    excerptEs: "¿Por qué tu video suena más bajo que los demás en YouTube? La respuesta son los LUFS. Aprende qué es la sonoridad, los objetivos por plataforma (YouTube -14, Spotify -14, TV -23, Netflix -12), cómo normalizar con DaVinci Fairlight o Premiere, y evita que te distorsionen el máster.",
    excerptEn: "Why does your video sound quieter than others on YouTube? The answer is LUFS. Learn what loudness is, platform targets (YouTube -14, Spotify -14, TV -23, Netflix -12), how to normalize with DaVinci Fairlight or Premiere, and avoid master distortion.",
    date: "2026-08-04",
    readTimeEs: "7 min de lectura",
    readTimeEn: "6 min read",
    imageUrl: "https://images.unsplash.com/photo-1478737270239-2f02b77fc618?w=1200&h=630&fit=crop",
    imageCaption: "Normalización LUFS: exporta con la sonoridad correcta para cada plataforma. Foto referencial: Unsplash",
    categoryEs: "Tutoriales",
    categoryEn: "Tutorials",
    enableComments: true,
    featured: false,
    views: 1
  },
  {
    id: "219",
    contentType: "analysis",
    slug: "tutorial-speed-ramps-time-remapping",
    titleEs: "Speed ramps y time remapping: cómo dominar la cámara lenta y rápida en edición",
    titleEn: "Speed ramps and time remapping: how to master slow and fast motion in editing",
    excerptEs: "Los speed ramps (aceleraciones y desaceleraciones suaves) dan ese look cinematográfico a deportes, reels y trailers. Aprende la diferencia entre speed ramp y time remapping, los valores óptimos por tipo de toma, el flujo de fotogramas (optical flow) y el uso de keyframes en DaVinci Resolve y Premiere Pro.",
    excerptEn: "Speed ramps (smooth accelerations and decelerations) give that cinematic look to sports, reels and trailers. Learn the difference between speed ramp and time remapping, optimal values per shot type, optical flow, and keyframing in DaVinci Resolve and Premiere Pro.",
    date: "2026-08-04",
    readTimeEs: "8 min de lectura",
    readTimeEn: "7 min read",
    imageUrl: "https://images.unsplash.com/photo-1533106418989-88406c7cc8ca?w=1200&h=630&fit=crop",
    imageCaption: "Speed ramp: cámara lenta y aceleración con curvas de velocidad. Foto referencial: Unsplash",
    categoryEs: "Tutoriales",
    categoryEn: "Tutorials",
    enableComments: true,
    featured: false,
    views: 1
  },
  {
    id: "220",
    contentType: "analysis",
    slug: "tutorial-lower-thirds-titulos-animados",
    titleEs: "Lower thirds y títulos animados: rotulación profesional para tus videos",
    titleEn: "Lower thirds and animated titles: professional captioning for your videos",
    excerptEs: "Los lower thirds (rótulos inferiores) identifican personas y lugares con elegancia. Aprende los principios de legibilidad, tamaño, tiempo en pantalla, animación de entrada/salida y cómo crearlos con el Fusion de DaVinci Resolve o los Essential Graphics de Premiere Pro.",
    excerptEn: "Lower thirds identify people and places with elegance. Learn legibility principles, size, on-screen time, entrance/exit animation and how to build them with DaVinci Resolve Fusion or Premiere Pro Essential Graphics.",
    date: "2026-08-04",
    readTimeEs: "7 min de lectura",
    readTimeEn: "6 min read",
    imageUrl: "https://images.unsplash.com/photo-1626785774573-4b799315345d?w=1200&h=630&fit=crop",
    imageCaption: "Lower thirds y títulos animados para rotulación profesional. Foto referencial: Unsplash",
    categoryEs: "Tutoriales",
    categoryEn: "Tutorials",
    enableComments: true,
    featured: false,
    views: 1
  },
  {
    id: "221",
    contentType: "analysis",
    slug: "tutorial-exportar-youtube-plataformas",
    titleEs: "Exportar para YouTube, Instagram y TikTok: la configuración exacta por plataforma",
    titleEn: "Export for YouTube, Instagram and TikTok: the exact settings per platform",
    excerptEs: "Cada plataforma tiene su configuración ideal de exportación: códec, resolución, bitrate, fotogramas y color. Aprende la guía exacta para YouTube (4K HDR), Instagram Reels (9:16), TikTok y WhatsApp, con valores en Mbps y perfiles de color, para DaVinci Resolve y Premiere Pro.",
    excerptEn: "Each platform has its ideal export setup: codec, resolution, bitrate, frame rate and color. Learn the exact guide for YouTube (4K HDR), Instagram Reels (9:16), TikTok and WhatsApp, with Mbps values and color profiles, for DaVinci Resolve and Premiere Pro.",
    date: "2026-08-04",
    readTimeEs: "9 min de lectura",
    readTimeEn: "8 min read",
    imageUrl: "https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?w=1200&h=630&fit=crop",
    imageCaption: "Exportación por plataforma: la configuración exacta para cada red social. Foto referencial: Unsplash",
    categoryEs: "Tutoriales",
    categoryEn: "Tutorials",
    enableComments: true,
    featured: false,
    views: 1
  },
  {
    id: "222",
    contentType: "analysis",
    slug: "tutorial-codecs-bitrates-h264-hevc",
    titleEs: "Códecs y bitrates de video explicados: H.264 vs H.265 vs AV1 y cómo elegir",
    titleEn: "Video codecs and bitrates explained: H.264 vs H.265 vs AV1 and how to choose",
    excerptEs: "¿Qué códec debo usar al exportar? H.264, H.265/HEVC y AV1 comprimen distinto. Aprende qué es un códec, por qué el bitrate importa, las ventajas y desventajas de cada uno, cuándo usar cuál, y los valores de bitrate recomendados por resolución en DaVinci Resolve y Premiere.",
    excerptEn: "Which codec should I use when exporting? H.264, H.265/HEVC and AV1 compress differently. Learn what a codec is, why bitrate matters, pros and cons of each, when to use which, and recommended bitrates per resolution in DaVinci Resolve and Premiere.",
    date: "2026-08-04",
    readTimeEs: "8 min de lectura",
    readTimeEn: "7 min read",
    imageUrl: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=1200&h=630&fit=crop",
    imageCaption: "Códecs de video: H.264, H.265 y AV1 explicados con bitrates por resolución. Foto referencial: Unsplash",
    categoryEs: "Tutoriales",
    categoryEn: "Tutorials",
    enableComments: true,
    featured: false,
    views: 1
  },
  {
    id: "1042",
    contentType: "analysis",
    slug: "guia-multas-transito-consulta-placa-bolivia-2026",
    titleEs: "Multas de tránsito en Bolivia: cómo consultar deudas e infracciones por placa (2026)",
    titleEn: "Traffic fines in Bolivia: how to check debts and infractions by plate (2026)",
    excerptEs: "Aprende a consultar en línea si tu vehículo tiene multas o infracciones de tránsito usando solo la placa. Plataformas oficiales de la Policía Boliviana (DNFR), RUAT, Vías Bolivia y Estado Digital, costos de pago, consecuencias de no pagar y descuentos vigentes en 2026.",
    excerptEn: "Learn how to check online whether your vehicle has traffic fines or infractions using only the license plate. Official platforms of the Bolivian Police (DNFR), RUAT, Vías Bolivia and Estado Digital, payment costs, consequences of not paying and discounts in effect in 2026.",
    date: "2026-08-20",
    readTimeEs: "9 min de lectura",
    readTimeEn: "9 min read",
    imageUrl: "/images/portadas/GUIA_MULTAS_TRANSITO_CONSULTA_PLACA_BOLIVIA_2026.WEBP",
    imageCaption: "Portada original de la guía: freddydev.net",
    categoryEs: "Guías y Trámites",
    categoryEn: "Guides & Procedures",
    enableComments: true,
    featured: false,
    views: 1
  },
  {
    id: "1380",
    contentType: "blog",
    slug: "artcraft-estudio-ia-guia-completa",
    publishedAt: "2026-11-04T06:00:00-04:00",
    titleEs: "ArtCraft: la suite de IA que cabe en tu escritorio y no te cobra por abrirla",
    titleEn: "ArtCraft: the AI suite that lives on your desktop and doesn't charge you to open it",
    excerptEs: "ArtCraft Studio y las 16 Crafting Apps son dos productos distintos que se complementan: una cabina de generación con canvas 2D y escenas 3D, y una colección de clones open source de Photoshop, Premiere, After Effects e Illustrator escritos en Rust. Esta guía explica qué hace cada uno, cuánto cuesta y por dónde empezar.",
    excerptEn: "ArtCraft Studio and the 16 Crafting Apps are two different products that complement each other: a generation booth with a 2D canvas and 3D scenes, and a collection of open-source clones of Photoshop, Premiere, After Effects and Illustrator written in Rust. This guide explains what each one does, what it costs and where to start.",
    date: "2026-11-04",
    readTimeEs: "11 min de lectura",
    readTimeEn: "11 min read",
    imageUrl: "/images/blog/tutoriales-ia-2026/artcraft-estudio-ia-guia-completa.jpg",
    imageCaption: "Interfaz del editor 3D de ArtCraft Studio. Imagen: ArtCraft",
    categoryEs: "Tecnología y Creación",
    categoryEn: "Technology & Creation",
    enableComments: true,
    featured: false,
    breaking: false,
    views: 1,
    location: "La Paz, Bolivia"
  },
  {
    id: "1381",
    contentType: "blog",
    slug: "instalar-artcraft-launcher-apps-clon-adobe-windows",
    publishedAt: "2026-11-04T07:00:00-04:00",
    titleEs: "Cómo instalar ArtCraft Launcher y las 16 apps en Windows sin romper nada",
    titleEn: "How to install ArtCraft Launcher and all 16 apps on Windows without breaking anything",
    excerptEs: "El Launcher es la puerta de entrada a PhotoCraft, FilmCraft, EffectCraft y las demás Crafting Apps. Esta guía cubre requisitos, descarga, instalación, primer arranque, actualizaciones y los problemas típicos de Windows: SmartScreen, permisos, GPU y espacio en disco.",
    excerptEn: "The Launcher is the gateway to PhotoCraft, FilmCraft, EffectCraft and the other Crafting Apps. This guide covers requirements, download, installation, first launch, updates and the usual Windows problems: SmartScreen, permissions, GPU and disk space.",
    date: "2026-11-04",
    readTimeEs: "9 min de lectura",
    readTimeEn: "9 min read",
    imageUrl: "/images/blog/tutoriales-ia-2026/instalar-artcraft-launcher-apps-clon-adobe-windows.jpg",
    imageCaption: "Fotograma de la campaña oficial de ArtCraft. Imagen: ArtCraft",
    categoryEs: "Tecnología y Creación",
    categoryEn: "Technology & Creation",
    enableComments: true,
    featured: false,
    breaking: false,
    views: 1,
    location: "La Paz, Bolivia"
  },
  {
    id: "1382",
    contentType: "blog",
    slug: "photocraft-vs-photoshop-editar-imagenes-ia",
    publishedAt: "2026-11-04T08:00:00-04:00",
    titleEs: "PhotoCraft: editar un PSD como en Photoshop, sin suscripción y con IA al lado",
    titleEn: "PhotoCraft: edit a PSD like Photoshop, without a subscription and with AI next door",
    excerptEs: "PhotoCraft abre PSD y PSB, trabaja con capas, máscaras, 16 capas de ajuste y más de 70 filtros, y está escrito en Rust. Esta guía explica cómo retocar un retrato paso a paso, cómo hacer el ida y vuelta con el inpaint de ArtCraft Studio y en qué se diferencia todavía de Photoshop.",
    excerptEn: "PhotoCraft opens PSD and PSB, works with layers, masks, 16 adjustment layers and more than 70 filters, and is written in Rust. This guide explains how to retouch a portrait step by step, how to round-trip with ArtCraft Studio inpainting, and where it still differs from Photoshop.",
    date: "2026-11-04",
    readTimeEs: "10 min de lectura",
    readTimeEn: "10 min read",
    imageUrl: "/images/blog/tutoriales-ia-2026/photocraft-vs-photoshop-editar-imagenes-ia.jpg",
    imageCaption: "PhotoCraft con capas, curvas y estilos de capa. Imagen: ArtCraft",
    categoryEs: "Tecnología y Creación",
    categoryEn: "Technology & Creation",
    enableComments: true,
    featured: false,
    breaking: false,
    views: 1,
    location: "La Paz, Bolivia"
  },
  {
    id: "1383",
    contentType: "blog",
    slug: "filmcraft-editor-video-clon-premiere-gratis",
    publishedAt: "2026-11-04T09:00:00-04:00",
    titleEs: "FilmCraft: montar video como en Premiere, con códecs propios y sin cuota mensual",
    titleEn: "FilmCraft: cut video like Premiere, with its own codecs and no monthly fee",
    excerptEs: "FilmCraft es el editor de video de ArtCraft: monitores de fuente y programa, timeline, todos los modos de recorte, atajos J/K/L, 55 efectos, 30 transiciones y normalización EBU R128. Esta guía recorre un montaje completo y explica dónde todavía no llega.",
    excerptEn: "FilmCraft is ArtCraft's video editor: source and program monitors, a timeline, every trim mode, J/K/L shortcuts, 55 effects, 30 transitions and EBU R128 loudness normalisation. This guide walks through a complete edit and explains where it still falls short.",
    date: "2026-11-04",
    readTimeEs: "10 min de lectura",
    readTimeEn: "10 min read",
    imageUrl: "/images/blog/tutoriales-ia-2026/filmcraft-editor-video-clon-premiere-gratis.jpg",
    imageCaption: "FilmCraft con monitores de fuente y programa, timeline y controles de color. Imagen: ArtCraft",
    categoryEs: "Tecnología y Creación",
    categoryEn: "Technology & Creation",
    enableComments: true,
    featured: false,
    breaking: false,
    views: 1,
    location: "La Paz, Bolivia"
  },
  {
    id: "1384",
    contentType: "blog",
    slug: "effectcraft-motion-graphics-vfx-clon-after-effects",
    publishedAt: "2026-11-04T10:00:00-04:00",
    titleEs: "EffectCraft: motion graphics y VFX en Rust, con 259 efectos y cámaras 3D",
    titleEn: "EffectCraft: motion graphics and VFX in Rust, with 259 effects and 3D cameras",
    excerptEs: "EffectCraft es el compositor de ArtCraft: composiciones, capas, keyframes, expresiones, 259 efectos, cámaras y luces 3D, cola de render y exportación Lottie. Esta guía explica cómo construir un lower third animado y cómo pensar la animación sin depender de plugins.",
    excerptEn: "EffectCraft is ArtCraft's compositor: compositions, layers, keyframes, expressions, 259 effects, 3D cameras and lights, a render queue and Lottie export. This guide explains how to build an animated lower third and how to think about animation without relying on plugins.",
    date: "2026-11-04",
    readTimeEs: "9 min de lectura",
    readTimeEn: "9 min read",
    imageUrl: "/images/blog/tutoriales-ia-2026/effectcraft-motion-graphics-vfx-clon-after-effects.jpg",
    imageCaption: "Composición de títulos en EffectCraft con capas, texto y animación. Imagen: ArtCraft",
    categoryEs: "Tecnología y Creación",
    categoryEn: "Technology & Creation",
    enableComments: true,
    featured: false,
    breaking: false,
    views: 1,
    location: "La Paz, Bolivia"
  },
  {
    id: "1385",
    contentType: "blog",
    slug: "vectorcraft-designcraft-storyboards-graficos-ia",
    publishedAt: "2026-11-04T11:00:00-04:00",
    titleEs: "VectorCraft y DesignCraft: del boceto al PDF maquetado sin salir del ecosistema",
    titleEn: "VectorCraft and DesignCraft: from sketch to laid-out PDF without leaving the ecosystem",
    excerptEs: "VectorCraft cubre ilustración vectorial, trazado de imágenes, SVG/PDF y automatización por MCP; DesignCraft resuelve la maquetación editorial de varias páginas. Juntas permiten convertir un render de IA en un storyboard limpio y un dossier listo para imprimir, sin pasar por Illustrator ni InDesign.",
    excerptEn: "VectorCraft covers vector illustration, image tracing, SVG/PDF and MCP automation; DesignCraft handles multi-page editorial layout. Together they turn an AI render into a clean storyboard and a print-ready dossier without going through Illustrator or InDesign.",
    date: "2026-11-04",
    readTimeEs: "9 min de lectura",
    readTimeEn: "9 min read",
    imageUrl: "/images/blog/tutoriales-ia-2026/vectorcraft-designcraft-storyboards-graficos-ia.jpg",
    imageCaption: "VectorCraft con mesa de trabajo, texto y panel de apariencia. Imagen: ArtCraft",
    categoryEs: "Tecnología y Creación",
    categoryEn: "Technology & Creation",
    enableComments: true,
    featured: false,
    breaking: false,
    views: 1,
    location: "La Paz, Bolivia"
  },
  {
    id: "1386",
    contentType: "blog",
    slug: "artcraft-canvas-2d-editor-3d-componer-escenas",
    publishedAt: "2026-11-04T12:00:00-04:00",
    titleEs: "El canvas 2D y el editor 3D de ArtCraft: cómo dirigir la IA en vez de pedirle suerte",
    titleEn: "ArtCraft's 2D canvas and 3D editor: how to direct AI instead of asking for luck",
    excerptEs: "La diferencia entre una imagen aceptable y una imagen útil suele estar antes del prompt: en la composición. El canvas 2D permite dibujar y enmascarar; el editor 3D permite colocar cámara, sujeto y luces. Esta guía muestra un flujo de tres planos con Image to Location, Image to 3D Mesh y Mixed Assets.",
    excerptEn: "The difference between an acceptable image and a useful one usually comes before the prompt: in the composition. The 2D canvas lets you draw and mask; the 3D editor lets you place camera, subject and lights. This guide shows a three-shot workflow with Image to Location, Image to 3D Mesh and Mixed Assets.",
    date: "2026-11-04",
    readTimeEs: "10 min de lectura",
    readTimeEn: "10 min read",
    imageUrl: "/images/blog/tutoriales-ia-2026/artcraft-canvas-2d-editor-3d-componer-escenas.jpg",
    imageCaption: "Escena 3D de ArtCraft con personaje posado, cámara y prompt. Imagen: ArtCraft",
    categoryEs: "Tecnología y Creación",
    categoryEn: "Technology & Creation",
    enableComments: true,
    featured: false,
    breaking: false,
    views: 1,
    location: "La Paz, Bolivia"
  },
  {
    id: "1387",
    contentType: "blog",
    slug: "higgsfield-soul-cinema-soul-id-personajes-consistentes",
    publishedAt: "2026-11-04T13:00:00-04:00",
    titleEs: "Higgsfield Soul Cinema y Soul ID: personajes que no cambian de cara entre tomas",
    titleEn: "Higgsfield Soul Cinema and Soul ID: characters that don't change faces between shots",
    excerptEs: "Soul Cinema aporta textura cinematográfica; Soul ID entrena una identidad con 20 a 80 fotos para que el mismo rostro aparezca en cada generación; Soul HEX fija la paleta de marca. Esta guía explica cómo entrenar el personaje, generar keyframes coherentes y animarlos sin perder la cara.",
    excerptEn: "Soul Cinema adds cinematic texture; Soul ID trains an identity from 20 to 80 photos so the same face appears in every generation; Soul HEX locks the brand palette. This guide explains how to train the character, generate coherent keyframes and animate them without losing the face.",
    date: "2026-11-04",
    readTimeEs: "10 min de lectura",
    readTimeEn: "10 min read",
    imageUrl: "/images/blog/tutoriales-ia-2026/higgsfield-soul-cinema-soul-id-personajes-consistentes.jpg",
    imageCaption: "Fotograma de Soul Cinema: textura de piel, grano y reflejo en el iris. Imagen: Higgsfield",
    categoryEs: "Tecnología y Creación",
    categoryEn: "Technology & Creation",
    enableComments: true,
    featured: false,
    breaking: false,
    views: 1,
    location: "La Paz, Bolivia"
  },
  {
    id: "1388",
    contentType: "blog",
    slug: "higgsfield-cinema-studio-dop-camara-lente-movimiento",
    publishedAt: "2026-11-04T14:00:00-04:00",
    titleEs: "Cinema Studio 4.0 y DoP: cámara, lente y movimiento sin adivinar",
    titleEn: "Cinema Studio 4.0 and DoP: camera, lens and movement without guessing",
    excerptEs: "Cinema Studio 4.0 lleva a Higgsfield a clips de hasta 60 segundos y 4K, con AI Cast, localizaciones, 50 referencias y audio nativo. DoP sigue siendo la vía rápida para animar una imagen con un preset de cámara. Esta guía explica qué controla cada uno y cómo escribir un movimiento que no cambie en cada intento.",
    excerptEn: "Cinema Studio 4.0 takes Higgsfield to clips up to 60 seconds and 4K, with AI Cast, locations, 50 references and native audio. DoP remains the fast route to animate an image with a camera preset. This guide explains what each one controls and how to write movement that does not change on every attempt.",
    date: "2026-11-04",
    readTimeEs: "11 min de lectura",
    readTimeEn: "11 min read",
    imageUrl: "/images/blog/tutoriales-ia-2026/higgsfield-cinema-studio-dop-camara-lente-movimiento.jpg",
    imageCaption: "Cinema Studio 4.0 de Higgsfield. Imagen: Higgsfield",
    categoryEs: "Tecnología y Creación",
    categoryEn: "Technology & Creation",
    enableComments: true,
    featured: false,
    breaking: false,
    views: 1,
    location: "La Paz, Bolivia"
  },
  {
    id: "1389",
    contentType: "blog",
    slug: "higgsfield-seedance-kling-veo-generacion-video",
    publishedAt: "2026-11-04T15:00:00-04:00",
    titleEs: "Seedance, Kling y Veo: qué modelo elegir y cómo cerrar un video de 30 segundos",
    titleEn: "Seedance, Kling and Veo: which model to choose and how to finish a 30-second video",
    excerptEs: "Seedance 2.5 apuesta por clips largos y multi-shot con audio; Kling 3.0 y 4.0 por duración y referencias; Veo 3.1 por realismo y sonido. Esta guía compara los modelos de Higgsfield, explica cuál usar en cada escena y cierra un flujo completo de 30 segundos con presupuesto de créditos.",
    excerptEn: "Seedance 2.5 bets on long, multi-shot clips with audio; Kling 3.0 and 4.0 on duration and references; Veo 3.1 on realism and sound. This guide compares Higgsfield models, explains which one to use for each scene, and closes a complete 30-second workflow with a credit budget.",
    date: "2026-11-04",
    readTimeEs: "11 min de lectura",
    readTimeEn: "11 min read",
    imageUrl: "/images/blog/tutoriales-ia-2026/higgsfield-seedance-kling-veo-generacion-video.jpg",
    imageCaption: "Fotograma de una pieza generada con modelos de video de Higgsfield. Imagen: Higgsfield",
    categoryEs: "Tecnología y Creación",
    categoryEn: "Technology & Creation",
    enableComments: true,
    featured: false,
    breaking: false,
    views: 1,
    location: "La Paz, Bolivia"
  },
  {
    id: "1390",
    contentType: "analysis",
    slug: "re-iva-2026-renovacion-devolucion-5-por-ciento-compras",
    publishedAt: "2026-09-09T07:30:00-04:00",
    titleEs: "Re-IVA 2026: cómo renovar y recuperar el 5% de tus compras con factura",
    titleEn: "Re-IVA 2026: how to renew and recover 5% of your receipted purchases",
    excerptEs: "El Re-IVA devuelve el 5% de las compras facturadas a las personas con ingresos de hasta Bs 9.000 al mes. La renovación 2026 se hace en el SIAT, exige una cuenta bancaria actualizada y permite elegir entre el registro automático o el manual con Formulario 111.",
    excerptEn: "Re-IVA refunds 5% of receipted purchases to people earning up to Bs 9,000 a month. The 2026 renewal is done in SIAT, requires an updated bank account and lets you choose between automatic registration or manual filing with Form 111.",
    date: "2026-09-09",
    readTimeEs: "8 min de lectura",
    readTimeEn: "8 min read",
    imageUrl: "/images/portadas/RE_IVA_2026_RENOVACION_DEVOLUCION_5_POR_CIENTO_COMPRAS.WEBP",
    imageCaption: "Portada original de la guía: freddydev.net",
    categoryEs: "Guías y Trámites",
    categoryEn: "Guides & Procedures",
    enableComments: true,
    featured: false,
    breaking: false,
    views: 1
  },
  {
    id: "1391",
    contentType: "analysis",
    slug: "certificado-aportes-gestora-publica-2026-estado-ahorro",
    publishedAt: "2026-09-18T08:00:00-04:00",
    titleEs: "Certificado de aportes y estado de ahorro en la Gestora Pública: cómo descargarlo gratis",
    titleEn: "Gestora Pública contribution certificate and savings statement: how to download them free",
    excerptEs: "La Gestora Pública emite gratis el certificado de registro y el estado de ahorro previsional. El trámite se hace en la Oficina Virtual con la CUA habilitada, al menos un aporte registrado y credenciales de asegurado. También hay atención en oficinas, kioscos y aplicación móvil.",
    excerptEn: "Gestora Pública issues the registration certificate and the pension savings statement free of charge. The process runs through the Virtual Office with an enabled CUA, at least one recorded contribution and insured-person credentials. Offices, kiosks and the mobile app are also available.",
    date: "2026-09-18",
    readTimeEs: "7 min de lectura",
    readTimeEn: "7 min read",
    imageUrl: "/images/portadas/CERTIFICADO_APORTES_GESTORA_PUBLICA_2026_ESTADO_AHORRO.WEBP",
    imageCaption: "Portada original de la guía: freddydev.net",
    categoryEs: "Guías y Trámites",
    categoryEn: "Guides & Procedures",
    enableComments: true,
    featured: false,
    breaking: false,
    views: 1
  },
  {
    id: "1392",
    contentType: "analysis",
    slug: "carnet-discapacidad-bolivia-2026-requisitos-calificacion-renovacion",
    publishedAt: "2026-09-27T09:00:00-04:00",
    titleEs: "Carnet de discapacidad en Bolivia 2026: requisitos, calificación y renovación",
    titleEn: "Disability card in Bolivia 2026: requirements, assessment and renewal",
    excerptEs: "El carnet de discapacidad acredita el tipo y grado de discapacidad y abre el acceso a salud, bonos y atención preferencial. No se tramita en línea: exige una calificación médica ante la comisión correspondiente, el registro en el SIPRUNPCD y la entrega del carnet por la UMADIS o el CODEPEDIS.",
    excerptEn: "The disability card certifies the type and degree of disability and opens access to health care, bonuses and priority attention. It is not an online procedure: it requires a medical assessment before the relevant commission, registration in SIPRUNPCD and delivery of the card by UMADIS or CODEPEDIS.",
    date: "2026-09-27",
    readTimeEs: "8 min de lectura",
    readTimeEn: "8 min read",
    imageUrl: "/images/portadas/CARNET_DISCAPACIDAD_BOLIVIA_2026_REQUISITOS_CALIFICACION_RENOVACION.WEBP",
    imageCaption: "Portada original de la guía: freddydev.net",
    categoryEs: "Guías y Trámites",
    categoryEn: "Guides & Procedures",
    enableComments: true,
    featured: false,
    breaking: false,
    views: 1
  },
  {
    id: "1393",
    contentType: "analysis",
    slug: "correccion-acta-nacimiento-sereci-2026-requisitos-costo",
    publishedAt: "2026-10-06T07:45:00-04:00",
    titleEs: "Corrección de acta de nacimiento en SERECÍ 2026: requisitos, costo y pasos",
    titleEn: "Birth record correction at SERECÍ 2026: requirements, cost and steps",
    excerptEs: "Corregir un nombre mal escrito, una fecha o un lugar en la partida de nacimiento es un trámite administrativo que no cobra arancel de rectificación en el SERECÍ; los certificados o duplicados pueden tener su propio costo. Solo cuando el cambio afecta la identidad o la filiación se necesita una orden judicial. Esta guía explica qué documentos llevan y cómo evitar que el expediente se devuelva.",
    excerptEn: "Correcting a misspelled name, a date or a place in a birth record is an administrative procedure that does not charge a rectification fee at SERECÍ; certificates or duplicates may have their own cost. Only when the change affects identity or filiation is a court order required. This guide explains which documents to bring and how to avoid a rejected file.",
    date: "2026-10-06",
    readTimeEs: "7 min de lectura",
    readTimeEn: "7 min read",
    imageUrl: "/images/portadas/CORRECCION_ACTA_NACIMIENTO_SERECI_2026_REQUISITOS_COSTO.WEBP",
    imageCaption: "Portada original de la guía: freddydev.net",
    categoryEs: "Guías y Trámites",
    categoryEn: "Guides & Procedures",
    enableComments: true,
    featured: false,
    breaking: false,
    views: 1
  },
  {
    id: "1394",
    contentType: "analysis",
    slug: "matrimonio-civil-bolivia-2026-requisitos-testigos-costo",
    publishedAt: "2026-10-15T08:15:00-04:00",
    titleEs: "Matrimonio civil en Bolivia 2026: requisitos, testigos, edicto y costo",
    titleEn: "Civil marriage in Bolivia 2026: requirements, witnesses, banns and cost",
    excerptEs: "Casarse por civil en Bolivia exige partidas de nacimiento actualizadas, cédulas vigentes, certificado de estado civil y dos testigos mayores de edad. El expediente se presenta en la oficialía, se publica el edicto y la ceremonia se registra en el SERECÍ. El arancel de referencia 2026 es de Bs 401.",
    excerptEn: "Getting married in Bolivia requires updated birth records, valid ID cards, a civil status certificate and two adult witnesses. The file is filed at the registry office, the banns are published and the ceremony is recorded at SERECÍ. The 2026 reference fee is Bs 401.",
    date: "2026-10-15",
    readTimeEs: "8 min de lectura",
    readTimeEn: "8 min read",
    imageUrl: "/images/portadas/MATRIMONIO_CIVIL_BOLIVIA_2026_REQUISITOS_TESTIGOS_COSTO.WEBP",
    imageCaption: "Portada original de la guía: freddydev.net",
    categoryEs: "Guías y Trámites",
    categoryEn: "Guides & Procedures",
    enableComments: true,
    featured: false,
    breaking: false,
    views: 1
  },
  {
    id: "1395",
    contentType: "analysis",
    slug: "bono-juana-azurduy-2026-monto-1820-requisitos-controles",
    publishedAt: "2026-10-24T08:00:00-04:00",
    titleEs: "Bono Juana Azurduy 2026: Bs 1.820, requisitos y controles de salud",
    titleEn: "Juana Azurduy Bonus 2026: Bs 1,820, requirements and health checkups",
    excerptEs: "El Bono Juana Azurduy entrega hasta Bs 1.820 por beneficiaria durante 33 meses: Bs 320 para la madre gestante y Bs 1.500 para los controles del niño menor de dos años. No se cobra en ventanilla: se activa con la inscripción y el cumplimiento de los controles en el centro de salud.",
    excerptEn: "The Juana Azurduy Bonus pays up to Bs 1,820 per beneficiary over 33 months: Bs 320 for the pregnant mother and Bs 1,500 for checkups of the child under two. It is not collected at a counter: it is activated through registration and attendance at health checkups.",
    date: "2026-10-24",
    readTimeEs: "8 min de lectura",
    readTimeEn: "8 min read",
    imageUrl: "/images/portadas/BONO_JUANA_AZURDUY_2026_MONTO_1820_REQUISITOS_CONTROLES.WEBP",
    imageCaption: "Portada original de la guía: freddydev.net",
    categoryEs: "Guías y Trámites",
    categoryEn: "Guides & Procedures",
    enableComments: true,
    featured: false,
    breaking: false,
    views: 1
  },
  {
    id: "1396",
    contentType: "analysis",
    slug: "bono-juancito-pinto-2026-monto-300-cronograma-cobro",
    publishedAt: "2026-10-26T06:30:00-04:00",
    titleEs: "Bono Juancito Pinto 2026: Bs 300, cronograma por cédula y cómo cobrarlo",
    titleEn: "Juancito Pinto Bonus 2026: Bs 300, ID-based schedule and how to collect it",
    excerptEs: "El Bono Juancito Pinto 2026 paga Bs 300 por estudiante y comenzó el 26 de octubre. El cronograma urbano se organiza por el último dígito de la cédula del padre, madre o tutor, y hay tres modalidades: ventanilla, cuenta del Banco Unión y billetera Yasta. Desde el 29 de noviembre el cobro es irrestricto.",
    excerptEn: "The 2026 Juancito Pinto Bonus pays Bs 300 per student and began on October 26. The urban schedule is organized by the last digit of the parent or guardian’s ID, with three options: bank counter, Banco Unión account and the Yasta wallet. From November 29, collection is unrestricted.",
    date: "2026-10-26",
    readTimeEs: "7 min de lectura",
    readTimeEn: "7 min read",
    imageUrl: "/images/portadas/BONO_JUANCITO_PINTO_2026_MONTO_300_CRONOGRAMA_COBRO.WEBP",
    imageCaption: "Portada original de la guía: freddydev.net",
    categoryEs: "Guías y Trámites",
    categoryEn: "Guides & Procedures",
    enableComments: true,
    featured: false,
    breaking: false,
    views: 1
  },
  {
    id: "1397",
    contentType: "analysis",
    slug: "subsidio-universal-prenatal-2026-paquetes-requisitos",
    publishedAt: "2026-10-30T08:30:00-04:00",
    titleEs: "Subsidio Universal Prenatal 2026: cuatro paquetes de Bs 300 y requisitos",
    titleEn: "Universal Prenatal Subsidy 2026: four Bs 300 packages and requirements",
    excerptEs: "El Subsidio Universal Prenatal por la Vida entrega cuatro paquetes mensuales de alimentos, cada uno valorado en Bs 300, desde el quinto mes de embarazo. No es dinero en efectivo: se recoge en el establecimiento de salud y exige estar inscrita en el Bono Juana Azurduy y llevar el carnet de control prenatal.",
    excerptEn: "The Universal Prenatal Subsidy delivers four monthly food packages, each valued at Bs 300, from the fifth month of pregnancy. It is not cash: it is collected at the health facility and requires enrollment in the Juana Azurduy Bonus and the prenatal checkup card.",
    date: "2026-10-30",
    readTimeEs: "6 min de lectura",
    readTimeEn: "6 min read",
    imageUrl: "/images/portadas/SUBSIDIO_UNIVERSAL_PRENATAL_2026_PAQUETES_REQUISITOS.WEBP",
    imageCaption: "Portada original de la guía: freddydev.net",
    categoryEs: "Guías y Trámites",
    categoryEn: "Guides & Procedures",
    enableComments: true,
    featured: false,
    breaking: false,
    views: 1
  },
  {
    id: "1398",
    contentType: "analysis",
    slug: "firma-digital-adsib-2026-token-245-software-70",
    publishedAt: "2026-11-02T08:00:00-04:00",
    titleEs: "Firma digital ADSIB 2026: token de Bs 245, software de Bs 70 y trámite en línea",
    titleEn: "ADSIB digital signature 2026: Bs 245 token, Bs 70 software and online process",
    excerptEs: "La firma digital de ADSIB se tramita al 100% en línea. El certificado con token cuesta Bs 245 (Bs 70 del certificado y Bs 175 del dispositivo) y la versión por software cuesta Bs 70. Sirve para firmar contratos, facturas electrónicas y documentos con validez legal.",
    excerptEn: "The ADSIB digital signature is processed entirely online. The certificate with a token costs Bs 245 (Bs 70 for the certificate and Bs 175 for the device), while the software version costs Bs 70. It is used to sign contracts, electronic invoices and documents with legal validity.",
    date: "2026-11-02",
    readTimeEs: "7 min de lectura",
    readTimeEn: "7 min read",
    imageUrl: "/images/portadas/FIRMA_DIGITAL_ADSIB_2026_TOKEN_245_SOFTWARE_70.WEBP",
    imageCaption: "Portada original de la guía: freddydev.net",
    categoryEs: "Guías y Trámites",
    categoryEn: "Guides & Procedures",
    enableComments: true,
    featured: false,
    breaking: false,
    views: 1
  },
  {
    id: "1399",
    contentType: "analysis",
    slug: "facturacion-electronica-bolivia-2026-siat-que-cambio",
    publishedAt: "2026-11-05T07:30:00-04:00",
    titleEs: "Facturación electrónica en Bolivia 2026: qué cambió el 30 de septiembre y cómo cumple tu NIT",
    titleEn: "Electronic invoicing in Bolivia 2026: what changed on September 30 and how your NIT complies",
    excerptEs: "El SIN dejó sin efecto el plazo del 1 de octubre para los grupos 9 al 12 y ahora asignará la facturación en línea de forma periódica. Las tres modalidades siguen vigentes: electrónica, computarizada y portal web. Para un negocio pequeño, el Portal Web en Línea es gratuito y cumple la norma.",
    excerptEn: "SIN revoked the October 1 deadline for groups 9 to 12 and will now assign online invoicing periodically. The three modalities remain: electronic, computerized and web portal. For a small business, the free Web Portal complies with the rules.",
    date: "2026-11-05",
    readTimeEs: "9 min de lectura",
    readTimeEn: "9 min read",
    imageUrl: "/images/portadas/FACTURACION_ELECTRONICA_BOLIVIA_2026_SIAT_QUE_CAMBIO.WEBP",
    imageCaption: "Portada original de la guía: freddydev.net",
    categoryEs: "Guías y Trámites",
    categoryEn: "Guides & Procedures",
    enableComments: true,
    featured: false,
    breaking: false,
    views: 1
  },
  {
    id: "1410",
    contentType: "blog",
    slug: "verificar-video-ia-content-credentials-c2pa",
    publishedAt: "2026-11-05T06:00:00-04:00",
    titleEs: "Cómo verificar un video hecho con IA antes de publicarlo: Content Credentials, C2PA y cadena de custodia",
    titleEn: "How to verify an AI-made video before publishing it: Content Credentials, C2PA and chain of custody",
    excerptEs: "Las credenciales de contenido firmadas ayudan a saber quién produjo un archivo y qué ediciones recibió, pero no prueban que lo que muestra sea verdad. Esta guía explica qué aporta el estándar C2PA, dónde falla y cómo montar un protocolo de verificación en una redacción pequeña.",
    excerptEn: "Signed content credentials help establish who produced a file and what edits it received, but they do not prove that what it shows is true. This guide explains what the C2PA standard offers, where it fails and how to set up a verification protocol in a small newsroom.",
    date: "2026-11-05",
    readTimeEs: "9 min de lectura",
    readTimeEn: "9 min read",
    imageUrl: "/images/blog/marca-agua-claude/portada-watermark.jpg",
    imageCaption: "Marca de agua y credenciales de contenido son capas distintas de verificación. Imagen: archivo del autor",
    categoryEs: "Tecnología y Creación",
    categoryEn: "Technology & Creation",
    enableComments: true,
    featured: false,
    breaking: false,
    views: 1,
    location: "La Paz, Bolivia",
    region: "Bolivia"
  },
  {
    id: "1411",
    contentType: "blog",
    slug: "iluminar-entrevista-con-una-sola-luz",
    publishedAt: "2026-11-05T07:00:00-04:00",
    titleEs: "Iluminar una entrevista con una sola luz: posición, tamaño y fondo",
    titleEn: "Lighting an interview with a single light: position, size and background",
    excerptEs: "Una fuente bien colocada puede resolver más que un kit completo mal usado. Esta guía práctica explica cómo ubicar la luz principal, qué tamaño de modificador elegir, cómo separar al sujeto del fondo y qué errores arruinan una entrevista aunque la cámara sea buena.",
    excerptEn: "One well-placed source can solve more than a full kit used badly. This practical guide explains how to position the key light, choose a modifier size, separate the subject from the background and which mistakes ruin an interview even with a good camera.",
    date: "2026-11-05",
    readTimeEs: "8 min de lectura",
    readTimeEn: "8 min read",
    imageUrl: "/images/blog/2026-11/iluminacion-entrevista-una-luz.jpg",
    imageCaption: "Retrato iluminado con una sola fuente suave. Foto: Lies Thru a Lens / Wikimedia Commons (CC BY 2.0)",
    categoryEs: "Producción Audiovisual",
    categoryEn: "Audiovisual Production",
    enableComments: true,
    featured: false,
    breaking: false,
    views: 1,
    location: "La Paz, Bolivia",
    region: "Bolivia"
  },
  {
    id: "1412",
    contentType: "blog",
    slug: "audio-profesional-con-celular-microfonos-niveles",
    publishedAt: "2026-11-05T08:00:00-04:00",
    titleEs: "Audio profesional con el celular: micrófonos, niveles y ruido",
    titleEn: "Professional audio with a phone: microphones, levels and noise",
    excerptEs: "El celular puede grabar audio de entrevista si se elige bien el micrófono y se controla la ganancia. Esta guía cubre lavalier y corbatero, distancia, ajustes de grabación, tratamiento acústico básico y sincronización con la cámara.",
    excerptEn: "A phone can record interview audio if the microphone is chosen well and gain is controlled. This guide covers lavalier and shotgun mics, distance, recording settings, basic acoustic treatment and syncing with the camera.",
    date: "2026-11-05",
    readTimeEs: "8 min de lectura",
    readTimeEn: "8 min read",
    imageUrl: "/images/blog/2026-11/audio-celular-microfonos.jpg",
    imageCaption: "Micrófono de solapa, la opción más directa para grabar voz con un celular. Foto: 多多123 / Wikimedia Commons (CC BY 4.0)",
    categoryEs: "Tutoriales",
    categoryEn: "Tutorials",
    enableComments: true,
    featured: false,
    breaking: false,
    views: 1,
    location: "La Paz, Bolivia",
    region: "Bolivia"
  },
  {
    id: "1413",
    contentType: "blog",
    slug: "youtube-shorts-medidas-zonas-seguras-2026",
    publishedAt: "2026-11-05T09:00:00-04:00",
    titleEs: "YouTube Shorts en 2026: medidas, zonas seguras y un flujo vertical que no arruine el encuadre",
    titleEn: "YouTube Shorts in 2026: dimensions, safe zones and a vertical workflow that protects the framing",
    excerptEs: "El lienzo vertical estándar es 1080 × 1920 y la interfaz se come buena parte del cuadro. Esta guía ordena las medidas, las márgenes seguras que usan las herramientas de terceros y un método para rodar una vez y exportar en horizontal y vertical.",
    excerptEn: "The standard vertical canvas is 1080 × 1920 and the interface eats a large part of the frame. This guide organizes the dimensions, the safe margins used by third-party tools and a method to shoot once and export both horizontal and vertical.",
    date: "2026-11-05",
    readTimeEs: "7 min de lectura",
    readTimeEn: "7 min read",
    imageUrl: "/images/blog/2026-11/youtube-shorts-vertical.jpg",
    imageCaption: "Diagrama de la zona segura de un Short de 1080 × 1920. Ilustración: archivo del autor",
    categoryEs: "Tutoriales",
    categoryEn: "Tutorials",
    enableComments: true,
    featured: false,
    breaking: false,
    views: 1,
    location: "La Paz, Bolivia",
    region: "Bolivia"
  },
  {
    id: "1414",
    contentType: "blog",
    slug: "editar-4k-ram-gpu-discos-proxies",
    publishedAt: "2026-11-05T10:00:00-04:00",
    titleEs: "Editar 4K sin morir en el intento: cuánta RAM, qué GPU y por qué el disco importa más de lo que crees",
    titleEn: "Editing 4K without dying: how much RAM, which GPU and why storage matters more than you think",
    excerptEs: "La guía de Adobe recomienda 32 GB de RAM para flujos 4K y advierte que 16 GB se queda corto. Pero la memoria no lo es todo: la GPU acelera efectos, el disco sostiene la reproducción y los proxies salvan proyectos que ninguna máquina mueve en crudo.",
    excerptEn: "Adobe’s guidance recommends 32 GB of RAM for 4K workflows and warns that 16 GB is not enough. But memory is not everything: the GPU accelerates effects, storage sustains playback and proxies rescue projects no machine can play raw.",
    date: "2026-11-05",
    readTimeEs: "9 min de lectura",
    readTimeEn: "9 min read",
    imageUrl: "/images/blog/nvidia/04-vera-rubin-nvl72.png",
    imageCaption: "Hardware de cómputo acelerado: la GPU pesa cada vez más en la edición. Imagen: NVIDIA",
    categoryEs: "Tutoriales",
    categoryEn: "Tutorials",
    enableComments: true,
    featured: false,
    breaking: false,
    views: 1,
    location: "La Paz, Bolivia",
    region: "Bolivia"
  },
  {
    id: "1415",
    contentType: "blog",
    slug: "cinemateca-boliviana-50-anos-preservacion-digital",
    publishedAt: "2026-11-06T06:00:00-04:00",
    titleEs: "La Cinemateca Boliviana cumple 50 años: qué significa preservar un archivo audiovisual en la era digital",
    titleEn: "The Cinemateca Boliviana turns 50: what preserving an audiovisual archive means in the digital age",
    excerptEs: "Fundada en 1976, la Cinemateca Boliviana llega a sus 50 años conservando la Bolivia que quedó filmada. La digitalización no basta: un archivo vive si tiene metadatos, verificaciones, copias y un plan de migración. Esto es lo que enseña medio siglo de memoria audiovisual.",
    excerptEn: "Founded in 1976, the Cinemateca Boliviana reaches its 50th anniversary preserving the Bolivia that was captured on film. Digitization is not enough: an archive lives only with metadata, checksums, copies and a migration plan. Here is what half a century of audiovisual memory teaches.",
    date: "2026-11-06",
    readTimeEs: "9 min de lectura",
    readTimeEn: "9 min read",
    imageUrl: "/images/blog/2026-11/cinemateca-boliviana.jpg",
    imageCaption: "Público en la Cinemateca Boliviana durante el III Festival de Cine Radical (2016). Foto: FestivalRadical / Wikimedia Commons (CC BY-SA 4.0)",
    categoryEs: "Producción Audiovisual",
    categoryEn: "Audiovisual Production",
    enableComments: true,
    featured: false,
    breaking: false,
    views: 1,
    location: "La Paz, Bolivia",
    region: "Bolivia"
  },
  {
    id: "1416",
    contentType: "blog",
    slug: "documental-20-minutos-del-guion-al-timeline",
    publishedAt: "2026-11-06T07:00:00-04:00",
    titleEs: "Del guion al timeline: cómo planificar un documental de 20 minutos sin ahogarte en material",
    titleEn: "From script to timeline: how to plan a 20-minute documentary without drowning in footage",
    excerptEs: "Un documental de 20 minutos no es un documental largo recortado. Exige una pregunta central, un tratamiento breve, secuencias con función narrativa y un paper edit antes de tocar el timeline. Este es un método de trabajo para llegar al corte con criterio.",
    excerptEn: "A 20-minute documentary is not a long documentary cut down. It requires a central question, a short treatment, sequences with a narrative function and a paper edit before touching the timeline. This is a working method to reach the cut with judgment.",
    date: "2026-11-06",
    readTimeEs: "9 min de lectura",
    readTimeEn: "9 min read",
    imageUrl: "/images/behind-scenes/DSC_0739.webp",
    imageCaption: "Rodaje de campo con cámara y trípode en embarcación. Foto: archivo del autor",
    categoryEs: "Producción Audiovisual",
    categoryEn: "Audiovisual Production",
    enableComments: true,
    featured: false,
    breaking: false,
    views: 1,
    location: "La Paz, Bolivia",
    region: "Bolivia"
  },
  {
    id: "1417",
    contentType: "blog",
    slug: "ia-en-postproduccion-limites-reales-2026",
    publishedAt: "2026-11-06T08:00:00-04:00",
    titleEs: "IA en postproducción: las cuatro tareas donde ya ahorra horas y los tres límites que siguen firmes",
    titleEn: "AI in post-production: four tasks where it already saves hours and three limits that still hold",
    excerptEs: "La IA dejó de ser una promesa en postproducción: roscopia, escalado, reparación de audio y traducción ya ahorran tiempo real. Pero la consistencia temporal, los derechos y la verificación siguen siendo tareas humanas. Un mapa honesto de lo que funciona y lo que no.",
    excerptEn: "AI is no longer a promise in post-production: rotoscoping, upscaling, audio repair and translation already save real time. But temporal consistency, rights and verification remain human tasks. An honest map of what works and what does not.",
    date: "2026-11-06",
    readTimeEs: "9 min de lectura",
    readTimeEn: "9 min read",
    imageUrl: "/images/blog/tutoriales-ia-2026/higgsfield-cinema-studio-dop-camara-lente-movimiento.jpg",
    imageCaption: "Interfaz de generación de video con control de cámara y lente. Imagen: Higgsfield",
    categoryEs: "Tecnología y Creación",
    categoryEn: "Technology & Creation",
    enableComments: true,
    featured: false,
    breaking: false,
    views: 1,
    location: "La Paz, Bolivia",
    region: "Bolivia"
  },
  {
    id: "1418",
    contentType: "blog",
    slug: "backup-3-2-1-rodajes",
    publishedAt: "2026-11-06T09:00:00-04:00",
    titleEs: "Respaldo 3-2-1 en rodajes: el protocolo que evita perder el documental en una tarjeta",
    titleEn: "3-2-1 backup on shoots: the protocol that keeps you from losing the documentary on a card",
    excerptEs: "Tres copias, dos soportes y una fuera del set. La regla 3-2-1 sigue siendo la base de cualquier respaldo serio, pero en rodaje hay que sumarle verificación de hashes, control de tarjetas y una prueba de restauración. Esta es la rutina completa.",
    excerptEn: "Three copies, two media types and one off set. The 3-2-1 rule remains the basis of any serious backup, but on a shoot you must add hash verification, card control and a restore test. This is the full routine.",
    date: "2026-11-06",
    readTimeEs: "8 min de lectura",
    readTimeEn: "8 min read",
    imageUrl: "/images/blog/2026-11/backup-discos-rodaje.jpg",
    imageCaption: "Disco duro abierto: el soporte físico también falla y necesita verificación. Foto: Eric Gaba / Wikimedia Commons (CC BY-SA 3.0)",
    categoryEs: "Tutoriales",
    categoryEn: "Tutorials",
    enableComments: true,
    featured: false,
    breaking: false,
    views: 1,
    location: "La Paz, Bolivia",
    region: "Bolivia"
  },
  {
    id: "1419",
    contentType: "blog",
    slug: "teleprompter-casero-leer-a-camara",
    publishedAt: "2026-11-06T10:00:00-04:00",
    titleEs: "Teleprompter casero: cómo leer a cámara sin sonar robot",
    titleEn: "A DIY teleprompter: how to read on camera without sounding like a robot",
    excerptEs: "Un soporte, una tablet y un cristal bastan para montar un teleprompter funcional. Lo difícil no es el hardware: es escribir un guion que se pueda leer en voz alta y encontrar un ritmo que parezca conversación. Esta es la guía completa.",
    excerptEn: "A mount, a tablet and a piece of glass are enough to build a working teleprompter. The hard part is not the hardware: it is writing a script that can be read aloud and finding a rhythm that sounds like conversation. This is the complete guide.",
    date: "2026-11-06",
    readTimeEs: "8 min de lectura",
    readTimeEn: "8 min read",
    imageUrl: "/images/behind-scenes/DSC_2994.webp",
    imageCaption: "Cámara de estudio con teleprompter en un set de televisión. Foto: archivo del autor",
    categoryEs: "Tutoriales",
    categoryEn: "Tutorials",
    enableComments: true,
    featured: false,
    breaking: false,
    views: 1,
    location: "La Paz, Bolivia",
    region: "Bolivia"
  },
  {
    id: "1430",
    contentType: "blog",
    slug: "que-es-mcp-editores-de-video-guia",
    publishedAt: "2026-11-10T06:00:00-04:00",
    titleEs: "Qué es MCP y por qué debería importarte si editas video: la guía sin humo",
    titleEn: "What MCP is and why it should matter if you edit video: a no-hype guide",
    excerptEs: "El Model Context Protocol estandariza cómo un asistente de IA se conecta a herramientas y datos. Para un editor de video eso significa poder pedir, con controles, tareas concretas: proxies, cortes, subtítulos, entregas. Explicamos qué es, qué no es y por dónde empezar.",
    excerptEn: "The Model Context Protocol standardizes how an AI assistant connects to tools and data. For a video editor, that means requesting concrete tasks — proxies, cuts, subtitles, deliveries — with controls. We explain what it is, what it is not and where to start.",
    date: "2026-11-10",
    readTimeEs: "9 min de lectura",
    readTimeEn: "9 min read",
    imageUrl: "/images/blog/tutoriales-ia-2026/higgsfield-seedance-kling-veo-generacion-video.jpg",
    imageCaption: "La automatización con IA dejó de ser solo generación de clips: ahora puede operar tu estación de trabajo. Imagen: archivo del sitio",
    categoryEs: "Tecnología y Creación",
    categoryEn: "Technology & Creation",
    enableComments: true,
    featured: false,
    breaking: false,
    views: 1,
    location: "La Paz, Bolivia",
    region: "Bolivia"
  },
  {
    id: "1431",
    contentType: "blog",
    slug: "arquitectura-servidor-mcp-video-host-cliente-primitivas",
    publishedAt: "2026-11-10T07:30:00-04:00",
    titleEs: "Arquitectura MCP para video: host, clientes, servidores y las tres primitivas que debes dominar",
    titleEn: "MCP architecture for video: host, clients, servers and the three primitives you must master",
    excerptEs: "Antes de instalar nada conviene entender el mapa: qué es el host, por qué existe un cliente por servidor, qué diferencia hay entre tools, resources y prompts y cuándo usar stdio o HTTP. Un recorrido por la arquitectura con ejemplos de un estudio de edición.",
    excerptEn: "Before installing anything it helps to understand the map: what the host is, why there is one client per server, the difference between tools, resources and prompts, and when to use stdio or HTTP. A tour of the architecture with examples from an editing studio.",
    date: "2026-11-10",
    readTimeEs: "10 min de lectura",
    readTimeEn: "10 min read",
    imageUrl: "/images/blog/2026-11/mcp-arquitectura-diagrama.jpg",
    imageCaption: "Mapa de una arquitectura MCP aplicada a la edición de video. Imagen: archivo del autor",
    categoryEs: "Tecnología y Creación",
    categoryEn: "Technology & Creation",
    enableComments: true,
    featured: false,
    breaking: false,
    views: 1,
    location: "La Paz, Bolivia",
    region: "Bolivia"
  },
  {
    id: "1432",
    contentType: "blog",
    slug: "mcp-ffmpeg-proxies-normalizacion-entregas-automaticas",
    publishedAt: "2026-11-10T09:00:00-04:00",
    titleEs: "MCP y FFmpeg: proxies, normalización de audio y entregas sin vivir en la terminal",
    titleEn: "MCP and FFmpeg: proxies, audio normalization and deliveries without living in the terminal",
    excerptEs: "FFmpeg es la navaja suiza del audiovisual y el candidato perfecto para un primer servidor MCP. Cómo envolverlo en herramientas seguras: generación de proxies, normalización con parámetros fijos, lectura de metadatos y modos de prueba que evitan desastres.",
    excerptEn: "FFmpeg is the Swiss Army knife of audiovisual work and the perfect candidate for a first MCP server. How to wrap it in safe tools: proxy generation, normalization with fixed parameters, metadata reading and dry-run modes that prevent disasters.",
    date: "2026-11-10",
    readTimeEs: "11 min de lectura",
    readTimeEn: "11 min read",
    imageUrl: "/images/blog/2026-11/mcp-video-edicion-timeline.jpg",
    imageCaption: "Las tareas repetibles de la edición son el terreno ideal para automatizar con FFmpeg. Foto: Kinanthi Nugroho / Wikimedia Commons (CC BY-SA 3.0)",
    categoryEs: "Tecnología y Creación",
    categoryEn: "Technology & Creation",
    enableComments: true,
    featured: false,
    breaking: false,
    views: 1,
    location: "La Paz, Bolivia",
    region: "Bolivia"
  },
  {
    id: "1433",
    contentType: "blog",
    slug: "davinci-resolve-mcp-api-scripting-timeline",
    publishedAt: "2026-11-10T11:00:00-04:00",
    titleEs: "DaVinci Resolve y MCP: controlar proyectos y líneas de tiempo con la API de scripting",
    titleEn: "DaVinci Resolve and MCP: controlling projects and timelines with the scripting API",
    excerptEs: "DaVinci Resolve incluye una API de scripting en Python y Lua que permite abrir proyectos, importar medios, crear líneas de tiempo y lanzar renders. Envuelta en un servidor MCP, se convierte en la puerta para que un asistente prepare material con supervisión humana.",
    excerptEn: "DaVinci Resolve ships with a Python and Lua scripting API that can open projects, import media, create timelines and launch renders. Wrapped in an MCP server, it becomes the gateway for an assistant to prep material under human supervision.",
    date: "2026-11-10",
    readTimeEs: "11 min de lectura",
    readTimeEn: "11 min read",
    imageUrl: "/images/blog/tutoriales-ia-2026/filmcraft-editor-video-clon-premiere-gratis.jpg",
    imageCaption: "La línea de tiempo es el territorio más delicado: automatizar la preparación, no el criterio. Imagen: archivo del sitio",
    categoryEs: "Tecnología y Creación",
    categoryEn: "Technology & Creation",
    enableComments: true,
    featured: false,
    breaking: false,
    views: 1,
    location: "La Paz, Bolivia",
    region: "Bolivia"
  },
  {
    id: "1434",
    contentType: "blog",
    slug: "subtitulos-automatizados-mcp-whisper-srt-revision",
    publishedAt: "2026-11-10T14:00:00-04:00",
    titleEs: "Subtítulos automatizados con MCP: del reconocimiento de voz al SRT revisado en tres pasos",
    titleEn: "Automated subtitles with MCP: from speech recognition to a reviewed SRT in three steps",
    excerptEs: "Los subtítulos son el caso de uso más maduro de la IA en postproducción: transcripción automática, corrección asistida y exportación a SRT. Cómo montarlo con MCP manteniendo la revisión humana como etapa obligatoria y no como formalidad.",
    excerptEn: "Subtitles are AI’s most mature use case in post-production: automatic transcription, assisted correction and SRT export. How to build it with MCP while keeping human review a mandatory stage, not a formality.",
    date: "2026-11-10",
    readTimeEs: "10 min de lectura",
    readTimeEn: "10 min read",
    imageUrl: "/images/blog/2026-11/mcp-subtitulos-srt.jpg",
    imageCaption: "Los subtítulos requieren una revisión seria: la transcripción automática es el borrador, no la entrega. Foto: State of Rhode Island / Wikimedia Commons (public domain)",
    categoryEs: "Tecnología y Creación",
    categoryEn: "Technology & Creation",
    enableComments: true,
    featured: false,
    breaking: false,
    views: 1,
    location: "La Paz, Bolivia",
    region: "Bolivia"
  },
  {
    id: "1435",
    contentType: "blog",
    slug: "mcp-metraje-nas-backups-catalogos-hash",
    publishedAt: "2026-11-10T16:00:00-04:00",
    titleEs: "Metraje bajo control: MCP para catálogos, verificación de copias y NAS del estudio",
    titleEn: "Footage under control: MCP for catalogs, copy verification and your studio NAS",
    excerptEs: "El metraje es el activo más caro de un estudio y el peor documentado. Un servidor MCP de solo lectura que expone catálogos, hashes y estados de copia convierte al asistente en un guardián del archivo: responde qué hay, dónde está y si la copia es fiel.",
    excerptEn: "Footage is a studio’s most expensive asset and its worst-documented one. A read-only MCP server exposing catalogs, hashes and copy status turns the assistant into an archive keeper: it answers what exists, where it is and whether the copy is faithful.",
    date: "2026-11-10",
    readTimeEs: "9 min de lectura",
    readTimeEn: "9 min read",
    imageUrl: "/images/blog/2026-11/mcp-nas-archivos.jpg",
    imageCaption: "Un NAS del estudio: el territorio donde un catálogo bien mantenido decide si el archivo vive o muere. Foto: PJ / Wikimedia Commons (CC BY-SA 3.0)",
    categoryEs: "Tecnología y Creación",
    categoryEn: "Technology & Creation",
    enableComments: true,
    featured: false,
    breaking: false,
    views: 1,
    location: "La Paz, Bolivia",
    region: "Bolivia"
  },
  {
    id: "1436",
    contentType: "blog",
    slug: "plantillas-prompts-mcp-estandarizar-tareas-edicion",
    publishedAt: "2026-11-10T18:00:00-04:00",
    titleEs: "Plantillas de prompts: la primitiva de MCP que convierte tu manual de estilo en botones",
    titleEn: "Prompt templates: MCP’s primitive that turns your style guide into buttons",
    excerptEs: "La primitiva prompts de MCP permite empaquetar instrucciones recurrentes como plantillas con parámetros: propuestas de corte, descripciones de YouTube, informes de entrega. Cómo escribirlas para que el estudio suene igual todos los días, sin importar quién opera.",
    excerptEn: "MCP’s prompts primitive lets you package recurring instructions as templates with parameters: cut proposals, YouTube descriptions, delivery reports. How to write them so the studio sounds the same every day, whoever operates it.",
    date: "2026-11-10",
    readTimeEs: "9 min de lectura",
    readTimeEn: "9 min read",
    imageUrl: "/images/blog/tutoriales-ia-2026/artcraft-estudio-ia-guia-completa.jpg",
    imageCaption: "Las plantillas convierten la experiencia del estudio en instrucciones reutilizables. Imagen: archivo del sitio",
    categoryEs: "Tecnología y Creación",
    categoryEn: "Technology & Creation",
    enableComments: true,
    featured: false,
    breaking: false,
    views: 1,
    location: "La Paz, Bolivia",
    region: "Bolivia"
  },
  {
    id: "1437",
    contentType: "blog",
    slug: "seguridad-mcp-prompt-injection-permisos-minimos",
    publishedAt: "2026-11-11T06:00:00-04:00",
    titleEs: "Seguridad con MCP: inyección de prompts, permisos mínimos y el arte de no dar tu NAS al asistente",
    titleEn: "Security with MCP: prompt injection, least privilege and the art of not handing your NAS to the assistant",
    excerptEs: "Conectar un asistente a tus discos y a tus herramientas multiplica lo que puede salir mal si algo falla. Las reglas de seguridad que importan en edición de video: inyección de prompts por el material, permisos mínimos por servidor y registro de cada acción.",
    excerptEn: "Connecting an assistant to your drives and tools multiplies what can go wrong when something fails. The security rules that matter in video editing: prompt injection through material, least privilege per server and a log of every action.",
    date: "2026-11-11",
    readTimeEs: "10 min de lectura",
    readTimeEn: "10 min read",
    imageUrl: "/images/blog/2026-11/mcp-seguridad-candado.jpg",
    imageCaption: "Un candado no es seguridad: lo son los permisos, el aislamiento y el registro. Foto: U.S. Air Force / Tech. Sgt. David Salanitri / Wikimedia Commons (public domain)",
    categoryEs: "Tecnología y Creación",
    categoryEn: "Technology & Creation",
    enableComments: true,
    featured: false,
    breaking: false,
    views: 1,
    location: "La Paz, Bolivia",
    region: "Bolivia"
  },
  {
    id: "1438",
    contentType: "blog",
    slug: "construir-primer-servidor-mcp-video-tarde",
    publishedAt: "2026-11-11T08:00:00-04:00",
    titleEs: "Construye tu primer servidor MCP de video en una tarde: SDK, Inspector y una tool que lee metadatos",
    titleEn: "Build your first MCP video server in an afternoon: SDK, Inspector and one tool that reads metadata",
    excerptEs: "Con los SDK oficiales de TypeScript o Python, un servidor MCP mínimo es cuestión de horas: una tool de lectura de metadatos con FFprobe, ejecución local por stdio y pruebas con el Inspector. La receta completa, con las decisiones de diseño explicadas.",
    excerptEn: "With the official TypeScript or Python SDKs, a minimal MCP server is an afternoon’s work: one FFprobe metadata-reading tool, local stdio execution and testing with the Inspector. The full recipe, with design decisions explained.",
    date: "2026-11-11",
    readTimeEs: "11 min de lectura",
    readTimeEn: "11 min read",
    imageUrl: "/images/blog/2026-11/mcp-servidor-placa.jpg",
    imageCaption: "Un servidor MCP no necesita gran hardware: necesita límites claros y una sola tool bien hecha. Foto: Jwrodgers / Wikimedia Commons (CC BY-SA 3.0)",
    categoryEs: "Tecnología y Creación",
    categoryEn: "Technology & Creation",
    enableComments: true,
    featured: false,
    breaking: false,
    views: 1,
    location: "La Paz, Bolivia",
    region: "Bolivia"
  },
  {
    id: "1439",
    contentType: "blog",
    slug: "pipeline-completo-mcp-metraje-master-auditable",
    publishedAt: "2026-11-11T10:00:00-04:00",
    titleEs: "El pipeline completo: del metraje al master con MCP, sin perder el control",
    titleEn: "The full pipeline: from footage to master with MCP, without losing control",
    excerptEs: "Cierre de la serie: un pipeline de edición completo orquestado con MCP —ingesta, proxies, corte preliminar, subtítulos, revisión y entrega—, con los puntos donde el humano decide, qué queda registrado y cómo medir si de verdad ahorra tiempo.",
    excerptEn: "Series finale: a full editing pipeline orchestrated with MCP — ingest, proxies, rough cut, subtitles, review and delivery —, with the points where a human decides, what gets logged, and how to measure whether it truly saves time.",
    date: "2026-11-11",
    readTimeEs: "10 min de lectura",
    readTimeEn: "10 min read",
    imageUrl: "/images/blog/2026-11/mcp-pipeline-edicion.jpg",
    imageCaption: "Las seis etapas del pipeline y sus herramientas. Imagen: archivo del autor",
    categoryEs: "Tecnología y Creación",
    categoryEn: "Technology & Creation",
    enableComments: true,
    featured: false,
    breaking: false,
    views: 1,
    location: "La Paz, Bolivia",
    region: "Bolivia"
  },
  {
    id: "1450",
    contentType: "blog",
    slug: "corte-ritmo-video-tecnica-narrativa",
    publishedAt: "2026-11-13T06:00:00-04:00",
    titleEs: "El corte como decisión narrativa: cómo controlar el ritmo de tu edición sin reloj",
    titleEn: "The cut as a narrative decision: how to control your edit’s rhythm without a stopwatch",
    excerptEs: "El corte no es un empalme técnico: es la unidad mínima de significado del montaje. Esta guía reparte el tiempo de los planos en función de la emoción —acción, diálogo, contemplación— y te da criterios concretos para decidir cuándo cortar y cuándo resistirte.",
    excerptEn: "A cut is not a technical splice: it is the smallest unit of meaning in editing. This guide distributes shot lengths according to emotion —action, dialogue, contemplation— and gives you concrete criteria for deciding when to cut and when to hold.",
    date: "2026-11-13",
    readTimeEs: "11 min de lectura",
    readTimeEn: "11 min read",
    imageUrl: "/images/blog/2026-11/edicion/tecnicas-corte-ritmo.jpg",
    imageCaption: "El ritmo de una edición se lee en la duración de sus planos. Imagen: archivo del autor",
    categoryEs: "Tecnología y Creación",
    categoryEn: "Technology & Creation",
    enableComments: true,
    featured: false,
    breaking: false,
    views: 1,
    location: "La Paz, Bolivia",
    region: "Bolivia"
  },
  {
    id: "1451",
    contentType: "blog",
    slug: "montaje-continuo-eje-accion-180-grados",
    publishedAt: "2026-11-13T08:30:00-04:00",
    titleEs: "El eje de acción y los 180 grados: la regla de continuidad que tu espectador siente pero no ve",
    titleEn: "The axis of action and 180 degrees: the continuity rule your viewer feels but never sees",
    excerptEs: "Cruzar el eje de acción es el error invisible más caro del montaje: los personajes cambian de lado en pantalla y el espectador pierde el mapa espacial. Esta guía explica la regla de los 180 grados, cuándo conviene cruzar el eje de forma deliberada y cómo salvar tomas que ya lo cruzaron.",
    excerptEn: "Crossing the axis of action is editing’s most expensive invisible mistake: characters flip sides on screen and the viewer loses the spatial map. This guide explains the 180-degree rule, when crossing the line deliberately helps, and how to rescue shots that already crossed it.",
    date: "2026-11-13",
    readTimeEs: "10 min de lectura",
    readTimeEn: "10 min read",
    imageUrl: "/images/blog/2026-11/edicion/montaje-continuo-eje-accion-180.jpg",
    imageCaption: "Esquema del eje de acción: todas las cámaras de un mismo lado conservan la geografía. Imagen: archivo del autor",
    categoryEs: "Tecnología y Creación",
    categoryEn: "Technology & Creation",
    enableComments: true,
    featured: false,
    breaking: false,
    views: 1,
    location: "La Paz, Bolivia",
    region: "Bolivia"
  },
  {
    id: "1452",
    contentType: "blog",
    slug: "color-gradacion-scopes-luts-orden",
    publishedAt: "2026-11-13T11:00:00-04:00",
    titleEs: "Del balance de blancos al look: el orden correcto de la cadena de color que casi todos editan al revés",
    titleEn: "From white balance to the look: the correct order of the color chain that most editors get backwards",
    excerptEs: "Aplicar un LUT antes de corregir es el error número uno del color en video. Esta guía ordena la cadena —balance de blancos, exposición, LUT técnico, look creativo— y explica por qué los scopes (waveform y vectorscope) son más confiables que tus ojos, que se adaptan a todo en 90 segundos.",
    excerptEn: "Applying a LUT before correcting is mistake number one in video color. This guide orders the chain —white balance, exposure, technical LUT, creative look— and explains why scopes (waveform and vectorscope) are more reliable than your eyes, which adapt to everything within 90 seconds.",
    date: "2026-11-13",
    readTimeEs: "11 min de lectura",
    readTimeEn: "11 min read",
    imageUrl: "/images/blog/2026-11/edicion/color-gradacion-scopes-luts.jpg",
    imageCaption: "Waveform y cadena de color: primero se corrige, después se estiliza. Imagen: archivo del autor",
    categoryEs: "Tecnología y Creación",
    categoryEn: "Technology & Creation",
    enableComments: true,
    featured: false,
    breaking: false,
    views: 1,
    location: "La Paz, Bolivia",
    region: "Bolivia"
  },
  {
    id: "1453",
    contentType: "blog",
    slug: "audio-mezcla-eq-compresion-loudness-video",
    publishedAt: "2026-11-13T15:00:00-04:00",
    titleEs: "La mitad invisible: EQ, compresión y loudness para que tu video suene profesional en cualquier dispositivo",
    titleEn: "The invisible half: EQ, compression and loudness so your video sounds professional on any device",
    excerptEs: "El espectador perdona una imagen borrosa pero abandona un audio ininteligible. Esta guía recorre la mezcla mínima profesional —EQ del diálogo, compresión, ducking de música y objetivos de loudness (-14 LUFS web, -23 LUFS broadcast)— y los errores que arruinan el sonido en los parlantes del celular.",
    excerptEn: "Viewers forgive a blurry image but abandon unintelligible audio. This guide walks through the minimal professional mix —dialogue EQ, compression, music ducking and loudness targets (-14 LUFS web, -23 LUFS broadcast)— and the mistakes that ruin sound on phone speakers.",
    date: "2026-11-13",
    readTimeEs: "12 min de lectura",
    readTimeEn: "12 min read",
    imageUrl: "/images/blog/2026-11/edicion/audio-mezcla-eq-compresion-loudness.jpg",
    imageCaption: "Curva de EQ y faders de mezcla: el diálogo manda sobre todo lo demás. Imagen: archivo del autor",
    categoryEs: "Tecnología y Creación",
    categoryEn: "Technology & Creation",
    enableComments: true,
    featured: false,
    breaking: false,
    views: 1,
    location: "La Paz, Bolivia",
    region: "Bolivia"
  },
  {
    id: "1454",
    contentType: "blog",
    slug: "j-cut-l-cut-sonido-cruza-corte",
    publishedAt: "2026-11-14T07:30:00-04:00",
    titleEs: "J-cut y L-cut: la técnica de sonido que hace que tus cortes fluyan sin que nadie sepa por qué",
    titleEn: "J-cuts and L-cuts: the sound technique that makes your cuts flow and nobody knows why",
    excerptEs: "Cuando el audio no corta exactamente donde corta la imagen, la edición respira. Los J-cut y L-cut son la técnica de continuidad sonora que usa todo editor profesional: el sonido entra antes del corte o se extiende después de él. Aquí va el mapa completo, con casos de uso y errores comunes.",
    excerptEn: "When audio does not cut exactly where the picture cuts, the edit breathes. J-cuts and L-cuts are the sound continuity technique every professional editor uses: audio enters before the cut or extends past it. Here is the full map, with use cases and common mistakes.",
    date: "2026-11-14",
    readTimeEs: "9 min de lectura",
    readTimeEn: "9 min read",
    imageUrl: "/images/blog/2026-11/edicion/j-cut-l-cut-sonido-cruza-corte.jpg",
    imageCaption: "J-cut: el audio entra antes que la imagen. L-cut: el audio sigue después del corte. Imagen: archivo del autor",
    categoryEs: "Tecnología y Creación",
    categoryEn: "Technology & Creation",
    enableComments: true,
    featured: false,
    breaking: false,
    views: 1,
    location: "La Paz, Bolivia",
    region: "Bolivia"
  },
  {
    id: "1455",
    contentType: "blog",
    slug: "keyframes-easing-animacion-curvas-video",
    publishedAt: "2026-11-14T09:00:00-04:00",
    titleEs: "Keyframes y easing: por qué tus animaciones se ven robóticas y cómo arreglarlo con las curvas",
    titleEn: "Keyframes and easing: why your animations look robotic and how the curves fix it",
    excerptEs: "Un movimiento lineal entre dos keyframes delata al editor amateur en medio segundo. El easing —la aceleración y desaceleración de cada propiedad— es lo que separa el movimiento natural del robótico. Esta guía desarma el graph editor: curvas de posición, escala y opacidad, y cuándo exagerarlas.",
    excerptEn: "A linear movement between two keyframes betrays the amateur editor in half a second. Easing —the acceleration and deceleration of each property— is what separates natural from robotic motion. This guide takes apart the graph editor: position, scale and opacity curves, and when to exaggerate them.",
    date: "2026-11-14",
    readTimeEs: "10 min de lectura",
    readTimeEn: "10 min read",
    imageUrl: "/images/blog/2026-11/edicion/keyframes-easing-animacion-curvas.jpg",
    imageCaption: "Graph editor con curva ease-in-out frente a un movimiento lineal. Imagen: archivo del autor",
    categoryEs: "Tecnología y Creación",
    categoryEn: "Technology & Creation",
    enableComments: true,
    featured: false,
    breaking: false,
    views: 1,
    location: "La Paz, Bolivia",
    region: "Bolivia"
  },
  {
    id: "1456",
    contentType: "blog",
    slug: "speed-ramping-slow-motion-interpolacion-frames",
    publishedAt: "2026-11-14T11:30:00-04:00",
    titleEs: "Speed ramping y cámara lenta: cómo cambiar la velocidad de un plano sin que se vea barato",
    titleEn: "Speed ramping and slow motion: how to change a shot’s speed without making it look cheap",
    excerptEs: "El cambio de velocidad es una de las técnicas más efectivas y más mal ejecutadas del montaje: un slow motion con frames duplicados tiembla, un ramp brusco corta la respiración. Esta guía explica los métodos de interpolación (optical flow, frame blending), cómo construir el ramp con el speed graph y cuándo la cámara lenta es narrativa y cuándo es disfraz.",
    excerptEn: "Speed changes are among editing’s most effective and worst-executed techniques: slow motion with duplicated frames shudders, an abrupt ramp cuts the breath. This guide explains interpolation methods (optical flow, frame blending), how to build the ramp with the speed graph, and when slow motion is narrative and when it is a disguise.",
    date: "2026-11-14",
    readTimeEs: "10 min de lectura",
    readTimeEn: "10 min read",
    imageUrl: "/images/blog/2026-11/edicion/speed-ramping-slow-motion-interpolacion.jpg",
    imageCaption: "Speed graph con transición 0.25x - 1.00x - 4.00x y métodos de interpolación. Imagen: archivo del autor",
    categoryEs: "Tecnología y Creación",
    categoryEn: "Technology & Creation",
    enableComments: true,
    featured: false,
    breaking: false,
    views: 1,
    location: "La Paz, Bolivia",
    region: "Bolivia"
  },
  {
    id: "1457",
    contentType: "blog",
    slug: "organizacion-proyecto-video-proxies-backup-321",
    publishedAt: "2026-11-14T13:00:00-04:00",
    titleEs: "Organiza el proyecto antes de cortar: estructura de carpetas, proxies y la regla 3-2-1 que salva entregas",
    titleEn: "Organize the project before cutting: folder structure, proxies and the 3-2-1 rule that saves deliveries",
    excerptEs: "Ningún editor pierde proyectos por falta de talento: los pierde por desorden. Estructura de carpetas numerada, proxies antes de cortar y respaldos 3-2-1 son la infraestructura invisible de toda entrega a tiempo. Esta guía propone un esqueleto de proyecto que sobrevive a discos llenos, cortes de luz y clientes que cambian el brief en la mitad del trabajo.",
    excerptEn: "No editor loses projects for lack of talent: they lose them to disorder. A numbered folder structure, proxies before cutting and 3-2-1 backups are the invisible infrastructure of every on-time delivery. This guide proposes a project skeleton that survives full disks, power cuts and clients who change the brief halfway through.",
    date: "2026-11-14",
    readTimeEs: "10 min de lectura",
    readTimeEn: "10 min read",
    imageUrl: "/images/blog/2026-11/edicion/organizacion-proyecto-proxies-backup-321.jpg",
    imageCaption: "Estructura de carpetas numerada y esquema de proxies con respaldo 3-2-1. Imagen: archivo del autor",
    categoryEs: "Tecnología y Creación",
    categoryEn: "Technology & Creation",
    enableComments: true,
    featured: false,
    breaking: false,
    views: 1,
    location: "La Paz, Bolivia",
    region: "Bolivia"
  },
  {
    id: "1458",
    contentType: "blog",
    slug: "titulos-motion-graphics-tipografia-en-movimiento",
    publishedAt: "2026-11-14T15:30:00-04:00",
    titleEs: "Títulos y motion graphics: tipografía en movimiento que informa, no que decora",
    titleEn: "Titles and motion graphics: typography in motion that informs, does not decorate",
    excerptEs: "Un título mal diseñado pierde al espectador en el tiempo que tarda en leerse. Reglas de tipografía en pantalla: máximo dos familias tipográficas, 12-20 frames de entrada con easing, cuatro segundos mínimos de lectura, contraste garantizado contra cualquier fondo. Y el principio de todos los motion graphics editoriales: el título informa, no decora.",
    excerptEn: "A badly designed title loses the viewer in the time it takes to be read. Rules of on-screen typography: maximum two type families, 12-20 frame entrance with easing, four second minimum reading time, guaranteed contrast against any background. And the principle of all editorial motion graphics: the title informs, does not decorate.",
    date: "2026-11-14",
    readTimeEs: "9 min de lectura",
    readTimeEn: "9 min read",
    imageUrl: "/images/blog/2026-11/edicion/titulos-motion-graphics-tipografia-pantalla.jpg",
    imageCaption: "Marco de título seguro con jerarquía tipográfica: título, subtítulo y datos. Imagen: archivo del autor",
    categoryEs: "Tecnología y Creación",
    categoryEn: "Technology & Creation",
    enableComments: true,
    featured: false,
    breaking: false,
    views: 1,
    location: "La Paz, Bolivia",
    region: "Bolivia"
  },
  {
    id: "1459",
    contentType: "blog",
    slug: "exportacion-codecs-bitrate-entrega-plataformas",
    publishedAt: "2026-11-14T17:00:00-04:00",
    titleEs: "Exportar bien: codecs, bitrate y recetas de entrega para que lo que editaste sea lo que se ve",
    titleEn: "Export right: codecs, bitrate and delivery recipes so what you edited is what gets seen",
    excerptEs: "Toda la edición, el color y el audio se comprimen en un último clic, y ese clic decide si el trabajo llega como se construyó. Esta guía ordena la exportación: H.264 vs H.265, bitrate por plataforma (12 Mb/s para YouTube 1080p, 8 para Instagram, 50-100 para máster), VBR de dos pasadas, audio AAC a -14 LUFS y la checklist final anti-sorpresa.",
    excerptEn: "All the editing, color and audio compress into one last click, and that click decides whether the work arrives as it was built. This guide organizes export: H.264 vs H.265, bitrate per platform (12 Mb/s for YouTube 1080p, 8 for Instagram, 50-100 for master), two-pass VBR, AAC audio at -14 LUFS and the final anti-surprise checklist.",
    date: "2026-11-14",
    readTimeEs: "11 min de lectura",
    readTimeEn: "11 min read",
    imageUrl: "/images/blog/2026-11/edicion/exportacion-codecs-bitrate-entrega-plataformas.jpg",
    imageCaption: "Barras de bitrate por plataforma y receta estándar de exportación web. Imagen: archivo del autor",
    categoryEs: "Tecnología y Creación",
    categoryEn: "Technology & Creation",
    enableComments: true,
    featured: false,
    breaking: false,
    views: 1,
    location: "La Paz, Bolivia",
    region: "Bolivia"
  },
  {
    id: "1501",
    contentType: "blog",
    slug: "black-friday-2026-fechas-estrategia-compra-filmmakers",
    publishedAt: "2026-11-19T09:00:00-04:00",
    titleEs: "Black Friday 2026: las fechas y el orden de compra",
    titleEn: "Black Friday 2026: the dates and the order to buy",
    excerptEs: "El Black Friday 2026 cae el viernes 27 de noviembre, pero las ofertas serias ya arrancaron el 19. Calendario real, orden de compra y tres errores caros.",
    excerptEn: "Black Friday 2026 falls on Friday, November 27, but the serious deals started on the 19th. The real calendar, the best order to buy in, and three mistakes.",
    date: "2026-11-19",
    dateModified: "2026-11-19T09:00:00-04:00",
    readTimeEs: "11 min de lectura",
    readTimeEn: "10 min read",
    imageUrl: "/images/blog/black-friday-2026/01-fechas-estrategia.webp",
    imageCaption: "Calendario de la campaña Black Friday 2026 con las fechas clave y el orden de compra. Ilustración: archivo del autor",
    categoryEs: "Black Friday",
    categoryEn: "Black Friday",
    enableComments: true,
    featured: false,
    breaking: false,
    views: 1,
    location: "La Paz, Bolivia",
    region: "Bolivia"
  },
  {
    id: "1502",
    contentType: "blog",
    slug: "black-friday-2026-camaras-lentes-ofertas",
    publishedAt: "2026-11-19T10:00:00-04:00",
    titleEs: "Cámaras y lentes: las ofertas de Black Friday 2026",
    titleEn: "Cameras and lenses: the Black Friday 2026 deals",
    excerptEs: "Del 21% del EOS R5 al 25% del Sony 70-350mm: qué cuerpos y qué lentes tienen descuento real en 2026, y por qué la lente suele ganar la cuenta.",
    excerptEn: "From 21% off the EOS R5 to 25% off the Sony 70-350mm: which bodies and lenses are genuinely discounted, and why the lens usually wins the calculation.",
    date: "2026-11-19",
    dateModified: "2026-11-19T10:00:00-04:00",
    readTimeEs: "14 min de lectura",
    readTimeEn: "14 min read",
    imageUrl: "/images/blog/black-friday-2026/02-camaras.webp",
    imageCaption: "Cuerpo de cámara y teleobjetivo en oferta: la categoría donde el descuento se nota más. Ilustración: archivo del autor",
    categoryEs: "Black Friday",
    categoryEn: "Black Friday",
    enableComments: true,
    featured: false,
    breaking: false,
    views: 1,
    location: "La Paz, Bolivia",
    region: "Bolivia"
  },
  {
    id: "1503",
    contentType: "blog",
    slug: "black-friday-2026-drones-dji-osmo-pocket-3",
    publishedAt: "2026-11-19T11:00:00-04:00",
    titleEs: "Drones y cámaras de acción: las ofertas de DJI 2026",
    titleEn: "Drones and action cameras: DJI's 2026 deals",
    excerptEs: "DJI baja hasta un 33% en drones, cardanes y cámaras de acción, y el Osmo Pocket 3 aparece a 373 dólares. Qué combo conviene antes de comprar.",
    excerptEn: "DJI cuts up to 33% across drones, gimbals and action cameras, and the Osmo Pocket 3 appears at $373. Which combo makes sense before buying from Bolivia.",
    date: "2026-11-19",
    dateModified: "2026-11-19T11:00:00-04:00",
    readTimeEs: "10 min de lectura",
    readTimeEn: "10 min read",
    imageUrl: "/images/blog/black-friday-2026/03-drones.webp",
    imageCaption: "Drone con cardán y cámara de mano: las dos compras aéreas y de acción más demandadas de la campaña. Ilustración: archivo del autor",
    categoryEs: "Black Friday",
    categoryEn: "Black Friday",
    enableComments: true,
    featured: false,
    breaking: false,
    views: 1,
    location: "La Paz, Bolivia",
    region: "Bolivia"
  },
  {
    id: "1504",
    contentType: "blog",
    slug: "black-friday-2026-audio-inalambrico-microfonos",
    publishedAt: "2026-11-19T12:00:00-04:00",
    titleEs: "Audio inalámbrico: el upgrade que más rinde en 2026",
    titleEn: "Wireless audio: the upgrade that pays off most in 2026",
    excerptEs: "Si solo vas a comprar una cosa en el Black Friday 2026, que sea el micrófono: el audio roto es el defecto que el espectador detecta. Precio: 149 dólares.",
    excerptEn: "If you only buy one thing in Black Friday 2026, make it the microphone: broken audio is the defect viewers notice and never forgive. Target price: $149.",
    date: "2026-11-19",
    dateModified: "2026-11-19T12:00:00-04:00",
    readTimeEs: "9 min de lectura",
    readTimeEn: "9 min read",
    imageUrl: "/images/blog/black-friday-2026/04-audio.webp",
    imageCaption: "Micrófono inalámbrico y transmisión de señal: la categoría con mejor retorno de la campaña. Ilustración: archivo del autor",
    categoryEs: "Black Friday",
    categoryEn: "Black Friday",
    enableComments: true,
    featured: false,
    breaking: false,
    views: 1,
    location: "La Paz, Bolivia",
    region: "Bolivia"
  },
  {
    id: "1505",
    contentType: "blog",
    slug: "black-friday-2026-software-edicion-davinci-adobe",
    publishedAt: "2026-11-19T13:30:00-04:00",
    titleEs: "Software de edición: DaVinci Resolve y Adobe en oferta",
    titleEn: "Editing software: DaVinci Resolve and Adobe on sale",
    excerptEs: "DaVinci Resolve Studio 21 baja a 236 dólares hasta el 20 de noviembre y Adobe Creative Cloud Pro ofrece hasta un 50%. Qué licencia conviene comprar.",
    excerptEn: "DaVinci Resolve Studio 21 drops to $236 through November 20 and Adobe Creative Cloud Pro is up to 50% off. Which editing license is worth buying this year.",
    date: "2026-11-19",
    dateModified: "2026-11-19T13:30:00-04:00",
    readTimeEs: "11 min de lectura",
    readTimeEn: "11 min read",
    imageUrl: "/images/blog/black-friday-2026/05-software.webp",
    imageCaption: "Línea de tiempo, nodos de color y licencias de edición: el escritorio de postproducción. Ilustración: archivo del autor",
    categoryEs: "Black Friday",
    categoryEn: "Black Friday",
    enableComments: true,
    featured: false,
    breaking: false,
    views: 1,
    location: "La Paz, Bolivia",
    region: "Bolivia"
  },
  {
    id: "1506",
    contentType: "blog",
    slug: "black-friday-2026-almacenamiento-ssd-tarjetas",
    publishedAt: "2026-11-19T15:00:00-04:00",
    titleEs: "Almacenamiento: SSD, CFexpress y tarjetas en oferta",
    titleEn: "Storage: SSDs, CFexpress and memory cards on sale",
    excerptEs: "SanDisk baja el SSD de 2 TB a 359,99 dólares y las tarjetas CFexpress hasta un 42%. La diferencia entre lectura y escritura, y la regla 3-2-1 que no se negocia.",
    excerptEn: "SanDisk drops the 2TB SSD to $359.99 and CFexpress cards by up to 42%. Read versus write speed, and the 3-2-1 backup rule you do not negotiate.",
    date: "2026-11-19",
    dateModified: "2026-11-19T15:00:00-04:00",
    readTimeEs: "13 min de lectura",
    readTimeEn: "12 min read",
    imageUrl: "/images/blog/black-friday-2026/06-almacenamiento.webp",
    imageCaption: "Disco externo y tarjetas de memoria: el hardware que decide si una jornada de rodaje se conserva. Ilustración: archivo del autor",
    categoryEs: "Black Friday",
    categoryEn: "Black Friday",
    enableComments: true,
    featured: false,
    breaking: false,
    views: 1,
    location: "La Paz, Bolivia",
    region: "Bolivia"
  },
  {
    id: "1507",
    contentType: "blog",
    slug: "black-friday-2026-iluminacion-podcast-accesorios",
    publishedAt: "2026-11-19T16:00:00-04:00",
    titleEs: "Luz, podcast y accesorios: las ofertas más visibles",
    titleEn: "Lighting, podcast and accessories: the top deals",
    excerptEs: "SmallRig baja hasta un 40% hasta el 30 de noviembre y Reolink hasta un 50%. Qué comprar en luz, podcast y cámaras fijas para que el resultado cambie.",
    excerptEn: "SmallRig is up to 40% off through November 30 and Reolink up to 50%. What to buy in lighting, podcast and fixed cameras to genuinely change the result.",
    date: "2026-11-19",
    dateModified: "2026-11-19T16:00:00-04:00",
    readTimeEs: "12 min de lectura",
    readTimeEn: "11 min read",
    imageUrl: "/images/blog/black-friday-2026/07-accesorios.webp",
    imageCaption: "Luz continua, soporte y cámara fija: el set mínimo que cambia una toma. Ilustración: archivo del autor",
    categoryEs: "Black Friday",
    categoryEn: "Black Friday",
    enableComments: true,
    featured: false,
    breaking: false,
    views: 1,
    location: "La Paz, Bolivia",
    region: "Bolivia"
  },
  {
    id: "1508",
    contentType: "blog",
    slug: "black-friday-2026-comprar-ofertas-usa-desde-bolivia",
    publishedAt: "2026-11-19T17:00:00-04:00",
    titleEs: "Ofertas de Black Friday desde Bolivia: cómo no perder plata",
    titleEn: "How to buy Black Friday deals from Bolivia and save",
    excerptEs: "El descuento que sobrevive al envío, al impuesto de importación y a la garantía. Tres caminos de compra, precios locales verificados y el calendario en Bolivia.",
    excerptEn: "The discount that survives shipping, import duty and warranty. Three buying routes, verified local prices and the Black Friday deal calendar in Bolivia.",
    date: "2026-11-19",
    dateModified: "2026-11-19T17:00:00-04:00",
    readTimeEs: "12 min de lectura",
    readTimeEn: "12 min read",
    imageUrl: "/images/blog/black-friday-2026/08-bolivia.webp",
    imageCaption: "Precios locales y rutas de compra internacional: la aritmética real del Black Friday en Bolivia. Ilustración: archivo del autor",
    categoryEs: "Black Friday",
    categoryEn: "Black Friday",
    enableComments: true,
    featured: false,
    breaking: false,
    views: 1,
    location: "La Paz, Bolivia",
    region: "Bolivia"
  },
  {
    id: "1509",
    contentType: "blog",
    slug: "black-friday-2026-comprar-equipo-contratar-servicio",
    publishedAt: "2026-11-19T18:00:00-04:00",
    titleEs: "Comprar equipo o contratar: la decisión que más cuesta",
    titleEn: "Buy the gear or hire the service: the costliest decision",
    excerptEs: "Un cuerpo de cámara puede costar más que varios trabajos terminados. Los 16 servicios con precios reales y cuándo conviene comprar equipo y cuándo contratar.",
    excerptEn: "A camera body can cost more than several finished jobs. The 16 services at real prices, plus when it pays to buy gear and when to hire in La Paz.",
    date: "2026-11-19",
    dateModified: "2026-11-19T18:00:00-04:00",
    readTimeEs: "13 min de lectura",
    readTimeEn: "12 min read",
    imageUrl: "/images/blog/black-friday-2026/09-equipo-o-servicio.webp",
    imageCaption: "Equipo propio o servicio contratado: dos rutas con el mismo resultado y costos muy distintos. Ilustración: archivo del autor",
    categoryEs: "Black Friday",
    categoryEn: "Black Friday",
    enableComments: true,
    featured: false,
    breaking: false,
    views: 1,
    location: "La Paz, Bolivia",
    region: "Bolivia"
  },
  {
    id: "1510",
    contentType: "blog",
    slug: "black-friday-2026-cyber-monday-prime-day-calendario",
    publishedAt: "2026-11-19T19:30:00-04:00",
    titleEs: "Black Friday, Cyber Monday y Prime Day: el calendario 2026",
    titleEn: "Black Friday, Cyber Monday and Prime Day: the 2026 calendar",
    excerptEs: "La campaña no empieza el 27 de noviembre: empezó el 12 y termina el 2 de diciembre. El calendario real, con las fechas verificadas y el plan día por día.",
    excerptEn: "The campaign does not start on November 27: it started on the 12th and ends on December 2. The real calendar, with verified dates and a day-by-day plan.",
    date: "2026-11-19",
    dateModified: "2026-11-19T19:30:00-04:00",
    readTimeEs: "13 min de lectura",
    readTimeEn: "12 min read",
    imageUrl: "/images/blog/black-friday-2026/10-calendario.webp",
    imageCaption: "Línea de tiempo de la campaña: del 6 de octubre al 2 de diciembre de 2026. Ilustración: archivo del autor",
    categoryEs: "Black Friday",
    categoryEn: "Black Friday",
    enableComments: true,
    featured: false,
    breaking: false,
    views: 1,
    location: "La Paz, Bolivia",
    region: "Bolivia"
  },
  {
    id: "1511",
    contentType: "blog",
    slug: "motion-graphics-con-agentes-ia-guia-inicio",
    publishedAt: "2026-11-21T08:00:00-04:00",
    titleEs: "Motion graphics con agentes de IA: por dónde empezar",
    titleEn: "Motion graphics with AI agents: where to start",
    excerptEs: "Un agente de IA no anima por arte de magia: traduce una intención en capas, keyframes y una exportación. Esta guía explica qué puede hacer hoy, qué…",
    excerptEn: "An AI agent does not animate by magic: it translates an intention into layers, keyframes and an export. This guide explains what it can do today, which tools…",
    date: "2026-11-21",
    dateModified: "2026-11-21T08:00:00-04:00",
    readTimeEs: "9 min de lectura",
    readTimeEn: "9 min read",
    imageUrl: "/images/blog/tutoriales-ia-2026/artcraft-estudio-ia-guia-completa.jpg",
    imageCaption: "El estudio de herramientas creativas de ArtCraft: el entorno donde el agente y la persona comparten la misma timeline. Ilustración: archivo del autor",
    categoryEs: "Tutoriales",
    categoryEn: "Tutorials",
    enableComments: true,
    featured: false,
    breaking: false,
    views: 1,
    location: "La Paz, Bolivia",
    region: "Bolivia"
  },
  {
    id: "1512",
    contentType: "blog",
    slug: "brief-guion-motion-graphics-agente-ia",
    publishedAt: "2026-11-21T09:00:00-04:00",
    titleEs: "Del brief al guion: cómo instruir a un agente de IA para animar",
    titleEn: "From brief to script: how to instruct an AI agent to animate",
    excerptEs: "La calidad de un motion graphics se decide antes de animar: en el brief. Este tutorial convierte una idea suelta en una especificación de siete campos que…",
    excerptEn: "The quality of a motion graphic is decided before animating: in the brief. This tutorial turns a loose idea into a seven-field specification that any AI…",
    date: "2026-11-21",
    dateModified: "2026-11-21T09:00:00-04:00",
    readTimeEs: "9 min de lectura",
    readTimeEn: "9 min read",
    imageUrl: "/images/blog/tutoriales-ia-2026/vectorcraft-designcraft-storyboards-graficos-ia.jpg",
    imageCaption: "Una retícula clara convierte una idea en instrucciones medibles para el agente. Ilustración: archivo del autor",
    categoryEs: "Tutoriales",
    categoryEn: "Tutorials",
    enableComments: true,
    featured: false,
    breaking: false,
    views: 1,
    location: "La Paz, Bolivia",
    region: "Bolivia"
  },
  {
    id: "1513",
    contentType: "blog",
    slug: "storyboard-automatico-agente-ia-anicraft",
    publishedAt: "2026-11-21T10:00:00-04:00",
    titleEs: "Storyboard automático con IA: de 12 viñetas a una escena animada",
    titleEn: "Automatic storyboard with AI: from 12 thumbnails to an animated scene",
    excerptEs: "Un storyboard es un contrato entre dirección y ejecución. En este tutorial pedimos a un agente de IA doce viñetas, las ordenamos por intención narrativa y…",
    excerptEn: "A storyboard is a contract between direction and execution. In this tutorial we ask an AI agent for twelve thumbnails, order them by narrative intent and…",
    date: "2026-11-21",
    dateModified: "2026-11-21T10:00:00-04:00",
    readTimeEs: "9 min de lectura",
    readTimeEn: "9 min read",
    imageUrl: "/images/blog/tutoriales-ia-2026/artcraft-canvas-2d-editor-3d-componer-escenas.jpg",
    imageCaption: "Componer escenas en el canvas 2D/3D: cada viñeta del storyboard se convierte en una capa editable. Ilustración: archivo del autor",
    categoryEs: "Tutoriales",
    categoryEn: "Tutorials",
    enableComments: true,
    featured: false,
    breaking: false,
    views: 1,
    location: "La Paz, Bolivia",
    region: "Bolivia"
  },
  {
    id: "1514",
    contentType: "blog",
    slug: "keyframes-easing-agentes-ia-anicraft",
    publishedAt: "2026-11-21T11:00:00-04:00",
    titleEs: "Keyframes y easing con agentes de IA: curvas que se sienten humanas",
    titleEn: "Keyframes and easing with AI agents: curves that feel human",
    excerptEs: "Casi toda animación casera se mueve como un ascensor: arranca a velocidad máxima y frena en seco. Un agente de IA puede insertar keyframes por ti, pero…",
    excerptEn: "Almost every homemade animation moves like an elevator: it starts at full speed and stops abruptly. An AI agent can insert keyframes for you, but choosing…",
    date: "2026-11-21",
    dateModified: "2026-11-21T11:00:00-04:00",
    readTimeEs: "9 min de lectura",
    readTimeEn: "9 min read",
    imageUrl: "/images/blog/2026-11/edicion/keyframes-easing-animacion-curvas.jpg",
    imageCaption: "El editor de curvas revela la diferencia entre un movimiento lineal y uno con ease-in-out. Imagen: archivo del autor",
    categoryEs: "Tutoriales",
    categoryEn: "Tutorials",
    enableComments: true,
    featured: false,
    breaking: false,
    views: 1,
    location: "La Paz, Bolivia",
    region: "Bolivia"
  },
  {
    id: "1515",
    contentType: "blog",
    slug: "titulos-motion-graphics-inteligencia-artificial",
    publishedAt: "2026-11-21T12:00:00-04:00",
    titleEs: "Títulos animados con IA: tipografía que respira, sin plantillas",
    titleEn: "Animated titles with AI: typography that breathes, no templates",
    excerptEs: "El título es lo que el espectador recuerda de un motion graphics de ocho segundos. Este tutorial muestra cómo pedirle a un agente de IA una jerarquía…",
    excerptEn: "The title is what viewers remember from an eight-second motion graphic. This tutorial shows how to ask an AI agent for clear typographic hierarchy, animate…",
    date: "2026-11-21",
    dateModified: "2026-11-21T12:00:00-04:00",
    readTimeEs: "9 min de lectura",
    readTimeEn: "9 min read",
    imageUrl: "/images/blog/2026-11/edicion/titulos-motion-graphics-tipografia-pantalla.jpg",
    imageCaption: "La tipografía en pantalla necesita jerarquía y área segura antes que efectos. Imagen: archivo del autor",
    categoryEs: "Tutoriales",
    categoryEn: "Tutorials",
    enableComments: true,
    featured: false,
    breaking: false,
    views: 1,
    location: "La Paz, Bolivia",
    region: "Bolivia"
  },
  {
    id: "1516",
    contentType: "blog",
    slug: "vfx-composicion-agente-ia-effectcraft",
    publishedAt: "2026-11-21T13:00:00-04:00",
    titleEs: "VFX y composición con agentes de IA: capas, máscaras y limpieza",
    titleEn: "VFX and compositing with AI agents: layers, masks and cleanup",
    excerptEs: "Los modelos de IA generan elementos espectaculares, pero la composición es la que decide si parecen parte de la escena. Este tutorial explica cómo pedirle a…",
    excerptEn: "AI models generate spectacular elements, but compositing decides whether they look part of the scene. This tutorial explains how to ask an agent to clean…",
    date: "2026-11-21",
    dateModified: "2026-11-21T13:00:00-04:00",
    readTimeEs: "9 min de lectura",
    readTimeEn: "9 min read",
    imageUrl: "/images/blog/tutoriales-ia-2026/effectcraft-motion-graphics-vfx-clon-after-effects.jpg",
    imageCaption: "Composición y efectos en un entorno tipo After Effects: capas, máscaras y corrección de color. Ilustración: archivo del autor",
    categoryEs: "Tutoriales",
    categoryEn: "Tutorials",
    enableComments: true,
    featured: false,
    breaking: false,
    views: 1,
    location: "La Paz, Bolivia",
    region: "Bolivia"
  },
  {
    id: "1517",
    contentType: "blog",
    slug: "secuencia-video-agente-ia-filmcraft",
    publishedAt: "2026-11-21T14:00:00-04:00",
    titleEs: "Ensamblar la secuencia con un agente de IA en FilmCraft",
    titleEn: "Assembling the sequence with an AI agent in FilmCraft",
    excerptEs: "Animar cada plano por separado es solo la mitad del trabajo. Este tutorial muestra cómo pedirle a un agente de IA que monte la secuencia en FilmCraft,…",
    excerptEn: "Animating each shot separately is only half the work. This tutorial shows how to ask an AI agent to assemble the sequence in FilmCraft, place graphics with…",
    date: "2026-11-21",
    dateModified: "2026-11-21T14:00:00-04:00",
    readTimeEs: "9 min de lectura",
    readTimeEn: "9 min read",
    imageUrl: "/images/blog/tutoriales-ia-2026/filmcraft-editor-video-clon-premiere-gratis.jpg",
    imageCaption: "Ensamblar planos y gráficos en una secuencia con agentes: la timeline como centro de trabajo. Ilustración: archivo del autor",
    categoryEs: "Tutoriales",
    categoryEn: "Tutorials",
    enableComments: true,
    featured: false,
    breaking: false,
    views: 1,
    location: "La Paz, Bolivia",
    region: "Bolivia"
  },
  {
    id: "1518",
    contentType: "blog",
    slug: "audio-ritmo-motion-graphics-ia",
    publishedAt: "2026-11-21T15:00:00-04:00",
    titleEs: "Audio y ritmo en motion graphics: sincronizar con IA sin perder el beat",
    titleEn: "Audio and rhythm in motion graphics: sync with AI without losing the beat",
    excerptEs: "Un motion graphics se siente bien cuando respira con el audio. Este tutorial explica cómo pedirle a un agente de IA que detecte los golpes de la pista, ancle…",
    excerptEn: "A motion graphic feels right when it breathes with the audio. This tutorial explains how to ask an AI agent to detect beats, anchor keyframes to those points…",
    date: "2026-11-21",
    dateModified: "2026-11-21T15:00:00-04:00",
    readTimeEs: "9 min de lectura",
    readTimeEn: "9 min read",
    imageUrl: "/images/blog/2026-11/edicion/audio-mezcla-eq-compresion-loudness.jpg",
    imageCaption: "La mezcla y la curva de loudness son la referencia para sincronizar la animación. Imagen: archivo del autor",
    categoryEs: "Tutoriales",
    categoryEn: "Tutorials",
    enableComments: true,
    featured: false,
    breaking: false,
    views: 1,
    location: "La Paz, Bolivia",
    region: "Bolivia"
  },
  {
    id: "1519",
    contentType: "blog",
    slug: "video-generativo-motion-higgsfield-seedance-veo",
    publishedAt: "2026-11-21T16:00:00-04:00",
    titleEs: "Video generativo para motion: Higgsfield, Seedance, Kling o Veo",
    titleEn: "Generative video for motion: Higgsfield, Seedance, Kling or Veo",
    excerptEs: "Los modelos de video ya producen planos completos a partir de una frase. Pero elegir el modelo equivocado, o pedir un plano de ocho segundos sin control de…",
    excerptEn: "Video models already produce full shots from a sentence. But choosing the wrong model, or asking for an eight-second shot without camera control, ends in…",
    date: "2026-11-21",
    dateModified: "2026-11-21T16:00:00-04:00",
    readTimeEs: "9 min de lectura",
    readTimeEn: "9 min read",
    imageUrl: "/images/blog/tutoriales-ia-2026/higgsfield-seedance-kling-veo-generacion-video.jpg",
    imageCaption: "Generación de video con modelos de IA: útil para planos imposibles, no para sustituir la edición. Ilustración: archivo del autor",
    categoryEs: "Tutoriales",
    categoryEn: "Tutorials",
    enableComments: true,
    featured: false,
    breaking: false,
    views: 1,
    location: "La Paz, Bolivia",
    region: "Bolivia"
  },
  {
    id: "1520",
    contentType: "blog",
    slug: "exportar-qa-motion-graphics-ia-plataformas",
    publishedAt: "2026-11-21T17:00:00-04:00",
    titleEs: "Exportar y revisar motion graphics con IA: formatos, QA y publicación",
    titleEn: "Exporting and reviewing AI motion graphics: formats, QA and publishing",
    excerptEs: "El motion puede ser excelente y aún así llegar al cliente con bandas, audio desincronizado o un GIF de 40 MB. Este último tutorial de la serie cierra el…",
    excerptEn: "The motion can be excellent and still reach the client with banding, out-of-sync audio or a 40 MB GIF. This final tutorial in the series closes the process:…",
    date: "2026-11-21",
    dateModified: "2026-11-21T17:00:00-04:00",
    readTimeEs: "9 min de lectura",
    readTimeEn: "9 min read",
    imageUrl: "/images/blog/2026-11/edicion/exportacion-codecs-bitrate-entrega-plataformas.jpg",
    imageCaption: "Codecs, bitrate y formatos de entrega: el último 10 % que decide si el trabajo se ve profesional. Imagen: archivo del autor",
    categoryEs: "Tutoriales",
    categoryEn: "Tutorials",
    enableComments: true,
    featured: false,
    breaking: false,
    views: 1,
    location: "La Paz, Bolivia",
    region: "Bolivia"
  },
  {
    id: "1440",
    contentType: "analysis",
    slug: "guia-certificado-domicilio-bolivia-2026",
    titleEs: "Certificado de domicilio en Bolivia 2026: guía y costo",
    titleEn: "Proof of address in Bolivia 2026: requirements and cost",
    excerptEs: "Cómo sacar el certificado de domicilio en Bolivia en 2026: requisitos, documentos, costo, vigencia y paso a paso en la subalcaldía o junta vecinal.",
    excerptEn: "How to get a proof of address certificate in Bolivia in 2026: requirements, documents, cost, validity and step-by-step at the sub-mayor's office.",
    date: "2026-11-22",
    readTimeEs: "9 min de lectura",
    readTimeEn: "9 min read",
    imageUrl: "/images/portadas/GUIA_CERTIFICADO_DOMICILIO_BOLIVIA_2026.WEBP",
    imageCaption: "Portada original de la guía: freddydev.net",
    categoryEs: "Guías y Trámites",
    categoryEn: "Guides & Procedures",
    enableComments: true,
    featured: false,
    views: 1,
    location: "La Paz, Bolivia",
    region: "Bolivia"
  },
  {
    id: "1441",
    contentType: "analysis",
    slug: "guia-renovacion-licencia-conducir-bolivia-2026",
    titleEs: "Renovar Licencia de Conducir Bolivia 2026: Costo, Requisitos y Turno SEGIP",
    titleEn: "Renew Your Driver's License in Bolivia 2026: Cost, Requirements and SEGIP Appointment",
    excerptEs: "Renueva tu licencia de conducir en Bolivia 2026: costo por categoría (Bs 80 a Bs 225), requisitos, exámenes médicos y psicológicos, cómo sacar turno en SEGIP y plazos de entrega. Todo en menos de 10 min.",
    excerptEn: "Renew your Bolivian driver's license in 2026: requirements, cost by category, medical and psychological tests, SEGIP appointment and deadlines.",
    date: "2026-11-22",
    readTimeEs: "9 min de lectura",
    readTimeEn: "9 min read",
    imageUrl: "/images/portadas/GUIA_RENOVACION_LICENCIA_CONDUCIR_BOLIVIA_2026.WEBP",
    imageCaption: "Portada original de la guía: freddydev.net",
    categoryEs: "Guías y Trámites",
    categoryEn: "Guides & Procedures",
    enableComments: true,
    featured: false,
    views: 1,
    location: "La Paz, Bolivia",
    region: "Bolivia"
  },
  {
    id: "1442",
    contentType: "analysis",
    slug: "guia-duplicado-cedula-identidad-bolivia-2026",
    titleEs: "Duplicado de Cédula de Identidad Bolivia 2026: Requisitos, Costo y SEGIP",
    titleEn: "Duplicate ID Card Bolivia 2026: Requirements, Cost and SEGIP",
    excerptEs: "¿Perdiste o te robaron la cédula? Tramita el duplicado en SEGIP Bolivia 2026: documentos a llevar, costo (Bs 17 único), tiempo de entrega y oficina en La Paz.",
    excerptEn: "Lost or stolen ID: see how to apply for a duplicate or replacement at SEGIP in 2026, which documents to bring, how much it costs and how long it takes.",
    date: "2026-11-22",
    readTimeEs: "8 min de lectura",
    readTimeEn: "8 min read",
    imageUrl: "/images/portadas/GUIA_DUPLICADO_CEDULA_IDENTIDAD_BOLIVIA_2026.WEBP",
    imageCaption: "Portada original de la guía: freddydev.net",
    categoryEs: "Guías y Trámites",
    categoryEn: "Guides & Procedures",
    enableComments: true,
    featured: false,
    views: 1,
    location: "La Paz, Bolivia",
    region: "Bolivia"
  },
  {
    id: "1443",
    contentType: "analysis",
    slug: "guia-certificado-solteria-bolivia-2026",
    titleEs: "Certificado de soltería en Bolivia 2026: requisitos y costo",
    titleEn: "Single status certificate in Bolivia 2026: requirements",
    excerptEs: "Qué es, para qué sirve y cómo sacar el certificado de soltería o libertad de estado civil en SERECÍ 2026: requisitos, costo, vigencia y paso a paso.",
    excerptEn: "What it is, what it is for and how to get a single status certificate at SERECÍ in 2026: requirements, cost, validity and step-by-step process.",
    date: "2026-11-22",
    readTimeEs: "8 min de lectura",
    readTimeEn: "8 min read",
    imageUrl: "/images/portadas/GUIA_CERTIFICADO_SOLTERIA_BOLIVIA_2026.WEBP",
    imageCaption: "Portada original de la guía: freddydev.net",
    categoryEs: "Guías y Trámites",
    categoryEn: "Guides & Procedures",
    enableComments: true,
    featured: false,
    views: 1,
    location: "La Paz, Bolivia",
    region: "Bolivia"
  },
  {
    id: "1444",
    contentType: "analysis",
    slug: "guia-poder-notarial-bolivia-2026",
    titleEs: "Poder notarial en Bolivia 2026: tipos, requisitos y costo",
    titleEn: "Power of attorney in Bolivia 2026: types, requirements, cost",
    excerptEs: "Cómo otorgar un poder notarial en Bolivia 2026: tipos de poder, cuándo necesita testigos, costo notarial, revocatoria y qué hacer si estás en el exterior.",
    excerptEn: "How to grant a power of attorney in Bolivia in 2026: types of powers, when witnesses are required, notary costs, revocation and what to do from abroad.",
    date: "2026-11-22",
    readTimeEs: "10 min de lectura",
    readTimeEn: "10 min read",
    imageUrl: "/images/portadas/GUIA_PODER_NOTARIAL_BOLIVIA_2026.WEBP",
    imageCaption: "Portada original de la guía: freddydev.net",
    categoryEs: "Guías y Trámites",
    categoryEn: "Guides & Procedures",
    enableComments: true,
    featured: false,
    views: 1,
    location: "La Paz, Bolivia",
    region: "Bolivia"
  },
  {
    id: "1445",
    contentType: "analysis",
    slug: "guia-legalizacion-documentos-bolivia-2026",
    titleEs: "Legalización de documentos en Bolivia 2026: pasos y costos",
    titleEn: "Document legalization in Bolivia 2026: steps and costs",
    excerptEs: "Guía para legalizar o apostillar documentos bolivianos en 2026: notaría, Cancillería, requisitos, costos y diferencias entre apostilla y legalización.",
    excerptEn: "How to legalize or apostille Bolivian documents in 2026: notary, Foreign Ministry, requirements, costs and the difference between both procedures.",
    date: "2026-11-22",
    readTimeEs: "10 min de lectura",
    readTimeEn: "10 min read",
    imageUrl: "/images/portadas/GUIA_LEGALIZACION_DOCUMENTOS_BOLIVIA_2026.WEBP",
    imageCaption: "Portada original de la guía: freddydev.net",
    categoryEs: "Guías y Trámites",
    categoryEn: "Guides & Procedures",
    enableComments: true,
    featured: false,
    views: 1,
    location: "La Paz, Bolivia",
    region: "Bolivia"
  },
  {
    id: "1446",
    contentType: "analysis",
    slug: "guia-inscripcion-nacimiento-tardio-sereci-2026",
    titleEs: "Registro tardío de nacimiento en Bolivia 2026: requisitos",
    titleEn: "Late birth registration in Bolivia 2026: requirements",
    excerptEs: "Cómo inscribir un nacimiento fuera de plazo en SERECÍ 2026: requisitos, testigos, documentos, costo y paso a paso para obtener la partida de nacimiento.",
    excerptEn: "How to register a birth after the legal deadline at SERECÍ in 2026: requirements, witnesses, documents, cost and step-by-step to get the birth record.",
    date: "2026-11-22",
    readTimeEs: "9 min de lectura",
    readTimeEn: "9 min read",
    imageUrl: "/images/portadas/GUIA_INSCRIPCION_NACIMIENTO_TARDIO_SERECI_2026.WEBP",
    imageCaption: "Portada original de la guía: freddydev.net",
    categoryEs: "Guías y Trámites",
    categoryEn: "Guides & Procedures",
    enableComments: true,
    featured: false,
    views: 1,
    location: "La Paz, Bolivia",
    region: "Bolivia"
  },
  {
    id: "1447",
    contentType: "analysis",
    slug: "guia-pension-viudez-bolivia-2026",
    titleEs: "Pensión de viudez en Bolivia 2026: requisitos y trámite",
    titleEn: "Widow's pension in Bolivia 2026: requirements and process",
    excerptEs: "Cómo solicitar la pensión de viudez en la Gestora en 2026: requisitos, documentos, monto, duración y paso a paso para cobrar la prestación mes a mes.",
    excerptEn: "How to apply for a widow's pension at the Gestora in 2026: requirements, documents, amount, duration and step-by-step to receive the benefit.",
    date: "2026-11-22",
    readTimeEs: "10 min de lectura",
    readTimeEn: "10 min read",
    imageUrl: "/images/portadas/GUIA_PENSION_VIUDEZ_BOLIVIA_2026.WEBP",
    imageCaption: "Portada original de la guía: freddydev.net",
    categoryEs: "Guías y Trámites",
    categoryEn: "Guides & Procedures",
    enableComments: true,
    featured: false,
    views: 1,
    location: "La Paz, Bolivia",
    region: "Bolivia"
  },
  {
    id: "1448",
    contentType: "analysis",
    slug: "guia-pension-invalidez-bolivia-2026",
    titleEs: "Pensión de invalidez en Bolivia 2026: requisitos y trámite",
    titleEn: "Disability pension in Bolivia 2026: requirements and process",
    excerptEs: "Pensión de invalidez en Bolivia 2026: cómo obtener la calificación, requisitos médicos, aportes, documentos y paso a paso en la Gestora Pública.",
    excerptEn: "Disability pension in Bolivia 2026: how to get the medical qualification, requirements, contributions, documents and step-by-step at the Gestora.",
    date: "2026-11-22",
    readTimeEs: "10 min de lectura",
    readTimeEn: "10 min read",
    imageUrl: "/images/portadas/GUIA_PENSION_INVALIDEZ_BOLIVIA_2026.WEBP",
    imageCaption: "Portada original de la guía: freddydev.net",
    categoryEs: "Guías y Trámites",
    categoryEn: "Guides & Procedures",
    enableComments: true,
    featured: false,
    views: 1,
    location: "La Paz, Bolivia",
    region: "Bolivia"
  },
  {
    id: "1449",
    contentType: "analysis",
    slug: "guia-pasaporte-menor-edad-bolivia-2026",
    titleEs: "Pasaporte para Menores de Edad Bolivia 2026: Requisitos y Costo SEGIP",
    titleEn: "Passport for Minors in Bolivia 2026: Requirements and SEGIP Cost",
    excerptEs: "Pasaporte de menor en Bolivia 2026: autorización de ambos padres, documentos, costo oficial, vigencia y paso a paso en SEGIP. Trámite completo paso a paso.",
    excerptEn: "How to get a passport for a minor in Bolivia in 2026: authorization from both parents, documents, cost, validity and the step-by-step at SEGIP.",
    date: "2026-11-22",
    readTimeEs: "9 min de lectura",
    readTimeEn: "9 min read",
    imageUrl: "/images/portadas/GUIA_PASAPORTE_MENOR_EDAD_BOLIVIA_2026.WEBP",
    imageCaption: "Portada original de la guía: freddydev.net",
    categoryEs: "Guías y Trámites",
    categoryEn: "Guides & Procedures",
    enableComments: true,
    featured: false,
    views: 1,
    location: "La Paz, Bolivia",
    region: "Bolivia"
  },
  {
    id: "1521",
    contentType: "analysis",
    slug: "ciudadania-digital-bolivia-2026-registro-usos",
    titleEs: "Ciudadanía Digital Bolivia 2026: registro y usos",
    titleEn: "Digital Citizenship Bolivia 2026: registration and uses",
    excerptEs: "Cómo registrarte en Ciudadanía Digital Bolivia 2026: pre-registro en línea, finalización virtual o presencial, costo, requisitos y trámites disponibles.",
    excerptEn: "How to register for Digital Citizenship Bolivia 2026: online pre-registration, virtual or in-person completion, cost, requirements and services.",
    date: "2026-11-22",
    readTimeEs: "10 min de lectura",
    readTimeEn: "10 min read",
    imageUrl: "/images/portadas/CIUDADANIA_DIGITAL_BOLIVIA_2026.WEBP",
    imageCaption: "Portada original de la guía: freddydev.net",
    categoryEs: "Guías y Trámites",
    categoryEn: "Guides & Procedures",
    enableComments: true,
    featured: false,
    views: 1,
    location: "La Paz, Bolivia",
    region: "Bolivia"
  },
  {
    id: "1522",
    contentType: "analysis",
    slug: "segip-digital-cajero-ventanilla-bolivia-2026",
    titleEs: "Cédula digital y reposición física SEGIP Bolivia 2026",
    titleEn: "SEGIP digital ID and physical replacement Bolivia 2026",
    excerptEs: "Dos servicios distintos: cédula digital en la app (Bs 20, 2 años) y reposición física (Bs 17 en ventanilla, Bs 50 en cajero, app con monto pendiente).",
    excerptEn: "Two different services: digital ID in the app (Bs 20, 2 years) and physical replacement (Bs 17 at the counter, Bs 50 at the kiosk, app amount pending).",
    date: "2026-11-22",
    readTimeEs: "10 min de lectura",
    readTimeEn: "10 min read",
    imageUrl: "/images/portadas/SEGIP_DIGITAL_CAJERO_VENTANILLA_2026.WEBP",
    imageCaption: "Portada original de la guía: freddydev.net",
    categoryEs: "Guías y Trámites",
    categoryEn: "Guides & Procedures",
    enableComments: true,
    featured: false,
    views: 1,
    location: "La Paz, Bolivia",
    region: "Bolivia"
  },
  {
    id: "1523",
    contentType: "analysis",
    slug: "tranca-cero-bolivia-2026-sin-fotocopias",
    titleEs: "Tranca Cero Bolivia 2026: qué ya no piden",
    titleEn: "Tranca Cero Bolivia 2026: no more ID photocopies",
    excerptEs: "Tranca Cero en Bolivia 2026: el DS 5595 prohíbe la fotocopia de cédula y el certificado de nacimiento salvo filiación. Cómo reportar una tranca.",
    excerptEn: "Tranca Cero in Bolivia 2026: Supreme Decree 5595 bans ID photocopies and birth certificates except for parentage. How to report a bureaucratic barrier.",
    date: "2026-11-22",
    readTimeEs: "10 min de lectura",
    readTimeEn: "10 min read",
    imageUrl: "/images/portadas/TRANCA_CERO_BOLIVIA_2026.WEBP",
    imageCaption: "Portada original de la guía: freddydev.net",
    categoryEs: "Guías y Trámites",
    categoryEn: "Guides & Procedures",
    enableComments: true,
    featured: false,
    views: 1,
    location: "La Paz, Bolivia",
    region: "Bolivia"
  },
  {
    id: "1524",
    contentType: "analysis",
    slug: "firma-digital-bolivia-2026-certificado-agetic-token",
    titleEs: "Firma digital Bolivia 2026: certificado AGETIC y token",
    titleEn: "Digital signature Bolivia 2026: AGETIC certificate and token",
    excerptEs: "Desde enero 2026 la firma digital la emite AGETIC, no ADSIB. Certificado Bs 70 al año, token Bs 175: requisitos, pasos y cómo verificarlo en Bolivia.",
    excerptEn: "Since January 2026 digital signatures are issued by AGETIC, not ADSIB. Certificate Bs 70 per year, token Bs 175: requirements, steps and verification.",
    date: "2026-11-22",
    readTimeEs: "10 min de lectura",
    readTimeEn: "10 min read",
    imageUrl: "/images/portadas/FIRMA_DIGITAL_AGETIC_BOLIVIA_2026.WEBP",
    imageCaption: "Portada original de la guía: freddydev.net",
    categoryEs: "Guías y Trámites",
    categoryEn: "Guides & Procedures",
    enableComments: true,
    featured: false,
    views: 1,
    location: "La Paz, Bolivia",
    region: "Bolivia"
  },
  {
    id: "1525",
    contentType: "analysis",
    slug: "reporta-tu-tranca-bolivia-2026",
    titleEs: "Reporta Tu Tranca Bolivia 2026: cómo denunciar trabas", titleEn: "Reporta Tu Tranca Bolivia 2026: how to report red tape",
    excerptEs: "Cómo usar Reporta Tu Tranca, el canal oficial del DS 5595, para denunciar fotocopias y requisitos innecesarios: pasos, protección y dictamen vinculante.", excerptEn: "How to use Reporta Tu Tranca, the official DS 5595 channel, to report ID photocopies and unnecessary requirements: steps, protection and binding ruling.",
    date: "2026-11-25", readTimeEs: "9 min de lectura", readTimeEn: "9 min read",
    imageUrl: "/images/portadas/REPORTA_TU_TRANCA_BOLIVIA_2026.WEBP", imageCaption: "Portada original de la guía: freddydev.net",
    categoryEs: "Guías y Trámites", categoryEn: "Guides & Procedures",
    enableComments: true, featured: false, views: 1,
    location: "La Paz, Bolivia", region: "Bolivia"
  },
  {
    id: "1526",
    contentType: "analysis",
    slug: "certificaciones-sin-online-bolivia-2026",
    titleEs: "Certificaciones del SIN en línea Bolivia 2026: RNC y NIT", titleEn: "SIN online certificates Bolivia 2026: RNC and NIT",
    excerptEs: "Cómo obtener en línea la Certificación de Registro en el RNC y la de No Tenencia de NIT: gratis, con código QR y envío al correo, sin filas.", excerptEn: "How to get the RNC Registration Certificate and the No-NIT Certificate online in Bolivia: free, with a QR code and email delivery, no queues.",
    date: "2026-11-25", readTimeEs: "9 min de lectura", readTimeEn: "9 min read",
    imageUrl: "/images/portadas/CERTIFICACIONES_SIN_BOLIVIA_2026.WEBP", imageCaption: "Portada original de la guía: freddydev.net",
    categoryEs: "Guías y Trámites", categoryEn: "Guides & Procedures",
    enableComments: true, featured: false, views: 1,
    location: "La Paz, Bolivia", region: "Bolivia"
  },
  {
    id: "1527",
    contentType: "analysis",
    slug: "declaracion-jurada-bienes-rentas-online-bolivia-2026",
    titleEs: "Declaración Jurada de Bienes en línea Bolivia 2026", titleEn: "Online asset declaration Bolivia 2026: DJBR guide",
    excerptEs: "Quiénes deben presentar la DJBR, cada cuánto hacerlo y cómo enviarla en línea con Ciudadanía Digital: requisitos, plazos y fuentes oficiales.", excerptEn: "Who must file Bolivia's asset declaration, how often and how to submit it online with Digital Citizenship: requirements, deadlines and sources.",
    date: "2026-11-25", readTimeEs: "10 min de lectura", readTimeEn: "10 min read",
    imageUrl: "/images/portadas/DECLARACION_JURADA_BIENES_BOLIVIA_2026.WEBP", imageCaption: "Portada original de la guía: freddydev.net",
    categoryEs: "Guías y Trámites", categoryEn: "Guides & Procedures",
    enableComments: true, featured: false, views: 1,
    location: "La Paz, Bolivia", region: "Bolivia"
  },
  {
    id: "1528",
    contentType: "blog",
    slug: "black-friday-gaming-2026-como-aprovechar-descuentos",
    titleEs: "Black Friday gaming 2026: detecta descuentos reales", titleEn: "Black Friday gaming 2026: spot real discounts",
    excerptEs: "Cómo distinguir una rebaja real de una inflada en Black Friday gamer: precio del fabricante, garantía en Bolivia y tres preguntas al vendedor.", excerptEn: "How to tell a real Black Friday gaming discount from an inflated markdown: manufacturer price, warranty in Bolivia and three questions for the seller.",
    date: "2026-11-28", readTimeEs: "4 min de lectura", readTimeEn: "4 min read",
    imageUrl: "/images/blog/2026-11/gaming/BLACK_FRIDAY_GAMING_2026.WEBP", imageCaption: "Portada original del artículo: freddydev.net",
    categoryEs: "Tecnología y Creación", categoryEn: "Technology & Creation",
    enableComments: true, featured: false, views: 1,
    location: "La Paz, Bolivia", region: "Bolivia"
  },
  {
    id: "1529",
    contentType: "blog",
    slug: "perifericos-gamer-black-friday-2026-teclado-mouse-headset",
    titleEs: "Periféricos gamer en Black Friday 2026: qué mirar antes de pagar", titleEn: "Gaming peripherals on Black Friday 2026: what to check before paying",
    excerptEs: "Mouse, teclado y audífono gamer en Black Friday: qué especificaciones importan, con modelos de Razer y SteelSeries y datos de sus fichas oficiales.", excerptEn: "Mouse, keyboard and gaming headset on Black Friday: which specs matter, with Razer and SteelSeries models from their official product pages.",
    date: "2026-11-28", readTimeEs: "4 min de lectura", readTimeEn: "4 min read",
    imageUrl: "/images/blog/2026-11/gaming/PERIFERICOS_GAMER_2026.WEBP", imageCaption: "Portada original del artículo: freddydev.net",
    categoryEs: "Tecnología y Creación", categoryEn: "Technology & Creation",
    enableComments: true, featured: false, views: 1,
    location: "La Paz, Bolivia", region: "Bolivia"
  },
  {
    id: "1530",
    contentType: "blog",
    slug: "consolas-pc-gaming-black-friday-2026-donde-comprar",
    titleEs: "Consolas y portátiles gaming en Black Friday 2026", titleEn: "Consoles and gaming laptops on Black Friday 2026",
    excerptEs: "Consolas y portátiles gaming en Black Friday 2026: cómo calcular el costo final con envío, impuestos y garantía antes de pagar desde Bolivia.", excerptEn: "Consoles and gaming laptops on Black Friday 2026: how to calculate the final cost with shipping, taxes and warranty before paying from Bolivia.",
    date: "2026-11-28", readTimeEs: "4 min de lectura", readTimeEn: "4 min read",
    imageUrl: "/images/blog/2026-11/gaming/CONSOLAS_PC_GAMING_2026.WEBP", imageCaption: "Portada original del artículo: freddydev.net",
    categoryEs: "Tecnología y Creación", categoryEn: "Technology & Creation",
    enableComments: true, featured: false, views: 1,
    location: "La Paz, Bolivia", region: "Bolivia"
  },
  {
    id: "1531",
    contentType: "analysis",
    slug: "guia-inspeccion-tecnica-vehicular-itv-bolivia",
    titleEs: "Inspección Técnica Vehicular (ITV) Bolivia: Requisitos, Costo y Reserva de Ficha",
    titleEn: "Bolivia Vehicle Technical Inspection (ITV): Requirements, Cost and Inspection Slot Reservation",
    excerptEs: "Guía completa de la Inspección Técnica Vehicular (ITV) en Bolivia: que es, requisitos obligatorios, costos de boleta en entidades autorizadas, equipos de seguridad exigidos, como reservar cita y preguntas frecuentes.",
    excerptEn: "Complete guide to the Bolivia Vehicle Technical Inspection (ITV): what it is, mandatory requirements, fee schedule at authorized entities, required safety equipment, how to reserve a slot and frequently asked questions.",
    date: "2026-12-04",
    readTimeEs: "10 min de lectura",
    readTimeEn: "10 min read",
    imageUrl: "/images/portadas/GUIA_LICENCIA_CONDUCIR_BOLIVIA_2026.WEBP",
    imageCaption: "Portada original de la guía: freddydev.net",
    categoryEs: "Guías y Trámites",
    categoryEn: "Guides & Procedures",
    enableComments: true,
    featured: false,
    views: 1,
    contentEs: `<h1>Inspección Técnica Vehicular (ITV) Bolivia: Requisitos, Costo y Reserva de Ficha</h1>
<p class="lead"><em>La Inspección Técnica Vehicular (ITV) es el control obligatorio que verifica el estado mecánico, de seguridad y de emisiones del vehículo. En Bolivia lo aplican la Policía Boliviana y la Dirección Nacional de Fiscalización y Recaudaciones, y es requisito indispensable para circular legalmente.</em></p>
<div class="stat-grid">
  <div class="stat-card"><div class="stat-value">Bs 30</div><div class="stat-label">ITV vehículos particulares</div></div>
  <div class="stat-card"><div class="stat-value">Bs 20</div><div class="stat-label">ITV transporte público</div></div>
  <div class="stat-card"><div class="stat-value">In person</div><div class="stat-label">modalidad de inspección</div></div>
</div>
<h2>¿Qué es la Inspección Técnica Vehicular (ITV) y por qué existe?</h2>
<p>La Inspección Técnica Vehicular (ITV) es el control técnico obligatorio que debe cumplir todo vehículo circulante en Bolivia. El organismo aplicador es la Policía Boliviana en coordinación con la Dirección Nacional de Fiscalización y Recaudaciones, y el objetivo es verificar que el vehículo cumpla con los estándares mínimos de frenos, neumáticos, suspensión, iluminación y escape antes de autorizar su circulación.</p>
<p>El control cubre la revisión mecánica y de seguridad del automóvil, motocicleta o vehículo de transporte. Su finalidad es reducir los riesgos de accidentes de tránsito y garantizar que los equipos de frenos, el sistema de iluminación y los sistemas de escape estén en condiciones seguras para circular.</p>
<p>Desde el 1 de enero de 2026 los controles viales exigen la ITV vigente y el SOAT vigente. Una deuda de multas de tránsito pendiente puede bloquear la inspección y la transferencia del vehículo, por lo que conviene revisar el estado del vehículo antes de programar la ITV.</p>
<h2>Requisitos obligatorios para pasar la ITV</h2>
<p>Antes de acudir al punto de inspección, el titular o el conductor deben contar con la siguiente documentación:</p>
<ul>
<li>Cédula de Identidad vigente del titular o del conductor.</li>
<li>Registro Único de Automotores (RUAT) original o fotocopia legalizada.</li>
<li>Boleta de depósito o comprobante de pago de la boleta de la ITV en entidad autorizada.</li>
<li>SOAT vigente, obligatorio desde el 1 de enero de cada año.</li>
<li>Vehículo sin deudas de multas de tránsito impagas.</li>
</ul>
<h2>Costos de la Inspección Técnica Vehicular (boleta)</h2>
<p>Los costos de la boleta se pagan en las entidades autorizadas habilitadas para la recaudación. Los montos referenciales publicados para el periodo 2026-2027 son:</p>
<table class="spec-table">
  <thead>
    <tr><th>Tipo de vehículo</th><th>Costo (Bs)</th></tr>
  </thead>
  <tbody>
    <tr><td>Vehículo particular</td><td>Bs 30</td></tr>
    <tr><td>Transporte público</td><td>Bs 20</td></tr>
  </tbody>
</table>
<p>El pago se realiza mediante boleta bancaria o en las entidades autorizadas habilitadas para la recaudación de la ITV.</p>
<h2>Equipos de seguridad obligatorios dentro del vehículo</h2>
<p>Además de la revisión mecánica, el vehículo debe contar con los implementos de seguridad exigidos para la inspección:</p>
<ul>
<li>Botiquín de primeros auxilios con medicamentos vigentes.</li>
<li>Extintor vigente.</li>
<li>Triángulos reflectantes.</li>
<li>Llanta de auxilio.</li>
<li>Gata y llave de ruedas.</li>
</ul>
<h2>Cómo reservar cita y realizar la ITV: paso a paso</h2>
<p>El proceso de inspección se organiza con agenda previa en los puntos de inspección autorizados:</p>
<ol>
<li>Consultar la disponibilidad y agenda de puntos de inspección autorizados.</li>
<li>Reservar la ficha de inspección en línea o en ventanilla.</li>
<li>Pagar la boleta de la ITV en entidad autorizada.</li>
<li>Acudir al punto de inspección con la documentación completa.</li>
<li>Realizar la inspección vehicular.</li>
<li>Recibir el certificado o ficha de inspección.</li>
</ol>
<h2>Consecuencias de circular sin Inspección Técnica Vehicular</h2>
<p>El vehículo que no cuenta con la ITV vigente puede ser retenido o sancionado en controles de seguridad vial. La combinación de ITV vencida y SOAT vencido concentra las principales causas de denegación de circulación documentada por la autoridad competente.</p>
<h2>Preguntas frecuentes (FAQ)</h2>
<h3>¿Qué pasa si el vehículo tiene multas de tránsito pendientes?</h3>
<p>Si el vehículo cuenta con multas de tránsito impagas, la inspección puede verse afectada. Se recomienda regularizar la deuda antes de acudir a la ITV para evitar contratiempos.</p>
<h3>¿Se puede pasar la ITV con el SOAT vencido?</h3>
<p>El SOAT vigente es obligatorio desde el 1 de enero; sin un SOAT vigente el control puede ser denegado.</p>
<h3>¿Dónde se realiza la Inspección Técnica Vehicular?</h3>
<p>En los puntos de inspección autorizados por la Policía Boliviana y la Dirección Nacional de Fiscalización y Recaudaciones, con agenda previa.</p>
<h2 class="report-chapter">Guías relacionadas</h2>
<p>Complementa con: <a href="/guias/guia-renovacion-licencia-conducir-bolivia-2026">Renovación de licencia de conducir</a> · <a href="/guias/guia-soat-bolivia-2026">SOAT</a> · <a href="/guias/guia-duplicado-cedula-identidad-bolivia-2026">Duplicado de cédula de identidad</a>.</p>
<h2>Documentación y requisitos detallados para la ITV</h2>
<p>La inspección se realiza con el vehículo físico en el punto designado por la autoridad. El titular o conductor debe presentar la cédula de identidad vigente, el RUAT original o fotocopia legalizada, la boleta de depósito y el SOAT vigente. Cuando el vehículo está a nombre de una empresa o arrendatario, la documentación del representante legal o del arrendatario es requerida.</p>
<h2>Plazos y ficha de inspección</h2>
<p>La ficha de inspección se emite tras aprobar el control técnico. Su vigencia se expira según el calendario de fiscalización vigente; se recomienda consultar la vigencia del vehículo antes de programar la inspección.</p>
`,
    contentEn: `<h1>Bolivia Vehicle Technical Inspection (ITV): Requirements, Cost and Inspection Slot Reservation</h1>
<p class="lead"><em>The Bolivia Vehicle Technical Inspection (ITV) is the mandatory control that verifies the mechanical, safety and emission state of a vehicle. In Bolivia it is applied by the Bolivian Police and the National Directorate of Fiscalization and Collection, and it is a mandatory requirement to circulate legally.</em></p>
<div class="stat-grid">
  <div class="stat-card"><div class="stat-value">Bs 30</div><div class="stat-label">private vehicle ITV</div></div>
  <div class="stat-card"><div class="stat-value">Bs 20</div><div class="stat-label">public transport ITV</div></div>
  <div class="stat-card"><div class="stat-value">In person</div><div class="stat-label">inspection mode</div></div>
</div>
<h2>What is the Bolivia Vehicle Technical Inspection (ITV) and why does it exist?</h2>
<p>The ITV is the mandatory technical control that every road vehicle in Bolivia must meet. The applying authority is the Bolivian Police together with the National Directorate of Fiscalization and Collection, and the goal is to verify that brakes, tires, suspension, lighting and exhaust systems meet minimum safety standards before circulation is authorized.</p>
<p>The control covers mechanical and safety review of cars, motorcycles or transport vehicles. Its purpose is to reduce traffic accident risks and ensure brakes, lighting and exhaust systems are safe for road use.</p>
<p>Since January 1, 2026 road checks require a valid ITV and a valid SOAT. An unpaid traffic fine may block the inspection and the vehicle transfer, so checking the vehicle status before scheduling the ITV is recommended.</p>
<h2>Mandatory requirements to pass the ITV</h2>
<p>Before going to the inspection point, the holder or driver must have the following documentation:</p>
<ul>
<li>Valid ID card of the holder or driver.</li>
<li>Original Single Vehicle Registry (RUAT) or legalized copy.</li>
<li>Deposit receipt or proof of payment of the ITV fee at an authorized entity.</li>
<li>Valid SOAT, mandatory since January 1 every year.</li>
<li>Vehicle free of unpaid traffic fines.</li>
</ul>
<h2>ITV fee schedule</h2>
<p>Fees are paid at authorized entities. Published reference amounts for 2026-2027 are:</p>
<table class="spec-table">
  <thead>
    <tr><th>Vehicle type</th><th>Fee (Bs)</th></tr>
  </thead>
  <tbody>
    <tr><td>Private vehicle</td><td>Bs 30</td></tr>
    <tr><td>Public transport</td><td>Bs 20</td></tr>
  </tbody>
</table>
<p>Payment is made by bank deposit receipt or at authorized entities.</p>
<h2>Mandatory safety equipment inside the vehicle</h2>
<ul>
<li>First aid kit with current medicines.</li>
<li>Valid fire extinguisher.</li>
<li>Reflective triangles.</li>
<li>Auxiliary tire.</li>
<li>Recovery strap and tire key.</li>
</ul>
<h2>How to reserve a slot and run the ITV: step by step</h2>
<ol>
<li>Check availability and inspection point agenda.</li>
<li>Reserve the inspection slot online or at the counter.</li>
<li>Pay the ITV fee at an authorized entity.</li>
<li>Go to the inspection point with full documentation.</li>
<li>Run the vehicle inspection.</li>
<li>Receive the certificate or inspection record.</li>
</ol>
<h2>Consequences of driving without the ITV</h2>
<p>A vehicle without a valid ITV may be detained or sanctioned during road safety checks. The combination of expired ITV and expired SOAT concentrates the main documented causes of denied circulation.</p>
<h2>Frequently asked questions (FAQ)</h2>
<h3>What happens if the vehicle has pending traffic fines?</h3>
<p>If the vehicle has unpaid traffic fines, the inspection may be affected. It is recommended to clear the debt before the ITV.</p>
<h3>Can the ITV pass with an expired SOAT?</h3>
<p>SOAT is mandatory since January 1; without a valid SOAT the check may be denied.</p>
<h3>Where is the Vehicle Technical Inspection performed?</h3>
<p>At inspection points authorized by the Bolivian Police and the National Directorate of Fiscalization and Collection, with prior agenda.</p>
<h2 class="report-chapter">Related guides</h2>
<p>Complement with: <a href="/guias/guia-renovacion-licencia-conducir-bolivia-2026">Driver license renewal</a> · <a href="/guias/guia-soat-bolivia-2026">SOAT</a> · <a href="/guias/guia-duplicado-cedula-identidad-bolivia-2026">Duplicate ID card</a>.</p>
<h2>Detailed documentation and requirements for the ITV</h2>
<p>The inspection takes place with the physical vehicle at the designated authority point. The holder or driver must present the valid ID card, the original RUAT or legalized copy, the deposit receipt and the valid SOAT. When the vehicle is owned by a company or renter, the legal representative documentation is required.</p>
<h2>Inspection timelines and records</h2>
<p>The inspection record is issued once the technical check is approved. Its validity expires according to the current inspection calendar; check the vehicle validity before scheduling.</p>
`
  },
  {
    id: "1532",
    contentType: "analysis",
    slug: "guia-soat-bolivia-precios-compra-verificacion",
    titleEs: "SOAT Bolivia: Precios por Vehículo, Compra Online y Cómo Verificar Vigencia",
    titleEn: "SOAT Bolivia: Prices by Vehicle, Online Purchase and How to Verify Coverage",
    excerptEs: "Guía completa del SOAT en Bolivia: cobertura, tabla de precios por tipo de vehículo, compra digital en UNIVida sin roseta, verificación de vigencia por placa y preguntas frecuentes.",
    excerptEn: "Complete guide to SOAT in Bolivia: coverage, price table by vehicle type, online purchase without rosette through UNIVida, coverage verification by plate and frequently asked questions.",
    date: "2026-12-04",
    readTimeEs: "10 min de lectura",
    readTimeEn: "10 min read",
    imageUrl: "/images/portadas/GUIA_SOAT_BOLIVIA_2026.WEBP",
    imageCaption: "Portada original de la guía: freddydev.net",
    categoryEs: "Guías y Trámites",
    categoryEn: "Guides & Procedures",
    enableComments: true,
    featured: false,
    views: 1,
    contentEs: `<h1>SOAT Bolivia: Precios por Vehículo, Compra Online y Cómo Verificar Vigencia</h1>
<p class="lead"><em>El Seguro Obligatorio de Accidentes de Tránsito (SOAT) es obligatorio para circular en Bolivia y cubre atención médica, incapacidad y fallecimiento por accidentes de tránsito. Su cobertura se contrata anualmente desde el 1 de enero y se puede comprar en línea o en agencia.</em></p>
<div class="stat-grid">
  <div class="stat-card"><div class="stat-value">Bs 90</div><div class="stat-label">SOAT vehículo particular</div></div>
  <div class="stat-card"><div class="stat-value">Bs 200</div><div class="stat-label">SOAT motocicleta</div></div>
  <div class="stat-card"><div class="stat-value">Anual</div><div class="stat-label">vigencia</div></div>
</div>
<h2>¿Qué cubre el SOAT?</h2>
<p>El SOAT es obligatorio para circular en Bolivia y cubre atención médica, incapacidad y fallecimiento por accidentes de tránsito. El Seguro Obligatorio de Accidentes de Tránsito (SOAT) es emitido por la Autoridad de Seguros y Reaseguros (ASE) en la gestión habilitada con UNIVida, y su cobertura se extiende a los pasajeros del vehículo cuando aplica.</p>
<p>La obligación de tener SOAT vigente se exige desde el 1 de enero de cada año y desde enero de 2026 los controles exigen la ITV vigente y el SOAT vigente.</p>
<h2>Tabla de precios referenciales del SOAT por tipo de vehículo</h2>
<p>Datos vigentes con la corrección oficial 2026 (APS / UNIVIDA). La tabla publicada por UNIVida para la gestión habilitada incluye los siguientes montos en bolivianos:</p>
<table class="spec-table">
  <thead>
    <tr><th>Tipo de vehículo</th><th>Precio 2026</th></tr>
  </thead>
  <tbody>
    <tr><td>Motocicleta</td><td>Bs 200</td></tr>
    <tr><td>Automóvil</td><td>Desde Bs 90</td></tr>
    <tr><td>Jeep</td><td>Bs 110</td></tr>
    <tr><td>Camioneta</td><td>Bs 140</td></tr>
    <tr><td>Vagoneta</td><td>Bs 90</td></tr>
    <tr><td>Microbús</td><td>Bs 460</td></tr>
    <tr><td>Colectivo</td><td>Bs 595</td></tr>
    <tr><td>Ómnibus / flota (más de 39 ocupantes)</td><td>Bs 2.630</td></tr>
    <tr><td>Tracto Camión</td><td>Bs 290</td></tr>
  </tbody>
</table>
<h2>Cómo comprar el SOAT digital sin roseta</h2>
<p>El SOAT puede comprarse de forma digital mediante la web oficial de UNIVida, la app móvil o la banca por internet / QR, sin necesidad de roseta física.</p>
<ol>
<li>Ingresar a la plataforma oficial de UNIVida o a la app habilitada.</li>
<li>Registrar el vehículo (marca, modelo, año, placa).</li>
<li>Seleccionar el tipo de cobertura y el pago.</li>
<li>Completar el pago digital.</li>
<li>Recibir la póliza y guardar el comprobante.</li>
</ol>
<h2>Cómo verificar la vigencia del SOAT con el número de placa</h2>
<p>Para verificar en segundos si un vehículo tiene SOAT vigente se ingresa el número de placa en las plataformas oficiales habilitadas (web de UNIVida, app móvil o consulta por el portal correspondiente).</p>
<h2>Preguntas frecuentes (FAQ)</h2>
<h3>¿Qué cubre el SOAT en caso de accidente?</h3>
<p>Cubre atención médica, incapacidad y fallecimiento derivados del accidente de tránsito, según la póliza contratada.</p>
<h3>¿Qué hacer en caso de accidente con SOAT?</h3>
<p>Preservar la escena, notificar a las autoridades y activar la asistencia del SOAT conforme al procedimiento de la póliza.</p>
<h3>¿Qué pasa si cambio de placa o de propietario?</h3>
<p>La póliza debe actualizarse o renovarse ante el cambio de titularidad o de placa para mantener la cobertura vigente.</p>
<h2 class="report-chapter">Guías relacionadas</h2>
<p>Complementa con: <a href="/guias/guia-inspeccion-tecnica-vehicular-itv-bolivia">Inspección Técnica Vehicular</a> · <a href="/guias/guia-renovacion-licencia-conducir-bolivia-2026">Renovación de licencia</a> · <a href="/guias/guia-ruat-transferencia-vehicular-bolivia-2026">Transferencia vehicular RUAT</a>.</p>
<h2>Cobertura y condiciones de la póliza</h2>
<p>La póliza del SOAT se contrata por periodo anual y cubre la atención médica, la incapacidad y el fallecimiento derivados del accidente de tránsito. Los suministros médicos y el tratamiento están sujetos a la red de prestadores autorizados por la aseguradora.</p>
<h2>Verificación y renovación de la vigencia</h2>
<p>La vigencia del SOAT se renueva anualmente y se debe renovar antes de la fecha de vencimiento. La verificación del SOAT por placa se puede realizar en línea o mediante la app móvil habilitada antes de viajar o comprar un vehículo usado.</p>
`,
    contentEn: `<h1>SOAT Bolivia: Prices by Vehicle, Online Purchase and How to Verify Coverage</h1>
<p class="lead"><em>The Seguro Obligatorio de Accidentes de Tránsito (SOAT) is mandatory to drive in Bolivia and covers medical care, disability and death from traffic accidents. Its coverage is contracted annually from January 1 and can be purchased online or at an agency.</em></p>
<div class="stat-grid">
  <div class="stat-card"><div class="stat-value">Bs 90</div><div class="stat-label">SOAT private vehicle</div></div>
  <div class="stat-card"><div class="stat-value">Bs 200</div><div class="stat-label">SOAT motorcycle</div></div>
  <div class="stat-card"><div class="stat-value">Annual</div><div class="stat-label">validity</div></div>
</div>
<h2>What does the SOAT cover?</h2>
<p>The SOAT is mandatory to drive in Bolivia and covers medical care, disability and death from traffic accidents. The Seguro Obligatorio de Accidentes de Tránsito (SOAT) is issued by the Autoridad de Seguros y Reaseguros (ASE) through the enabled management with UNIVida, and its coverage extends to the passengers of the vehicle when applicable.</p>
<p>The obligation to keep a valid SOAT has existed since January 1 each year, and since January 2026 road controls require both a valid ITV and a valid SOAT.</p>
<h2>Reference price table for the SOAT by vehicle type</h2>
<p>Current figures from the official 2026 correction (APS / UNIVida). The table published by UNIVida for the enabled management includes the following amounts in Bolivian pesos:</p>
<table class="spec-table">
  <thead>
    <tr><th>Vehicle type</th><th>2026 price</th></tr>
  </thead>
  <tbody>
    <tr><td>Motorcycle</td><td>Bs 200</td></tr>
    <tr><td>Automobile</td><td>From Bs 90</td></tr>
    <tr><td>Jeep</td><td>Bs 110</td></tr>
    <tr><td>Camioneta</td><td>Bs 140</td></tr>
    <tr><td>Vagoneta</td><td>Bs 90</td></tr>
    <tr><td>Microbus</td><td>Bs 460</td></tr>
    <tr><td>Colectivo</td><td>Bs 595</td></tr>
    <tr><td>Ómnibus / fleet (more than 39 occupants)</td><td>Bs 2.630</td></tr>
    <tr><td>Tracto Camión</td><td>Bs 290</td></tr>
  </tbody>
</table>
<h2>How to buy the SOAT online without a physical policy</h2>
<p>The SOAT can be purchased digitally through the official UNIVida website, the mobile app, or online banking / QR, without the need for a physical rosette.</p>
<ol>
  <li>Enter the official UNIVida platform or the enabled mobile app.</li>
  <li>Register the vehicle (make, model, year, plate).</li>
  <li>Select the type of coverage and the payment.</li>
  <li>Complete the digital payment.</li>
  <li>Receive the policy and keep the receipt.</li>
</ol>
<h2>How to verify SOAT validity by plate number</h2>
<p>To check in seconds whether a vehicle has a valid SOAT, enter the plate number in the enabled official platforms (UNIVida web, mobile app, or the corresponding portal).</p>
<h2>Frequently asked questions (FAQ)</h2>
<h3>What does the SOAT cover in case of an accident?</h3>
<p>It covers medical care, disability and death derived from the traffic accident, according to the contracted policy.</p>
<h3>What should you do in case of an accident with SOAT?</h3>
<p>Preserve the scene, notify the authorities and activate the SOAT assistance according to the policy procedure.</p>
<h3>What happens if the plate or holder changes?</h3>
<p>The policy must be updated or renewed upon a change of holder or plate to keep coverage valid.</p>
<h2 class="report-chapter">Related guides</h2>
<p>For related cases: <a href="/guias/guia-inspeccion-tecnica-vehicular-itv-bolivia">Vehicle Technical Inspection</a> · <a href="/guias/guia-renovacion-licencia-conducir-bolivia-2026">Driver license renewal</a> · <a href="/guias/guia-ruat-transferencia-vehicular-bolivia-2026">Vehicle transfer RUAT</a>.</p>
<h2>Coverage and policy conditions</h2>
<p>The SOAT policy is contracted annually and covers medical care, disability and death from traffic accidents. Medical supplies and treatment are subject to the network of providers authorized by the insurer.</p>
<h2>How to verify and renew validity</h2>
<p>The SOAT validity is renewed annually and must be renewed before the expiration date. SOAT verification by plate can be done online or through the enabled mobile app before traveling or buying a used vehicle.</p>
`
  },
];
