# Kodigo Music — Starter (React + Vite)

SPA inspirada en Spotify/Deezer/Apple Music para cumplir la actividad. Incluye:

- 🧭 Rutas con `react-router-dom` (Inicio, Buscar, Playlists, Acerca, Ingresar y 404)
- 🧾 Formulario validado con `react-hook-form` (login)
- 🎛️ Estado global simple (Context) para el "reproductor"
- 📱 Diseño atractivo y 100% responsive
- 🚀 Listo para deploy (Netlify o Vercel)

---

## 1) Requisitos previos

- Node.js LTS (>= 18, recomendado 20): https://nodejs.org
- Git instalado: https://git-scm.com

Verifica:

```bash
node -v
npm -v
git --version
```

---

## 2) Ejecutar en local

```bash
# 1) Instala dependencias
npm install

# 2) Levanta el entorno de desarrollo
npm run dev

# 3) Abre el enlace que te muestra Vite (por ej. http://localhost:5173)
```

Estructura principal:

```
src/
  components/  (Navbar, Player, etc.)
  context/     (PlayerContext)
  pages/       (Home, Search, Playlists, About, Login, NotFound)
  data/        (tracks.js)
public/
  covers/      (portadas SVG)
```

---

## 3) Buenas prácticas (para puntaje)

- Componentes reutilizables, nombres claros, archivos organizados.
- Comentarios *mínimos* y solo donde aporten claridad.
- Manejo de estado con `useState` y `Context` (player).
- Validaciones en el formulario de Login (ver `/login`).
- Responsive con Grid/Flex y media-queries en `src/index.css`.

---

## 4) Deploy en **Netlify** (recomendado)

**Opción A: Conectar tu repo de GitHub**

1. Crea un repo en GitHub y empuja el código:
   ```bash
   git init
   git add .
   git commit -m "feat: Kodigo Music starter"
   git branch -M main
   git remote add origin https://github.com/<tu-usuario>/<tu-repo>.git
   git push -u origin main
   ```
2. Entra a https://app.netlify.com → **Add new site** → **Import an existing project**.
3. Conecta tu GitHub y selecciona el repo.
4. Configura:
   - **Build command**: `npm run build`
   - **Publish directory**: `dist`
5. Deploy → al terminar obtendrás una URL pública del tipo `https://<tu-sitio>.netlify.app`.

**Opción B: Drag & drop (rápido)**

1. Ejecuta `npm run build` (genera la carpeta `dist/`).
2. En https://app.netlify.com/drop arrastra la carpeta `dist`.
3. Obtén la URL pública al finalizar.

---

## 5) Deploy en **Vercel**

1. Sube el proyecto a GitHub (ver pasos arriba).
2. En https://vercel.com → **Add New…** → **Project** → Importa tu repo.
3. Vercel detecta Vite automáticamente. Verifica:
   - **Build Command**: `vite build` (o `npm run build`)
   - **Output Directory**: `dist`
4. Deploy y listo. Obtendrás una URL pública `https://<app>.vercel.app`.

---

## 6) Entrega

Sube a la plataforma:
- ✅ URL pública del sitio en producción.
- ✅ URL del repositorio de GitHub.

---

## 7) Personalización rápida

- Cambia colores en `src/index.css`.
- Edita el logo en `public/favicon.svg`.
- Agrega más rutas/páginas si lo deseas.
- Integra una API pública de música (bonus).

¡Éxitos! 🚀
