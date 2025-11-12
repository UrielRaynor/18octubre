# Dockerfile para Remote Jobs Application
# Imagen base de Node.js
FROM node:18-alpine

# Información del mantenedor
LABEL maintainer="remote-jobs-app"
LABEL description="Aplicación para trabajos remotos - Node.js + Express + React"

# Establecer directorio de trabajo
WORKDIR /app

# Copiar package.json del proyecto principal
COPY package*.json ./

# Instalar dependencias del servidor
RUN npm install --production

# Copiar package.json del cliente
COPY client/package*.json ./client/

# Instalar dependencias del cliente
RUN cd client && npm install

# Copiar el resto del código
COPY . .

# Construir el frontend React
RUN npm run client:build

# Exponer el puerto
EXPOSE 3000

# Variable de entorno para el puerto
ENV PORT=3000

# Comando para iniciar la aplicación
CMD ["node", "server/index.js"]

# Healthcheck
HEALTHCHECK --interval=30s --timeout=10s --start-period=5s --retries=3 \
  CMD node -e "require('http').get('http://localhost:3000/api/stats', (r) => {process.exit(r.statusCode === 200 ? 0 : 1)})"

# Metadata
LABEL version="1.0.0"
LABEL description="Remote Jobs Application con almacenamiento en memoria"
