import Product from "./products/PublicProducts";
import PublicBanner from "./PublicBanner";

export default function HomePage({ products }: any) {
  
  return (
    <main className="min-h-screen bg-[#f1f3f6] dark:bg-zinc-900 text-black dark:text-white ">
      {/* 1. Top Banner Section */}
      <PublicBanner />

      {/* 2. Deals/Categories Section (Optional) */}
      {/* <div className="px-12 py-4 flex gap-4 overflow-x-auto no-scrollbar">
         {['Electronics', 'Fashion', 'Home', 'Beauty'].map(cat => (
           <div key={cat} className="bg-white px-6 py-3 rounded-full shadow-md cursor-pointer border hover:border-[#ff7a00] hover:text-[#2874f0] whitespace-nowrap transition-all font-medium">
             {cat}
           </div>
         ))}
      </div> */}

      {/* 3. Products Section */}

      <Product  data={products} />
      
      {/* 4. Dusra Banner ya Footer */}
      <div className="px-12 py-10">
         <div className="bg-gradient-to-l from-pink-500 to-blue-500 h-32 rounded-xl flex items-center justify-center text-white text-2xl font-black italic">
            SPECIAL FESTIVE OFFER - SHOP NOW!
         </div>
      </div>
    </main>
  );
}