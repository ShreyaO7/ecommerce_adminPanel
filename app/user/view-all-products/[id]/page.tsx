import Slug from "@/components/user/products/Slug"

// Next.js 15+ ke liye async function aur Promise use karein
const slugRouter = async ({ params }: { params: Promise<{ slug: string }> }) => {
  const resolvedParams = await params; // Wait for params
  
  return (
    // Slug component ko params pass karein
    <Slug params={{ slug: resolvedParams.slug }} />
  )
}

export default slugRouter