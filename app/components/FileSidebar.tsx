'use client';

import React, { useState } from 'react';
import Sidebar from './Sidebar';
import { Zone, SamplingPoint } from '../data/factoryData';
import { LabResult, ParameterType } from '../utils/labParser';

export interface FileEntry {
  id: string;
  name: string;
  parameter: ParameterType;
  count: number;
  date: string;
  weekNum: string;
  reportRef: string;
}

interface Props {
  files: FileEntry[];
  activeFileId: string | null;
  onSelectFile: (id: string) => void;
  onRemoveFile: (id: string) => void;
  onClearAll: () => void;
  onUpload: () => void;
  onDropFiles: (files: FileList | null) => void;
  selectedZone: Zone | null;
  selectedPoint: SamplingPoint | null;
  results: Map<string, LabResult[]>;
  onCloseDetails: () => void;
  onSelectPoint: (point: SamplingPoint) => void;
  onBackToZone: () => void;
  onCloseSidebar: () => void;
  isLoading: boolean;
}

const PARAM_COLOR: Record<ParameterType, string> = {
  enterobacteries: '#3B82F6',
  salmonelles:     '#d97706',
  unknown:         '#6b7280',
};
const PARAM_SHORT: Record<ParameterType, string> = {
  enterobacteries: 'EB',
  salmonelles:     'Salm.',
  unknown:         '?',
};

