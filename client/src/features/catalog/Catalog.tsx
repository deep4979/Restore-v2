import React, { useEffect, useState } from 'react'
import type { Product } from '../../app/models/Product'
import ProductList from './ProductList';

export default function Catalog() {
    const [products, setProducts] = useState<Product[]>([])
  

    useEffect(() => {
      fetch('http://localhost:5140/api/products')
        .then((response) => response.json())
        .then((data) => setProducts(data))
        .catch((error) => console.error('Error fetching products:', error))
    }, [])
  return (
    <>
      <ProductList products={products} />
  
    </>
  )
}
