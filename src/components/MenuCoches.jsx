import React, { Component } from 'react'
import { NavLink } from 'react-router-dom'

export default class MenuCoches extends Component {
    render() {
        return (
            <div>
                <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.13.1/font/bootstrap-icons.min.css"></link>
                <nav className="navbar navbar-expand-lg bg-body-tertiary">
                    <div className="container-fluid bg-body-secondary">
                        <a className="navbar-brand" href="#"><i className="bi bi-car-front"></i></a>
                        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
                            <span className="navbar-toggler-icon"></span>
                        </button>
                        <div className="collapse navbar-collapse" id="navbarSupportedContent">
                            <ul className="navbar-nav mx-auto mb-2 mb-lg-0">
                                <li className="nav-item">
                                    <NavLink className="nav-link active" to={"/"}>Home</NavLink>
                                </li>
                                 <li className="nav-item">
                                    <NavLink className="nav-link active" to={"/coches"}>Coches</NavLink>
                                </li>
                                 <li className="nav-item">
                                    <NavLink className="nav-link active" to={"/insertar"}>Insertar Coche</NavLink>
                                </li>
                            </ul>
                        </div>
                    </div>
                </nav>
            </div>
        )
    }
}
