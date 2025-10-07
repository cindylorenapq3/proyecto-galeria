# 🎨 Galería de Arte Digital

Proyecto final del Diplomado de Desarrollo Web - Módulo de Fundamentos de Programación

## 📝 Descripción

Galería de Arte Digital es una aplicación web interactiva que permite explorar, filtrar y visualizar obras de arte digital y fotografías. El proyecto implementa HTML5, CSS3, Bootstrap 5 y JavaScript vanilla para crear una experiencia de usuario moderna y responsiva.

## ✨ Características

- **Página de Inicio**: Muestra obras destacadas y categorías principales
- **Galería Completa**: Sistema de filtrado por categorías (Naturaleza, Urbano, Abstracto)
- **Vista de Detalle**: Información completa de cada obra con opción de compartir
- **Formulario de Contacto**: Validación en tiempo real de campos
- **Diseño Responsivo**: Adaptable a diferentes tamaños de pantalla
- **Animaciones**: Transiciones suaves y efectos hover

## 🛠️ Tecnologías Utilizadas

- **HTML5**: Estructura semántica con etiquetas modernas
- **CSS3**: Estilos personalizados con variables CSS y animaciones
- **Bootstrap 5.3**: Framework para diseño responsivo
- **JavaScript ES6**: Lógica de interactividad y manipulación del DOM
- **Git/GitHub**: Control de versiones y hosting

## 📂 Estructura del Proyecto

```
proyecto-galeria/
│
├── index.html              # Página principal
├── galeria.html           # Página de galería con filtros
├── detalle.html           # Página de detalle de obra
├── sobre-nosotros.html    # Información del equipo
├── styles.css             # Estilos personalizados
├── script.js              # Lógica JavaScript
├── README.md              # Documentación
└── assets/                # Recursos multimedia
    └── images/
```

## 🚀 Funcionalidades Implementadas

### HTML Semántico
- Uso de `<header>`, `<main>`, `<section>`, `<footer>`
- Navegación con `<nav>` y estructura clara
- Formularios con validación HTML5

### CSS Personalizado
- Variables CSS para colores y tipografía
- Grid y Flexbox para layouts
- Animaciones y transiciones
- Media queries para responsividad

### JavaScript Interactivo
- **Filtrado dinámico**: Las imágenes se filtran por categoría sin recargar la página
- **Navegación programática**: Sistema de routing entre páginas con parámetros URL
- **Validación de formulario**: Verificación en tiempo real con expresiones regulares
- **Manipulación del DOM**: Carga dinámica de contenido desde un array de objetos

## 📱 Páginas

### 1. Inicio (index.html)
- Hero section con llamado a la acción
- Obras destacadas
- Categorías principales con enlaces directos

### 2. Galería (galeria.html)
- Grid de imágenes con efectos hover
- Filtros por categoría
- Navegación a detalle al hacer clic

### 3. Detalle (detalle.html)
- Vista ampliada de la imagen
- Información completa (título, autor, categoría, descripción, fecha)
- Botones de acción (compartir, descargar)

### 4. Sobre Nosotros (sobre-nosotros.html)
- Información de la misión
- Tarjetas del equipo
- Formulario de contacto validado

## 🎨 Paleta de Colores

- **Primario**: #0d6efd (Azul Bootstrap)
- **Secundario**: #6c757d (Gris)
- **Degradado Hero**: #667eea → #764ba2
- **Fondo**: #ffffff
- **Texto**: #212529

## 👥 Equipo

- **Lorena García** - Desarrolladora Web
- **Juan Silva** - Fotógrafo Profesional
- **María Rodríguez** - Diseñadora Gráfica

## 📦 Instalación y Uso

1. **Clonar el repositorio**:
```bash
git clone https://github.com/tu-usuario/galeria-digital.git
```

2. **Navegar al directorio**:
```bash
cd galeria-digital
```

3. **Abrir en el navegador**:
- Simplemente abre `index.html` en tu navegador preferido
- O usa un servidor local como Live Server en VS Code

## 🌐 GitHub Pages

Este proyecto está disponible en: `https://tu-usuario.github.io/galeria-digital`

## 📋 Requisitos Cumplidos

✅ Estructura HTML semántica  
✅ 4 páginas funcionales (Inicio, Galería, Detalle, Sobre Nosotros)  
✅ CSS personalizado con Bootstrap  
✅ Diseño completamente responsivo  
✅ JavaScript para interactividad:
  - Filtrado de imágenes
  - Vista de detalle dinámica
  - Validación de formulario  
✅ Publicado en GitHub con README  
✅ Desplegado en GitHub Pages  

## 🔄 Flujo de Usuario

1. Usuario ingresa a la página de inicio
2. Explora obras destacadas y categorías
3. Navega a la galería completa
4. Filtra por categoría de interés
5. Hace clic en una imagen para ver detalles
6. Puede compartir la obra o contactar al equipo

## 📝 Notas Técnicas

- Las imágenes se cargan desde Unsplash (placeholder)
- La base de datos de imágenes está en `script.js` como array
- No se usa localStorage por restricciones del entorno
- Todos los estilos son mobile-first

## 🚀 Mejoras Futuras

- Backend para gestión de imágenes
- Sistema de usuarios y favoritos
- Búsqueda por texto
- Integración con APIs de arte
- Sistema de comentarios

## 📄 Licencia

Este proyecto es parte del Diplomado de Desarrollo Web y tiene fines educativos.

---
