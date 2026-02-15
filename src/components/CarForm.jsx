import { useState } from "react";

function CarForm({ addCar }) {
  const [car, setCar] = useState({
    title: "",
    brand: "",
    year: "",
    price: "",
    image: "",
  });

 const handleImageChange = (e) => {
  const file = e.target.files[0];
  if (!file) return;

  const reader = new FileReader();

  reader.onloadend = () => {
    setCar((prev) => ({
      ...prev,
      image: reader.result,
    }));
  };

  reader.readAsDataURL(file);
};


  const handleSubmit = (e) => {
    e.preventDefault();

    if (!car.title || !car.brand) return;

    addCar(car);

    setCar({
      title: "",
      brand: "",
      year: "",
      price: "",
      image: "",
    });
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white p-4 rounded shadow mb-6"
    >
      <div className="grid grid-cols-2 gap-4">

        <input
          className="border p-2"
          placeholder="İlan Başlığı"
          value={car.title}
          onChange={(e) =>
            setCar({ ...car, title: e.target.value })
          }
        />

        <input
          className="border p-2"
          placeholder="Marka"
          value={car.brand}
          onChange={(e) =>
            setCar({ ...car, brand: e.target.value })
          }
        />

        <input
          className="border p-2"
          type="number"
          placeholder="Yıl"
          value={car.year}
          onChange={(e) =>
            setCar({ ...car, year: e.target.value })
          }
        />

        <input
          className="border p-2"
          type="number"
          placeholder="Fiyat"
          value={car.price}
          onChange={(e) =>
            setCar({ ...car, price: e.target.value })
          }
        />
      </div>

      {/* FOTOĞRAF INPUT */}
      <div className="mt-4">
        <input
          type="file"
          accept="image/*"
          onChange={handleImageChange}
        />
      </div>

      <button className="bg-blue-600 text-white px-4 py-2 mt-4 rounded">
        İlan Ekle
      </button>
    </form>
  );
}
export default CarForm;