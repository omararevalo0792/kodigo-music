import { useForm } from 'react-hook-form'

export default function Login(){
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm()

  function onSubmit(data){
    // Aquí podrías integrar autenticación real o guardar en localStorage
    console.log('Formulario válido:', data)
    alert('¡Login válido! (demo)')
  }

  return (
    <div className="card" style={{maxWidth: 520, margin:'0 auto'}}>
      <h2>Ingresar</h2>
      <form onSubmit={handleSubmit(onSubmit)} style={{display:'grid', gap:12}} noValidate>
        <div>
          <label>Correo electrónico</label>
          <input
            className="input"
            type="email"
            placeholder="tu@correo.com"
            {...register('email', {
              required: 'El correo es obligatorio',
              pattern: {
                value: /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/,
                message: 'Formato de correo inválido'
              }
            })}
          />
          {errors.email && <div className="form-error">{errors.email.message}</div>}
        </div>

        <div>
          <label>Contraseña</label>
          <input
            className="input"
            type="password"
            placeholder="Mínimo 6 caracteres"
            {...register('password', {
              required: 'La contraseña es obligatoria',
              minLength: { value: 6, message: 'Mínimo 6 caracteres' }
            })}
          />
          {errors.password && <div className="form-error">{errors.password.message}</div>}
        </div>

        <div>
          <label>
            <input type="checkbox" {...register('remember')} /> Recuérdame
          </label>
        </div>

        <button className="btn" type="submit" disabled={isSubmitting}>
          {isSubmitting ? 'Validando…' : 'Ingresar'}
        </button>
      </form>
    </div>
  )
}
