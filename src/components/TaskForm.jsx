import { useState } from "react"

function TaskForm ({onAgregar}){

    const[nombre, setNombre] = useState('')
    const[error, setError]   = useState('');


    const manejarEnvio = (e)=> {
        e.preventDefault()

        if(nombre.trim() === ''){
            setError("Campo requerido")
            return 
        }
        
        onAgregar(nombre)
        setError('')
        /*alert('Tarea Registrada: ' + nombre)*/
        setNombre('')
        
    }

    return(
        <form  onSubmit={manejarEnvio}>
            <input
                type="text"
                placeholder="Digita nombre de tarea"
                value={nombre}
                onChange={(e)=> setNombre(e.target.value)}
            />
            <button type="submit">Registrar</button>
             {error && <p className="error">{error}</p>}
        </form>
    )
}
export default TaskForm
