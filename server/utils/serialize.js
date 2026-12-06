// Removes internal fields (version key and Cloudinary public ids) before sending data out.
export default function serialize(doc) {
  const data = doc.toObject();
  delete data.__v;
  for (const field of ['image', 'logo']) {
    if (data[field]) delete data[field].publicId;
  }
  return data;
}
