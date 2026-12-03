function Gallery() {

  const images = [
    "photo-1513201099705-a9746e1e201f",
    "photo-1490750967868-88aa4486c946",
    "photo-1549465220-1a8b9238cd48",
    "photo-1513475382585-d06e58bcb0e0",
    "photo-1512909006721-3d6018887383",
    "photo-1513883049090-d0b7439799bf"
  ];

  return (
    <>
      <div className="page-title">
        <h1>Our Gallery</h1>
        <p>Beautiful Gifts Collection</p>
      </div>

      <div className="container py-5">

        <div className="row g-4">

          {images.map((image, index) => (
            <div className="col-md-4" key={index}>

              <img
                src={`https://images.unsplash.com/${image}?w=600`}
                className="img-fluid rounded shadow gallery-img"
                alt={`Gift gallery ${index + 1}`}
              />

            </div>
          ))}

        </div>

      </div>
    </>
  );
}

export default Gallery;