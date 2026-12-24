**What the application does**

- The user opens the web page served by the container.

- The JavaScript file upgrade.js  generates a random number.

- The user enters guesses until they get the correct answer or ri=un out of lives.

- The interface updates with hints like “Too high” or “Too low”.

- The game enters the next level after a correct guess.

- The Docker volume ensures this data remains available across container restarts.

Project Structure
docker-assignment/
│── index.html
│── upgrade.css
│── upgrade.js
│── Dockerfile
│── compose.yaml
│── screenshots/
│── README.md


**How to build and run it**

Build the Docker image
``docker build -t guessing-game .``

How to Run 
``docker run -p 8080:80 guessing-game``

Verify in browser
``http://localhost:8080``

**How the Docker Volume Works**

The project uses a Docker volume to store any persistent data the game generates (for eg: scores)

Volume definition in Docker compose
``volumes: game-data``

Volume mounted into the container
 services:
  web:
    volumes:
      - game-data:/usr/share/nginx/html/data

**How the Containers Communicate**

This project uses one container only, so no inter‑container communication is required.

Docker Compose automatically creates a network, but since there is only one service, it does not need to communicate with anything else.

Start with Docker Compose

Start the application
``docker compose up``

Run in background
``docker compose up -d``

Stop the application
``docker compose down``

#Screenshots

Screenshots showing the build process, Docker Compose output, and the running application are stored in:
 
screenshots/
