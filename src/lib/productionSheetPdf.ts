/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * productionSheetPdf.ts — Genera bajo demanda (lazy import de jsPDF, 0 KB en
 * el bundle inicial) una ficha ejecutiva de 1 página (A4) en ES o EN lista
 * para que productoras extranjeras reenvíen internamente y aprueben rodajes.
 */

export async function downloadProductionSheetPdf(lang: 'es' | 'en'): Promise<void> {
  const { jsPDF } = await import('jspdf');
  const isEs = lang === 'es';
  const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });

  const pageW = 210;
  const margin = 16;
  const contentW = pageW - margin * 2;

  // Header band (dark cinema palette + gold accent)
  doc.setFillColor(10, 10, 12);
  doc.rect(0, 0, pageW, 42, 'F');
  doc.setFillColor(212, 175, 55);
  doc.rect(0, 42, pageW, 1.5, 'F');

  doc.setTextColor(212, 175, 55);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9);
  doc.text(
    isEs
      ? 'FICHA EJECUTIVA DE PRODUCCIÓN · LA PAZ, BOLIVIA (GMT-4)'
      : '1-PAGE PRODUCTION SHEET · LA PAZ, BOLIVIA (GMT-4)',
    margin,
    13
  );

  doc.setTextColor(255, 255, 255);
  doc.setFontSize(19);
  doc.text('Freddy Ticona Guzmán', margin, 23);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(11);
  doc.setTextColor(220, 220, 220);
  doc.text(
    isEs
      ? 'Productor Documental · Realizador 4K/HD · Local Fixer en Bolivia · Workflow Lab IA'
      : 'Documentary Producer · 4K/HD Filmmaker · Local Fixer in Bolivia · AI Workflow Lab',
    margin,
    31
  );

  doc.setFontSize(8.5);
  doc.setTextColor(180, 180, 180);
  doc.text(
    isEs
      ? 'Web: https://freddydev.net/fixer-bolivia   |   WhatsApp: +591 62408420   |   Email: contacto@freddydev.net'
      : 'Web: https://freddydev.net/en/fixer-bolivia   |   WhatsApp: +591 62408420   |   Email: production@freddydev.net',
    margin,
    38
  );

  let y = 52;

  const sectionHeading = (title: string) => {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10.5);
    doc.setTextColor(166, 130, 28);
    doc.text(title.toUpperCase(), margin, y);
    doc.setDrawColor(230, 225, 210);
    doc.setLineWidth(0.3);
    doc.line(margin, y + 1.8, pageW - margin, y + 1.8);
    y += 7;
  };

  const bodyText = (text: string, fontSize = 9.5) => {
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(fontSize);
    doc.setTextColor(40, 40, 44);
    const lines = doc.splitTextToSize(text, contentW);
    doc.text(lines, margin, y);
    y += lines.length * (fontSize * 0.44) + 3;
  };

  const bulletList = (items: string[]) => {
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9.2);
    doc.setTextColor(40, 40, 44);
    for (const item of items) {
      const lines = doc.splitTextToSize(`•  ${item}`, contentW - 2);
      doc.text(lines, margin + 1, y);
      y += lines.length * 4.2 + 1.2;
    }
    y += 2;
  };

  // 1. Profile & Credentials
  sectionHeading(isEs ? '1. Perfil y Trayectoria Verificable' : '1. Profile & Verifiable Track Record');
  bodyText(
    isEs
      ? 'Periodista audiovisual y realizador con más de 15 años de experiencia en televisión nacional boliviana (Bolivia TV, Abya Yala TV, Red Uno y RTP). Ganador del Premio Nacional Eduardo Abaroa 2017 al Mejor Reportaje Televisivo y enviado especial internacional en Moscú 2025 (World Atomic Week). Cobertura en todo Bolivia para productoras extranjeras, documentales, ONGs y agencias de prensa.'
      : 'Audiovisual journalist and producer with 15+ years in Bolivian broadcast television (Bolivia TV, Abya Yala TV, Red Uno, RTP). Winner of the 2017 Eduardo Abaroa National Award for Best Television Report and international special envoy in Moscow 2025 (World Atomic Week). Full-country field production support for foreign crews, documentaries, NGOs, and news desks.'
  );

  // 2. Field Capabilities & Gear
  sectionHeading(isEs ? '2. Capacidades en Terreno, Equipo y Workflow Lab IA' : '2. Field Capabilities, Gear & AI Workflow Lab');
  bulletList(
    isEs
      ? [
          'Permisos y logística: scouting de locaciones, acreditaciones de prensa, coordinación con comunidades, áreas protegidas (SERNAP) y pilotos locales de dron registrados en DGAC.',
          'Regiones cubiertas: Andes y Altiplano (La Paz, El Alto, Titicaca, Salar de Uyuni, Potosí), Amazonía/Yungas (TIPNIS, Coroico, Rurrenabaque, Beni) y Valles/Oriente (Cochabamba, Sucre, Tarija, Santa Cruz).',
          'Equipo propio y renta: unidad propia 4K y Full HD multicámara con audio inalámbrico Rode Wireless GO 3; gestión de renta local en La Paz de cámaras de cine, iluminación pesada y transporte 4x4.',
          'Workflow Lab IA (ventaja operativa): respaldo verificado offline-first en campo + transcripción y subtitulado bilingüe (ES/EN) 100% local y privado (Whisper/SmartSub) listo en SRT para Premiere y DaVinci Resolve.',
        ]
      : [
          'Permits & logistics: location scouting, press credentials, community access protocols, national parks (SERNAP), and vetted DGAC-registered local drone operators.',
          'Regions covered: Andes & Altiplano (La Paz, El Alto, Lake Titicaca, Uyuni Salt Flats, Potosí), Amazon/Yungas (TIPNIS, Coroico, Rurrenabaque, Beni), and Valleys/Lowlands (Cochabamba, Sucre, Tarija, Santa Cruz).',
          'Gear & local rentals: in-house 4K and multi-cam Full HD unit with Rode Wireless GO 3 wireless audio; vetted local sourcing in La Paz for cinema bodies, heavy lighting, and 4x4 mountain transport.',
          'AI Workflow Lab edge: offline-first field ingest & backup verification plus 100% private local-AI transcription and bilingual ES/EN subtitling (Whisper/SmartSub) exported as synced SRTs for Premiere/DaVinci.',
        ]
  );

  // 3. Reference Rates (USD)
  sectionHeading(isEs ? '3. Tarifas Referenciales Internacionales (USD)' : '3. Transparent Reference Day Rates (USD)');

  const rateRows = isEs
    ? [
        ['Local Fixer / Productor de Campo', 'US$ 250 – 350 / día', 'Scouting, permisos, agenda de entrevistas, logística 4x4, soporte ES/EN'],
        ['Fixer + Camarógrafo 4K / Full HD', 'US$ 420 – 580 / día', 'Fixing local + cámara 4K/HD + audio Rode Wireless GO 3 + respaldo diario'],
        ['Unidad Documental / Post Remota', 'Cotización a medida', 'Rodaje multi-jornada, montaje Premiere/DaVinci, subtítulos IA bilingües'],
      ]
    : [
        ['Local Fixer / Field Producer', 'US$ 250 – 350 / day', 'Scouting, permits, local interview access, 4x4 logistics, ES/EN field support'],
        ['Fixer + 4K / Full HD Cameraman', 'US$ 420 – 580 / day', 'Local fixing + 4K/HD camera unit + Rode Wireless GO 3 + daily backup'],
        ['Documentary Unit / Remote Post', 'Custom Quote', 'Multi-day shoot across Bolivia, Premiere/DaVinci edit, bilingual AI SRTs'],
      ];

  for (const [role, price, detail] of rateRows) {
    doc.setFillColor(247, 246, 242);
    doc.roundedRect(margin, y - 3.5, contentW, 13.5, 1.5, 1.5, 'F');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.5);
    doc.setTextColor(20, 20, 24);
    doc.text(role, margin + 3, y + 1);

    doc.setTextColor(166, 130, 28);
    doc.text(price, pageW - margin - 3, y + 1, { align: 'right' });

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.3);
    doc.setTextColor(80, 80, 86);
    doc.text(detail, margin + 3, y + 6.5);
    y += 16;
  }

  bodyText(
    isEs
      ? 'Pagos internacionales aceptados: Wise, Payoneer, PayPal o transferencia SWIFT (en Bolivia: QR / transferencia). Viáticos fuera de La Paz y renta de equipo especializado se cotizan aparte con total transparencia.'
      : 'International payments accepted: Wise, Payoneer, PayPal, or SWIFT wire transfer. Travel expenses outside La Paz and specialized cinema rentals are quoted transparently as pass-through costs.',
    8.5
  );

  // 4. Verifiable Case Studies
  sectionHeading(isEs ? '4. Casos de Estudio Verificables Online' : '4. Verifiable Online Case Studies');
  bulletList(
    isEs
      ? [
          'World Atomic Week 2025 (Moscú · Bolivia TV): https://freddydev.net/portafolio/world-atomic-week-2025',
          'Trilogía Documental "Médicos en el TIPNIS" (Amazonía · Abya Yala TV): https://freddydev.net/portafolio/documental-tipnis-el-placer-de-servir',
          'Guía práctica de rodaje en Bolivia: https://freddydev.net/blog/filming-in-bolivia-permits-altitude-fixer-guide',
        ]
      : [
          'World Atomic Week 2025 (Moscow · Bolivia TV): https://freddydev.net/portafolio/world-atomic-week-2025',
          'Documentary Trilogy "Doctors in the TIPNIS" (Amazon · Abya Yala TV): https://freddydev.net/portafolio/documental-tipnis-el-placer-de-servir',
          'Filming in Bolivia Practical Field Guide: https://freddydev.net/blog/filming-in-bolivia-permits-altitude-fixer-guide',
        ]
  );

  // Footer
  doc.setDrawColor(212, 175, 55);
  doc.setLineWidth(0.5);
  doc.line(margin, 282, pageW - margin, 282);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);
  doc.setTextColor(110, 110, 116);
  doc.text(
    isEs
      ? 'Freddy Ticona Guzmán · freddydev.net · Respuesta garantizada en < 24 h (GMT-4 La Paz, Bolivia)'
      : 'Freddy Ticona Guzmán · freddydev.net · Guaranteed reply within 24h (GMT-4 La Paz, Bolivia)',
    pageW / 2,
    287,
    { align: 'center' }
  );

  const fileName = isEs
    ? 'Freddy_Ticona_Ficha_Fixer_Bolivia_ES.pdf'
    : 'Freddy_Ticona_Bolivia_Fixer_Production_Sheet_EN.pdf';
  doc.save(fileName);
}
