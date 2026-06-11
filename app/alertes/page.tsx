'use client';
import { useMemo, useState } from 'react';
import { COLORS } from '../utils/colors';

type Alerte = {
  id: number;
  zone: string;
  valeur: number;
  seuil: number;
  statut: 'conforme' | 'attention' | 'nonconforme';
  etat: 'ouvert' | 'résolu' | 'archivé';
  message: string;
  date: string;
  responsable: string;
};

const alertes: Alerte[] = [
  { id: 1, zone: 'E3 - Zone Operationnelle', valeur: 112, seuil: 100, statut: 'nonconforme', etat: 'ouvert',  message: 'Seuil depassé — action immédiate requise', date: '26/04/2026 09:30', responsable: 'Sylviane' },
  { id: 2, zone: 'E2 - Zone Production', valeur: 38,  seuil: 50,  statut: 'attention',   etat: 'ouvert',  message: 'Niveau en hausse — surveiller de près', date: '26/04/2026 09:15', responsable: 'Aguiratou' },
  { id: 3, zone: 'E1 - Contact Produit', valeur: 5,   seuil: 10,  statut: 'conforme',    etat: 'résolu', message: 'Niveau normal — suivi terminé', date: '25/04/2026 16:20', responsable: 'Grâce' },
  { id: 4, zone: 'E4 - Zone Support', valeur: 210, seuil: 500, statut: 'conforme',    etat: 'archivé', message: 'Historique stable — archive', date: '24/04/2026 12:05', responsable: 'Vinoria' },
  { id: 5, zone: 'E2 - Zone Production', valeur: 62,  seuil: 50,  statut: 'attention',   etat: 'résolu', message: 'Données ramenées sous contrôle', date: '25/04/2026 11:05', responsable: 'Aguiratou' },
  { id: 6, zone: 'E3 - Zone Operationnelle', valeur: 128, seuil: 100, statut: 'nonconforme', etat: 'ouvert',  message: 'Pic de contamination détecté', date: '26/04/2026 10:05', responsable: 'Sylviane' },
];

const statutStyle: Record<string, { bg: string; text: string; label: string; dot: string }> = {
  conforme:    { bg: COLORS.conforme.bg,    text: COLORS.conforme.text,    label: COLORS.conforme.label,    dot: COLORS.conforme.dot },
  attention:   { bg: COLORS.attention.bg,   text: COLORS.attention.text,   label: COLORS.attention.label,   dot: COLORS.attention.dot },
  nonconforme: { bg: COLORS.nonconforme.bg, text: COLORS.nonconforme.text, label: COLORS.nonconforme.label, dot: COLORS.nonconforme.dot },
};

const etatStyle: Record<Alerte['etat'], { bg: string; text: string }> = {
  ouvert:  { bg: '#FAEDCD', text: '#BC6C25' },
  résolu: { bg: '#D8F3DC', text: '#2D6A4F' },
  archivé: { bg: '#EEF1F4', text: '#6B7280' },
};

function pourcentageAuSeuil(valeur: number, seuil: number) {
  const pct = Math.round(((valeur - seuil) / seuil) * 100);
  return `${pct >= 0 ? '+' : ''}${pct}%`;
}

