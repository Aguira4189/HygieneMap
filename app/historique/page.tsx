'use client';

import { useMemo, useState } from 'react';
import { COLORS } from '../utils/colors';

const mesures = [
  { date: '26/04/2026 09:30', zone: 'E3 - Zone Operationnelle', valeur: 112, seuil: 100, statut: 'nonconforme', responsable: 'Sylviane' },
  { date: '26/04/2026 09:15', zone: 'E2 - Zone Production', valeur: 38,  seuil: 50,  statut: 'attention',   responsable: 'Aguiratou' },
  { date: '26/04/2026 09:00', zone: 'E1 - Contact Produit', valeur: 5,   seuil: 10,  statut: 'conforme',    responsable: 'Grace' },
  { date: '26/04/2026 08:45', zone: 'E4 - Zone Support', valeur: 210, seuil: 500, statut: 'conforme',    responsable: 'Vinoria' },
  { date: '25/04/2026 09:30', zone: 'E3 - Zone Operationnelle', valeur: 108, seuil: 100, statut: 'nonconforme', responsable: 'Sylviane' },
  { date: '25/04/2026 09:15', zone: 'E2 - Zone Production', valeur: 35,  seuil: 50,  statut: 'attention',   responsable: 'Aguiratou' },
  { date: '25/04/2026 09:00', zone: 'E1 - Contact Produit', valeur: 4,   seuil: 10,  statut: 'conforme',    responsable: 'Grace' },
];

const zones = ['E1 - Contact Produit', 'E2 - Zone Production', 'E3 - Zone Operationnelle', 'E4 - Zone Support'];

const statusStyles: Record<string, { bg: string; text: string; dot: string; label: string }> = {
  conforme:    { ...COLORS.conforme, label: 'Conforme' },
  attention:   { ...COLORS.attention, label: 'Attention' },
  nonconforme: { ...COLORS.nonconforme, label: 'Non conforme' },
};

const defaultStatusStyle = { ...COLORS.conforme, label: 'Conforme' };

