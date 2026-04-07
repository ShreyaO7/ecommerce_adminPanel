import HomePage from "@/components/user/HomePage";

/** Server Components mein apni API ko call karne ke liye absolute URL chahiye. */
function getAppBaseUrl() {
  const raw =
    process.env.SERVER?.trim() ||
    process.env.NEXT_PUBLIC_APP_URL?.trim() ||
    "http://localhost:3000";
  return raw.replace(/\/$/, "");
}

const HomeRouter = async () => {
  const base = getAppBaseUrl();
  const productRes = await fetch(`${base}/api/user/product`, {
    cache: "no-store",
  });
  const products = productRes.ok ? await productRes.json() : { products: [] };

  return <HomePage products={products} />;
};

export default HomeRouter;
