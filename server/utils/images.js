import cloudinary from '../config/cloudinary.js';
import { httpError } from './httpError.js';

export function uploadImage(buffer) {
  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      { folder: 'blush', resource_type: 'image' },
      (error, result) => {
        if (error) {
          console.error('Cloudinary upload failed:', error.message);
          return reject(httpError(502, 'Image upload failed. Check the Cloudinary settings.'));
        }
        resolve({ url: result.secure_url, publicId: result.public_id });
      }
    );
    stream.end(buffer);
  });
}

export async function deleteImage(publicId) {
  try {
    await cloudinary.uploader.destroy(publicId, { resource_type: 'image' });
  } catch (error) {
    console.error('Could not delete Cloudinary asset', publicId, error.message);
  }
}

// Uploads the new file, saves it on the document, then removes the previous asset.
export async function replaceImage(doc, field, file) {
  if (!file) throw httpError(400, 'No image file received');
  const previousId = doc[field]?.publicId;
  const uploaded = await uploadImage(file.buffer);
  doc[field] = uploaded;
  try {
    await doc.save();
  } catch (error) {
    await deleteImage(uploaded.publicId);
    throw error;
  }
  if (previousId) await deleteImage(previousId);
  return doc;
}

export async function clearImage(doc, field) {
  const previousId = doc[field]?.publicId;
  doc[field] = undefined;
  await doc.save();
  if (previousId) await deleteImage(previousId);
  return doc;
}
