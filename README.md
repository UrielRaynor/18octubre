# 🌍 Remote Jobs Application

Aplicación web completa para publicar y postular a trabajos remotos. Desarrollada con **Node.js + Express** en el backend y **React** en el frontend.

## 📋 Características

- ✅ Listado de vacantes remotas con filtros avanzados
- ✅ Publicación de nuevas vacantes
- ✅ Sistema de postulaciones
- ✅ Seguimiento de estado de postulaciones
- ✅ Estadísticas en tiempo real
- ✅ API RESTful completa
- ✅ Almacenamiento en memoria (sin base de datos)
- ✅ Interfaz responsive y moderna
- ✅ Sin dependencias externas complejas

## 🛠️ Stack Tecnológico

### Backend
- **Node.js** (v14 o superior)
- **Express.js** (v4.18.2)
- Sin base de datos - Almacenamiento en memoria

### Frontend
- **React** (v18.2.0)
- **CSS3** (sin frameworks adicionales)
- **React Scripts** para build

## 📁 Estructura del Proyecto

```
remote-jobs-app/
├── server/
│   └── index.js           # Servidor Express + API endpoints
├── client/
│   ├── public/
│   │   └── index.html     # HTML base
│   ├── src/
│   │   ├── components/    # Componentes React
│   │   │   ├── Header.js & .css
│   │   │   ├── JobList.js & .css
│   │   │   ├── JobForm.js & .css
│   │   │   ├── ApplicationForm.js & .css
│   │   │   ├── MyApplications.js & .css
│   │   │   └── Stats.js & .css
│   │   ├── App.js         # Componente principal
│   │   ├── App.css
│   │   ├── index.js       # Entry point
│   │   └── index.css      # Estilos globales
│   └── package.json
├── public/                # Build estático (generado)
├── package.json           # Dependencias del proyecto
└── README.md
```

## 🚀 Instalación y Ejecución Local

### Requisitos Previos

- Node.js v14 o superior
- npm v6 o superior

Verificar instalación:
```bash
node --version
npm --version
```

### Paso 1: Clonar o Descargar el Proyecto

```bash
git clone <url-del-repositorio>
cd remote-jobs-app
```

### Paso 2: Instalar Dependencias del Servidor

```bash
npm install
```

Esto instalará Express.js (única dependencia del servidor).

### Paso 3: Instalar Dependencias del Cliente

```bash
npm run client:install
```

Esto instalará React y todas las dependencias del frontend.

### Paso 4: Construir el Frontend

```bash
npm run client:build
```

Este comando:
1. Compila la aplicación React
2. Copia los archivos estáticos a la carpeta `public/`

### Paso 5: Iniciar el Servidor

```bash
npm start
```

El servidor estará corriendo en: `http://localhost:3000`

### Desarrollo

Para desarrollo del frontend (con hot reload):

```bash
cd client
npm start
```

Esto iniciará el servidor de desarrollo de React en `http://localhost:3000` con recarga automática.

## 🔗 API Endpoints

### Vacantes (Jobs)

#### **GET** `/api/jobs`
Obtener todas las vacantes con filtros opcionales.

**Query Parameters:**
- `search` - Buscar por título, descripción o empresa
- `category` - Filtrar por categoría
- `type` - Filtrar por tipo de contrato

**Ejemplo:**
```bash
curl http://localhost:3000/api/jobs?category=Desarrollo&type=Full-time
```

**Respuesta:**
```json
{
  "success": true,
  "count": 2,
  "data": [
    {
      "id": 1,
      "title": "Senior Full Stack Developer",
      "company": "TechCorp Remote",
      "location": "Remoto - Global",
      "salary": "$80,000 - $120,000",
      "description": "Descripción del puesto...",
      "requirements": ["5+ años", "Node.js", "React"],
      "type": "Full-time",
      "category": "Desarrollo",
      "createdAt": "2025-01-15T10:00:00.000Z"
    }
  ]
}
```

