import CarItem from "../components/CarItem";

function CarList({ cars = [], deleteCar, updateCar }) {
  if (!cars || cars.length === 0) {
    return (
      <p className="text-center text-gray-500 mt-10">
        Henüz ilan eklenmedi
      </p>
    );
  }

  return (
    <div className="grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {cars.map((car) => (
        <CarItem
          key={car.id}
          car={car}
          deleteCar={deleteCar}
          updateCar={updateCar}
        />
      ))}
    </div>
  );
}
export default CarList;