import React from 'react';
import './JobList.css';

/**
 * Componente JobList - Muestra el listado de vacantes con filtros
 */
function JobList({ jobs, loading, error, filters, onFilterChange, onJobClick }) {
  const handleSearchChange = (e) => {
    onFilterChange({ ...filters, search: e.target.value });
  };

  const handleCategoryChange = (e) => {
    onFilterChange({ ...filters, category: e.target.value });
  };

  const handleTypeChange = (e) => {
    onFilterChange({ ...filters, type: e.target.value });
  };

  if (loading) {
    return (
      <div className="loading-container">
        <div className="spinner"></div>
        <p>Cargando vacantes...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="alert alert-error">
        <strong>Error:</strong> {error}
      </div>
    );
  }

  return (
    <div className="job-list-container">
      <div className="filters-section">
        <h2>Buscar Trabajos Remotos</h2>

        <div className="filters">
          <div className="form-group">
            <input
              type="text"
              className="form-input"
              placeholder="Buscar por título, empresa o descripción..."
              value={filters.search}
              onChange={handleSearchChange}
            />
          </div>

          <div className="filters-row">
            <div className="form-group">
              <select
                className="form-select"
                value={filters.category}
                onChange={handleCategoryChange}
              >
                <option value="">Todas las categorías</option>
                <option value="Desarrollo">Desarrollo</option>
                <option value="Diseño">Diseño</option>
                <option value="Marketing">Marketing</option>
                <option value="Ventas">Ventas</option>
                <option value="Soporte">Soporte</option>
                <option value="Otros">Otros</option>
              </select>
            </div>

            <div className="form-group">
              <select
                className="form-select"
                value={filters.type}
                onChange={handleTypeChange}
              >
                <option value="">Todos los tipos</option>
                <option value="Full-time">Full-time</option>
                <option value="Part-time">Part-time</option>
                <option value="Freelance">Freelance</option>
                <option value="Contrato">Contrato</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      <div className="jobs-count">
        <p>{jobs.length} {jobs.length === 1 ? 'vacante encontrada' : 'vacantes encontradas'}</p>
      </div>

      {jobs.length === 0 ? (
        <div className="no-jobs">
          <p>No se encontraron vacantes con los filtros seleccionados.</p>
          <p className="text-muted">Intenta ajustar los filtros de búsqueda.</p>
        </div>
      ) : (
        <div className="jobs-grid">
          {jobs.map((job) => (
            <JobCard key={job.id} job={job} onClick={() => onJobClick(job)} />
          ))}
        </div>
      )}
    </div>
  );
}

/**
 * Componente JobCard - Tarjeta individual de vacante
 */
function JobCard({ job, onClick }) {
  return (
    <div className="job-card card" onClick={onClick}>
      <div className="job-card-header">
        <h3 className="card-title">{job.title}</h3>
        <div className="job-badges">
          <span className="badge badge-primary">{job.type}</span>
          <span className="badge badge-gray">{job.category}</span>
        </div>
      </div>

      <div className="job-company">
        <strong>{job.company}</strong>
        <span className="job-location">{job.location}</span>
      </div>

      <p className="job-description">{job.description}</p>

      {job.salary && (
        <div className="job-salary">
          <span className="salary-label">💰 Salario:</span>
          <span className="salary-amount">{job.salary}</span>
        </div>
      )}

      {job.requirements && job.requirements.length > 0 && (
        <div className="job-requirements">
          <span className="requirements-label">Requisitos:</span>
          <div className="requirements-list">
            {job.requirements.slice(0, 3).map((req, index) => (
              <span key={index} className="badge badge-gray">{req}</span>
            ))}
            {job.requirements.length > 3 && (
              <span className="badge badge-gray">+{job.requirements.length - 3} más</span>
            )}
          </div>
        </div>
      )}

      <button className="btn btn-primary btn-apply">
        Postular Ahora
      </button>
    </div>
  );
}

export default JobList;
