function PhotoGallery({ photos, title }) {
  return (
    <div className="photo-gallery">
      {photos.map((photo, index) => (
        <img
          className="photo-gallery__image"
          src={photo}
          alt={`${title} รูปที่ ${index + 2}`}
          key={photo}
        />
      ))}
    </div>
  );
}

export default PhotoGallery;