#### **GET** `/api/jobs/:id`
Obtener una vacante específica por ID.

```bash
curl http://localhost:3000/api/jobs/1
```

#### **POST** `/api/jobs`
Crear una nueva vacante.

**Body (JSON):**
```json
{
  "title": "UX Designer",
  "company": "Design Studio",
  "location": "Remoto - Latinoamérica",
  "salary": "$50,000 - $70,000",
  "description": "Buscamos diseñador UX...",
  "requirements": ["3+ años", "Figma", "Adobe XD"],
  "type": "Full-time",
  "category": "Diseño"
}
```

**Ejemplo:**
```bash
curl -X POST http://localhost:3000/api/jobs \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Backend Developer",
    "company": "Tech Startup",
    "location": "Remoto - Global",
    "description": "Desarrollador backend con experiencia en Node.js",
    "requirements": ["Node.js", "MongoDB", "APIs RESTful"],
    "type": "Full-time",
    "category": "Desarrollo"
  }'
```

#### **PUT** `/api/jobs/:id`
Actualizar una vacante existente.

```bash
curl -X PUT http://localhost:3000/api/jobs/1 \
  -H "Content-Type: application/json" \
  -d '{"salary": "$90,000 - $130,000"}'
```

#### **DELETE** `/api/jobs/:id`
Eliminar una vacante.

```bash
curl -X DELETE http://localhost:3000/api/jobs/1
```

### Postulaciones (Applications)

#### **GET** `/api/applications`
Obtener todas las postulaciones.

**Query Parameters:**
- `jobId` - Filtrar por ID de vacante

```bash
curl http://localhost:3000/api/applications?jobId=1
```

#### **GET** `/api/applications/:id`
Obtener una postulación específica.

```bash
curl http://localhost:3000/api/applications/1
```

#### **POST** `/api/applications`
Crear una nueva postulación.

**Body (JSON):**
```json
{
  "jobId": 1,
  "name": "Juan Pérez",
  "email": "juan@ejemplo.com",
  "phone": "+1 234 567 8900",
  "coverLetter": "Me gustaría postular porque...",
  "resumeUrl": "https://drive.google.com/file/..."
}
```

**Ejemplo:**
```bash
curl -X POST http://localhost:3000/api/applications \
  -H "Content-Type: application/json" \
  -d '{
    "jobId": 1,
    "name": "María González",
    "email": "maria@ejemplo.com",
    "phone": "+54 11 1234 5678",
    "coverLetter": "Tengo 5 años de experiencia..."
  }'
```

#### **PUT** `/api/applications/:id`
Actualizar estado de una postulación.

**Estados válidos:**
- `Pendiente`
- `Revisando`
- `Aceptada`
- `Rechazada`

```bash
curl -X PUT http://localhost:3000/api/applications/1 \
  -H "Content-Type: application/json" \
  -d '{"status": "Aceptada"}'
```

#### **DELETE** `/api/applications/:id`
Eliminar una postulación.

```bash
curl -X DELETE http://localhost:3000/api/applications/1
```

### Estadísticas

#### **GET** `/api/stats`
Obtener estadísticas generales.

```bash
curl http://localhost:3000/api/stats
```

**Respuesta:**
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

## 🌐 Despliegue en Cloudways

### Requisitos en Cloudways

1. Servidor con Node.js instalado (v14+)
2. Acceso SSH
3. Dominio configurado (opcional)

### Paso a Paso

#### 1. Conectar por SSH

```bash
ssh usuario@tu-servidor.cloudways.com
```

#### 2. Navegar a la carpeta de tu aplicación

```bash
cd /home/master/applications/tu-app/public_html
```

#### 3. Subir archivos

**Opción A: Via Git (Recomendado)**

```bash
git clone <url-repositorio> .
```

**Opción B: Via SFTP**

Usa FileZilla o similar para subir todos los archivos al servidor.

#### 4. Instalar dependencias

```bash
# Dependencias del servidor
npm install

# Dependencias del cliente y build
npm run build
```

