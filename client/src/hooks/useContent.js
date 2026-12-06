import { useCallback, useEffect, useState } from 'react';
import { api } from '../services/api.js';

export default function useContent() {
  const [content, setContent] = useState(null);
  const [error, setError] = useState('');

  const load = useCallback(async () => {
    try {
      setError('');
      setContent(await api.getContent());
    } catch (err) {
      setError(err.message);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  return { content, error, reload: load };
}
