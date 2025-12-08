# Adoptme - Entrega Final

API RESTful para la gestión de adopciones de mascotas, desarrollada con Node.js, Express y MongoDB.

## Documentación de la API (Swagger)

La documentación completa de la API está disponible en la ruta `/api/docs` cuando el servidor está en ejecución. Incluye:

- Documentación detallada de todos los endpoints
- Esquemas de datos para solicitudes y respuestas
- Capacidad de probar los endpoints directamente desde el navegador
- Esquemas de autenticación

**URL de la documentación:** `http://localhost:3000/api/docs`

## Tests funcionales (Adopciones)

El módulo de adopciones incluye tests funcionales completos que cubren todos los endpoints:

- `GET /api/adoptions`
- `GET /api/adoptions/:id`
- `POST /api/adoptions/:userId/:petId`

### Cómo ejecutar los tests

```bash
# Instalar dependencias de desarrollo (solo primera vez)
npm install

# Ejecutar todos los tests
npm test

# Ejecutar tests en modo watch (útil durante el desarrollo)
npm run test:watch
```

## Imagen Docker

- **Nombre:** `riki25/adoptme-api`
- **Tag:** `1.0.0`
- **Enlace a Docker Hub:** https://hub.docker.com/repository/docker/riki25/adoptme-api/general
- **Estado:** Imagen construida y subida correctamente según consigna final.

## Ejecutar el proyecto con Docker

1. Construir la imagen:
   ```bash
   docker build -t adoptme-api .
   ```

2. Crear un archivo `.env` basado en `.env.example` y configurar las variables de entorno necesarias.

3. Ejecutar el contenedor:
   ```bash
   docker run -p 3000:3000 --env-file .env adoptme-api
   ```

4. La aplicación estará disponible en `http://localhost:3000`

## Ejecutar el proyecto localmente (sin Docker)

1. Clonar el repositorio
2. Instalar dependencias:
   ```bash
   npm install
   ```
3. Configurar variables de entorno:
   ```bash
   cp .env.example .env
   # Editar .env con tus configuraciones
   ```
4. Iniciar el servidor en modo desarrollo:
   ```bash
   npm run dev
   ```
   O en producción:
   ```bash
   npm start
   ```

## Tecnologías utilizadas

- **Backend:**
  - Node.js
  - Express
  - MongoDB (Mongoose)
  - Swagger (documentación)
  - Mocha/Chai (testing)

- **Desarrollo:**
  - Docker
  - Nodemon (desarrollo)
  - ESLint (linter)

## Endpoints de prueba (mocks)

Para propósitos de prueba, están disponibles los siguientes endpoints:

- `GET /api/mocks/mockingusers?count=50` - Genera usuarios (NO inserta)
- `GET /api/mocks/mockingpets?count=20` - Genera mascotas (NO inserta)
- `POST /api/mocks/generateData` - Inserta usuarios y/o mascotas
  ```json
  {
    "users": 50,
    "pets": 40
  }
  ```

## Ejemplos de uso con curl

```bash
# Generar datos de prueba
curl -s -X POST "http://localhost:3000/api/mocks/generateData" \
  -H "Content-Type: application/json" \
  -d '{"users":5,"pets":5}' | jq

# Verificar datos insertados
curl -s "http://localhost:3000/api/users" | jq '.count'
curl -s "http://localhost:3000/api/pets" | jq '.count'
```
