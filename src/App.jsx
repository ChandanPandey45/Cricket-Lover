import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Home from './Pages/Home'
import Match from './Pages/Match'
import Footer from './Pages/Footer'   



export default function App(){
return (
<BrowserRouter>
<div className=' mx-auto p-4 max-w-8xl  '>
<header className='mb-6'>
<h1 className='text-3xl font-bold text-green-600 ml-5'>Cricket Lover</h1>
</header>
<Routes>
<Route path='/' element={<Home/>} />    
<Route path='/match/:id' element={<Match/>} />
</Routes>
<Footer />
</div>
</BrowserRouter>
)
}