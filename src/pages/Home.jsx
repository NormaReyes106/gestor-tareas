import TaskForm from "../components/TaskForm"
import Card from "../components/Card"
import { useState } from "react"

import Modal from "../components/Modal"

function Home(){

  const [tareas, setTareas] = useState([
        {
            id:1,
            titulo:"Actividad 1",
            descripcion:"Descripción Actividad 1",
        },
        {
            id:2,
            titulo:"Actividad 2",
            descripcion:"Descripción Actividad 2",
        },
    ])
  const [mostrarModal, setMostrarModal] = useState(false)
  const [mensajeModal, setMensajeModal]= useState('')


  const agregarTarea = (nombreTarea) =>{
        const nuevaTarea = {
            id: Date.now(),
            titulo: nombreTarea,
            descripcion: "Tara Agregada por el usuario",
        }
        setTareas([... tareas, nuevaTarea])
        setMensajeModal(`Tarea ${nombreTarea} agregaga con éxito`)
        setMostrarModal(true)
  }

  const cerrarModal = ()=>{
    setMostrarModal(false)
  }


  return(
    <div>     
      <h3>Bienvenido a sistema Gestor de Tareas</h3>
      <p>Proyecto desarrollado por: </p>
      <TaskForm onAgregar={agregarTarea} />
      {
        tareas.map((tarea)=>(
          <Card
            key={tarea.id}
            titulo={tarea.titulo}
            descripcion={tarea.descripcion} 
          />

        ))
      }
      {mostrarModal && (
          <Modal
            mensaje={mensajeModal}
            onCerrar={cerrarModal}
          />
        )
      }
                
    </div>
  )
}
export default Home