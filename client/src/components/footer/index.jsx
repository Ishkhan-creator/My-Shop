import {
  FooterContainer,
  FooterGrid,
  Column,
  Title,
  LinkItem,
  Bottom,
} from "./styled";

export const Footer = () => {
  return (
    <FooterContainer>

      <FooterGrid>

        <Column>
          <Title>MY SHOP</Title>
          <p>
            Best online store for shoes, clothes and gadgets.
            Fast delivery and secure payments.
          </p>
        </Column>

        <Column>
          <Title>Shop</Title>
          <LinkItem>All Products</LinkItem>
          <LinkItem>Shoes</LinkItem>
          <LinkItem>Hoodies</LinkItem>
          <LinkItem>Accessories</LinkItem>
        </Column>

        <Column>
          <Title>Company</Title>
          <LinkItem>About Us</LinkItem>
          <LinkItem>Contact</LinkItem>
          <LinkItem>Careers</LinkItem>
          <LinkItem>Privacy Policy</LinkItem>
        </Column>

        <Column>
          <Title>Support</Title>
          <LinkItem>Help Center</LinkItem>
          <LinkItem>Shipping</LinkItem>
          <LinkItem>Returns</LinkItem>
          <LinkItem>FAQ</LinkItem>
        </Column>

      </FooterGrid>

      <Bottom>
        © {new Date().getFullYear()} MY SHOP. All rights reserved.
      </Bottom>

    </FooterContainer>
  );
};