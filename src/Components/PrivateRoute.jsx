import React, { useContext } from 'react'
import { AuthContext } from '../Contexts/AuthContext'
import { Navigate, useLocation } from 'react-router';

const PrivateRoute = ({children}) => {
  const {user, loading} = useContext(AuthContext)
  const location = useLocation()
  
  if (loading) {
    return <span className="loading loading-spinner loading-xl"></span>
  }

  if (user) {
    return children;  
  }
  return <Navigate state={location?.pathname} to="/login3"></Navigate>
}

export default PrivateRoute