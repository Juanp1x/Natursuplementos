// chatbot.js - Versión corregida con nuevos IDs
document.addEventListener('DOMContentLoaded', function() {
    console.log('Chatbot script cargado correctamente');
    
    const productosChatbot = [
        { nombre: "X3", precio: 45000, categoria: "Líquidos", descripcion: "Antioxidante y protector celular" },
        { nombre: "BIOARTHRY", precio: 52000, categoria: "Líquidos", descripcion: "Salud articular y ósea" },
        { nombre: "DLR30", precio: 38000, categoria: "Líquidos", descripcion: "Refuerza defensas y vitalidad" },
        { nombre: "SINALDOX", precio: 42000, categoria: "Líquidos", descripcion: "Salud hepática" },
        { nombre: "PROSAN", precio: 48000, categoria: "Líquidos", descripcion: "Salud prostática" },
        { nombre: "Braxim", precio: 55000, categoria: "Líquidos", descripcion: "Mejora la circulación cerebral" },
        { nombre: "Colágeno Flex", precio: 58000, categoria: "Polvos", descripcion: "Elasticidad de la piel y articulaciones" },
        { nombre: "NutriPro", precio: 62000, categoria: "Polvos", descripcion: "Energía y recuperación muscular" },
        { nombre: "FibraPlus", precio: 32000, categoria: "Polvos", descripcion: "Mejora la digestión" },
        { nombre: "VitaSport", precio: 29000, categoria: "Polvos", descripcion: "Hidratación y rendimiento" },
        { nombre: "GLOWMELT", precio: 75000, categoria: "Cosméticos", descripcion: "Hidratación y luminosidad de la piel" },
        { nombre: "MAKEUP COLLAGEN", precio: 68000, categoria: "Cosméticos", descripcion: "Regeneración y firmeza de la piel" },
        { nombre: "AQUAGLOW", precio: 45000, categoria: "Cosméticos", descripcion: "Limpieza profunda sin resecar" },
        { nombre: "VELVETFLOW", precio: 82000, categoria: "Cosméticos", descripcion: "Cuidado avanzado de la piel" },
        { nombre: "GLOWGLOWTH", precio: 55000, categoria: "Cosméticos", descripcion: "Fortalece el cabello y promueve su crecimiento" }
    ];

    // Obtener elementos del DOM con los nuevos IDs
    const chatbotContainer = document.getElementById("chatbot-window");
    const chatbotToggle = document.getElementById("chatbot-toggle-btn");
    const closeChat = document.getElementById("chatbot-close");
    const sendBtn = document.getElementById("chatbot-send-btn");
    const input = document.getElementById("chatbot-user-input");
    const messages = document.getElementById("chatbot-messages-container");

    console.log('Buscando elementos del chatbot...');
    console.log('chatbot-window:', chatbotContainer);
    console.log('chatbot-toggle-btn:', chatbotToggle);
    console.log('chatbot-close:', closeChat);
    console.log('chatbot-send-btn:', sendBtn);
    console.log('chatbot-user-input:', input);
    console.log('chatbot-messages-container:', messages);

    // Verificar que todos los elementos existen
    if (!chatbotContainer) {
        console.error("No se encontró: chatbot-window");
        return;
    }
    if (!chatbotToggle) {
        console.error("No se encontró: chatbot-toggle-btn");
        return;
    }
    if (!closeChat) {
        console.error("No se encontró: chatbot-close");
        return;
    }
    if (!sendBtn) {
        console.error("No se encontró: chatbot-send-btn");
        return;
    }
    if (!input) {
        console.error("No se encontró: chatbot-user-input");
        return;
    }
    if (!messages) {
        console.error("No se encontró: chatbot-messages-container");
        return;
    }

    console.log('✅ Todos los elementos del chatbot encontrados');

    // Función para agregar mensaje al chat
    function appendMessage(text, sender) {
        const msg = document.createElement("div");
        msg.className = `chat-msg ${sender}`;
        msg.innerHTML = text;
        messages.appendChild(msg);
        messages.scrollTop = messages.scrollHeight;
    }

    // Función para mostrar indicador de "escribiendo"
    function showTypingIndicator() {
        const typing = document.createElement("div");
        typing.className = "typing-indicator";
        typing.innerHTML = `
            <span>Bot escribiendo</span>
            <div class="typing-dots">
                <div class="typing-dot"></div>
                <div class="typing-dot"></div>
                <div class="typing-dot"></div>
            </div>
        `;
        messages.appendChild(typing);
        messages.scrollTop = messages.scrollHeight;
        return typing;
    }

    // Función para ocultar indicador de "escribiendo"
    function hideTypingIndicator(typingElement) {
        if (typingElement && typingElement.parentNode) {
            typingElement.parentNode.removeChild(typingElement);
        }
    }

    // Función para buscar producto por nombre
 // Función para buscar producto por nombre
function buscarProducto(palabra) {
    // Buscar coincidencia exacta primero
    let resultado = productosChatbot.find(p => 
        p.nombre.toLowerCase() === palabra.toLowerCase()
    );
    
    // Si no encuentra coincidencia exacta, buscar parcial
    if (!resultado) {
        resultado = productosChatbot.find(p => 
            p.nombre.toLowerCase().includes(palabra.toLowerCase())
        );
    }
    
    if (resultado) {
        return `
            <div class="product-card">
                <div class="product-name">${resultado.nombre}</div>
                <div class="product-desc">${resultado.descripcion}</div>
                <div class="product-category">📦 Categoría: ${resultado.categoria}</div>
                <div class="product-price">💲 Precio: $${resultado.precio.toLocaleString()}</div>
            </div>
        `;
    }
    return null;
}

    // Función para buscar productos por categoría
    function buscarPorCategoria(categoria) {
        const resultados = productosChatbot.filter(p => 
            p.categoria.toLowerCase() === categoria.toLowerCase()
        );
        if (resultados.length > 0) {
            let html = `<b>Productos en ${categoria}:</b><br>`;
            resultados.forEach(p => {
                html += `
                    <div class="product-card">
                        <div class="product-name">${p.nombre}</div>
                        <div class="product-desc">${p.descripcion}</div>
                        <div class="product-price">💲 $${p.precio.toLocaleString()}</div>
                    </div>
                `;
            });
            return html;
        }
        return null;
    }

    // Función para mostrar sugerencias rápidas
// Función para mostrar sugerencias rápidas
function showSuggestions() {
    // Limpiar sugerencias anteriores
    const existingSuggestions = messages.querySelector('.suggestions');
    if (existingSuggestions) {
        existingSuggestions.remove();
    }

    const suggestions = document.createElement("div");
    suggestions.className = "suggestions";
    suggestions.innerHTML = `
        <div class="suggestion" data-msg="defensas">🛡️ Defensas</div>
        <div class="suggestion" data-msg="musculatura">💪 Músculos</div>
        <div class="suggestion" data-msg="articulaciones">🦵 Articulaciones</div>
        <div class="suggestion" data-msg="piel">💆‍♀️ Piel</div>
        <div class="suggestion" data-msg="energía">⚡ Energía</div>
        <div class="suggestion" data-msg="productos">🛍️ Ver todos</div>
    `;
    messages.appendChild(suggestions);

    // Agregar event listeners a las sugerencias
    suggestions.querySelectorAll('.suggestion').forEach(suggestion => {
        suggestion.addEventListener('click', () => {
            const message = suggestion.getAttribute('data-msg');
            input.value = message;
            // Simular click en enviar después de un breve delay
            setTimeout(() => {
                sendBtn.click();
            }, 100);
        });
    });

    messages.scrollTop = messages.scrollHeight;
}

    // Función principal para procesar mensajes y generar respuestas
// Función principal para procesar mensajes y generar respuestas
function responder(mensaje) {
    const mensajeLower = mensaje.toLowerCase();
    
    console.log('Mensaje recibido:', mensaje);
    console.log('Mensaje en minúsculas:', mensajeLower);

    // Saludos
    if (mensajeLower.includes("hola") || mensajeLower.includes("buenos") || mensajeLower.includes("buenas") || mensajeLower.includes("ola")) {
        return "👋 ¡Hola! Soy tu asistente de NaturSuplementos. ¿Buscas algo en especial?";
    }

    // Búsqueda directa de productos por nombre
    const productoEncontrado = buscarProducto(mensaje);
    if (productoEncontrado) {
        return productoEncontrado;
    }

    // Consultas específicas por palabra clave
    if (mensajeLower.includes("defensa") || mensajeLower.includes("defensas") || mensajeLower.includes("inmunidad") || mensajeLower.includes("inmune")) {
        return "🛡️ Para reforzar tus defensas te recomiendo:<br>" + 
               buscarProducto("DLR30") + 
               "<br><b>DLR30</b> es ideal para reforzar el sistema inmunológico y aumentar la vitalidad.";
    }

    if (mensajeLower.includes("musculatura") || mensajeLower.includes("músculo") || mensajeLower.includes("musculos") || mensajeLower.includes("fuerza") || mensajeLower.includes("proteína") || mensajeLower.includes("proteina")) {
        return "💪 Para musculatura y fuerza te recomiendo:<br>" + 
               buscarProducto("NutriPro") + 
               "<br><b>NutriPro</b> proporciona energía y ayuda en la recuperación muscular después del ejercicio.";
    }

    if (mensajeLower.includes("articulación") || mensajeLower.includes("articulaciones") || mensajeLower.includes("rodilla") || mensajeLower.includes("huesos") || mensajeLower.includes("hueso") || mensajeLower.includes("articulacion")) {
        return "🦵 Para articulaciones y huesos te recomiendo:<br>" + 
               buscarProducto("BIOARTHRY") + 
               buscarProducto("Colágeno Flex") +
               "<br>Ambos productos ayudan a mantener la salud articular y ósea.";
    }

    if (mensajeLower.includes("piel") || mensajeLower.includes("cutis") || mensajeLower.includes("derma") || mensajeLower.includes("belleza")) {
        return "💆‍♀️ Para el cuidado de la piel te recomiendo:<br>" + 
               buscarProducto("GLOWMELT") + 
               buscarProducto("MAKEUP COLLAGEN") +
               buscarProducto("AQUAGLOW") +
               "<br>Estos productos mejoran la hidratación, firmeza y luminosidad de la piel.";
    }

    if (mensajeLower.includes("energía") || mensajeLower.includes("energia") || mensajeLower.includes("cansancio") || mensajeLower.includes("fatiga") || mensajeLower.includes("vitalidad")) {
        return "⚡ Para más energía y vitalidad te recomiendo:<br>" + 
               buscarProducto("DLR30") + 
               buscarProducto("VitaSport") +
               buscarProducto("NutriPro") +
               "<br>Estos productos te ayudan a combatir el cansancio y aumentar tu energía.";
    }

    if (mensajeLower.includes("hígado") || mensajeLower.includes("higado") || mensajeLower.includes("hepática") || mensajeLower.includes("hepatica") || mensajeLower.includes("detox")) {
        return "🍃 Para salud hepática te recomiendo:<br>" + 
               buscarProducto("SINALDOX") +
               "<br><b>SINALDOX</b> ayuda en los procesos de detoxificación y salud hepática.";
    }

    if (mensajeLower.includes("próstata") || mensajeLower.includes("prostata") || mensajeLower.includes("prostática") || mensajeLower.includes("prostatica")) {
        return "👨 Para salud prostática te recomiendo:<br>" + 
               buscarProducto("PROSAN") +
               "<br><b>PROSAN</b> está especialmente formulado para apoyar la salud prostática.";
    }

    if (mensajeLower.includes("cabello") || mensajeLower.includes("pelo") || mensajeLower.includes("caída") || mensajeLower.includes("calvicie") || mensajeLower.includes("crecimiento")) {
        return "💇 Para fortalecer el cabello te recomiendo:<br>" + 
               buscarProducto("GLOWGLOWTH") +
               "<br><b>GLOWGLOWTH</b> fortalece el cabello y promueve su crecimiento.";
    }

    if (mensajeLower.includes("cerebro") || mensajeLower.includes("memoria") || mensajeLower.includes("concentración") || mensajeLower.includes("concentracion") || mensajeLower.includes("mente")) {
        return "🧠 Para mejorar la función cerebral te recomiendo:<br>" + 
               buscarProducto("Braxim") +
               "<br><b>Braxim</b> mejora la circulación cerebral y favorece la memoria y concentración.";
    }

    if (mensajeLower.includes("digestión") || mensajeLower.includes("digestion") || mensajeLower.includes("digestivo") || mensajeLower.includes("fibra") || mensajeLower.includes("estómago") || mensajeLower.includes("estomago")) {
        return "🍽️ Para mejorar la digestión te recomiendo:<br>" + 
               buscarProducto("FibraPlus") +
               "<br><b>FibraPlus</b> ayuda a mejorar la digestión y regular el tránsito intestinal.";
    }

    if (mensajeLower.includes("antioxidante") || mensajeLower.includes("oxidación") || mensajeLower.includes("celular")) {
        return "🛡️ Para protección celular te recomiendo:<br>" + 
               buscarProducto("X3") +
               "<br><b>X3</b> es un potente antioxidante y protector celular.";
    }

    // Precios
    if (mensajeLower.includes("precio") || mensajeLower.includes("vale") || mensajeLower.includes("cuesta") || mensajeLower.includes("cuánto") || mensajeLower.includes("cuanto") || mensajeLower.includes("valor")) {
        // Buscar si menciona algún producto específico
        for (let p of productosChatbot) {
            if (mensajeLower.includes(p.nombre.toLowerCase())) {
                return buscarProducto(p.nombre);
            }
        }
        return "💬 Dime el nombre del producto específico para darte su precio. Por ejemplo: 'precio de X3'";
    }

    // Categorías
    if (mensajeLower.includes("líquidos") || mensajeLower.includes("liquidos")) {
        return buscarPorCategoria("Líquidos") || "No encontré productos en la categoría Líquidos.";
    }

    if (mensajeLower.includes("polvos") || mensajeLower.includes("polvo")) {
        return buscarPorCategoria("Polvos") || "No encontré productos en la categoría Polvos.";
    }

    if (mensajeLower.includes("cosméticos") || mensajeLower.includes("cosmeticos") || mensajeLower.includes("belleza")) {
        return buscarPorCategoria("Cosméticos") || "No encontré productos en la categoría Cosméticos.";
    }

    // Todos los productos
    if (mensajeLower.includes("productos") || mensajeLower.includes("catálogo") || mensajeLower.includes("catalogo") || mensajeLower.includes("todos")) {
        return "🛍️ <b>Nuestro catálogo completo:</b><br>" +
               "<b>LÍQUIDOS:</b><br>" +
               "- X3: Antioxidante y protector celular<br>" +
               "- BIOARTHRY: Salud articular y ósea<br>" +
               "- DLR30: Refuerza defensas y vitalidad<br>" +
               "- SINALDOX: Salud hepática<br>" +
               "- PROSAN: Salud prostática<br>" +
               "- Braxim: Mejora circulación cerebral<br><br>" +
               "<b>POLVOS:</b><br>" +
               "- Colágeno Flex: Elasticidad piel y articulaciones<br>" +
               "- NutriPro: Energía y recuperación muscular<br>" +
               "- FibraPlus: Mejora digestión<br>" +
               "- VitaSport: Hidratación y rendimiento<br><br>" +
               "<b>COSMÉTICOS:</b><br>" +
               "- GLOWMELT: Hidratación y luminosidad piel<br>" +
               "- MAKEUP COLLAGEN: Regeneración y firmeza piel<br>" +
               "- AQUAGLOW: Limpieza profunda<br>" +
               "- VELVETFLOW: Cuidado avanzado piel<br>" +
               "- GLOWGLOWTH: Fortalece cabello<br><br>" +
               "💬 Pregunta por cualquier producto específico para más detalles.";
    }

    // Despedidas
    if (mensajeLower.includes("gracias") || mensajeLower.includes("thank") || mensajeLower.includes("bye") || mensajeLower.includes("adiós") || mensajeLower.includes("adios") || mensajeLower.includes("chao")) {
        return "💚 ¡De nada! Espero haberte ayudado. ¡Vuelve pronto a NaturSuplementos!";
    }

    // Si no entiende, dar opciones más específicas
    return "❓ No encontré información específica para '<b>" + mensaje + "</b>'.<br><br>" +
           "Puedes preguntarme por:<br>" +
           "• <b>Productos específicos</b>: 'X3', 'BIOARTHRY', 'DLR30', etc.<br>" +
           "• <b>Necesidades</b>: 'defensas', 'musculatura', 'articulaciones', 'piel', 'energía'<br>" +
           "• <b>Categorías</b>: 'líquidos', 'polvos', 'cosméticos'<br>" +
           "• <b>Precios</b>: 'precio de X3', 'cuánto vale DLR30'<br>" +
           "• <b>Ver todo</b>: 'productos', 'catálogo'";
}

    // Event Listeners

    // Botón enviar mensaje
    sendBtn.addEventListener("click", function() {
        console.log('Botón enviar clickeado');
        const msg = input.value.trim();
        if (!msg) return;

        appendMessage(`<b>Tú:</b> ${msg}`, "user");
        input.value = "";

        const typingIndicator = showTypingIndicator();

        setTimeout(() => {
            hideTypingIndicator(typingIndicator);
            const respuesta = responder(msg);
            appendMessage(`<b>Bot:</b> ${respuesta}`, "bot");
            showSuggestions();
        }, 1500);
    });

    // Enviar mensaje con Enter
    input.addEventListener("keypress", function(e) {
        if (e.key === "Enter") {
            sendBtn.click();
        }
    });

    // Abrir chatbot
    chatbotToggle.addEventListener("click", function() {
        console.log('Abrir chatbot');
        chatbotContainer.classList.add("open");
        chatbotToggle.style.display = "none";
        input.focus();
    });

    // Cerrar chatbot
    closeChat.addEventListener("click", function() {
        console.log('Cerrar chatbot');
        chatbotContainer.classList.remove("open");
        setTimeout(() => {
            chatbotToggle.style.display = "flex";
        }, 300);
    });

    // Mostrar mensaje de bienvenida después de un breve delay
    setTimeout(() => {
        appendMessage("<b>Bot:</b> 👋 ¡Hola! Soy tu asistente de NaturSuplementos. ¿En qué puedo ayudarte hoy?", "bot");
        showSuggestions();
    }, 1000);

    console.log('✅ Chatbot inicializado correctamente');
});