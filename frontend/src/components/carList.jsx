import CarCard from "./CarCard";

export function CarList({ cars, onDelete, deleting }){
return(
    <div>
        {cars.map(car => (
            <CarCard 
            key={car.id} car={car} onDelete={onDelete} deleting={deleting} />
            ))}
    </div>
);
}

