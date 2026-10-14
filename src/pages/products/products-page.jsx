import { Link } from "react-router-dom";

import DataTable from "../../components/data-table/data-table";
import EmptyState from "../../components/empty-state/empty-state";
import PageHeader from "../../components/page-header/page-header";
import useProducts from "@/hook/products/use-products";
import useDeleteProduct from "@/hook/products/use-delete-product";

function ProductsPage() {
  // const products = [];
  const { data: products, isPending, isError, error } = useProducts();
  const { mutate: removeProduct } = useDeleteProduct();
  if (isPending) {
    return <p>Loading...</p>;
  }

  if (isError) {
    return <p>{error.message}</p>;
  }

  return (
    <section>
      <PageHeader
        eyebrow="Products"
        title="Products"
        description="Products table UI ready for students to connect with React Query."
        action={
          <Link className="button button-primary link-button" to="/products/add">
            Add Product
          </Link>
        }
      />

      <section className="panel">
        <div className="panel-heading">
          <div>
            <p className="eyebrow">Table</p>
            <h3>Products List</h3>
          </div>

          <span className="count-pill">{products.length}</span>
        </div>

        <DataTable columns={["Product", "Category", "Price", "Actions"]}>
          {products.map((product) => (
            <tr key={product.id}>
              <td>
                <div className="product-cell">
                  <div className="product-thumb">IMG</div>

                  <div>
                    <strong>{product.name}</strong>
                    <small>#{product.id}</small>
                  </div>
                </div>
              </td>

              <td>
                <span className="badge">{product.category?.name}</span>
              </td>

              <td>${product.price}</td>

              <td>
                <div className="action-row">
                  <Link className="button button-light button-sm link-button" to={`/products/${product.id}/edit`}>
                    Edit
                  </Link>

                  <button
                    className="button button-danger button-sm"
                    type="button"
                    onClick={() => removeProduct(product.id)}
                  >
                    Delete
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </DataTable>

        {products.length === 0 && (
          <EmptyState
            title="No products yet"
            description="Connect GET products with React Query, then render them here."
          />
        )}
      </section>
    </section>
  );
}

export default ProductsPage;
