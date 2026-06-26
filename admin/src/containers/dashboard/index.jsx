import { useEffect, useState } from "react";
import axios from "axios";
import {
  Page,
  TopBar,
  TopStatsGrid,
  StatBox,
  StatusRibbonGrid,
  RibbonCard,
  SplitSection,
  ContentBlock,
  MediaListItem,
  OrderListItem,
  Badge,
  InfoGrid,
  InfoCard
} from "./styled";

export const Dashboard = () => {
  const [users, setUsers] = useState([]);
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [usersRes, productsRes, ordersRes] = await Promise.all([
          axios.get("http://localhost:3001/admin/users"),
          axios.get("http://localhost:3001/admin/products"),
          axios.get("http://localhost:3001/checkout/allorders")
        ]);
        console.log(ordersRes.data.orders);
        
        setUsers(usersRes.data.users || []);
        setProducts(productsRes.data.products || []);
        setOrders(ordersRes.data.orders || [])
      } catch (err) {
        console.error("Dashboard load error:", err.message);
      }
    };

    fetchData();
  }, []);

  // ===================== STATS (REAL 0 SAFE) =====================

  const totalProductsCount = products?.length || 0;
  const totalCustomersCount = users?.length || 0;
  const totalOrdersCount = orders?.length || 0;

  // ⚠️ IMPORTANT: you don't have orders system yet → keep 0
  const pendingOrdersCount = 0;
  const shippedOrdersCount = 0;
  const deliveredOrdersCount = 0;
  const cancelledOrdersCount = 0;

  const activeCustomersCount =
    users?.filter((u) => u?.status === "active")?.length || 0;

  return (
    <Page>
      {/* TOP BAR */}
      <TopBar>
        <div className="nav-title">
          <span>🛍️</span> Shop Admin Dashboard
        </div>
      </TopBar>

      {/* ===================== TOP STATS ===================== */}
      <TopStatsGrid>
        <StatBox>
          <div className="metrics">
            <span>Total Revenue</span>
            <h2>$0.00</h2>
            <p className="green">No sales yet</p>
          </div>
          <div className="icon-holder green-bg">💰</div>
        </StatBox>

        <StatBox>
          <div className="metrics">
            <span>Active Products</span>
            <h2>{totalProductsCount}</h2>
            <p className="blue">Live inventory</p>
          </div>
          <div className="icon-holder indigo-bg">📦</div>
        </StatBox>

        <StatBox>
          <div className="metrics">
            <span>Total Customers</span>
            <h2>{totalCustomersCount}</h2>
            <p className="green">{activeCustomersCount} active users</p>
          </div>
          <div className="icon-holder blue-bg">👥</div>
        </StatBox>

        <StatBox>
          <div className="metrics">
            <span>Orders</span>
            <h2>{totalOrdersCount}</h2>
            <p className="green">No orders yet</p>
          </div>
          <div className="icon-holder amber-bg">🛒</div>
        </StatBox>
      </TopStatsGrid>

      {/* ===================== ORDERS RIBBON ===================== */}
      <StatusRibbonGrid>
        <RibbonCard $type="processing">
          <div className="label-group">⏳ Processing</div>
          <div className="count">{pendingOrdersCount}</div>
        </RibbonCard>

        <RibbonCard $type="shipped">
          <div className="label-group">🚚 Shipped</div>
          <div className="count">{shippedOrdersCount}</div>
        </RibbonCard>

        <RibbonCard $type="delivered">
          <div className="label-group">✅ Delivered</div>
          <div className="count">{deliveredOrdersCount}</div>
        </RibbonCard>

        <RibbonCard $type="cancelled">
          <div className="label-group">❌ Cancelled</div>
          <div className="count">{cancelledOrdersCount}</div>
        </RibbonCard>
      </StatusRibbonGrid>

      {/* ===================== PRODUCTS + USERS ===================== */}
      <SplitSection>
        {/* PRODUCTS */}
        <ContentBlock>
          <div className="block-header">
            <h3>Recent Products</h3>
          </div>

          {products.length === 0 ? (
            <p style={{ color: "#94a3b8" }}>No products yet</p>
          ) : (
            products.slice(0, 5).map((p) => (
              <MediaListItem key={p._id}>
                <div className="item-thumb">📦</div>
                <div className="text-meta">
                  <span>{p.name}</span>
                  <small>{p.category}</small>
                </div>
                <div className="price-tag">${p.price}</div>
              </MediaListItem>
            ))
          )}
        </ContentBlock>

        {/* USERS */}
        <ContentBlock>
          <div className="block-header">
            <h3>Recent Users</h3>
          </div>

          {users.length === 0 ? (
            <p style={{ color: "#94a3b8" }}>No users yet</p>
          ) : (
            users.slice(0, 5).map((u) => (
              <OrderListItem key={u._id}>
                <div className="order-group">
                  <div className="avatar-icon">👤</div>
                  <div className="meta">
                    <span>{u.name}</span>
                    <small>{u.email}</small>
                  </div>
                </div>

                <Badge $status={u.status === "active" ? "paid" : "processing"}>
                  {u.status || "new"}
                </Badge>
              </OrderListItem>
            ))
          )}
        </ContentBlock>
      </SplitSection>

      {/* ===================== INFO ===================== */}
      <ContentBlock>
        <div className="block-header">
          <h3>System Status</h3>
        </div>

        <InfoGrid>
          <InfoCard>
            <h4>Backend API</h4>
            <p>Connected to localhost:3001</p>
            <div className="status-tag">Online</div>
          </InfoCard>

          <InfoCard>
            <h4>Database</h4>
            <p>MongoDB connection active</p>
            <div className="status-tag">Stable</div>
          </InfoCard>
        </InfoGrid>
      </ContentBlock>
    </Page>
  );
};