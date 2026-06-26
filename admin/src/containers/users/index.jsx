import { useEffect, useState } from "react";
import axios from "axios";
import {
  Page,
  TopBar,
  HeaderSection,
  StatsRowGrid,
  StatBox,
  FilterRow,
  TableContainer,
  MainTable,
  UserProfileItem,
  Badge,
  ActionIcons
} from "./styled";

export const Users = () => {
  const [users, setUsers] = useState([]);
  
  /* Filter UI Controls Hook States */
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("All");

  /* FETCH USERS FROM BACKEND */
  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const res = await axios.get("http://localhost:3001/admin/users");
        setUsers(res.data.users || []);
      } catch (err) {
        console.error("Failed to load backend system user list:", err.message);
      }
    };
    fetchUsers();
  }, []);

  /* RUN DYNAMIC FILTER EVALUATION */
  const filteredUsers = users.filter((user) => {
    const searchString = searchTerm.toLowerCase();
    const matchesSearch = 
      (user.name && user.name.toLowerCase().includes(searchString)) || 
      (user.email && user.email.toLowerCase().includes(searchString)) ||
      (user._id && user._id.toLowerCase().includes(searchString));
      
    const matchesStatus = selectedStatus === "All" || user.status === selectedStatus;

    return matchesSearch && matchesStatus;
  });

  const handleClearFilters = () => {
    setSearchTerm("");
    setSelectedStatus("All");
  };

  /* DATA BOUNDARY VALUES COMPILATION */
  const activeCount = users.filter(u => u.status === "active").length;
  const pendingCount = users.filter(u => u.status === "pending").length;

  return (
    <Page>
      {/* NAVIGATION BAR HEADER BAR */}
      <TopBar>
        <div className="nav-title">
          <span>👤</span> Users Panel
        </div>
        <div className="right-controls">
          <div className="search-wrapper">
            <input 
              type="text" 
              placeholder="Quick tracking..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <span style={{ cursor: "pointer", fontSize: "16px" }}>🔔</span>
        </div>
      </TopBar>

      {/* TEXT TITLE SUMMARY DECK */}
      <HeaderSection>
        <h1>Customer Enrollments</h1>
        <p>{users.length} total shoppers registered in the database system</p>
      </HeaderSection>

      {/* METRIC OVERVIEW CARDS */}
      <StatsRowGrid>
        <StatBox>
          <div className="metrics">
            <span>Total Registered</span>
            <h2>{users.length}</h2>
            <p className="green">All time entries</p>
          </div>
          <div className="icon-holder">👥</div>
        </StatBox>

        <StatBox>
          <div className="metrics">
            <span>Active Customers</span>
            <h2>{activeCount}</h2>
            <p className="green">Verified accounts</p>
          </div>
          <div className="icon-holder">✅</div>
        </StatBox>

        <StatBox>
          <div className="metrics">
            <span>Awaiting Review</span>
            <h2>{pendingCount}</h2>
            <p className="amber">Action requested</p>
          </div>
          <div className="icon-holder">⏳</div>
        </StatBox>

        <StatBox>
          <div className="metrics">
            <span>Suspended</span>
            <h2>0</h2>
            <p style={{ color: "#64748b" }}>Clean standing</p>
          </div>
          <div className="icon-holder">❌</div>
        </StatBox>
      </StatsRowGrid>

      {/* CONTROL FILTERS ROW INTERACTION DECK */}
      <FilterRow>
        <div className="field">
          <label>Search Profiles</label>
          <input 
            type="text" 
            placeholder="Search by name, email, or id..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <div className="field">
          <label>Account Status Selection</label>
          <select value={selectedStatus} onChange={(e) => setSelectedStatus(e.target.value)}>
            <option value="All">All Statuses</option>
            <option value="active">Active</option>
            <option value="pending">Pending</option>
          </select>
        </div>

        <button onClick={handleClearFilters}>Clear Filters</button>
      </FilterRow>

      {/* REWRITTEN CUSTOMER MANAGEMENT DATA TABLE SYSTEM */}
      <TableContainer>
        <MainTable>
          <thead>
            <tr>
              <th>Customer Profile</th>
              <th>Contact Address</th>
              <th>Account Status</th>
              <th>System Role</th>
              <th style={{ textAlign: 'center' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredUsers.length === 0 ? (
              <tr>
                <td colSpan="5" style={{ textAlign: "center", padding: "48px 0", color: "#94a3b8" }}>
                  No customer matching filter configurations discovered.
                </td>
              </tr>
            ) : (
              filteredUsers.map((user) => (
                <tr key={user._id}>
                  <td>
                    <UserProfileItem>
                      <div className="avatar">
                        {user.name ? user.name.charAt(0).toUpperCase() : "C"}
                      </div>
                      <div className="details">
                        <span>{user.name || "Anonymous Shopper"}</span>
                        <small>Ref ID: {user._id?.substring(0, 8)}...</small>
                      </div>
                    </UserProfileItem>
                  </td>
                  <td>
                    <div style={{ display: "flex", flexDirection: "column" }}>
                      <span style={{ color: "#334155" }}>📧 {user.email || "no-contact@shop.com"}</span>
                      <small style={{ color: "#94a3b8", marginTop: "4px" }}>📅 Enrolled: May 2026</small>
                    </div>
                  </td>
                  <td>
                    {/* Maps badge styles conditionally into rendering profiles */}
                    <Badge $status={user.status}>{user.status || "unverified"}</Badge>
                  </td>
                  <td>
                    <span style={{ color: "#475569", fontWeight: "500" }}>Customer Platform User</span>
                  </td>
                  <td>
                    <ActionIcons>
                      <span title="View Details">👁️</span>
                      <span title="Edit Profile">✏️</span>
                      <span className="delete" title="Remove Entry">🗑️</span>
                    </ActionIcons>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </MainTable>
      </TableContainer>
    </Page>
  );
};