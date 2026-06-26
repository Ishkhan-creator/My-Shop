import { Logo, Menu, MenuItem, Sidebar } from "./styled"

export const Headerr = () => {
    return <Sidebar>
        <Logo>AdminPanel</Logo>

        <Menu>
            <MenuItem active to="/dashboard"> Dashboard</MenuItem>
            <MenuItem to="/users">👤 Users</MenuItem>
            <MenuItem to="/product">👤 Products</MenuItem>
            <MenuItem to="/orders">👤 Orders</MenuItem>
            <MenuItem to="/contact">👤 Contact</MenuItem>
        </Menu>
    </Sidebar>
}