import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Formikform from './component/Formikform'
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Formikform />
  </StrictMode>,
)
