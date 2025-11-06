import React, { use } from 'react';
import { AuthContext } from '../../Context/ContextProvider';
import { Navigate } from 'react-router';

const PrivateRoute = ({ children }) => {
  const { user, loading } = use(AuthContext);

  if (loading) {
    return <h3>Loading....</h3>;
  }

  if (user) {
    return children;
  } else {
    return <Navigate to="/register"></Navigate>;
  }
};

export default PrivateRoute;