export default function FileSidebar({ files, activeFileId, onSelectFile, onRemoveFile, onClearAll, onUpload, onDropFiles, selectedZone, selectedPoint, results, onCloseDetails, onSelectPoint, onBackToZone, onCloseSidebar, isLoading }: Props) {
  const [dragActive, setDragActive] = useState(false);

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setDragActive(true);
  };

  const handleDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
    if (e.currentTarget.contains(e.relatedTarget as Node | null)) return;
    setDragActive(false);
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setDragActive(false);
    onDropFiles(e.dataTransfer.files);
  };

  return (
    <div
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      style={{
        width: 240,
minWidth: 240, height: '100%',
        background: dragActive ? '#eff6ff' : '#ffffff',
        border: dragActive ? '2px dashed #3b82f6' : '1px solid #e2e8f0',
        display: 'flex', flexDirection: 'column',
        fontFamily: 'Inter, Arial, sans-serif',
      }}>
      {/* Header */}
      <div style={{ padding: '12px 12px 10px', borderBottom: '1px solid #e2e8f0', background: '#f8fafc', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ fontSize: 12, fontWeight: 800, color: '#0f172a', display: 'flex', alignItems: 'center', gap: 6 }}>
          <span>📂</span> Bulletins d'analyse
        </div>
        <button
          onClick={onCloseSidebar}
          title="Masquer le panneau"
          style={{
            background: 'none', border: 'none', cursor: 'pointer', color: '#94a3b8', fontSize: 16, padding: '4px',
          }}
          onMouseEnter={e => (e.currentTarget.style.color = '#3B82F6')}
          onMouseLeave={e => (e.currentTarget.style.color = '#94a3b8')}
        >
          ✕
        </button>
      </div>
      <div style={{ padding: '8px 10px' }}>
  <button
    onClick={onUpload}
    disabled={isLoading}
    style={{
      width: '100%',
      padding: '7px 0',
      borderRadius: 6,
      background: isLoading ? '#f1f5f9' : '#EFF6FF',
      color: isLoading ? '#94a3b8' : '#3B82F6',
      border: `1px solid ${isLoading ? '#e2e8f0' : '#BFDBFE'}`,
      cursor: 'pointer',
      fontSize: 11,
      fontWeight: 600,
    }}
  >
    {isLoading ? '⏳ Traitement...' : '+ Importer un bulletin'}
  </button>

  {files.length === 0 && (
    <div
      style={{
        fontSize: 9,
        color: '#94a3b8',
        marginTop: 4,
        textAlign: 'center',
      }}
    >
      DOCX • CSV • XLSX
    </div>
  )}
</div>
      {/* Body: file list + details */}
      <div style={{ flex: 1, overflowY: 'auto', padding: '6px 0', display: 'flex', flexDirection: 'column' }}>
        <div style={{ flex: 1, minHeight: 0 }}>
          {files.length === 0 ? (
            <div style={{ padding: '24px 14px', textAlign: 'center', color: '#94a3b8', fontSize: 11, lineHeight: 1.6 }}>
              <div style={{ fontSize: 28, marginBottom: 8 }}>🧫</div>
              Aucun bulletin.<br/>
              Importez vos fichiers<br/>
              <span style={{ color: '#cbd5e0', fontSize: 10 }}>Ils seront sauvegardés<br/>automatiquement</span>
            </div>
          ) : (
            files.map(f => {
              const isActive = f.id === activeFileId;
              const pc = PARAM_COLOR[f.parameter];
              return (
                <div key={f.id}
                onClick={() => onSelectFile(f.id)}
                style={{
                  margin: '2px 8px', padding: '8px 10px', borderRadius: 8,
                  background: isActive ? '#f0f7ff' : 'transparent',
                  border: `1px solid ${isActive ? pc + '88' : 'transparent'}`,
                  cursor: 'pointer', position: 'relative',
                  transition: 'background 0.12s',
                }}
                onMouseEnter={e => { if (!isActive) (e.currentTarget as HTMLDivElement).style.background = '#f8fafc'; }}
                onMouseLeave={e => { if (!isActive) (e.currentTarget as HTMLDivElement).style.background = 'transparent'; }}
              >
                {/* Active bar */}
                {isActive && (
                  <div style={{ position: 'absolute', left: 0, top: '15%', bottom: '15%', width: 3, borderRadius: '0 3px 3px 0', background: pc }} />
                )}

                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 4 }}>
                  <span style={{ fontSize: 10, fontWeight: 700, padding: '1px 7px', borderRadius: 999, background: pc + '18', color: pc }}>
                    {PARAM_SHORT[f.parameter]}
                  </span>
                  <button
                    onClick={e => { e.stopPropagation(); onRemoveFile(f.id); }}
                    title="Supprimer"
                    style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#cbd5e0', fontSize: 16, lineHeight: 1, padding: '0 2px' }}
                    onMouseEnter={e => (e.currentTarget.style.color = '#9B2226')}
                    onMouseLeave={e => (e.currentTarget.style.color = '#cbd5e0')}
                  >×</button>
                </div>

                {/* Name */}
                <div style={{ fontSize: 11, fontWeight: 600, color: '#1e293b', marginBottom: 2, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}
                  title={f.name}>
                  {f.name.replace(/\.(docx?|csv|xlsx?)$/i, '')}
                </div>

                {/* Meta */}
                <div style={{ fontSize: 10, color: '#64748b' }}>
                  {f.weekNum ? `Semaine ${f.weekNum}` : ''}{f.weekNum && f.date ? ' · ' : ''}{f.date}
                </div>
                <div style={{ fontSize: 10, color: '#94a3b8', display: 'flex', alignItems: 'center', gap: 4, marginTop: 1 }}>
                  <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#94a3b8', display: 'inline-block' }} />
                  {f.count} points
                </div>
              </div>
            );
          })
        )}
        </div>

        <div style={{ padding: '14px 12px', borderTop: '1px solid #e2e8f0', background: '#f8fafc' }}>
          {selectedZone ? (
            <Sidebar
              zone={selectedZone}
              point={selectedPoint}
              results={results}
              onClose={onCloseDetails}
              onSelectPoint={onSelectPoint}
              onBackToZone={onBackToZone}
            />
          ) : (
            <div style={{ fontSize: 11, color: '#475569', lineHeight: 1.6 }}>
              Sélectionnez une zone sur la carte pour afficher les résultats et les points de prélèvement.
            </div>
          )}
        </div>
      </div>

      {/* Footer */}
      <div style={{ padding: '8px 12px', borderTop: '1px solid #e2e8f0', background: '#f8fafc' }}>
        {/* Legend */}
        <div style={{ display: 'flex', justifyContent: 'space-between', gap: 4 }}>
          {[
            { c: '#2D6A4F', l: 'Conforme' },
            { c: '#BC6C25', l: 'Attention' },
            { c: '#9B2226', l: 'Non conf.' },
            { c: '#6B7280', l: 'Sans don.' },
          ].map(({ c, l }) => (
            <div key={l} title={l} style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: 9, color: '#64748b' }}>
              <span style={{ width: 8, height: 8, borderRadius: '50%', background: c, display: 'inline-block' }} />
              {l}
            </div>
          ))}
        </div>
        {/* Clear all */}
        {files.length > 0 && (
          <button onClick={() => { if (confirm('Effacer tous les bulletins sauvegardés ?')) onClearAll(); }}
            style={{ marginTop: 8, width: '100%', padding: '5px 0', borderRadius: 6, border: '1px solid #F8D7DA', background: 'white', color: '#9B2226', fontSize: 10, fontWeight: 600, cursor: 'pointer' }}>
            🗑 Effacer tout
          </button>
        )}
      </div>
    </div>
  );
}
