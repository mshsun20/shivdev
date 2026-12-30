import React from 'react';
import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import './App.css';
import Router from './routes/Router';
import { checkAuth } from './redux/slices/authSlice';
import Loader from './components/Loader';
import Snackbar from './components/Snackbar';
import CustomFavIcon from './assets/favicon.avif';

const previewMode = import.meta.env.DEV && import.meta.env.VITE_ADMIN_PREVIEW_MODE === 'true';

const App = () => {
  const dispatch = useDispatch();
  const { loading, isAuthenticated } = useSelector((state) => state.auth);

  useEffect(() => {
    let link = document.querySelector("link[rel~='icon']");
    if (!link) {
      link = document.createElement('link');
      link.rel = 'icon';
      document.head.appendChild(link);
    }
    link.href = CustomFavIcon;
    if (!previewMode && !isAuthenticated) dispatch(checkAuth());
  }, [dispatch, isAuthenticated]);

  if (!previewMode && loading) return <Loader fullScreen />;
  return <><Router /><Snackbar /></>;
}

export default React.memo(App);
