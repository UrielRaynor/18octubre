/**
 * Remote Jobs Application - Backend Server
 * Node.js + Express API para gestión de vacantes y postulaciones remotas
 * Sin base de datos - Almacenamiento en memoria
 */

const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware para parsear JSON
app.json({ limit: '10mb' });
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Servir archivos estáticos desde la carpeta public
app.use(express.static(path.join(__dirname, '../public')));

// ============================================
// ALMACENAMIENTO EN MEMORIA
// ============================================

// Base de datos en memoria para vacantes
let jobs = [
  {
    id: 1,
    title: 'Senior Full Stack Developer',
    company: 'TechCorp Remote',
    location: 'Remoto - Global',
    salary: '$80,000 - $120,000',
    description: 'Buscamos desarrollador Full Stack con experiencia en Node.js y React para proyecto internacional.',
    requirements: ['5+ años de experiencia', 'Node.js', 'React', 'PostgreSQL', 'Inglés avanzado'],
    type: 'Full-time',
    category: 'Desarrollo',
    createdAt: new Date().toISOString()
  },
  {
    id: 2,
    title: 'UX/UI Designer',
    company: 'Design Studio',
    location: 'Remoto - Latinoamérica',
    salary: '$50,000 - $70,000',
    description: 'Diseñador UX/UI para productos digitales con enfoque en experiencia de usuario.',
    requirements: ['3+ años de experiencia', 'Figma', 'Adobe XD', 'Portfolio requerido'],
    type: 'Full-time',
    category: 'Diseño',
    createdAt: new Date().toISOString()
  },
  {
    id: 3,
    title: 'Content Writer - Español',
    company: 'Content Agency',
    location: 'Remoto - Cualquier ubicación',
    salary: '$30,000 - $45,000',
    description: 'Redactor de contenido en español para blogs y redes sociales.',
    requirements: ['Español nativo', 'SEO básico', 'Portfolio de escritura'],
    type: 'Part-time',
    category: 'Marketing',
    createdAt: new Date().toISOString()
  }
];

// Base de datos en memoria para postulaciones
let applications = [];

// Contadores para IDs autoincrementales
let jobIdCounter = jobs.length + 1;
let applicationIdCounter = 1;

// ============================================
// ENDPOINTS - VACANTES (JOBS)
// ============================================

/**
 * GET /api/jobs
 * Obtener todas las vacantes con filtros opcionales
 * Query params: category, type, search
 */
app.get('/api/jobs', (req, res) => {
  try {
    let filteredJobs = [...jobs];

    // Filtro por categoría
    if (req.query.category) {
      filteredJobs = filteredJobs.filter(job =>
        job.category.toLowerCase() === req.query.category.toLowerCase()
      );
    }

    // Filtro por tipo (Full-time, Part-time)
    if (req.query.type) {
      filteredJobs = filteredJobs.filter(job =>
        job.type.toLowerCase() === req.query.type.toLowerCase()
      );
    }

    // Búsqueda por título o descripción
    if (req.query.search) {
      const searchTerm = req.query.search.toLowerCase();
      filteredJobs = filteredJobs.filter(job =>
        job.title.toLowerCase().includes(searchTerm) ||
        job.description.toLowerCase().includes(searchTerm) ||
        job.company.toLowerCase().includes(searchTerm)
      );
    }

    // Ordenar por fecha de creación (más recientes primero)
    filteredJobs.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

    res.json({
      success: true,
      count: filteredJobs.length,
      data: filteredJobs
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error al obtener vacantes',
      error: error.message
    });
  }
});

/**
 * GET /api/jobs/:id
 * Obtener una vacante específica por ID
 */
app.get('/api/jobs/:id', (req, res) => {
  try {
    const jobId = parseInt(req.params.id);
    const job = jobs.find(j => j.id === jobId);

    if (!job) {
      return res.status(404).json({
        success: false,
        message: 'Vacante no encontrada'
      });
    }

    res.json({
      success: true,
      data: job
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error al obtener vacante',
      error: error.message
    });
  }
});

/**
 * POST /api/jobs
 * Crear una nueva vacante
 * Body: { title, company, location, salary, description, requirements[], type, category }
 */
