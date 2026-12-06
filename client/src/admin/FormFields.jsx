export default function FormFields({ fields, values, onChange, idPrefix }) {
  return fields.map((field) => {
    const id = `${idPrefix}-${field.name}`;
    const value = values[field.name];

    if (field.type === 'checkbox') {
      return (
        <label key={field.name} className="admin-check">
          <input type="checkbox" checked={Boolean(value)} onChange={(e) => onChange(field.name, e.target.checked)} />
          {field.label}
        </label>
      );
    }

    let control;
    if (field.type === 'textarea') {
      control = (
        <textarea
          id={id} rows={field.rows || 4} maxLength={field.max} required={field.required}
          value={value ?? ''} onChange={(e) => onChange(field.name, e.target.value)}
        />
      );
    } else if (field.type === 'lines') {
      control = (
        <textarea
          id={id} rows={5}
          value={(value || []).join('\n')} onChange={(e) => onChange(field.name, e.target.value.split('\n'))}
        />
      );
    } else if (field.type === 'select') {
      control = (
        <select id={id} value={value ?? ''} onChange={(e) => onChange(field.name, e.target.value)}>
          {field.options.map((option) => <option key={option} value={option}>{option}</option>)}
        </select>
      );
    } else {
      control = (
        <input
          id={id} type={field.type || 'text'} maxLength={field.max} required={field.required}
          value={value ?? ''} onChange={(e) => onChange(field.name, e.target.value)}
        />
      );
    }

    return (
      <div key={field.name} className="admin-field">
        <label htmlFor={id}>{field.label}</label>
        {control}
        {field.hint && <p className="admin-hint">{field.hint}</p>}
      </div>
    );
  });
}
