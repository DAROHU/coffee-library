import { useState } from "react";

function CreateCoffee() {
  const [form, setForm] = useState({
    name: "",
    description: "",
    rating: 1,
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    await fetch("http://localhost:4000/coffees", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(form),
    });

    alert("Coffee added!");
    setForm({ name: "", description: "", rating: 1 });
  };

  return (
    <div className="container">
      <h2>Add a new coffee</h2>

      <form className="form" onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Coffee name"
          value={form.name}
          onChange={handleChange}
          required
        />

        <textarea
          name="description"
          placeholder="Description"
          value={form.description}
          onChange={handleChange}
          required
        />

        <input
          type="number"
          name="rating"
          min="1"
          max="5"
          value={form.rating}
          onChange={handleChange}
        />

        <button type="submit">Add Coffee</button>
      </form>
    </div>
  );
}

export default CreateCoffee;