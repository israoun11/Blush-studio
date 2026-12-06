import { useEffect, useState } from 'react';

const allowedTypes = ['image/jpeg', 'image/png', 'image/webp'];
const maxSize = 5 * 1024 * 1024;

// Shows the current or newly chosen image. The parent decides when to send it to the server.
export default function ImageField({ label, image, value, onChange, idPrefix }) {
  const [error, setError] = useState('');
  const [previewUrl, setPreviewUrl] = useState('');

  useEffect(() => {
    if (!value.file) {
      setPreviewUrl('');
      return undefined;
    }
    const url = URL.createObjectURL(value.file);
    setPreviewUrl(url);
    return () => URL.revokeObjectURL(url);
  }, [value.file]);

  const currentUrl = !value.removed && image?.url ? image.url : '';
  const shownUrl = previewUrl || currentUrl;

  function handleFile(event) {
    const file = event.target.files[0];
    event.target.value = '';
    if (!file) return;
    if (!allowedTypes.includes(file.type)) return setError('Choose a JPG, PNG or WebP image.');
    if (file.size > maxSize) return setError('The image must be 5 MB or smaller.');
    setError('');
    onChange({ file, removed: false });
  }

  function handleRemove() {
    setError('');
    onChange(value.file ? { file: null, removed: false } : { file: null, removed: true });
  }

  return (
    <div className="admin-field">
      <span className="admin-label">{label}</span>
      <div className="image-field">
        <div className="image-field-preview">
          {shownUrl ? <img src={shownUrl} alt="" /> : <span>No image</span>}
        </div>
        <div className="image-field-actions">
          <label className="admin-btn" htmlFor={`${idPrefix}-file`}>
            {shownUrl ? 'Replace image' : 'Choose image'}
          </label>
          <input id={`${idPrefix}-file`} className="visually-hidden" type="file" accept="image/jpeg,image/png,image/webp" onChange={handleFile} />
          {shownUrl && (
            <button type="button" className="admin-btn admin-btn-danger" onClick={handleRemove}>
              {value.file ? 'Cancel new image' : 'Delete image'}
            </button>
          )}
          {value.removed && image?.url && (
            <button type="button" className="admin-btn" onClick={() => onChange({ file: null, removed: false })}>
              Keep current image
            </button>
          )}
        </div>
      </div>
      <p className="admin-hint">
        JPG, PNG or WebP, up to 5 MB.
        {value.file && ' The new image is uploaded when you save.'}
        {value.removed && ' The image is deleted when you save.'}
      </p>
      {error && <p className="admin-error" role="alert">{error}</p>}
    </div>
  );
}
