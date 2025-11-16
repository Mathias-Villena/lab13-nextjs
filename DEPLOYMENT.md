# Script para subir proyecto a GitHub y desplegar en Vercel

## 📤 PASO 1: Preparar y subir a GitHub

# Abre PowerShell en la carpeta del proyecto y ejecuta estos comandos:

### 1. Inicializar Git (solo la primera vez)
cd "c:\Users\josue\Documents\dev apss avanzado -5tociclo\semana13\next-auth-app"
git init
git config user.name "Tu Nombre"
git config user.email "tu-email@ejemplo.com"

### 2. Agregar archivos (excluye node_modules y .env.local automáticamente por .gitignore)
git add .
git status  # Verifica que NO salga node_modules ni .env.local

### 3. Primer commit
git commit -m "Initial commit: NextAuth with Credentials, GitHub, and Google OAuth"

### 4. Crear rama main
git branch -M main

### 5. Agregar repositorio remoto (REEMPLAZA TU_USUARIO Y TU_REPO)
git remote add origin https://github.com/TU_USUARIO/TU_REPO.git

### 6. Subir a GitHub
git push -u origin main

---

## 🚀 PASO 2: Desplegar en Vercel

### Opción A: Con el CLI de Vercel (Recomendado)

# Instala Vercel CLI (una sola vez)
npm i -g vercel

# Login en Vercel
vercel login

# Deploy desde la carpeta del proyecto
cd "c:\Users\josue\Documents\dev apss avanzado -5tociclo\semana13\next-auth-app"
vercel

# Responde las preguntas:
# - ¿Desplegar desde GitHub? → Sí
# - ¿Usar configuración existente? → Usa la recomendada
# - ¿Crear proyecto nuevo? → Sí
# - ¿Nombre del proyecto? → next-auth-app

### Opción B: Dashboard web de Vercel (Manual)

# 1. Ve a https://vercel.com/dashboard
# 2. Clic en "Add New" → "Project"
# 3. Selecciona tu repositorio "next-auth-app" desde GitHub
# 4. En "Environment Variables", añade:
#    NEXTAUTH_URL = https://tu-app.vercel.app
#    NEXTAUTH_SECRET = (copia el de .env.local)
#    GOOGLE_CLIENT_ID = (tu Google Client ID)
#    GOOGLE_CLIENT_SECRET = (tu Google Client Secret)
#    GITHUB_ID = (tu GitHub Client ID)
#    GITHUB_SECRET = (tu GitHub Client Secret)
# 5. Clic en "Deploy"

---

## 🔐 Generar nuevo NEXTAUTH_SECRET para Vercel

# En PowerShell (Windows):
$secret = [System.Convert]::ToBase64String([System.Text.Encoding]::UTF8.GetBytes((New-Guid).ToString() + (Get-Random).ToString()))
Write-Host $secret

# O usa online: https://generate-secret.vercel.app/32

---

## ✅ Verificar que todo funciona

# Después de deploy en Vercel:
# 1. Ve a https://tu-app.vercel.app
# 2. Prueba registro en /register
# 3. Prueba login con credenciales en /signin
# 4. (Opcional) Prueba login con Google o GitHub

---

## 🔄 Actualizar Vercel después de cambios

# Vercel se actualiza automáticamente cuando haces push a GitHub:
git add .
git commit -m "Descripción de cambios"
git push origin main
# ¡Listo! Vercel redeploy automáticamente en ~1 minuto
