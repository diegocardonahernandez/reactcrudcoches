import React, { Component } from 'react'
import axios from 'axios'
import Global from './Global'
import { NavLink } from 'react-router-dom'
import Swal from 'sweetalert2'

export default class Coches extends Component {

    state = {
        coches: null
    }

    loadCoches = () => {
        console.log("Accediendo al servicio(coches)")
        axios.get(Global.api + "api/Coches").then(response => {
            console.log("Datos coches recibidos!")
            this.setState({
                coches: response.data
            })
        })
    }

    componentDidMount = () => {
        this.loadCoches()
    }

    deleteCoche = (id) => {
        console.log("Peticion de eliminar recibida")
        let ideliminar = parseInt(id)
        let request = "api/Coches/DeleteCoche/" + ideliminar
        axios.delete(Global.api + request).then(result => {
            console.log("Departamento eliminado correctamente")
            this.loadCoches()
        })

    }

    render() {
        return (
            <div>

                {
                    this.state.coches != null &&

                    <div className="p-4">
                        <table className="table table-bordered table-primary w-50 mx-auto">
                            <thead>
                                <tr>
                                    <th>ID</th>
                                    <th>MARCA</th>
                                    <th>MODELO</th>
                                    <th>CONDUCTOR</th>
                                    <th>COCHE</th>
                                    <th>EDITAR DATOS</th>
                                    <th>ELMINAR</th>
                                    <th>DETALLES</th>
                                </tr>
                            </thead>
                            <tbody>
                                {
                                    this.state.coches.map((car, index) => {
                                        return (
                                            <tr key={index}>
                                                <td>{car.idCoche}</td>
                                                <td>{car.marca}</td>
                                                <td>{car.modelo}</td>
                                                <td>{car.conductor}</td>
                                                <td><img src={car.imagen} width={60} /></td>
                                                <td>
                                                    <NavLink to={"/editarcoche/" + car.idCoche}>
                                                        <button className="btn"><i className="bi bi-pencil"></i></button>
                                                    </NavLink>
                                                </td>
                                                <td>
                                                    <button className="btn"
                                                        onClick={() => {
                                                            Swal.fire({
                                                                icon: "warning",
                                                                iconColor: "red",
                                                                title: "ATENCIÓN",
                                                                text: "Estás seguro que quieres eliminar este coche?",
                                                                showConfirmButton: true,
                                                                showCancelButton: true,
                                                            }).then((result => {
                                                                if (result.isConfirmed) {
                                                                    this.deleteCoche(car.idCoche)
                                                                }
                                                            }))
                                                        }}><i className="bi bi-trash3-fill"></i></button>
                                                </td>
                                                <td><NavLink to={"/cochedetalles/"+car.idCoche}>
                                                <button className="btn"><i class="bi bi-eye-fill"></i></button>
                                                </NavLink></td>
                                            </tr>
                                        )
                                    })
                                }
                            </tbody>
                        </table>
                    </div>
                }

            </div>
        )
    }
}
