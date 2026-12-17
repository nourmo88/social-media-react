import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import './App.css'
import Home from './components/Home/Home'
import Layout from './components/Layout/Layout'
import Notfound from './components/Notfound/Notfound'
import Register from './components/Register/Register'
import Login from './components/Login/Login'
import { ToastContainer } from 'react-toastify';
import Profile from './components/Profile/Profile'
import CounterContextProvider from './Context/CounterContext'
import UserContextProvider from './Context/UserContext'
import ProtectedRoute from './components/ProtectedRoute/ProtectedRoute'
import AuthRoute from './components/AuthRoute/AuthRoute'
import { QueryClient, QueryClientProvider } from "@tanstack/react-query"
import PostDetails from './components/PostDetails/PostDetails'
import { useNetworkState } from "react-use"
import { UserDataProvider } from './Context/UserDataContext'
import BookMark from './components/BookMark/BookMark'
import ChangePassword from './components/ChangePassword/ChangePassword'
import UserProfile from './components/UserProfile/UserProfile'


function App() {
  const { online } = useNetworkState();


  const query = new QueryClient();
  const route = createBrowserRouter([
    {
      path: "", element: <Layout />, children: [
        { path: "", element: <ProtectedRoute ><Home /></ProtectedRoute> },
        { path: "profile", element: <ProtectedRoute ><Profile /></ProtectedRoute> },
        { path: "users/:id/profile", element: <ProtectedRoute ><UserProfile /></ProtectedRoute> },
        { path: "postdetails/:id", element: <ProtectedRoute ><PostDetails /></ProtectedRoute> },
        { path: "bookmark", element: <ProtectedRoute ><BookMark /></ProtectedRoute> },
        { path: "changepassword", element: <ProtectedRoute ><ChangePassword /></ProtectedRoute> },
        { path: "login", element: <AuthRoute><Login /></AuthRoute> },
        { path: "register", element: <AuthRoute><Register /></AuthRoute> },
        { path: "*", element: <Notfound /> }
      ]
    },
    { path: "*", element: <Notfound /> }
  ])
  return (

    <>
      {
        !online && <div className='fixed top-0 inset-0 z-10 bg-black/75 flex items-center justify-center'>
          <h1 className='text-3xl'>Network Error, You are OffLine!!! </h1>
        </div>
      }
      <QueryClientProvider client={query}>
        <UserDataProvider>
          <UserContextProvider>
            <CounterContextProvider>
              <RouterProvider router={route}></RouterProvider>
              <ToastContainer />
            </CounterContextProvider>
          </UserContextProvider >
        </UserDataProvider>
      </QueryClientProvider>
    </>
  )
}


export default App
