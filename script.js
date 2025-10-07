// ===========================
// BASE DE DATOS DE IMÁGENES
// ===========================
const imagenesDB = [
    {
        id: 1,
        titulo: "Bosque Mágico",
        autor: "Juan Silva",
        categoria: "naturaleza",
        descripcion: "Un impresionante bosque lleno de vida y color durante el amanecer.",
        fecha: "2024",
        destacado: true,
        imagen: "https://images.unsplash.com/photo-1448375240586-882707db888b?w=800"
    },
    {
        id: 2,
        titulo: "Ciudad Nocturna",
        autor: "Lorena García",
        categoria: "urbano",
        descripcion: "Las luces de la ciudad cobran vida durante la noche.",
        fecha: "2024",
        destacado: true,
        imagen: "https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?w=800"
    },
    {
        id: 3,
        titulo: "Arte Digital",
        autor: "María Rodríguez",
        categoria: "abstracto",
        descripcion: "Una composición abstracta que juega con colores y formas.",
        fecha: "2025",
        destacado: true,
        imagen: "https://images.unsplash.com/photo-1541701494587-cb58502866ab?w=800"
    },
    {
        id: 4,
        titulo: "Montañas al Atardecer",
        autor: "Juan Silva",
        categoria: "naturaleza",
        descripcion: "Vista panorámica de las montañas durante el atardecer.",
        fecha: "2024",
        destacado: false,
        imagen: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800"
    },
    {
        id: 5,
        titulo: "Arquitectura Moderna",
        autor: "Lorena García",
        categoria: "urbano",
        descripcion: "Edificios modernos con diseño contemporáneo.",
        fecha: "2025",
        destacado: false,
        imagen: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800"
    },
    {
        id: 6,
        titulo: "Geometría Colorida",
        autor: "María Rodríguez",
        categoria: "abstracto",
        descripcion: "Formas geométricas en una explosión de colores.",
        fecha: "2025",
        destacado: false,
        imagen: "https://images.unsplash.com/photo-1557672172-298e090bd0f1?w=800"
    },
    {
        id: 7,
        titulo: "Cascada Tropical",
        autor: "Juan Silva",
        categoria: "naturaleza",
        descripcion: "Una majestuosa cascada en medio de la selva tropical.",
        fecha: "2024",
        destacado: false,
        imagen: "https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?w=800"
    },
    {
        id: 8,
        titulo: "Puente Urbano",
        autor: "Lorena García",
        categoria: "urbano",
        descripcion: "Puente moderno conectando la ciudad.",
        fecha: "2024",
        destacado: false,
        imagen: "https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=800"
    },
    {
        id: 9,
        titulo: "Fluido Abstracto",
        autor: "María Rodríguez",
        categoria: "abstracto",
        descripcion: "Arte fluido con técnicas modernas de pintura.",
        fecha: "2025",
        destacado: false,
        imagen: "https://images.unsplash.com/photo-1550859492-d5da9d8e45f3?w=800"
    }
];

// ===========================
// FUNCIONES GLOBALES
// ===========================

// Función para cargar las imágenes destacadas en la página de inicio
function cargarDestacados() {
    const container = document.getElementById('destacados');
    if (!container) return;

    const destacados = imagenesDB.filter(img => img.destacado);
    
    destacados.forEach(img => {
        const col = document.createElement('div');
        col.className = 'col-md-4 fade-in';
        col.innerHTML = `
            <div class="card gallery-item" onclick="irADetalle(${img.id})">
                <img src="${img.imagen}" alt="${img.titulo}">
                <div class="gallery-overlay">
                    <h5>${img.titulo}</h5>
                    <p>Por ${img.autor}</p>
                </div>
            </div>
        `;
        container.appendChild(col);
    });
}

// Función para cargar todas las imágenes en la galería
function cargarGaleria(categoria = 'todas') {
    const container = document.getElementById('galeria-grid');
    const noResults = document.getElementById('no-results');
    if (!container) return;

    // Limpiar contenedor
    container.innerHTML = '';

    // Filtrar imágenes según categoría
    let imagenesFiltradas = categoria === 'todas' 
        ? imagenesDB 
        : imagenesDB.filter(img => img.categoria === categoria);

    // Mostrar mensaje si no hay resultados
    if (imagenesFiltradas.length === 0) {
        if (noResults) noResults.style.display = 'block';
        return;
    } else {
        if (noResults) noResults.style.display = 'none';
    }

    // Renderizar imágenes
    imagenesFiltradas.forEach(img => {
        const col = document.createElement('div');
        col.className = 'col-md-4 fade-in';
        col.innerHTML = `
            <div class="card gallery-item" onclick="irADetalle(${img.id})">
                <img src="${img.imagen}" alt="${img.titulo}">
                <div class="gallery-overlay">
                    <h5>${img.titulo}</h5>
                    <p>Por ${img.autor}</p>
                </div>
            </div>
        `;
        container.appendChild(col);
    });
}

