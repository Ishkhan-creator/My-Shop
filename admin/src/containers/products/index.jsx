import { useEffect, useState } from "react";
import axios from "axios";

import {
  Page,
  Main,
  Header,
  Title,
  Right,
  Search,
  AddBtn,
  Stats,
  Card,
  Table,
  Product,
  Delete,
  Modal,
  Box,
  Actions,
  EditBtn
} from "./styled";

/* ===================== PAGE ===================== */

export const Products = () => {
  const [products, setProducts] = useState([]);
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [editingId, setEditingId] = useState(null);

  const [form, setForm] = useState({
    name: "",
    price: "",
    category: "",
    description: "",
    image: null
  });

  /* ===================== FETCH ===================== */

  const fetchProducts = async () => {
    const res = await axios.get(
      "http://localhost:3001/admin/products"
    );

    setProducts(res.data.products);
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  /* ===================== DELETE ===================== */

  const handleDelete = async (id) => {
    await axios.delete(
      `http://localhost:3001/admin/products/${id}`
    );

    fetchProducts();
  };

  /* ===================== INPUT ===================== */

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleImage = (e) => {
    setForm({
      ...form,
      image: e.target.files[0]
    });
  };

  /* ===================== EDIT ===================== */

  const handleEdit = (product) => {
    setEditingId(product._id);

    setForm({
      name: product.name,
      price: product.price,
      category: product.category,
      description: product.description,
      image: null
    });

    setOpen(true);
  };

  /* ===================== CREATE / UPDATE ===================== */

  const handleSubmit = async (e) => {
    e.preventDefault();

    const data = new FormData();

    data.append("name", form.name);
    data.append("price", form.price);
    data.append("category", form.category);
    data.append("description", form.description);

    if (form.image) {
      data.append("image", form.image);
    }

    if (editingId) {
      await axios.put(
        `http://localhost:3001/admin/products/${editingId}`,
        data,
        {
          headers: {
            "Content-Type": "multipart/form-data"
          }
        }
      );
    } else {
      await axios.post(
        "http://localhost:3001/admin/products",
        data,
        {
          headers: {
            "Content-Type": "multipart/form-data"
          }
        }
      );
    }

    setOpen(false);

    setEditingId(null);

    setForm({
      name: "",
      price: "",
      category: "",
      description: "",
      image: null
    });

    fetchProducts();
  };

  /* ===================== FILTER ===================== */

  const filtered = products.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <Page>
      <Main>

        {/* HEADER */}

        <Header>
          <Title>Products</Title>

          <Right>
            <Search
              placeholder="Search..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

            <AddBtn
              onClick={() => {
                setEditingId(null);

                setForm({
                  name: "",
                  price: "",
                  category: "",
                  description: "",
                  image: null
                });

                setOpen(true);
              }}
            >
              + Add Product
            </AddBtn>
          </Right>
        </Header>

        {/* STATS */}

        <Stats>
          <Card>
            <h4>Total Products</h4>
            <h2>{products.length}</h2>
          </Card>

          <Card>
            <h4>Active</h4>
            <h2>{products.length}</h2>
          </Card>

          <Card>
            <h4>Categories</h4>

            <h2>
              {
                [...new Set(
                  products.map((p) => p.category)
                )].length
              }
            </h2>
          </Card>
        </Stats>

        {/* TABLE */}

        <Table>
          <thead>
            <tr>
              <th>Product</th>
              <th>Category</th>
              <th>Price</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {filtered.map((p) => (
              <tr key={p._id}>
                <td>
                  <Product>
                    <img src={p.image} alt={p.name} />

                    {p.name}
                  </Product>
                </td>

                <td>{p.category}</td>

                <td>${p.price}</td>

                <td>
                  <Actions>
                    <EditBtn
                      onClick={() => handleEdit(p)}
                    >
                      Edit
                    </EditBtn>

                    <Delete
                      onClick={() =>
                        handleDelete(p._id)
                      }
                    >
                      Delete
                    </Delete>
                  </Actions>
                </td>
              </tr>
            ))}
          </tbody>
        </Table>

        {/* MODAL */}

        {open && (
          <Modal>
            <Box>
              <h2>
                {editingId
                  ? "Edit Product"
                  : "Create Product"}
              </h2>

              <form onSubmit={handleSubmit}>

                <input
                  name="name"
                  placeholder="Name"
                  value={form.name}
                  onChange={handleChange}
                />

                <input
                  name="price"
                  placeholder="Price"
                  type="number"
                  value={form.price}
                  onChange={handleChange}
                />

                <input
                  name="category"
                  placeholder="Category"
                  value={form.category}
                  onChange={handleChange}
                />

                <textarea
                  name="description"
                  placeholder="Description"
                  value={form.description}
                  onChange={handleChange}
                />

                <input
                  type="file"
                  onChange={handleImage}
                />

                <button type="submit">
                  {editingId
                    ? "Update Product"
                    : "Save Product"}
                </button>

              </form>
            </Box>
          </Modal>
        )}

      </Main>
    </Page>
  );
};