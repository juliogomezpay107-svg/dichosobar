# Dichoso — Restaurante

Página web premium para **Dichoso**, restaurante gastronómico en Mairena del Aljarafe (Sevilla).

## Stack

- React 19 + TypeScript
- Vite
- TailwindCSS v4
- Framer Motion
- Lucide React
- Wouter (routing)
- shadcn/ui components

## Instalación

```bash
npm install
npm run dev
```

La app arranca en `http://localhost:5173`.

## Build para producción

```bash
npm run build
```

El resultado se genera en la carpeta `dist/`. Sirve esa carpeta con cualquier servidor estático.

## Despliegue

### Vercel

Importa el repositorio en [vercel.com](https://vercel.com) y despliega. La configuración `vercel.json` ya está incluida.

### Netlify

Arrastra la carpeta `dist/` a [netlify.com/drop](https://app.netlify.com/drop) o conecta el repositorio. El archivo `netlify.toml` ya está incluido.

### GitHub Pages

```bash
npm run build
# sube el contenido de dist/ a la rama gh-pages
```

## Personalizar el contenido

| Archivo | Qué editar |
|---|---|
| `src/data/menu.ts` | Platos, precios, categorías, etiquetas |
| `src/data/reviews.ts` | Reseñas de clientes |
| `src/lib/constants.ts` | Teléfono, dirección, URLs |
| `src/components/Gallery.tsx` | Fotos de la galería |
| `src/components/Hero.tsx` | Foto de fondo del hero |

## Contacto real

- Teléfono: 664 24 32 80  
- Dirección: Av. de los Descubrimientos, 11, 41927 Mairena del Aljarafe, Sevilla
