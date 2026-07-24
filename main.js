
document.addEventListener('DOMContentLoaded', () => {

    const savedTheme = localStorage.getItem('refugio_tema');
    
    // Si hay tema guardado, aplicarlo inmediatamente
    if (savedTheme === 'dark') {
        document.documentElement.setAttribute('data-theme', 'dark');
    }
    
    // Buscar el contenedor del navbar para insertar el botón de modo oscuro
    const navContainer = document.querySelector('.navbar .container');
    
    if (navContainer) {
        // Crear el botón de modo oscuro dinámicamente con createElement
        const darkModeBtn = document.createElement('button');
        darkModeBtn.className = 'dark-mode-toggle';
        darkModeBtn.setAttribute('aria-label', 'Alternar modo oscuro');
        darkModeBtn.setAttribute('title', 'Cambiar tema claro/oscuro');
        
        // Función para actualizar el icono según el tema
        const updateThemeIcon = () => {
            const currentTheme = document.documentElement.getAttribute('data-theme');
            const iconFile = currentTheme === 'dark' ? 'night-mode.png' : 'day-mode.png';
            darkModeBtn.innerHTML = `<img src="img/${iconFile}" alt="Toggle Theme" style="width: 22px; height: 22px; filter: drop-shadow(0px 0px 2px rgba(255,255,255,0.5));">`;
        };
        
        // Establecer el icono inicial
        updateThemeIcon();
        
        // Insertar el botón en el navbar, después del menú
        navContainer.appendChild(darkModeBtn);
        
        // Evento click: alternar entre tema claro y oscuro
        darkModeBtn.addEventListener('click', () => {
            // Verificar el tema actual leyendo el atributo data-theme
            const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
            
            if (isDark) {
                // Cambiar a modo claro: quitar el atributo data-theme
                document.documentElement.removeAttribute('data-theme');
                localStorage.setItem('refugio_tema', 'light');  // Guardar preferencia
            } else {
                // Cambiar a modo oscuro: establecer data-theme="dark"
                document.documentElement.setAttribute('data-theme', 'dark');
                localStorage.setItem('refugio_tema', 'dark');   // Guardar preferencia
            }
            
            // Actualizar el icono después de cambiar el tema
            updateThemeIcon();
        });
    }


    /* =========================1. MENÚ HAMBURGUESA RESPONSIVO============================== */
    
    // Seleccionamos el botón hamburguesa y el menú de navegación del DOM
    const menuToggle = document.getElementById('menuToggle');
    const navMenu = document.querySelector('.nav-menu');

    // Solo ejecutamos si el botón existe en la página actual
    if (menuToggle) {
        // Evento click: al presionar el botón hamburguesa, se alterna la visibilidad del menú
        menuToggle.addEventListener('click', () => {
            // toggle agrega la clase si no existe, o la quita si ya existe
            navMenu.classList.toggle('active');

            // Cambiar el icono del botón según el estado del menú
            if (navMenu.classList.contains('active')) {
                menuToggle.textContent = '✕';  // Mostrar icono de cerrar (X)
            } else {
                menuToggle.textContent = '☰';  // Mostrar icono hamburguesa
            }
        });

        // Cerrar el menú automáticamente cuando el usuario hace clic en un enlace (mejora UX en móvil)
        const navLinks = navMenu.querySelectorAll('a');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');    // Quita la clase 'active' para ocultar el menú
                menuToggle.textContent = '☰';          // Restaura el icono hamburguesa
            });
        });
    }

    /* ===================== 2. EFECTO DE SCROLL EN LA BARRA DE NAVEGACIÓ============================= */
    
    // Seleccionamos la barra de navegación
    const navbar = document.querySelector('.navbar');

    if (navbar) {
        // Evento scroll: se ejecuta cada vez que el usuario hace scroll en la página
        window.addEventListener('scroll', () => {
            // Si el usuario ha scrolleado más de 50 píxeles hacia abajo...
            if (window.scrollY > 50) {
                navbar.classList.add('scrolled');     // Agregar clase para cambiar estilos
            } else {
                navbar.classList.remove('scrolled');  // Quitar clase si vuelve arriba
            }
        });
    }

    /* ================== 3. BOTÓN "VOLVER ARRIBA" (SCROLL TO TOP)======================= */
    
    // Crear el botón dinámicamente con JavaScript (no existe en el HTML)
    const scrollTopBtn = document.createElement('button');   // Crear elemento <button>
    scrollTopBtn.className = 'scroll-top-btn';               // Asignar clase CSS
    scrollTopBtn.setAttribute('aria-label', 'Volver arriba'); // Accesibilidad
    scrollTopBtn.textContent = '↑';                          // Contenido: flecha arriba
    document.body.appendChild(scrollTopBtn);                  // Agregar al DOM (al final del body)

    // Controlar la visibilidad del botón según la posición del scroll
    window.addEventListener('scroll', () => {
        // Mostrar el botón si el usuario ha scrolleado más de 300px
        if (window.scrollY > 300) {
            scrollTopBtn.classList.add('visible');     // Agregar clase para mostrar
        } else {
            scrollTopBtn.classList.remove('visible');  // Quitar clase para ocultar
        }
    });

    // Al hacer clic en el botón, scroll suave al inicio de la página
    scrollTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,                  // Ir a la posición 0 (inicio)
            behavior: 'smooth'       // Animación suave
        });
    });

    /* =================4. CONTADOR DE VISITAS CON localStorage===================== */
    
    // Obtener el número de visitas guardado en localStorage (o 0 si no existe)
    let visitCount = localStorage.getItem('refugio_visitas');

    // Si no existe el dato en localStorage, inicializamos en 0
    if (visitCount === null) {
        visitCount = 0;
    } else {
        visitCount = parseInt(visitCount);  // Convertir de string a número
    }

    // Incrementar el contador en cada visita
    visitCount = visitCount + 1;

    // Guardar el nuevo valor en localStorage para que persista
    localStorage.setItem('refugio_visitas', visitCount.toString());

    // Buscar el footer para insertar el contador de visitas
    const footer = document.querySelector('.footer .container');
    if (footer) {
        // Crear el elemento del contador dinámicamente con createElement
        const counterDiv = document.createElement('div');
        counterDiv.className = 'visit-counter';
        // Usar innerHTML para insertar HTML con formato
        counterDiv.innerHTML = `Visitas al sitio: <span>${visitCount}</span>`;
        // Agregar el contador al footer usando appendChild (manipulación del DOM)
        footer.appendChild(counterDiv);
    }

    /* ================== 5. BUSCADOR AVANZADO EN TIEMPO REAL =================== */
    
    // Seleccionamos los elementos del buscador
    const searchInput = document.getElementById('searchInput');
    const articlesGrid = document.getElementById('articlesGrid');

    /**
     * Función para normalizar texto: quita tildes/diacríticos y pasa a minúsculas.
     * @param {string} text - El texto a normalizar
     * @returns {string} - El texto normalizado (sin tildes, en minúsculas)
     */
    const normalizeText = (text) => {
        return text.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
    };

    // Solo ejecutamos si ambos elementos existen (solo en articulos.html)
    if (searchInput && articlesGrid) {
        // Obtener todas las tarjetas de artículos como NodeList
        const articleCards = articlesGrid.querySelectorAll('.article-card');

        /**
         * Función que realiza el filtrado de tarjetas según el término de búsqueda.
         * @param {string} term - El término de búsqueda normalizado
         */
        const performSearch = (term) => {
            let visibleCount = 0;
            // Convertir NodeList a Array para poder usar métodos de Array
            const cardsArray = Array.from(articleCards);

            // Iterar sobre cada tarjeta de artículo
            cardsArray.forEach(card => {
                // Buscar el texto relevante dentro de la tarjeta
                const title = card.querySelector('h3');
                const habitat = card.querySelector('.article-habitat');
                const description = card.querySelector('.article-description');

                // Concatenar todo el texto relevante y normalizarlo
                const searchableText = normalizeText(
                    (title ? title.textContent : '') + ' ' +
                    (habitat ? habitat.textContent : '') + ' ' +
                    (description ? description.textContent : '')
                );

                // Decidir si mostrar u ocultar la tarjeta
                if (term === '' || searchableText.includes(term)) {
                    card.style.display = 'flex';   // Mostrar tarjeta
                    visibleCount++;
                } else {
                    card.style.display = 'none';   // Ocultar tarjeta
                }
            });

            // Manejo del mensaje "Sin resultados" (crear/eliminar del DOM dinámicamente)
            let noResultsMsg = document.getElementById('noResultsMsg');
            if (visibleCount === 0 && term !== '') {
                // Si no hay resultados, crear el mensaje si no existe
                if (!noResultsMsg) {
                    noResultsMsg = document.createElement('div');     // Crear elemento
                    noResultsMsg.id = 'noResultsMsg';                // Asignar ID
                    noResultsMsg.className = 'no-results';           // Asignar clase CSS
                    noResultsMsg.innerHTML = '<p>😕 No se encontraron artículos con ese término. Intenta con otro nombre o hábitat.</p>';
                    articlesGrid.appendChild(noResultsMsg);          // Agregar al DOM
                }
                noResultsMsg.style.display = 'block';  // Mostrar el mensaje
            } else if (noResultsMsg) {
                noResultsMsg.style.display = 'none';   // Ocultar el mensaje si hay resultados
            }
        };

        // Evento keyup: se ejecuta cada vez que el usuario suelta una tecla en la barra
        searchInput.addEventListener('keyup', (e) => {
            const term = normalizeText(e.target.value);  // Normalizar lo que escribió
            performSearch(term);                          // Ejecutar la búsqueda
        });

        // Filtrado automático si la URL contiene un parámetro de hábitat
        // Ejemplo: articulos.html?habitat=sabana → filtra automáticamente por "sabana"
        const urlParams = new URLSearchParams(window.location.search);
        const habitatParam = urlParams.get('habitat');
        if (habitatParam) {
            searchInput.value = habitatParam;               // Rellenar la barra visualmente
            performSearch(normalizeText(habitatParam));      // Ejecutar el filtrado
        }
    }

    /* =============================== 6. VENTANAS FLOTANTES (MODALES) =============================== */
    
    // Seleccionar todos los botones que abren modales
    const modalBtns = document.querySelectorAll('.btn-modal');
    // Seleccionar todos los botones de cierre (X) de los modales
    const closeBtns = document.querySelectorAll('.close-modal');

    // ABRIR MODAL: Asignar evento click a cada botón que abre un modal
    modalBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();        // Prevenir comportamiento por defecto
            e.stopPropagation();       // Evitar propagación del evento
            // Obtener el ID del modal a abrir desde el atributo data-modal del botón
            const modalId = btn.getAttribute('data-modal');
            if (modalId) {
                // Buscar el modal en el DOM por su ID
                const modal = document.getElementById(modalId);
                if (modal) {
                    modal.classList.add('active');                // Mostrar el modal
                    document.body.style.overflow = 'hidden';     // Bloquear scroll del body
                }
            }
        });
    });

    // CERRAR MODAL: Con el botón de aspa (X) dentro del modal
    closeBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Buscar el modal padre más cercano usando closest()
            const modal = btn.closest('.modal');
            if (modal) {
                modal.classList.remove('active');         // Ocultar el modal
                document.body.style.overflow = '';        // Restaurar scroll del body
            }
        });
    });

    // CERRAR MODAL: Al hacer clic en el fondo oscuro (fuera del contenido)
    window.addEventListener('click', (e) => {
        // Si el clic fue directamente en el overlay del modal (no en el contenido)
        if (e.target.classList.contains('modal') && e.target.classList.contains('active')) {
            e.target.classList.remove('active');
            document.body.style.overflow = '';
        }
    });

    // CERRAR MODAL: Con la tecla Escape del teclado
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            // Buscar si hay algún modal activo
            const activeModal = document.querySelector('.modal.active');
            if (activeModal) {
                activeModal.classList.remove('active');
                document.body.style.overflow = '';
            }
        }
    });

    /* =============================== 7. VALIDACIÓN DE FORMULARIOS CON JAVASCRIPT =============================== */

    /**
     * Función para crear una alerta visual de éxito en pantalla.
     * En vez de usar alert() nativo del navegador, se crea un componente HTML
     * dinámicamente usando createElement, innerHTML y appendChild.
     * @param {string} message - El mensaje a mostrar en la alerta
     * @param {HTMLElement} container - El elemento antes del cual insertar la alerta
     */
    const showSuccessAlert = (message, container) => {
        // Eliminar alerta previa si existe (para no acumular)
        const prevAlert = document.querySelector('.success-alert');
        if (prevAlert) prevAlert.remove();

        // Crear el elemento div de la alerta dinámicamente
        const alertDiv = document.createElement('div');
        alertDiv.className = 'success-alert';
        // Usar innerHTML para definir la estructura interna del componente
        alertDiv.innerHTML = `
            <div class="success-alert-content">
                <span class="success-icon"></span>
                <p>${message}</p>
                <button class="success-alert-close" type="button">Entendido</button>
            </div>
        `;
        // Insertar la alerta antes del formulario en el DOM
        container.insertAdjacentElement('beforebegin', alertDiv);

        // Activar la animación CSS después de un breve delay
        setTimeout(() => alertDiv.classList.add('active'), 10);

        // Evento click en el botón "Entendido" para cerrar la alerta manualmente
        alertDiv.querySelector('.success-alert-close').addEventListener('click', () => {
            alertDiv.classList.remove('active');
            // Remover el elemento del DOM después de la animación de salida
            setTimeout(() => alertDiv.remove(), 300);
        });

        // Auto-cerrar la alerta después de 6 segundos si el usuario no la cierra
        setTimeout(() => {
            if (alertDiv.parentNode) {
                alertDiv.classList.remove('active');
                setTimeout(() => alertDiv.remove(), 300);
            }
        }, 6000);
    };

    /**
     * Función para mostrar un mensaje de error debajo de un campo específico.
     * Crea un elemento <span> dinámicamente y lo agrega al DOM.
     * @param {HTMLElement} field - El campo con error
     * @param {string} message - El mensaje de error a mostrar
     */
    const showFieldError = (field, message) => {
        clearFieldError(field);                         // Limpiar error previo si existe
        field.classList.add('form-error');               // Agregar clase CSS de error
        const errorSpan = document.createElement('span'); // Crear elemento de error
        errorSpan.className = 'field-error-msg';         // Asignar clase CSS
        errorSpan.textContent = message;                 // Insertar el texto del error
        field.parentNode.appendChild(errorSpan);         // Agregar al DOM después del campo
    };

    /**
     * Función para limpiar el error de un campo específico.
     * Remueve la clase CSS de error y elimina el span del mensaje.
     * @param {HTMLElement} field - El campo a limpiar
     */
    const clearFieldError = (field) => {
        field.classList.remove('form-error');
        const existingError = field.parentNode.querySelector('.field-error-msg');
        if (existingError) existingError.remove();      // Remover el span del DOM
    };

    // ---------- Validación del formulario de contacto (contacto.html) ----------
    const contactForm = document.querySelector('.contact-form');
    if (contactForm) {
        // Evento submit: se ejecuta cuando el usuario intenta enviar el formulario
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();         // Prevenir el envío real del formulario
            let isValid = true;         // Variable de control de validación

            // Array de objetos con los campos a validar y sus nombres descriptivos
            const fieldsToValidate = [
                { element: contactForm.querySelector('#nombre'), name: 'Nombre' },
                { element: contactForm.querySelector('#correo'), name: 'Correo' },
                { element: contactForm.querySelector('#tema'), name: 'Asunto' },
                { element: contactForm.querySelector('#mensaje'), name: 'Mensaje' }
            ];

            // Iterar sobre cada campo usando forEach
            fieldsToValidate.forEach(field => {
                if (field.element) {
                    clearFieldError(field.element);  // Limpiar errores previos

                    // Validación de campo vacío o sin selección
                    if (!field.element.value || field.element.value.trim() === '' ||
                        (field.element.tagName === 'SELECT' && field.element.value === '')) {
                        showFieldError(field.element, `El campo "${field.name}" es obligatorio.`);
                        isValid = false;
                    }

                    // Validación especial para el campo de email con expresión regular
                    if (field.name === 'Correo' && field.element.value) {
                        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                        if (!emailPattern.test(field.element.value)) {
                            showFieldError(field.element, 'Ingresa un correo electrónico válido.');
                            isValid = false;
                        }
                    }
                }
            });

            // Si todos los campos son válidos, confirmar y enviar
            if (isValid) {
                // Uso de confirm() nativo de JavaScript para confirmar la acción
                const confirmar = confirm('¿Estás seguro de que deseas enviar tu mensaje al equipo de Refugio Salvaje?');
                if (confirmar) {
                    // Mostrar alerta de éxito (creada dinámicamente con JS)
                    showSuccessAlert(
                        '¡Mensaje enviado con éxito! Nuestro equipo de conservación se pondrá en contacto contigo pronto.',
                        contactForm
                    );
                    contactForm.reset();     // Limpiar todos los campos del formulario
                }
            }
        });

        // Limpiar errores en tiempo real cuando el usuario escribe en un campo
        const allInputs = contactForm.querySelectorAll('.form-control');
        allInputs.forEach(input => {
            input.addEventListener('input', () => clearFieldError(input));   // Al escribir
            input.addEventListener('change', () => clearFieldError(input));  // Al cambiar (select)
        });
    }

    // ---------- Validación del formulario de suscripción (novedades.html) ----------
    const newsletterForm = document.querySelector('.newsletter-form');
    if (newsletterForm) {
        // Evento submit del formulario de newsletter
        newsletterForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const emailInput = newsletterForm.querySelector('input[type="email"]');

            if (emailInput) {
                clearFieldError(emailInput);
                // Patrón de validación de email con expresión regular (regex)
                const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

                // Validar campo vacío
                if (!emailInput.value || emailInput.value.trim() === '') {
                    showFieldError(emailInput, 'Por favor, ingresa tu correo electrónico.');
                    return;     // Detener la ejecución si hay error
                }

                // Validar formato de email
                if (!emailPattern.test(emailInput.value)) {
                    showFieldError(emailInput, 'El formato del correo no es válido.');
                    return;
                }

                // Si todo es válido, mostrar alerta de éxito
                showSuccessAlert(
                    '¡Te has suscrito exitosamente! Recibirás noticias sobre conservación animal en tu correo.',
                    newsletterForm
                );
                newsletterForm.reset();   // Limpiar el formulario
            }
        });

        // Limpiar errores al escribir en el campo de email
        const emailField = newsletterForm.querySelector('input[type="email"]');
        if (emailField) {
            emailField.addEventListener('input', () => clearFieldError(emailField));
        }
    }

});
