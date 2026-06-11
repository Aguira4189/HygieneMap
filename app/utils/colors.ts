// Palette de couleurs unifiée pour l'application - 4 couleurs principales
export const COLORS = {
  // Identité de marque HygieneMap — bleu doux et professionnel.
  // Volontairement peu saturé pour ne pas concurrencer les statuts sanitaires.
  primary: '#60A5FA',      // accent doux (barres, surfaces décoratives)
  primarySoft: '#BFDBFE',  // fonds légers, bordures
  primaryText: '#3B82F6',  // texte, liens, surfaces portant du texte blanc

  // 4 Statuts principaux — palette industrielle
  conforme: {
    dot: '#2D6A4F',
    bg: '#D8F3DC',
    text: '#2D6A4F',
    label: 'Conforme',
  },
  attention: {
    dot: '#BC6C25',
    bg: '#FAEDCD',
    text: '#BC6C25',
    label: 'Attention',
  },
  nonconforme: {
    dot: '#9B2226',
    bg: '#F8D7DA',
    text: '#9B2226',
    label: 'Non conforme',
  },
  unknown: {
    dot: '#6B7280',
    bg: '#EEF1F4',
    text: '#6B7280',
    label: 'Sans données',
  },

  // Textes
  // Textes et arrière-plans utilitaires
  textPrimary: '#1a2332',
  textSecondary: '#64748b',
  textTertiary: '#94a3b8',
  
  bgLight: '#f8fafc',
  bgGray: '#f0f4f8',
  bgWhite: '#ffffff',
  bgDark: '#1a2332',
  
  borderLight: '#e2e8f0',
  borderMedium: '#cbd5e0',
};
