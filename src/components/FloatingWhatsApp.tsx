import React from 'react';
import { MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl } from '../data/restaurantConfig';

export const FloatingWhatsApp: React.FC = () => {
  return (
    <a
      href={buildWhatsAppUrl()}
      target="_blank"
      rel="noopener noreferrer"
      className="wa-float"
      aria-label="Atendimento via WhatsApp da Tratterie Holandesa"
    >
      <MessageCircle size={19} strokeWidth={1.7} />
      <span className="wa-float__text">WhatsApp</span>
    </a>
  );
};
