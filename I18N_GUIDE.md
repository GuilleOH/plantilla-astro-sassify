# Guía de Internacionalización (i18n)

## Estructura de archivos

```
src/
├── i18n/
│   ├── index.ts       # Utilidades y configuración
│   ├── es.json        # Traducciones en español
│   └── en.json        # Traducciones en inglés
├── pages/
│   ├── index.astro    # Página principal (español por defecto)
│   └── en/
│       └── index.astro # Página principal en inglés
└── components/
    └── LanguageSelector.astro  # Selector de idioma
```

## Configuración

El idioma por defecto es **español (es)** y las URLs no tienen prefijo.
El idioma **inglés (en)** se accede mediante el prefijo `/en/`.

Ejemplos:
- `https://tudominio.com/` → Español
- `https://tudominio.com/en/` → Inglés

## Cómo usar traducciones

### 1. En una página Astro

```astro
---
import { getLangFromUrl, useTranslations } from '@i18n';

const lang = getLangFromUrl(Astro.url);
const t = useTranslations(lang);
---

<h1>{t('hero.title')}</h1>
<p>{t('hero.subtitle')}</p>
```

### 2. En un componente Astro

```astro
---
import { useTranslations } from '@i18n';

const { lang = 'es' } = Astro.props;
const t = useTranslations(lang);
---

<section>
  <h2>{t('features.title')}</h2>
  <p>{t('features.subtitle')}</p>
</section>
```

### 3. Añadir el selector de idioma

Añade el componente `LanguageSelector` a tu Header:

```astro
---
import LanguageSelector from './LanguageSelector.astro';
import { getLangFromUrl } from '@i18n';

const lang = getLangFromUrl(Astro.url);
---

<header>
  <!-- Tu contenido del header -->
  <LanguageSelector currentLang={lang} />
</header>
```

## Añadir nuevas traducciones

### Opción 1: Editar archivos JSON directamente

1. Abre `src/i18n/es.json` o `src/i18n/en.json`
2. Añade tus traducciones siguiendo la estructura:

```json
{
  "seccion": {
    "clave": "texto traducido"
  }
}
```

Ejemplo:
```json
{
  "pricing": {
    "title": "Nuestros Precios",
    "monthly": "Mensual",
    "yearly": "Anual"
  }
}
```

### Opción 2: Estructura recomendada

Organiza tus traducciones por secciones lógicas:

```json
{
  "nav": { ... },        // Navegación
  "hero": { ... },       // Sección hero
  "features": { ... },   // Características
  "pricing": { ... },    // Precios
  "testimonials": { ... }, // Testimonios
  "footer": { ... },     // Pie de página
  "common": { ... }      // Textos comunes
}
```

## Crear una nueva página traducida

### Paso 1: Crea la página en español (por defecto)
```
src/pages/pricing.astro
```

### Paso 2: Crea la versión en inglés
```
src/pages/en/pricing.astro
```

### Paso 3: Usa las traducciones en ambas páginas

```astro
---
// pricing.astro (versión en español)
import { getLangFromUrl, useTranslations } from '@i18n';

const lang = getLangFromUrl(Astro.url);
const t = useTranslations(lang);
---

<Layout title={t('pricing.title')}>
  <h1>{t('pricing.title')}</h1>
  <!-- ... -->
</Layout>
```

```astro
---
// en/pricing.astro (versión en inglés)
import { getLangFromUrl, useTranslations } from '@i18n';

const lang = getLangFromUrl(Astro.url);
const t = useTranslations(lang);
---

<Layout title={t('pricing.title')}>
  <h1>{t('pricing.title')}</h1>
  <!-- ... -->
</Layout>
```

## Añadir un nuevo idioma

### Paso 1: Actualiza `astro.config.mjs`

```javascript
i18n: {
  defaultLocale: 'es',
  locales: ['es', 'en', 'fr'], // Añade el nuevo idioma
  routing: {
    prefixDefaultLocale: false
  }
}
```

### Paso 2: Crea el archivo de traducciones

Crea `src/i18n/fr.json` con todas las traducciones:

```json
{
  "nav": {
    "home": "Accueil",
    "features": "Fonctionnalités",
    ...
  },
  ...
}
```

### Paso 3: Actualiza `src/i18n/index.ts`

```typescript
import es from './es.json';
import en from './en.json';
import fr from './fr.json'; // Importa el nuevo idioma

export const languages = {
  es: 'Español',
  en: 'English',
  fr: 'Français', // Añade el nuevo idioma
};

export const ui = {
  es,
  en,
  fr, // Añade el nuevo idioma
} as const;
```

### Paso 4: Crea las páginas

```
src/pages/fr/index.astro
src/pages/fr/pricing.astro
...
```

## Mejores prácticas

1. **Mantén las claves en inglés**: Usa claves descriptivas en inglés para facilitar la comprensión
   ```json
   { "hero.cta": "..." }  ✅
   { "hero.boton": "..." } ❌
   ```

2. **Organiza por contexto**: Agrupa traducciones relacionadas
   ```json
   {
     "contact": {
       "title": "...",
       "form": {
         "name": "...",
         "email": "..."
       }
     }
   }
   ```

3. **Usa valores por defecto**: Si una traducción no existe, la función `t()` devuelve la clave
   ```astro
   {t('nueva.clave')} <!-- Si no existe, muestra "nueva.clave" -->
   ```

4. **Consistencia**: Mantén la misma estructura en todos los archivos de idioma

## Comandos útiles

```bash
# Iniciar servidor de desarrollo
npm run dev

# Construir para producción
npm run build

# Vista previa de producción
npm run preview
```

## Solución de problemas

### Las traducciones no se cargan
- Verifica que `resolveJsonModule: true` esté en `tsconfig.json`
- Asegúrate de que los archivos JSON tengan la estructura correcta

### El selector de idioma no funciona
- Verifica que Alpine.js esté correctamente configurado
- Revisa que las rutas en `LanguageSelector.astro` sean correctas

### Página 404 en rutas traducidas
- Asegúrate de que la página exista en la carpeta del idioma correspondiente
- Verifica la configuración de `astro.config.mjs`

## Recursos adicionales

- [Documentación oficial de Astro i18n](https://docs.astro.build/en/guides/internationalization/)
- [Ejemplo completo en GitHub](https://github.com/withastro/astro/tree/main/examples/with-i18n)
