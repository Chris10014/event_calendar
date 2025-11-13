# Offizielles Node-Image verwenden
FROM node:20-alpine

# Arbeitsverzeichnis im Image erstellen
WORKDIR /app

# Nur Abhängigkeiten kopieren und installieren (Caching beim Build)
COPY package.json package-lock.json ./
RUN npm install

# Source Code kopieren
COPY . .

# Port für React Dev Server öffnen
EXPOSE 3000

# Start-Befehl für Entwicklung (Create React App)
CMD ["npm", "start"]
