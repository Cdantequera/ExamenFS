# 📚 Quiz de Programación Web

Una aplicación interactiva de examen para evaluar conocimientos en **HTML**, **CSS** y **JavaScript**. Perfecta para estudiantes y desarrolladores que quieren poner a prueba sus habilidades en desarrollo web frontend.

## 🌟 Características

- **50+ preguntas** organizadas por dificultad (Muy Fácil → Muy Difícil)
- **Temporizador de 10 minutos** para completar el examen
- **20 preguntas aleatorias** seleccionadas por examen
- **Feedback inmediato** con respuestas correctas e incorrectas
- **Sistema de puntuación** con umbral de aprobación del 75%
- **Interfaz responsive** construida con Bootstrap
- **Preguntas mezcladas** para evitar memorización del orden

## 🎯 Niveles de Dificultad

### Muy Fáciles
- Etiquetas HTML básicas (`<p>`, `<h1>`, `<a>`)
- Conceptos fundamentales de CSS
- Sintaxis básica de JavaScript

### Fáciles  
- Selectores CSS
- Métodos básicos de arrays
- Propiedades de estilo fundamentales

### Intermedias
- Flexbox y Grid
- Manipulación del DOM
- JSON y métodos de array avanzados

### Difíciles
- Closures y scope
- Event bubbling
- Async/await y Promises

### Muy Difíciles
- Hoisting y diferencias entre var/let/const
- Shadow DOM
- Critical Rendering Path

## 🚀 Cómo Usar

1. **Clonar el repositorio**
   ```bash
   git clone https://github.com/tu-usuario/quiz-programacion-web.git
   cd quiz-programacion-web
   ```

2. **Abrir la aplicación**
   - Simplemente abre `index.html` en tu navegador
   - No requiere servidor local ni dependencias adicionales

3. **Tomar el examen**
   - Haz clic en "Iniciar Examen"
   - Responde las 20 preguntas en 10 minutos
   - Ve tu puntuación final y estado de aprobación

## 📁 Estructura del Proyecto

```
quiz-programacion-web/
├── index.html          # Página principal
├── styles.css          # Estilos personalizados
├── script.js           # Lógica de la aplicación
└── README.md           # Este archivo
```

## 🎮 Funcionalidades

### Durante el Examen
- ⏱️ **Temporizador visual** que cuenta hacia atrás
- 📊 **Puntaje en tiempo real** 
- 🎲 **Preguntas y opciones mezcladas** aleatoriamente
- ✅ **Feedback inmediato** después de cada respuesta
- 🚪 **Opción de rendirse** si es necesario

### Al Final
- 📈 **Porcentaje de aciertos**
- ✅ **Estado de aprobación** (75% requerido)
- 🔄 **Reiniciar examen** con nuevas preguntas

## 🛠️ Tecnologías Utilizadas

- **HTML5** - Estructura semántica
- **CSS3** - Estilos y animaciones
- **JavaScript ES6+** - Lógica de la aplicación
- **Bootstrap 5** - Framework CSS para diseño responsive

## 📚 Temas Cubiertos

### HTML
- Etiquetas semánticas y estructura
- Formularios y validación
- Atributos y elementos multimedia

### CSS  
- Selectores y especificidad
- Flexbox y Grid Layout
- Pseudoclases y pseudoelementos
- Box Model y posicionamiento

### JavaScript
- Variables y tipos de datos
- Funciones y scope
- DOM manipulation
- Async/await y Promises
- ES6+ features

## 🎯 Sistema de Puntuación

- **Cada pregunta correcta**: 1 punto
- **Total de preguntas**: 20
- **Para aprobar**: 15 puntos (75%)
- **Tiempo límite**: 10 minutos

## 🤝 Contribuir

¡Las contribuciones son bienvenidas! Puedes:

1. **Agregar nuevas preguntas** al banco de preguntas
2. **Mejorar la interfaz** de usuario
3. **Optimizar el código** JavaScript
4. **Reportar bugs** o sugerir mejoras

### Cómo Contribuir

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📄 Licencia

Este proyecto está bajo la Licencia MIT. Ver el archivo `LICENSE` para más detalles.

## 📞 Contacto

**Tu Nombre** - [@tu_twitter](https://twitter.com/tu_twitter) - tu.email@ejemplo.com

Enlace del Proyecto: [https://github.com/tu-usuario/quiz-programacion-web](https://github.com/tu-usuario/quiz-programacion-web)

---

⭐ ¡Si este proyecto te ayudó, no olvides darle una estrella en GitHub!

## 📝 Notas para Desarrolladores

### Agregar Nuevas Preguntas

Las preguntas están en formato de objeto JavaScript:

```javascript
{
    pregunta: '¿Tu pregunta aquí?',
    opciones: ['Opción A', 'Opción B', 'Opción C', 'Opción D'],
    respuesta: 'Respuesta Correcta'
}
```

### Personalizar el Examen

Puedes modificar estas variables en `script.js`:
- `tiempoRestante = 600` - Tiempo en segundos
- `totalPreguntas = 20` - Número de preguntas por examen
- `puntajeParaAprobar = totalPreguntas * 0.75` - Umbral de aprobación