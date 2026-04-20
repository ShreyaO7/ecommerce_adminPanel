import HomePage from "@/components/user/HomePage";

/** Server Components mein apni API ko call karne ke liye absolute URL chahiye. */
function getAppBaseUrl() {
  const raw =
    process.env.SERVER?.trim() ||
    process.env.NEXT_PUBLIC_APP_URL?.trim() ||
    // "https://ecommerce-admin-panel-jet.vercel.app";
  "http://localhost:3000"
  return raw.replace(/\/$/, "");
}

export const metadata = {
  
}

const HomeRouter = async () => {
  const base = getAppBaseUrl();
  // const productRes = await fetch(`${base}/api/user/product`, {
  const productRes = await fetch(`http://localhost:3000/api/user/product`, {
    cache: "no-store",
  });
  const products = productRes.ok ? await productRes.json() : { products: [] };

  return <HomePage products={products} />;
};

export default HomeRouter;
