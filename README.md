# Portafolio de Edison Flores

Portafolio profesional desarrollado con Next.js, React, TypeScript, Tailwind CSS y Motion.

## Requisitos

- Node.js 22 o superior
- pnpm

## Ejecutar localmente

```bash
pnpm install
pnpm dev
```

Abre `http://localhost:3000` en el navegador.

## Verificar la versión de producción

```bash
pnpm build
```

## Despliegue en Cloudflare Pages

Conecta este repositorio desde Workers & Pages y configura:

- Rama de producción: `main`
- Comando de compilación: `pnpm build`
- Directorio de salida: `out`
- Variables de compilación: `CF_PAGES=1`, `NODE_VERSION=24.14.0`, `PNPM_VERSION=11.9.0`
- Dominio personalizado: `flortactech.com`

Para comprobar la exportación estática en PowerShell:

```powershell
$env:CF_PAGES = "1"
pnpm build
Remove-Item Env:CF_PAGES
```

Cloudflare Pages sirve `out/index.html` y los recursos estáticos sin un servidor Next.js. El despliegue existente de Vercel conserva su configuración normal.

El proyecto `flortatech` usa carga directa con GitHub Actions: `.github/workflows/cloudflare-pages.yml` compila y publica cada push a `main`, o cuando se ejecuta manualmente. Configura `CLOUDFLARE_ACCOUNT_ID` y `CLOUDFLARE_API_TOKEN` en los secretos de Actions; el token solo requiere permiso de edición de Cloudflare Pages en la cuenta correspondiente. Nunca lo guardes en el código.

## Contenido principal

- Presentación y perfil profesional
- Proyectos destacados: Fundación MATI, Nazareno Macas, MoroTurismo, EcuaLenguas, EcuaVial, MoronaBus, CalinAgua y EcuaQuiz
- Propuestas comerciales Amazonía EC y Enfoque360, identificadas como pendientes de validación
- Laboratorio tecnológico y proyectos académicos seleccionados
- Experiencia, formación, certificaciones y contacto

Los textos y enlaces están en `app/page.tsx` y el diseño responsive en `app/globals.css`.
