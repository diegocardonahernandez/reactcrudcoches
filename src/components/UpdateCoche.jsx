import axios from 'axios'
import React, { Component } from 'react'
import Global from './Global'
import Swal from 'sweetalert2'
import { Navigate } from 'react-router-dom'

export default class UpdateCoche extends Component {

    state = {
        operacionExitosa: false,
        coche: []
    }

    cajaid = React.createRef()
    cajamarca = React.createRef()
    cajamodelo = React.createRef()
    cajaconductor = React.createRef()
    cajaimagen = React.createRef()

    loadCocheData = () => {
        console.log("Cargando coche data....")
        let id = this.props.idcarro
        let request = "api/Coches/FindCoche/" + id
        axios.get(Global.api + request).then(response => {
            console.log("Datos recibidos!")
            this.setState({
                coche: response.data
            })
        })
    }

    componentDidMount = () => {
        this.loadCocheData()
    }

    updateCocheData = (e) => {
        e.preventDefault()
        console.log("Peticon de actuakización recibida")
        let carUpdated = {
            idCoche: parseInt(this.cajaid.current.value),
            marca: this.cajamarca.current.value,
            modelo: this.cajamodelo.current.value,
            conductor: this.cajaconductor.current.value,
            imagen: this.cajaimagen.current.value
        }

        axios.put(Global.api+"api/Coches/UpdateCoche",carUpdated).then(response=>{
            Swal.fire({
                title: "Datos Actualizados!",
                text: "Será redirigido a la listado de coches,comprueba si han sido actualizados correctamente",
                icon: "info",
                iconColor: "blue",
                confirmButtonColor: "blue",
                timer: 4000,
                timerProgressBar: true
            }).then(()=>{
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
                        <Navigate to={"/coches"}></Navigate>
                }

                <div className="p-3">
                    <h2 className='text-center' style={{ color: "blue", fontFamily: "revert-layer" }}>
                        Actualice los datos del coche {this.props.idcarro}</h2>
                </div>

                <form className='w-50 mx-auto' onSubmit={this.updateCocheData}>

                    <label className='form-label'>ID COCHE:</label>
                    <input className='form-control' type="text" ref={this.cajaid} defaultValue={this.props.idcarro} disabled />
                    <label className='form-label'>MARCA:</label>
                    <input className='form-control' type="text" ref={this.cajamarca} defaultValue={this.state.coche.marca} />
                    <label className='form-label'>MODLEO:</label>
                    <input className='form-control' type="text" ref={this.cajamodelo} defaultValue={this.state.coche.modelo} />
                    <label className='form-label'>CONDUCTOR:</label>
                    <input className='form-control' type="text" ref={this.cajaconductor} defaultValue={this.state.coche.conductor} />
                    <label className='form-label'>IMAGEN:</label>
                    <input className='form-control' type="text"
                        ref={this.cajaimagen} defaultValue={this.state.coche.imagen} />

                    <div className="d-grid p-3">
                        <input className='btn btn-primary' type="submit" value="Actualizar" />
                    </div>

                </form>

            </div>
        )
    }
}
