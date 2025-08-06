import { columnProduct } from "@/components/columns/column-product";
import { ProductForm } from "@/components/product/product-form";
import TableWrapper from "@/components/table/wrapper-table";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Skeleton } from "@/components/ui/skeleton";
import { useProducts } from "@/hooks/data";
import { AlertCircleIcon } from "lucide-react";

function ProductPage() {
  const { data, isLoading, error } = useProducts();

  if (isLoading) return <Skeleton className="h-[125px] w-[250px] rounded-xl" />;

  console.error(error);

  if (error)
    return (
      <Alert variant="destructive">
        <AlertCircleIcon />
        <AlertTitle>Error</AlertTitle>
        <AlertDescription>
          <p>Fetching products.</p>
        </AlertDescription>
      </Alert>
    );

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-3">Welcome to Product</h1>
      <TableWrapper
        header="Data Product"
        description="Berikut adalah riwayat product yang tercantum"
        searchBy="name"
        labelSearch="name"
        data={data}
        columns={columnProduct}
      />
    </div>
  );
}

function CreateProductPage() {
  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold">Welcome to Product</h1>
      <ProductForm />
    </div>
  );
}

export { ProductPage, CreateProductPage };
