import React from 'react';
//use json data
// import products from '@/data/toys.json';

import ProductCard from '../cards/ProductCard';
import { getProducts } from '@/actions/server/product';


const Products = async () => {
    const products = (await getProducts()) || [];
  return (
    <div className="mb-10">
        <h2 className="text-center text-4xl font-bold mb-10">Our Products</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {products.slice(0, 6).map((product) => (
                <ProductCard key={product.title} product={product}></ProductCard>
            ))}
        </div> 
    </div>
  );
};

export default Products;