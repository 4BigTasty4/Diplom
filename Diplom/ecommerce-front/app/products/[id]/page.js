import Header from "../../../components/Header";
import { mongooseConnect } from "../../../lib/mongoose";
import { Product } from "../../../models/Product";
import ProductPageContent from "../../../components/ProductPageContent";

export default async function ProductPage({ params }) {
  const { id } = await params;
  await mongooseConnect();
  const product = await Product.findById(id);
  const productData = product ? JSON.parse(JSON.stringify(product)) : null;

  if (!productData) {
    return (
      <div>
        <Header />
        <div style={{ padding: "100px 20px", textAlign: "center" }}>
          <h1>Product not found</h1>
        </div>
      </div>
    );
  }

  return (
    <>
      <Header />
      <ProductPageContent product={productData} />
    </>
  );
}
