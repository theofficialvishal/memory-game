# Memory Game

A simple and interactive Memory Game built with React and Vite. 

## 🚀 Getting Started Locally

### Prerequisites
- Node.js (v18 or higher)

### Installation
1. Clone the repository (if you haven't already).
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```

## 🐳 Docker Setup

This project is fully dockerized using a multi-stage build (Node.js for building and Nginx for serving). 

### Build the Docker Image
To build the Docker image locally, run:
```bash
docker build -t memory-game-app .
```

### Run the Docker Container
To run the container locally, use the following command (we are using port `3005` to avoid common port conflicts on Windows):
```bash
docker run -p 3005:80 -d memory-game-app
```
Once the container is running, you can access the game in your browser at [http://localhost:3005](http://localhost:3005).

## 🌍 Deployment

You can deploy this application easily to platforms like **Render**, **Railway**, or any other container-hosting service. 

Since the `Dockerfile` and `.dockerignore` are already configured, simply connect your repository to the hosting service. The platform will automatically build the multi-stage Docker image and serve the application using Nginx.
