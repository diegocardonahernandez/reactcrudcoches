import React, { Component } from 'react'
import axios from 'axios'
import Global from './Global'
import Swal from 'sweetalert2'
import { Navigate } from 'react-router-dom'

export default class CrearCoche extends Component {

    state = {
        operacionExitosa: false
    }

    cajaid = React.createRef()
    cajamarca = React.createRef()
    cajamodelo = React.createRef()
    cajaconductor = React.createRef()
    cajaimagen = React.createRef()

    insertNewCoche = (e) => {
        e.preventDefault()
        console.log("Petición de inserción recibida")
        let newCar = {
            idCoche: parseInt(this.cajaid.current.value),
            marca: this.cajamarca.current.value,
            modelo: this.cajamodelo.current.value,
            conductor: this.cajaconductor.current.value,
            imagen: this.cajaimagen.current.value
        }

        let request = "api/Coches/InsertCoche"

        axios.post(Global.api + request, newCar).then(response => {
            Swal.fire({
                title: "Inserción Exitosa!",
                text: "Serás redirijido a la vista de coches donde podrá ver el nuevo coche",
                icon: "success",
                iconColor: "blue",
                timer: 4000,
                confirmButtonColor: "blue"
            }).then(() => {
                this.setState({
                    operacionExitosa: true
                })
            })
        })
    }

    render() {
        return (
            <div>

                {this.state.operacionExitosa &&
                    <Navigate to={"/coches"} />
                }

                <div className="p-3">
                    <h2 className='text-center'>Rellene los datos para insertar un nuevo cocche</h2>
                </div>

                <form className='w-50 mx-auto' onSubmit={this.insertNewCoche}>

                    <label className='form-label'>ID COCHE:</label>
                    <input className='form-control' type="text" ref={this.cajaid} required />
                    <label className='form-label'>MARCA:</label>
                    <input className='form-control' type="text" ref={this.cajamarca} required />
                    <label className='form-label'>MODLEO:</label>
                    <input className='form-control' type="text" ref={this.cajamodelo} required />
                    <label className='form-label'>CONDUCTOR:</label>
                    <input className='form-control' type="text" ref={this.cajaconductor} required />
                    <label className='form-label'>IMAGEN:</label>
                    <input className='form-control' type="text"
                        placeholder='Pegue aquí la URL de la imagen' ref={this.cajaimagen} required />

                    <div className="d-grid p-3">
                        <input className='btn btn-primary' type="submit" value="Insertar" />
                    </div>

                </form>

            </div>
        )
    }
}
