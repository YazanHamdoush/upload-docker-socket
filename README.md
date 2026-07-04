# Task 10: Express API with Local/Cloud Upload, Docker, and Socket.IO Chat

This repository contains a lightweight Node.js Express application built to fulfill the requirements of Task 10, combining multi-provider file uploads, multi-container orchestration, and real-time communication.

## 🚀 Features & Scope

1. File Upload APIs
   - POST /api/v1/upload/local: Saves files directly to the uploads/ directory using Multer. Returns filename and system path.
   - POST /api/v1/upload/cloud: Uploads image assets dynamically to Cloudinary. Returns the secure URL.
   - *Validation*: Restricted to images only with a strict 5MB file-size boundary.

2. Dockerized Environment (Lecture 30)
   - Fully automated environment running separate isolated containers for the Express API server and MongoDB.
   - Utilizes persistent named volumes for MongoDB storage to prevent data loss on teardown.

3. Real-time Chat Architecture (Lecture 33)
   - Integrates Socket.IO inside a shared HTTP server supporting bi-directional client events:
     - chat:join: Handles incoming user initializations.
     - chat:message: Broadcasts incoming payload (username and message payload) globally.
     - chat:typing: Broadcasts transient user input indicators.

---

## 🛠️ Environment Variables Configuration

Create a .env file in the root folder of the project with the following structure:

PORT=4000
MONGODB_URI=mongodb://127.0.0.1:27017/upload-docker-socket

# Cloudinary Credentials
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
---

## 🐳 Running inside Docker Containers

To spin up the entire application stack (API + Database) smoothly without needing local Node or Mongo installations, run:

docker compose up --build
- This command references the custom Dockerfile to construct the API node.
- Uses .dockerignore to streamline container layer builds by keeping out heavy local artifacts like node_modules.

---

## 🧪 Testing the APIs and WebSockets

### 1. File Uploads (Postman / Insomnia)
- Attach an image file under the form-data key named file.
- Hit http://localhost:4000/api/v1/upload/local or /cloud to see the structure of response endpoints.

### 2. WebSocket Chat
- Open a WebSocket utility tool or connection instance.
- Connect to ws://localhost:4000.
- Emit and listen on chat:join, chat:message, or chat:typing.