/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { MessageCircle } from 'lucide-react';
import { PortfolioEvents } from '../lib/analytics';
import { CONTACT_INFO } from '../config';

interface WhatsAppButtonProps {
  lang?: 'es' | 'en';
}

const DEFAULT_MESSAGE = 'Hola Freddy, vi tu portafolio en freddydev.net y quiero cotizar un servicio.';

/**
 * El número se configura con VITE_WHATSAPP_NUMBER. Si no está definido se
 * reutiliza el teléfono público que ya muestra el sitio (CONTACT_INFO), para
 * no dejar un enlace roto en producción.
 */
function resolvePhoneNumber(): string {
  const configured = import.meta.env.VITE_WHATSAPP_NUMBER?.replace(/\D/g, '');
  if (configured) return configured;

  if (import.meta.env.DEV) {
    console.warn('[WhatsApp] VITE_WHATSAPP_NUMBER no está definido; se usa CONTACT_INFO.phoneNumber.');
  }
  return CONTACT_INFO.phoneNumber.replace(/\D/g, '');
}

export default function WhatsAppButton({ lang = 'es' }: WhatsAppButtonProps) {
  const phoneNumber = resolvePhoneNumber();
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(DEFAULT_MESSAGE)}`;

  return (
    <>
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => PortfolioEvents.whatsappClick()}
        aria-label={lang === 'es' ? 'Contactar por WhatsApp' : 'Contact via WhatsApp'}
        className="whatsapp-float fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 flex h-12 w-12 sm:h-14 sm:w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg shadow-black/30 transition-transform duration-200 hover:scale-105 hover:bg-[#128C7E] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#050505]"
      >
        <MessageCircle aria-hidden="true" className="h-6 w-6" />
        <span className="whatsapp-float-ring absolute inset-0 rounded-full" aria-hidden="true" />
      </a>

      <style>{`
        .whatsapp-float-ring {
          box-shadow: 0 0 0 0 rgba(37, 211, 102, 0.55);
          animation: whatsapp-ring 2.4s ease-out infinite;
          pointer-events: none;
        }
        @keyframes whatsapp-ring {
          0%   { box-shadow: 0 0 0 0 rgba(37, 211, 102, 0.55); }
          70%  { box-shadow: 0 0 0 14px rgba(37, 211, 102, 0); }
          100% { box-shadow: 0 0 0 0 rgba(37, 211, 102, 0); }
        }
        @media (prefers-reduced-motion: reduce) {
          .whatsapp-float {
            transition: none;
          }
          .whatsapp-float:hover {
            transform: none;
          }
          .whatsapp-float-ring {
            animation: none;
            box-shadow: none;
          }
        }
      `}</style>
    </>
  );
}
