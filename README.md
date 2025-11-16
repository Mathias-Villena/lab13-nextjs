This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

La forma más fácil de desplegar es usar [Vercel](https://vercel.com):

### Opción 1: Deploy automático desde GitHub (Recomendado)

1. **Sube el proyecto a GitHub**:
   ```bash
   git init
   git add .
   git commit -m "Initial commit: NextAuth with Credentials, GitHub, and Google OAuth"
   git branch -M main
   git remote add origin https://github.com/TU_USUARIO/TU_REPO.git
   git push -u origin main
   ```

2. **Ve a [Vercel](https://vercel.com)** y conecta tu cuenta GitHub

3. **Crea nuevo proyecto**: Selecciona tu repositorio `next-auth-app`

4. **Configura variables de entorno en Vercel**:
   - En la pantalla de deployment, ve a "Environment Variables"
   - Añade estas variables:
     ```
     NEXTAUTH_URL = https://tu-app.vercel.app
     NEXTAUTH_SECRET = (genera uno nuevo con: openssl rand -base64 32)
     
     GOOGLE_CLIENT_ID = 87035127984-ehnsj79j2sdhq3bf4511kt2rfpjj6uck.apps.googleusercontent.com
     GOOGLE_CLIENT_SECRET = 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
     
     GITHUB_ID = 0v231iUPf33JEXSVDyIfx
     GITHUB_SECRET = (tu client secret de GitHub)
     ```

5. **Deploy**: Haz clic en "Deploy" y espera ~2 minutos

### Opción 2: CLI de Vercel (Alternativa)

```bash
npm i -g vercel
vercel login
vercel
```

---

## Variables de Entorno para OAuth

### 🔵 Google OAuth

1. Ve a [Google Cloud Console](https://console.cloud.google.com/)
2. Crea un proyecto (o usa uno existente)
3. Ve a "Credenciales" → "Crear credenciales" → "ID de cliente OAuth"
4. Selecciona "Aplicación web"
5. Autoriza URIs:
   - Para desarrollo: `http://localhost:3000`
   - Para producción: `https://tu-app.vercel.app`
6. Autoriza redirecciones:
   - `http://localhost:3000/api/auth/callback/google`
   - `https://tu-app.vercel.app/api/auth/callback/google`
7. Copia `Client ID` y `Client Secret` a `.env.local`

### 🐙 GitHub OAuth

1. Ve a [GitHub Settings → Developer Settings → OAuth Apps](https://github.com/settings/developers)
2. Clic en "New OAuth App"
3. Rellena:
   - **Application name**: `next-auth-app`
   - **Homepage URL**: `http://localhost:3000` (desarrollo) o `https://tu-app.vercel.app` (producción)
   - **Authorization callback URL**: `http://localhost:3000/api/auth/callback/github` (desarrollo) o `https://tu-app.vercel.app/api/auth/callback/github` (producción)
4. Copia `Client ID` y genera + copia `Client Secret` a `.env.local`

---

### 📌 Checklist de Deployment a Vercel

- [ ] Proyecto subido a GitHub (sin `node_modules`, `.env.local`)
- [ ] Verificar `.gitignore` excluye `.env*` y `/node_modules`
- [ ] Variables de entorno configuradas en Vercel Dashboard
- [ ] Google OAuth configurado (Client ID y Secret)
- [ ] GitHub OAuth configurado (Client ID y Secret)
- [ ] `NEXTAUTH_URL` = tu URL de Vercel (https://xxx.vercel.app)
- [ ] `NEXTAUTH_SECRET` generado nuevo (no reutilices el local)
- [ ] Deploy completado sin errores



## Autenticación (NextAuth)

He añadido soporte para:

- Inicio de sesión con Credenciales (email + contraseña) usando bcrypt para hashear contraseñas.
- Registro vía formulario (POST a `/api/auth/register`).
- Bloqueo temporal de cuenta tras varios intentos fallidos (configurable en `src/lib/auth.ts`).
- Inicio de sesión OAuth con Google y GitHub (añade las variables de entorno abajo).

### Variables de entorno necesarias

Edita `.env.local` en la raíz del proyecto:

```bash
# Google OAuth (Ejemplo - ya está configurado)
GOOGLE_CLIENT_ID=87035127984-ehnsj79j2sdhq3bf4511kt2rfpjj6uck.apps.googleusercontent.com
GOOGLE_CLIENT_SECRET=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

# GitHub OAuth (Reemplaza los valores por los tuyos)
GITHUB_ID=0v231iUPf33JEXSVDyIfx
GITHUB_SECRET=<PASTE_YOUR_GITHUB_CLIENT_SECRET_HERE>

# NextAuth (Ya está configurado)
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=e972c92f09865088d02b2e60a9f0f9c4
```

### Cómo obtener GitHub Client Secret

1. Ve a [GitHub Developer Settings](https://github.com/settings/developers)
2. Selecciona tu OAuth App
3. Haz clic en "Generate a new client secret"
4. Copia el secret (solo se mostrará una vez)
5. Pégalo en `.env.local` reemplazando `<PASTE_YOUR_GITHUB_CLIENT_SECRET_HERE>`
6. Reinicia el servidor dev (`npm run dev`)

### Pasos rápidos

1. Instala dependencias: `npm install` (ya se agregó `bcryptjs`).
2. Ejecuta en desarrollo: `npm run dev`.
3. Regístrate en la app en `/register` y luego inicia sesión en `/signin`.

### Notas

- Los usuarios se almacenan en `data/users.json` (implementación simple para la tarea). Para producción usa una base de datos real.
- El bloqueo se resetea automáticamente tras el tiempo configurado (15 minutos por defecto).
- Si `GITHUB_SECRET` contiene "TODO", GitHub OAuth se desactiva automáticamente para evitar errores.

