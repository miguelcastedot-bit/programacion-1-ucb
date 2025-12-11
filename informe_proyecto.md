# **Proyecto Final de Programación 1**
## **ARKANOID Controlado por el Brazo Robótico DOBOT MG400**

### **Integrantes:**
- Miguel Angel Castedo Terrazas
- Benjamin Coca Galarza

**Asignatura:** Programación 1  
**Carrera:** Ingeniería Industrial  
**Docente:** Eddy Escalante U. 
**Fecha de presentación:** 12/12/2025  

---

# 2. Introducción

El presente proyecto consiste en el desarrollo del videojuego **ARKANOID**, programado en **JavaScript**, el cual es controlado a través del brazo robótico **DOBOT MG400**.  
El objetivo general es integrar un videojuego con un sistema físico robotizado, demostrando la conexión entre la programación, la automatización y el control mediante hardware externo.

Este proyecto es importante en la materia de Programación 1 porque permite aplicar conceptos fundamentales de lógica de programación, manejo de eventos, interacción hardware–software y diseño de videojuegos. Además, fomenta el aprendizaje práctico mediante la integración de tecnologías reales.

---

# 3. Desarrollo del Proyecto

## 3.1. Diseño del Videojuego

### **Concepto general**
El videojuego ARKANOID consiste en una pelota que rebota dentro de un área de juego y una barra controlada por el jugador. El objetivo es evitar que la pelota caiga por la parte inferior de la pantalla.  
El jugador gana al destruir todos los bloques del nivel y pierde si la pelota cae.

### **Personajes y elementos**
- **Barra del jugador (Paddle):** Controlada mediante las flechas izquierda y derecha.  
- **Pelota:** Se mueve automáticamente con rebotes.  
- **Bloques:** Se destruyen al impactar con la pelota.  
- **Escenario:** Dos niveles con distinta dificultad.

### **Mecánicas del juego**
- El jugador puede mover la barra:
  - ← flecha izquierda  
  - → flecha derecha 
  - La tecla de "espacio" se aplica cuando se da inicio del juego  


- **Condiciones para ganar:**
  - Destruir todos los bloques del nivel.

- **Condiciones para perder:**
  - Dejar que la pelota caiga al fondo de la pantalla tres veces de forma consecutiva.

### **Descripción de los niveles**
- **Nivel 1:**    
  - Menor cantidad de bloques.  
  - Dificultad baja.  

- **Nivel 2:**    
  - Bloques con disposición diferente.  
  - Requiere mayor precisión y control.
  - Aumenta la velocodad de la pelota  

- **Nivel 3:** 
  - Bloques con disposición diferente.  
  - Requiere mayor precisión y control. 
  - Aumenta la velocodad de la pelota 
---

## 3.2. Herramientas Utilizadas

- **Lenguaje de Programación:** JavaScript  
- **Entorno de Desarrollo:** Visual Studio Code  
- **Bibliotecas/librerías:** HTML5 Canvas, JS estándar  
- **Control Robótico:** DobotStudio Pro (para comunicar el MG400)  
- **Plataformas de colaboración:** GitHub

---

## 3.3. Integración con el DOBOT MG400

### **Configuración**
- Instalación y conexión mediante **DobotStudio Pro**.  
- Configuración del modo de control y coordenadas del brazo.  
- Calibración del efector para presionar correctamente las teclas del teclado.

### **Interacción con el videojuego**
- El DOBOT controla:
  - Flecha izquierda  
  - Flecha derecha  
  - La tecla "espacio" para dar inicio al juego


- La jugabilidad depende del tiempo de reacción del brazo robótico.  
- El robot se encargó de mover la barra automáticamente como si fuera un jugador físico.

---

## 3.4. Organización del Trabajo

### **Distribución de tareas**
- **Benjamin Coca Galarza:**
  - Programación del videojuego en JavaScript    
  - Integración inicial del teclado
  - Configuración del DOBOT MG400 

- **Miguel Angel Castedo Terrazas:**
  - Configuración del DOBOT MG400  
  - Programación del control físico 
  - Informe formato MARKDOWN  
  

### **Uso de GitHub**
- Repositorio compartido:    
  - [https://github.com/benjhamincoca/PROGRAMACION-1-UCB.git] Benjamin subió X commits relacionados con el control robótico.  

---

# 4. Resultados

### **Capturas de pantalla del videojuego**
*(Insertar imágenes cuando las tengas)*

```md
![Juego funcionando](ruta/a/la/"C:\Users\Miguel Angel Castedo\Downloads\Imagen juego terminado.jpeg")

# 5. Conclusiones y Lecciones Aprendidas

- Retos enfrentados:

Integrar correctamente el teclado con el DOBOT.
Ajustar los tiempos de respuesta.
Sincronizar el movimiento del brazo con la pelota del juego.

- Soluciones implementadas:

Calibración manual del efector.
Ajuste de delays en el programa de control.

- Habilidades adquiridas:

Programación en JavaScript
Manejo de Canvas
Integración con hardware robótico
Trabajo colaborativo con GitHub

- Recomendaciones

Mejorar la velocidad de respuesta del robot.
Añadir más niveles o power-ups.
Optimizar la calibración del teclado.

# 6. Anexos
- Fragmentos importantes del código
// Movimiento de la barra
document.addEventListener("keydown", function(event) {
    if (event.key === "ArrowLeft") {
        paddle.x -= paddle.speed;
    }
    if (event.key === "ArrowRight") {
        paddle.x += paddle.speed;
    }
});

// Rebote de la pelota
if (ball.y + ball.dy < 0) {
    ball.dy = -ball.dy;
}



