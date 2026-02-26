import { useRef } from 'react';
import { exportToJSON, exportToCSV, importFromJSON } from '../utils/taskUtils';
import './ExportImport.css';

const ExportImport = ({ tasks, onImport }) => {
  const fileInputRef = useRef(null);

  const handleExportJSON = () => {
    exportToJSON(tasks);
  };

  const handleExportCSV = () => {
    exportToCSV(tasks);
  };

  const handleImportClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      importFromJSON(file, (importedTasks) => {
        onImport(importedTasks);
      });
      // Reset file input
      e.target.value = '';
    }
  };

  return (
    <div className="export-import">
      <button className="action-btn export-json-btn" onClick={handleExportJSON}>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
          <polyline points="7 10 12 15 17 10"></polyline>
          <line x1="12" y1="15" x2="12" y2="3"></line>
        </svg>
        Export JSON
      </button>

      <button className="action-btn export-csv-btn" onClick={handleExportCSV}>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
          <polyline points="7 10 12 15 17 10"></polyline>
          <line x1="12" y1="15" x2="12" y2="3"></line>
        </svg>
        Export CSV
      </button>

      <button className="action-btn import-btn" onClick={handleImportClick}>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
          <polyline points="17 8 12 3 7 8"></polyline>
          <line x1="12" y1="3" x2="12" y2="15"></line>
        </svg>
        Import
      </button>

      <input
        ref={fileInputRef}
        type="file"
        accept=".json"
        onChange={handleFileChange}
        style={{ display: 'none' }}
      />
    </div>
  );
};

export default ExportImport;
