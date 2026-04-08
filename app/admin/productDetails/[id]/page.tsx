import ProductDetails from "@/components/admin/products/ProductDetails"

const page = async ({ params }: { params: Promise<{ id: string }> }) => {
  const resolvedParams = await params;

  return (
    <ProductDetails id={resolvedParams.id} />
  )
}

export default page
