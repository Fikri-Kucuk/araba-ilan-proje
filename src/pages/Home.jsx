import { useState, useEffect } from "react";
import CarForm from "../components/CarForm";
import CarList from "../components/CarList";

function Home() {

  //LocalStorage'dan başlangıçta veri çek
  const [cars, setCars] = useState(() => {
    const savedCars = localStorage.getItem("cars");
    return savedCars ? JSON.parse(savedCars) : [];
  });

  const [search, setSearch] = useState("");
  const [brandFilter, setBrandFilter] = useState("");

  //Cars değiştiğinde localStorage'a kaydet
  useEffect(() => {
    localStorage.setItem("cars", JSON.stringify(cars));
  }, [cars]);

  const addCar = (car) => {
    const newCar = { ...car, id: Date.now() };
    setCars((prevCars) => [...prevCars, newCar]);
  };

  const deleteCar = (id) => {
    setCars((prevCars) => prevCars.filter((car) => car.id !== id));
  };

  const updateCar = (updatedCar) => {
    setCars((prevCars) =>
      prevCars.map((car) =>
        car.id === updatedCar.id ? updatedCar : car
      )
    );
  };

  //FİLTRELEME
  const filteredCars = cars.filter((car) => {
  const searchTerms = search.toLowerCase().split(" ");

  const matchesSearch = searchTerms.every((term) =>
    car.title.toLowerCase().includes(term) ||
    car.brand.toLowerCase().includes(term) ||
    car.year.toString().includes(term) ||
    car.price.toString().includes(term)
  );

  const matchesBrand = brandFilter
    ? car.brand === brandFilter
    : true;

  return matchesSearch && matchesBrand;
});


  //Unique marka listesi
  const brands = [...new Set(cars.map((car) => car.brand))];

  return (
    <div className="min-h-screen bg-grey-400 p-8">
      <h1 className="text-3xl font-bold text-center mb-8">
        🚗 SatınAlandan.Com 🚗
      </h1>
      <CarForm addCar={addCar} />

      {/* 🔍 ARAMA & FİLTRE */}
      <div className="flex flex-col md:flex-row gap-4 mb-6">
        <input
          type="text"
          placeholder="İlan ara..."
          className="border p-2 rounded-lg flex-1"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          className="border p-2 rounded-lg"
          value={brandFilter}
          onChange={(e) => setBrandFilter(e.target.value)}
        >
          <option value="">Tüm Markalar</option>
          {brands.map((brand, index) => (
            <option key={index} value={brand}>
              {brand}
            </option>
          ))}
        </select>
      </div>

      <CarList
        cars={filteredCars}
        deleteCar={deleteCar}
        updateCar={updateCar}
      />
    </div>
  );
}
export default Home;