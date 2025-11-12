# 🔗 API Examples - Remote Jobs Application

Ejemplos de requests para probar todos los endpoints de la API.

## Base URL

```
http://localhost:3000
```

---

## 📋 VACANTES (JOBS)

### 1. Obtener todas las vacantes

```bash
curl http://localhost:3000/api/jobs
```

### 2. Buscar vacantes con filtros

**Por categoría:**
```bash
curl "http://localhost:3000/api/jobs?category=Desarrollo"
```

**Por tipo:**
```bash
curl "http://localhost:3000/api/jobs?type=Full-time"
```

**Búsqueda por texto:**
```bash
curl "http://localhost:3000/api/jobs?search=developer"
```

**Combinando filtros:**
```bash
curl "http://localhost:3000/api/jobs?category=Desarrollo&type=Full-time&search=senior"
```

### 3. Obtener vacante por ID

```bash
curl http://localhost:3000/api/jobs/1
```

### 4. Crear nueva vacante

```bash
curl -X POST http://localhost:3000/api/jobs \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Frontend Developer React",
    "company": "StartupTech Inc",
    "location": "Remoto - Latinoamérica",
    "salary": "$60,000 - $90,000",
    "description": "Buscamos desarrollador frontend con amplia experiencia en React para trabajar en proyectos innovadores. El candidato ideal tendrá pasión por crear interfaces de usuario excepcionales y trabajar en un ambiente colaborativo.",
    "requirements": [
      "3+ años de experiencia con React",
      "JavaScript ES6+",
      "CSS3 y diseño responsive",
      "Git y metodologías ágiles",
      "Inglés intermedio"
    ],
    "type": "Full-time",
    "category": "Desarrollo"
  }'
```

### 5. Actualizar vacante

```bash
curl -X PUT http://localhost:3000/api/jobs/1 \
  -H "Content-Type: application/json" \
  -d '{
    "salary": "$85,000 - $125,000",
    "description": "Descripción actualizada del puesto..."
  }'
```

### 6. Eliminar vacante

```bash
curl -X DELETE http://localhost:3000/api/jobs/1
```

---

## 📝 POSTULACIONES (APPLICATIONS)

### 1. Obtener todas las postulaciones

```bash
curl http://localhost:3000/api/applications
```

### 2. Filtrar postulaciones por vacante

```bash
curl "http://localhost:3000/api/applications?jobId=1"
```

### 3. Obtener postulación por ID

```bash
curl http://localhost:3000/api/applications/1
```

### 4. Crear nueva postulación (Postular)

**Postulación básica:**
```bash
curl -X POST http://localhost:3000/api/applications \
  -H "Content-Type: application/json" \
  -d '{
    "jobId": 1,
    "name": "Ana García",
    "email": "ana.garcia@ejemplo.com",
    "phone": "+34 612 345 678"
  }'
```

**Postulación completa:**
```bash
curl -X POST http://localhost:3000/api/applications \
  -H "Content-Type: application/json" \
  -d '{
    "jobId": 2,
    "name": "Carlos Rodríguez",
    "email": "carlos.rodriguez@ejemplo.com",
    "phone": "+52 55 1234 5678",
    "coverLetter": "Estimado equipo de reclutamiento,\n\nMe entusiasma postular para el puesto de UX/UI Designer. Con más de 5 años de experiencia en diseño de productos digitales, he trabajado en proyectos para startups y empresas consolidadas.\n\nMi experiencia incluye:\n- Diseño de interfaces para aplicaciones móviles y web\n- Investigación de usuarios y testing de usabilidad\n- Colaboración cercana con equipos de desarrollo\n- Creación de sistemas de diseño escalables\n\nEstoy convencido de que puedo aportar valor inmediato a su equipo.\n\nSaludos cordiales,\nCarlos Rodríguez",
    "resumeUrl": "https://drive.google.com/file/d/ejemplo123/view"
  }'
```

### 5. Actualizar estado de postulación

**Marcar como en revisión:**
```bash
curl -X PUT http://localhost:3000/api/applications/1 \
  -H "Content-Type: application/json" \
  -d '{
    "status": "Revisando"
  }'
```

**Marcar como aceptada:**
```bash
curl -X PUT http://localhost:3000/api/applications/1 \
  -H "Content-Type: application/json" \
  -d '{
    "status": "Aceptada"
  }'
```

**Marcar como rechazada:**
```bash
curl -X PUT http://localhost:3000/api/applications/1 \
  -H "Content-Type: application/json" \
  -d '{
    "status": "Rechazada"
  }'
```

**Estados válidos:**
- `Pendiente`
- `Revisando`
- `Aceptada`
- `Rechazada`

### 6. Eliminar postulación

```bash
curl -X DELETE http://localhost:3000/api/applications/1
```

---

## 📊 ESTADÍSTICAS

### Obtener estadísticas generales

```bash
curl http://localhost:3000/api/stats
```

