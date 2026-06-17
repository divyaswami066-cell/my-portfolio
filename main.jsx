import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import Memo from './Memo.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Memo></Memo>
  </StrictMode>,
)