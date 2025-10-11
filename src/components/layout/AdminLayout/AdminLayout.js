import React, { useState } from "react";
import {
    AppBar,
    Box,
    CssBaseline,
    Divider,
    Drawer,
    IconButton,
    List,
    ListItem,
    ListItemButton,
    ListItemIcon,
    ListItemText,
    Toolbar,
    Typography,
} from "@mui/material";

import {
    Menu as MenuIcon,
    Home as HomeIcon,
    Edit as EditIcon,
    Close as CloseIcon,
} from "@mui/icons-material";

import { logout } from '../../../features/auth/authSlice';

import { Link, useHistory } from "react-router-dom";
import { useDispatch, useSelector } from 'react-redux';

const drawerWidth = 240;

const AdminLayout = ({ children }) => {

    const [mobileOpen, setMobileOpen] = useState(false);

    const {user, customer} = useSelector((state) => state.auth);

    const dispatch = useDispatch();
    const history = useHistory();

    const handleDrawerToggle = () => {
        setMobileOpen(!mobileOpen);
    };

    const handleLogout = () => {
        // 1. Despacha a ação de logout
        dispatch(logout());

        // 2. Redireciona para a página de login
        history.push('/');
    };

    const drawer = (
        <div>
            <Toolbar style={{textAlign: 'center'}}>
                <Typography variant="h6" style={{width: '100%'}}>
                    Dashboard
                    <Typography>{customer?.name}</Typography>
                </Typography>
            </Toolbar>
            <Divider />
            <List>

                <ListItem disablePadding>
                    <ListItemButton component={Link} to="/">
                        <ListItemIcon>
                            <HomeIcon />
                        </ListItemIcon>
                        <ListItemText primary="Home" />
                    </ListItemButton>
                </ListItem>

                {/* <ListItem disablePadding>
                    <ListItemButton component={Link} to="/customers">
                        <ListItemIcon>
                            <EditIcon />
                        </ListItemIcon>
                        <ListItemText primary="Customers" />
                    </ListItemButton>
                </ListItem> */}

                <ListItem disablePadding>
                    <ListItemButton component={Link} to="/pages">
                        <ListItemIcon>
                            <EditIcon />
                        </ListItemIcon>
                        <ListItemText primary="Pages" />
                    </ListItemButton>
                </ListItem>

                <ListItem disablePadding>
                    <ListItemButton component={Link} to="/agents">
                        <ListItemIcon>
                            <EditIcon />
                        </ListItemIcon>
                        <ListItemText primary="Agentes" />
                    </ListItemButton>
                </ListItem>

                <ListItem disablePadding>
                    <ListItemButton component={Link} to="/select-customer">
                        <ListItemIcon>
                            <EditIcon />
                        </ListItemIcon>
                        <ListItemText primary="select-customer" />
                    </ListItemButton>
                </ListItem>

 

                <ListItem disablePadding>
                    <ListItemButton onClick={handleLogout}>
                        <ListItemIcon>
                            <CloseIcon />
                        </ListItemIcon>
                        <ListItemText primary="Sair" />
                    </ListItemButton>
                </ListItem>

            </List>
        </div>
    );

    return (
        <Box sx={{ display: "flex" }}>
            <CssBaseline />
            {/* AppBar */}
            <AppBar
                position="fixed"

                sx={{
                    zIndex: 1201,
                    width: { sm: `calc(100% - ${drawerWidth}px)` },
                }}

            >
                <Toolbar>
                    <IconButton
                        color="inherit"
                        edge="start"
                        onClick={handleDrawerToggle}
                        sx={{ mr: 2, display: { sm: "none" } }}
                    >
                        <MenuIcon />
                    </IconButton>
                    <Typography variant="h6" noWrap component="div">
                        Dashboard
                    </Typography>
                </Toolbar>
            </AppBar>

            {/* Drawer Lateral */}
            <Box component="nav" sx={{ width: { sm: drawerWidth }, flexShrink: 0 }}>
                <Drawer
                    variant="temporary"
                    open={mobileOpen}
                    onClose={handleDrawerToggle}
                    ModalProps={{ keepMounted: true }}
                    sx={{
                        display: { xs: "block", sm: "none" },
                        "& .MuiDrawer-paper": { width: drawerWidth },
                    }}
                >
                    {drawer}
                </Drawer>
                <Drawer
                    variant="permanent"
                    sx={{
                        display: { xs: "none", sm: "block" },
                        "& .MuiDrawer-paper": { width: drawerWidth, boxSizing: "border-box" },
                    }}
                    open
                >
                    {drawer}
                </Drawer>
            </Box>

            {/* Conteúdo Principal */}
            <Box
                component="main"
                sx={{
                    flexGrow: 1,
                    width: { sm: `calc(100% - ${drawerWidth}px)` },
                }}
            >
                <Toolbar />
                {/* {user && <Typography>Olá, {user.name}!</Typography>} */}
                {children}

            </Box>
        </Box>
    );
};

export default AdminLayout;
