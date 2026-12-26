# vue-drag-and-drop

Listas de elementos entre las que se puede arrastrar y soltar, hechas con Vue 3,
TypeScript y Vite. No usa ninguna librería de arrastre: se apoya en los eventos
nativos de HTML5.

- Añade un elemento escribiendo en el campo de su lista y pulsando Enter.
- Muévelo arrastrándolo a otra lista o con los botones ← y →, que también sirven
  con teclado y en pantallas táctiles.
- Crea listas nuevas con «Create list».

Los datos solo viven en memoria: al recargar la página se vuelve al estado
inicial.

## Puesta en marcha

Requiere Node 24 (ver `.nvmrc`).

```sh
npm install
npm run dev
```

| Comando | Qué hace |
| --- | --- |
| `npm run dev` | Servidor de desarrollo |
| `npm run type-check` | Comprueba los tipos con `vue-tsc` |
| `npm test` | Tests con Vitest |
| `npm run build` | Comprueba tipos y compila en `dist/`, la carpeta que publica Netlify |
| `npm run preview` | Sirve la compilación en local |

## Versión de TypeScript

TypeScript está fijado a `~6.0.3`. `vue-tsc` 3.4.4 no funciona con la 7: carga
`typescript/lib/tsc`, que ese paquete ya no expone, y falla con
`ERR_PACKAGE_PATH_NOT_EXPORTED`. Se podrá subir cuando `vue-tsc` la admita.
