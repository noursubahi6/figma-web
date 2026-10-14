import {
  Link,
  useParams,
} from "react-router-dom";

import CategoryForm from "../../components/category-form/category-form";
import PageHeader from "../../components/page-header/page-header";

function EditCategoryPage() {
  const { id } = useParams();

  return (
    <section>
      <PageHeader
        eyebrow="Categories"
        title="Edit Category"
        description={`Category #${id}. The form is intentionally empty so students can connect GET by id + PATCH.`}
        action={
          <Link
            className="button button-light link-button"
            to="/categories"
          >
            Back
          </Link>
        }
      />

      <CategoryForm
        title="Update Category"
        submitText="Update Category"
      />
    </section>
  );
}

export default EditCategoryPage;