// Función para configurar los filtros de categoría
function configurarFiltros() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    
    filterButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            // Remover clase active de todos los botones
            filterButtons.forEach(b => b.classList.remove('active'));
            
            // Agregar clase active al botón clickeado
            this.classList.add('active');
            
            // Obtener categoría y cargar galería
            const categoria = this.getAttribute('data-category');
            cargarGaleria(categoria);
        });
    });
}

// Función para ir a la página de detalle
function irADetalle(id) {
    window.location.href = `detalle.html?id=${id}`;
}

// Función para cargar el detalle de una imagen
function cargarDetalle() {
    // Obtener ID de la URL
    const urlParams = new URLSearchParams(window.location.search);
    const id = parseInt(urlParams.get('id'));

    // Buscar la imagen en la base de datos
    const imagen = imagenesDB.find(img => img.id === id);

    if (!imagen) {
        alert('Imagen no encontrada');
        window.location.href = 'galeria.html';
        return;
    }

    // Actualizar elementos del DOM
    document.getElementById('detail-image').src = imagen.imagen;
    document.getElementById('detail-image').alt = imagen.titulo;
    document.getElementById('detail-title').textContent = imagen.titulo;
    document.getElementById('detail-author').textContent = imagen.autor;
    document.getElementById('detail-category').textContent = imagen.categoria.charAt(0).toUpperCase() + imagen.categoria.slice(1);
    document.getElementById('detail-description').textContent = imagen.descripcion;
    document.getElementById('detail-date').textContent = imagen.fecha;
    
    // Actualizar título de la página
    document.title = `${imagen.titulo} - Galería de Arte Digital`;
}

// Función para compartir
function compartir() {
    const urlActual = window.location.href;
    
    if (navigator.share) {
        navigator.share({
            title: document.getElementById('detail-title').textContent,
            text: 'Mira esta increíble obra de arte',
            url: urlActual
        }).catch(err => console.log('Error al compartir:', err));
    } else {
        // Copiar al portapapeles como fallback
        navigator.clipboard.writeText(urlActual).then(() => {
            alert('¡Link copiado al portapapeles!');
        });
    }
}

// Función para validar el formulario de contacto
function validarFormulario(event) {
    event.preventDefault();
    
    const form = document.getElementById('contact-form');
    const nombre = document.getElementById('nombre');
    const email = document.getElementById('email');
    const asunto = document.getElementById('asunto');
    const mensaje = document.getElementById('mensaje');
    
    let isValid = true;

    // Validar nombre
    if (nombre.value.trim() === '') {
        nombre.classList.add('is-invalid');
        isValid = false;
    } else {
        nombre.classList.remove('is-invalid');
        nombre.classList.add('is-valid');
    }

    // Validar email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.value.trim())) {
        email.classList.add('is-invalid');
        isValid = false;
    } else {
        email.classList.remove('is-invalid');
        email.classList.add('is-valid');
    }

    // Validar asunto
    if (asunto.value.trim() === '') {
        asunto.classList.add('is-invalid');
        isValid = false;
    } else {
        asunto.classList.remove('is-invalid');
        asunto.classList.add('is-valid');
    }

    // Validar mensaje
    if (mensaje.value.trim() === '' || mensaje.value.trim().length < 10) {
        mensaje.classList.add('is-invalid');
        isValid = false;
    } else {
        mensaje.classList.remove('is-invalid');
        mensaje.classList.add('is-valid');
    }

    // Si todo es válido, mostrar mensaje de éxito
    if (isValid) {
        document.getElementById('success-message').style.display = 'block';
        form.reset();
        form.classList.remove('was-validated');
        
        // Remover clases de validación
        [nombre, email, asunto, mensaje].forEach(field => {
            field.classList.remove('is-valid', 'is-invalid');
        });

        // Ocultar mensaje después de 5 segundos
        setTimeout(() => {
            document.getElementById('success-message').style.display = 'none';
        }, 5000);
    }

    return false;
}

// Función para verificar categoría en URL
function verificarCategoriaURL() {
    const urlParams = new URLSearchParams(window.location.search);
    const categoria = urlParams.get('categoria');
    
    if (categoria) {
        // Activar el botón correspondiente
        const filterButtons = document.querySelectorAll('.filter-btn');
        filterButtons.forEach(btn => {
            if (btn.getAttribute('data-category') === categoria) {
                btn.click();
            }
        });
    }
}

// ===========================
// INICIALIZACIÓN
// ===========================
document.addEventListener('DOMContentLoaded', function() {
    // Cargar destacados en página de inicio
    if (document.getElementById('destacados')) {
        cargarDestacados();
    }

    // Configurar galería y filtros
    if (document.getElementById('galeria-grid')) {
        configurarFiltros();
        verificarCategoriaURL();
        cargarGaleria('todas');
    }

    // Cargar detalle de imagen
    if (window.location.pathname.includes('detalle.html')) {
        cargarDetalle();
    }

    // Configurar formulario de contacto
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', validarFormulario);
    }
});