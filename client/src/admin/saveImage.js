import { api } from '../services/api.js';

// Applies the image choice made in a form: upload a new file, or delete the current one.
export async function saveImage(path, imageState, hadImage) {
  if (imageState.file) await api.uploadImage(path, imageState.file);
  else if (imageState.removed && hadImage) await api.remove(path);
}

export const noImageChange = { file: null, removed: false };
