import { useSearchParams } from "react-router";

// The open product lives in the URL (?product=lr-i2000), so the pop-up can be shared and the Back button closes it
export default function useProductModal() {
  const [searchParams, setSearchParams] = useSearchParams();
  const slug = searchParams.get("product");

  const open = (productSlug) =>
    setSearchParams((params) => {
      params.set("product", productSlug);
      return params;
    });

  const close = () =>
    setSearchParams((params) => {
      params.delete("product");
      return params;
    });

  return { slug, open, close };
}