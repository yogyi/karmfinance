import type { Metadata } from "next";
import { ProductsView } from "@/components/products-view";

export const metadata: Metadata = {
  title: "Products",
  description:
    "KARM Finance secured products — loan against securities, receivables factoring, mortgage-backed loans and structured credit.",
};

export default function ProductsPage() {
  return <ProductsView />;
}
