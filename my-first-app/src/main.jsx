import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import LifecycleClassComponent from './StateComponent.jsx'
import Counter from './StateExample.jsx'
import TodoList from './ToDoComponent.jsx'
import MyForm from './FormComponent.jsx'
createRoot(document.getElementById('root')).render(
  <StrictMode>
    
    <Counter/>
    <TodoList/>
    <MyForm/>
  </StrictMode>,
)
