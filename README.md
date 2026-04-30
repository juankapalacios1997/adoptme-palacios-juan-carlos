# AdoptMe API

Aplicación para la gestión de adopciones de mascotas.

---

## Requisitos previos

- [Node.js](https://nodejs.org/) v22+
- [Docker](https://www.docker.com/) (opcional)
- Archivo `.env` configurado (ver `.env.example`)

---

## Instalación y ejecución local

```bash
# Instalar dependencias
npm install

# Iniciar en modo desarrollo (con watch)
npm run dev

# Iniciar en modo producción
npm start
```

La aplicación quedará disponible en `http://localhost:8080` (o el puerto definido en `.env`).

---

## Ejecución con Docker

### Construir y levantar con Docker Compose

```bash
docker-compose up --build
```

La aplicación estará disponible en `http://localhost:3001`.

### Detener los contenedores

```bash
docker-compose down
```

---

## Imagen en Docker Hub

La imagen ya construida está disponible en Docker Hub:

```bash
docker pull juankapalacios1997/adoptme-app
```

Enlace: [juankapalacios1997/adoptme-app](https://hub.docker.com/repository/docker/juankapalacios1997/adoptme-app)

Para correr la imagen directamente:

```bash
docker run -p 3001:3001 --env-file .env juankapalacios1997/adoptme-app
```

---

## Documentación Swagger

Con la aplicación en ejecución, acceder a:

```
http://localhost:3001/api-docs
```

---

## Ejecución de tests

```bash
npm test
```
