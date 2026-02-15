import { useState, useEffect } from "react";

function CarItem({ car, deleteCar, updateCar }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editedCar, setEditedCar] = useState(car || {});

  // Parent'tan gelen car değişirse senkronize et
  useEffect(() => {
    setEditedCar(car || {});
  }, [car]);

  const handleUpdate = () => {
    if (!editedCar.title || !editedCar.brand) return;

    updateCar({ ...editedCar, id: car.id });
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditedCar(car || {});
    setIsEditing(false);
  };

  if (!car) return null;

  return (
    <div
      className="bg-white rounded-2xl shadow-lg overflow-hidden 
                 hover:shadow-2xl hover:-translate-y-1 
                 transition duration-300"
    >
      {/* FOTOĞRAF */}
      {car.image && (
        <img
          src={car.image}
          alt="Araba"
          className="w-full h-56 object-cover"
        />
      )}

      <div className="p-5">
        {isEditing ? (
          <>
            <input
              className="border w-full p-2 mb-3 rounded-lg"
              value={editedCar.title || ""}
              onChange={(e) =>
                setEditedCar({ ...editedCar, title: e.target.value })
              }
              placeholder="İlan Başlığı"
            />

            <input
              className="border w-full p-2 mb-3 rounded-lg"
              value={editedCar.brand || ""}
              onChange={(e) =>
                setEditedCar({ ...editedCar, brand: e.target.value })
              }
              placeholder="Marka"
            />

            <input
              type="number"
              className="border w-full p-2 mb-3 rounded-lg"
              value={editedCar.year || ""}
              onChange={(e) =>
                setEditedCar({
                  ...editedCar,
                  year: Number(e.target.value),
                })
              }
              placeholder="Yıl"
            />

            <input
              type="number"
              className="border w-full p-2 mb-4 rounded-lg"
              value={editedCar.price || ""}
              onChange={(e) =>
                setEditedCar({
                  ...editedCar,
                  price: Number(e.target.value),
                })
              }
              placeholder="Fiyat"
            />

            <button
              className="w-full bg-green-600 hover:bg-green-700 
                         text-white py-2 rounded-lg transition"
              onClick={handleUpdate}
            >
              Kaydet
            </button>

            <button
              className="w-full mt-2 bg-gray-400 hover:bg-gray-500 
                         text-white py-2 rounded-lg transition"
              onClick={handleCancel}
            >
              Vazgeç
            </button>
          </>
        ) : (
          <>
            <h2 className="text-xl font-bold text-gray-800">
              {car.title}
            </h2>

            <p className="text-gray-600 mt-1">
              {car.brand} • {car.year}
            </p>

            <p className="text-2xl font-bold text-blue-600 mt-3">
              {car.price} ₺
            </p>

            <div className="flex gap-3 mt-5">
              <button
                className="flex-1 bg-yellow-400 hover:bg-yellow-500 
                           text-white py-2 rounded-lg transition 
                           transform hover:scale-105"
                onClick={() => setIsEditing(true)}
              >
                Güncelle
              </button>

              <button
                className="flex-1 bg-red-600 hover:bg-red-700 
                           text-white py-2 rounded-lg transition 
                           transform hover:scale-105"
                onClick={() => deleteCar(car.id)}
              >
                Sil
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
export default CarItem;