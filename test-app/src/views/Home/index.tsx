import React from "react";
import { Layout, Menu, Input, Carousel, Card, Button, Row, Col, Avatar } from "antd";
import { ShoppingCartOutlined, UserOutlined } from "@ant-design/icons";

const { Header, Content, Footer } = Layout;

// Carousel deals
const deals = [
  { id: 1, name: "iPhone 15 Pro Max", price: "$1200", oldPrice: "$1400", img: "/images/iphone15.jpg" },
  { id: 2, name: "Samsung Galaxy S24 Ultra", price: "$1100", oldPrice: "$1300", img: "/images/galaxyS24.jpg" },
  { id: 3, name: "Google Pixel 9", price: "$900", oldPrice: "$1000", img: "/images/pixel9.jpg" },
];

// Categories / Brands
const brands = ["Apple", "Samsung", "Google", "Xiaomi", "OnePlus"];

// Testimonials
const testimonials = [
  { id: 1, name: "John Doe", avatar: "/images/user1.jpg", text: "Great service and fast delivery!" },
  { id: 2, name: "Jane Smith", avatar: "/images/user2.jpg", text: "Best prices and amazing phones!" },
];

const Home = () => {
  return (
    <Layout>


      {/* Hero Carousel */}
      <Content style={{ padding: "80px 50px", background: "#fafafa" }}>
        <h1 style={{ textAlign: "center", fontSize: 48, marginBottom: 40 }}>Hot Deals & Discounts</h1>
        <Carousel autoplay dots style={{ maxWidth: 1200, margin: "0 auto" }}>
          {deals.map((deal) => (
            <div key={deal.id}>
              <Card
                hoverable
                style={{
                  width: "80%",
                  margin: "0 auto",
                  textAlign: "center",
                  borderRadius: 16,
                  boxShadow: "0 8px 16px rgba(0,0,0,0.2)",
                  padding: 30,
                }}
                cover={
                  <img
                    alt={deal.name}
                    src={deal.img}
                    style={{ borderRadius: 16, maxHeight: 400, objectFit: "contain" }}
                  />
                }
              >
                <h2 style={{ fontSize: 32 }}>{deal.name}</h2>
                <p style={{ fontSize: 24, margin: "10px 0" }}>
                  <span style={{ textDecoration: "line-through", marginRight: 20, color: "#888" }}>
                    {deal.oldPrice}
                  </span>
                  <span style={{ color: "red", fontWeight: "bold" }}>{deal.price}</span>
                </p>
                <Button type="primary" size="large" style={{ fontSize: 18 }}>
                  Buy Now
                </Button>
              </Card>
            </div>
          ))}
        </Carousel>

        {/* Brands / Categories */}
        <h2 style={{ marginTop: 80, textAlign: "center" }}>Shop by Brands</h2>
        <Row gutter={[16, 16]} justify="center" style={{ marginTop: 20 }}>
          {brands.map((brand) => (
            <Col key={brand}>
              <Card hoverable style={{ width: 150, textAlign: "center" }}>
                <h3>{brand}</h3>
              </Card>
            </Col>
          ))}
        </Row>

        {/* Testimonials */}
        <h2 style={{ marginTop: 80, textAlign: "center" }}>What Our Customers Say</h2>
        <Row gutter={[16, 16]} justify="center" style={{ marginTop: 20 }}>
          {testimonials.map((t) => (
            <Col key={t.id} xs={24} sm={12} md={8}>
              <Card style={{ textAlign: "center", borderRadius: 16 }}>
                <Avatar size={64} src={t.avatar} icon={<UserOutlined />} />
                <h3 style={{ marginTop: 10 }}>{t.name}</h3>
                <p style={{ fontStyle: "italic" }}>"{t.text}"</p>
              </Card>
            </Col>
          ))}
        </Row>
      </Content>

      {/* Footer */}
      <Footer style={{ textAlign: "center", padding: "50px 0" }}>
        <div>PhoneStore ©2025 Created by Nicat Rzayev</div>
        <div>Follow us: Facebook | Twitter | Instagram</div>
      </Footer>
    </Layout>
  );
};

export default Home;
