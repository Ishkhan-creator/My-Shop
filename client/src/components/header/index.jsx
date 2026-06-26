import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";

import {
    Register, 
    Block,
    Search,
    MyButton,
    MyInp,
    HoPrAbCo,
    H1,
    LoginLink
} from "./styled";

import { SlBasket } from "react-icons/sl";

export const Header = () => {
    const [keyword, setKeyword] = useState("");
    const navigate = useNavigate();

    const handleSearch = async () => {
        if (!keyword.trim()) {
            navigate("/products"); // empty search → show all
            return;
        }

        try {
            const { data } = await axios.get(
                `http://localhost:3001/product/search?keyword=${keyword}`
            );

            navigate("/products", {
                state: {
                    results: data.products,
                    keyword: keyword
                }
            });

        } catch (error) {
            console.log(error);
        }
    };

    const handleKeyDown = (e) => {
        if (e.key === "Enter") {
            handleSearch();
        }
    };

    return (
        <>
            <Register>
                <div>Free delivery over 25000 AMD</div>

                <LoginLink to="/login">
                    Login
                </LoginLink>
            </Register>

            <Search>
                <h2>
                    <Link
                        to="/"
                        style={{ textDecoration: "none", color: "black" }}
                    >
                        MY SHOP
                    </Link>
                </h2>

                <Block>
                    <MyInp
                        placeholder="Search products..."
                        value={keyword}
                        onChange={(e) => setKeyword(e.target.value)}
                        onKeyDown={handleKeyDown}
                    />

                    <MyButton onClick={handleSearch}>
                        Search
                    </MyButton>
                </Block>

                <Block>
                    <SlBasket size={25} />
                    <Link to="/cart"
                                            style={{ textDecoration: "none", color: "black" }}
                    >Cart</Link>
                </Block>
            </Search>

            <HoPrAbCo>
                <H1 to="/">Home</H1>
                <H1 to="/products">Products</H1>
                <H1 to="/about">About</H1>
                <H1 to="/contact">Contact</H1>
            </HoPrAbCo>
        </>
    );
};