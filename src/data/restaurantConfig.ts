export interface ScheduleEntry {
  dayLabel: string;
  hoursLabel: string;
}

export const restaurantConfig = {
  name: 'Tratterie Holandesa',
  tagline: 'Três tradições à mesa. Uma só identidade em Holambra.',
  cityState: 'Holambra, São Paulo',
  address: {
    street: 'Rua Camélias, 317',
    neighborhood: 'Centro',
    city: 'Holambra',
    state: 'SP',
    postalCode: '13825-000',
    fullFormatted: 'Rua Camélias, 317 — Centro, Holambra — SP, 13825-000',
    googleMapsEmbedUrl:
      'https://www.google.com/maps?q=Rua+Camelias+317,+Centro,+Holambra+-+SP,+13825-000&output=embed',
    googleMapsDirectionsUrl:
      'https://www.google.com/maps/dir/?api=1&destination=Rua+Camelias+317,+Centro,+Holambra+-+SP,+13825-000'
  },
  contact: {
    whatsappDisplay: '(19) 99188-8927',
    whatsappNumber: '5519991888927',
    phoneDisplay: '(19) 3802-3004',
    phoneHref: 'tel:+551938023004',
    instagramHandle: '@tratterieholandesa',
    instagramUrl: 'https://www.instagram.com/tratterieholandesa/',
    email: 'contato.tratterie@gmail.com'
  },
  /**
   * Espaço preparado para receber os horários oficiais confirmados pela gestão.
   * Atualize os textos em `hoursLabel` quando desejar exibir horários específicos.
   */
  hours: {
    isPendingConfirmation: true,
    note: 'Para garantir atendimento e horários atualizados em dias úteis, finais de semana e feriados, confirme diretamente via WhatsApp.',
    entries: [
      { dayLabel: 'Segunda a Sexta', hoursLabel: 'Consultar atendimento via WhatsApp' },
      { dayLabel: 'Sábados, Domingos e Feriados', hoursLabel: 'Consultar atendimento via WhatsApp' },
      { dayLabel: 'Eventos & Reservas Privativas', hoursLabel: 'Sob agendamento prévio' }
    ] as ScheduleEntry[]
  },
  /**
   * Espaços institucionais preparados para a redação oficial do restaurante,
   * sem invenção de datas, fundadores fictícios ou promessas não confirmadas.
   */
  about: {
    editorialNote:
      'Espaço estruturado para receber o relato oficial da família e da equipe curadora da casa.',
    pillars: [
      {
        index: '01',
        title: 'História da Casa',
        subtitle: 'Memória e trajetória em Holambra',
        body: 'Espaço reservado para apresentar a origem da Tratterie Holandesa, sua relação com a cidade de Holambra e o percurso que moldou a identidade do restaurante ao longo do tempo.',
        placeholderLabel: 'Inserir histórico oficial da família e da casa'
      },
      {
        index: '02',
        title: 'Filosofia Culinária',
        subtitle: 'Técnica, respeito ao ingrediente e tempo',
        body: 'Espaço destinado à visão da cozinha: o rigor no preparo artesanal, a curadoria de insumos frescos e o equilíbrio entre herança europeia e sensibilidade contemporânea.',
        placeholderLabel: 'Inserir manifesto do chef e filosofia de cozinha'
      },
      {
        index: '03',
        title: 'Proposta Gastronômica',
        subtitle: 'Brasil, Itália e Holanda em diálogo',
        body: 'Um ponto de encontro entre três culturas à mesa — unindo a tradição acolhedora dos Países Baixos, a elegância da cozinha italiana e a riqueza dos sabores brasileiros.',
        placeholderLabel: 'Inserir detalhes da experiência no salão e curadoria'
      }
    ]
  }
} as const;

export function buildWhatsAppUrl(customMessage?: string): string {
  const defaultMsg =
    'Olá, gostaria de obter informações e consultar disponibilidade de reserva na Tratterie Holandesa.';
  const text = encodeURIComponent(customMessage ?? defaultMsg);
  return `https://wa.me/${restaurantConfig.contact.whatsappNumber}?text=${text}`;
}
