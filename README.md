# Event Calendar

## Projektübersicht
Event Calendar ist eine Fullstack-Anwendung mit einem React-Frontend und einem Node.js-Backend. Die Anwendung verwendet eine MySQL-Datenbank zur Speicherung von Eventdaten. Das Projekt ist mit Docker und Docker Compose für eine einfache Entwicklung und Deployment konfiguriert.

## Projektstruktur

- `frontend/`: React-Anwendung mit Benutzeroberfläche
- `backend/`: Node.js-API für Event-Management
- `docker-compose.yml`: Docker-Services für Frontend, Backend und MySQL-Datenbank
- `.env`: Umgebungsvariablen (nicht im Repository)
- `Dockerfile` jeweils im `frontend` und `backend` Verzeichnis

## Voraussetzungen

- Docker und Docker Compose müssen installiert sein
- Node.js (für lokale Entwicklung ohne Docker)

## Lokal starten mit Docker

1. `.env` Datei anlegen und mit den notwendigen Variablen füllen
2. Im Root-Verzeichnis (wo `docker-compose.yml` liegt) Docker-Container bauen und starten: docker compose up --build
3. Frontend ist unter `http://localhost:3000` erreichbar
4. Backend läuft unter `http://localhost:8000`
5. Die MySQL-Datenbank ist auf Port 3306 verfügbar

## Entwicklung

- Code jeweils in `frontend` und `backend` bearbeiten
- Änderungen werden durch Docker Volumes live in die Container gespiegelt

## Git

- Versionskontrolle mit Git, `.gitignore` sorgt für sauberes Repository
- Erster Commit umfasst Basisstruktur und Konfiguration

## Weiterführende Infos

- Dokumentation der API im Backend (z.B. Swagger, falls implementiert)
- Hinweise zu Datenbankmigrationen und Backups

---

*Dieses Projekt wurde mit Unterstützung einer KI als Grundgerüst erstellt.*

# english version
# Event Calendar

## Project Overview
Event Calendar is a fullstack application with a React frontend and a Node.js backend. The application uses a MySQL database to store event data. The project is configured with Docker and Docker Compose for easy development and deployment.

## Project Structure

- `frontend/`: React application with user interface
- `backend/`: Node.js API for event management
- `docker-compose.yml`: Docker services for frontend, backend, and MySQL database
- `.env`: Environment variables (not included in repository)
- `Dockerfile` located in both `frontend` and `backend` directories

## Requirements

- Docker and Docker Compose must be installed
- Node.js (for local development without Docker)

## Starting Locally with Docker

1. Create a `.env` file and fill it with the necessary variables
2. In the root directory (where `docker-compose.yml` is located), build and start the Docker containers: docker compose up --build
3. The frontend is available at `http://localhost:3000`
4. The backend runs on `http://localhost:8000`
5. The MySQL database is available on port 3306

## Development

- Code is edited separately in `frontend` and `backend`
- Changes are live-reflected in the containers via Docker volumes

## Git

- Version control is done with Git, `.gitignore` ensures a clean repository
- The first commit includes the base structure and configuration

## Additional Information

- API documentation in the backend (e.g., Swagger, if implemented)
- Notes on database migrations and backups

---

*This project was initially created with the assistance of an AI as a starting framework.*

