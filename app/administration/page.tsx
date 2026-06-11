'use client';
import { useMemo, useState } from 'react';
import { COLORS } from '../utils/colors';

const zonesData = [
  { id: 'E1', nom: 'E1 - Contact Produit', type: 'Zone Blanche',       seuilSurv: 7,   seuilCrit: 10,  valeur: 5,   statut: 'conforme',    capteur: true  },
  { id: 'E2', nom: 'E2 - Zone Production', type: 'Zone Intermédiaire', seuilSurv: 30,  seuilCrit: 50,  valeur: 38,  statut: 'attention',   capteur: true  },
  { id: 'E3', nom: 'E3 - Zone Opérationnelle', type: 'Zone Grise',         seuilSurv: 80,  seuilCrit: 100, valeur: 112, statut: 'nonconforme', capteur: true  },
  { id: 'E4', nom: 'E4 - Zone Support', type: 'Zone Rouge',         seuilSurv: 300, seuilCrit: 500, valeur: 210, statut: 'conforme',    capteur: false },
];

const statutStyle: Record<string, { bg: string; text: string; label: string; dot: string }> = {
  conforme:    COLORS.conforme,
  attention:   COLORS.attention,
  nonconforme: COLORS.nonconforme,
};

export default function Administration() {
  const [onglet, setOnglet] = useState('apercu');
  const [editSeuilZone, setEditSeuilZone] = useState<string | null>(null);
  const [seuilSurv, setSeuilSurv] = useState<number>(0);
  const [seuilCrit, setSeuilCrit] = useState<number>(0);

  const stats = useMemo(() => {
    const total = zonesData.length;
    const actifs = zonesData.filter(z => z.capteur).length;
    const conform = zonesData.filter(z => z.statut === 'conforme').length;
    const attention = zonesData.filter(z => z.statut === 'attention').length;
    const nonConf = zonesData.filter(z => z.statut === 'nonconforme').length;
    return { total, actifs, conform, attention, nonConf };
  }, []);

  const handleEditSeuil = (zone: typeof zonesData[0]) => {
    setEditSeuilZone(zone.id);
    setSeuilSurv(zone.seuilSurv);
    setSeuilCrit(zone.seuilCrit);
  };

  return (
    <div style={{ padding: '1.5rem', fontFamily: 'Inter, system-ui, sans-serif', color: COLORS.textPrimary, overflowY: 'auto', height: '100vh', background: COLORS.bgGray }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: '1rem', marginBottom: '1.5rem' }}>
        <div style={{ minWidth: 0 }}>
          <p style={{ textTransform: 'uppercase', letterSpacing: '0.12em', fontSize: '0.75rem', margin: 0, color: COLORS.textSecondary }}>Tableau de commande</p>
          <h1 style={{ fontSize: '1.75rem', fontWeight: 700, margin: '0.45rem 0 0' }}>Administration</h1>
          <p style={{ margin: '0.75rem 0 0', color: COLORS.textSecondary, fontSize: '0.95rem' }}>Gestion du système et configuration des seuils</p>
        </div>
        <span style={{ background: COLORS.conforme.bg, color: COLORS.conforme.text, padding: '8px 16px', borderRadius: '999px', fontSize: '0.85rem', fontWeight: 700, whiteSpace: 'nowrap' }}>
          🟢 Système en ligne | temps réel
        </span>
      </div>

      {onglet === 'apercu' && (
        <>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, minmax(0, 1fr))', gap: '1rem', marginBottom: '1.5rem' }}>
            {[
              { label: 'Zones', value: stats.total, color: '#2563eb', icon: '🗺️' },
              { label: 'Capteurs actifs', value: stats.actifs, color: '#2D6A4F', icon: '📡' },
              { label: 'Conformes', value: stats.conform, color: '#2D6A4F', icon: '✓' },
              { label: 'Attention', value: stats.attention, color: '#BC6C25', icon: '⚠️' },
              { label: 'Non conformes', value: stats.nonConf, color: '#9B2226', icon: '✕' },
            ].map(card => (
              <div key={card.label} style={{ background: '#fff', borderRadius: '18px', padding: '1.25rem', boxShadow: '0 18px 40px rgba(15,23,42,0.06)', borderLeft: `4px solid ${card.color}` }}>
                <p style={{ margin: 0, fontSize: '0.75rem', color: COLORS.textSecondary, textTransform: 'uppercase', letterSpacing: '0.08em' }}>{card.label}</p>
                <p style={{ margin: '0.5rem 0 0', fontSize: '2.25rem', fontWeight: 700, color: card.color }}>{card.value}</p>
              </div>
            ))}
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1.5rem' }}>
            <section style={{ background: '#fff', borderRadius: '18px', padding: '1.25rem', boxShadow: '0 18px 40px rgba(15,23,42,0.06)' }}>
              <p style={{ margin: 0, fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.08em', color: COLORS.textSecondary }}>Gestion des seuils</p>
              <h2 style={{ margin: '0.55rem 0 1rem', fontSize: '1.15rem', fontWeight: 700, color: COLORS.textPrimary }}>Configuration par zone</h2>
              <div style={{ display: 'grid', gap: '0.75rem' }}>
                {zonesData.map(zone => (
                  <div key={zone.id} style={{ padding: '1rem', borderRadius: '14px', border: `1px solid ${COLORS.borderLight}`, background: editSeuilZone === zone.id ? '#f8fafc' : '#fafbfc' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
                      <div>
                        <h3 style={{ margin: 0, fontSize: '0.95rem', fontWeight: 700, color: COLORS.textPrimary }}>{zone.nom}</h3>
                        <p style={{ margin: '0.25rem 0 0', fontSize: '0.8rem', color: COLORS.textSecondary }}>{zone.type}</p>
                      </div>
                      {editSeuilZone !== zone.id && (
                        <button onClick={() => handleEditSeuil(zone)} style={{ background: '#e0f2fe', color: '#0369a1', border: 'none', borderRadius: '8px', padding: '6px 12px', cursor: 'pointer', fontSize: '0.8rem', fontWeight: 600 }}>
                          ✏️ Éditer
                        </button>
                      )}
                    </div>
                    {editSeuilZone === zone.id ? (
                      <div style={{ display: 'grid', gap: '0.5rem' }}>
                        <div style={{ display: 'flex', gap: '0.75rem' }}>
                          <div style={{ flex: 1 }}>
                            <label style={{ fontSize: '0.7rem', color: COLORS.textSecondary, display: 'block', marginBottom: '4px' }}>Seuil attention (UFC/cm²)</label>
                            <input type="number" value={seuilSurv} onChange={e => setSeuilSurv(Number(e.target.value))}
                              style={{ width: '100%', padding: '8px 10px', borderRadius: '8px', border: `1px solid ${COLORS.borderLight}`, fontSize: '0.85rem' }} />
                          </div>
                          <div style={{ flex: 1 }}>
                            <label style={{ fontSize: '0.7rem', color: COLORS.textSecondary, display: 'block', marginBottom: '4px' }}>Seuil critique (UFC/cm²)</label>
                            <input type="number" value={seuilCrit} onChange={e => setSeuilCrit(Number(e.target.value))}
                              style={{ width: '100%', padding: '8px 10px', borderRadius: '8px', border: `1px solid ${COLORS.borderLight}`, fontSize: '0.85rem' }} />
                          </div>
                        </div>
                        <div style={{ display: 'flex', gap: '0.5rem' }}>
                          <button onClick={() => setEditSeuilZone(null)} style={{ flex: 1, background: '#2D6A4F', color: '#fff', border: 'none', borderRadius: '8px', padding: '8px', cursor: 'pointer', fontSize: '0.75rem', fontWeight: 600 }}>Enregistrer</button>
                          <button onClick={() => setEditSeuilZone(null)} style={{ flex: 1, background: COLORS.bgGray, color: COLORS.textSecondary, border: 'none', borderRadius: '8px', padding: '8px', cursor: 'pointer', fontSize: '0.75rem' }}>Annuler</button>
                        </div>
                      </div>
                    ) : (
                      <div style={{ display: 'flex', gap: '1.5rem', fontSize: '0.85rem' }}>
                        <div><span style={{ color: COLORS.textSecondary }}>Attention :</span> <span style={{ fontWeight: 700, color: COLORS.attention.text }}>{zone.seuilSurv}</span></div>
                        <div><span style={{ color: COLORS.textSecondary }}>Critique :</span> <span style={{ fontWeight: 700, color: COLORS.nonconforme.text }}>{zone.seuilCrit}</span></div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </section>

            <section style={{ background: '#fff', borderRadius: '18px', padding: '1.25rem', boxShadow: '0 18px 40px rgba(15,23,42,0.06)' }}>
              <p style={{ margin: 0, fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.08em', color: COLORS.textSecondary }}>Monitoring des capteurs</p>
              <h2 style={{ margin: '0.55rem 0 1rem', fontSize: '1.15rem', fontWeight: 700, color: COLORS.textPrimary }}>État et activité</h2>
              <div style={{ display: 'grid', gap: '0.75rem' }}>
                {zonesData.map(zone => {
                  const style = statutStyle[zone.statut];
                  return (
                    <div key={zone.id} style={{ padding: '0.9rem', borderRadius: '12px', border: `1px solid ${style.bg}`, background: '#fafbfc', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <div style={{ flex: 1 }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.4rem' }}>
                          <span style={{ background: style.bg, color: style.text, padding: '3px 8px', borderRadius: '999px', fontSize: '0.7rem', fontWeight: 700 }}>{style.label}</span>
                          <span style={{ fontSize: '0.85rem', fontWeight: 600, color: COLORS.textPrimary }}>{zone.nom}</span>
                        </div>
                        <p style={{ margin: 0, fontSize: '0.8rem', color: COLORS.textSecondary }}>Mesure : {zone.valeur} UFC/cm²</p>
                      </div>
                      <span style={{ background: zone.capteur ? COLORS.conforme.bg : COLORS.attention.bg, color: zone.capteur ? COLORS.conforme.text : COLORS.attention.text, padding: '4px 10px', borderRadius: '999px', fontSize: '0.7rem', fontWeight: 700 }}>
                        {zone.capteur ? '🟢 Actif' : '🟡 Inactif'}
                      </span>
                    </div>
                  );
                })}
              </div>
            </section>
          </div>
        </>
      )}

      <div style={{ display: 'flex', gap: '8px', marginBottom: '1.5rem' }}>
        {[
          { key: 'apercu', label: '📊 Aperçu' },
          { key: 'zones', label: '🗺️ Zones' },
          { key: 'capteurs', label: '📡 Capteurs' },
        ].map(o => (
          <button key={o.key} onClick={() => setOnglet(o.key)}
            style={{ padding: '8px 16px', borderRadius: '10px', border: 'none', cursor: 'pointer', fontSize: '0.85rem', fontWeight: 600,
              background: onglet === o.key ? '#1a2332' : COLORS.bgGray,
              color: onglet === o.key ? '#fff' : COLORS.textSecondary }}>
            {o.label}
          </button>
        ))}
      </div>

      {onglet === 'zones' && (
        <section style={{ background: '#fff', borderRadius: '18px', boxShadow: '0 18px 40px rgba(15,23,42,0.06)', overflow: 'hidden' }}>
          <div style={{ padding: '1.25rem', borderBottom: `1px solid ${COLORS.borderLight}` }}>
            <h2 style={{ margin: 0, fontSize: '1.1rem', fontWeight: 700, color: COLORS.textPrimary }}>Zones de prélèvement</h2>
            <p style={{ margin: '0.5rem 0 0', fontSize: '0.85rem', color: COLORS.textSecondary }}>Configuration et historique des zones</p>
          </div>
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', minWidth: 760, borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ background: COLORS.bgGray }}>
                  {['Zone', 'Type', 'Seuil attention', 'Seuil critique', 'Valeur actuelle', 'Statut', 'Capteur'].map(h => (
                    <th key={h} style={{ padding: '12px 16px', textAlign: 'left', fontSize: '0.75rem', color: COLORS.textSecondary, fontWeight: 700 }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {zonesData.map((z, i) => {
                  const style = statutStyle[z.statut];
                  return (
                    <tr key={i} style={{ borderBottom: `1px solid ${COLORS.borderLight}` }}>
                      <td style={{ padding: '12px 16px', fontWeight: 600, fontSize: '0.85rem', color: COLORS.textPrimary }}>{z.nom}</td>
                      <td style={{ padding: '12px 16px', fontSize: '0.8rem', color: COLORS.textSecondary }}>{z.type}</td>
                      <td style={{ padding: '12px 16px', fontSize: '0.8rem', color: COLORS.textSecondary }}>{z.seuilSurv}</td>
                      <td style={{ padding: '12px 16px', fontSize: '0.8rem', color: COLORS.textSecondary }}>{z.seuilCrit}</td>
                      <td style={{ padding: '12px 16px', fontSize: '0.85rem', fontWeight: 600, color: style.dot }}>{z.valeur}</td>
                      <td style={{ padding: '12px 16px' }}>
                        <span style={{ background: style.bg, color: style.text, padding: '3px 8px', borderRadius: '999px', fontSize: '0.7rem', fontWeight: 600 }}>{style.label}</span>
                      </td>
                      <td style={{ padding: '12px 16px' }}>
                        <span style={{ background: z.capteur ? COLORS.conforme.bg : COLORS.attention.bg, color: z.capteur ? COLORS.conforme.text : COLORS.attention.text, padding: '3px 8px', borderRadius: '999px', fontSize: '0.7rem', fontWeight: 600 }}>
                          {z.capteur ? '🟢 Actif' : '🟡 Inactif'}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {onglet === 'capteurs' && (
        <section style={{ background: '#fff', borderRadius: '18px', boxShadow: '0 18px 40px rgba(15,23,42,0.06)', overflow: 'hidden' }}>
          <div style={{ padding: '1.25rem', borderBottom: `1px solid ${COLORS.borderLight}` }}>
            <h2 style={{ margin: 0, fontSize: '1.1rem', fontWeight: 700, color: COLORS.textPrimary }}>Gestion des capteurs</h2>
            <p style={{ margin: '0.5rem 0 0', fontSize: '0.85rem', color: COLORS.textSecondary }}>Diagnostic et configuration des capteurs connectés</p>
          </div>
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', minWidth: 760, borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ background: COLORS.bgGray }}>
                  {['ID Capteur', 'Zone', 'Dernière mesure', 'Fréquence', 'Batterie', 'Statut'].map(h => (
                    <th key={h} style={{ padding: '12px 16px', textAlign: 'left', fontSize: '0.75rem', color: COLORS.textSecondary, fontWeight: 700 }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {zonesData.map((z, i) => (
                  <tr key={i} style={{ borderBottom: `1px solid ${COLORS.borderLight}` }}>
                    <td style={{ padding: '12px 16px', fontFamily: 'monospace', fontSize: '0.8rem', color: '#2563eb', fontWeight: 600 }}>CPT-00{i + 1}</td>
                    <td style={{ padding: '12px 16px', fontSize: '0.85rem', fontWeight: 600, color: COLORS.textPrimary }}>{z.nom}</td>
                    <td style={{ padding: '12px 16px', fontSize: '0.8rem', color: COLORS.textSecondary }}>26/04/2026 09:30</td>
                    <td style={{ padding: '12px 16px', fontSize: '0.8rem', color: COLORS.textSecondary }}>Toutes les 30 min</td>
                    <td style={{ padding: '12px 16px' }}>
                      <div style={{ width: 60, height: 8, borderRadius: '999px', background: COLORS.bgGray, overflow: 'hidden' }}>
                        <div style={{ width: '85%', height: '100%', background: '#2D6A4F', borderRadius: '999px' }} />
                      </div>
                      <p style={{ margin: '4px 0 0', fontSize: '0.7rem', color: COLORS.textSecondary }}>85%</p>
                    </td>
                    <td style={{ padding: '12px 16px' }}>
                      <span style={{ background: z.capteur ? COLORS.conforme.bg : COLORS.attention.bg, color: z.capteur ? COLORS.conforme.text : COLORS.attention.text, padding: '3px 8px', borderRadius: '999px', fontSize: '0.7rem', fontWeight: 600 }}>
                        {z.capteur ? '🟢 Actif' : '🟡 Inactif'}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}
    </div>
  );
}