#### 5. Configurar puerto (si es necesario)

Edita `server/index.js` o usa variable de entorno:

```bash
export PORT=3000
```

#### 6. Iniciar la aplicación

**Opción A: Con PM2 (Recomendado para producción)**

```bash
# Instalar PM2 si no lo tienes
npm install -g pm2

# Iniciar aplicación
pm2 start server/index.js --name "remote-jobs"

# Auto-restart en reboot
pm2 startup
pm2 save
```

**Opción B: Directamente con Node**

```bash
node server/index.js
```

**Opción C: Con nohup (background)**

```bash
nohup node server/index.js > app.log 2>&1 &
```

#### 7. Verificar que está corriendo

```bash
curl http://localhost:3000/api/jobs
```

#### 8. Configurar Nginx (si aplica)

Si usas Nginx como proxy inverso, configura:

```nginx
location / {
    proxy_pass http://localhost:3000;
    proxy_http_version 1.1;
    proxy_set_header Upgrade $http_upgrade;
    proxy_set_header Connection 'upgrade';
    proxy_set_header Host $host;
    proxy_cache_bypass $http_upgrade;
}
```

Reinicia Nginx:
```bash
sudo service nginx restart
```

### Scripts útiles para Producción

#### Ver logs de PM2
```bash
pm2 logs remote-jobs
```

#### Reiniciar aplicación
```bash
pm2 restart remote-jobs
```

#### Detener aplicación
```bash
pm2 stop remote-jobs
```

#### Status de todas las apps
```bash
pm2 status
```

## 🔧 Comandos NPM Disponibles

```bash
# Iniciar servidor en producción
npm start

# Instalar dependencias del cliente
npm run client:install

# Construir frontend y copiar a public/
npm run client:build

# Build completo (instalar + build cliente)
npm run build

# Deploy completo (instalar todo + build + start)
npm run deploy
```

## 📝 Notas Importantes

### Almacenamiento en Memoria

- Los datos se almacenan **solo en memoria RAM**
- **No hay persistencia** - los datos se pierden al reiniciar el servidor
- Ideal para **demos**, **pruebas** y **MVPs**
- Para producción con persistencia, considera implementar una base de datos (MongoDB, PostgreSQL, etc.)

### Datos de Prueba

El servidor incluye 3 vacantes de ejemplo que se cargan automáticamente al iniciar:
1. Senior Full Stack Developer
2. UX/UI Designer
3. Content Writer - Español

### Consideraciones de Seguridad

- No hay autenticación implementada (añadir para producción)
- No hay validación avanzada de archivos subidos
- Los endpoints de modificación (POST, PUT, DELETE) deberían protegerse con autenticación

### Mejoras Futuras

- [ ] Autenticación de usuarios
- [ ] Persistencia con base de datos
- [ ] Upload real de CVs/documentos
- [ ] Sistema de notificaciones por email
- [ ] Panel de administración
- [ ] Tests unitarios y de integración
- [ ] Dockerización

## 🆘 Solución de Problemas

### Error: "Cannot find module 'express'"

```bash
npm install
```

### Error: "Port 3000 is already in use"

Cambia el puerto en `server/index.js` o mata el proceso:

```bash
# Linux/Mac
lsof -ti:3000 | xargs kill -9

# Windows
netstat -ano | findstr :3000
taskkill /PID <PID> /F
```

### La aplicación no se ve (pantalla en blanco)

1. Verifica que ejecutaste el build del cliente:
```bash
npm run client:build
```

2. Verifica que la carpeta `public/` contiene archivos

### Errores al hacer build del cliente

```bash
# Limpiar caché de npm
cd client
rm -rf node_modules package-lock.json
npm install
npm run build
```

## 📞 Soporte

Para reportar problemas o sugerencias, crea un issue en el repositorio.

## 📄 Licencia

MIT License - Uso libre para proyectos personales y comerciales.

---

**Desarrollado con ❤️ para la comunidad de trabajadores remotos**
