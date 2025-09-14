import { useState, useEffect } from 'react'
import './App.css'
import {ProductList} from './components/ProductList/ProductList'


function App() {
  const [theme, setTheme] = useState('dark')
  useEffect(()=>{
    document.documentElement.setAttribute("data-theme", theme)
  },[theme])

  return (
    <div style={{display:'block'}}>
      <button type="button"
      onClick={()=>setTheme(theme === 'dark' ? 'light' : 'dark')}
      className='theme-btn'
      >{theme}</button>
      <ProductList />
    </div>
  );

}

export default App

//TODO: Improve styling and implement localstorage.