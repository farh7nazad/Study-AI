import React from 'react';
import { Outlet } from 'react-router-dom';
import { Sidebar } from './Sidebar';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

export const Layout = () => {
  return (
    <div style={styles.container}>
      <Sidebar />
      <main style={styles.main}>
        <div style={styles.contentWrapper}>
          <Outlet />
        </div>
      </main>
      <ToastContainer position="bottom-right" theme="dark" />
    </div>
  );
};

const styles = {
  container: {
    display: 'flex',
    minHeight: '100vh',
    width: '100vw',
    backgroundColor: 'var(--bg-primary)'
  },
  main: {
    flex: 1,
    padding: '16px',
    display: 'flex',
    flexDirection: 'column',
    overflowX: 'hidden'
  },
  contentWrapper: {
    flex: 1,
    maxWidth: '1200px',
    margin: '0 auto',
    width: '100%',
    padding: '1rem',
    display: 'flex',
    flexDirection: 'column'
  }
};
