RoboBlocks Docker Containerization
About Project

This project demonstrates the containerization of the RoboBlocks application using Docker.

The application consists of:

Frontend Application
Backend Application
Keycloak Authentication Server

I containerized the application and configured networking between services.

Technologies Used
Docker
Docker Networking
Keycloak
Node.js
Next.js
Linux
Git & GitHub
Project Structure

RoboBlocks/
├── Dockerfile
├── keycloak/
│ └── realm-export.json
├── roboblocks-backend/
├── roboblocks-frontend/
└── README.md

Features
Containerized frontend application
Containerized backend application
Configured Docker networking
Configured Keycloak authentication
Port mapping between host and containers
Docker image creation and management
Ports Used
Service	Port
Frontend	3000
Backend	5000
Keycloak	8080
Docker Commands

Build Image

docker build -t roboblock .

Run Container

docker run -dit --name roboblock -p 3000:3000 -p 5000:5000 roboblock

Check Running Containers

docker ps

View Logs

docker logs roboblock

Stop Container

docker stop roboblock

Remove Container

docker rm -f roboblock

Keycloak Setup

Run Keycloak Container

docker run -d --name keycloak -p 8080:8080
-e KEYCLOAK_ADMIN=admin
-e KEYCLOAK_ADMIN_PASSWORD=admin
quay.io/keycloak/keycloak
start-dev

Access Keycloak

http://localhost:8080
