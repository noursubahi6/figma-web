function CategoryForm({
  title,
  submitText,
}) {
  const handleSubmit = (event) => {
    event.preventDefault();
  };

  return (
    <section className="panel form-panel">
      <div className="panel-heading">
        <div>
          <p className="eyebrow">Category Form</p>
          <h3>{title}</h3>
        </div>
      </div>

      <form
        className="crud-form category-form"
        onSubmit={handleSubmit}
      >
        <label className="form-full">
          <span>Category Name</span>
          <input
            name="name"
            placeholder="Living Room"
          />
        </label>

        <label className="form-full">
          <span>Description</span>
          <textarea
            name="description"
            rows="5"
            placeholder="Sofas, chairs and living room furniture"
          />
        </label>

        <div className="form-full form-actions">
          <button className="button button-primary">
            {submitText}
          </button>
        </div>
      </form>
    </section>
  );
}

export default CategoryForm;
