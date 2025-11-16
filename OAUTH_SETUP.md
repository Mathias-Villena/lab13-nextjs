# Configuración de OAuth para NextAuth

## 🔵 Google OAuth Setup

### Paso 1: Crear proyecto en Google Cloud Console
1. Ve a https://console.cloud.google.com/
2. Crea un nuevo proyecto (o usa uno existente)
3. Ve a "APIs y servicios" → "Credenciales"

### Paso 2: Crear credencial OAuth
1. Clic en "Crear credenciales" → "ID de cliente OAuth"
2. Selecciona "Aplicación web"
3. En "Orígenes de JavaScript autorizados" agrega:
   ```
   http://localhost:3000
   https://tu-app.vercel.app
   ```
4. En "URIs de redirección autorizados" agrega:
   ```
   http://localhost:3000/api/auth/callback/google
   https://tu-app.vercel.app/api/auth/callback/google
   ```
5. Clic en "Crear"

### Paso 3: Copiar credenciales
- **Client ID**: Cópia esto a `GOOGLE_CLIENT_ID` en `.env.local`
- **Client Secret**: Cópia esto a `GOOGLE_CLIENT_SECRET` en `.env.local`

---

## 🐙 GitHub OAuth Setup

### Paso 1: Ir a GitHub Developer Settings
1. Ve a https://github.com/settings/developers
2. Clic en "OAuth Apps"
3. Clic en "New OAuth App"

### Paso 2: Registrar aplicación
Rellena el formulario:
```
Application name:     next-auth-app
Homepage URL:         http://localhost:3000 (desarrollo)
                      https://tu-app.vercel.app (producción)
Authorization callback URL: http://localhost:3000/api/auth/callback/github (desarrollo)
                           https://tu-app.vercel.app/api/auth/callback/github (producción)
```

### Paso 3: Generar Client Secret
1. En la página de tu OAuth App, ve a "Client secrets"
2. Clic en "Generate a new client secret"
3. ⚠️ **Cópia el secret INMEDIATAMENTE** (solo aparece una vez)

### Paso 4: Copiar credenciales
- **Client ID**: Cópia esto a `GITHUB_ID` en `.env.local`
- **Client Secret**: Cópia esto a `GITHUB_SECRET` en `.env.local`

---

## ⚠️ Seguridad

### Nunca hagas esto:
- ❌ No comitas `.env.local` a GitHub (está en `.gitignore`)
- ❌ No compartas Client Secrets públicamente
- ❌ No uses las mismas credenciales para desarrollo y producción

### Qué hacer:
- ✅ Usa `.env.local` para desarrollo (no se sube a GitHub)
- ✅ Usa las mismas credenciales en Vercel "Environment Variables"
- ✅ Si expones un secret, regenera uno nuevo inmediatamente en Google/GitHub

---

## 🔑 Variables de Entorno Finales

### `.env.local` (desarrollo - local, no se sube a GitHub)
```bash
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=e972c92f09865088d02b2e60a9f0f9c4

GOOGLE_CLIENT_ID=87035127984-ehnsj79j2sdhq3bf4511kt2rfpjj6uck.apps.googleusercontent.com
GOOGLE_CLIENT_SECRET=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

GITHUB_ID=0v231iUPf33JEXSVDyIfx
GITHUB_SECRET=gho_16C7e42F292c6912E7710c838347Ae178B4a (ejemplo, no real)
```

### Vercel Environment Variables (dashboard.vercel.com)
```bash
NEXTAUTH_URL=https://tu-app-xyz.vercel.app
NEXTAUTH_SECRET=(genera uno nuevo con: openssl rand -base64 32)

GOOGLE_CLIENT_ID=87035127984-ehnsj79j2sdhq3bf4511kt2rfpjj6uck.apps.googleusercontent.com
GOOGLE_CLIENT_SECRET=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

GITHUB_ID=0v231iUPf33JEXSVDyIfx
GITHUB_SECRET=(tu GitHub Client Secret)
```

---

## 🧪 Testear OAuth en Desarrollo

1. Asegúrate que `.env.local` tiene las credenciales correctas
2. Ejecuta `npm run dev`
3. Ve a http://localhost:3000/signin
4. Prueba "Continue with Google" o "Continue with GitHub"

Si ves error "client_id is required", significa que:
- Las variables de entorno no se cargaron correctamente
- El servidor no se reinició después de editar `.env.local`
- Las credenciales están vacías o son inválidas

**Solución**: Detén el servidor (`Ctrl+C`) y ejecuta `npm run dev` nuevamente.