export default function Alertes() {
  const [filtreEtat, setFiltreEtat] = useState<'ouvert' | 'résolu' | 'archivé'>('ouvert');
  const [filtreZone, setFiltreZone] = useState<string>('Toutes');

  const zones = Array.from(new Set(alertes.map(a => a.zone)));

  const alertesParEtat = useMemo(
    () => {
      const filtered = filtreZone === 'Toutes' ? alertes : alertes.filter(a => a.zone === filtreZone);
      return {
        ouvert:  filtered.filter(a => a.etat === 'ouvert'),
        résolu:  filtered.filter(a => a.etat === 'résolu'),
        archivé: filtered.filter(a => a.etat === 'archivé'),
      };
    },
    [filtreZone]
  );

  const resume = useMemo(
    () => ({
      ouvert:  alertesParEtat.ouvert.length,
      résolu:  alertesParEtat.résolu.length,
      archivé: alertesParEtat.archivé.length,
    }),
    [alertesParEtat]
  );

  return (
    <div style={{ padding: '1.5rem', fontFamily: 'Inter, system-ui, sans-serif', color: COLORS.textPrimary, overflowY: 'auto', height: '100vh', background: COLORS.bgGray }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: '1rem', marginBottom: '1.5rem' }}>
        <div style={{ minWidth: 0 }}>
          <p style={{ textTransform: 'uppercase', letterSpacing: '0.12em', fontSize: '0.75rem', margin: 0, color: COLORS.textSecondary }}>Centre de surveillance</p>
          <h1 style={{ fontSize: '1.75rem', fontWeight: 700, margin: '0.45rem 0 0' }}>Alertes</h1>
          <p style={{ margin: '0.75rem 0 0', color: COLORS.textSecondary, fontSize: '0.95rem' }}>Vue synthétique des alertes ouvertes, résolues et archivées.</p>
        </div>
        <span style={{ background: COLORS.conforme.bg, color: COLORS.conforme.text, padding: '8px 16px', borderRadius: '999px', fontSize: '0.85rem', fontWeight: 700, whiteSpace: 'nowrap' }}>
          🟢 Capteurs connectés | temps réel
        </span>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: '1rem', marginBottom: '1.5rem' }}>
        {[
          { label: 'Ouvertes', count: resume.ouvert, color: '#BC6C25' },
          { label: 'Résolues', count: resume.résolu, color: '#2D6A4F' },
          { label: 'Archivées', count: resume.archivé, color: '#6B7280' },
        ].map(card => (
          <div key={card.label} style={{ background: '#fff', borderRadius: '18px', padding: '1rem', boxShadow: '0 18px 40px rgba(15,23,42,0.06)', borderLeft: `4px solid ${card.color}` }}>
            <p style={{ margin: 0, fontSize: '0.8rem', color: COLORS.textSecondary, textTransform: 'uppercase', letterSpacing: '0.08em' }}>{card.label}</p>
            <p style={{ margin: '0.4rem 0 0', fontSize: '2rem', fontWeight: 700, color: card.color }}>{card.count}</p>
          </div>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 300px', gap: '1rem' }}>
        <main style={{ display: 'grid', gap: '1rem' }}>
          <div style={{ background: '#fff', borderRadius: '18px', padding: '1rem', boxShadow: '0 18px 40px rgba(15,23,42,0.06)', display: 'flex', gap: '1rem', alignItems: 'center' }}>
            <label style={{ fontSize: '0.9rem', fontWeight: 700, color: COLORS.textPrimary, minWidth: 'fit-content' }}>Filtrer par zone :</label>
            <select value={filtreZone} onChange={e => setFiltreZone(e.target.value)} style={{ flex: 1, padding: '10px 12px', borderRadius: '10px', border: `1px solid ${COLORS.borderLight}`, background: '#fff', color: COLORS.textPrimary, fontSize: '0.95rem' }}>
              <option>Toutes</option>
              {zones.map(zone => <option key={zone}>{zone}</option>)}
            </select>
          </div>

          {(['ouvert', 'résolu', 'archivé'] as const).map(section => (
            <section key={section} style={{ background: '#fff', borderRadius: '18px', padding: '1rem', boxShadow: '0 18px 40px rgba(15,23,42,0.06)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                <div>
                  <p style={{ margin: 0, fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.08em', color: COLORS.textSecondary }}>
                    {section === 'ouvert' ? 'Alertes ouvertes' : section === 'résolu' ? 'Alertes résolues' : 'Alertes archivées'}
                  </p>
                  <h2 style={{ margin: '0.55rem 0 0', fontSize: '1.05rem', fontWeight: 700, color: COLORS.textPrimary }}>
                    {section === 'ouvert' ? resume.ouvert : section === 'résolu' ? resume.résolu : resume.archivé} alertes
                  </h2>
                </div>
                <span style={{ background: etatStyle[section].bg, color: etatStyle[section].text, borderRadius: '999px', padding: '6px 12px', fontSize: '0.75rem', fontWeight: 700 }}>
                  {section === 'ouvert' ? 'Ouvertes' : section === 'résolu' ? 'Résolues' : 'Archivées'}
                </span>
              </div>

              <div style={{ display: 'grid', gap: '0.75rem' }}>
                {alertesParEtat[section].map(alerte => {
                  const style = statutStyle[alerte.statut];
                  return (
                    <div key={alerte.id} style={{ display: 'grid', gap: '0.5rem', padding: '0.95rem', borderRadius: '14px', border: `1px solid ${style.bg}`, background: '#fafbfc' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', gap: '1rem', alignItems: 'flex-start' }}>
                        <div style={{ minWidth: 0, flex: 1 }}>
                          <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', alignItems: 'center', marginBottom: '0.5rem' }}>
                            <span style={{ background: style.bg, color: style.text, padding: '4px 10px', borderRadius: '999px', fontSize: '0.72rem', fontWeight: 700 }}>{style.label}</span>
                            <span style={{ background: etatStyle[alerte.etat].bg, color: etatStyle[alerte.etat].text, padding: '3px 8px', borderRadius: '999px', fontSize: '0.7rem', fontWeight: 700 }}>{alerte.etat === 'ouvert' ? '🔴 Ouvert' : alerte.etat === 'résolu' ? '🟢 Résolu' : '⚪ Archivé'}</span>
                            <span style={{ color: COLORS.textSecondary, fontSize: '0.72rem' }}>{alerte.zone}</span>
                          </div>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
                            <p style={{ margin: 0, fontSize: '0.95rem', fontWeight: 700, color: COLORS.textPrimary }}>{alerte.valeur} UFC/cm²</p>
                            <span style={{ color: style.text, fontSize: '0.78rem' }}>{pourcentageAuSeuil(alerte.valeur, alerte.seuil)} au seuil</span>
                          </div>
                        </div>
                        <span style={{ color: COLORS.textSecondary, fontSize: '0.74rem' }}>{alerte.date}</span>
                      </div>
                      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: '0.75rem', alignItems: 'center' }}>
                        <p style={{ margin: 0, color: COLORS.textSecondary, fontSize: '0.82rem' }}>{alerte.message}</p>
                        <span style={{ color: COLORS.textSecondary, fontSize: '0.8rem' }}>👤 {alerte.responsable}</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          ))}
        </main>

        <aside style={{ display: 'grid', gap: '1rem' }}>
          <section style={{ background: '#fff', borderRadius: '18px', padding: '1rem', boxShadow: '0 18px 40px rgba(15,23,42,0.06)' }}>
            <p style={{ margin: 0, fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.08em', color: COLORS.textSecondary }}>Plan de surveillance</p>
            <h2 style={{ margin: '0.55rem 0 0', fontSize: '1rem', fontWeight: 700, color: COLORS.textPrimary }}>Vue centralisée</h2>
            <p style={{ margin: '0.8rem 0 0', color: COLORS.textSecondary, fontSize: '0.9rem', lineHeight: 1.6 }}>
              Les alertes sont réparties par état pour faciliter le traitement. La priorité est donnée aux alertes ouvertes et aux dépassements de seuil.
            </p>
          </section>

          <section style={{ background: '#fff', borderRadius: '18px', padding: '1rem', boxShadow: '0 18px 40px rgba(15,23,42,0.06)' }}>
            <p style={{ margin: 0, fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.08em', color: COLORS.textSecondary }}>Légende</p>
            <div style={{ display: 'grid', gap: '0.75rem', marginTop: '1rem' }}>
              {Object.entries(statutStyle).map(([key, style]) => (
                <div key={key} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                  <span style={{ width: 10, height: 10, borderRadius: '50%', background: style.dot }} />
                  <span style={{ color: COLORS.textPrimary, fontSize: '0.9rem' }}>{key === 'conforme' ? 'Conforme' : key === 'attention' ? 'Attention' : 'Non conforme'}</span>
                </div>
              ))}
            </div>
          </section>
        </aside>
      </div>
    </div>
  );
}
