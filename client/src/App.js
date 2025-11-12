import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import JobList from './components/JobList';
import JobForm from './components/JobForm';
import ApplicationForm from './components/ApplicationForm';
import MyApplications from './components/MyApplications';
import Stats from './components/Stats';
import './App.css';

/**
 * Componente principal de la aplicación Remote Jobs
 * Maneja el estado global y la navegación entre vistas
 */
function App() {
  // Estado para la vista actual
  const [currentView, setCurrentView] = useState('jobs'); // 'jobs', 'create-job', 'apply', 'applications', 'stats'

  // Estado para trabajos y postulaciones
  const [jobs, setJobs] = useState([]);
  const [applications, setApplications] = useState([]);
  const [selectedJob, setSelectedJob] = useState(null);

  // Estado para filtros
  const [filters, setFilters] = useState({
    search: '',
    category: '',
    type: ''
  });

  // Estado de carga y errores
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Cargar trabajos al montar el componente
  useEffect(() => {
    fetchJobs();
    fetchApplications();
  }, []);

  /**
   * Obtener trabajos desde la API
   */
  const fetchJobs = async (searchFilters = {}) => {
    setLoading(true);
    setError(null);
    try {
      const params = new URLSearchParams();
      if (searchFilters.search) params.append('search', searchFilters.search);
      if (searchFilters.category) params.append('category', searchFilters.category);
      if (searchFilters.type) params.append('type', searchFilters.type);

      const response = await fetch(`/api/jobs?${params.toString()}`);
      const data = await response.json();

      if (data.success) {
        setJobs(data.data);
      } else {
        throw new Error(data.message || 'Error al cargar trabajos');
      }
    } catch (err) {
      setError(err.message);
      console.error('Error fetching jobs:', err);
    } finally {
      setLoading(false);
    }
  };

  /**
   * Obtener postulaciones desde la API
   */
  const fetchApplications = async () => {
    try {
      const response = await fetch('/api/applications');
      const data = await response.json();

      if (data.success) {
        setApplications(data.data);
      }
    } catch (err) {
      console.error('Error fetching applications:', err);
    }
  };

  /**
   * Crear un nuevo trabajo
   */
  const handleCreateJob = async (jobData) => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch('/api/jobs', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(jobData),
      });

      const data = await response.json();

      if (data.success) {
        await fetchJobs();
        setCurrentView('jobs');
        return { success: true };
      } else {
        throw new Error(data.message || 'Error al crear trabajo');
      }
    } catch (err) {
      setError(err.message);
      return { success: false, error: err.message };
    } finally {
      setLoading(false);
    }
  };

  /**
   * Postular a un trabajo
   */
  const handleApply = async (applicationData) => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch('/api/applications', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(applicationData),
      });

      const data = await response.json();

      if (data.success) {
        await fetchApplications();
        setCurrentView('applications');
        return { success: true, message: '¡Postulación enviada exitosamente!' };
      } else {
        throw new Error(data.message || 'Error al enviar postulación');
      }
    } catch (err) {
      setError(err.message);
      return { success: false, error: err.message };
    } finally {
      setLoading(false);
    }
  };

  /**
   * Aplicar filtros de búsqueda
   */
  const handleFilterChange = (newFilters) => {
    setFilters(newFilters);
    fetchJobs(newFilters);
  };

  /**
   * Navegar a la vista de postulación
   */
  const handleJobClick = (job) => {
    setSelectedJob(job);
    setCurrentView('apply');
  };

  /**
   * Renderizar la vista actual
   */
  const renderView = () => {
    switch (currentView) {
      case 'jobs':
        return (
          <JobList
            jobs={jobs}
            loading={loading}
            error={error}
            filters={filters}
            onFilterChange={handleFilterChange}
            onJobClick={handleJobClick}
          />
        );

      case 'create-job':
        return (
          <JobForm
            onSubmit={handleCreateJob}
            onCancel={() => setCurrentView('jobs')}
            loading={loading}
          />
        );

      case 'apply':
        return (
          <ApplicationForm
            job={selectedJob}
            onSubmit={handleApply}
            onCancel={() => setCurrentView('jobs')}
            loading={loading}
          />
        );

      case 'applications':
        return (
          <MyApplications
            applications={applications}
            onBack={() => setCurrentView('jobs')}
          />
        );

      case 'stats':
        return (
          <Stats
            onBack={() => setCurrentView('jobs')}
          />
        );

      default:
        return null;
    }
  };

  return (
    <div className="App">
      <Header
        currentView={currentView}
        onNavigate={setCurrentView}
      />

      <main className="container section">
        {renderView()}
      </main>

      <footer className="footer">
        <div className="container">
          <p className="text-center">
            © 2025 Remote Jobs App - Encuentra tu trabajo remoto ideal 🌍
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
