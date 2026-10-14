import {
  Link,
} from "react-router-dom";

import DataTable from "../../components/data-table/data-table";
import EmptyState from "../../components/empty-state/empty-state";
import PageHeader from "../../components/page-header/page-header";
import useCategories from "@/hook/categories/use-categories";

function CategoriesPage() {
const {
  data: categories,
  isPending,
  isError,
    error,
} = useCategories();

  if (isPending) {
    return (
      <p>
        Loading...
      </p>
    );
  }

  if (isError) {
    return (
      <p>
        {error.message}
      </p>
    );
  }

  return (
    <section>
      <PageHeader
        eyebrow="Categories"
        title="Categories"
        description="Categories table UI ready for students to connect with React Query."
        action={
          <Link
            className="button button-primary link-button"
            to="/categories/add"
          >
            Add Category
          </Link>
        }
      />

      <section className="panel">
        <div className="panel-heading">
          <div>
            <p className="eyebrow">Table</p>
            <h3>Categories List</h3>
          </div>

          <span className="count-pill">
            {categories.length}
          </span>
        </div>

        <DataTable
          columns={[
            "Category",
            "Products",
            "Description",
            "Actions",
          ]}
        >
          {categories.map((category) => (
            <tr key={category.id}>
              <td>
                <strong>{category.name}</strong>
                <small className="block-small">
                  #{category.id}
                </small>
              </td>

              <td>
                <span className="badge">
                  {category._count?.products ?? 0}
                </span>
              </td>

              <td className="description-cell">
                {category.description}
              </td>

              <td>
                <div className="action-row">
                  <Link
                    className="button button-light button-sm link-button"
                    to={`/categories/${category.id}/edit`}
                  >
                    Edit
                  </Link>

                  <button
                    className="button button-danger button-sm"
                    type="button"
                  >
                    Delete
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </DataTable>

        {categories.length === 0 && (
          <EmptyState
            title="No categories yet"
            description="Connect GET categories with React Query, then render them here."
          />
        )}
      </section>
    </section>
  );
}

export default CategoriesPage;
