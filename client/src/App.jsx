import { Routes, Route, Link } from 'react-router-dom';
import Home from './pages/Home.jsx';
import Login from './admin/Login.jsx';
import AdminLayout from './admin/AdminLayout.jsx';
import Overview from './admin/Overview.jsx';
import SectionEditor from './admin/SectionEditor.jsx';
import CollectionManager from './admin/CollectionManager.jsx';
import {
  heroFields, aboutFields, settingsFields,
  classFields, classDefaults, testimonialFields, testimonialDefaults, planFields, planDefaults,
} from './admin/config.js';

function NotFound() {
  return (
    <div className="page-state">
      <h1>Page not found</h1>
      <Link className="pill pill-dark" to="/">Back to the website</Link>
    </div>
  );
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/admin/login" element={<Login />} />
      <Route path="/admin" element={<AdminLayout />}>
        <Route index element={<Overview />} />
        <Route
          path="hero"
          element={<SectionEditor title="Hero" endpoint="hero" section="hero" fields={heroFields} imageField="image" imageLabel="Hero image" />}
        />
        <Route
          path="about"
          element={<SectionEditor title="About" endpoint="about" section="about" fields={aboutFields} imageField="image" imageLabel="About image" />}
        />
        <Route
          path="classes"
          element={
            <CollectionManager
              title="Classes" singular="class" endpoint="classes" section="classes"
              fields={classFields} defaults={classDefaults} hasImage
              describe={(item) => item.level}
            />
          }
        />
        <Route
          path="testimonials"
          element={
            <CollectionManager
              title="Testimonials" singular="testimonial" endpoint="testimonials" section="testimonials"
              fields={testimonialFields} defaults={testimonialDefaults}
              describe={(item) => `${'★'.repeat(item.rating)} ${item.review.slice(0, 70)}`}
            />
          }
        />
        <Route
          path="membership"
          element={
            <CollectionManager
              title="Membership plans" singular="plan" endpoint="plans" section="plans"
              fields={planFields} defaults={planDefaults}
              describe={(item) => [item.price, item.featured ? 'Featured' : ''].filter(Boolean).join(' · ')}
            />
          }
        />
        <Route
          path="settings"
          element={<SectionEditor title="General settings" endpoint="settings" section="settings" fields={settingsFields} imageField="logo" imageLabel="Logo (optional, replaces the text wordmark)" />}
        />
      </Route>
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}
