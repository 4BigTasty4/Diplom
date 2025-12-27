import Header from "../components/Header";
import Featured from "../components/Featured";
import { mongooseConnect } from "../lib/mongoose";
import { Product } from "../models/Product";
import NewProducts from "../components/NewProducts";
import ProductCarousel from "../components/ProductCarousel";

export default async function Home() {
  const featuredProductId = process.env.FEATURED_PRODUCT_ID || "69441e79c3cedd6f23dfaf37";
  
  try {
    await mongooseConnect();
    const featuredProduct = featuredProductId ? await Product.findById(featuredProductId) : null;
    const featuredProductData = featuredProduct ? JSON.parse(JSON.stringify(featuredProduct)) : null;
    const newProducts = await Product.find({}, null, {sort: {"_id": -1}, limit: 12});
    const newProductsData = newProducts && newProducts.length > 0 ? JSON.parse(JSON.stringify(newProducts)) : [];

    return (
      <div>
        <Header />
        <ProductCarousel products={newProductsData} />
        <Featured product={featuredProductData} />
        <NewProducts products={newProductsData} />
      </div>
    );
  } catch (error) {
    console.error('Error loading products:', error);
    return (
      <div>
        <Header />
        <ProductCarousel products={[]} />
        <Featured product={null} />
        <NewProducts products={[]} />
      </div>
    );
  }
}
