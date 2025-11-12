import React from 'react';
import './MyApplications.css';

/**
 * Componente MyApplications - Muestra las postulaciones del usuario
 */
function MyApplications({ applications, onBack }) {
  const getStatusBadgeClass = (status) => {
    switch (status) {
      case 'Pendiente':
        return 'badge-warning';
      case 'Revisando':
        return 'badge-primary';
      case 'Aceptada':
        return 'badge-success';
      case 'Rechazada':
        return 'badge-danger';
      default:
        return 'badge-gray';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'Pendiente':
        return '⏳';
      case 'Revisando':
        return '👀';
      case 'Aceptada':
        return '✅';
      case 'Rechazada':
        return '❌';
      default:
        return '📄';
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('es-ES', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <div className="my-applications-container">
      <div className="applications-header">
        <button className="btn btn-outline" onClick={onBack}>
          ← Volver a Vacantes
        </button>
        <h2>Mis Postulaciones</h2>
        <p className="subtitle">
          {applications.length} {applications.length === 1 ? 'postulación' : 'postulaciones'} en total
        </p>
      </div>

      {applications.length === 0 ? (
        <div className="no-applications">
          <div className="empty-state">
            <span className="empty-icon">📋</span>
            <h3>No tienes postulaciones aún</h3>
            <p>Explora las vacantes disponibles y postula a las que te interesen.</p>
            <button className="btn btn-primary" onClick={onBack}>
              Ver Vacantes
            </button>
          </div>
        </div>
      ) : (
        <div className="applications-list">
          {applications.map((app) => (
            <ApplicationCard
              key={app.id}
              application={app}
              getStatusBadgeClass={getStatusBadgeClass}
              getStatusIcon={getStatusIcon}
              formatDate={formatDate}
            />
          ))}
        </div>
      )}
    </div>
  );
}

/**
 * Componente ApplicationCard - Tarjeta individual de postulación
 */
function ApplicationCard({ application, getStatusBadgeClass, getStatusIcon, formatDate }) {
  return (
    <div className="application-card card">
      <div className="application-header">
        <div className="job-info">
          <h3 className="job-title">{application.jobTitle}</h3>
          <p className="company-name">{application.jobCompany}</p>
        </div>
        <div className="status-badge">
          <span className={`badge ${getStatusBadgeClass(application.status)}`}>
            {getStatusIcon(application.status)} {application.status}
          </span>
        </div>
      </div>

      <div className="application-details">
        <div className="detail-row">
          <span className="detail-label">Nombre:</span>
          <span className="detail-value">{application.name}</span>
        </div>
        <div className="detail-row">
          <span className="detail-label">Email:</span>
          <span className="detail-value">{application.email}</span>
        </div>
        {application.phone && application.phone !== 'No especificado' && (
          <div className="detail-row">
            <span className="detail-label">Teléfono:</span>
            <span className="detail-value">{application.phone}</span>
          </div>
        )}
        <div className="detail-row">
          <span className="detail-label">Fecha de postulación:</span>
          <span className="detail-value">{formatDate(application.appliedAt)}</span>
        </div>
      </div>

      {application.coverLetter && (
        <div className="cover-letter-section">
          <h4>Carta de presentación:</h4>
          <p className="cover-letter-text">{application.coverLetter}</p>
        </div>
      )}

      {application.resumeUrl && (
        <div className="resume-link">
          <a
            href={application.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-small btn-outline"
          >
            📎 Ver CV/Resume
          </a>
        </div>
      )}
    </div>
  );
}

export default MyApplications;