**Respuesta ejemplo:**
```json
{
  "success": true,
  "data": {
    "totalJobs": 10,
    "totalApplications": 25,
    "applicationsByStatus": {
      "pending": 10,
      "reviewing": 8,
      "accepted": 5,
      "rejected": 2
    },
    "jobsByCategory": {
      "Desarrollo": 6,
      "Diseño": 2,
      "Marketing": 2
    },
    "jobsByType": {
      "Full-time": 8,
      "Part-time": 2
    }
  }
}
```

---

## 🧪 Testing Workflow Completo

### Escenario: Crear vacante y recibir postulaciones

**1. Crear una vacante:**
```bash
curl -X POST http://localhost:3000/api/jobs \
  -H "Content-Type: application/json" \
  -d '{
    "title": "DevOps Engineer",
    "company": "CloudTech Solutions",
    "location": "Remoto - Global",
    "salary": "$70,000 - $110,000",
    "description": "Buscamos DevOps engineer para gestionar infraestructura cloud y pipelines CI/CD",
    "requirements": ["AWS/GCP/Azure", "Docker", "Kubernetes", "Terraform", "CI/CD"],
    "type": "Full-time",
    "category": "Desarrollo"
  }'
```

**2. Ver todas las vacantes para obtener el ID:**
```bash
curl http://localhost:3000/api/jobs
```

**3. Crear primera postulación:**
```bash
curl -X POST http://localhost:3000/api/applications \
  -H "Content-Type: application/json" \
  -d '{
    "jobId": 4,
    "name": "Laura Martínez",
    "email": "laura.martinez@ejemplo.com",
    "phone": "+1 234 567 8900",
    "coverLetter": "Tengo 6 años de experiencia en DevOps...",
    "resumeUrl": "https://linkedin.com/in/lauramartinez"
  }'
```

**4. Crear segunda postulación:**
```bash
curl -X POST http://localhost:3000/api/applications \
  -H "Content-Type: application/json" \
  -d '{
    "jobId": 4,
    "name": "Miguel Santos",
    "email": "miguel.santos@ejemplo.com",
    "phone": "+34 600 123 456",
    "coverLetter": "Experto en AWS con certificaciones...",
    "resumeUrl": "https://github.com/miguelsantos"
  }'
```

**5. Ver postulaciones de esa vacante:**
```bash
curl "http://localhost:3000/api/applications?jobId=4"
```

**6. Actualizar estado de una postulación:**
```bash
curl -X PUT http://localhost:3000/api/applications/1 \
  -H "Content-Type: application/json" \
  -d '{"status": "Revisando"}'
```

**7. Ver estadísticas actualizadas:**
```bash
curl http://localhost:3000/api/stats
```

---

## 🛠️ Testing con diferentes herramientas

### Con HTTPie (alternativa moderna a curl)

```bash
# Instalar HTTPie
pip install httpie

# GET simple
http GET localhost:3000/api/jobs

# POST con JSON
http POST localhost:3000/api/jobs \
  title="Backend Developer" \
  company="Tech Corp" \
  location="Remoto" \
  description="Desarrollador backend con Node.js"

# PUT
http PUT localhost:3000/api/applications/1 \
  status="Aceptada"
```

### Con Postman

1. Importa esta colección base:
   - Base URL: `http://localhost:3000`
   - Headers: `Content-Type: application/json`

2. Crea requests para cada endpoint

3. Usa variables de entorno para `{{baseUrl}}` y `{{jobId}}`

### Con JavaScript/Fetch

```javascript
// Obtener vacantes
fetch('http://localhost:3000/api/jobs')
  .then(res => res.json())
  .then(data => console.log(data));

// Crear vacante
fetch('http://localhost:3000/api/jobs', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({
    title: 'React Developer',
    company: 'Startup XYZ',
    location: 'Remoto',
    description: 'Developer con experiencia en React',
    type: 'Full-time',
    category: 'Desarrollo'
  })
})
  .then(res => res.json())
  .then(data => console.log(data));

// Postular
fetch('http://localhost:3000/api/applications', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({
    jobId: 1,
    name: 'Tu Nombre',
    email: 'tu@email.com',
    phone: '+1234567890'
  })
})
  .then(res => res.json())
  .then(data => console.log(data));
```

---

## 📝 Notas

- Todos los endpoints retornan JSON
- Los datos se almacenan en memoria (se pierden al reiniciar)
- No hay autenticación implementada
- CORS está habilitado por defecto
- Los IDs son autoincrementales

---

## ✅ Checklist de Testing

- [ ] GET /api/jobs - Listar vacantes
- [ ] GET /api/jobs/:id - Ver vacante específica
- [ ] POST /api/jobs - Crear vacante
- [ ] PUT /api/jobs/:id - Actualizar vacante
- [ ] DELETE /api/jobs/:id - Eliminar vacante
- [ ] GET /api/applications - Listar postulaciones
- [ ] GET /api/applications/:id - Ver postulación específica
- [ ] POST /api/applications - Crear postulación
- [ ] PUT /api/applications/:id - Actualizar estado
- [ ] DELETE /api/applications/:id - Eliminar postulación
- [ ] GET /api/stats - Ver estadísticas
- [ ] Filtros de búsqueda funcionando
- [ ] Validaciones de campos requeridos
- [ ] Errores retornan status codes correctos

---

**¡Happy Testing! 🚀**
