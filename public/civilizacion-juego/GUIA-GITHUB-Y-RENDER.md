# Guía paso a paso — Subir el juego Civilización gratis

## Parte 1: Crear cuenta de GitHub (gratis)
1. Entra a https://github.com/signup
2. Escribe tu correo, crea una contraseña y elige un nombre de usuario (ejemplo: ronaldoferrer).
3. Confirma el código que te llega al correo.
4. No me mandes tu contraseña por chat.

## Parte 2: Crear el repositorio del juego
1. Ya dentro de GitHub, toca el botón **+** arriba a la derecha → **New repository**.
2. Repository name: `civilizacion-juego`
3. Déjalo en **Public**.
4. Toca **Create repository**.

## Parte 3: Subir los archivos del juego
1. Descarga y descomprime `civilizacion-juego.zip` que te mandé.
2. En tu repositorio nuevo, toca **uploading an existing file** (o Add file → Upload files).
3. Arrastra estos archivos y carpetas desde la carpeta descomprimida:
   - `server.js`
   - `package.json`
   - la carpeta `public` completa (con `index.html` adentro)
4. Abajo toca **Commit changes**.

## Parte 4: Publicar en Render
1. Copia el link de tu repositorio, ejemplo: `https://github.com/tu-usuario/civilizacion-juego`
2. Pásamelo por chat y yo configuro Render: Web Service, plan gratis, comando de inicio `node server.js`.
3. Render te dará el link público del juego, ejemplo: `https://civilizacion-juego.onrender.com`
4. Ese link lo compartes con tus amigos y en Discord.

## Notas
- El plan gratis de Render duerme el juego si nadie entra por un rato; el primer jugador espera unos segundos a que despierte.
- Cada vez que actualicemos el juego, se sube la nueva versión a GitHub y Render lo republica solo.
