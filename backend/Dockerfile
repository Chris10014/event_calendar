# Node-Basisimage wählen
FROM node:20-alpine

# Arbeitsverzeichnis im Container
WORKDIR /app

# Dependencies installieren
COPY package.json package-lock.json ./
RUN npm ci

# Source Code kopieren
COPY . .

# Backend-Port
EXPOSE 5000

# Start-Befehl für Produktion
CMD ["node", "index.js"]
