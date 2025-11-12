#!/bin/bash

###############################################################################
# Script de Deployment para Remote Jobs Application
# Uso: ./deploy.sh [environment]
# Environments: local, staging, production
###############################################################################

set -e  # Exit on error

# Colores para output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Función para imprimir con color
print_info() {
    echo -e "${BLUE}ℹ️  $1${NC}"
}

print_success() {
    echo -e "${GREEN}✅ $1${NC}"
}

print_warning() {
    echo -e "${YELLOW}⚠️  $1${NC}"
}

print_error() {
    echo -e "${RED}❌ $1${NC}"
}

# Banner
echo "╔════════════════════════════════════════════════════════════╗"
echo "║                                                            ║"
echo "║        🌍 Remote Jobs Application - Deploy Script         ║"
echo "║                                                            ║"
echo "╚════════════════════════════════════════════════════════════╝"
echo ""

# Verificar Node.js
print_info "Verificando Node.js..."
if ! command -v node &> /dev/null; then
    print_error "Node.js no está instalado. Por favor instala Node.js v14 o superior."
    exit 1
fi

NODE_VERSION=$(node -v)
print_success "Node.js encontrado: $NODE_VERSION"

# Verificar npm
print_info "Verificando npm..."
if ! command -v npm &> /dev/null; then
    print_error "npm no está instalado."
    exit 1
fi

NPM_VERSION=$(npm -v)
print_success "npm encontrado: v$NPM_VERSION"
echo ""

# Limpiar instalaciones previas (opcional)
print_warning "¿Deseas limpiar instalaciones previas? (y/n)"
read -r CLEAN_INSTALL
if [[ $CLEAN_INSTALL == "y" || $CLEAN_INSTALL == "Y" ]]; then
    print_info "Limpiando node_modules..."
    rm -rf node_modules client/node_modules
    rm -rf client/build public/*
    print_success "Limpieza completada"
fi
echo ""

# Paso 1: Instalar dependencias del servidor
print_info "Instalando dependencias del servidor..."
npm install
if [ $? -eq 0 ]; then
    print_success "Dependencias del servidor instaladas correctamente"
else
    print_error "Error al instalar dependencias del servidor"
    exit 1
fi
echo ""

# Paso 2: Instalar dependencias del cliente
print_info "Instalando dependencias del cliente..."
cd client
npm install
if [ $? -eq 0 ]; then
    print_success "Dependencias del cliente instaladas correctamente"
else
    print_error "Error al instalar dependencias del cliente"
    exit 1
fi
cd ..
echo ""

# Paso 3: Build del frontend
print_info "Construyendo frontend React..."
cd client
npm run build
if [ $? -eq 0 ]; then
    print_success "Build del frontend completado"
else
    print_error "Error al construir el frontend"
    exit 1
fi
cd ..
echo ""

# Paso 4: Copiar build a public
print_info "Copiando archivos a la carpeta public..."
rm -rf public/*
cp -r client/build/* public/
if [ $? -eq 0 ]; then
    print_success "Archivos copiados correctamente"
else
    print_error "Error al copiar archivos"
    exit 1
fi
echo ""

# Paso 5: Verificar estructura
print_info "Verificando estructura de archivos..."
if [ -f "public/index.html" ]; then
    print_success "index.html encontrado en public/"
else
    print_error "index.html no encontrado en public/"
    exit 1
fi
echo ""

# Resumen
echo "╔════════════════════════════════════════════════════════════╗"
echo "║                                                            ║"
echo "║                  🎉 Deploy Completado                     ║"
echo "║                                                            ║"
echo "╚════════════════════════════════════════════════════════════╝"
echo ""
print_success "La aplicación está lista para ejecutarse"
echo ""
print_info "Para iniciar el servidor, ejecuta:"
echo -e "${GREEN}npm start${NC}"
echo ""
print_info "O con PM2 (recomendado para producción):"
echo -e "${GREEN}pm2 start server/index.js --name remote-jobs${NC}"
echo ""
print_info "El servidor estará disponible en:"
echo -e "${GREEN}http://localhost:3000${NC}"
echo ""
