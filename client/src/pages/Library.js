import { useEffect, useState } from "react";

function Library() {
  const [coffees, setCoffees] = useState([]);

  const fetchCoffees = () => {
    fetch("http://localhost:4000/coffees")
      .then((res) => res.json())
      .then((data) => setCoffees(data));
  };

  useEffect(() => {
    fetchCoffees();
  }, []);

  const handleDelete = async (id) => {
    await fetch(`http://localhost:4000/coffees/${id}`, {
      method: "DELETE",
    });

    fetchCoffees(); // recargar lista
  };

  return (
    <div className="container">
      <h2>Your Coffee Library</h2>

      {coffees.length === 0 && <p>No coffees yet ☕</p>}

      {coffees.map((coffee) => (
        <div className="card" key={coffee.id}>
          <h3>{coffee.name}</h3>
          <p>{coffee.description}</p>

          <strong className="rating">
            Rating: {coffee.rating}/5
          </strong>

          <button
            className="delete-btn"
            onClick={() => handleDelete(coffee.id)}
          >
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}

export default Library;