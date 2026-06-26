import {
  AboutWrapper,
  Hero,
  Title,
  Subtitle,
  Section,
  Grid,
  Card,
  CardTitle,
} from "./styled";

export const About = () => {
  return (
    <AboutWrapper>

      {/* HERO */}
      <Hero>
        <Title>MY SHOP</Title>
        <Subtitle>
          Premium shopping experience — best products, best prices, fast delivery.
        </Subtitle>
      </Hero>

      {/* STORY */}
      <Section>
        <h2>Our Mission</h2>
        <p>
          We are building a modern e-commerce platform that gives users fast,
          simple and premium shopping experience with trusted products worldwide.
        </p>
      </Section>

      {/* FEATURES */}
      <Section>
        <h2>Why People Love Us</h2>

        <Grid>

          <Card>
            <CardTitle>⚡ Fast Delivery</CardTitle>
            <p>We deliver your orders as fast as possible.</p>
          </Card>

          <Card>
            <CardTitle>💎 Premium Quality</CardTitle>
            <p>Only verified and high-quality products.</p>
          </Card>

          <Card>
            <CardTitle>💰 Best Prices</CardTitle>
            <p>Affordable pricing for everyone.</p>
          </Card>

          <Card>
            <CardTitle>🛡 Secure Shopping</CardTitle>
            <p>Your data and payments are fully protected.</p>
          </Card>

        </Grid>
      </Section>

    </AboutWrapper>
  );
};