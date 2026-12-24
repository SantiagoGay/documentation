# Plataforma de Gestión Empresarial - Documentation

Sitio web de documentación oficial de nuestra solución integral de gestión, construido con SvelteKit y Tailwind CSS.

## Descripción

Este proyecto contiene la documentación completa del sistema de gestión, incluyendo:

- **API Reference**: Documentación de todas las APIs y endpoints
- **Manual de Usuario**: Guías paso a paso para usuarios finales
- **Guía de Administrador**: Configuración y administración del sistema
- **Guías de Integración**: Conexiones con servicios externos
- **SDKs**: Librerías y herramientas para desarrolladores
- **Troubleshooting**: Solución de problemas comunes

## Características

- ✅ Navegación responsive con menú móvil
- ✅ Búsqueda en tiempo real
- ✅ Diseño moderno con Tailwind CSS
- ✅ Estructura modular y escalable
- ✅ Optimizado para SEO

## Desarrollo

Para ejecutar el servidor de desarrollo:

```bash
# Instalar dependencias (requiere Node.js 20+)
pnpm install

# Ejecutar servidor de desarrollo
pnpm dev

# Con host expuesto para acceso desde red
pnpm dev --host
```

El servidor estará disponible en `http://localhost:5173` (o el puerto disponible).

## Estructura del Proyecto

```txt
src/
├── routes/
│   ├── +page.svelte                    # Índice del manual (igual que /user-guide)
│   ├── search-index.json/+server.ts    # Índice de búsqueda, una entrada por sección
│   └── user-guide/
│       ├── [slug]/                     # Página del manual, armada al compilar
│       └── Manual-Usuario/             # Los textos: un .md por página
├── lib/
│   ├── server/                         # Markdown → HTML, menú, alias y buscador
│   ├── components/                     # Navegación, barra lateral, índice
│   └── data/alias.json                 # Direcciones viejas → página actual
└── app.css
scripts/                                # Archivos para IA y SEO (corren antes del build)
```

## Funcionalidades

### Búsqueda

- Búsqueda en tiempo real mientras escribes
- Filtrado por tipo de contenido (API, Usuario, Admin, etc.)
- Navegación directa a secciones específicas

### Navegación

- Menú principal responsive
- Navegación lateral en páginas de documentación
- Breadcrumbs en páginas secundarias
- Enlaces de ancla para secciones

### Responsive Design

- Optimizado para móviles, tablets y escritorio
- Menú hamburguesa en dispositivos móviles
- Búsqueda adaptativa

## Compilación

Para crear una versión de producción:

```bash
pnpm build
```

Esto generará los archivos estáticos en el directorio `build/`.

Para previsualizar la compilación de producción:

```bash
pnpm preview
```

## Tasks de VS Code

Se incluyen las siguientes tasks configuradas:

- **DEV Documentation Site**: Ejecuta el servidor de desarrollo
- Usa `Ctrl+Shift+P` → `Tasks: Run Task` para ejecutarlas

## Escribir una página del manual

Cada archivo `.md` de `src/routes/user-guide/Manual-Usuario/` es una página. La carpeta es la sección
del menú del sistema, el número ordena y el nombre arma la dirección: `71-Arqueos-de-Caja.md` se
publica en `/user-guide/arqueos-de-caja`. No hay que tocar código.

```md
# Arqueos de Caja

Una frase: para qué sirve. Sale en el índice y en el buscador.

> [!DONDE] Finanzas › Caja › **Arqueos de Caja**

## Abrir la caja

1. Tocá **Iniciar nuevo arqueo**.
2. Escribí el **Importe Inicial**.
3. Tocá **Abrir Arqueo**.

> [!LISTO] la caja aparece como abierta, con tu nombre.

> [!OJO] Un error caro o que no se puede deshacer.

## Si algo no da

| Qué ves | Por qué pasa | Qué hacer |
|---|---|---|
```

- El título es el nombre exacto de la entrada del menú. Cada `##` es una tarea: arma el índice de la
  página y es un resultado del buscador.
- Una acción por paso, con la etiqueta del botón en negrita y copiada tal cual de la app.
- Solo lo que está comprobado en el sistema. Lo dudoso no se escribe.
- 150 a 300 palabras. Sin emojis. La marca y la dirección van como `{{BRAND_NAME}}` y `{{SYSTEM_URL}}`.
- Si renombrás o borrás una página, agregá la dirección vieja en `src/lib/data/alias.json`.

El build se corta si hay un enlace, un ancla o una imagen que no existe. Antes de subir:

```bash
pnpm test && pnpm check && pnpm build
```

## Tecnologías

- **SvelteKit**: Framework principal
- **Tailwind CSS**: Estilos y diseño
- **TypeScript**: Tipado estático
- **Vite**: Build tool y dev server
- **pnpm**: Package manager

## Despliegue

El sitio puede desplegarse en cualquier plataforma que soporte sitios estáticos:

- Vercel
- Netlify
- GitHub Pages
- Cloudflare Pages

Simplemente ejecuta `pnpm build` y despliega el contenido del directorio `build/`.
