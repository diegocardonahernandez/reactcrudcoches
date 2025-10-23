import React, { Component } from 'react'
import axios from 'axios'
import Global from './Global'

export default class DetallesCoche extends Component {

    state = {
        coche: []
    }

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
 
  render() {
    return (
      <div>
        <h1 className='text-center'>Detalles Coche {this.props.idcarro}</h1>

        <ul className='mx-auto'>            
                <li>{this.state.coche.idCoche}</li>
                <li>{this.state.coche.marca}</li>
                <li>{this.state.coche.modelo}</li>
                <li>{this.state.coche.conductor}</li>           
        </ul>

      </div>
    )
  }
}
