'use client';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import './globals.css';

const navItems = [
  { href: '/dashboard',      label: 'Tableau de bord', icon: '📊' },
  { href: '/',               label: 'Cartographie',    icon: '🗺️' },
  { href: '/historique',     label: 'Historique',      icon: '📈' },
  { href: '/alertes',        label: 'Alertes',         icon: '🔔' },
  { href: '/administration', label: 'Administration',  icon: '⚙️' },
];

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <html lang="fr">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap" rel="stylesheet" />
      </head>
      <body style={{ display: 'flex', height: '100vh', overflow: 'hidden', background: '#f0f4f8', fontFamily: 'Inter, system-ui, sans-serif' }}>

        {/* Sidebar */}
        <div style={{ width: '200px', flexShrink: 0, background: '#ffffff', borderRight: '1px solid #e2e8f0', display: 'flex', flexDirection: 'column', padding: '1.5rem 0' }}>

          {/* Logo - HygieneMap */}
<div style={{ padding: '0 1.25rem 1.5rem', borderBottom: '1px solid #f0f4f8', marginBottom: '1rem' }}>
  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
    <span style={{ width: 24, height: 24, borderRadius: 7, background: 'linear-gradient(135deg,#60A5FA,#3B82F6)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: 700, fontSize: 13, flexShrink: 0 }}>◇</span>
    <p style={{ color: '#1e293b', fontWeight: 700, fontSize: '1rem', margin: 0 }}><span style={{ color: '#3B82F6' }}>Hygiene</span>Map</p>
  </div>
  <p style={{ color: '#94a3b8', fontSize: '0.7rem', margin: '0.4rem 0 0' }}>Surveillance Micro</p>
</div>

          {/* Navigation */}
          <nav style={{ flex: 1, padding: '0 0.75rem', display: 'flex', flexDirection: 'column', gap: '4px' }}>
            {navItems.map(item => {
              const isActive = pathname === item.href;
              return (
                <Link key={item.href} href={item.href}
                  style={{
                    display: 'flex', alignItems: 'center', gap: '10px',
                    padding: '10px 12px', borderRadius: '8px',
                    textDecoration: 'none', fontSize: '0.85rem',
                    fontWeight: isActive ? 600 : 400,
                    background: isActive ? '#D8F3DC' : 'transparent',
                    color: isActive ? '#2D6A4F' : '#64748b',
                    borderLeft: isActive ? '3px solid #2D6A4F' : '3px solid transparent',
                    transition: 'all 0.15s'
                  }}>
                  <span>{item.icon}</span>
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>

          {/* Footer */}
          <div style={{ padding: '1rem 1.25rem', borderTop: '1px solid #f0f4f8' }}>
            <p style={{ color: '#94a3b8', fontSize: '0.7rem', textAlign: 'center' }}>© 2026 HygieneMap</p>
          </div>
        </div>

        {/* Contenu principal */}
        <main style={{ flex: 1, overflowY: 'auto', overflow: 'hidden' }}>
          {children}
        </main>

      </body>
    </html>
  );
}