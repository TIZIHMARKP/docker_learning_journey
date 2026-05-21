# 🐳 Docker Node.js App - Crash Course Project 🐳

A basic Node.js application with Docker - my first image after completing a 2-hour Docker crash course.

## Docker Installed

![Docker Installed](screenshots/installing_docker.png)

## What I Learned

- Docker vs Virtual Machines
- Images vs Containers
- Dockerfile creation for Node.js apps
- Image versioning & registries
- Essential Docker commands

## Build & Run

```bash
docker build -t node-app:1.0 .
docker run -p 3000:80 node-app
Open http://localhost:3000 in your browser
```

## Commands Reference

docker images          # List all images
docker ps              # List running containers
docker ps -a           # List all containers
docker stop <id>       # Stop a container
docker rm <id>         # Remove a container
docker rmi node-app    # Remove image
docker logs <id>       # View container logs

## Screenshots 📸

### nginx Downloads
![Downloading nginx](screenshots/nginx_download.png)

### Port Binding
![Port Binding](screenshots/2_2-portBinding.png)

### Docker Build Error
![Docker Build Error](screenshots/3_1-dockerBuildError.png)

### Docker Build Success
![Docker Build success](screenshots/3_2-dockerBuildSuccess.png)

## Project Status

- Completed after a 2-hour Docker crash course. Successfully built and ran a containerized Node.js application.