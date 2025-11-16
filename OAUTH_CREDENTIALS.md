# 📌 Resumen de Credenciales OAuth (Google vs GitHub)

## ❓ ¿Cuál necesito: Google o GitHub?

**Respuesta**: Ambas son opcionales. Puedes elegir:

| Opción | Descripción |
|--------|-------------|
| **Solo Credenciales** | Email + contraseña. Funciona sin OAuth. ✅ |
| **+ Google OAuth** | Los usuarios pueden iniciar sesión con Google. |
| **+ GitHub OAuth** | Los usuarios pueden iniciar sesión con GitHub. |
| **Todas las anteriores** | Los usuarios tienen 3 opciones de login. |

---

## 🔵 Google OAuth (Necesario si quieres botón Google)

### ¿Para qué sirve?
Permite que usuarios inicien sesión con su cuenta de Google sin crear contraseña nueva.

### Dónde obtener credenciales:
1. Ve a https://console.cloud.google.com/
2. Crea un nuevo proyecto
3. Ve a "Credenciales" → "Crear credenciales" → "OAuth"
4. Selecciona "Aplicación web"
5. Autoriza `http://localhost:3000` y `https://tu-vercel-app.vercel.app`
6. Copia:
   - **GOOGLE_CLIENT_ID** (identificador largo)
   - **GOOGLE_CLIENT_SECRET** (contraseña del cliente)

### Dónde ponerlas:
- **Desarrollo**: En `.env.local`
  ```
  GOOGLE_CLIENT_ID=87035127984-xxxxx.apps.googleusercontent.com
  GOOGLE_CLIENT_SECRET=GOCSPX-xxxxx
  ```
- **Producción (Vercel)**: En Dashboard → Settings → Environment Variables

### Ya está configurado en tu proyecto:
✅ Sí, con valores de ejemplo. Los tienes en `.env.local`

---

## 🐙 GitHub OAuth (Necesario si quieres botón GitHub)

### ¿Para qué sirve?
Permite que usuarios inicien sesión con su cuenta de GitHub sin crear contraseña nueva.

### Dónde obtener credenciales:
1. Ve a https://github.com/settings/developers
2. Clic en "OAuth Apps"
3. Clic en "New OAuth App"
4. Rellena:
   - **Application name**: `next-auth-app`
   - **Homepage URL**: `http://localhost:3000` (desarrollo) o `https://tu-vercel-app.vercel.app` (producción)
   - **Authorization callback URL**: `http://localhost:3000/api/auth/callback/github` o `https://tu-vercel-app.vercel.app/api/auth/callback/github`
5. Clic en "Create"
6. Copia:
   - **GITHUB_ID** (Client ID visible)
   - **GITHUB_SECRET** (genera uno nuevo y cópialo INMEDIATAMENTE)

### Dónde ponerlas:
- **Desarrollo**: En `.env.local`
  ```
  GITHUB_ID=0v231iUPf33JEXSVDyIfx
  GITHUB_SECRET=gho_16C7e42F292c6912E7710c838347Ae178B4a
  ```
- **Producción (Vercel)**: En Dashboard → Settings → Environment Variables

### Ya está configurado en tu proyecto:
⚠️ Parcialmente. Tienes el GITHUB_ID (`0v231iUPf33JEXSVDyIfx`) pero falta el GITHUB_SECRET.
- Si agrégalo en `.env.local`, el botón de GitHub aparecerá en login
- Si NO lo añades, el botón no aparece (pero la app funciona igual)

---

## 🎯 ¿Qué debo hacer AHORA?

### Opción 1: Solo Credenciales (RECOMENDADO para comenzar)
✅ **No hagas nada extra**. Tu app funciona con email + contraseña.
- Registro en `/register`
- Login en `/signin`
- Los botones de Google y GitHub NO aparecen

