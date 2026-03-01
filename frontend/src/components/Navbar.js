import { AppBar, Toolbar, Typography, Button, Avatar, Box, useTheme } from "@mui/material";
import { useNavigate, useLocation } from "react-router-dom";
import AccountBalanceWalletIcon from '@mui/icons-material/AccountBalanceWallet';
import PersonIcon from '@mui/icons-material/Person';
import LogoutIcon from '@mui/icons-material/Logout';

function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();
  const theme = useTheme();

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  const isActive = (path) => location.pathname === path;

  return (
    <AppBar 
      position="sticky" 
      elevation={0}
      sx={{
        background: 'linear-gradient(45deg, #1A4D2E 30%, #2E7D32 90%)', // Dark green gradient
        backdropFilter: 'blur(10px)',
        borderBottom: '1px solid rgba(255,215,0,0.3)' // Gold border
      }}
    >
      <Toolbar sx={{ py: 1 }}>
        {/* Logo and Brand */}
        <Box 
          sx={{ 
            display: 'flex', 
            alignItems: 'center', 
            flexGrow: 1,
            cursor: 'pointer'
          }}
          onClick={() => navigate("/dashboard")}
        >
          <Avatar 
            sx={{ 
              bgcolor: '#FFD700', // Gold background
              color: '#1A4D2E', // Dark green for icon
              mr: 2,
              width: 40,
              height: 40,
              transition: 'transform 0.2s',
              '&:hover': {
                transform: 'scale(1.05)'
              }
            }}
          >
            <AccountBalanceWalletIcon />
          </Avatar>
          
          <Typography
            variant="h6"
            sx={{
              fontWeight: 700,
              letterSpacing: '0.5px',
              background: 'linear-gradient(45deg, #FFD700 30%, #F5F5F5 90%)', // Gold to white gradient
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              textShadow: '2px 2px 4px rgba(26,77,46,0.3)' // Dark green-tinted shadow
            }}
          >
            FinanceTracker
          </Typography>
        </Box>

        {/* Navigation Buttons */}
        <Box sx={{ display: 'flex', gap: 2 }}>
          <Button
            color="inherit"
            onClick={() => navigate("/profile")}
            startIcon={<PersonIcon />}
            sx={{
              borderRadius: 2,
              px: 3,
              py: 1,
              position: 'relative',
              color: '#FFFFFF',
              backgroundColor: isActive('/profile') ? 'rgba(255,215,0,0.15)' : 'transparent', // Gold tint when active
              '&:hover': {
                backgroundColor: 'rgba(255,215,0,0.25)', // Gold on hover
                transform: 'translateY(-2px)',
                transition: 'all 0.2s'
              },
              '&::after': isActive('/profile') ? {
                content: '""',
                position: 'absolute',
                bottom: 0,
                left: '20%',
                width: '60%',
                height: '3px',
                backgroundColor: '#FFD700', // Gold underline for active
                borderRadius: '3px 3px 0 0'
              } : {}
            }}
          >
            Profile
          </Button>

          <Button
            color="inherit"
            onClick={logout}
            startIcon={<LogoutIcon />}
            sx={{
              borderRadius: 2,
              px: 3,
              py: 1,
              color: '#FFFFFF',
              backgroundColor: 'rgba(255,215,0,0.1)', // Light gold tint
              border: '1px solid rgba(255,215,0,0.3)',
              '&:hover': {
                backgroundColor: '#8B4513', // Rich brown on hover (complements dark green)
                borderColor: '#FFD700',
                transform: 'translateY(-2px)',
                transition: 'all 0.2s',
                boxShadow: '0 4px 12px rgba(26,77,46,0.4)'
              }
            }}
          >
            Logout
          </Button>
        </Box>
      </Toolbar>
    </AppBar>
  );
}

export default Navbar;