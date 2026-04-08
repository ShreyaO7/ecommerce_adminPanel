import Slug from "@/components/user/products/Slug"

const slugRouter = async ({ params }: { params: Promise<{ id: string }> }) => {
  const resolvedParams = await params;

  return (
    <Slug params={{ id: resolvedParams.id }} />
  )
}

export default slugRouter
