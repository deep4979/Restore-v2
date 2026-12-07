import React from 'react'
import type { Product } from '../../app/models/Product';
import { Box } from '@mui/material';
import ProductCard from './ProductCard';

type Props = {
    products: Product[];
}

export default function ProductList({ products }: Props) {
  return (
    <Box sx={{display : 'flex', flexWrap: 'wrap', gap: 3}}>
      {products.map(item => (
        <ProductCard key={item.id} product={item} />
      ))}
    </Box>
  )
}
