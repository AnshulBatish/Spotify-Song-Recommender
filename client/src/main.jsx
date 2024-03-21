import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import { Provider } from 'react-redux'
import './index.css'
import store from './redux/store.js'
import {
  createBrowserRouter,
  RouterProvider
} from 'react-router-dom'
import Dashboard from './pages/Tracks.jsx'
import Artist from './pages/Artists.jsx'
import Intermediate from './Intermediate.jsx'
import LoginButton from './components/Login.jsx'
import GenresCopy from './pages/GenresCopy.jsx'
import Recommendations from './pages/Recommendations.jsx'
import Danceability from './pages/Danceability.jsx'
import Energy from './pages/Energy.jsx'
import Instructions from './pages/Instructions.jsx'

const router = createBrowserRouter([
  { path: "/", element: <App /> },
  { path: "/instructions", element: <Instructions /> },
  { path: "/login", element: <LoginButton /> },
  { path: "/intermediate", element: <Intermediate /> },
  { path: "/searchTracks", element: <Dashboard /> },
  { path: "/searchArtists", element: <Artist /> },
  { path: "/danceability", element: <Danceability /> },
  { path: "/energy", element: <Energy /> },
  { path: "/searchGenres", element: <GenresCopy /> },
  { path: "/getRecommendations", element: <Recommendations /> },
])


ReactDOM.createRoot(document.getElementById('root')).render(
  <Provider store={store}>
    <RouterProvider router={router} />
  </Provider>
)
