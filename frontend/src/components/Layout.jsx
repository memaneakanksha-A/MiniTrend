import React, { useState, useContext } from 'react';
import { 
  Box, Drawer, AppBar, Toolbar, List, Typography, Divider, IconButton, 
  ListItem, ListItemButton, ListItemIcon, ListItemText, Avatar 
} from '@mui/material';
import { 
  Menu as MenuIcon, Home, BarChart, Settings, Info, 
  ContactMail, Brightness4, Brightness7, Logout as LogoutIcon 
} from '@mui/icons-material';
import { useNavigate, useLocation } from 'react-router-dom';
import { ColorModeContext } from '../context/ThemeContext';

const drawerWidth = 240;

export default function Layout({ children }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { toggleColorMode } = useContext(ColorModeContext);
  const navigate = useNavigate();
  const location = useLocation();

  // LocalStorage se user ki details nikalna
  const user = JSON.parse(localStorage.getItem('user'));
  const themeMode = localStorage.getItem('theme') || 'light';

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    alert("Logged out successfully!");
    navigate('/login');
  };

  const menuItems = [
    { text: 'Home', icon: <Home />, path: '/' },
    { text: 'Analytics', icon: <BarChart />, path: '/analytics' },
    { text: 'Settings', icon: <Settings />, path: '/settings' },
    { text: 'About Us', icon: <Info />, path: '/about' },
    { text: 'Contact', icon: <ContactMail />, path: '/contact' },
  ];

  const drawer = (
    <div>
      <Toolbar sx={{ display: 'flex', flexDirection: 'column', py: 2, alignItems: 'center' }}>
        <Avatar
          sx={{ width: 56, height: 56, mb: 1, bgcolor: 'primary.main', fontSize: '1.5rem' }}
        >
          {user && user.name ? user.name[0].toUpperCase() : 'U'}
        </Avatar>
        <Typography variant="subtitle1" fontWeight="bold">
          {user ? user.name : "Guest User"}
        </Typography>
        <Typography variant="caption" color="text.secondary">
          {user ? user.email : "Welcome to MiniTrend"}
        </Typography>
      </Toolbar>
      <Divider />
      <List>
        {menuItems.map((item) => (
          <ListItem key={item.text} disablePadding>
            <ListItemButton 
              onClick={() => { navigate(item.path); setMobileOpen(false); }}
              selected={location.pathname === item.path}
            >
              <ListItemIcon color={location.pathname === item.path ? "primary" : "inherit"}>
                {item.icon}
              </ListItemIcon>
              <ListItemText primary={item.text} />
            </ListItemButton>
          </ListItem>
        ))}
      </List>
      
      {/* Logout Button at the Bottom */}
      {user && (
        <>
          <Divider sx={{ mt: 'auto' }} />
          <List>
            <ListItem disablePadding>
              <ListItemButton onClick={handleLogout} sx={{ color: 'error.main' }}>
                <ListItemIcon><LogoutIcon color="error" /></ListItemIcon>
                <ListItemText primary="Logout" />
              </ListItemButton>
            </ListItem>
          </List>
        </>
      )}
    </div>
  );

  return (
    <Box sx={{ display: 'flex' }}>
      <AppBar position="fixed" sx={{ zIndex: (theme) => theme.zIndex.drawer + 1 }}>
        <Toolbar>
          <IconButton
            color="inherit"
            edge="start"
            onClick={() => setMobileOpen(!mobileOpen)}
            sx={{ mr: 2, display: { sm: 'none' } }}
          >
            <MenuIcon />
          </IconButton>
          <Typography variant="h6" sx={{ flexGrow: 1, fontWeight: 'bold' }}>
            MiniTrend Hub
          </Typography>
          
          {/* Theme Toggle Icon (Auto Updates) */}
          <IconButton color="inherit" onClick={toggleColorMode}>
            {themeMode === 'dark' ? <Brightness7 /> : <Brightness4 />}
          </IconButton>
        </Toolbar>
      </AppBar>

      <Box component="nav" sx={{ width: { sm: drawerWidth }, flexShrink: { sm: 0 } }}>
        <Drawer
          variant="temporary"
          open={mobileOpen}
          onClose={() => setMobileOpen(false)}
          ModalProps={{ keepMounted: true }}
          sx={{
            display: { xs: 'block', sm: 'none' },
            '& .MuiDrawer-paper': { width: drawerWidth },
          }}
        >
          {drawer}
        </Drawer>
        <Drawer
          variant="permanent"
          sx={{
            display: { xs: 'none', sm: 'block' },
            '& .MuiDrawer-paper': { width: drawerWidth, boxSizing: 'border-box' },
          }}
          open
        >
          {drawer}
        </Drawer>
      </Box>

      <Box
        component="main"
        sx={{
          flexGrow: 1,
          p: 3,
          width: { sm: `calc(100% - ${drawerWidth}px)` },
          minHeight: '100vh',
          display: 'flex',
          flexDirection: 'column',
          mt: 8
        }}
      >
        <Box sx={{ flexGrow: 1 }}>
            {children}
        </Box>
        
        <Box component="footer" sx={{ textAlign: 'center', py: 3, borderTop: '1px solid', borderColor: 'divider', mt: 4 }}>
          <Typography variant="body2" color="text.secondary">
            © 2026 MiniTrend Hub | Powered by MERN Stack
          </Typography>
        </Box>
      </Box>
    </Box>
  );
}