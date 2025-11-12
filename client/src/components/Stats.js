import React, { useState, useEffect } from 'react';
import './Stats.css';

/**
 * Componente Stats - Muestra estadísticas de la aplicación
 */
function Stats({ onBack }) {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch('/api/stats');
      const data = await response.json();

      if (data.success) {
        setStats(data.data);
      } else {
        throw new Error(data.message || 'Error al cargar estadísticas');
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="stats-container">
        <button className="btn btn-outline mb-3" onClick={onBack}>
          ← Volver
        </button>
        <div className="loading-container">
          <div className="spinner"></div>
          <p>Cargando estadísticas...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="stats-container">
        <button className="btn btn-outline mb-3" onClick={onBack}>
          ← Volver
        </button>
        <div className="alert alert-error">
          <strong>Error:</strong> {error}
        </div>
      </div>
    );
  }

  if (!stats) {
    return null;
  }

  return (
    <div className="stats-container">
      <div className="stats-header">
        <button className="btn btn-outline" onClick={onBack}>
          ← Volver
        </button>
        <h2>📊 Estadísticas</h2>
        <p className="subtitle">Resumen general de la plataforma</p>
      </div>

      {/* Estadísticas principales */}
      <div className="stats-grid">
        <StatCard
          icon="💼"
          title="Total de Vacantes"
          value={stats.totalJobs}
          color="primary"
        />
        <StatCard
          icon="📝"
          title="Total de Postulaciones"
          value={stats.totalApplications}
          color="secondary"
        />
        <StatCard
          icon="⏳"
          title="Postulaciones Pendientes"
          value={stats.applicationsByStatus.pending}
          color="warning"
        />
        <StatCard
          icon="✅"
          title="Postulaciones Aceptadas"
          value={stats.applicationsByStatus.accepted}
          color="success"
        />
      </div>

      {/* Postulaciones por estado */}
      <div className="stats-section">
        <h3>Estado de Postulaciones</h3>
        <div className="status-breakdown">
          <StatusBar
            label="Pendientes"
            count={stats.applicationsByStatus.pending}
            total={stats.totalApplications}
            color="warning"
          />
          <StatusBar
            label="En Revisión"
            count={stats.applicationsByStatus.reviewing}
            total={stats.totalApplications}
            color="primary"
          />
          <StatusBar
            label="Aceptadas"
            count={stats.applicationsByStatus.accepted}
            total={stats.totalApplications}
            color="success"
          />
          <StatusBar
            label="Rechazadas"
            count={stats.applicationsByStatus.rejected}
            total={stats.totalApplications}
            color="danger"
          />
        </div>
      </div>

      {/* Vacantes por categoría */}
      <div className="stats-section">
        <h3>Vacantes por Categoría</h3>
        <div className="category-grid">
          {Object.entries(stats.jobsByCategory).map(([category, count]) => (
            <div key={category} className="category-card">
              <span className="category-name">{category}</span>
              <span className="category-count">{count}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Vacantes por tipo */}
      <div className="stats-section">
        <h3>Vacantes por Tipo de Contrato</h3>
        <div className="type-grid">
          {Object.entries(stats.jobsByType).map(([type, count]) => (
            <div key={type} className="type-card card">
              <div className="type-info">
                <span className="type-name">{type}</span>
                <span className="type-count">{count} vacantes</span>
              </div>
              <div className="type-percentage">
                {((count / stats.totalJobs) * 100).toFixed(1)}%
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/**
 * Componente StatCard - Tarjeta de estadística individual
 */
function StatCard({ icon, title, value, color }) {
  return (
    <div className={`stat-card card stat-${color}`}>
      <div className="stat-icon">{icon}</div>
      <div className="stat-info">
        <div className="stat-value">{value}</div>
        <div className="stat-title">{title}</div>
      </div>
    </div>
  );
}

/**
 * Componente StatusBar - Barra de progreso para estados
 */
function StatusBar({ label, count, total, color }) {
  const percentage = total > 0 ? (count / total) * 100 : 0;

  return (
    <div className="status-bar">
      <div className="status-bar-header">
        <span className="status-label">{label}</span>
        <span className="status-count">
          {count} ({percentage.toFixed(1)}%)
        </span>
      </div>
      <div className="progress-bar">
        <div
          className={`progress-fill progress-${color}`}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
}

export default Stats;
