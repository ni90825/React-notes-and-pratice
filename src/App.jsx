import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import Reusable_profile_cards from './project/Reusable_profile_cards.jsx'
import DynamicCardArray from "./project/DynamicCardArray.jsx"
import Counter from "./project/Counter.jsx"
import Searchablelist from "./project/Searchablelist.jsx"
import Accordion from "./project/Accordion.jsx"
import DynamicFormFields from "./project/DynamicFormFields.jsx"
import {BrowserRouter, Routes, Route} from "react-router"

function App() {

  return (
    <>
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<Reusable_profile_cards />}/>
        <Route path='/second' element={<DynamicCardArray />}/>
        <Route path='/third' element={<Counter />}/>
        <Route path='/fourth' element={<Searchablelist />}/>
        <Route path='/fifth' element={<Accordion />}/>
        <Route path='/sixth' element={<DynamicFormFields />}/>
      </Routes>
    </BrowserRouter>
    </>
  )
}

export default App
