import styled from "styled-components";

/* =========================
   PAGE WRAPPER
========================= */

export const Page = styled.div`
  margin-left: 240px;
  padding: 28px;
  min-height: 100vh;

  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto,
    sans-serif;

  color: #e5e7eb;

  background: radial-gradient(
      circle at top,
      rgba(99, 102, 241, 0.12),
      transparent 40%
    ),
    #0b1220;
`;

/* =========================
   TOP BAR
========================= */

export const TopBar = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;

  padding: 14px 20px;
  margin-bottom: 24px;

  border-radius: 16px;

  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.08);

  backdrop-filter: blur(12px);

  .nav-title {
    font-size: 16px;
    font-weight: 700;
    color: #ffffff;
  }

  .right-controls {
    display: flex;
    gap: 12px;
    align-items: center;

    input {
      width: 240px;
      padding: 10px 14px;

      border-radius: 12px;
      border: 1px solid rgba(255, 255, 255, 0.1);

      background: rgba(255, 255, 255, 0.06);
      color: #fff;

      outline: none;

      transition: 0.2s;

      &:focus {
        border-color: #6366f1;
        box-shadow: 0 0 0 3px rgba(99, 102, 241, 0.2);
      }
    }
  }
`;

/* =========================
   HEADER
========================= */

export const HeaderSection = styled.div`
  margin-bottom: 22px;

  h1 {
    font-size: 30px;
    font-weight: 800;
    margin: 0;
    color: #ffffff;
    letter-spacing: -0.5px;
  }

  p {
    margin-top: 6px;
    color: #9ca3af;
    font-size: 14px;
  }
`;

/* =========================
   STATS GRID
========================= */

export const StatsRowGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16px;

  margin-bottom: 26px;

  @media (max-width: 1100px) {
    grid-template-columns: repeat(2, 1fr);
  }

  @media (max-width: 640px) {
    grid-template-columns: 1fr;
  }
`;

/* =========================
   STAT CARD
========================= */

export const StatBox = styled.div`
  background: rgba(255, 255, 255, 0.06);
  border: 1px solid rgba(255, 255, 255, 0.08);

  border-radius: 18px;
  padding: 18px;

  display: flex;
  justify-content: space-between;
  align-items: center;

  backdrop-filter: blur(10px);

  transition: 0.25s ease;

  &:hover {
    transform: translateY(-4px);
    border-color: rgba(99, 102, 241, 0.5);
    box-shadow: 0 12px 28px rgba(99, 102, 241, 0.18);
  }

  .metrics {
    span {
      font-size: 12px;
      color: #9ca3af;
    }

    h2 {
      margin: 6px 0;
      font-size: 26px;
      font-weight: 800;
      color: #fff;
    }

    p {
      font-size: 12px;
      margin: 0;

      &.green {
        color: #22c55e;
      }

      &.amber {
        color: #f59e0b;
      }

      &.red {
        color: #ef4444;
      }
    }
  }

  .icon-holder {
    width: 46px;
    height: 46px;

    display: flex;
    align-items: center;
    justify-content: center;

    border-radius: 14px;

    background: linear-gradient(135deg, #6366f1, #22c55e);
    color: white;

    font-size: 18px;
  }
`;

/* =========================
   FILTER ROW
========================= */

export const FilterRow = styled.div`
  display: flex;
  gap: 14px;
  align-items: flex-end;

  margin-bottom: 22px;

  padding: 16px;

  border-radius: 16px;

  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.08);

  backdrop-filter: blur(10px);

  .field {
    display: flex;
    flex-direction: column;
    flex: 1;
    gap: 6px;

    label {
      font-size: 12px;
      color: #9ca3af;
      font-weight: 600;
    }

    input,
    select {
      padding: 10px 12px;

      border-radius: 12px;
      border: 1px solid rgba(255, 255, 255, 0.1);

      background: rgba(255, 255, 255, 0.06);
      color: #fff;

      outline: none;

      &:focus {
        border-color: #6366f1;
        box-shadow: 0 0 0 3px rgba(99, 102, 241, 0.15);
      }
    }
  }

  button {
    height: 42px;
    padding: 0 18px;

    border: none;
    border-radius: 12px;

    background: #6366f1;
    color: white;

    font-weight: 600;

    cursor: pointer;

    transition: 0.2s;

    &:hover {
      background: #4f46e5;
    }
  }
`;

/* =========================
   TABLE CONTAINER
========================= */

export const TableContainer = styled.div`
  background: rgba(255, 255, 255, 0.05);

  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 18px;

  overflow: hidden;

  backdrop-filter: blur(10px);
`;

/* =========================
   TABLE
========================= */

export const MainTable = styled.table`
  width: 100%;
  border-collapse: collapse;

  th {
    text-align: left;

    padding: 14px 20px;

    font-size: 12px;
    font-weight: 700;

    color: #9ca3af;

    background: rgba(255, 255, 255, 0.03);
  }

  td {
    padding: 16px 20px;

    color: #e5e7eb;
    font-size: 14px;

    border-top: 1px solid rgba(255, 255, 255, 0.06);
  }

  tr:hover td {
    background: rgba(99, 102, 241, 0.06);
  }
`;

/* =========================
   USER CELL
========================= */

export const UserProfileItem = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;

  .avatar {
    width: 42px;
    height: 42px;

    border-radius: 14px;

    display: flex;
    align-items: center;
    justify-content: center;

    font-weight: 700;

    background: linear-gradient(135deg, #6366f1, #22c55e);
    color: white;
  }

  .details {
    display: flex;
    flex-direction: column;

    span {
      font-weight: 700;
      color: #fff;
    }

    small {
      font-size: 12px;
      color: #9ca3af;
    }
  }
`;

/* =========================
   BADGE
========================= */

export const Badge = styled.span`
  padding: 5px 12px;
  border-radius: 999px;

  font-size: 12px;
  font-weight: 700;

  background: ${({ $status }) =>
    $status === "active"
      ? "rgba(34,197,94,0.15)"
      : $status === "pending"
      ? "rgba(245,158,11,0.15)"
      : "rgba(148,163,184,0.15)"};

  color: ${({ $status }) =>
    $status === "active"
      ? "#22c55e"
      : $status === "pending"
      ? "#f59e0b"
      : "#9ca3af"};
`;

/* =========================
   ACTION ICONS
========================= */

export const ActionIcons = styled.div`
  display: flex;
  gap: 12px;
  justify-content: center;

  color: #9ca3af;

  span {
    cursor: pointer;
    transition: 0.2s;

    &:hover {
      color: #ffffff;
      transform: scale(1.15);
    }

    &.delete:hover {
      color: #ef4444;
    }
  }
`;