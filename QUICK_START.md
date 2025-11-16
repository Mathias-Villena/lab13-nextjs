# 🚀 Guía Rápida: GitHub + Vercel Deployment

## 📋 Checklist Pre-Deploy

- [ ] Verificar que `.gitignore` excluye `node_modules`, `.env.local`, `data/users.json`
- [ ] Verificar que `.env.local` tiene tus credenciales (NO se va a subir)
- [ ] Crear repositorio vacío en GitHub (sin README)
- [ ] Tener credenciales de Google OAuth y GitHub OAuth listas

---

## 🎯 **Opción 1: Comandos Rápidos (Copiar y Pegar)**

### En PowerShell, en la carpeta del proyecto:

```powershell
# 1. Configurar Git (solo primera vez)
git init
git config user.name "Tu Nombre"
git config user.email "tu@email.com"

# 2. Agregar y commitear
git add .
git commit -m "Initial commit: NextAuth app"

# 3. Crear rama main
git branch -M main

# 4. REEMPLAZA: TU_USUARIO y TU_REPO por los tuyos
git remote add origin https://github.com/TU_USUARIO/TU_REPO.git

# 5. Push a GitHub
git push -u origin main
```

✅ **Resultado**: Tu proyecto está en GitHub (sin `node_modules` ni `.env.local`)

---

## 🚀 **Opción 2: Desplegar en Vercel**

### Instalar Vercel CLI (una sola vez):
```powershell
npm install -g vercel
vercel login
```

### Desplegar:
```powershell
cd "c:\Users\josue\Documents\dev apss avanzado -5tociclo\semana13\next-auth-app"
vercel
```

**Responde las preguntas interactivas** (usa valores por defecto)

### Después que termina el deploy:
Vercel te dará una URL como: `https://next-auth-app-xyz.vercel.app`

---

## 🔐 **Configurar Variables de Entorno en Vercel**

### Opción A: CLI automático
```powershell
vercel env add NEXTAUTH_URL
# Ingresa: https://next-auth-app-xyz.vercel.app

vercel env add NEXTAUTH_SECRET
# Ingresa: (copia el valor de .env.local o genera uno nuevo)

vercel env add GOOGLE_CLIENT_ID
# Ingresa: 87035127984-ehnsj79j2sdhq3bf4511kt2rfpjj6uck.apps.googleusercontent.com

vercel env add GOOGLE_CLIENT_SECRET
# Ingresa: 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

vercel env add GITHUB_ID
# Ingresa: 0v231iUPf33JEXSVDyIfx

vercel env add GITHUB_SECRET
# Ingresa: (tu GitHub Client Secret)

# Luego redeploy
vercel --prod
```

### Opción B: Dashboard web (más fácil)
1. Ve a https://vercel.com/dashboard
2. Selecciona tu proyecto `next-auth-app`
3. Ve a "Settings" → "Environment Variables"
4. Agrega manualmente:
   - `NEXTAUTH_URL` = `https://tu-proyecto.vercel.app`
   - `NEXTAUTH_SECRET` = (tu secret)
   - `GOOGLE_CLIENT_ID` = (tu ID)
   - `GOOGLE_CLIENT_SECRET` = (tu Secret)
   - `GITHUB_ID` = (tu ID)
   - `GITHUB_SECRET` = (tu Secret)
5. Haz clic en "Save"
6. Ve a "Deployments" y redeploy haciendo clic en el icono de refresh

---

## ✅ **Verificar que funciona**

1. Ve a tu URL de Vercel: `https://next-auth-app-xyz.vercel.app`
2. Prueba:
   - ✅ Registrarse en `/register`
   - ✅ Login con credenciales en `/signin`
   - ✅ (Opcional) Login con Google
   - ✅ (Opcional) Login con GitHub

---

## 🔄 **Actualizar después de cambios locales**

Cada vez que hagas cambios y quieras actualizarlos en Vercel:

```powershell
git add .
git commit -m "Descripción de cambios"
git push origin main
# Vercel se redeploy automáticamente (~1 minuto)
```

O manualmente:
```powershell
vercel --prod
```

---

## 🆘 **Problemas Comunes**

### "client_id is required" en Vercel
→ Las variables de entorno no se guardaron correctamente
→ Solución: Ve al dashboard de Vercel y verifica que todas estén presentes

### "Invalid redirect URI"
→ La URL callback no coincide en Google/GitHub settings
→ Solución: Agrega tu URL de Vercel (`https://next-auth-app-xyz.vercel.app`) en Google/GitHub settings

### "Module not found" en Vercel
→ Falta `bcryptjs` instalado
→ Solución: Verifica que `package.json` tiene `"bcryptjs": "^2.4.3"` en dependencies

---

## 📚 Documentación de referencia

- [Vercel Docs](https://vercel.com/docs)
- [NextAuth.js Docs](https://next-auth.js.org/)
- [Next.js Deployment](https://nextjs.org/docs/deployment)
