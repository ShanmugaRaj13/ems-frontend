import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { logout, selectUser, selectIsLoggedIn, selectIsAdmin } from '../store/slices/authSlice';

/**
 * useAuth — exposes user, isLoggedIn, isAdmin, and a logout helper.
 * Use anywhere inside the component tree.
 */
const useAuth = () => {
  const dispatch  = useDispatch();
  const navigate  = useNavigate();
  const user      = useSelector(selectUser);
  const isLoggedIn = useSelector(selectIsLoggedIn);
  const admin     = useSelector(selectIsAdmin);

  const handleLogout = () => {
    dispatch(logout());
    navigate('/login', { replace: true });
  };

  return { user, isLoggedIn, isAdmin: admin, logout: handleLogout };
};

export default useAuth;
