import React, { useState } from 'react';
import { Instagram, Mail, MessageCircle, Phone, Send } from 'lucide-react';
import { buildWhatsAppUrl, restaurantConfig } from '../data/restaurantConfig';
import { useScrollReveal } from '../hooks/useScrollReveal';

export const ContactSection: React.FC = () => {
  const { ref, isVisible } = useScrollReveal<HTMLDivElement>();
  const [guestName, setGuestName] = useState('');
  const [date, setDate] = useState('');
  const [guests, setGuests] = useState('2');
  const [notes, setNotes] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const lines = [
      `Olá! Gostaria de solicitar uma reserva ou informações na ${restaurantConfig.name}.`,
      guestName.trim() ? `Nome: ${guestName.trim()}` : '',
      date ? `Data pretendida: ${date}` : '',
      guests ? `Número de pessoas: ${guests}` : '',
      notes.trim() ? `Observações: ${notes.trim()}` : ''
    ].filter(Boolean);

    window.open(buildWhatsAppUrl(lines.join('\n')), '_blank', 'noopener,noreferrer');
  };

  return (
    <section id="contato" className="contact section-padding">
      <div ref={ref} className={`container reveal ${isVisible ? 'is-visible' : ''}`}>
        <div className="contact__grid">
          <div>
            <span className="overline overline--dark">Contato &amp; Reservas</span>
            <h2
              className="display-title"
              style={{ fontSize: 'var(--text-2xl)', color: 'var(--color-navy)', marginTop: '0.85rem' }}
            >
              Atendimento direto com a nossa equipe.
            </h2>
            <p style={{ marginTop: '1rem', color: 'rgba(20, 43, 53, 0.8)', maxWidth: '46ch' }}>
              Para reservas, confirmação de horários de atendimento ou solicitação de eventos
              exclusivos em Holambra, utilize nossos canais oficiais.
            </p>

            <div className="contact__channels">
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-channel"
              >
                <span className="contact-channel__icon">
                  <MessageCircle size={19} strokeWidth={1.6} />
                </span>
                <div>
                  <div className="contact-channel__label">WhatsApp</div>
                  <div className="contact-channel__value">{restaurantConfig.contact.whatsappDisplay}</div>
                </div>
              </a>

              <a href={restaurantConfig.contact.phoneHref} className="contact-channel">
                <span className="contact-channel__icon">
                  <Phone size={19} strokeWidth={1.6} />
                </span>
                <div>
                  <div className="contact-channel__label">Telefone</div>
                  <div className="contact-channel__value">{restaurantConfig.contact.phoneDisplay}</div>
                </div>
              </a>

              <a
                href={restaurantConfig.contact.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-channel"
              >
                <span className="contact-channel__icon">
                  <Instagram size={19} strokeWidth={1.6} />
                </span>
                <div>
                  <div className="contact-channel__label">Instagram</div>
                  <div className="contact-channel__value">{restaurantConfig.contact.instagramHandle}</div>
                </div>
              </a>

              <a href={`mailto:${restaurantConfig.contact.email}`} className="contact-channel">
                <span className="contact-channel__icon">
                  <Mail size={19} strokeWidth={1.6} />
                </span>
                <div>
                  <div className="contact-channel__label">E-mail</div>
                  <div className="contact-channel__value">{restaurantConfig.contact.email}</div>
                </div>
              </a>
            </div>
          </div>

          <form className="reservation-form" onSubmit={handleSubmit}>
            <div>
              <span className="overline">Solicitação via WhatsApp</span>
              <h3 className="display-title" style={{ fontSize: '1.85rem', marginTop: '0.65rem' }}>
                Consultar Disponibilidade
              </h3>
              <p style={{ fontSize: 'var(--text-sm)', color: 'rgba(241, 235, 221, 0.74)', marginTop: '0.4rem' }}>
                Preencha os dados abaixo para iniciar o atendimento já com a sua solicitação
                formatada.
              </p>
            </div>

            <div className="field">
              <label htmlFor="guestName" className="field__label">
                Seu Nome
              </label>
              <input
                id="guestName"
                type="text"
                className="field__input"
                placeholder="Nome completo"
                value={guestName}
                onChange={(e) => setGuestName(e.target.value)}
                required
              />
            </div>

            <div className="reservation-form__row">
              <div className="field">
                <label htmlFor="reserveDate" className="field__label">
                  Data Pretendida
                </label>
                <input
                  id="reserveDate"
                  type="date"
                  className="field__input"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                />
              </div>

              <div className="field">
                <label htmlFor="guestCount" className="field__label">
                  Pessoas
                </label>
                <input
                  id="guestCount"
                  type="number"
                  min={1}
                  max={40}
                  className="field__input"
                  value={guests}
                  onChange={(e) => setGuests(e.target.value)}
                />
              </div>
            </div>

            <div className="field">
              <label htmlFor="reserveNotes" className="field__label">
                Observações ou Preferências
              </label>
              <textarea
                id="reserveNotes"
                rows={3}
                className="field__textarea"
                placeholder="Restrições alimentares, celebração especial ou dúvidas..."
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
              />
            </div>

            <button type="submit" className="btn btn--primary" style={{ width: '100%' }}>
              <Send size={15} strokeWidth={1.6} />
              Enviar Solicitação pelo WhatsApp
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};
