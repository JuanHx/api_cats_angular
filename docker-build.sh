#!/bin/bash

# Colores para output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Variables
IMAGE_NAME="cats-api-angular"
CONTAINER_NAME="cats-app"
PORT=3000

# Función para imprimir mensajes con colores
print_message() {
    echo -e "${GREEN}[INFO]${NC} $1"
}

print_warning() {
    echo -e "${YELLOW}[WARNING]${NC} $1"
}

print_error() {
    echo -e "${RED}[ERROR]${NC} $1"
}

print_step() {
    echo -e "${BLUE}[STEP]${NC} $1"
}

# Función para verificar si Docker está instalado
check_docker() {
    if ! command -v docker &> /dev/null; then
        print_error "Docker no está instalado. Por favor, instala Docker primero."
        exit 1
    fi

    if ! docker info &> /dev/null; then
        print_error "Docker no está ejecutándose. Por favor, inicia Docker."
        exit 1
    fi

    print_message "Docker está disponible y ejecutándose."
}

# Función para limpiar contenedores y imágenes anteriores
cleanup() {
    print_step "Limpiando contenedores e imágenes anteriores..."

    # Detener y eliminar contenedor si existe
    if docker ps -a | grep -q $CONTAINER_NAME; then
        print_message "Deteniendo contenedor existente..."
        docker stop $CONTAINER_NAME
        docker rm $CONTAINER_NAME
    fi

    # Eliminar imagen si existe
    if docker images | grep -q $IMAGE_NAME; then
        print_message "Eliminando imagen existente..."
        docker rmi $IMAGE_NAME
    fi

    print_message "Limpieza completada."
}

# Función para construir la imagen
build_image() {
    print_step "Construyendo imagen Docker..."

    # Verificar que el Dockerfile existe
    if [ ! -f "Dockerfile" ]; then
        print_error "Dockerfile no encontrado en el directorio actual."
        exit 1
    fi

    # Construir la imagen
    docker build -t $IMAGE_NAME .

    if [ $? -eq 0 ]; then
        print_message "Imagen construida exitosamente: $IMAGE_NAME"
    else
        print_error "Error al construir la imagen."
        exit 1
    fi
}

# Función para ejecutar el contenedor
run_container() {
    print_step "Ejecutando contenedor..."

    # Verificar que la imagen existe
    if ! docker images | grep -q $IMAGE_NAME; then
        print_error "Imagen $IMAGE_NAME no encontrada. Ejecuta el script con --build primero."
        exit 1
    fi

    # Ejecutar el contenedor
    docker run -d \
        --name $CONTAINER_NAME \
        -p $PORT:80 \
        --restart unless-stopped \
        $IMAGE_NAME

    if [ $? -eq 0 ]; then
        print_message "Contenedor ejecutándose exitosamente."
        print_message "Aplicación disponible en: http://localhost:$PORT"
    else
        print_error "Error al ejecutar el contenedor."
        exit 1
    fi
}

# Función para mostrar logs
show_logs() {
    print_step "Mostrando logs del contenedor..."
    docker logs -f $CONTAINER_NAME
}

# Función para mostrar estado
show_status() {
    print_step "Estado de contenedores:"
    docker ps -a | grep $CONTAINER_NAME

    print_step "Estado de imágenes:"
    docker images | grep $IMAGE_NAME
}

# Función para detener el contenedor
stop_container() {
    print_step "Deteniendo contenedor..."
    if docker ps | grep -q $CONTAINER_NAME; then
        docker stop $CONTAINER_NAME
        print_message "Contenedor detenido."
    else
        print_warning "Contenedor no está ejecutándose."
    fi
}

# Función para mostrar ayuda
show_help() {
    echo "Uso: $0 [OPCIÓN]"
    echo ""
    echo "Opciones:"
    echo "  --build     Construir la imagen Docker"
    echo "  --run       Ejecutar el contenedor"
    echo "  --start     Construir y ejecutar (completo)"
    echo "  --stop      Detener el contenedor"
    echo "  --logs      Mostrar logs del contenedor"
    echo "  --status    Mostrar estado de contenedores e imágenes"
    echo "  --cleanup   Limpiar contenedores e imágenes"
    echo "  --help      Mostrar esta ayuda"
    echo ""
    echo "Ejemplos:"
    echo "  $0 --start     # Construir y ejecutar"
    echo "  $0 --build     # Solo construir"
    echo "  $0 --run       # Solo ejecutar (requiere imagen)"
    echo "  $0 --stop      # Detener contenedor"
}

# Función principal
main() {
    case "$1" in
        --build)
            check_docker
            cleanup
            build_image
            ;;
        --run)
            check_docker
            run_container
            ;;
        --start)
            check_docker
            cleanup
            build_image
            run_container
            print_message "¡Aplicación lista! Visita: http://localhost:$PORT"
            ;;
        --stop)
            stop_container
            ;;
        --logs)
            show_logs
            ;;
        --status)
            show_status
            ;;
        --cleanup)
            cleanup
            ;;
        --help)
            show_help
            ;;
        *)
            print_error "Opción no válida. Usa --help para ver las opciones disponibles."
            exit 1
            ;;
    esac
}

# Verificar si se proporcionó un argumento
if [ $# -eq 0 ]; then
    print_error "No se proporcionó ninguna opción."
    show_help
    exit 1
fi

# Ejecutar función principal
main "$1"
