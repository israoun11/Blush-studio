import { useState } from 'react';
import { useOutletContext } from 'react-router-dom';
import { api } from '../services/api.js';
import FormFields from './FormFields.jsx';
import ImageField from './ImageField.jsx';
import { saveImage, noImageChange } from './saveImage.js';

// List with add, edit, delete and reorder, used for classes, testimonials and membership plans.
export default function CollectionManager({ title, singular, endpoint, section, fields, defaults, hasImage = false, describe }) {
  const { content, reload } = useOutletContext();
  const items = content[section];

  const [editing, setEditing] = useState(null); // { item, values, imageState }
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });

  function startEditing(item) {
    const values = Object.fromEntries(fields.map((f) => [f.name, item?.[f.name] ?? defaults[f.name]]));
    setEditing({ item, values, imageState: noImageChange });
    setMessage({ type: '', text: '' });
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setSaving(true);
    setMessage({ type: '', text: '' });
    try {
      const saved = editing.item
        ? await api.save(`/admin/${endpoint}/${editing.item._id}`, editing.values)
        : await api.create(`/admin/${endpoint}`, editing.values);
      if (hasImage) {
        await saveImage(`/admin/${endpoint}/${saved._id}/image`, editing.imageState, Boolean(editing.item?.image));
      }
      await reload();
      setEditing(null);
      setMessage({ type: 'ok', text: `The ${singular} was saved.` });
    } catch (error) {
      setMessage({ type: 'error', text: error.message });
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(item) {
    if (!window.confirm(`Delete “${item.name}”? This cannot be undone.`)) return;
    try {
      await api.remove(`/admin/${endpoint}/${item._id}`);
      await reload();
      setMessage({ type: 'ok', text: `The ${singular} was deleted.` });
    } catch (error) {
      setMessage({ type: 'error', text: error.message });
    }
  }

  async function handleMove(index, direction) {
    const ids = items.map((item) => item._id);
    const target = index + direction;
    [ids[index], ids[target]] = [ids[target], ids[index]];
    try {
      await api.save(`/admin/${endpoint}/reorder`, { ids });
      await reload();
    } catch (error) {
      setMessage({ type: 'error', text: error.message });
    }
  }

  if (editing) {
    return (
      <form className="admin-card" onSubmit={handleSubmit}>
        <h1>{editing.item ? `Edit ${singular}` : `New ${singular}`}</h1>
        <FormFields
          fields={fields} values={editing.values} idPrefix={endpoint}
          onChange={(name, value) =>
            setEditing((current) => ({ ...current, values: { ...current.values, [name]: value } }))
          }
        />
        {hasImage && (
          <ImageField
            label="Image" image={editing.item?.image} value={editing.imageState} idPrefix={endpoint}
            onChange={(imageState) => setEditing((current) => ({ ...current, imageState }))}
          />
        )}
        <div className="admin-actions">
          <button className="admin-btn admin-btn-primary" type="submit" disabled={saving}>
            {saving ? 'Saving…' : `Save ${singular}`}
          </button>
          <button className="admin-btn" type="button" onClick={() => setEditing(null)} disabled={saving}>Cancel</button>
          {message.type === 'error' && <p className="admin-error" role="alert">{message.text}</p>}
        </div>
      </form>
    );
  }

  return (
    <div className="admin-card">
      <div className="admin-card-head">
        <h1>{title}</h1>
        <button className="admin-btn admin-btn-primary" type="button" onClick={() => startEditing(null)}>
          Add {singular}
        </button>
      </div>
      {message.text && (
        <p className={message.type === 'ok' ? 'admin-success' : 'admin-error'} role="status">{message.text}</p>
      )}
      {items.length === 0 ? (
        <p className="admin-empty">No {title.toLowerCase()} yet. Add the first one.</p>
      ) : (
        <ul className="admin-list">
          {items.map((item, index) => (
            <li key={item._id} className="admin-row">
              {hasImage && (
                <div className="admin-thumb">{item.image?.url ? <img src={item.image.url} alt="" /> : <span>No image</span>}</div>
              )}
              <div className="admin-row-text">
                <strong>{item.name}</strong>
                <span>{describe(item)}</span>
              </div>
              <div className="admin-row-actions">
                <button className="admin-btn" type="button" aria-label={`Move ${item.name} up`} disabled={index === 0} onClick={() => handleMove(index, -1)}>↑</button>
                <button className="admin-btn" type="button" aria-label={`Move ${item.name} down`} disabled={index === items.length - 1} onClick={() => handleMove(index, 1)}>↓</button>
                <button className="admin-btn" type="button" onClick={() => startEditing(item)}>Edit</button>
                <button className="admin-btn admin-btn-danger" type="button" onClick={() => handleDelete(item)}>Delete</button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
