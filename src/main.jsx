import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import 'bootstrap/dist/css/bootstrap.min.css'
import './notes.css'
import { NoteList } from './components/NoteList'


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <NoteList />
  </StrictMode>,
)
