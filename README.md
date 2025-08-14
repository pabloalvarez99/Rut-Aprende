# Rut Aprende

Aplicación móvil para acceder al contenido educativo oficial de Chile por RUT.
MVP con Next.js 14 (App Router), Firebase y Vercel.

## Configuración

1. Variables de entorno (`.env.local`):
```
NEXT_PUBLIC_FB_API_KEY=...
NEXT_PUBLIC_FB_AUTH_DOMAIN=...
NEXT_PUBLIC_FB_PROJECT_ID=...
NEXT_PUBLIC_FB_STORAGE_BUCKET=...
NEXT_PUBLIC_FB_APP_ID=...
NEXT_PUBLIC_FB_MESSAGING_SENDER_ID=...
NEXT_PUBLIC_FB_MEASUREMENT_ID=...
```
2. Habilita Authentication (Phone), Firestore y Storage en Firebase Console.
3. Reglas: consulta `firestore.rules` y `storage.rules`.

## Desarrollo
```
npm run dev
```

## Producción
- Conecta el repo en Vercel y define las variables de entorno públicas.

## Estructura
- `src/lib/firebase.ts`: inicialización del SDK
- `src/lib/rut.ts`: utilidades RUT
- `src/components/RutLogin.tsx`: login RUT + OTP SMS
- `src/app/materials/page.tsx`: listado de materiales (placeholder) 