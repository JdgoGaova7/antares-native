# Antares Native 🌿

Sitio web de **Antares Native** — cosmética natural artesanal (Roldanillo, Valle del Cauca, Colombia).

Landing de marca + tienda tipo e-commerce con carrito que finaliza el pedido por **WhatsApp**.

🔗 **En vivo:** https://antares-native.vercel.app

## Tecnología
Sitio **estático** (HTML + CSS + JavaScript, sin build). Rápido, ligero y fácil de mantener.

```
index.html        Landing (marca, filosofía, impacto, categorías)
productos.html    Tienda (catálogo por categorías + carrito → WhatsApp)
css/styles.css    Estilos y paleta (verde + dorado)
js/data.js        Datos: marca, categorías y productos (editar precios aquí)
js/app.js         UI compartida (nav, animaciones, landing)
js/shop.js        Catálogo, carrito (localStorage) y pedido por WhatsApp
assets/img/       Fotos de productos
```

## Cómo editar
- **Precios / productos:** edita `js/data.js`.
- **Colores / tipografía:** variables al inicio de `css/styles.css`.
- **WhatsApp:** número en `BRAND.phone` dentro de `js/data.js`.

## Desarrollo local
Cualquier servidor estático sirve. Por ejemplo:
```bash
npx serve .
```

## Despliegue
Conectado a **Vercel**: cada `git push` a la rama principal publica automáticamente.
