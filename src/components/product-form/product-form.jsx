import React, { useState, useEffect } from 'react';
import useCreateProduct from "../../hook/products/use-create-product";

export default function ProductForm({ title, submitText, initialData = {}, onSubmit }) {
  const createMutation = useCreateProduct();

  const [form, setForm] = useState({
    name: "",
    price: "",
    categoryId: "",
    imageUrl: "",
    description: "",
  });

  useEffect(() => {
    if (initialData && Object.keys(initialData).length > 0) {
      setForm({
        name: initialData.name || "",
        price: initialData.price || "",
        categoryId: initialData.categoryId || "",
        imageUrl: initialData.imageUrl || "",
        description: initialData.description || "",
      });
    }
  }, [initialData]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (onSubmit) {
      onSubmit(form);
    } else {
      createMutation.mutate(form);
    }
  };

  return (
    <section className="panel form-panel">
      <div className="panel-heading">
        <div>
          <p className="eyebrow">Product Form</p>
          <h3>{title}</h3>
        </div>
      </div>

      <form className="crud-form" onSubmit={handleSubmit}>
        <label>
          <span>Product Name</span>
          <input
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="Stylish Soft Chair"
            required
          />
        </label>

        <label>
          <span>Price</span>
          <input
            name="price"
            type="number"
            min="0"
            step="0.01"
            value={form.price}
            onChange={handleChange}
            placeholder="20"
            required
          />
        </label>

        <label>
          <span>Category</span>
          <select
            name="categoryId"
            value={form.categoryId}
            onChange={handleChange}
            required
          >
            <option value="" disabled>
              Select category
            </option>
            <option value="1">Category 1</option>
            <option value="2">Category 2</option>
          </select>
        </label>

        <label>
          <span>Image URL</span>
          <input
            name="imageUrl"
            value={form.imageUrl}
            onChange={handleChange}
            placeholder="https://..."
          />
        </label>

        <label className="form-full">
          <span>Description</span>
          <textarea
            name="description"
            rows="5"
            value={form.description}
            onChange={handleChange}
            placeholder="Product description..."
          />
        </label>

        <div className="form-full form-actions">
          <button className="button button-primary" type="submit">
            {submitText}
          </button>
        </div>
      </form>
    </section>
  );
}