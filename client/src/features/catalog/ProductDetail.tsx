import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import type { Product } from "../../app/models/Product";

import Grid from "@mui/material/Grid";
import {
  Button,
  Divider,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableRow,
  TextField,
  Typography,
} from "@mui/material";
import { useFetchProductDetailsQuery } from "./catalogApi";

export default function ProductDetail() {
  const { id } = useParams();

  const {data:product,isLoading,isError} = useFetchProductDetailsQuery(id ? +id : 0);
  
  // const [product, setProduct] = useState<Product | null>(null);
  // const [loading, setLoading] = useState(true);

  // useEffect(() => {
  //   fetch(`http://localhost:5140/api/products/${id}`)
  //     .then((response) => {
  //       if (!response.ok) {
  //         throw new Error("Failed to fetch product");
  //       }
  //       return response.json();
  //     })
  //     .then((data) => setProduct(data))
  //     .catch((error) => console.error("Error fetching product:", error))
  //     .finally(() => setLoading(false));
  // }, [id]);

  // if (isLoading) {
  //   return <Typography>Loading product...</Typography>;
  // }

  // if (!product) {
  //   return <Typography>Product not found</Typography>;
  // }

  if(isLoading) return <div>Loading product...</div>
  if(isError) return <div>Unable to load this product. Check that the API is running and try again.</div>
  if(!product) return <div>Product not found.</div>
  const productDetails = [
    { label: "Name", value: product.name },
    { label: "Description", value: product.description },
    { label: "Type", value: product.type },

    { label: "Brand", value: product.brand },

    { label: "Quantity in stock", value: product.quantityInStock },
  ];
  return (
    <Grid container spacing={6} sx={{ mx: "auto" }}>
      <Grid size={6}>
        <img
          src={product.pictureUrl}
          alt={product.name}
          style={{ width: "100%" }}
        />
      </Grid>

      <Grid size={6}>
        <Typography variant="h3">{product.name}</Typography>

        <Divider sx={{ mb: 2 }} />

        <Typography variant="h4" color="secondary">
          ${(product.price / 100).toFixed(2)}
        </Typography>

        <TableContainer>
          <Table sx={{
         '& td': { fontSize: '1rem' }
          }}>
            <TableBody>
              {productDetails.map((detail,index) => (
              <TableRow key={index}>
                <TableCell sx={{ fontWeight: "bold" }}>{detail.label}</TableCell>
                <TableCell>{detail.value}</TableCell>


              </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>

        <Grid container spacing={2} sx={{ mt: 3 }}>
          <Grid size={6}>
            <TextField
              variant="outlined"
              label="Quantity in basket"
              fullWidth
              type="number"
              defaultValue={1}
            />
          </Grid>

          <Grid size={6}>
            <Button 
             sx = {{height: '55px'}} color="primary" size="large" variant="contained" fullWidth>
              Add to Basket
            </Button>
          </Grid>
        </Grid>
      </Grid>
    </Grid>
  );
}