app.post('/api/jobs', (req, res) => {
  try {
    const { title, company, location, salary, description, requirements, type, category } = req.body;

    // Validación básica
    if (!title || !company || !location || !description) {
      return res.status(400).json({
        success: false,
        message: 'Campos requeridos: title, company, location, description'
      });
    }

    const newJob = {
      id: jobIdCounter++,
      title,
      company,
      location,
      salary: salary || 'No especificado',
      description,
      requirements: requirements || [],
      type: type || 'Full-time',
      category: category || 'Otros',
      createdAt: new Date().toISOString()
    };

    jobs.push(newJob);

    res.status(201).json({
      success: true,
      message: 'Vacante creada exitosamente',
      data: newJob
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error al crear vacante',
      error: error.message
    });
  }
});

/**
 * PUT /api/jobs/:id
 * Actualizar una vacante existente
 */
app.put('/api/jobs/:id', (req, res) => {
  try {
    const jobId = parseInt(req.params.id);
    const jobIndex = jobs.findIndex(j => j.id === jobId);

    if (jobIndex === -1) {
      return res.status(404).json({
        success: false,
        message: 'Vacante no encontrada'
      });
    }

    const updatedJob = {
      ...jobs[jobIndex],
      ...req.body,
      id: jobId, // Asegurar que el ID no cambie
      createdAt: jobs[jobIndex].createdAt // Preservar fecha de creación
    };

    jobs[jobIndex] = updatedJob;

    res.json({
      success: true,
      message: 'Vacante actualizada exitosamente',
      data: updatedJob
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error al actualizar vacante',
      error: error.message
    });
  }
});

/**
 * DELETE /api/jobs/:id
 * Eliminar una vacante
 */
app.delete('/api/jobs/:id', (req, res) => {
  try {
    const jobId = parseInt(req.params.id);
    const jobIndex = jobs.findIndex(j => j.id === jobId);

    if (jobIndex === -1) {
      return res.status(404).json({
        success: false,
        message: 'Vacante no encontrada'
      });
    }

    jobs.splice(jobIndex, 1);

    res.json({
      success: true,
      message: 'Vacante eliminada exitosamente'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error al eliminar vacante',
      error: error.message
    });
  }
});

// ============================================
// ENDPOINTS - POSTULACIONES (APPLICATIONS)
// ============================================

/**
 * GET /api/applications
 * Obtener todas las postulaciones
 * Query params: jobId (opcional) - filtrar por vacante
 */
app.get('/api/applications', (req, res) => {
  try {
    let filteredApplications = [...applications];

    // Filtrar por vacante específica
    if (req.query.jobId) {
      const jobId = parseInt(req.query.jobId);
      filteredApplications = filteredApplications.filter(app => app.jobId === jobId);
    }

    // Ordenar por fecha (más recientes primero)
    filteredApplications.sort((a, b) => new Date(b.appliedAt) - new Date(a.appliedAt));

    res.json({
      success: true,
      count: filteredApplications.length,
      data: filteredApplications
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error al obtener postulaciones',
      error: error.message
    });
  }
});

/**
 * GET /api/applications/:id
 * Obtener una postulación específica
 */
app.get('/api/applications/:id', (req, res) => {
  try {
    const appId = parseInt(req.params.id);
    const application = applications.find(a => a.id === appId);

    if (!application) {
      return res.status(404).json({
        success: false,
        message: 'Postulación no encontrada'
      });
    }

    res.json({
      success: true,
      data: application
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error al obtener postulación',
      error: error.message
    });
  }
});

/**
 * POST /api/applications
 * Crear una nueva postulación
 * Body: { jobId, name, email, phone, coverLetter, resumeUrl }
 */
app.post('/api/applications', (req, res) => {
  try {
    const { jobId, name, email, phone, coverLetter, resumeUrl } = req.body;

    // Validación básica
    if (!jobId || !name || !email) {
      return res.status(400).json({
        success: false,
        message: 'Campos requeridos: jobId, name, email'
      });
    }

    // Verificar que la vacante existe
    const job = jobs.find(j => j.id === parseInt(jobId));
    if (!job) {
      return res.status(404).json({
        success: false,
        message: 'La vacante especificada no existe'
      });
    }

    // Validar formato de email básico
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({
        success: false,
        message: 'Formato de email inválido'
      });
    }

    const newApplication = {
      id: applicationIdCounter++,
      jobId: parseInt(jobId),
      jobTitle: job.title,
      jobCompany: job.company,
      name,
      email,
      phone: phone || 'No especificado',
      coverLetter: coverLetter || '',
      resumeUrl: resumeUrl || '',
      status: 'Pendiente',
      appliedAt: new Date().toISOString()
    };

    applications.push(newApplication);

    res.status(201).json({
      success: true,
      message: 'Postulación enviada exitosamente',
      data: newApplication
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error al crear postulación',
      error: error.message
    });
  }
});

