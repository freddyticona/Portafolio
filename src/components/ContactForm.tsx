/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle2, AlertCircle, MessageSquare, Compass, ShieldCheck, Award } from 'lucide-react';
import { CONTACT_INFO, CONTACT_FORM, formatServicePrice } from '../config';
import { PortfolioEvents } from '../lib/analytics';
import { QuoteRequestContext } from '../types';

interface ContactFormProps {
  lang: 'es' | 'en';
  t: any;
  /** Servicio preseleccionado desde /servicios (opcional). */
  quoteRequest?: QuoteRequestContext | null;
  /** Se invoca una vez aplicado el prellenado, para consumir el contexto. */
  onQuoteConsumed?: () => void;
}

export default function ContactForm({ lang, t, quoteRequest, onQuoteConsumed }: ContactFormProps) {
  const [formState, setFormState] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');
  const [errorMsg, setErrorMsg] = useState('');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    projectType: '',
    budget: '',
    locationDates: '',
    message: '',
    subject: CONTACT_FORM.subject,
    botcheck: ''
  });

  /**
   * Prellena el mensaje y el asunto cuando el cliente llega desde el botón
   * "Solicitar cotización formal" de un servicio concreto: el lead llega
   * completo al correo, sin que el cliente tenga que describir el servicio
   * desde cero.
   */
  useEffect(() => {
    if (!quoteRequest) return;

    const formatted = formatServicePrice(quoteRequest.price, 'BOB', lang);
    const priceText = formatted.secondary ? `${formatted.primary} (${formatted.secondary})` : formatted.primary;
    setFormData((prev) => ({
      ...prev,
      projectType: quoteRequest.serviceId === 'fixer-bolivia'
        ? (lang === 'es' ? 'Local Fixer en Bolivia' : 'Local Fixer in Bolivia')
        : quoteRequest.serviceId === 'desarrollo-web-ia'
          ? (lang === 'es' ? 'Workflow Lab IA / Desarrollo Web' : 'AI Workflow Lab / Web Dev')
          : prev.projectType,
      subject: lang === 'es'
        ? `Cotización: ${quoteRequest.serviceName}`
        : `Quote request: ${quoteRequest.serviceName}`,
      message: lang === 'es'
        ? `Hola Freddy, me interesa el servicio "${quoteRequest.serviceName}" (${priceText}). Detalles del proyecto:`
        : `Hi Freddy, I'm interested in the "${quoteRequest.serviceName}" service (${priceText}). Project details:`
    }));

    // El contexto se consume una sola vez: si el cliente vuelve a /contacto
    // desde el menú, el formulario arranca vacío.
    if (onQuoteConsumed) onQuoteConsumed();
  }, [quoteRequest, lang, onQuoteConsumed]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMsg('');

    if (!formData.name || !formData.email || !formData.message) {
      setErrorMsg(lang === 'es' ? 'Por favor completa todos los campos del formulario.' : 'Please fill in all form fields.');
      setFormState('error');
      return;
    }

    setFormState('sending');

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          access_key: CONTACT_FORM.accessKey,
          name: formData.name,
          email: formData.email,
          subject: formData.subject,
          project_type: formData.projectType || (lang === 'es' ? 'No especificado' : 'Not specified'),
          budget: formData.budget || (lang === 'es' ? 'Por definir' : 'To be defined'),
          location_dates: formData.locationDates || (lang === 'es' ? 'Por definir' : 'To be defined'),
          message: formData.message,
          from_name: CONTACT_FORM.fromName,
          botcheck: formData.botcheck
        })
      });

      const result = await response.json();
      if (result.success) {
        setFormState('success');
        // Conversión GA4: lead real desde el formulario de contacto
        PortfolioEvents.contactFormSubmit();
        setFormData({
          name: '',
          email: '',
          projectType: '',
          budget: '',
          locationDates: '',
          message: '',
          subject: 'Contacto Portafolio Profesional',
          botcheck: ''
        });
      } else {
        setErrorMsg(result.message || (lang === 'es' ? 'Error al enviar. Intenta de nuevo.' : 'Failed to send. Please try again.'));
        setFormState('error');
      }
    } catch {
      setErrorMsg(lang === 'es' ? 'Error de conexión. Verifica tu internet e intenta de nuevo.' : 'Connection error. Check your internet and try again.');
      setFormState('error');
    }
  };

  // Pre-filled WhatsApp link with professional text
  const whatsappText = lang === 'es'
    ? encodeURIComponent('Hola Freddy, vi tu portafolio profesional y me interesa conversar sobre un proyecto audiovisual.')
    : encodeURIComponent('Hello Freddy, I saw your professional portfolio and I am interested in discussing an audiovisual project.');
  const whatsappUrl = `https://wa.me/${CONTACT_INFO.phoneNumber.replace(/\D/g, '')}?text=${whatsappText}`;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-5 gap-10 items-stretch animate-fadeIn">
      {/* Contact Form Section */}
      <div className="lg:col-span-3 bg-white/[0.02] border border-white/5 p-6 md:p-8 rounded-sm flex flex-col justify-between space-y-6">
        <div className="space-y-4">
          <h2 className="text-xl md:text-2xl font-bold text-white tracking-tight text-left font-display">
            {lang === 'es' ? 'Envía un Mensaje Directo' : 'Send a Direct Message'}
          </h2>
          
          {formState === 'success' ? (
            <div className="bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 p-6 rounded-sm space-y-3 text-left">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-6 h-6 shrink-0" />
                <span className="font-bold text-base">{lang === 'es' ? '¡Mensaje Enviado!' : 'Message Sent!'}</span>
              </div>
              <p className="text-sm leading-relaxed text-stone-300 font-light">
                {t.contactFormSuccess}
              </p>
              <button
                onClick={() => setFormState('idle')}
                className="mt-2 text-xs font-mono font-bold text-gold hover:text-white transition-colors cursor-pointer"
              >
                {lang === 'es' ? 'Enviar otro mensaje' : 'Send another message'}
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} id="contact-form" className="space-y-4.5 text-left">
              {/* Honeypot field for anti-spam — aria-hidden evita que axe-core lo marque como elemento sin label */}
              <div aria-hidden="true" className="absolute -left-[9999px]">
                <input type="text" name="botcheck" value={formData.botcheck} onChange={handleChange} tabIndex={-1} autoComplete="off" />
              </div>

              {formState === 'error' && (
                <div className="bg-rose-500/10 border border-rose-500/20 text-rose-400 p-4 rounded-sm flex items-center gap-2 text-xs font-mono">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{errorMsg}</span>
                </div>
              )}

              {/* Name Field */}
              <div className="space-y-1.5">
                <label htmlFor="contact-name" className="block text-[10px] font-mono text-stone-400 uppercase tracking-widest font-bold">
                  {t.contactFormName} <span className="text-gold">*</span>
                </label>
                <input
                  type="text"
                  id="contact-name"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  placeholder={lang === 'es' ? 'Ej. Juan Pérez' : 'e.g. John Doe'}
                  className="w-full px-4 py-3 bg-[#020202] border border-white/10 rounded-sm text-sm text-stone-300 placeholder-stone-600 focus:outline-none focus:border-gold transition-colors"
                />
              </div>

              {/* Email Field */}
              <div className="space-y-1.5">
                <label htmlFor="contact-email" className="block text-[10px] font-mono text-stone-400 uppercase tracking-widest font-bold">
                  {t.contactFormEmail} <span className="text-gold">*</span>
                </label>
                <input
                  type="email"
                  id="contact-email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="ejemplo@correo.com"
                  className="w-full px-4 py-3 bg-[#020202] border border-white/10 rounded-sm text-sm text-stone-300 placeholder-stone-600 focus:outline-none focus:border-gold transition-colors"
                />
              </div>

              {/* Project Type & Budget Row */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label htmlFor="contact-project-type" className="block text-[10px] font-mono text-stone-400 uppercase tracking-widest font-bold">
                    {lang === 'es' ? 'Tipo de proyecto' : 'Project type'}
                  </label>
                  <select
                    id="contact-project-type"
                    name="projectType"
                    value={formData.projectType}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-[#020202] border border-white/10 rounded-sm text-sm text-stone-300 focus:outline-none focus:border-gold transition-colors"
                  >
                    <option value="">{lang === 'es' ? 'Selecciona una opción...' : 'Select an option...'}</option>
                    <option value={lang === 'es' ? 'Documental / Producción 4K' : 'Documentary / 4K Production'}>
                      {lang === 'es' ? 'Documental / Producción 4K' : 'Documentary / 4K Production'}
                    </option>
                    <option value={lang === 'es' ? 'Local Fixer en Bolivia' : 'Local Fixer in Bolivia'}>
                      {lang === 'es' ? 'Local Fixer en Bolivia' : 'Local Fixer in Bolivia'}
                    </option>
                    <option value={lang === 'es' ? 'Cobertura de Prensa / Eventos' : 'Press / Event Coverage'}>
                      {lang === 'es' ? 'Cobertura de Prensa / Eventos' : 'Press / Event Coverage'}
                    </option>
                    <option value={lang === 'es' ? 'Edición Remota / Postproducción' : 'Remote Video Editing / Post'}>
                      {lang === 'es' ? 'Edición Remota / Postproducción' : 'Remote Video Editing / Post'}
                    </option>
                    <option value={lang === 'es' ? 'Workflow Lab IA / Desarrollo Web' : 'AI Workflow Lab / Web Dev'}>
                      {lang === 'es' ? 'Workflow Lab IA / Desarrollo Web' : 'AI Workflow Lab / Web Dev'}
                    </option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="contact-budget" className="block text-[10px] font-mono text-stone-400 uppercase tracking-widest font-bold">
                    {lang === 'es' ? 'Presupuesto estimado' : 'Estimated budget'}
                  </label>
                  <select
                    id="contact-budget"
                    name="budget"
                    value={formData.budget}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-[#020202] border border-white/10 rounded-sm text-sm text-stone-300 focus:outline-none focus:border-gold transition-colors"
                  >
                    <option value="">{lang === 'es' ? 'Por definir' : 'To be defined'}</option>
                    <option value="< USD 250 / Bs. 3.000">{lang === 'es' ? 'Menos de Bs. 3.000 (< US$ 250)' : 'Under US$ 250'}</option>
                    <option value="USD 250 - 600">{lang === 'es' ? 'Bs. 3.000 – 7.200 (US$ 250 – 600)' : 'US$ 250 – 600'}</option>
                    <option value="USD 600 - 1,500">{lang === 'es' ? 'US$ 600 – 1.500' : 'US$ 600 – 1,500'}</option>
                    <option value="> USD 1,500">{lang === 'es' ? 'Más de US$ 1.500 (producción / expedición)' : 'US$ 1,500+ (multi-day / expedition)'}</option>
                  </select>
                </div>
              </div>

              {/* Location & Dates Field */}
              <div className="space-y-1.5">
                <label htmlFor="contact-location-dates" className="block text-[10px] font-mono text-stone-400 uppercase tracking-widest font-bold">
                  {lang === 'es' ? 'Locación y fechas estimadas (opcional)' : 'Location & target dates (optional)'}
                </label>
                <input
                  type="text"
                  id="contact-location-dates"
                  name="locationDates"
                  value={formData.locationDates}
                  onChange={handleChange}
                  placeholder={lang === 'es' ? 'Ej. La Paz / Uyuni — Mayo 2026' : 'e.g. La Paz / Uyuni — May 2026'}
                  className="w-full px-4 py-3 bg-[#020202] border border-white/10 rounded-sm text-sm text-stone-300 placeholder-stone-600 focus:outline-none focus:border-gold transition-colors"
                />
              </div>

              {/* Message Field */}
              <div className="space-y-1.5">
                <label htmlFor="contact-message" className="block text-[10px] font-mono text-stone-400 uppercase tracking-widest font-bold">
                  {t.contactFormMessage} <span className="text-gold">*</span>
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  required
                  rows={5}
                  value={formData.message}
                  onChange={handleChange}
                  placeholder={lang === 'es' ? 'Escribe aquí los detalles de tu proyecto o consulta...' : 'Write your project details or inquiries here...'}
                  className="w-full px-4 py-3 bg-[#020202] border border-white/10 rounded-sm text-sm text-stone-300 placeholder-stone-600 focus:outline-none focus:border-gold transition-colors resize-none"
                />
              </div>

              {/* Submit Button */}
              <div className="pt-2">
                <button
                  type="submit"
                  id="contact-form-submit-button"
                  disabled={formState === 'sending'}
                  className="w-full inline-flex items-center justify-center gap-2 px-6 py-4 bg-gold hover:bg-gold-hover disabled:bg-stone-800 text-[#050505] font-bold rounded-sm text-xs uppercase tracking-widest transition-all duration-300 hover:shadow-lg hover:shadow-gold/10 cursor-pointer"
                >
                  <Send className="w-4 h-4 shrink-0" />
                  <span>{formState === 'sending' ? t.contactFormSending : t.contactFormSubmit}</span>
                </button>
                <p className="mt-2.5 flex items-center justify-center gap-1.5 text-[10px] text-stone-500 font-mono">
                  <ShieldCheck className="w-3 h-3 text-emerald-500/70" />
                  {lang === 'es'
                    ? 'Tus datos están seguros con cifrado SSL. Clientes internacionales: videollamadas (GMT-4) y pagos vía Wise, Payoneer, PayPal o SWIFT.'
                    : 'SSL encrypted. International clients welcome: Zoom/Meet calls (GMT-4) & payments via Wise, Payoneer, PayPal, or SWIFT.'}
                </p>
              </div>
            </form>
          )}
        </div>
      </div>

      {/* Info Cards Column */}
      <div className="lg:col-span-2 flex flex-col justify-between gap-6">
        
        {/* Contact Data Card */}
        <div className="bg-white/[0.02] border border-white/5 p-6 rounded-sm text-left space-y-6">
          <h3 className="text-lg font-bold text-white tracking-tight border-b border-white/5 pb-2 font-display">
            {t.contactDataTitle}
          </h3>

          <div className="space-y-5">
            {/* Location */}
            <div className="flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-sm bg-[#020202] border border-white/10 flex items-center justify-center text-gold shrink-0">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-[10px] font-mono font-bold text-gold uppercase tracking-widest">{lang === 'es' ? 'Ubicación' : 'Location'}</h4>
                <p className="text-sm font-semibold text-white mt-0.5">{t.contactLocation}</p>
                <p className="text-xs text-stone-400 mt-0.5 font-light">{t.contactLocationDesc}</p>
              </div>
            </div>

            {/* Email */}
            <div className="flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-sm bg-[#020202] border border-white/10 flex items-center justify-center text-gold shrink-0">
                <Mail className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-[10px] font-mono font-bold text-gold uppercase tracking-widest">{t.contactEmail}</h4>
                <a
                  href={`mailto:${CONTACT_INFO.email}`}
                  onClick={() => PortfolioEvents.emailClick()}
                  className="text-sm font-semibold text-white hover:text-gold mt-0.5 block break-all transition-colors"
                >
                  {CONTACT_INFO.email}
                </a>
              </div>
            </div>

            {/* Phone & WhatsApp */}
            <div className="flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-sm bg-[#020202] border border-white/10 flex items-center justify-center text-gold shrink-0">
                <Phone className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-[10px] font-mono font-bold text-gold uppercase tracking-widest">{t.contactPhone}</h4>
                <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" onClick={() => PortfolioEvents.whatsappClick()} className="text-sm font-semibold text-white hover:text-gold mt-0.5 block transition-colors">
                  {CONTACT_INFO.phoneNumber}
                </a>
                <a 
                  href={whatsappUrl} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  id="whatsapp-chat-button"
                  onClick={() => PortfolioEvents.whatsappClick()}
                  className="mt-2.5 inline-flex items-center gap-1.5 px-3 py-1.5 bg-emerald-500/10 border border-emerald-500/20 hover:bg-emerald-500 hover:text-stone-950 text-emerald-400 rounded-sm text-[10px] font-mono tracking-widest font-bold uppercase transition-all duration-300"
                >
                  <MessageSquare className="w-3.5 h-3.5" />
                  <span>{lang === 'es' ? 'WhatsApp' : 'WhatsApp'}</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Authority & Trust Proof Card */}
        <div className="bg-gold/[0.04] border border-gold/20 p-5 rounded-sm text-left space-y-3">
          <div className="flex items-center gap-2 text-[11px] font-mono font-bold uppercase tracking-widest text-gold">
            <Award className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{lang === 'es' ? 'Respaldo verificable' : 'Verifiable track record'}</span>
          </div>
          <ul className="space-y-2 text-xs text-stone-300 leading-relaxed">
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-3.5 h-3.5 text-gold shrink-0 mt-0.5" aria-hidden="true" />
              <span>{lang === 'es' ? '+15 años en Bolivia TV, Abya Yala TV, Red Uno y RTP' : '15+ years at Bolivia TV, Abya Yala TV, Red Uno & RTP'}</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-3.5 h-3.5 text-gold shrink-0 mt-0.5" aria-hidden="true" />
              <span>{lang === 'es' ? 'Premio Nacional Eduardo Abaroa 2017 · Enviado Especial Moscú 2025' : 'National Journalism Award 2017 · Moscow Special Envoy 2025'}</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-3.5 h-3.5 text-gold shrink-0 mt-0.5" aria-hidden="true" />
              <span>{lang === 'es' ? 'Cobertura 4K/Full HD · Pagos locales (QR) e internacionales (USD)' : '4K/Full HD crew · Local & international USD payments (Wise, SWIFT)'}</span>
            </li>
          </ul>
        </div>

        {/* Custom Location Map Representation */}
        <div className="bg-white/[0.02] border border-white/5 p-6 rounded-sm text-left space-y-4 flex-grow flex flex-col justify-between">
          <div className="space-y-1">
            <h3 className="text-xs font-bold uppercase tracking-widest text-gold font-mono flex items-center gap-1.5">
              <Compass className="w-4 h-4" />
              <span>{t.contactMapMockTitle}</span>
            </h3>
            <p className="text-xs text-stone-400 leading-relaxed font-light">
              {lang === 'es' 
                ? 'Zona central, La Paz, Bolivia. Cobertura en toda la ciudad y desplazamiento a la cordillera andina para proyectos especiales.' 
                : 'Central district, La Paz, Bolivia. Coverage across the city and travel to the Andean mountain range for special projects.'}
            </p>
          </div>

          {/* Graphical Map Representation */}
          <div className="aspect-video w-full rounded-sm bg-[#020202] border border-white/5 mt-4 overflow-hidden relative flex items-center justify-center shadow-inner group">
            <div className="absolute inset-0 opacity-15 bg-[radial-gradient(#D4AF37_1px,transparent_1px)] [background-size:16px_16px] group-hover:scale-105 transition-transform duration-700" />
            
            {/* Minimal aesthetic topography vector representation */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-24 h-24 rounded-full border border-white/5 animate-ping absolute duration-10000" />
              <div className="w-16 h-16 rounded-full border border-gold/10 animate-ping absolute duration-6000" />
              <div className="w-6 h-6 rounded-full bg-gold/20 flex items-center justify-center">
                <div className="w-2 h-2 rounded-full bg-gold shadow-lg shadow-gold/80" />
              </div>
            </div>

            <div className="absolute bottom-3 left-3 bg-[#050505]/90 border border-white/10 text-[9px] font-mono tracking-wider px-2.5 py-1 rounded-sm text-stone-400">
              S 16°30&apos;0&quot; / W 68°9&apos;0&quot;
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
