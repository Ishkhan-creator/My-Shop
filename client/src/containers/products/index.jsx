import { useEffect, useState } from "react";
import axios from "axios";
import { useLocation } from "react-router-dom";

import {
  Container,
  Sidebar,
  CategoryTitle,
  CategoryItem,
  ProductsGrid,
  Card,
  Img,
  Name,
  Price,
  Btn,
} from "./styled";

export const Productss = () => {
  const location = useLocation();

  const [allProducts, setAllProducts] = useState([]);

  const searchResults = location.state?.results;
  const keyword = location.state?.keyword;

  useEffect(() => {
    axios
      .get("http://localhost:3001/product/getproduct")
      .then((res) => setAllProducts(res.data.products))
      .catch((err) => console.log(err));
  }, []);

  const addToCart = (productId) => {
    const token = localStorage.getItem("token");

    if (!token) {
      alert("Please login first");
      return;
    }

    axios
      .post(
        "http://localhost:3001/cart/addcart",
        { productId },
        { headers: { Authorization: `Bearer ${token}` } }
      )
      .then(() => alert("Added to cart"))
      .catch(() => alert("Error"));
  };

  // ✅ MAIN LOGIC
  let productsToShow = allProducts;

  if (searchResults !== undefined) {
    productsToShow = searchResults;
  }

  const isSearch = searchResults !== undefined;

  return (
    <Container>

      <Sidebar>
        <CategoryTitle>Categories</CategoryTitle>
        <CategoryItem>All Products</CategoryItem>
        <CategoryItem>Shoes</CategoryItem>
        <CategoryItem>Hoodies</CategoryItem>
        <CategoryItem>Headphones</CategoryItem>
        <CategoryItem>Watches</CategoryItem>
      </Sidebar>

      <ProductsGrid>

        {/* SEARCH INFO */}
        {isSearch && (
          <div style={{ color: "white", gridColumn: "1/-1" }}>
            {productsToShow.length === 0
              ? `No results found for "${keyword}"`
              : `Results for "${keyword}"`}
          </div>
        )}

        {productsToShow.map((item) => (
          <Card key={item._id} to={`/product/${item._id}`}
                                  style={{ textDecoration: "none", color: "black" }}
          >

            <Img src={item.image} />

            <Name>{item.name}</Name>

            <Price>{item.price} AMD</Price>

            <Btn
              onClick={(e) => {
                e.preventDefault();
                addToCart(item._id);
              }}
            >
              Add to Cart
            </Btn>

          </Card>
        ))}
      </ProductsGrid>

    </Container>
  );
};