import React from 'react'
import { BrowserRouter, Route, Routes } from "react-router-dom"
import ContextProvider from './context/ContextProvider'

import Form from './pages/Form'
import Product from './pages/Product'
import User from './pages/User'

const App = () => {
  return (
    <BrowserRouter>
      <ContextProvider>
        <Routes>

          <Route path='/' element={<Form />} />
          <Route path='/product' element={<Product />} />
          <Route path='/user' element={<User />} />

        </Routes>
      </ContextProvider>
    </BrowserRouter>
  )
}

export default App