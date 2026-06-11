'use client';

import { useMemo } from 'react';
import { COLORS } from '../utils/colors';

const zones = [
  { id: 'E1', nom: 'Environnement 1', type: 'Zone Blanche', valeur: 5, seuil: 10, statut: 'conforme' },
  { id: 'E2', nom: 'Environnement 2', type: 'Zone Intermédiaire', valeur: 38, seuil: 50, statut: 'attention' },
  { id: 'E3', nom: 'Environnement 3', type: 'Zone Grise', valeur: 112, seuil: 100, statut: 'nonconforme' },
  { id: 'E4', nom: 'Environnement 4', type: 'Zone Rouge', valeur: 210, seuil: 500, statut: 'conforme' },
];

const trendPoints = [18, 22, 27, 34, 40, 37, 45];

const couleurs: Record<string, { bg: string; text: string; label: string; dot: string }> = {
  conforme: COLORS.conforme,
  attention: COLORS.attention,
  nonconforme: COLORS.nonconforme,
};

export default function Dashboard() {
  const now = new Date().toLocaleDateString('fr-FR', {
    day: '2-digit', month: '2-digit', year: 'numeric',
    hour: '2-digit', minute: '2-digit',
  });

  const stats = useMemo(() => {
    const total = zones.length;
    const nonConforme = zones.filter(z => z.statut === 'nonconforme').length;
    const attention = zones.filter(z => z.statut === 'attention').length;
    const conforme = zones.filter(z => z.statut === 'conforme').length;
    const alertShare = Math.round((nonConforme / total) * 100);
    return { total, nonConforme, attention, conforme, alertShare };
  }, []);

  const topRiskZones = useMemo(() => {
    return [...zones]
      .sort((a, b) => {
        const rank: Record<'nonconforme' | 'attention' | 'conforme', number> = { nonconforme: 2, attention: 1, conforme: 0 };
        return rank[b.statut as keyof typeof rank] - rank[a.statut as keyof typeof rank] || b.valeur - a.valeur;
      })
      .slice(0, 3);
  }, []);

  const trendMax = Math.max(...trendPoints);
  const healthScore = 87;
  const healthGauge = Math.min(100, Math.max(0, healthScore));

  return (
    <div style={{ padding: '1.5rem', fontFamily: 'Inter, system-ui, sans-serif', color: COLORS.textPrimary, overflowY: 'auto', height: '100vh', background: COLORS.bgGray }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: '1rem', marginBottom: '1.25rem' }}>
        <div style={{ minWidth: 0 }}>
          <h1 style={{ fontSize: '1.5rem', fontWeight: 700, margin: 0 }}>Dashboard HygieneMap</h1>
          <p style={{ margin: '0.5rem 0 0', color: COLORS.textSecondary, fontSize: '0.95rem' }}>Vue synthétique des risques, des zones critiques et de l&apos;évolution de la contamination.</p>
        </div>
        <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', padding: '0.45rem 0.9rem', borderRadius: '999px', background: COLORS.conforme.bg, color: COLORS.conforme.text, fontSize: '0.8rem', fontWeight: 600 }}>HygieneMap</span>
          <span style={{ padding: '0.45rem 0.8rem', borderRadius: '999px', background: COLORS.bgWhite, color: COLORS.textSecondary, fontSize: '0.8rem' }}>Dernière mise à jour : {now}</span>
        </div>
      </div>

      <section style={{ background: COLORS.bgWhite, borderRadius: '16px', padding: '1.25rem', boxShadow: '0 16px 35px rgba(15,23,42,0.08)', marginBottom: '1rem', border: `1px solid ${COLORS.borderLight}` }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 260px), 1fr))', gap: '1.25rem', alignItems: 'center' }}>
          <div>
            <p style={{ margin: 0, color: COLORS.textSecondary, fontSize: '0.82rem', textTransform: 'uppercase', letterSpacing: '0.08em', fontWeight: 700 }}>Indice Sanitaire Global</p>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.5rem', marginTop: '0.45rem' }}>
              <span style={{ fontSize: '2.6rem', lineHeight: 1, fontWeight: 800, color: COLORS.conforme.text }}>{healthScore}</span>
              <span style={{ fontSize: '1.15rem', fontWeight: 700, color: COLORS.textSecondary }}>/100</span>
            </div>
          </div>

          <div style={{ display: 'grid', gap: '0.75rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '1rem' }}>
              <span style={{ color: COLORS.textPrimary, fontWeight: 700, fontSize: '1rem' }}>Usine globalement saine</span>
              <span style={{ display: 'inline-flex', alignItems: 'center', padding: '0.4rem 0.8rem', borderRadius: '999px', background: COLORS.conforme.bg, color: COLORS.conforme.text, fontSize: '0.78rem', fontWeight: 800, whiteSpace: 'nowrap' }}>Bon niveau</span>
            </div>
            <div role="meter" aria-label="Indice Sanitaire Global" aria-valuemin={0} aria-valuemax={100} aria-valuenow={healthScore} style={{ height: '16px', borderRadius: '999px', background: COLORS.bgLight, overflow: 'hidden', border: `1px solid ${COLORS.borderLight}` }}>
              <div style={{ width: `${healthGauge}%`, height: '100%', borderRadius: '999px', background: `linear-gradient(90deg, ${COLORS.conforme.dot}, #40916C)`, boxShadow: '0 0 0 1px rgba(255,255,255,0.35) inset' }} />
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: '0.5rem', color: COLORS.textSecondary, fontSize: '0.78rem', fontWeight: 600 }}>
              <span>Risque faible</span>
              <span>Action prioritaire : zone E3</span>
            </div>
          </div>
        </div>
      </section>

      <div style={{ display: 'grid', gridTemplateColumns: '1.3fr 0.7fr', gap: '1rem', marginBottom: '1rem' }}>
        <section style={{ background: '#fff', borderRadius: '16px', padding: '1.25rem', boxShadow: '0 12px 30px rgba(15,23,42,0.06)', minHeight: '220px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '1rem', marginBottom: '1rem' }}>
            <div>
              <p style={{ margin: 0, color: COLORS.textSecondary, fontSize: '0.82rem', textTransform: 'uppercase', letterSpacing: '0.08em' }}>État global</p>
              <h2 style={{ margin: '0.5rem 0 0', fontSize: '1.1rem', fontWeight: 700 }}>Résumé des statuts</h2>
            </div>
            <div style={{ color: COLORS.textSecondary, fontSize: '0.82rem', textAlign: 'right' }}>
              <p style={{ margin: 0 }}>Zones couvertes</p>
              <p style={{ margin: '0.25rem 0 0', fontWeight: 700, color: COLORS.textPrimary }}>{stats.total}</p>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, minmax(0, 1fr))', gap: '0.75rem' }}>
            {[
              { label: 'Conformes', value: stats.conforme, color: COLORS.conforme },
              { label: 'Attention', value: stats.attention, color: COLORS.attention },
              { label: 'Non conformes', value: stats.nonConforme, color: COLORS.nonconforme },
              { label: 'Taux d’alerte', value: `${stats.alertShare}%`, color: COLORS.nonconforme },
            ].map((item) => (
              <div key={item.label} style={{ background: item.color.bg, borderRadius: '14px', padding: '0.9rem', minHeight: '95px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                <span style={{ color: item.color.text, fontWeight: 700, fontSize: '1.4rem' }}>{item.value}</span>
                <span style={{ color: COLORS.textSecondary, fontSize: '0.82rem' }}>{item.label}</span>
              </div>
            ))}
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem', marginTop: '1rem', color: COLORS.textSecondary, fontSize: '0.85rem' }}>
            <div style={{ padding: '1rem', borderRadius: '14px', background: COLORS.bgLight }}>
              <p style={{ margin: 0 }}>Couverture des bulletins</p>
              <p style={{ margin: '0.5rem 0 0', fontWeight: 600, color: COLORS.textPrimary }}>100%</p>
            </div>
            <div style={{ padding: '1rem', borderRadius: '14px', background: COLORS.bgLight }}>
              <p style={{ margin: 0 }}>Zones sous surveillance</p>
              <p style={{ margin: '0.5rem 0 0', fontWeight: 600, color: COLORS.textPrimary }}>4 zones</p>
            </div>
          </div>
        </section>

        <section style={{ background: '#fff', borderRadius: '16px', padding: '1.25rem', boxShadow: '0 12px 30px rgba(15,23,42,0.06)', minHeight: '220px' }}>
          <div style={{ marginBottom: '1rem' }}>
            <p style={{ margin: 0, color: COLORS.textSecondary, fontSize: '0.82rem', textTransform: 'uppercase', letterSpacing: '0.08em' }}>Tendance</p>
            <h2 style={{ margin: '0.5rem 0 0', fontSize: '1.1rem', fontWeight: 700 }}>Évolution contamination</h2>
          </div>
          <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: '0.4rem', height: '110px', padding: '0 0.3rem' }}>
            {trendPoints.map((point, index) => {
              const height = Math.max(18, (point / trendMax) * 100);
              return (
                <div key={index} style={{ width: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', gap: '0.4rem' }}>
                  <div style={{ height: `${height}%`, borderRadius: '12px 12px 0 0', background: index === trendPoints.length - 1 ? COLORS.primary : COLORS.attention.dot, boxShadow: 'inset 0 -10px 0 rgba(255,255,255,0.12)' }} />
                  <span style={{ color: COLORS.textSecondary, fontSize: '0.72rem', textAlign: 'center' }}>S{22 + index}</span>
                </div>
              );
            })}
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '1rem', gap: '0.75rem' }}>
            <div>
              <p style={{ margin: 0, color: COLORS.textSecondary, fontSize: '0.82rem' }}>Moyenne hebdo</p>
              <p style={{ margin: '0.35rem 0 0', fontSize: '1.35rem', fontWeight: 700 }}>33 UFC/cm²</p>
            </div>
            <div style={{ textAlign: 'right' }}>
              <p style={{ margin: 0, color: COLORS.textSecondary, fontSize: '0.82rem' }}>Variation</p>
              <p style={{ margin: '0.35rem 0 0', fontWeight: 700, color: COLORS.attention.text }}>+12 %</p>
            </div>
          </div>
        </section>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1.1fr 0.9fr', gap: '1rem' }}>
        <section style={{ background: '#fff', borderRadius: '16px', padding: '1.25rem', boxShadow: '0 12px 30px rgba(15,23,42,0.06)' }}>
          <div style={{ marginBottom: '1rem' }}>
            <p style={{ margin: 0, color: COLORS.textSecondary, fontSize: '0.82rem', textTransform: 'uppercase', letterSpacing: '0.08em' }}>Zones à risque</p>
            <h2 style={{ margin: '0.5rem 0 0', fontSize: '1.1rem', fontWeight: 700 }}>Top 3 zones</h2>
          </div>
          <div style={{ display: 'grid', gap: '0.75rem' }}>
            {topRiskZones.map((zone) => {
              const color = couleurs[zone.statut];
              const over = Math.max(0, zone.valeur - zone.seuil);
              return (
                <div key={zone.id} style={{ display: 'grid', gridTemplateColumns: '1.1fr 0.9fr 0.95fr', alignItems: 'center', gap: '0.75rem', padding: '0.9rem 1rem', borderRadius: '14px', background: COLORS.bgLight }}>
                  <div>
                    <p style={{ margin: 0, fontWeight: 700, color: COLORS.textPrimary }}>{zone.nom}</p>
                    <p style={{ margin: '0.35rem 0 0', fontSize: '0.8rem', color: COLORS.textSecondary }}>{zone.type}</p>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <p style={{ margin: 0, fontWeight: 700, color: color.text }}>{zone.valeur} UFC</p>
                    <p style={{ margin: '0.35rem 0 0', fontSize: '0.78rem', color: COLORS.textSecondary }}>Seuil {zone.seuil}</p>
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '0.35rem' }}>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', padding: '0.35rem 0.8rem', borderRadius: '999px', background: color.bg, color: color.text, fontSize: '0.75rem', fontWeight: 700 }}>
                      <span style={{ width: 8, height: 8, borderRadius: '50%', background: color.dot }} />
                      {color.label}
                    </span>
                    <span style={{ color: COLORS.textSecondary, fontSize: '0.72rem' }}>+{over} UFC</span>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        <section style={{ background: '#fff', borderRadius: '16px', padding: '1.25rem', boxShadow: '0 12px 30px rgba(15,23,42,0.06)', display: 'grid', gap: '0.85rem' }}>
          <div>
            <p style={{ margin: 0, color: COLORS.textSecondary, fontSize: '0.82rem', textTransform: 'uppercase', letterSpacing: '0.08em' }}>Mise à jour</p>
            <h2 style={{ margin: '0.5rem 0 0', fontSize: '1.1rem', fontWeight: 700 }}>Informations récentes</h2>
          </div>
          <div style={{ display: 'grid', gap: '0.75rem' }}>
            {[
              { label: 'Dernière mise à jour', value: now },
              { label: 'Bulletins analysés', value: '4 bulletins' },
              { label: 'Zones actives', value: `${stats.total}` },
              { label: 'Prochaine vérification', value: 'Dans 15 min' },
            ].map(item => (
              <div key={item.label} style={{ display: 'flex', justifyContent: 'space-between', gap: '1rem', padding: '0.9rem 1rem', borderRadius: '14px', background: COLORS.bgLight }}>
                <span style={{ color: COLORS.textSecondary, fontSize: '0.82rem' }}>{item.label}</span>
                <span style={{ color: COLORS.textPrimary, fontWeight: 700, fontSize: '0.92rem' }}>{item.value}</span>
              </div>
            ))}
          </div>
          <div style={{ padding: '1rem', borderRadius: '14px', background: COLORS.primary, color: '#fff' }}>
            <p style={{ margin: 0, fontSize: '0.85rem', fontWeight: 700 }}>Statut global</p>
            <p style={{ margin: '0.5rem 0 0', color: '#f8fafc', fontSize: '0.95rem' }}>Niveau de vigilance élevé : 1 zone non conforme et 1 zone en attention.</p>
          </div>
        </section>
      </div>
    </div>
  );
}
