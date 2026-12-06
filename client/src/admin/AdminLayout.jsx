import { useEffect, useState } from 'react';
import { NavLink, Navigate, Outlet, useNavigate } from 'react-router-dom';
import { api } from '../services/api.js';
import useContent from '../hooks/useContent.js';

const menu = [
  { label: 'Overview', to: '/admin', end: true },
  { label: 'Hero', to: '/admin/hero' },
  { label: 'About', to: '/admin/about' },
  { label: 'Classes', to: '/admin/classes' },
  { label: 'Testimonials', to: '/admin/testimonials' },
  { label: 'Membership', to: '/admin/membership' },
  { label: 'Settings', to: '/admin/settings' },
];

export default function AdminLayout() {
  const [auth, setAuth] = useState('checking');
  const { content, error, reload } = useContent();
  const navigate = useNavigate();

  useEffect(() => {
    api.me().then(() => setAuth('ok')).catch(() => setAuth('no'));
  }, []);

  async function handleLogout() {
    await api.logout().catch(() => {});
    navigate('/admin/login');
  }

  if (auth === 'checking') return <div className="admin-shell admin-center"><p>Loading…</p></div>;
  if (auth === 'no') return <Navigate to="/admin/login" replace />;

  return (
    <div className="admin-shell admin-layout">
      <aside className="admin-sidebar">
        <p className="admin-brand">{content?.settings.studioName || 'BLUSH'} admin</p>
        <nav aria-label="Admin">
          <ul>
            {menu.map((item) => (
              <li key={item.to}>
                <NavLink to={item.to} end={item.end}>{item.label}</NavLink>
              </li>
            ))}
          </ul>
        </nav>
        <div className="admin-sidebar-footer">
          <a href="/" target="_blank" rel="noopener noreferrer">View website</a>
          <button type="button" onClick={handleLogout}>Sign out</button>
        </div>
      </aside>
      <main className="admin-main">
        {error && (
          <div className="admin-card">
            <p className="admin-error">{error}</p>
            <button className="admin-btn" type="button" onClick={reload}>Try again</button>
          </div>
        )}
        {!error && !content && <p>Loading…</p>}
        {content && <Outlet context={{ content, reload }} />}
      </main>
    </div>
  );
}
