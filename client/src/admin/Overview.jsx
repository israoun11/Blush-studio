import { Link, useOutletContext } from 'react-router-dom';

export default function Overview() {
  const { content } = useOutletContext();
  const stats = [
    { label: 'Classes', count: content.classes.length, to: '/admin/classes' },
    { label: 'Membership plans', count: content.plans.length, to: '/admin/membership' },
    { label: 'Testimonials', count: content.testimonials.length, to: '/admin/testimonials' },
  ];
  const shortcuts = [
    { label: 'Edit the hero', to: '/admin/hero' },
    { label: 'Edit the about section', to: '/admin/about' },
    { label: 'Update contact details', to: '/admin/settings' },
  ];

  return (
    <div className="admin-card">
      <h1>Overview</h1>
      <div className="admin-stats">
        {stats.map((stat) => (
          <Link key={stat.label} to={stat.to} className="admin-stat">
            <strong>{stat.count}</strong>
            <span>{stat.label}</span>
          </Link>
        ))}
      </div>
      <h2>Shortcuts</h2>
      <ul className="admin-shortcuts">
        {shortcuts.map((shortcut) => (
          <li key={shortcut.to}><Link to={shortcut.to}>{shortcut.label}</Link></li>
        ))}
        <li><a href="/" target="_blank" rel="noopener noreferrer">View the website</a></li>
      </ul>
    </div>
  );
}
