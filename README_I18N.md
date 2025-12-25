# ✅ Sistema de Traducciones Configurado

## 📦 Archivos creados

### Configuración principal
- ✅ `astro.config.mjs` - Configuración i18n (idiomas: es, en)
- ✅ `tsconfig.json` - Actualizado para soportar JSON modules

### Sistema i18n
- ✅ `src/i18n/index.ts` - Utilidades de traducción
- ✅ `src/i18n/es.json` - Traducciones en español
- ✅ `src/i18n/en.json` - Traducciones en inglés

### Componentes
- ✅ `src/components/LanguageSelector.astro` - Selector de idioma
- ✅ `src/components/Hero_i18n_example.astro` - Ejemplo de componente traducido

### Páginas
- ✅ `src/pages/en/index.astro` - Página principal en inglés (ejemplo)

### Documentación
- ✅ `I18N_GUIDE.md` - Guía completa de i18n
- ✅ `QUICK_START_I18N.md` - Inicio rápido

## 🎯 Cómo empezar AHORA

### Paso 1: Añade el selector de idioma al Header

Abre `src/components/Header.astro` y añade estas líneas:

```astro
---
import LanguageSelector from './LanguageSelector.astro';
import { getLangFromUrl } from '@i18n';

const lang = getLangFromUrl(Astro.url);
---

<!-- En la sección de botones, añade: -->
<LanguageSelector currentLang={lang} />
```

### Paso 2: Prueba en el navegador

```bash
npm run dev
```

Visita:
- `http://localhost:4321/` → Español
- `http://localhost:4321/en/` → Inglés

### Paso 3: Actualiza un componente

Ejemplo rápido para cualquier componente:

```astro
---
import { useTranslations } from '@i18n';
const { lang = 'es' } = Astro.props;
const t = useTranslations(lang);
---

<h2>{t('clave.texto')}</h2>
```

## 📝 Añadir traducciones

Edita `src/i18n/es.json` o `src/i18n/en.json`:

```json
{
  "seccion": {
    "texto": "Tu traducción aquí"
  }
}
```

## 🌐 Estructura de URLs

- **Español (defecto)**: `/`, `/pricing`, `/contact`
- **Inglés**: `/en/`, `/en/pricing`, `/en/contact`

## 📚 Documentación

- **Inicio rápido**: Lee `QUICK_START_I18N.md`
- **Guía completa**: Lee `I18N_GUIDE.md`

## 🎨 Ejemplo visual

El componente `LanguageSelector.astro` se ve así:

```
┌─────────────────────┐
│ Español  │  English │  ← Selector de idioma
└─────────────────────┘
```

## ⚡ Tips

1. **No traduzcas todo de una vez**: Ve componente por componente
2. **Usa claves descriptivas**: `hero.title` es mejor que `h1`
3. **Mantén la misma estructura**: Los JSON deben ser consistentes
4. **Prueba frecuentemente**: Usa `npm run dev` para ver cambios

## 🐛 Solución de problemas

### No veo el selector de idioma
→ Verifica que añadiste `<LanguageSelector>` al Header

### Las traducciones no funcionan
→ Asegúrate de pasar `lang={lang}` a los componentes

### Página 404 en `/en/`
→ La página de ejemplo está en `src/pages/en/index.astro`

## 📧 Próximos pasos

1. Añade el selector de idioma al Header ✨
2. Personaliza las traducciones en los JSON
3. Crea más páginas en inglés duplicando las de español
4. Añade más idiomas si lo necesitas (francés, portugués, etc.)

---

**¡Todo listo para empezar! 🚀**

Lee `QUICK_START_I18N.md` para instrucciones paso a paso.
