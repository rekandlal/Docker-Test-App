# Docker-Test-App

A hands-on Docker networking practice project using a mini student registration web application.

<img width="541" height="647" alt="image" src="https://github.com/user-attachments/assets/d28f13d9-bab0-41c6-96d5-825abb47dcc1" />


## Tech Stack
- Node.js
- Express.js
- MongoDB
- Mongo Express
- Docker

## Project Structure
```text
docker-testapp-main/
├── public/
│   ├── index.html
│   └── style.css
├── server.js
├── package.json
├── package-lock.json
└── .gitignore
```

## Learning Objectives
- Setting up MongoDB using Docker.
- Setting up Mongo Express.
- Creating Docker networks.
- Connecting multiple containers.
- Understanding container-to-container communication.
- Practicing Docker commands and port mapping.

## Installation

Clone the repository:

```bash
git clone https://github.com/rekandlal/Docker-Test-App.git
```

Navigate to the project:

```bash
cd Docker-Test-App
```

Install dependencies:

```bash
npm install
```

Run the application:

```bash
node server.js
```

## Purpose

The main purpose of this project is to understand Docker networking and learn how different containers communicate with each other through a practical mini application.
