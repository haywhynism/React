import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import './index.css'
import App from './App.jsx'
import { configureStore } from '@reduxjs/toolkit'
import counterReducer  from './redux/counterSlice.js.js'
import { Provider } from 'react-redux'

export const store = configureStore({
  reducer: {
    counterReducer
  },
})

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <Provider store={store}>
        <App />
      </Provider>
    </BrowserRouter>
  </StrictMode>,
)
