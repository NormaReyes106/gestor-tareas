function Modal({ mensaje, onCerrar }) {
  return (
    <div className="swal-overlay">
      <div className="swal-modal">              
        <div className="swal-icon">✓</div>
        <h2 className="swal-title">¡Buen trabajo!</h2>
        <p className="swal-text">{mensaje}</p>
        <button className="swal-button" onClick={onCerrar}>CERRAR</button>
      </div>
    </div>
  )
}

export default Modal