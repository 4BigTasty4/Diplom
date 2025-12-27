import Header from "@/components/Header";
import { mongooseConnect } from "@/lib/mongoose";
import { Product } from "@/models/Product";
import { Category } from "@/models/Category";
import AllProducts from "@/components/AllProducts";

export default async function ProductsPage() {
  await mongooseConnect();
  const products = await Product.find({}, null, { sort: { '_id': -1 } }).populate('category');
  const productsData = products ? JSON.parse(JSON.stringify(products)) : [];
  const categories = await Category.find().populate("parent").sort({ createdAt: 1 });
  const categoriesData = categories ? JSON.parse(JSON.stringify(categories)) : [];

  return (
    <>
      <Header />
      <AllProducts products={productsData} categories={categoriesData} />
    </>
  );
}