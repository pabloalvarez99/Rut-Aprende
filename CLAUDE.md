# Rut Aprende — Project Instructions

App móvil Chile: acceso a contenido educativo oficial por RUT. Next.js 14 (App Router) + Firebase (Auth Phone, Firestore, Storage) + Vercel.

## Prioridad del proyecto
- Foco activo: MVP web/PWA en `src/app/` (Next.js App Router).
- Código nuevo va por defecto en `src/app/` (rutas), `src/components/` (UI), `src/lib/` (lógica/SDK), `src/scripts/` (one-shot).
- Backend = Firebase (sin server propio). Reglas en `firestore.rules`, `storage.rules`.
- Deploy = Vercel (preview por PR, prod desde `main`).
- Pausado/no scope: app nativa, backend custom, i18n.

## Bitácora obligatoria
- `bitacora.md` en root = único doc de contexto durable del proyecto.
- Actualizar al final de sesión, post-deploy, post-cambio significativo.
- Append-only, fecha + bullets ultra. Sin recaps redundantes.

## Ciclo de cierre obligatorio
Aplica a features/fixes/refactors visibles. NO a WIP/lectura/debug puro.
Orden fijo, sin pedir confirmación:
1. Update `bitacora.md` (qué + por qué).
2. Verificar: `npx tsc --noEmit` + `npm run build` (cuando exista test runner, añadir).
3. Commit Conventional Commits + `Co-Authored-By: Claude <noreply@anthropic.com>`.
4. Push origin.
5. Deploy si aplica (Vercel auto on push a main; preview en PR).
6. Segunda pasada `bitacora.md`: URL deploy + estado.

## Workflow
- Tareas 3+ pasos → plan mode antes de código.
- Research paralelo → subagentes (Explore, general-purpose).
- Verificación antes de marcar done (typecheck/build, no asumir).
- Bug → root cause, no parche. Quote error exacto.
- Reusar componentes existentes antes de crear.

## Core principles
- Simplicity first. No abstracción especulativa.
- No laziness: terminar lo empezado.
- Minimal impact: tocar mínimo necesario.
- Editar antes de crear archivos.

## Stack overview
- **Lenguaje**: TypeScript
- **Framework**: Next.js 14 App Router (`src/app/`)
- **UI**: React 18, Tailwind (asumido por `globals.css`)
- **Auth**: Firebase Auth (Phone OTP por RUT)
- **DB**: Firestore (`firestore.rules`)
- **Storage**: Firebase Storage (`storage.rules`)
- **Deploy**: Vercel
- **PWA**: `public/manifest.json`, `public/icon.svg`

### Dirs
- `src/app/` — rutas (`page.tsx`, `layout.tsx`, `login/`, `materials/`)
- `src/components/` — `RutLogin`, `LevelSelector`, `SubjectSelector`
- `src/lib/` — `firebase.ts` (SDK init), `rut.ts` (RUT utils), `curriculum.ts`, `curriculum-data.ts`
- `src/scripts/populate-firestore.ts` — seed data
- `public/` — manifest, icon
- `firestore.rules`, `storage.rules` — Firebase security

### Comandos
- Dev: `npm run dev`
- Build: `npm run build`
- Typecheck: `npx tsc --noEmit`
- Deploy: push to `main` (Vercel auto)

### Convenciones
- Componentes PascalCase. Utils camelCase. Rutas kebab/snake según App Router.
- Firebase env vars `NEXT_PUBLIC_FB_*` en `.env.local` (ver README).
- Reglas Firestore/Storage versionadas en repo.

## CLI rules
- Read antes de editar; no re-leer salvo cambio.
- Skip files >100KB salvo necesario.
- Prefer CLI directo (`gh`, `git`, `npm`, `vercel`, `firebase`) sobre MCP equivalents.
- Errores: cita mensaje exacto, root cause, fix una vez.
- Output: sin saludos/recaps/sign-offs. Code blocks con language tag. Edits solo líneas cambiadas.
- Accuracy: nunca adivinar APIs/versiones/flags/SHAs — leer código o docs.

---

## Obsidian Mind Vault (segundo cerebro compartido)

Path: `C:\Users\Administrator\Documents\obsidian-mind\`

### Mapa
- `brain/Gotchas.md` — trampas/errores recurrentes
- `brain/Patterns.md` — patrones reutilizables (>2 usos)
- `brain/Key Decisions.md` — decisiones irreversibles + porqué
- `brain/North Star.md` — visión/objetivos largo plazo
- `brain/Skills.md` — habilidades adquiridas
- `brain/Memories.md` — recuerdos sueltos relevantes
- `reference/Rut Aprende Architecture.md` — snapshot arquitectura
- `work/active/` — features en curso
- `work/archive/` — features cerradas
- `work/incidents/` — postmortems

### Protocolo inicio sesión
1. Leer `brain/Gotchas.md` filtrando `## Rut Aprende — *`.
2. Leer `brain/Key Decisions.md` si toca arquitectura.
3. Leer `work/active/<feature>.md` si feature continúa.

### Cierre sesión (APPEND, no sobrescribir)
- Trampas nuevas → `brain/Gotchas.md` bajo `## Rut Aprende — <tema>`
- Decisiones irreversibles → `brain/Key Decisions.md`
- Patrones >2 usos → `brain/Patterns.md`
- Features abiertas → `work/active/<feature>.md`
- Cambios estructurales → `reference/Rut Aprende Architecture.md`

### Formato
Caveman comprimido: bullet/línea, sin artículos, `X → Y`, abreviaciones (DB/auth/fn/req/res), errores exactos en backticks.

### Reglas
- APPEND no sobrescribir.
- Header `## Rut Aprende — <tema>` separa contextos entre proyectos.
- Verificar antes de citar (vault puede estar stale).
- No duplicar bitácora (vault = cross-project; bitácora = este proyecto).
- Paths con espacios entre comillas.
