import { Link, useParams, useNavigate } from "react-router-dom";
import PageHeader from "../../components/page-header/page-header";
import ProductForm from "../../components/product-form/product-form";
import { useProduct, useUpdateProduct } from "@/hook/products/use-edit-product";

function EditProductPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const { data: product, isPending: isLoadingProduct } = useProduct(id);

  const { mutate: updateProduct, isPending: isUpdating } = useUpdateProduct();


 const handleUpdate = (productData) => {
    const formattedData = {
      ...productData,
      price: Number(productData.price),
      categoryId: Number(productData.categoryId),
    };

    updateProduct(
      { id, productData: formattedData },
      {
        onSuccess: () => {
          navigate("/products");
        },
      }
    );
  };

  if (isLoadingProduct) {
    return <p className="p-6">Loading product data...</p>;
  }

  return (
    <section>
      <PageHeader
        eyebrow="Products"
        title="Edit Product"
        description={`Editing Product #${id}`}
        action={
          <Link className="button button-light link-button" to="/products">
            Back
          </Link>
        }
      />

      <ProductForm
        title="Update Product"
        submitText={isUpdating ? "Updating..." : "Update Product"}
        initialData={product}
        onSubmit={handleUpdate}  />
    </section>
  );
}

export default EditProductPage;
