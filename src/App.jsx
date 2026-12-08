
import { RouterProvider, createBrowserRouter } from 'react-router'
import './App.css'
import { Layout } from './components/Layout'
import { Home } from './pages/Home'
import { Login } from './pages/Login'
import { Products } from './pages/Products'
import { uploadCateg } from './temp/uploadCateg'

function App() {
  const myRouter = createBrowserRouter([{
  path: '/',
  element: <Layout/>,
  children: [
    { index: true, element: <Home /> },
    { path: 'products', element: <Products /> },
    { path: 'products/:categId', element: <Products /> },
    { path: 'login', element: <Login /> },
  ]
}])

  return (
    <>
      <RouterProvider router={myRouter}/>
    </>
  )
}

export default App
