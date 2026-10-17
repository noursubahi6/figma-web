import { Link } from "react-router-dom";

import PageHeader from "../../components/page-header/page-header";
import ProductForm from "../../components/product-form/product-form";
import useCreateProduct from "@/hook/products/use-create-product";

function AddProductPage() {
  const { mutate, isPending } = useCreateProduct();
  const handleSubmit = (formData) => {
    mutate(formData);
  };
  return (
    <section>
      <PageHeader
        eyebrow="Products"
        title="Add Product"
        description="The form UI is ready. Students will connect POST with React Query."
        action={
          <Link className="button button-light link-button" to="/products">
            Back
          </Link>
        }
      />

      <ProductForm title="Create Product" submitText="Add Product" onSubmit={handleSubmit} isLoading={isPending} />
    </section>
  );
}

export default AddProductPage;
