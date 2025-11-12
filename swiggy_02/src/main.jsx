import { Children, StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { RouterProvider,createBrowserRouter} from 'react-router-dom';
import About from './components/About.jsx';
import Body from './components/Body.jsx';
import Signin from './components/Signin.jsx';
import Help from './components/Help.jsx';
import Cart from './components/Cart.jsx';
import Offer from './components/Offer.jsx';

const appRouter = createBrowserRouter([
  {
    path:'/',
    element:<App/>,
    Children:[
      {
        path:'/',
        element:<Body/>
      },
      {
        path:'/about',
        element:<About/>
      },
      {
        path:'/offer',
        element:<Offer/>
      },
      {
        path:'/signin',
        element:<Signin/>
      },
      {
        path:'/help',
        element:<Help/>
      },
      {
        path:'/cart',
        element:<Cart/>
      },
      {
        path:'/restaurant/:id',
        element:<Cart/>
      }

    ]
  }
]);

createRoot(document.getElementById('root')).render(
  <RouterProvider router = {appRouter}>
    <App />
  </RouterProvider>,
)
