import { createBrowserRouter } from 'react-router';
import RootLayout from '../Layout/RootLayout';
import AllProducts from '../Pages/AllProducts';
import Login from '../Pages/Login';
import Registration from '../Pages/Registration';
import Home from '../Pages/Home';
import MyProducts from '../Pages/MyProducts';
import ProductDetails from '../Pages/ProductDetails';
import MyBids from '../Pages/MyBids';
import PrivateRoute from '../Components/PrivateRoute/PrivateRoute';

const router = createBrowserRouter([
  {
    path: '/',
    element: <RootLayout></RootLayout>,
    children: [
      {
        index: true,
        Component: Home,
      },
      {
        path: '/allProducts',
        Component: AllProducts,
      },
      {
        path: '/myProducts',
        element: (
          <PrivateRoute>
            <MyProducts></MyProducts>
          </PrivateRoute>
        ),
      },
      {
        path: '/login',
        Component: Login,
      },
      {
        path: '/register',
        Component: Registration,
      },
      {
        path: '/proudctDetails/:id',
        loader: ({ params }) =>
          fetch(`http://localhost:3000/products/${params.id}`),
        element: (
          <PrivateRoute>
            <ProductDetails></ProductDetails>
          </PrivateRoute>
        ),
      },
      {
        path: '/myBids',
        element: <MyBids></MyBids>,
      },
    ],
  },
]);

export default router;
