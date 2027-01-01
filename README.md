# Bruma Café — Café de Especialidad

Landing page moderna, cálida, compacta y responsiva para una cafetería de especialidad, desarrollada con HTML, CSS y JavaScript sin dependencias de compilación.

## Características

- **Paleta y tipografía:** crema (`#F8F5F0`), café oscuro (`#2C1E16`) y acento caramelo (`#C87D55`), combinando **Playfair Display** e **Inter**.
- **Navegación compacta en 4 pestañas** con transición suave (*fade-in*) y desplazamiento horizontal en móvil:
  1. **Café** (activa por defecto): cafés calientes, filtrados manuales y cafés fríos.
  2. **Otras Bebidas:** matcha, chai, limonada botánica y jugo prensado (sin café).
  3. **Postres:** pastelería, cookies, budines y tartas (más un desplegable opcional para los salados).
  4. **Reservar Mesa:** formulario limpio con nombre, cantidad de personas, fecha, hora y confirmación lista para enviar por WhatsApp.
- **Filtros dietéticos** combinables (*Vegano*, *Sin Gluten*) en las pestañas de carta.
- **Pedidos por WhatsApp** mediante botón flotante y panel lateral (*drawer*) con cantidades, modalidad de entrega, notas y mensaje prearmado.
- **Horarios y enlace directo a Google Maps** en el pie de página compacto.

## Personalización rápida

Editá el objeto `CAFE_CONFIG` y el arreglo `MENU_ITEMS` en [`script.js`](script.js) para actualizar nombre, WhatsApp, dirección, horarios, productos, precios y etiquetas.
