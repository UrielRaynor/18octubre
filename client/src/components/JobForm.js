import React, { useState } from 'react';
import './JobForm.css';

/**
 * Componente JobForm - Formulario para crear/publicar vacantes
 */
function JobForm({ onSubmit, onCancel, loading }) {
  const [formData, setFormData] = useState({
    title: '',
    company: '',
    location: '',
    salary: '',
    description: '',
    requirements: '',
    type: 'Full-time',
    category: 'Desarrollo'
  });

  const [errors, setErrors] = useState({});
  const [submitStatus, setSubmitStatus] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    // Limpiar error del campo cuando el usuario empieza a escribir
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: null
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.title.trim()) {
      newErrors.title = 'El título es requerido';
    }

    if (!formData.company.trim()) {
      newErrors.company = 'El nombre de la empresa es requerido';
    }

    if (!formData.location.trim()) {
      newErrors.location = 'La ubicación es requerida';
    }

    if (!formData.description.trim()) {
      newErrors.description = 'La descripción es requerida';
    } else if (formData.description.trim().length < 50) {
      newErrors.description = 'La descripción debe tener al menos 50 caracteres';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    // Convertir requirements de string a array
    const requirementsArray = formData.requirements
      .split('\n')
      .map(req => req.trim())
      .filter(req => req.length > 0);

    const jobData = {
      ...formData,
      requirements: requirementsArray
    };

    const result = await onSubmit(jobData);

    if (result.success) {
      setSubmitStatus({ type: 'success', message: '¡Vacante publicada exitosamente!' });
      // Resetear formulario después de 2 segundos
      setTimeout(() => {
        setFormData({
          title: '',
          company: '',
          location: '',
          salary: '',
          description: '',
          requirements: '',
          type: 'Full-time',
          category: 'Desarrollo'
        });
        setSubmitStatus(null);
      }, 2000);
    } else {
      setSubmitStatus({ type: 'error', message: result.error || 'Error al publicar vacante' });
    }
  };

  return (
    <div className="job-form-container">
      <div className="form-header">
        <h2>📝 Publicar Nueva Vacante</h2>
        <p className="form-subtitle">
          Completa el formulario para publicar una nueva oferta de trabajo remoto
        </p>
      </div>

      {submitStatus && (
        <div className={`alert alert-${submitStatus.type === 'success' ? 'success' : 'error'}`}>
          {submitStatus.message}
        </div>
      )}

      <form onSubmit={handleSubmit} className="job-form">
        <div className="form-section">
          <h3 className="section-title">Información Básica</h3>

          <div className="form-group">
            <label className="form-label">
              Título del Puesto <span className="required">*</span>
            </label>
            <input
              type="text"
              name="title"
              className={`form-input ${errors.title ? 'error' : ''}`}
              placeholder="ej. Senior Full Stack Developer"
              value={formData.title}
              onChange={handleChange}
            />
            {errors.title && <span className="form-error">{errors.title}</span>}
          </div>

          <div className="form-row">
            <div className="form-group">
              <label className="form-label">
                Empresa <span className="required">*</span>
              </label>
              <input
                type="text"
                name="company"
                className={`form-input ${errors.company ? 'error' : ''}`}
                placeholder="ej. TechCorp Remote"
                value={formData.company}
                onChange={handleChange}
              />
              {errors.company && <span className="form-error">{errors.company}</span>}
            </div>

            <div className="form-group">
              <label className="form-label">
                Ubicación <span className="required">*</span>
              </label>
              <input
                type="text"
                name="location"
                className={`form-input ${errors.location ? 'error' : ''}`}
                placeholder="ej. Remoto - Global"
                value={formData.location}
                onChange={handleChange}
              />
              {errors.location && <span className="form-error">{errors.location}</span>}
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Categoría</label>
              <select
                name="category"
                className="form-select"
                value={formData.category}
                onChange={handleChange}
              >
                <option value="Desarrollo">Desarrollo</option>
                <option value="Diseño">Diseño</option>
                <option value="Marketing">Marketing</option>
                <option value="Ventas">Ventas</option>
                <option value="Soporte">Soporte</option>
                <option value="Otros">Otros</option>
              </select>
            </div>

            <div className="form-group">
              <label className="form-label">Tipo de Contrato</label>
              <select
                name="type"
                className="form-select"
                value={formData.type}
                onChange={handleChange}
              >
                <option value="Full-time">Full-time</option>
                <option value="Part-time">Part-time</option>
                <option value="Freelance">Freelance</option>
                <option value="Contrato">Contrato</option>
              </select>
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Rango Salarial</label>
            <input
              type="text"
              name="salary"
              className="form-input"
              placeholder="ej. $80,000 - $120,000"
              value={formData.salary}
              onChange={handleChange}
            />
            <small className="form-help">Opcional - Ayuda a atraer mejores candidatos</small>
          </div>
        </div>

        <div className="form-section">
          <h3 className="section-title">Detalles del Puesto</h3>

          <div className="form-group">
            <label className="form-label">
              Descripción <span className="required">*</span>
            </label>
            <textarea
              name="description"
              className={`form-textarea ${errors.description ? 'error' : ''}`}
              placeholder="Describe el puesto, responsabilidades, y qué hace especial esta oportunidad..."
              value={formData.description}
              onChange={handleChange}
              rows="6"
            />
            <small className="form-help">
              {formData.description.length} caracteres (mínimo 50)
            </small>
            {errors.description && <span className="form-error">{errors.description}</span>}
          </div>

          <div className="form-group">
            <label className="form-label">Requisitos</label>
            <textarea
              name="requirements"
              className="form-textarea"
              placeholder="Escribe cada requisito en una línea nueva:&#10;- 5+ años de experiencia&#10;- Node.js y React&#10;- Inglés avanzado"
              value={formData.requirements}
              onChange={handleChange}
              rows="6"
            />
            <small className="form-help">Un requisito por línea</small>
          </div>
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
            {loading ? 'Publicando...' : 'Publicar Vacante'}
          </button>
        </div>
      </form>
    </div>
  );
}

export default JobForm;
