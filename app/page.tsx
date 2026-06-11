'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import FactoryMap from './components/FactoryMap';
import FileSidebar from './components/FileSidebar';
import TopBar from './components/UploadPanel';
import { Zone, SamplingPoint } from './data/factoryData';
import { parseFile } from './utils/labParser';
import { usePersistedFiles } from './hooks/usePersistedFiles';
import { getLevel } from './utils/labParser';

export default function Home() {
  const { fileEntries, activeFileId, activeResults, hydrated, addFile, removeFile, clearAll, setActiveFileId } = usePersistedFiles();
  const [isLoading, setIsLoading] = useState(false);
  const [selectedZone, setSelectedZone] = useState<Zone | null>(null);
  const [selectedPoint, setSelectedPoint] = useState<SamplingPoint | null>(null);
  const [notification, setNotification] = useState<{ message: string; type: 'success' | 'error' | 'info' } | null>(null);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!notification) return;
    const timer = window.setTimeout(() => setNotification(null), 4500);
    return () => window.clearTimeout(timer);
  }, [notification]);

  const showNotification = (message: string, type: 'success' | 'error' | 'info' = 'info') => {
    setNotification({ message, type });
  };

  async function handleFiles(files: FileList | null) {
    if (!files || files.length === 0) return;
    setIsLoading(true);
    let importedCount = 0;

    for (const file of Array.from(files)) {
      const ext = file.name.split('.').pop()?.toLowerCase() ?? '';
      if (!['docx', 'doc', 'csv', 'xlsx', 'xls'].includes(ext)) {
        showNotification(`Format non supporté : ${file.name}`, 'error');
        continue;
      }

      try {
        const results = await parseFile(file);
        if (results.length === 0) {
          showNotification(`Aucun résultat trouvé dans ${file.name}`, 'error');
          continue;
        }
        addFile(results, file.name);
        importedCount += 1;
      } catch (e: unknown) {
        showNotification(e instanceof Error ? `${file.name} : ${e.message}` : `Erreur lors de l'import de ${file.name}`, 'error');
      }
    }

    if (importedCount > 0) {
      showNotification(`${importedCount} fichier(s) importé(s) avec succès.`, 'success');
    }

    setIsLoading(false);
    if (inputRef.current) inputRef.current.value = '';
  }

  const handleDropFiles = async (files: FileList | null) => {
    await handleFiles(files);
  };

  const activeFile = useMemo(() => fileEntries.find(f => f.id === activeFileId) ?? null, [fileEntries, activeFileId]);

  // Calculate global health score based on active results
  const globalHealthScore = useMemo(() => {
    if (activeResults.size === 0) return 100;
    let totalScore = 0;
    let count = 0;
    activeResults.forEach(resultsArray => {
      resultsArray.forEach(result => {
        const level = getLevel(result);
        const status =
          level === 'green' || level === 'absent' ? 100 :
          level === 'orange' ? 60 :
          20;
        totalScore += status;
        count += 1;
      });
    });
    return count === 0 ? 100 : Math.round(totalScore / count);
  }, [activeResults]);

  const scoreColor = globalHealthScore >= 80 ? '#2D6A4F' : globalHealthScore >= 60 ? '#BC6C25' : '#9B2226';
  const scoreLabel = globalHealthScore >= 80 ? '🟢 Sain' : globalHealthScore >= 60 ? '🟡 Dégradé' : '🔴 Critique';

  // Don't render until hydrated to avoid localStorage mismatch
  if (!hydrated) return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100vh', background: '#f8fafc', color: '#94a3b8', fontFamily: 'Inter, Arial, sans-serif', fontSize: 14 }}>
      Chargement…
    </div>
  );

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100vh', overflow: 'hidden', fontFamily: 'Inter, Arial, sans-serif' }}>
      <TopBar activeFile={activeFile} />

      {notification && (
        <div style={{
          position: 'absolute', top: 72, left: '50%', transform: 'translateX(-50%)', zIndex: 20,
          minWidth: 280, padding: '10px 14px', borderRadius: 14,
          background: notification.type === 'error' ? '#F8D7DA' : notification.type === 'success' ? '#D8F3DC' : '#EFF6FF',
          color: notification.type === 'error' ? '#9B2226' : notification.type === 'success' ? '#2D6A4F' : '#3B82F6',
          boxShadow: '0 16px 45px rgba(15,23,42,0.12)', fontSize: 13, fontWeight: 600, textAlign: 'center',
        }}>
          {notification.message}
        </div>
      )}

      <div style={{ display: 'flex', flex: 1, overflow: 'hidden' }}>
        {/* Collapsible sidebar toggle button */}
        {!sidebarOpen && (
          <button
            onClick={() => setSidebarOpen(true)}
            title="Afficher les bulletins"
            style={{
              position: 'absolute', left: 10, top: 90, zIndex: 15,
              width: 40, height: 40, borderRadius: 8,
              background: '#ffffff', border: '1px solid #e2e8f0',
              cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center',
              color: '#3B82F6', fontSize: 18, boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
            }}
          >
            ☰
          </button>
        )}

        {/* Left file sidebar */}
       {/* Left file sidebar - cachée, gérée par notre sidebar */}
{/* Left file sidebar */}
{sidebarOpen && (
  <FileSidebar
    files={fileEntries}
    activeFileId={activeFileId}
    onSelectFile={id => { setActiveFileId(id); setSelectedZone(null); setSelectedPoint(null); }}
    onRemoveFile={removeFile}
    onClearAll={clearAll}
    onUpload={() => inputRef.current?.click()}
    onDropFiles={handleDropFiles}
    selectedZone={selectedZone}
    selectedPoint={selectedPoint}
    results={activeResults}
    onCloseDetails={() => { setSelectedZone(null); setSelectedPoint(null); }}
    onSelectPoint={pt => setSelectedPoint(pt)}
    onBackToZone={() => setSelectedPoint(null)}
    onCloseSidebar={() => setSidebarOpen(false)}
    isLoading={isLoading}
  />
)}
        <input ref={inputRef} type="file" accept=".docx,.doc,.csv,.xlsx,.xls" multiple
          style={{ display: 'none' }} onChange={e => handleFiles(e.target.files)} />

        {/* Map */}
        <div style={{ flex: 1, position: 'relative', overflow: 'hidden' }}>
          <FactoryMap
            results={activeResults}
            selectedZone={selectedZone}
            onSelectZone={zone => { setSidebarOpen(true); setSelectedZone(zone); setSelectedPoint(null); }}
            onSelectPoint={(pt, zone) => { setSidebarOpen(true); setSelectedZone(zone); setSelectedPoint(pt); }}
          />
          {/* Compact floating health badge (top-right) */}
          {activeResults.size > 0 && (
            <div
              title="Indice sanitaire global"
              style={{
                position: 'absolute', top: 15, right: 64, zIndex: 11,
                display: 'flex', alignItems: 'center', gap: 8,
                padding: '6px 12px', borderRadius: 999,
                background: 'rgba(255,255,255,0.95)', border: '1px solid #e2e8f0',
                boxShadow: '0 2px 10px rgba(15,23,42,0.12)', pointerEvents: 'none',
              }}
            >
              <span style={{ width: 9, height: 9, borderRadius: '50%', background: scoreColor, display: 'inline-block' }} />
              <span style={{ fontSize: 16, fontWeight: 800, color: scoreColor, lineHeight: 1 }}>{globalHealthScore}</span>
              <span style={{ fontSize: 10, color: '#94a3b8', fontWeight: 600 }}>/100</span>
              <span style={{ fontSize: 11, fontWeight: 600, color: '#475569', borderLeft: '1px solid #e2e8f0', paddingLeft: 8 }}>{scoreLabel}</span>
            </div>
          )}

          {activeResults.size > 0 && !selectedZone && (
            <div style={{ position: 'absolute', bottom: 12, left: '50%', transform: 'translateX(-50%)', pointerEvents: 'none' }}>
              <div style={{ padding: '5px 14px', borderRadius: 999, background: 'rgba(255,255,255,0.92)', border: '1px solid #e2e8f0', fontSize: 11, color: '#64748b', boxShadow: '0 1px 4px rgba(0,0,0,0.1)' }}>
                Cliquez sur une zone · Scroll pour zoomer · Glissez pour naviguer
              </div>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
