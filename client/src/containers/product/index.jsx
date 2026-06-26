import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

import {
  MainDiv,
  Welcome,
  Info,
  Brand,
  Model,
  Desc,
  Price,
  SizesTitle,
  Sizes,
  Size,
  ColorsTitle,
  Colors,
  Color,
  Reviews,
  ReviewTitle,
  Review,
  Btn,
  ShoeBox,
  Img,
} from "./styled";

export const Product = () => {
  const { id } = useParams();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await fetch(
          `http://localhost:3001/product/getproducts/${id}`
        );

        const data = await res.json();

        if (data.success) {
          setProduct(data.product);
        }

        setLoading(false);
      } catch (error) {
        console.log(error);
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  if (loading) {
    return (
      <MainDiv>
        <h2 style={{ color: "white", textAlign: "center" }}>
          Loading...
        </h2>
      </MainDiv>
    );
  }

  if (!product) {
    return (
      <MainDiv>
        <h2 style={{ color: "white", textAlign: "center" }}>
          Product not found
        </h2>
      </MainDiv>
    );
  }

  return (
    <MainDiv>
      <Welcome>

        {/* LEFT SIDE */}
        <Info>
          <Brand>{product.brand || "NIKE"}</Brand>

          <Model>{product.name || "Air Max 2024"}</Model>

          <Desc>
            {product.description ||
              "No description available"}
          </Desc>

          <Price>
            {product.price
              ? `${product.price} AMD`
              : "0 AMD"}
          </Price>

          {/* SIZES */}
          <SizesTitle>Available Sizes</SizesTitle>

          <Sizes>
            {(product.sizes || ["38", "39", "40"]).map(
              (size) => (
                <Size key={size}>{size}</Size>
              )
            )}
          </Sizes>

          {/* COLORS */}
          <ColorsTitle>Available Colors</ColorsTitle>

          <Colors>
            {(product.colors || [
              "#d9ff00",
              "red",
              "green",
              "#3c94ff",
              "black",
            ]).map((color, index) => (
              <Color
                key={index}
                style={{ background: color }}
              />
            ))}
          </Colors>

          <Btn>BUY NOW</Btn>

          {/* REVIEWS */}
          <Reviews>
            <ReviewTitle>What customers say</ReviewTitle>

            {(product.reviews || [
              "⭐⭐⭐⭐⭐ Very good product",
              "⭐⭐⭐⭐ Nice quality",
            ]).map((review, index) => (
              <Review key={index}>{review}</Review>
            ))}
          </Reviews>
        </Info>

        {/* RIGHT SIDE */}
        <ShoeBox>
          <Img
            src={product.image || ShoesImage}
            alt={product.name}
          />
        </ShoeBox>

      </Welcome>
    </MainDiv>
  );
};