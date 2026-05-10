import { useReducer } from 'react'
import './App.css'
import Header from './components/Header'
import { MyContext } from './context'
import { initialState, reducer } from './reducer/productsReducer'
import { Outlet } from 'react-router'

function App() {
  const [state, dispatch] = useReducer(reducer, initialState)

  return (
    <MyContext.Provider value={{state, dispatch}}>
      <Header />
      <Outlet />
    </MyContext.Provider>
  )
}

export default App
