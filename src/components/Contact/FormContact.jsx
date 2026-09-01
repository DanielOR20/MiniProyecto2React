import React from "react"

function FormContact() {







    return (
        <div>
            <label htmlFor="name">Nombre</label>
            <input type="text"/>

            <label htmlFor="email">Correo</label>
            <input type="email" />
        
            <label htmlFor="message">Mensaje</label>
            <textarea></textarea>

            <button type="submit">Enviar</button>
        </div>
    )
}

export { FormContact }