/**
 * PUT /api/applications/:id
 * Actualizar estado de una postulación
 * Body: { status } - Valores: 'Pendiente', 'Revisando', 'Aceptada', 'Rechazada'
 */
app.put('/api/applications/:id', (req, res) => {
  try {
    const appId = parseInt(req.params.id);
    const appIndex = applications.findIndex(a => a.id === appId);

    if (appIndex === -1) {
      return res.status(404).json({
        success: false,
        message: 'Postulación no encontrada'
      });
    }

    const validStatuses = ['Pendiente', 'Revisando', 'Aceptada', 'Rechazada'];
    if (req.body.status && !validStatuses.includes(req.body.status)) {
      return res.status(400).json({
        success: false,
        message: 'Estado inválido. Valores permitidos: ' + validStatuses.join(', ')
      });
    }

    const updatedApplication = {
      ...applications[appIndex],
      ...req.body,
      id: appId, // Asegurar que el ID no cambie
      appliedAt: applications[appIndex].appliedAt // Preservar fecha
    };

    applications[appIndex] = updatedApplication;

    res.json({
      success: true,
      message: 'Postulación actualizada exitosamente',
      data: updatedApplication
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error al actualizar postulación',
      error: error.message
    });
  }
});

/**
 * DELETE /api/applications/:id
 * Eliminar una postulación
 */
app.delete('/api/applications/:id', (req, res) => {
  try {
    const appId = parseInt(req.params.id);
    const appIndex = applications.findIndex(a => a.id === appId);

    if (appIndex === -1) {
      return res.status(404).json({
        success: false,
        message: 'Postulación no encontrada'
      });
    }

    applications.splice(appIndex, 1);

    res.json({
      success: true,
      message: 'Postulación eliminada exitosamente'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error al eliminar postulación',
      error: error.message
    });
  }
});

// ============================================
// ENDPOINTS - ESTADÍSTICAS
// ============================================

/**
 * GET /api/stats
 * Obtener estadísticas generales
 */
app.get('/api/stats', (req, res) => {
  try {
    const stats = {
      totalJobs: jobs.length,
      totalApplications: applications.length,
      applicationsByStatus: {
        pending: applications.filter(a => a.status === 'Pendiente').length,
        reviewing: applications.filter(a => a.status === 'Revisando').length,
        accepted: applications.filter(a => a.status === 'Aceptada').length,
        rejected: applications.filter(a => a.status === 'Rechazada').length
      },
      jobsByCategory: jobs.reduce((acc, job) => {
        acc[job.category] = (acc[job.category] || 0) + 1;
        return acc;
      }, {}),
      jobsByType: jobs.reduce((acc, job) => {
        acc[job.type] = (acc[job.type] || 0) + 1;
        return acc;
      }, {})
    };

    res.json({
      success: true,
      data: stats
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error al obtener estadísticas',
      error: error.message
    });
  }
});

// ============================================
// RUTA PRINCIPAL - Servir React App
// ============================================

app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, '../public/index.html'));
});

// ============================================
// INICIAR SERVIDOR
// ============================================

app.listen(PORT, () => {
  console.log(`
╔════════════════════════════════════════════════════════════╗
║                                                            ║
║        🌍 Remote Jobs Application - Backend Server        ║
║                                                            ║
║  Servidor corriendo en: http://localhost:${PORT}            ║
║                                                            ║
║  API Endpoints disponibles:                                ║
║  - GET    /api/jobs                                        ║
║  - GET    /api/jobs/:id                                    ║
║  - POST   /api/jobs                                        ║
║  - PUT    /api/jobs/:id                                    ║
║  - DELETE /api/jobs/:id                                    ║
║  - GET    /api/applications                                ║
║  - GET    /api/applications/:id                            ║
║  - POST   /api/applications                                ║
║  - PUT    /api/applications/:id                            ║
║  - DELETE /api/applications/:id                            ║
║  - GET    /api/stats                                       ║
║                                                            ║
║  Frontend React: http://localhost:${PORT}                  ║
║                                                            ║
╚════════════════════════════════════════════════════════════╝
  `);
});

module.exports = app;
