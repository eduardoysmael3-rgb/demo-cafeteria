# Bruma Café — Café de Especialidad

Landing page moderna, cálida y responsiva para una cafetería de especialidad, desarrollada con HTML, CSS y JavaScript sin dependencias de compilación.

## Características

- **Paleta y tipografía:** crema (`#F8F5F0`), café oscuro (`#2C1E16`) y acento caramelo (`#C87D55`), combinando **Playfair Display** e **Inter**.
- **Navegación fija** con cambio de estilo al desplazarse, scrollspy por sección y menú móvil deslizable.
- **Hero** a pantalla completa con fotografía editorial, estado de apertura en vivo y llamadas a la acción.
- **Favoritos de la casa** en tarjetas con fotografía, etiquetas dietéticas y acción rápida para sumar al pedido.
- **Menú interactivo** (18 productos) con filtros combinables por categoría (*Café*, *Fríos*, *Pastelería*, *Salados*) y etiquetas dietéticas (*Vegano*, *Sin Gluten*).
- **Sobre nosotros** y franja de orígenes de temporada.
- **Horarios y ubicación** con indicador en vivo (*Abierto ahora* / *Cerrado*), copia rápida de dirección y mapa interactivo con **Leaflet + OpenStreetMap** (con respaldo SVG para uso sin conexión).
- **Pedidos por WhatsApp** mediante botón flotante y panel lateral (*drawer*) con cantidades, modalidad de entrega, notas y mensaje prearmado.

## Personalización rápida

Editá el objeto `CAFE_CONFIG` y el arreglo `MENU_ITEMS` en [`script.js`](script.js) para actualizar:

- Nombre comercial y tagline
- Número de WhatsApp y datos de contacto
- Dirección y coordenadas del mapa
- Horarios de atención
- Productos, precios y etiquetas dietéticas

## Uso local

Abrí `index.html` directamente en cualquier navegador moderno o serví la carpeta con un servidor estático local.
