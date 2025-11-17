# Basis-Image mit Node.js
FROM node:20-alpine

# Arbeitsverzeichnis im Container
WORKDIR /app

# Nur package.json und package-lock.json kopieren für schnelles Caching
COPY package.json package-lock.json ./

# Abhängigkeiten installieren
RUN npm ci

# gesamten restlichen Quellcode kopieren
COPY . .

# Falls du eine .env Datei hast - optionale Kopie (oder bessere Volumes verwenden)
# COPY .env ./

# Port 5000 freigeben (Backend läuft hier)
EXPOSE 5000

# Start-Befehl für den Backend-Server
CMD ["node", "index.js"]
