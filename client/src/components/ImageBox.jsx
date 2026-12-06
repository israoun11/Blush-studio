// Adds Cloudinary automatic format/quality to delivered images
function optimise(url) {
  return url.includes('/upload/') ? url.replace('/upload/', '/upload/f_auto,q_auto/') : url;
}

export default function ImageBox({ image, alt = '', className = '', eager = false }) {
  return (
    <div className={`image-box ${className}`}>
      {image?.url ? (
        <img src={optimise(image.url)} alt={alt} loading={eager ? 'eager' : 'lazy'} decoding="async" />
      ) : (
        <span className="image-empty" aria-hidden="true" />
      )}
    </div>
  );
}
