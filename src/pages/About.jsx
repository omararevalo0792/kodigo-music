export default function About(){
  return (
    <div className="card" style={{display:'grid', gap:8}}>
      <h2>Acerca de Kodigo Music</h2>
      <p>
        Proyecto académico construido con <b>React</b>, <b>react-router-dom</b> y <b>react-hook-form</b>.
        El diseño es totalmente <i>responsive</i> y se despliega fácilmente en Netlify o Vercel.
      </p>
      <ul>
        <li>✅ SPA con routing (5+ rutas)</li>
        <li>✅ Manejo de estado (Context + useState)</li>
        <li>✅ Formulario validado</li>
        <li>✅ Componentes reutilizables</li>
        <li>✅ Deploy listo</li>
      </ul>
      <p style={{opacity:.8}}>Tip: agrega integración con una API pública de música para sumar puntos extra 😉</p>
    </div>
  )
}
