import React, { useState } from 'react';
import './ApplicationForm.css';

/**
 * Componente ApplicationForm - Formulario para postular a una vacante
 */
function ApplicationForm({ job, onSubmit, onCancel, loading }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    coverLetter: '',
    resumeUrl: ''
  });

  const [errors, setErrors] = useState({});
  const [submitStatus, setSubmitStatus] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    // Limpiar error del campo
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: null
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = 'El nombre es requerido';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'El email es requerido';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Email inválido';
    }

    if (formData.phone && !/^[\d\s\-\+\(\)]+$/.test(formData.phone)) {
      newErrors.phone = 'Teléfono inválido';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    const applicationData = {
      ...formData,
      jobId: job.id
    };

    const result = await onSubmit(applicationData);

    if (result.success) {
      setSubmitStatus({ type: 'success', message: result.message });
      setTimeout(() => {
        // Redirigir después de mostrar el mensaje
      }, 2000);
    } else {
      setSubmitStatus({ type: 'error', message: result.error });
    }
  };

  if (!job) {
    return (
      <div className="alert alert-error">
        No se ha seleccionado ninguna vacante
      </div>
    );
  }

  return (
    <div className="application-form-container">
      {/* Información del trabajo */}
      <div className="job-info-section">
        <h2>Postular a esta vacante</h2>
        <div className="job-info-card">
          <h3>{job.title}</h3>
          <div className="job-meta">
            <span className="company-name">{job.company}</span>
            <span className="separator">•</span>
            <span className="location">{job.location}</span>
          </div>
          <div className="job-tags">
            <span className="badge badge-primary">{job.type}</span>
            <span className="badge badge-gray">{job.category}</span>
            {job.salary && <span className="badge badge-success">💰 {job.salary}</span>}
          </div>
        </div>
      </div>

      {submitStatus && (
        <div className={`alert alert-${submitStatus.type === 'success' ? 'success' : 'error'}`}>
          {submitStatus.message}
        </div>
      )}

      {/* Formulario de postulación */}
      <form onSubmit={handleSubmit} className="application-form">
        <div className="form-section">
          <h3 className="section-title">Información Personal</h3>

          <div className="form-group">
            <label className="form-label">
              Nombre Completo <span className="required">*</span>
            </label>
            <input
              type="text"
              name="name"
              className={`form-input ${errors.name ? 'error' : ''}`}
              placeholder="Juan Pérez"
              value={formData.name}
              onChange={handleChange}
            />
            {errors.name && <span className="form-error">{errors.name}</span>}
          </div>

          <div className="form-row">
            <div className="form-group">
              <label className="form-label">
                Email <span className="required">*</span>
              </label>
              <input
                type="email"
                name="email"
                className={`form-input ${errors.email ? 'error' : ''}`}
                placeholder="juan@ejemplo.com"
                value={formData.email}
                onChange={handleChange}
              />
              {errors.email && <span className="form-error">{errors.email}</span>}
            </div>

            <div className="form-group">
              <label className="form-label">Teléfono</label>
              <input
                type="tel"
                name="phone"
                className={`form-input ${errors.phone ? 'error' : ''}`}
                placeholder="+1 234 567 8900"
                value={formData.phone}
                onChange={handleChange}
              />
              {errors.phone && <span className="form-error">{errors.phone}</span>}
            </div>
          </div>
        </div>

        <div className="form-section">
          <h3 className="section-title">Documentos y Carta de Presentación</h3>

          <div className="form-group">
            <label className="form-label">URL de tu CV/Resume</label>
            <input
              type="url"
              name="resumeUrl"
              className="form-input"
              placeholder="https://drive.google.com/file/..."
              value={formData.resumeUrl}
              onChange={handleChange}
            />
            <small className="form-help">
              Comparte un enlace público a tu CV (Google Drive, Dropbox, etc.)
            </small>
          </div>

          <div className="form-group">
            <label className="form-label">Carta de Presentación</label>
            <textarea
              name="coverLetter"
              className="form-textarea"
              placeholder="Cuéntanos por qué eres el candidato ideal para este puesto..."
              value={formData.coverLetter}
              onChange={handleChange}
              rows="8"
            />
            <small className="form-help">
              Opcional - Destaca tu experiencia relevante y motivación
            </small>
          </div>
        </div>

        <div className="requirements-info">
          <h4>Requisitos del puesto:</h4>
          {job.requirements && job.requirements.length > 0 ? (
            <ul>
              {job.requirements.map((req, index) => (
                <li key={index}>{req}</li>
              ))}
            </ul>
          ) : (
            <p className="text-muted">No se especificaron requisitos</p>
          )}
        </div>

        <div className="form-actions">
          <button
            type="button"
            className="btn btn-outline"
            onClick={onCancel}
            disabled={loading}
          >
            Cancelar
          </button>
          <button
            type="submit"
            className="btn btn-primary"
            disabled={loading}
          >
            {loading ? 'Enviando...' : 'Enviar Postulación'}
          </button>
        </div>
      </form>
    </div>
  );
}

export default ApplicationForm;
