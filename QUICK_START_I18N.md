# Inicio Rápido - Añadir Traducciones

## ✅ Ya configurado

1. **Configuración de i18n en `astro.config.mjs`**
2. **Archivos de traducciones** (`src/i18n/es.json` y `src/i18n/en.json`)
3. **Utilidades i18n** (`src/i18n/index.ts`)
4. **Selector de idioma** (`src/components/LanguageSelector.astro`)
5. **Página de ejemplo en inglés** (`src/pages/en/index.astro`)

## 🚀 Primeros pasos

### 1. Prueba el selector de idioma

Añade el selector de idioma a tu Header actual:

```astro
---
// En src/components/Header.astro
import LanguageSelector from './LanguageSelector.astro';
import { getLangFromUrl } from ''@i18n';

const lang = getLangFromUrl(Astro.url);
---

<header>
  <!-- Tu contenido existente del header -->
  
  <div class="flex items-center space-x-4">
    <!-- Añade esto antes o después del botón de dark mode -->
    <LanguageSelector currentLang={lang} />
    
    <!-- Tus botones existentes -->
  </div>
</header>
```

### 2. Actualiza tu página principal para usar traducciones

Reemplaza el contenido de `src/pages/index.astro` con:

```astro
---
import Features from '@components/Features.astro';
import Footer from '@components/Footer.astro';
import Header from '@components/Header.astro';
import Hero from '@components/Hero.astro';
import Newsletter from '@components/Newsletter.astro';
import Testimonials from '@components/Testimonials.astro';
import Layout from '@layouts/Layout.astro';
import { getLangFromUrl } from ''@i18n';

const lang = getLangFromUrl(Astro.url);
---

<Layout title="Sassify">
  <Header />
  <main>
    <Hero lang={lang} />
    <Features lang={lang} />
    <Testimonials lang={lang} />
    <Newsletter lang={lang} />
  </main>
  <Footer lang={lang} />
</Layout>
```

### 3. Actualiza un componente para usar traducciones

Ejemplo con cualquier componente (ej: Newsletter):

```astro
---
// src/components/Newsletter.astro
import { useTranslations } from ''@i18n';

const { lang = 'es' } = Astro.props;
const t = useTranslations(lang);
---

<section>
  <h2>{t('newsletter.title')}</h2>
  <p>{t('newsletter.subtitle')}</p>
  <form>
    <input type="email" placeholder={t('newsletter.placeholder')} />
    <button>{t('newsletter.button')}</button>
  </form>
</section>
```

## 📝 Añadir nuevas traducciones

### Opción 1: Edita directamente los JSON

Abre `src/i18n/es.json` o `src/i18n/en.json` y añade tus textos:

```json
{
  "pricing": {
    "title": "Precios",
    "monthly": "Mensual",
    "yearly": "Anual",
    "free": "Gratis",
    "pro": "Pro",
    "enterprise": "Empresa"
  }
}
```

### Opción 2: Usa el código

Una vez añadidas las traducciones, úsalas en tus componentes:

```astro
---
const t = useTranslations(lang);
---

<h2>{t('pricing.title')}</h2>
<button>{t('pricing.monthly')}</button>
```

## 🌐 Crear página traducida

Para crear una nueva página en inglés:

1. Crea la carpeta si no existe: `src/pages/en/`
2. Crea tu página: `src/pages/en/pricing.astro`
3. Copia la estructura de la versión en español
4. Usa las mismas funciones de traducción

```astro
---
// src/pages/en/pricing.astro
import Layout from '@layouts/Layout.astro';
import { getLangFromUrl, useTranslations } from '@i18n';

const lang = getLangFromUrl(Astro.url);
const t = useTranslations(lang);
---

<Layout title={t('pricing.title')}>
  <h1>{t('pricing.title')}</h1>
  <!-- Tu contenido -->
</Layout>
```

## 🧪 Probar

1. Inicia el servidor:
   ```bash
   npm run dev
   ```

2. Visita:
   - `http://localhost:4321/` (Español)
   - `http://localhost:4321/en/` (Inglés)

3. Haz clic en el selector de idioma para cambiar

## 📚 Documentación completa

Lee `I18N_GUIDE.md` para más detalles sobre:
- Estructura de archivos
- Mejores prácticas
- Añadir nuevos idiomas
- Solución de problemas

## ⚡ Próximos pasos

1. **Actualiza el Header** para incluir el selector de idioma
2. **Añade traducciones** a los componentes uno por uno
3. **Crea páginas en inglés** duplicando las existentes en `src/pages/en/`
4. **Personaliza las traducciones** en los archivos JSON según tu contenido

## 💡 Consejo

No necesitas traducir todo de una vez. Puedes ir componente por componente:

1. Primero traduce el Header y Hero
2. Luego Features
3. Después los demás componentes
4. Finalmente las páginas individuales

¡Buena suerte! 🚀
