import ProductList from './ProductList';
import { useFetchProductsQuery } from './catalogApi';

export default function Catalog() {
   const {data,isLoading,isError} = useFetchProductsQuery();

   if(isLoading) return <h3>Loading...</h3>
   if(isError) return <h3>Unable to load products. Check that the API is running and try again.</h3>
   if(!data) return <h3>No products were returned by the API.</h3>
  return (
    <>
      <ProductList products={data} />
  
    </>
  )
}
