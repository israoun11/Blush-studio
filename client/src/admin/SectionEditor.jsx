import { useState } from 'react';
import { useOutletContext } from 'react-router-dom';
import { api } from '../services/api.js';
import FormFields from './FormFields.jsx';
import ImageField from './ImageField.jsx';
import { saveImage, noImageChange } from './saveImage.js';

// Edit form for a section that exists once: hero, about or general settings.
export default function SectionEditor({ title, endpoint, section, fields, imageField, imageLabel }) {
  const { content, reload } = useOutletContext();
  const data = content[section];

  const [values, setValues] = useState(() => Object.fromEntries(fields.map((f) => [f.name, data[f.name] ?? ''])));
  const [imageState, setImageState] = useState(noImageChange);
  const [status, setStatus] = useState({ type: '', text: '' });
  const [saving, setSaving] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setSaving(true);
    setStatus({ type: '', text: '' });
    try {
      await api.save(`/admin/${endpoint}`, values);
      if (imageField) await saveImage(`/admin/${endpoint}/image`, imageState, Boolean(data[imageField]));
      await reload();
      setImageState(noImageChange);
      setStatus({ type: 'ok', text: 'Changes saved.' });
    } catch (error) {
      setStatus({ type: 'error', text: error.message });
    } finally {
      setSaving(false);
    }
  }

  return (
    <form className="admin-card" onSubmit={handleSubmit}>
      <h1>{title}</h1>
      <FormFields
        fields={fields} values={values} idPrefix={endpoint}
        onChange={(name, value) => setValues((current) => ({ ...current, [name]: value }))}
      />
      {imageField && (
        <ImageField
          label={imageLabel} image={data[imageField]} value={imageState}
          onChange={setImageState} idPrefix={endpoint}
        />
      )}
      <div className="admin-actions">
        <button className="admin-btn admin-btn-primary" type="submit" disabled={saving}>
          {saving ? 'Saving…' : 'Save changes'}
        </button>
        {status.text && (
          <p className={status.type === 'ok' ? 'admin-success' : 'admin-error'} role="status">{status.text}</p>
        )}
      </div>
    </form>
  );
}