### Opción 2: Agregar GitHub OAuth (Lo que TÚ ya empezaste)
1. Tienes el GITHUB_ID: `0v231iUPf33JEXSVDyIfx`
2. Genera un GITHUB_SECRET en https://github.com/settings/developers
3. Agrégalo a `.env.local`:
   ```
   GITHUB_ID=0v231iUPf33JEXSVDyIfx
   GITHUB_SECRET=tu_secret_aqui
   ```
4. Reinicia `npm run dev`
5. El botón "Continue with GitHub" aparecerá en `/signin`

### Opción 3: Usar Google OAuth (Ya está configurado)
✅ Ya está en `.env.local`. El botón de Google ya debería funcionar.
- Prueba en http://localhost:3000/signin

### Opción 4: Agregar Ambas (Google + GitHub)
Haz Opción 2 + Opción 3. Tendrás 3 formas de login:
1. Email + contraseña (Credentials)
2. Google
3. GitHub

---

## 📤 Para Vercel (Producción)

### Variables que DEBES configurar en Vercel Dashboard:

```
NEXTAUTH_URL = https://tu-app-xyz.vercel.app
NEXTAUTH_SECRET = (genera uno: openssl rand -base64 32)

GOOGLE_CLIENT_ID = 87035127984-xxxxx.apps.googleusercontent.com
GOOGLE_CLIENT_SECRET = GOCSPX-xxxxx

GITHUB_ID = 0v231iUPf33JEXSVDyIfx
GITHUB_SECRET = gho_16C7e42F292c6912E7710c838347Ae178B4a
```

### ¿Qué si no tengo alguna?
- Si no tienes GOOGLE_CLIENT_SECRET: El botón de Google no aparecerá en Vercel
- Si no tienes GITHUB_SECRET: El botón de GitHub no aparecerá en Vercel
- La app SIEMPRE funcionará con Credentials (email + password)

---

## ⚠️ Seguridad

### NUNCA hagas esto:
```
❌ git push .env.local
❌ Compartir GITHUB_SECRET en Discord/Telegram
❌ Poner credenciales en README.md
❌ Usar mismas credenciales para dev y prod
```

### QUÉ HACER:
```
✅ .env.local NUNCA se sube a GitHub (está en .gitignore)
✅ Usa valores diferentes para desarrollo vs Vercel
✅ Si expones un secret, regenera uno nuevo inmediatamente
✅ Usa `.env.example` como referencia (sin valores reales)
```

---

## 🔗 Verificar Configuración

### Desarrollo (localhost:3000):
```bash
# Verifica que .env.local existe
cat .env.local

# Reinicia el servidor
npm run dev

# Ve a http://localhost:3000/signin
# Deberías ver botones según tus credenciales configuradas
```

### Producción (Vercel):
```
1. Ve a tu dashboard de Vercel
2. Settings → Environment Variables
3. Verifica que todas las variables están ahí
4. Si cambiaste algo, haz redeploy
5. Ve a https://tu-app.vercel.app/signin
6. Prueba los botones
```

---

## 🆘 Debugging

### Botón de Google NO aparece en signin
→ `GOOGLE_CLIENT_ID` o `GOOGLE_CLIENT_SECRET` vacíos/inválidos
→ Solución: Verifica `.env.local` y recarga `npm run dev`

### Botón de GitHub NO aparece en signin
→ `GITHUB_ID` o `GITHUB_SECRET` vacíos/inválidos
→ Solución: Verifica `.env.local` y recarga `npm run dev`

### "client_id is required" al clickear Google/GitHub
→ Las credenciales no están configuradas correctamente
→ Solución: Regenera credenciales en Google Cloud / GitHub y actualiza `.env.local`

### Funciona en localhost pero NO en Vercel
→ Las variables de entorno en Vercel son diferentes
→ Solución: Verifica que `NEXTAUTH_URL=https://tu-vercel-app.vercel.app` (HTTPS!)

---

## 📚 Referencias

- [NextAuth.js Providers](https://next-auth.js.org/providers)
- [Google OAuth Setup](https://console.cloud.google.com/)
- [GitHub OAuth Setup](https://github.com/settings/developers)
- [Vercel Environment Variables](https://vercel.com/docs/projects/environment-variables)
