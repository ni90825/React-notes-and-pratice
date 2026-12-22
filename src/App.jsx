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
import DynamicFormFields from "./project/DynamicFormFields.jsx";
import Counterwithmultistateupd from "./project/Counterwithmultistateupd.jsx";
import Stopwatch from './project/Stopwatch.jsx';
import Timer_cleanup from './project/Timer_cleanup.jsx'
import Timer_cleanup_app2 from './project/Timer_cleanup_app2.jsx'
import Debounced from './project/Debounced.jsx'
import Throttling from './project/Throttling.jsx'
import DocumentTitle from './project/DocumentTitle.jsx'
import Expensive_usememo from './project/Expensive_usememo.jsx';
import Productfilter_useMemo from './project/Productfilter_useMemo.jsx'
import ParentChildrender from './project/ParentChildrender.jsx'
import ThemeManagement from './project/ThemeManagement.jsx'
import Shopping_cart from './project/Shopping_cart.jsx'
import Shopping_cart_global from './project/Shopping_cart_global.jsx'
import Debounce_customhooks from './project/Debounce_customhooks.jsx'
import LocalStorage from './project/LocalStorage.jsx'
import Tooltip from './project/Tooltip.jsx'
import Reusable_component_ref from './project/Reusable_component_ref.jsx'
import Large_Searchable_List from './project/Large_Searchable_List.jsx'
import { BrowserRouter, Routes, Route } from "react-router"

function App() {

  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path='/' element={<Reusable_profile_cards />} />
          <Route path='/second' element={<DynamicCardArray />} />
          <Route path='/third' element={<Counter />} />
          <Route path='/fourth' element={<Searchablelist />} />
          <Route path='/fifth' element={<Accordion />} />
          <Route path='/sixth' element={<DynamicFormFields />} />
          <Route path='/day2one' element={<Counterwithmultistateupd />} />
          <Route path='/day2two' element={<Stopwatch />} />
          <Route path='/day2three' element={<Timer_cleanup />} />
          <Route path='/day2three2' element={<Timer_cleanup_app2 />} />
          <Route path='/day2three3' element={<Debounced />} />
          <Route path='/day2three4' element={<Throttling />} />
          <Route path='/day2three5' element={<DocumentTitle />} />
          <Route path='/day3one' element={<Expensive_usememo />} />
          <Route path='/day3two' element={<Productfilter_useMemo />} />
          <Route path='/day3three' element={<ParentChildrender />} />
          <Route path='/day3four' element={<ThemeManagement />} />
          <Route path='/day3five' element={<Shopping_cart />} />
          <Route path='/day3SIX' element={<Shopping_cart_global />} />
          <Route path='/day3SEVEN' element={<Debounce_customhooks />} />
          <Route path='/day3Nine' element={<LocalStorage />} />
          <Route path='/day3Ten' element={<Tooltip />} />
          <Route path='/day3ele' element={<Reusable_component_ref />} />
          <Route path='/day3twe' element={<Large_Searchable_List />} />
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