export default function Historique() {
  const [zoneFiltre, setZoneFiltre] = useState('Toutes');
  const [periodeFiltre, setPeriodeFiltre] = useState('7 jours');

  const filteredMeasures = useMemo(
    () => zoneFiltre === 'Toutes' ? mesures : mesures.filter(m => m.zone === zoneFiltre),
    [zoneFiltre]
  );

  const evolutionData = useMemo(() => {
    const map = new Map<string, { label: string; date: string; total: number; count: number }>();
    [...filteredMeasures].reverse().forEach(item => {
      const dateLabel = item.date.split(' ')[0];
      const existing = map.get(dateLabel);
      if (existing) {
        existing.total += item.valeur;
        existing.count += 1;
      } else {
        map.set(dateLabel, { label: dateLabel, date: item.date, total: item.valeur, count: 1 });
      }
    });
    return Array.from(map.values()).map(row => ({ label: row.label, average: Math.round(row.total / row.count) }));
  }, [filteredMeasures]);

  const trendData = useMemo(() => {
    return filteredMeasures.slice(0, 7).map(item => ({ label: item.date.split(' ')[0], value: item.valeur, statut: item.statut }));
  }, [filteredMeasures]);

  const comparisonData = useMemo(() => {
    return zones.map(zone => {
      const items = mesures.filter(item => item.zone === zone);
      const avg = items.length ? Math.round(items.reduce((sum, item) => sum + item.valeur, 0) / items.length) : 0;
      const latest = items[0]?.statut ?? 'conforme';
      return { zone, average: avg, statut: latest };
    });
  }, []);

  const maxTrend = Math.max(...trendData.map(item => item.value), 1);
  const maxComparison = Math.max(...comparisonData.map(item => item.average), 1);
  const maxEvolution = Math.max(...evolutionData.map(item => item.average), 1);

  return (
    <div style={{ padding: '1.5rem', fontFamily: 'Inter, system-ui, sans-serif', color: COLORS.textPrimary, overflowY: 'auto', height: '100vh', background: COLORS.bgGray }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: '1rem', marginBottom: '1.5rem' }}>
        <div style={{ minWidth: 0 }}>
          <h1 style={{ fontSize: '1.5rem', fontWeight: 700, margin: 0 }}>Historique</h1>
          <p style={{ margin: '0.5rem 0 0', color: COLORS.textSecondary, fontSize: '0.95rem' }}>Analyse chronologique de la contamination et comparaison des zones.</p>
        </div>
        <span style={{ background: COLORS.conforme.bg, color: COLORS.conforme.text, padding: '6px 14px', borderRadius: '999px', fontSize: '0.8rem', fontWeight: 700, whiteSpace: 'nowrap' }}>
          🟢 Capteurs actifs | temps réel
        </span>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 280px', gap: '1rem', marginBottom: '1rem' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '1rem' }}>
          <section style={{ background: '#fff', borderRadius: '18px', padding: '1.25rem', boxShadow: '0 16px 40px rgba(15,23,42,0.08)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
              <div>
                <p style={{ margin: 0, color: COLORS.textSecondary, fontSize: '0.78rem', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Tendance</p>
                <h2 style={{ margin: '0.5rem 0 0', fontSize: '1.15rem', fontWeight: 700 }}>Contamination sur 7 derniers relevés</h2>
              </div>
              <span style={{ color: COLORS.textSecondary, fontSize: '0.85rem' }}>{periodeFiltre}</span>
            </div>
            <div style={{ display: 'flex', gap: '10px', alignItems: 'flex-end', height: 160, padding: '0 4px' }}>
              {trendData.map((item, index) => {
                const height = Math.max(24, (item.value / maxTrend) * 100);
                const style = statusStyles[item.statut] || defaultStatusStyle;
                return (
                  <div key={index} style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', gap: 8 }}>
                    <span style={{ display: 'block', height: `${height}%`, borderRadius: 12, background: style.bg, border: `1px solid ${style.dot}`, transition: 'height 0.2s ease' }} />
                    <span style={{ fontSize: 11, color: COLORS.textSecondary, textAlign: 'center' }}>{item.label}</span>
                  </div>
                );
              })}
            </div>
            <div style={{ marginTop: '1rem', display: 'flex', gap: '0.75rem', justifyContent: 'space-between', color: COLORS.textSecondary, fontSize: '0.85rem' }}>
              <div><strong>{trendData[trendData.length - 1]?.value ?? 0}</strong> UFC/cm² dernière valeur</div>
              <div><strong>{Math.round(trendData.reduce((sum, item) => sum + item.value, 0) / trendData.length)}</strong> moyenne</div>
            </div>
          </section>

          <section style={{ background: '#fff', borderRadius: '18px', padding: '1.25rem', boxShadow: '0 16px 40px rgba(15,23,42,0.08)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
              <div>
                <p style={{ margin: 0, color: COLORS.textSecondary, fontSize: '0.78rem', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Comparaison</p>
                <h2 style={{ margin: '0.5rem 0 0', fontSize: '1.15rem', fontWeight: 700 }}>Comparaison des zones</h2>
              </div>
            </div>
            <div style={{ display: 'grid', gap: '0.85rem' }}>
              {comparisonData.map(item => {
                const width = item.average ? Math.min(100, Math.round((item.average / maxComparison) * 100)) : 0;
                const style = statusStyles[item.statut] || defaultStatusStyle;
                return (
                  <div key={item.zone} style={{ display: 'grid', gap: 6 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.82rem', color: COLORS.textSecondary }}>
                      <span>{item.zone}</span>
                      <span>{item.average} UFC</span>
                    </div>
                    <div style={{ height: 10, borderRadius: 999, background: '#f1f5f9', overflow: 'hidden' }}>
                      <div style={{ width: `${width}%`, height: '100%', borderRadius: 999, background: style.bg }} />
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        </div>

        <aside style={{ display: 'grid', gap: '1rem' }}>
          <section style={{ background: '#fff', borderRadius: '18px', padding: '1.25rem', boxShadow: '0 16px 40px rgba(15,23,42,0.08)' }}>
            <div style={{ marginBottom: '1rem' }}>
              <p style={{ margin: 0, color: COLORS.textSecondary, fontSize: '0.78rem', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Filtres</p>
              <h2 style={{ margin: '0.5rem 0 0', fontSize: '1rem', fontWeight: 700 }}>Affiner la vue</h2>
            </div>
            <div style={{ display: 'grid', gap: '0.9rem' }}>
              <label style={{ fontSize: '0.75rem', color: COLORS.textSecondary }}>Zone</label>
              <select value={zoneFiltre} onChange={e => setZoneFiltre(e.target.value)} style={{ width: '100%', padding: '10px 12px', borderRadius: '10px', border: '1px solid #e2e8f0', background: '#fff', color: COLORS.textPrimary, fontSize: '0.95rem' }}>
                <option>Toutes</option>
                {zones.map(zone => <option key={zone}>{zone}</option>)}
              </select>
              <label style={{ fontSize: '0.75rem', color: COLORS.textSecondary }}>Période</label>
              <select value={periodeFiltre} onChange={e => setPeriodeFiltre(e.target.value)} style={{ width: '100%', padding: '10px 12px', borderRadius: '10px', border: '1px solid #e2e8f0', background: '#fff', color: COLORS.textPrimary, fontSize: '0.95rem' }}>
                <option>7 jours</option>
                <option>30 jours</option>
                <option>3 mois</option>
              </select>
              <button style={{ marginTop: '0.5rem', width: '100%', padding: '10px 0', borderRadius: '10px', border: 'none', background: COLORS.primary, color: '#fff', fontWeight: 700, cursor: 'pointer' }}>Appliquer</button>
            </div>
          </section>

          <section style={{ background: '#fff', borderRadius: '18px', padding: '1.25rem', boxShadow: '0 16px 40px rgba(15,23,42,0.08)' }}>
            <div style={{ marginBottom: '1rem' }}>
              <p style={{ margin: 0, color: COLORS.textSecondary, fontSize: '0.78rem', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Évolution</p>
              <h2 style={{ margin: '0.5rem 0 0', fontSize: '1rem', fontWeight: 700 }}>Contamination dans le temps</h2>
            </div>
            <div style={{ position: 'relative', height: 200, padding: '0.75rem 0' }}>
              <svg viewBox="0 0 280 180" style={{ width: '100%', height: '100%' }}>
                <polyline
                  fill="none"
                  stroke="#2563eb"
                  strokeWidth="3"
                  points={evolutionData.map((item, index) => {
                    const x = 20 + (index * 60);
                    const y = 160 - Math.round((item.average / maxEvolution) * 120);
                    return `${x},${y}`;
                  }).join(' ')}
                  style={{ transition: 'all 0.2s ease' }}
                />
                {evolutionData.map((item, index) => {
                  const x = 20 + (index * 60);
                  const y = 160 - Math.round((item.average / maxEvolution) * 120);
                  return <circle key={item.label} cx={x} cy={y} r="5" fill="#2563eb" />;
                })}
              </svg>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '0.75rem', fontSize: '0.75rem', color: COLORS.textSecondary }}>
              {evolutionData.map(item => (
                <span key={item.label} style={{ minWidth: 0, textAlign: 'center' }}>{item.label}</span>
              ))}
            </div>
          </section>
        </aside>
      </div>

      <section style={{ background: '#fff', borderRadius: '18px', boxShadow: '0 16px 40px rgba(15,23,42,0.08)', overflow: 'hidden' }}>
        <div style={{ padding: '1.25rem', borderBottom: '1px solid #f0f4f8' }}>
          <h2 style={{ fontSize: '1.1rem', fontWeight: 700, margin: 0 }}>Détail des mesures</h2>
          <p style={{ margin: '0.5rem 0 0', color: COLORS.textSecondary, fontSize: '0.9rem' }}>Toutes les mesures historiques et les derniers résultats par zone.</p>
        </div>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', minWidth: 760, borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ background: '#f8fafc' }}>
                {['Date', 'Zone', 'UFC/cm²', 'Seuil', 'Statut', 'Responsable'].map(h => (
                  <th key={h} style={{ padding: '14px 16px', textAlign: 'left', fontSize: '0.78rem', color: COLORS.textSecondary, fontWeight: 700 }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filteredMeasures.map((m, i) => {
                const style = statusStyles[m.statut] || defaultStatusStyle;
                return (
                  <tr key={i} style={{ borderBottom: '1px solid #f0f4f8' }}>
                    <td style={{ padding: '14px 16px', fontSize: '0.85rem', color: COLORS.textSecondary }}>{m.date}</td>
                    <td style={{ padding: '14px 16px', fontSize: '0.9rem', fontWeight: 700, color: COLORS.textPrimary }}>{m.zone}</td>
                    <td style={{ padding: '14px 16px', fontSize: '0.9rem', fontWeight: 700, color: style.dot }}>{m.valeur}</td>
                    <td style={{ padding: '14px 16px', fontSize: '0.85rem', color: COLORS.textSecondary }}>{m.seuil}</td>
                    <td style={{ padding: '14px 16px' }}>
                      <span style={{ background: style.bg, color: style.text, padding: '4px 12px', borderRadius: '999px', fontSize: '0.75rem', fontWeight: 700 }}>{style.label}</span>
                    </td>
                    <td style={{ padding: '14px 16px', fontSize: '0.85rem', color: COLORS.textSecondary }}>{m.responsable}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
