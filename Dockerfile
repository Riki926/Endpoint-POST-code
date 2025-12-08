# Use official Node.js LTS image
FROM node:20-alpine

# Set working directory
WORKDIR /app

# Copy package files
COPY package*.json ./

# Install production dependencies
RUN npm ci --omit=dev

# Copy application code
COPY . .

# Set environment variables
ENV NODE_ENV=production
ENV PORT=3000

# Expose the application port
EXPOSE 3000

# Command to run the application
CMD ["npm", "start"]

# Comandos útiles:
# Construir imagen: docker build -t adoptme/api:1.0.0 .
# Ejecutar contenedor: docker run -p 3000:3000 --env-file .env adoptme/api:1.0.0
# Con Docker Compose: docker-compose up --build
