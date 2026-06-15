FROM node:20-alpine

WORKDIR /app

# Backend Dependencies
COPY roboblocks-backend/package*.json ./roboblocks-backend/
RUN cd roboblocks-backend && npm install

# Frontend Dependencies
COPY roboblocks-frontend/package*.json ./roboblocks-frontend/
RUN cd roboblocks-frontend && npm install

# Copy Source Code
COPY . .

# Build Frontend
RUN cd roboblocks-frontend && npm run build

EXPOSE 3000
EXPOSE 5000

CMD sh -c "cd /app/roboblocks-backend && node index.js & cd /app/roboblocks-frontend && npm start"
