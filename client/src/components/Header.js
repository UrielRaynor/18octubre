import React from 'react';
import './Header.css';

/**
 * Componente Header - Navegación principal de la aplicación
 */
function Header({ currentView, onNavigate }) {
  return (
    <header className="header">
      <div className="container">
        <div className="header-content">
          <div className="logo">
            <h1>🌍 Remote Jobs</h1>
            <p className="tagline">Encuentra tu trabajo remoto ideal</p>
          </div>

          <nav className="nav">
            <button
              className={`nav-link ${currentView === 'jobs' ? 'active' : ''}`}
              onClick={() => onNavigate('jobs')}
            >
              Ver Vacantes
            </button>
            <button
              className={`nav-link ${currentView === 'create-job' ? 'active' : ''}`}
              onClick={() => onNavigate('create-job')}
            >
              Publicar Vacante
            </button>
            <button
              className={`nav-link ${currentView === 'applications' ? 'active' : ''}`}
              onClick={() => onNavigate('applications')}
            >
              Mis Postulaciones
            </button>
            <button
              className={`nav-link ${currentView === 'stats' ? 'active' : ''}`}
              onClick={() => onNavigate('stats')}
            >
              Estadísticas
            </button>
          </nav>
        </div>
      </div>
    </header>
  );
}

export default Header;
