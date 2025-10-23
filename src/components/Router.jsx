import React, { Component } from 'react'
import { BrowserRouter, Routes, Route, useParams } from 'react-router-dom'
import MenuCoches from './MenuCoches'
import Home from './Home'
import Coches from './Coches'
import CrearCoche from './CrearCoche'
import UpdateCoche from './UpdateCoche'
import DetallesCoche from './DetallesCoche'

export default class Router extends Component {
  render() {
    function EditarCarro () {
        let {idcoche} = useParams()
        return <UpdateCoche idcarro={idcoche}/>
    }

    function CarroDetalles(){
       let {idcoche} = useParams()
       return <DetallesCoche idcarro={idcoche}/>
    }

    return (
      <BrowserRouter>
      <MenuCoches/>
        <Routes>
            <Route path='/' element={<Home/>}/>
            <Route path='/coches' element={<Coches/>}/>
            <Route path='/insertar' element={<CrearCoche/>}/>
            <Route path='/editarcoche/:idcoche' element={<EditarCarro/>} />
            <Route path='/cochedetalles/:idcoche' element={<CarroDetalles/>}/>
        </Routes>
      </BrowserRouter>
    )
  }
}
