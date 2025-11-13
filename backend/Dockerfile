# Node-Basisimage wählen
FROM node:20-alpine

# Arbeitsverzeichnis im Container
WORKDIR /app

# Dependencies installieren
COPY package.json package-lock.json ./
RUN npm install

# Source Code kopieren
COPY . .

# Backend-Port (z.B. Express-Server)
EXPOSE 8000

# Start-Befehl für Backend
CMD ["npm", "start"]
