import React, { useEffect, useState } from "react";
import {
  Container,
  Button,
  TextField,
  MenuItem,
  Typography,
  Box,
  Card,
  CardContent,
  Grid,
  Paper,
  IconButton,
  Avatar,
  Alert,
  Snackbar,
  useTheme,
  Fade,
  Collapse,
  CircularProgress,
  Divider,
  Chip,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TablePagination,
  InputAdornment,
  FormControl,
  InputLabel,
  Select,
  Menu,
  Tooltip,
  ButtonGroup,
  Badge,
  createTheme,
  ThemeProvider,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogContentText,
  DialogActions,
  Slide,
  useMediaQuery,
  Drawer,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  BottomNavigation,
  BottomNavigationAction,
  AppBar,
  Toolbar,
  Fab,
  Zoom,
  ToggleButton,
  ToggleButtonGroup,
  FormControlLabel,
  Switch
} from "@mui/material";
import {
  Add as AddIcon,
  Delete as DeleteIcon,
  TrendingUp,
  TrendingDown,
  AccountBalance,
  Logout,
  Category,
  Description,
  AttachMoney,
  CalendarToday,
  ExpandMore,
  ExpandLess,
  Receipt,
  FilterList,
  Search,
  Clear,
  Edit,
  Save,
  Cancel,
  Download,
  Upload,
  Refresh,
  PictureAsPdf,
  TableChart,
  FileDownload,
  DeleteSweep,
  Restore,
  MoreVert,
  Visibility,
  VisibilityOff,
  Close,
  DateRange,
  Today,
  EventNote,
  Menu as MenuIcon,
  Home,
  Settings,
  BarChart,
  FilterAlt,
  Sort,
  Download as DownloadIcon,
  Upload as UploadIcon,
  FileCopy,
  Share,
  Print,
  Dashboard as DashboardIcon,
  List as ListIcon,
  GridView,
  ViewList,
  ViewModule,
  ArrowUpward,
  ArrowDownward,
  SortByAlpha,
  SwapVert,
  PieChart,
  ShowChart,
  Timeline,
  DonutLarge,
  StackedBarChart,
  BubbleChart,
  ScatterPlot,
  Equalizer,
  Analytics,
  Assessment,
  CompareArrows,
  Percent,
  RemoveRedEye,
  Visibility as VisibilityIcon
} from "@mui/icons-material";
import { styled } from "@mui/material/styles";
import API from "../api";
import jsPDF from "jspdf";
import "jspdf-autotable";

// Chart.js imports
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip as ChartTooltip,
  Legend,
  ArcElement,
  PointElement,
  LineElement,
  Filler,
  RadialLinearScale,
  PieController,
  DoughnutController,
  PolarAreaController,
  RadarController,
  BubbleController,
  ScatterController
} from 'chart.js';
import { Bar, Pie, Doughnut, Line, PolarArea, Radar, Bubble, Scatter } from 'react-chartjs-2';

// Register ChartJS components
ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  ChartTooltip,
  Legend,
  ArcElement,
  PointElement,
  LineElement,
  Filler,
  RadialLinearScale,
  PieController,
  DoughnutController,
  PolarAreaController,
  RadarController,
  BubbleController,
  ScatterController
);

// Transition for dialog
const Transition = React.forwardRef(function Transition(props, ref) {
  return <Slide direction="up" ref={ref} {...props} />;
});

// Ethio telecom theme colors
const ethioTelecomTheme = {
  primary: {
    main: '#1B5E20', // Dark green
    light: '#4CAF50', // Light green
    dark: '#0A3B0A', // Darker green
    contrastText: '#FFFFFF'
  },
  secondary: {
    main: '#FFC107', // Amber/Gold
    light: '#FFD54F', // Light amber
    dark: '#FFA000', // Dark amber
    contrastText: '#000000'
  },
  background: {
    default: '#F5F5F5',
    paper: '#FFFFFF',
    gradient: 'linear-gradient(135deg, #1B5E20 0%, #FFC107 50%, #1B5E20 100%)'
  },
  success: {
    main: '#2E7D32', // Green
    light: '#4CAF50',
    dark: '#1B5E20'
  },
  warning: {
    main: '#FFC107', // Gold
    light: '#FFD54F',
    dark: '#FFA000'
  },
  chart: {
    income: '#4CAF50',
    expense: '#FFC107',
    balance: '#2196F3',
    gradientStart: '#1B5E20',
    gradientEnd: '#FFC107',
    colors: [
      '#1B5E20', // Dark Green
      '#4CAF50', // Light Green
      '#FFC107', // Gold
      '#FFD54F', // Light Gold
      '#2196F3', // Blue
      '#9C27B0', // Purple
      '#FF5722', // Orange
      '#E91E63', // Pink
      '#00BCD4', // Cyan
      '#8BC34A', // Light Green 2
    ]
  }
};

// Create custom theme with responsive breakpoints
const ethioTheme = createTheme({
  palette: {
    primary: ethioTelecomTheme.primary,
    secondary: ethioTelecomTheme.secondary,
    background: ethioTelecomTheme.background,
    success: ethioTelecomTheme.success,
    warning: ethioTelecomTheme.warning
  },
  breakpoints: {
    values: {
      xs: 0,
      sm: 600,
      md: 900,
      lg: 1200,
      xl: 1536,
    },
  },
  components: {
    MuiButton: {
      styleOverrides: {
        containedPrimary: {
          background: 'linear-gradient(45deg, #1B5E20 30%, #4CAF50 90%)',
          '&:hover': {
            background: 'linear-gradient(45deg, #4CAF50 30%, #1B5E20 90%)',
          }
        },
        containedSecondary: {
          background: 'linear-gradient(45deg, #FFC107 30%, #FFD54F 90%)',
          color: '#000000',
          '&:hover': {
            background: 'linear-gradient(45deg, #FFD54F 30%, #FFC107 90%)',
          }
        },
        outlinedPrimary: {
          borderColor: '#1B5E20',
          color: '#1B5E20',
          '&:hover': {
            borderColor: '#4CAF50',
            backgroundColor: 'rgba(27, 94, 32, 0.04)',
          }
        }
      }
    },
    MuiChip: {
      styleOverrides: {
        colorSuccess: {
          backgroundColor: '#4CAF20',
          color: '#FFFFFF',
        },
        colorWarning: {
          backgroundColor: '#FFC107',
          color: '#000000',
        }
      }
    },
    MuiTableCell: {
      styleOverrides: {
        head: {
          backgroundColor: '#1B5E20',
          color: '#FFFFFF',
          fontWeight: 600,
        }
      }
    },
    MuiDialog: {
      styleOverrides: {
        paper: {
          borderRadius: 16,
          border: '2px solid #FFC107',
          margin: 16,
          width: 'calc(100% - 32px)',
          maxWidth: '600px',
        }
      }
    },
    MuiDialogTitle: {
      styleOverrides: {
        root: {
          backgroundColor: '#1B5E20',
          color: '#FFFFFF',
          fontWeight: 600,
        }
      }
    },
    MuiContainer: {
      styleOverrides: {
        root: {
          '@media (max-width: 600px)': {
            paddingLeft: 12,
            paddingRight: 12,
          }
        }
      }
    }
  }
});

// ==================== STYLED COMPONENTS ====================

// Base styled components
const StyledCard = styled(Card)(({ theme }) => ({
  height: '100%',
  display: 'flex',
  flexDirection: 'column',
  transition: 'transform 0.3s ease-in-out, box-shadow 0.3s ease-in-out',
  border: '2px solid #FFC107',
  '&:hover': {
    transform: 'translateY(-4px)',
    boxShadow: '0 8px 20px rgba(27, 94, 32, 0.3)',
  },
  [theme.breakpoints.down('sm')]: {
    borderWidth: '1px',
    '&:hover': {
      transform: 'translateY(-2px)',
    },
  },
}));

const SummaryCard = styled(Paper)(({ theme, bgcolor }) => ({
  padding: theme.spacing(2),
  textAlign: 'center',
  background: bgcolor || 'linear-gradient(135deg, #1B5E20 0%, #4CAF50 100%)',
  color: 'white',
  borderRadius: theme.spacing(2),
  transition: 'transform 0.2s',
  border: '2px solid #FFC107',
  '&:hover': {
    transform: 'scale(1.02)',
    boxShadow: '0 8px 20px rgba(255, 193, 7, 0.3)',
  },
  [theme.breakpoints.down('sm')]: {
    padding: theme.spacing(1.5),
    '& .MuiTypography-h4': {
      fontSize: '1.5rem',
    },
    '& .MuiTypography-h6': {
      fontSize: '1rem',
    },
  },
  [theme.breakpoints.down('xs')]: {
    '& .MuiTypography-h4': {
      fontSize: '1.2rem',
    },
  },
}));

const TransactionItem = styled(Paper)(({ theme, type }) => ({
  padding: theme.spacing(2),
  marginBottom: theme.spacing(1),
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  borderLeft: `6px solid ${type === 'income' ? '#1B5E20' : '#FFC107'}`,
  transition: 'all 0.2s',
  '&:hover': {
    backgroundColor: 'rgba(27, 94, 32, 0.05)',
    transform: 'translateX(4px)',
  },
  [theme.breakpoints.down('sm')]: {
    padding: theme.spacing(1.5),
    borderLeftWidth: '4px',
    flexDirection: 'column',
    alignItems: 'flex-start',
    gap: theme.spacing(1),
  },
}));

const AddTransactionButton = styled(Button)(({ theme }) => ({
  padding: theme.spacing(2),
  borderRadius: theme.spacing(2),
  background: 'linear-gradient(45deg, #1B5E20 30%, #FFC107 90%)',
  color: 'white',
  fontSize: '1.1rem',
  fontWeight: 'bold',
  transition: 'all 0.3s',
  border: '1px solid #FFFFFF',
  '&:hover': {
    background: 'linear-gradient(45deg, #FFC107 30%, #1B5E20 90%)',
    transform: 'translateY(-2px)',
    boxShadow: '0 8px 20px rgba(27, 94, 32, 0.4)',
  },
  [theme.breakpoints.down('sm')]: {
    padding: theme.spacing(1.5),
    fontSize: '1rem',
  },
}));

const FormContainer = styled(Box)(({ theme }) => ({
  display: 'flex',
  flexDirection: 'column',
  gap: theme.spacing(2.5),
  marginTop: theme.spacing(2),
}));

const FormField = styled(Box)(({ theme }) => ({
  display: 'flex',
  flexDirection: 'column',
  gap: theme.spacing(1),
}));

const FormLabel = styled(Typography)(({ theme }) => ({
  fontWeight: 600,
  color: '#1B5E20',
  fontSize: '0.9rem',
  display: 'flex',
  alignItems: 'center',
  gap: theme.spacing(1),
}));

const StyledTableCell = styled(TableCell)(({ theme }) => ({
  fontWeight: 600,
  backgroundColor: '#1B5E20',
  color: '#FFFFFF',
  borderBottom: '2px solid #FFC107',
  [theme.breakpoints.down('sm')]: {
    padding: theme.spacing(1),
    fontSize: '0.8rem',
  },
}));

const IncomeCell = styled(Typography)(({ theme }) => ({
  color: '#1B5E20',
  fontWeight: 600,
  [theme.breakpoints.down('sm')]: {
    fontSize: '0.9rem',
  },
}));

const ExpenseCell = styled(Typography)(({ theme }) => ({
  color: '#FFC107',
  fontWeight: 600,
  textShadow: '1px 1px 1px rgba(0,0,0,0.1)',
  [theme.breakpoints.down('sm')]: {
    fontSize: '0.9rem',
  },
}));

const FilterChip = styled(Chip)(({ theme }) => ({
  margin: theme.spacing(0.5),
  backgroundColor: '#FFFFFF',
  border: '1px solid #1B5E20',
  '& .MuiChip-label': {
    color: '#1B5E20',
  },
  '& .MuiChip-deleteIcon': {
    color: '#1B5E20',
  },
  [theme.breakpoints.down('sm')]: {
    height: '28px',
    '& .MuiChip-label': {
      fontSize: '0.75rem',
    },
  },
}));

const ExportMenuButton = styled(Button)(({ theme }) => ({
  borderRadius: theme.spacing(1),
  background: 'linear-gradient(45deg, #FFC107 30%, #1B5E20 90%)',
  color: '#000000',
  border: '1px solid #FFFFFF',
  '&:hover': {
    background: 'linear-gradient(45deg, #1B5E20 30%, #FFC107 90%)',
    color: '#FFFFFF',
  },
  [theme.breakpoints.down('sm')]: {
    minWidth: '40px',
    padding: theme.spacing(1),
  },
}));

const EthioPattern = styled(Box)({
  position: 'relative',
  '&::before': {
    content: '""',
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: 'radial-gradient(circle at 30% 30%, rgba(255, 193, 7, 0.1) 0%, transparent 50%)',
    pointerEvents: 'none',
  },
  '&::after': {
    content: '""',
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: 'radial-gradient(circle at 70% 70%, rgba(27, 94, 32, 0.1) 0%, transparent 50%)',
    pointerEvents: 'none',
  },
});

const ViewDialog = styled(Dialog)(({ theme }) => ({
  '& .MuiDialog-paper': {
    borderRadius: 16,
    border: '2px solid #FFC107',
    minWidth: 400,
    [theme.breakpoints.down('sm')]: {
      minWidth: '90%',
      margin: 16,
    },
  },
}));

const DateRangeDialog = styled(Dialog)(({ theme }) => ({
  '& .MuiDialog-paper': {
    borderRadius: 16,
    border: '2px solid #FFC107',
    minWidth: 500,
    [theme.breakpoints.down('sm')]: {
      minWidth: '90%',
      margin: 16,
    },
  },
}));

const DetailItem = styled(Box)(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  padding: theme.spacing(1.5),
  borderBottom: '1px solid #FFC107',
  '&:last-child': {
    borderBottom: 'none',
  },
  [theme.breakpoints.down('sm')]: {
    flexDirection: 'column',
    alignItems: 'flex-start',
    gap: theme.spacing(0.5),
    padding: theme.spacing(1),
  },
}));

const DetailLabel = styled(Typography)(({ theme }) => ({
  fontWeight: 600,
  color: '#1B5E20',
  minWidth: 120,
  [theme.breakpoints.down('sm')]: {
    minWidth: 'auto',
    fontSize: '0.85rem',
  },
}));

const DetailValue = styled(Typography)(({ theme }) => ({
  color: '#333',
  fontWeight: 500,
  [theme.breakpoints.down('sm')]: {
    fontSize: '0.9rem',
  },
}));

const DateRangeContainer = styled(Box)(({ theme }) => ({
  display: 'flex',
  gap: theme.spacing(2),
  alignItems: 'center',
  marginBottom: theme.spacing(2),
  flexWrap: 'wrap',
  [theme.breakpoints.down('sm')]: {
    gap: theme.spacing(1),
    '& .MuiButton-root': {
      flex: '1 1 auto',
      minWidth: 'calc(50% - 4px)',
    },
  },
}));

const QuickDateButton = styled(Button)(({ theme }) => ({
  borderRadius: theme.spacing(2),
  borderColor: '#1B5E20',
  color: '#1B5E20',
  '&:hover': {
    backgroundColor: 'rgba(27, 94, 32, 0.04)',
    borderColor: '#FFC107',
  },
  [theme.breakpoints.down('sm')]: {
    padding: theme.spacing(0.5, 1),
    fontSize: '0.75rem',
  },
}));

// Mobile Action Button
const MobileFab = styled(Fab)(({ theme }) => ({
  position: 'fixed',
  bottom: theme.spacing(2),
  right: theme.spacing(2),
  zIndex: 1000,
  background: 'linear-gradient(45deg, #1B5E20 30%, #FFC107 90%)',
  color: 'white',
  '&:hover': {
    background: 'linear-gradient(45deg, #FFC107 30%, #1B5E20 90%)',
  },
  [theme.breakpoints.up('md')]: {
    display: 'none',
  },
}));

// Mobile Filter Drawer
const MobileFilterDrawer = styled(Drawer)(({ theme }) => ({
  '& .MuiDrawer-paper': {
    width: '85%',
    maxWidth: 400,
    padding: theme.spacing(2),
    borderTopLeftRadius: 20,
    borderBottomLeftRadius: 20,
  },
}));

// Chart components
const ChartCard = styled(Card)(({ theme }) => ({
  height: '100%',
  display: 'flex',
  flexDirection: 'column',
  transition: 'all 0.3s ease',
  border: '2px solid #FFC107',
  borderRadius: theme.spacing(2),
  overflow: 'hidden',
  '&:hover': {
    transform: 'translateY(-4px)',
    boxShadow: '0 12px 24px rgba(27, 94, 32, 0.2)',
  },
  [theme.breakpoints.down('sm')]: {
    borderRadius: theme.spacing(1.5),
  },
}));

const ChartHeader = styled(Box)(({ theme }) => ({
  padding: theme.spacing(2),
  background: 'linear-gradient(135deg, #1B5E20 0%, #4CAF50 100%)',
  color: 'white',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  [theme.breakpoints.down('sm')]: {
    padding: theme.spacing(1.5),
  },
}));

const ChartContainer = styled(Box)(({ theme }) => ({
  padding: theme.spacing(2),
  height: 300,
  position: 'relative',
  [theme.breakpoints.down('sm')]: {
    height: 250,
    padding: theme.spacing(1),
  },
}));

const CategoryStatsCard = styled(Paper)(({ theme, type }) => ({
  padding: theme.spacing(1.5),
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  borderLeft: `4px solid ${type === 'income' ? '#1B5E20' : '#FFC107'}`,
  marginBottom: theme.spacing(1),
  transition: 'all 0.2s',
  '&:hover': {
    transform: 'translateX(4px)',
    boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
  },
  [theme.breakpoints.down('sm')]: {
    padding: theme.spacing(1),
  },
}));

const ViewToggle = styled(ToggleButtonGroup)(({ theme }) => ({
  marginBottom: theme.spacing(2),
  '& .MuiToggleButton-root': {
    borderColor: '#1B5E20',
    color: '#1B5E20',
    '&.Mui-selected': {
      backgroundColor: '#1B5E20',
      color: '#FFFFFF',
      '&:hover': {
        backgroundColor: '#4CAF50',
      },
    },
    '&:hover': {
      backgroundColor: 'rgba(27, 94, 32, 0.04)',
    },
  },
}));

const ResponsiveTableContainer = styled(TableContainer)(({ theme }) => ({
  overflowX: 'auto',
  '&::-webkit-scrollbar': {
    height: 8,
  },
  '&::-webkit-scrollbar-track': {
    backgroundColor: '#f1f1f1',
    borderRadius: 4,
  },
  '&::-webkit-scrollbar-thumb': {
    backgroundColor: '#1B5E20',
    borderRadius: 4,
    '&:hover': {
      backgroundColor: '#FFC107',
    },
  },
}));

// ==================== DASHBOARD COMPONENT ====================

function Dashboard({ user, setUser }) {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const isTablet = useMediaQuery(theme.breakpoints.between('sm', 'md'));
  const isDesktop = useMediaQuery(theme.breakpoints.up('md'));
  
  // State for transactions and summary
  const [transactions, setTransactions] = useState([]);
  const [summary, setSummary] = useState({
    totalIncome: 0,
    totalExpense: 0,
    balance: 0
  });
  
  // UI state
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });
  const [debugInfo, setDebugInfo] = useState("");
  const [apiError, setApiError] = useState(false);
  
  // Mobile state
  const [mobileMenuAnchor, setMobileMenuAnchor] = useState(null);
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);
  const [mobileActionMenuOpen, setMobileActionMenuOpen] = useState(false);
  
  // Money visibility state
  const [showMoney, setShowMoney] = useState(false);
  const [temporaryMoneyVisibility, setTemporaryMoneyVisibility] = useState({});
  
  // View mode state
  const [viewMode, setViewMode] = useState('table'); // 'table', 'charts', 'split'
  const [chartType, setChartType] = useState('bar'); // 'bar', 'pie', 'doughnut', 'line', 'radar', 'polar'
  const [chartDataView, setChartDataView] = useState('combined'); // 'combined', 'income', 'expense'
  const [showComparison, setShowComparison] = useState(false);
  const [chartAnimation, setChartAnimation] = useState(true);
  
  // Form state
  const [form, setForm] = useState({
    amount: "",
    type: "income",
    category: "",
    description: "",
    date: new Date().toISOString().split('T')[0]
  });

  // Date range filter state
  const [dateRangeDialogOpen, setDateRangeDialogOpen] = useState(false);
  const [dateRange, setDateRange] = useState({
    startDate: '',
    endDate: '',
    preset: 'all'
  });

  // Table state
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(isMobile ? 3 : 5);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterType, setFilterType] = useState("all");
  const [filterCategory, setFilterCategory] = useState("all");
  const [sortBy, setSortBy] = useState("date");
  const [sortOrder, setSortOrder] = useState("desc");
  const [editingId, setEditingId] = useState(null);
  const [editForm, setEditForm] = useState({});
  const [anchorEl, setAnchorEl] = useState(null);
  const [exportAnchorEl, setExportAnchorEl] = useState(null);
  const [dataMenuAnchorEl, setDataMenuAnchorEl] = useState(null);
  
  // View dialog state
  const [viewDialogOpen, setViewDialogOpen] = useState(false);
  const [selectedTransaction, setSelectedTransaction] = useState(null);

  // Update rows per page based on screen size
  useEffect(() => {
    if (isMobile) {
      setRowsPerPage(3);
    } else if (isTablet) {
      setRowsPerPage(4);
    } else {
      setRowsPerPage(5);
    }
  }, [isMobile, isTablet]);

  // Sample data for localStorage
  const SAMPLE_TRANSACTIONS = [
    {
      id: 1,
      amount: 5000,
      type: 'income',
      category: 'Salary',
      description: 'Monthly salary',
      date: '2024-01-15'
    },
    {
      id: 2,
      amount: 150,
      type: 'expense',
      category: 'Food',
      description: 'Grocery shopping',
      date: '2024-01-16'
    },
    {
      id: 3,
      amount: 200,
      type: 'expense',
      category: 'Transport',
      description: 'Monthly bus pass',
      date: '2024-01-17'
    },
    {
      id: 4,
      amount: 1000,
      type: 'income',
      category: 'Freelance',
      description: 'Web development project',
      date: '2024-01-18'
    },
    {
      id: 5,
      amount: 75,
      type: 'expense',
      category: 'Entertainment',
      description: 'Movie tickets',
      date: '2024-01-19'
    },
    {
      id: 6,
      amount: 300,
      type: 'expense',
      category: 'Utilities',
      description: 'Electricity bill',
      date: '2024-01-20'
    },
    {
      id: 7,
      amount: 2000,
      type: 'income',
      category: 'Bonus',
      description: 'Performance bonus',
      date: '2024-01-21'
    },
    {
      id: 8,
      amount: 50,
      type: 'expense',
      category: 'Food',
      description: 'Restaurant dinner',
      date: '2024-01-22'
    },
    {
      id: 9,
      amount: 100,
      type: 'expense',
      category: 'Shopping',
      description: 'New clothes',
      date: '2024-01-23'
    },
    {
      id: 10,
      amount: 120,
      type: 'expense',
      category: 'Health',
      description: 'Pharmacy',
      date: '2024-01-24'
    },
    {
      id: 11,
      amount: 400,
      type: 'income',
      category: 'Investment',
      description: 'Dividend payment',
      date: '2024-01-25'
    },
    {
      id: 12,
      amount: 60,
      type: 'expense',
      category: 'Transport',
      description: 'Taxi fare',
      date: '2024-01-26'
    }
  ];

  // Load data from backend on component mount
  useEffect(() => {
    if (user?.id) {
      loadTransactions();
      loadSummary();
    }
  }, [user]);

  const loadTransactions = async () => {
    setLoading(true);
    try {
      const response = await API.get(`/transactions/${user.id}`);
      if (response.data) {
        setTransactions(response.data);
        setApiError(false);
      }
    } catch (error) {
      console.error("Error loading transactions:", error);
      setApiError(true);
      showSnackbar('Error loading transactions from server', 'error');
      
      // Fallback to localStorage
      loadFromLocalStorage();
    } finally {
      setLoading(false);
    }
  };

  const loadSummary = async () => {
    try {
      const response = await API.get(`/summary/${user.id}`);
      if (response.data) {
        setSummary(response.data);
      }
    } catch (error) {
      console.error("Error loading summary:", error);
    }
  };

  const loadFromLocalStorage = () => {
    try {
      // Get user-specific storage key
      const storageKey = `transactions_${user.id}`;
      const savedTransactions = localStorage.getItem(storageKey);
      
      if (savedTransactions) {
        // Load saved transactions
        const parsedTransactions = JSON.parse(savedTransactions);
        setTransactions(parsedTransactions);
        calculateSummary(parsedTransactions);
        showSnackbar('Data loaded from local storage (fallback)', 'warning');
      } else {
        // Load sample data for new users
        const sampleWithUserIds = SAMPLE_TRANSACTIONS.map(t => ({
          ...t,
          user_id: user.id
        }));
        setTransactions(sampleWithUserIds);
        localStorage.setItem(storageKey, JSON.stringify(sampleWithUserIds));
        calculateSummary(sampleWithUserIds);
        showSnackbar('Sample data loaded', 'info');
      }
    } catch (error) {
      console.error("Error loading from localStorage:", error);
      showSnackbar('Error loading data from local storage', 'error');
    }
  };

  const saveToLocalStorage = (txs) => {
    try {
      const storageKey = `transactions_${user.id}`;
      localStorage.setItem(storageKey, JSON.stringify(txs));
    } catch (error) {
      console.error("Error saving to localStorage:", error);
    }
  };

  const calculateSummary = (txs) => {
    const totalIncome = txs
      .filter(t => t.type === 'income')
      .reduce((sum, t) => sum + parseFloat(t.amount || 0), 0);
    
    const totalExpense = txs
      .filter(t => t.type === 'expense')
      .reduce((sum, t) => sum + parseFloat(t.amount || 0), 0);
    
    setSummary({
      totalIncome,
      totalExpense,
      balance: totalIncome - totalExpense
    });
  };

  // Money visibility functions
  const toggleMoneyVisibility = () => {
    setShowMoney(!showMoney);
  };

  const toggleTransactionMoneyVisibility = (transactionId) => {
    setTemporaryMoneyVisibility(prev => ({
      ...prev,
      [transactionId]: !prev[transactionId]
    }));
  };

  const isMoneyVisibleForTransaction = (transactionId) => {
    return showMoney || temporaryMoneyVisibility[transactionId];
  };

  const formatHiddenCurrency = () => {
    return '****';
  };

  // Chart data preparation functions
  const getCategoryData = () => {
    const categoryMap = new Map();
    
    filteredTransactions.forEach(t => {
      const key = `${t.category}_${t.type}`;
      if (!categoryMap.has(key)) {
        categoryMap.set(key, {
          category: t.category,
          type: t.type,
          total: 0,
          count: 0,
          transactions: []
        });
      }
      const data = categoryMap.get(key);
      data.total += t.amount;
      data.count += 1;
      data.transactions.push(t);
    });
    
    return Array.from(categoryMap.values());
  };

  const getIncomeByCategory = () => {
    const incomeData = {};
    filteredTransactions
      .filter(t => t.type === 'income')
      .forEach(t => {
        incomeData[t.category] = (incomeData[t.category] || 0) + t.amount;
      });
    return incomeData;
  };

  const getExpenseByCategory = () => {
    const expenseData = {};
    filteredTransactions
      .filter(t => t.type === 'expense')
      .forEach(t => {
        expenseData[t.category] = (expenseData[t.category] || 0) + t.amount;
      });
    return expenseData;
  };

  const getCombinedCategoryData = () => {
    const categories = new Set();
    filteredTransactions.forEach(t => categories.add(t.category));
    
    const incomeData = getIncomeByCategory();
    const expenseData = getExpenseByCategory();
    
    return {
      labels: Array.from(categories),
      income: Array.from(categories).map(cat => incomeData[cat] || 0),
      expense: Array.from(categories).map(cat => expenseData[cat] || 0),
    };
  };

  // Chart options
  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    animation: {
      duration: chartAnimation ? 1000 : 0,
    },
    plugins: {
      legend: {
        position: isMobile ? 'bottom' : 'top',
        labels: {
          color: '#1B5E20',
          font: {
            size: isMobile ? 10 : 12,
            weight: 'bold',
          },
          usePointStyle: true,
          pointStyle: 'circle',
        },
      },
      tooltip: {
        backgroundColor: '#1B5E20',
        titleColor: '#FFC107',
        bodyColor: '#FFFFFF',
        borderColor: '#FFC107',
        borderWidth: 2,
        callbacks: {
          label: function(context) {
            let label = context.dataset.label || '';
            if (label) {
              label += ': ';
            }
            if (context.parsed.y !== undefined) {
              label += showMoney ? formatCurrency(context.parsed.y) : formatHiddenCurrency();
            } else if (context.parsed !== undefined) {
              label += showMoney ? formatCurrency(context.parsed) : formatHiddenCurrency();
            }
            return label;
          }
        }
      }
    },
    scales: {
      y: {
        beginAtZero: true,
        grid: {
          color: 'rgba(27, 94, 32, 0.1)',
        },
        ticks: {
          callback: function(value) {
            return showMoney ? formatCurrency(value) : formatHiddenCurrency();
          },
          color: '#1B5E20',
        }
      },
      x: {
        grid: {
          display: false,
        },
        ticks: {
          color: '#1B5E20',
          maxRotation: isMobile ? 45 : 0,
        }
      }
    }
  };

  const pieChartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    animation: {
      duration: chartAnimation ? 1000 : 0,
    },
    plugins: {
      legend: {
        position: isMobile ? 'bottom' : 'right',
        labels: {
          color: '#1B5E20',
          font: {
            size: isMobile ? 10 : 12,
          },
          usePointStyle: true,
          pointStyle: 'circle',
        },
      },
      tooltip: {
        backgroundColor: '#1B5E20',
        titleColor: '#FFC107',
        bodyColor: '#FFFFFF',
        borderColor: '#FFC107',
        borderWidth: 2,
        callbacks: {
          label: function(context) {
            const label = context.label || '';
            const value = context.raw || 0;
            const total = context.dataset.data.reduce((a, b) => a + b, 0);
            const percentage = ((value / total) * 100).toFixed(1);
            const formattedValue = showMoney ? formatCurrency(value) : formatHiddenCurrency();
            return `${label}: ${formattedValue} (${percentage}%)`;
          }
        }
      }
    }
  };

  // Prepare chart data based on current view
  const getChartData = () => {
    const combined = getCombinedCategoryData();
    
    switch(chartDataView) {
      case 'income':
        return {
          labels: combined.labels,
          datasets: [
            {
              label: 'Income',
              data: combined.income,
              backgroundColor: ethioTelecomTheme.chart.colors.map(c => c + '80'),
              borderColor: ethioTelecomTheme.chart.income,
              borderWidth: 2,
            }
          ]
        };
      
      case 'expense':
        return {
          labels: combined.labels,
          datasets: [
            {
              label: 'Expense',
              data: combined.expense,
              backgroundColor: ethioTelecomTheme.chart.colors.map(c => c + '80'),
              borderColor: ethioTelecomTheme.chart.expense,
              borderWidth: 2,
            }
          ]
        };
      
      default:
        return {
          labels: combined.labels,
          datasets: [
            {
              label: 'Income',
              data: combined.income,
              backgroundColor: ethioTelecomTheme.chart.income + '80',
              borderColor: ethioTelecomTheme.chart.income,
              borderWidth: 2,
            },
            {
              label: 'Expense',
              data: combined.expense,
              backgroundColor: ethioTelecomTheme.chart.expense + '80',
              borderColor: ethioTelecomTheme.chart.expense,
              borderWidth: 2,
            }
          ]
        };
    }
  };

  const getPieChartData = () => {
    const data = chartDataView === 'income' ? getIncomeByCategory() : 
                chartDataView === 'expense' ? getExpenseByCategory() : 
                {...getIncomeByCategory(), ...getExpenseByCategory()};
    
    const entries = Object.entries(data);
    return {
      labels: entries.map(([key]) => key),
      datasets: [
        {
          data: entries.map(([, value]) => value),
          backgroundColor: ethioTelecomTheme.chart.colors,
          borderColor: '#FFFFFF',
          borderWidth: 2,
        }
      ]
    };
  };

  const showSnackbar = (message, severity = 'success') => {
    setSnackbar({ open: true, message, severity });
  };

  const handleCloseSnackbar = () => {
    setSnackbar({ ...snackbar, open: false });
  };

  const toggleForm = () => {
    setShowForm(!showForm);
    if (!showForm) {
      setForm({
        amount: "",
        type: "income",
        category: "",
        description: "",
        date: new Date().toISOString().split('T')[0]
      });
    }
  };

  const validateForm = () => {
    if (!form.amount || !form.category || !form.date) {
      showSnackbar('Please fill all required fields (Amount, Category, and Date)', 'error');
      return false;
    }

    const amountNum = parseFloat(form.amount);
    if (isNaN(amountNum) || amountNum <= 0) {
      showSnackbar('Please enter a valid positive amount', 'error');
      return false;
    }

    if (!form.category.trim()) {
      showSnackbar('Please enter a category', 'error');
      return false;
    }

    return true;
  };

  const addTransaction = async () => {
    if (!validateForm()) {
      return;
    }

    if (!user?.id) {
      showSnackbar('User not authenticated. Please login again.', 'error');
      return;
    }

    setSubmitting(true);
    
    try {
      const amountNum = parseFloat(form.amount);
      
      const transactionData = {
        user_id: user.id,
        amount: amountNum,
        type: form.type,
        category: form.category.trim(),
        description: form.description.trim() || null,
        date: form.date
      };

      // Send to backend
      const response = await API.post('/transactions', transactionData);
      
      if (response.data && response.data.id) {
        // Add the new transaction with the ID from backend
        const newTransaction = {
          id: response.data.id,
          ...transactionData
        };

        const updatedTransactions = [...transactions, newTransaction];
        setTransactions(updatedTransactions);
        
        // Update localStorage as backup
        saveToLocalStorage(updatedTransactions);
        
        // Refresh summary
        await loadSummary();
        
        // Reset form
        setForm({
          amount: "",
          type: "income",
          category: "",
          description: "",
          date: new Date().toISOString().split('T')[0]
        });

        showSnackbar('Transaction added successfully!');
        setShowForm(false);
      }
      
    } catch (error) {
      console.error("Error adding transaction:", error);
      
      // Check if it's a network error or server error
      if (error.code === 'ERR_NETWORK') {
        showSnackbar('Cannot connect to server. Please check if backend is running.', 'error');
      } else if (error.response) {
        // Server responded with error
        showSnackbar(error.response.data.message || 'Error adding transaction', 'error');
      } else {
        showSnackbar('Error adding transaction', 'error');
      }
    } finally {
      setSubmitting(false);
    }
  };

  const deleteTransaction = async (id) => {
    try {
      // Send delete request to backend
      await API.delete(`/transactions/${id}`);
      
      // Update local state
      const updatedTransactions = transactions.filter(t => t.id !== id);
      setTransactions(updatedTransactions);
      
      // Update localStorage as backup
      saveToLocalStorage(updatedTransactions);
      
      // Refresh summary
      await loadSummary();
      
      showSnackbar('Transaction deleted successfully!');
    } catch (error) {
      console.error("Error deleting transaction:", error);
      showSnackbar('Error deleting transaction', 'error');
    }
  };

  const startEditing = (transaction) => {
    setEditingId(transaction.id);
    setEditForm({
      amount: transaction.amount,
      type: transaction.type,
      category: transaction.category,
      description: transaction.description || '',
      date: transaction.date
    });
  };

  const cancelEditing = () => {
    setEditingId(null);
    setEditForm({});
  };

  const saveEdit = async (id) => {
    try {
      const amountNum = parseFloat(editForm.amount);
      if (isNaN(amountNum) || amountNum <= 0) {
        showSnackbar('Please enter a valid amount', 'error');
        return;
      }

      const transactionData = {
        amount: amountNum,
        type: editForm.type,
        category: editForm.category.trim(),
        description: editForm.description.trim() || null,
        date: editForm.date
      };

      // Send update to backend
      await API.put(`/transactions/${id}`, transactionData);

      // Update local state
      const updatedTransactions = transactions.map(t => 
        t.id === id ? {
          ...t,
          ...transactionData
        } : t
      );

      setTransactions(updatedTransactions);
      
      // Update localStorage as backup
      saveToLocalStorage(updatedTransactions);
      
      // Refresh summary
      await loadSummary();
      
      setEditingId(null);
      setEditForm({});
      showSnackbar('Transaction updated successfully!');
    } catch (error) {
      console.error("Error updating transaction:", error);
      showSnackbar('Error updating transaction', 'error');
    }
  };

  const exportToCSV = () => {
    try {
      const headers = ['Date', 'Type', 'Category', 'Description', 'Amount'];
      const csvData = filteredTransactions.map(t => [
        t.date,
        t.type,
        t.category,
        t.description || '',
        t.amount
      ]);
      
      const csvContent = [
        headers.join(','),
        ...csvData.map(row => row.join(','))
      ].join('\n');
      
      const blob = new Blob([csvContent], { type: 'text/csv' });
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `transactions_${user.username}_${new Date().toISOString().split('T')[0]}.csv`;
      a.click();
      window.URL.revokeObjectURL(url);
      
      showSnackbar('Data exported to CSV successfully!', 'success');
      handleExportMenuClose();
    } catch (error) {
      console.error("Error exporting to CSV:", error);
      showSnackbar('Error exporting to CSV', 'error');
    }
  };

  const exportToPDF = () => {
    try {
      const doc = new jsPDF();
      
      // Add title with Ethio telecom colors
      doc.setFontSize(20);
      doc.setTextColor(27, 94, 32); // Dark green
      doc.text('Transaction Report', 14, 22);
      
      // Add user info
      doc.setFontSize(12);
      doc.setTextColor(255, 193, 7); // Gold
      doc.text(`User: ${user.username}`, 14, 32);
      doc.text(`Generated: ${new Date().toLocaleDateString()}`, 14, 38);
      
      // Add date range info if applied
      if (dateRange.startDate && dateRange.endDate) {
        doc.text(`Date Range: ${dateRange.startDate} to ${dateRange.endDate}`, 14, 44);
      }
      
      // Add summary with colors
      doc.setFontSize(14);
      doc.setTextColor(27, 94, 32); // Dark green
      doc.text('Summary', 14, 52);
      doc.setFontSize(11);
      doc.setTextColor(0, 0, 0);
      doc.text(`Total Income: ${showMoney ? `$${summary.totalIncome.toFixed(2)}` : '****'}`, 14, 60);
      doc.text(`Total Expense: ${showMoney ? `$${summary.totalExpense.toFixed(2)}` : '****'}`, 14, 66);
      doc.text(`Balance: ${showMoney ? `$${summary.balance.toFixed(2)}` : '****'}`, 14, 72);
      
      // Add category summary
      doc.setFontSize(14);
      doc.setTextColor(27, 94, 32);
      doc.text('Category Summary', 14, 82);
      
      const categoryData = getCategoryData();
      const categoryTableData = categoryData.map(c => [
        c.category,
        c.type,
        c.count,
        showMoney ? `$${c.total.toFixed(2)}` : '****'
      ]);
      
      doc.autoTable({
        startY: 88,
        head: [['Category', 'Type', 'Count', 'Total']],
        body: categoryTableData,
        theme: 'striped',
        headStyles: { fillColor: [27, 94, 32] },
        alternateRowStyles: { fillColor: [255, 243, 205] },
        styles: { fontSize: 8 },
      });
      
      // Add transactions table
      const tableData = filteredTransactions.map(t => [
        t.date,
        t.type,
        t.category,
        t.description || '-',
        showMoney ? `$${t.amount.toFixed(2)}` : '****'
      ]);
      
      doc.autoTable({
        startY: doc.lastAutoTable.finalY + 10,
        head: [['Date', 'Type', 'Category', 'Description', 'Amount']],
        body: tableData,
        theme: 'striped',
        headStyles: { fillColor: [27, 94, 32] },
        alternateRowStyles: { fillColor: [255, 243, 205] },
        styles: { fontSize: 9 },
      });
      
      // Save PDF
      doc.save(`transactions_${user.username}_${new Date().toISOString().split('T')[0]}.pdf`);
      
      showSnackbar('Data exported to PDF successfully!', 'success');
      handleExportMenuClose();
    } catch (error) {
      console.error("Error exporting to PDF:", error);
      showSnackbar('Error exporting to PDF', 'error');
    }
  };

  const importFromCSV = (event) => {
    const file = event.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = async (e) => {
      try {
        const text = e.target.result;
        const rows = text.split('\n').slice(1); // Skip header
        const newTransactions = rows
          .filter(row => row.trim())
          .map((row, index) => {
            const [date, type, category, description, amount] = row.split(',');
            return {
              user_id: user.id,
              date: date.trim(),
              type: type.trim(),
              category: category.trim(),
              description: description.trim() || null,
              amount: parseFloat(amount)
            };
          });

        // Add each transaction to backend
        for (const transaction of newTransactions) {
          await API.post('/transactions', transaction);
        }

        // Reload all transactions
        await loadTransactions();
        await loadSummary();
        
        showSnackbar('Data imported successfully!', 'success');
        handleDataMenuClose();
      } catch (error) {
        console.error("Error importing data:", error);
        showSnackbar('Error importing data. Please check CSV format.', 'error');
      }
    };
    reader.readAsText(file);
  };

  const resetToSample = async () => {
    if (window.confirm('Replace current data with sample data?')) {
      try {
        // First delete all existing transactions
        for (const transaction of transactions) {
          await API.delete(`/transactions/${transaction.id}`);
        }

        // Add sample transactions
        for (const sample of SAMPLE_TRANSACTIONS) {
          await API.post('/transactions', {
            ...sample,
            user_id: user.id
          });
        }

        // Reload data
        await loadTransactions();
        await loadSummary();
        
        showSnackbar('Reset to sample data', 'success');
        handleDataMenuClose();
      } catch (error) {
        console.error("Error resetting to sample data:", error);
        showSnackbar('Error resetting data', 'error');
      }
    }
  };

  const clearAllData = async () => {
    if (window.confirm('Are you sure you want to delete ALL transactions? This cannot be undone.')) {
      try {
        // Delete all transactions from backend
        for (const transaction of transactions) {
          await API.delete(`/transactions/${transaction.id}`);
        }

        // Clear local state
        setTransactions([]);
        setSummary({
          totalIncome: 0,
          totalExpense: 0,
          balance: 0
        });
        
        // Clear localStorage
        const storageKey = `transactions_${user.id}`;
        localStorage.removeItem(storageKey);
        
        showSnackbar('All data cleared', 'success');
        handleDataMenuClose();
      } catch (error) {
        console.error("Error clearing data:", error);
        showSnackbar('Error clearing data', 'error');
      }
    }
  };

  const logout = () => {
    localStorage.removeItem("user");
    setUser(null);
    showSnackbar('Logged out successfully');
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    }).format(amount || 0);
  };

  // Date range filter functions
  const handleOpenDateRangeDialog = () => {
    setDateRangeDialogOpen(true);
    if (isMobile) {
      setMobileFilterOpen(false);
    }
  };

  const handleCloseDateRangeDialog = () => {
    setDateRangeDialogOpen(false);
  };

  const applyDateRange = () => {
    setDateRangeDialogOpen(false);
    setPage(0); // Reset to first page
  };

  const clearDateRange = () => {
    setDateRange({
      startDate: '',
      endDate: '',
      preset: 'all'
    });
  };

  const setPresetDateRange = (preset) => {
    const today = new Date();
    let startDate = '';
    let endDate = today.toISOString().split('T')[0];

    switch(preset) {
      case 'today':
        startDate = today.toISOString().split('T')[0];
        break;
      case 'week':
        const weekAgo = new Date(today);
        weekAgo.setDate(today.getDate() - 7);
        startDate = weekAgo.toISOString().split('T')[0];
        break;
      case 'month':
        const monthAgo = new Date(today);
        monthAgo.setMonth(today.getMonth() - 1);
        startDate = monthAgo.toISOString().split('T')[0];
        break;
      case 'quarter':
        const quarterAgo = new Date(today);
        quarterAgo.setMonth(today.getMonth() - 3);
        startDate = quarterAgo.toISOString().split('T')[0];
        break;
      case 'year':
        const yearAgo = new Date(today);
        yearAgo.setFullYear(today.getFullYear() - 1);
        startDate = yearAgo.toISOString().split('T')[0];
        break;
      default:
        return;
    }

    setDateRange({
      startDate,
      endDate,
      preset
    });
  };

  // View transaction details
  const handleViewTransaction = (transaction) => {
    setSelectedTransaction(transaction);
    setViewDialogOpen(true);
  };

  const handleCloseViewDialog = () => {
    setViewDialogOpen(false);
    setSelectedTransaction(null);
  };

  // Mobile menu handlers
  const handleMobileMenuOpen = (event) => {
    setMobileMenuAnchor(event.currentTarget);
  };

  const handleMobileMenuClose = () => {
    setMobileMenuAnchor(null);
  };

  const handleMobileFilterOpen = () => {
    setMobileFilterOpen(true);
  };

  const handleMobileFilterClose = () => {
    setMobileFilterOpen(false);
  };

  const handleMobileActionMenuOpen = () => {
    setMobileActionMenuOpen(true);
  };

  const handleMobileActionMenuClose = () => {
    setMobileActionMenuOpen(false);
  };

  // Filter and sort transactions
  const filteredTransactions = transactions
    .filter(t => {
      // Date range filter
      if (dateRange.startDate && dateRange.endDate) {
        const transactionDate = new Date(t.date);
        const start = new Date(dateRange.startDate);
        const end = new Date(dateRange.endDate);
        end.setHours(23, 59, 59, 999); // Include the entire end date
        
        if (transactionDate < start || transactionDate > end) {
          return false;
        }
      }
      
      // Search filter
      const matchesSearch = searchTerm === '' || 
        t.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (t.description && t.description.toLowerCase().includes(searchTerm.toLowerCase()));
      
      // Type filter
      const matchesType = filterType === 'all' || t.type === filterType;
      
      // Category filter
      const matchesCategory = filterCategory === 'all' || t.category === filterCategory;
      
      return matchesSearch && matchesType && matchesCategory;
    })
    .sort((a, b) => {
      if (sortBy === 'date') {
        return sortOrder === 'desc' 
          ? new Date(b.date) - new Date(a.date)
          : new Date(a.date) - new Date(b.date);
      } else if (sortBy === 'amount') {
        return sortOrder === 'desc' 
          ? b.amount - a.amount
          : a.amount - b.amount;
      } else if (sortBy === 'category') {
        return sortOrder === 'desc'
          ? b.category.localeCompare(a.category)
          : a.category.localeCompare(b.category);
      }
      return 0;
    });

  // Pagination
  const paginatedTransactions = filteredTransactions.slice(
    page * rowsPerPage,
    page * rowsPerPage + rowsPerPage
  );

  // Get unique categories for filter
  const categories = ['all', ...new Set(transactions.map(t => t.category))];

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  const handleFilterMenuClick = (event) => {
    if (isMobile) {
      handleMobileFilterOpen();
    } else {
      setAnchorEl(event.currentTarget);
    }
  };

  const handleFilterMenuClose = () => {
    setAnchorEl(null);
  };

  const handleExportMenuClick = (event) => {
    if (isMobile) {
      setExportAnchorEl(event.currentTarget);
    } else {
      setExportAnchorEl(event.currentTarget);
    }
  };

  const handleExportMenuClose = () => {
    setExportAnchorEl(null);
  };

  const handleDataMenuClick = (event) => {
    if (isMobile) {
      setDataMenuAnchorEl(event.currentTarget);
    } else {
      setDataMenuAnchorEl(event.currentTarget);
    }
  };

  const handleDataMenuClose = () => {
    setDataMenuAnchorEl(null);
  };

  const clearFilters = () => {
    setSearchTerm('');
    setFilterType('all');
    setFilterCategory('all');
    clearDateRange();
    setSortBy('date');
    setSortOrder('desc');
    if (isMobile) {
      handleMobileFilterClose();
    }
  };

  // Get active filter count
  const getActiveFilterCount = () => {
    let count = 0;
    if (searchTerm) count++;
    if (filterType !== 'all') count++;
    if (filterCategory !== 'all') count++;
    if (dateRange.startDate && dateRange.endDate) count++;
    return count;
  };

  // Render chart based on selected type
  const renderChart = () => {
    if (chartType === 'pie' || chartType === 'doughnut') {
      const data = getPieChartData();
      return chartType === 'pie' ? 
        <Pie data={data} options={pieChartOptions} /> : 
        <Doughnut data={data} options={pieChartOptions} />;
    } else if (chartType === 'polar') {
      const data = getPieChartData();
      return <PolarArea data={data} options={pieChartOptions} />;
    } else {
      const data = getChartData();
      switch(chartType) {
        case 'bar':
          return <Bar data={data} options={chartOptions} />;
        case 'line':
          return <Line data={data} options={chartOptions} />;
        case 'radar':
          return <Radar data={data} options={chartOptions} />;
        default:
          return <Bar data={data} options={chartOptions} />;
      }
    }
  };

  // Render mobile transaction card
  const renderMobileTransactionCard = (transaction) => (
    <StyledCard key={transaction.id} sx={{ mb: 2 }}>
      <CardContent sx={{ p: 2 }}>
        <Box display="flex" justifyContent="space-between" alignItems="center" mb={1}>
          <Chip
            icon={transaction.type === 'income' ? <TrendingUp /> : <TrendingDown />}
            label={transaction.type}
            size="small"
            sx={{
              backgroundColor: transaction.type === 'income' ? '#1B5E20' : '#FFC107',
              color: transaction.type === 'income' ? '#FFFFFF' : '#000000',
            }}
          />
          <Typography variant="caption" color="text.secondary">
            {new Date(transaction.date).toLocaleDateString()}
          </Typography>
        </Box>
        
        <Box display="flex" justifyContent="space-between" alignItems="center" mb={1}>
          <Box display="flex" alignItems="center" gap={0.5}>
            <Category fontSize="small" sx={{ color: '#1B5E20' }} />
            <Typography variant="body2" fontWeight={500}>
              {transaction.category}
            </Typography>
          </Box>
          <Box display="flex" alignItems="center" gap={0.5}>
            {isMoneyVisibleForTransaction(transaction.id) ? (
              transaction.type === 'income' ? (
                <IncomeCell>+{formatCurrency(transaction.amount)}</IncomeCell>
              ) : (
                <ExpenseCell>-{formatCurrency(transaction.amount)}</ExpenseCell>
              )
            ) : (
              <Typography sx={{ color: '#666', fontWeight: 500 }}>
                {formatHiddenCurrency()}
              </Typography>
            )}
            <Tooltip title={isMoneyVisibleForTransaction(transaction.id) ? "Hide Amount" : "Show Amount"}>
              <IconButton 
                size="small" 
                onClick={() => toggleTransactionMoneyVisibility(transaction.id)}
                sx={{ color: '#1B5E20' }}
              >
                {isMoneyVisibleForTransaction(transaction.id) ? <VisibilityOff fontSize="small" /> : <VisibilityIcon fontSize="small" />}
              </IconButton>
            </Tooltip>
          </Box>
        </Box>
        
        {transaction.description && (
          <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
            {transaction.description}
          </Typography>
        )}
        
        <Divider sx={{ my: 1, borderColor: '#FFC107' }} />
        
        <Box display="flex" justifyContent="flex-end" gap={1}>
          <Tooltip title="View">
            <IconButton size="small" sx={{ color: '#2196F3' }} onClick={() => handleViewTransaction(transaction)}>
              <Visibility fontSize="small" />
            </IconButton>
          </Tooltip>
          <Tooltip title="Edit">
            <IconButton size="small" sx={{ color: '#1B5E20' }} onClick={() => startEditing(transaction)}>
              <Edit fontSize="small" />
            </IconButton>
          </Tooltip>
          <Tooltip title="Delete">
            <IconButton size="small" sx={{ color: '#FFC107' }} onClick={() => deleteTransaction(transaction.id)}>
              <DeleteIcon fontSize="small" />
            </IconButton>
          </Tooltip>
        </Box>
      </CardContent>
    </StyledCard>
  );

  if (loading && transactions.length === 0) {
    return (
      <ThemeProvider theme={ethioTheme}>
        <Box sx={{ 
          minHeight: '100vh', 
          background: 'linear-gradient(135deg, #1B5E20 0%, #FFC107 50%, #1B5E20 100%)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          flexDirection: 'column',
          gap: 2,
          p: 2
        }}>
          <CircularProgress sx={{ color: '#FFFFFF' }} />
          <Typography variant="body2" sx={{ color: '#FFFFFF', textAlign: 'center' }}>
            Loading your dashboard...
          </Typography>
        </Box>
      </ThemeProvider>
    );
  }

  return (
    <ThemeProvider theme={ethioTheme}>
      <EthioPattern>
        <Box sx={{ 
          minHeight: '100vh', 
          background: 'linear-gradient(135deg, #1B5E20 0%, #FFC107 50%, #1B5E20 100%)',
          position: 'relative',
          py: { xs: 2, sm: 3, md: 4 },
          px: { xs: 1, sm: 2, md: 0 },
          '&::before': {
            content: '""',
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: 'radial-gradient(circle at 20% 20%, rgba(255, 255, 255, 0.1) 0%, transparent 40%)',
            pointerEvents: 'none',
          }
        }}>
          <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 1, px: { xs: 1, sm: 2, md: 3 } }}>
            {/* Header - Responsive */}
            <Paper 
              elevation={3} 
              sx={{ 
                p: { xs: 2, sm: 2.5, md: 3 }, 
                mb: { xs: 2, sm: 3, md: 4 }, 
                borderRadius: { xs: 2, sm: 2.5, md: 3 },
                background: 'rgba(255, 255, 255, 0.95)',
                backdropFilter: 'blur(10px)',
                border: '2px solid #FFC107',
              }}
            >
              <Box display="flex" justifyContent="space-between" alignItems="center" flexWrap="wrap" gap={2}>
                <Box display="flex" alignItems="center" gap={1.5}>
                  <Avatar 
                    sx={{ 
                      bgcolor: '#1B5E20',
                      width: { xs: 40, sm: 48, md: 56 },
                      height: { xs: 40, sm: 48, md: 56 },
                      border: '2px solid #FFC107'
                    }}
                  >
                    {user?.username?.charAt(0).toUpperCase()}
                  </Avatar>
                  <Box>
                    <Typography variant={isMobile ? "h6" : "h5"} fontWeight="bold" sx={{ color: '#1B5E20' }}>
                      Welcome back, {user?.username}!
                    </Typography>
                    <Typography variant="body2" sx={{ color: '#FFC107', fontWeight: 500, fontSize: { xs: '0.75rem', sm: '0.875rem' } }}>
                      Track your finances with ease
                    </Typography>
                  </Box>
                </Box>
                
                <Box display="flex" gap={1}>
                  <Button
                    variant="outlined"
                    color="error"
                    onClick={logout}
                    startIcon={<Logout />}
                    size={isMobile ? "small" : "medium"}
                    sx={{ 
                      borderColor: '#FFC107', 
                      color: '#FFC107', 
                      '&:hover': { borderColor: '#1B5E20', color: '#1B5E20' },
                      fontSize: { xs: '0.75rem', sm: '0.875rem' }
                    }}
                  >
                    {isMobile ? '' : 'Logout'}
                    {isMobile && <Logout />}
                  </Button>
                </Box>
              </Box>
            </Paper>

            {/* Debug Info - Only show if there's an error */}
            {apiError && (
              <Alert 
                severity="warning" 
                sx={{ mb: 3, borderRadius: 2, border: '1px solid #FFC107' }}
                action={
                  <Button color="inherit" size="small" onClick={loadTransactions}>
                    Retry
                  </Button>
                }
              >
                <Typography variant={isMobile ? "body2" : "body1"}>
                  Cannot connect to server. Showing local data. Please make sure the backend server is running.
                </Typography>
              </Alert>
            )}

            {/* Summary Cards - Responsive Grid with Money Visibility Toggle */}
            <Grid container spacing={{ xs: 1.5, sm: 2, md: 3 }} sx={{ mb: { xs: 2, sm: 3, md: 4 } }}>
              <Grid item xs={12} sm={6} md={4}>
                <SummaryCard bgcolor="linear-gradient(135deg, #1B5E20 0%, #4CAF50 100%)">
                  <Box display="flex" alignItems="center" justifyContent="center" gap={1}>
                    <TrendingUp fontSize={isMobile ? "small" : "medium"} />
                    <Typography variant={isMobile ? "body2" : "h6"}>Total Income</Typography>
                  </Box>
                  <Typography variant={isMobile ? "h6" : "h4"} fontWeight="bold">
                    {showMoney ? formatCurrency(summary.totalIncome) : formatHiddenCurrency()}
                  </Typography>
                </SummaryCard>
              </Grid>
              <Grid item xs={12} sm={6} md={4}>
                <SummaryCard bgcolor="linear-gradient(135deg, #FFC107 0%, #FFD54F 100%)">
                  <Box display="flex" alignItems="center" justifyContent="center" gap={1}>
                    <TrendingDown fontSize={isMobile ? "small" : "medium"} />
                    <Typography variant={isMobile ? "body2" : "h6"}>Total Expense</Typography>
                  </Box>
                  <Typography variant={isMobile ? "h6" : "h4"} fontWeight="bold" sx={{ color: '#000000' }}>
                    {showMoney ? formatCurrency(summary.totalExpense) : formatHiddenCurrency()}
                  </Typography>
                </SummaryCard>
              </Grid>
              <Grid item xs={12} sm={12} md={4}>
                <SummaryCard bgcolor="linear-gradient(135deg, #1B5E20 0%, #FFC107 100%)">
                  <Box display="flex" alignItems="center" justifyContent="center" gap={1}>
                    <AccountBalance fontSize={isMobile ? "small" : "medium"} />
                    <Typography variant={isMobile ? "body2" : "h6"}>Balance</Typography>
                  </Box>
                  <Box display="flex" alignItems="center" justifyContent="center" gap={1}>
                    <Typography variant={isMobile ? "h6" : "h4"} fontWeight="bold">
                      {showMoney ? formatCurrency(summary.balance) : formatHiddenCurrency()}
                    </Typography>
                    <Tooltip title={showMoney ? "Hide Amounts" : "Show Amounts"}>
                      <IconButton 
                        size="small" 
                        onClick={toggleMoneyVisibility}
                        sx={{ color: '#FFFFFF', backgroundColor: 'rgba(255,255,255,0.2)' }}
                      >
                        {showMoney ? <VisibilityOff /> : <VisibilityIcon />}
                      </IconButton>
                    </Tooltip>
                  </Box>
                </SummaryCard>
              </Grid>
            </Grid>

            {/* Rest of the JSX remains the same... */}
            {/* View Mode Toggle */}
            <Box sx={{ mb: 2, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 1 }}>
              <ViewToggle
                value={viewMode}
                exclusive
                onChange={(e, newMode) => newMode && setViewMode(newMode)}
                size={isMobile ? "small" : "medium"}
              >
                <ToggleButton value="table">
                  <Tooltip title="Table View">
                    <ViewList />
                  </Tooltip>
                </ToggleButton>
                <ToggleButton value="charts">
                  <Tooltip title="Charts View">
                    <BarChart />
                  </Tooltip>
                </ToggleButton>
                <ToggleButton value="split">
                  <Tooltip title="Split View">
                    <CompareArrows />
                  </Tooltip>
                </ToggleButton>
              </ViewToggle>

              {viewMode !== 'table' && (
                <Box display="flex" gap={1} flexWrap="wrap">
                  <ToggleButtonGroup
                    value={chartType}
                    exclusive
                    onChange={(e, newType) => newType && setChartType(newType)}
                    size={isMobile ? "small" : "medium"}
                  >
                    <ToggleButton value="bar">
                      <Tooltip title="Bar Chart">
                        <BarChart />
                      </Tooltip>
                    </ToggleButton>
                    <ToggleButton value="pie">
                      <Tooltip title="Pie Chart">
                        <PieChart />
                      </Tooltip>
                    </ToggleButton>
                    <ToggleButton value="doughnut">
                      <Tooltip title="Doughnut Chart">
                        <DonutLarge />
                      </Tooltip>
                    </ToggleButton>
                    <ToggleButton value="line">
                      <Tooltip title="Line Chart">
                        <ShowChart />
                      </Tooltip>
                    </ToggleButton>
                    <ToggleButton value="radar">
                      <Tooltip title="Radar Chart">
                        <Equalizer />
                      </Tooltip>
                    </ToggleButton>
                    <ToggleButton value="polar">
                      <Tooltip title="Polar Area Chart">
                        <PieChart />
                      </Tooltip>
                    </ToggleButton>
                  </ToggleButtonGroup>

                  <ToggleButtonGroup
                    value={chartDataView}
                    exclusive
                    onChange={(e, newView) => newView && setChartDataView(newView)}
                    size={isMobile ? "small" : "medium"}
                  >
                    <ToggleButton value="combined">
                      <Tooltip title="Combined View">
                        <CompareArrows />
                      </Tooltip>
                    </ToggleButton>
                    <ToggleButton value="income">
                      <Tooltip title="Income Only">
                        <TrendingUp />
                      </Tooltip>
                    </ToggleButton>
                    <ToggleButton value="expense">
                      <Tooltip title="Expense Only">
                        <TrendingDown />
                      </Tooltip>
                    </ToggleButton>
                  </ToggleButtonGroup>

                  <FormControlLabel
                    control={
                      <Switch
                        checked={chartAnimation}
                        onChange={(e) => setChartAnimation(e.target.checked)}
                        color="primary"
                      />
                    }
                    label="Animate"
                  />
                </Box>
              )}
            </Box>

            {/* Charts Section */}
            {(viewMode === 'charts' || viewMode === 'split') && (
              <Grid container spacing={3} sx={{ mb: 3 }}>
                {/* Main Chart */}
                <Grid item xs={12} md={viewMode === 'split' ? 8 : 12}>
                  <ChartCard>
                    <ChartHeader>
                      <Box display="flex" alignItems="center" gap={1}>
                        {chartType === 'pie' ? <PieChart /> : 
                         chartType === 'doughnut' ? <DonutLarge /> :
                         chartType === 'line' ? <ShowChart /> :
                         chartType === 'radar' ? <Equalizer /> :
                         chartType === 'polar' ? <PieChart /> :
                         <BarChart />}
                        <Typography variant={isMobile ? "subtitle1" : "h6"}>
                          {chartDataView === 'income' ? 'Income ' : 
                           chartDataView === 'expense' ? 'Expense ' : 'Income vs Expense '}
                          by Category - {chartType.charAt(0).toUpperCase() + chartType.slice(1)} Chart
                        </Typography>
                      </Box>
                      <Chip 
                        label={`${filteredTransactions.length} Transactions`}
                        size="small"
                        sx={{ backgroundColor: '#FFC107', color: '#000000' }}
                      />
                    </ChartHeader>
                    <ChartContainer>
                      {renderChart()}
                    </ChartContainer>
                  </ChartCard>
                </Grid>

                {/* Category Stats - Shown in split view or as additional panel */}
                {viewMode === 'split' && (
                  <Grid item xs={12} md={4}>
                    <ChartCard>
                      <ChartHeader>
                        <Box display="flex" alignItems="center" gap={1}>
                          <Category />
                          <Typography variant={isMobile ? "subtitle1" : "h6"}>
                            Category Breakdown
                          </Typography>
                        </Box>
                      </ChartHeader>
                      <Box sx={{ p: 2, maxHeight: 300, overflowY: 'auto' }}>
                        {getCategoryData().map((item, index) => (
                          <CategoryStatsCard key={index} type={item.type}>
                            <Box>
                              <Typography variant="body2" fontWeight={600}>
                                {item.category}
                              </Typography>
                              <Typography variant="caption" color="text.secondary">
                                {item.count} transaction{item.count !== 1 ? 's' : ''}
                              </Typography>
                            </Box>
                            <Box textAlign="right">
                              <Typography 
                                variant="body2" 
                                fontWeight={600}
                                sx={{ color: item.type === 'income' ? '#1B5E20' : '#FFC107' }}
                              >
                                {showMoney ? formatCurrency(item.total) : formatHiddenCurrency()}
                              </Typography>
                              <Typography variant="caption" color="text.secondary">
                                {((item.total / (item.type === 'income' ? summary.totalIncome : summary.totalExpense)) * 100).toFixed(1)}%
                              </Typography>
                            </Box>
                          </CategoryStatsCard>
                        ))}
                      </Box>
                    </ChartCard>
                  </Grid>
                )}
              </Grid>
            )}

            {/* Add Transaction Section - Hidden in charts view on mobile to save space */}
            {(!isMobile || viewMode === 'table' || viewMode === 'split') && (
              <Box sx={{ mb: { xs: 2, sm: 3, md: 4 } }}>
                <AddTransactionButton
                  fullWidth
                  onClick={toggleForm}
                  startIcon={showForm ? <ExpandLess /> : <AddIcon />}
                  endIcon={showForm ? <ExpandLess /> : <ExpandMore />}
                  disabled={submitting}
                  size={isMobile ? "medium" : "large"}
                >
                  {showForm ? (isMobile ? 'Hide Form' : 'Hide Transaction Form') : (isMobile ? 'ADD' : 'ADD NEW TRANSACTION')}
                </AddTransactionButton>

                <Collapse in={showForm}>
                  <Fade in={showForm} timeout={500}>
                    <StyledCard sx={{ mt: 2 }}>
                      <CardContent sx={{ p: { xs: 2, sm: 2.5, md: 3 } }}>
                        <Box display="flex" alignItems="center" gap={1} sx={{ mb: 2 }}>
                          <Receipt sx={{ color: '#1B5E20', fontSize: { xs: 20, sm: 24 } }} />
                          <Typography variant={isMobile ? "subtitle1" : "h6"} fontWeight="bold" sx={{ color: '#1B5E20' }}>
                            Transaction Details
                          </Typography>
                        </Box>
                        
                        <Divider sx={{ mb: 3, borderColor: '#FFC107' }} />
                        
                        <FormContainer>
                          {/* Amount Field */}
                          <FormField>
                            <FormLabel>
                              <AttachMoney fontSize="small" sx={{ color: '#1B5E20' }} />
                              Amount *
                            </FormLabel>
                            <TextField
                              type="number"
                              fullWidth
                              value={form.amount}
                              onChange={(e) => setForm({ ...form, amount: e.target.value })}
                              required
                              size={isMobile ? "small" : "medium"}
                              disabled={submitting}
                              error={form.amount && parseFloat(form.amount) <= 0}
                              helperText={form.amount && parseFloat(form.amount) <= 0 ? "Amount must be positive" : ""}
                              placeholder="Enter amount"
                              variant="outlined"
                            />
                          </FormField>

                          {/* Type Field */}
                          <FormField>
                            <FormLabel>
                              {form.type === 'income' ? 
                                <TrendingUp fontSize="small" sx={{ color: '#1B5E20' }} /> : 
                                <TrendingDown fontSize="small" sx={{ color: '#FFC107' }} />
                              }
                              Transaction Type *
                            </FormLabel>
                            <TextField
                              select
                              fullWidth
                              value={form.type}
                              onChange={(e) => setForm({ ...form, type: e.target.value })}
                              size={isMobile ? "small" : "medium"}
                              disabled={submitting}
                              variant="outlined"
                            >
                              <MenuItem value="income">
                                <Box display="flex" alignItems="center" gap={1}>
                                  <TrendingUp sx={{ color: '#1B5E20' }} /> Income
                                </Box>
                              </MenuItem>
                              <MenuItem value="expense">
                                <Box display="flex" alignItems="center" gap={1}>
                                  <TrendingDown sx={{ color: '#FFC107' }} /> Expense
                                </Box>
                              </MenuItem>
                            </TextField>
                          </FormField>

                          {/* Category Field */}
                          <FormField>
                            <FormLabel>
                              <Category fontSize="small" sx={{ color: '#1B5E20' }} />
                              Category *
                            </FormLabel>
                            <TextField
                              fullWidth
                              value={form.category}
                              onChange={(e) => setForm({ ...form, category: e.target.value })}
                              required
                              size={isMobile ? "small" : "medium"}
                              disabled={submitting}
                              error={!form.category && form.category !== ""}
                              helperText={!form.category && form.category !== "" ? "Category is required" : ""}
                              placeholder="e.g., Food, Salary, Shopping"
                              variant="outlined"
                            />
                          </FormField>

                          {/* Date Field */}
                          <FormField>
                            <FormLabel>
                              <CalendarToday fontSize="small" sx={{ color: '#1B5E20' }} />
                              Date *
                            </FormLabel>
                            <TextField
                              type="date"
                              fullWidth
                              value={form.date}
                              onChange={(e) => setForm({ ...form, date: e.target.value })}
                              required
                              size={isMobile ? "small" : "medium"}
                              disabled={submitting}
                              variant="outlined"
                            />
                          </FormField>

                          {/* Description Field */}
                          <FormField>
                            <FormLabel>
                              <Description fontSize="small" sx={{ color: '#1B5E20' }} />
                              Description (Optional)
                            </FormLabel>
                            <TextField
                              fullWidth
                              multiline
                              rows={isMobile ? 2 : 3}
                              value={form.description}
                              onChange={(e) => setForm({ ...form, description: e.target.value })}
                              size={isMobile ? "small" : "medium"}
                              disabled={submitting}
                              placeholder="Add any additional details about this transaction"
                              variant="outlined"
                            />
                          </FormField>

                          {/* Action Buttons */}
                          <Box display="flex" gap={2} sx={{ mt: 2, flexDirection: { xs: 'column', sm: 'row' } }}>
                            <Button
                              variant="contained"
                              onClick={addTransaction}
                              startIcon={submitting ? <CircularProgress size={20} /> : <AddIcon />}
                              disabled={submitting}
                              fullWidth={isMobile}
                              sx={{
                                flex: { sm: 2 },
                                py: { xs: 1, sm: 1.5 },
                                borderRadius: 2,
                                background: 'linear-gradient(45deg, #1B5E20 30%, #4CAF50 90%)',
                                '&:hover': {
                                  background: 'linear-gradient(45deg, #4CAF50 30%, #1B5E20 90%)',
                                },
                                '&:disabled': {
                                  background: '#ccc',
                                }
                              }}
                            >
                              {submitting ? 'Adding...' : (isMobile ? 'Add' : 'Add Transaction')}
                            </Button>
                            <Button
                              variant="outlined"
                              onClick={toggleForm}
                              disabled={submitting}
                              fullWidth={isMobile}
                              sx={{
                                flex: { sm: 1 },
                                py: { xs: 1, sm: 1.5 },
                                borderRadius: 2,
                                borderColor: '#FFC107',
                                color: '#FFC107',
                                '&:hover': {
                                  borderColor: '#1B5E20',
                                  color: '#1B5E20',
                                  backgroundColor: 'rgba(27, 94, 32, 0.04)',
                                }
                              }}
                            >
                              Cancel
                            </Button>
                          </Box>
                        </FormContainer>
                      </CardContent>
                    </StyledCard>
                  </Fade>
                </Collapse>
              </Box>
            )}

            {/* Transactions Table - Hidden in charts view on mobile */}
            {(viewMode !== 'charts' || !isMobile) && (
              <Paper sx={{ 
                p: { xs: 1.5, sm: 2, md: 3 }, 
                borderRadius: { xs: 2, sm: 2.5, md: 3 }, 
                background: 'rgba(255, 255, 255, 0.95)',
                border: '2px solid #FFC107',
              }}>
                {/* Header with actions */}
                <Box display="flex" justifyContent="space-between" alignItems="center" mb={2} flexWrap="wrap" gap={1}>
                  <Box display="flex" alignItems="center" gap={1}>
                    <Typography variant={isMobile ? "subtitle1" : "h6"} fontWeight="bold" sx={{ color: '#1B5E20' }}>
                      {isMobile ? 'Txns' : 'Transactions'}
                    </Typography>
                    <Badge badgeContent={filteredTransactions.length} sx={{ '& .MuiBadge-badge': { bgcolor: '#FFC107', color: '#000000' } }} showZero>
                      <Receipt sx={{ color: '#1B5E20', fontSize: { xs: 20, sm: 24 } }} />
                    </Badge>
                  </Box>
                  
                  <Box display="flex" gap={0.5} flexWrap="wrap">
                    {/* Search - Hidden on mobile (moved to filter drawer) */}
                    {!isMobile && (
                      <TextField
                        size="small"
                        placeholder="Search..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        InputProps={{
                          startAdornment: (
                            <InputAdornment position="start">
                              <Search fontSize="small" sx={{ color: '#1B5E20' }} />
                            </InputAdornment>
                          ),
                          endAdornment: searchTerm && (
                            <InputAdornment position="end">
                              <IconButton size="small" onClick={() => setSearchTerm('')}>
                                <Clear fontSize="small" sx={{ color: '#1B5E20' }} />
                              </IconButton>
                            </InputAdornment>
                          )
                        }}
                        sx={{ 
                          minWidth: 200,
                          '& .MuiOutlinedInput-root': {
                            '& fieldset': {
                              borderColor: '#1B5E20',
                            },
                          },
                        }}
                      />
                    )}

                    {/* Date Range Button */}
                    <Button
                      variant={dateRange.startDate && dateRange.endDate ? "contained" : "outlined"}
                      size={isMobile ? "small" : "medium"}
                      onClick={handleOpenDateRangeDialog}
                      startIcon={<DateRange />}
                      sx={{
                        borderColor: '#1B5E20',
                        color: (dateRange.startDate && dateRange.endDate) ? '#FFFFFF' : '#1B5E20',
                        backgroundColor: (dateRange.startDate && dateRange.endDate) ? '#1B5E20' : 'transparent',
                        '&:hover': {
                          backgroundColor: (dateRange.startDate && dateRange.endDate) ? '#4CAF50' : 'rgba(27, 94, 32, 0.04)',
                        },
                        minWidth: { xs: 'auto', sm: 'auto' },
                      }}
                    >
                      {isMobile ? <DateRange /> : (dateRange.startDate && dateRange.endDate 
                        ? `${new Date(dateRange.startDate).toLocaleDateString()} - ${new Date(dateRange.endDate).toLocaleDateString()}`
                        : 'Date Range'
                      )}
                    </Button>

                    {/* Filter Button */}
                    <Button
                      variant="outlined"
                      size={isMobile ? "small" : "medium"}
                      onClick={handleFilterMenuClick}
                      startIcon={<FilterList />}
                      sx={{ 
                        borderColor: '#1B5E20', 
                        color: '#1B5E20',
                        minWidth: { xs: 'auto', sm: 'auto' },
                      }}
                    >
                      {isMobile ? <FilterList /> : 'Filter'}
                      {getActiveFilterCount() > 0 && !isMobile && (
                        <Badge badgeContent={getActiveFilterCount()} sx={{ ml: 1, '& .MuiBadge-badge': { bgcolor: '#FFC107', color: '#000000' } }} />
                      )}
                    </Button>
                    
                    {/* Data Management Button - Hide text on mobile */}
                    <Button
                      variant="outlined"
                      size={isMobile ? "small" : "medium"}
                      onClick={handleDataMenuClick}
                      startIcon={<MoreVert />}
                      sx={{ 
                        borderColor: '#1B5E20', 
                        color: '#1B5E20',
                        minWidth: { xs: 'auto', sm: 'auto' },
                      }}
                    >
                      {isMobile ? <MoreVert /> : 'Data'}
                    </Button>
                    
                    {/* Export Button */}
                    <ExportMenuButton
                      variant="contained"
                      size={isMobile ? "small" : "medium"}
                      onClick={handleExportMenuClick}
                      startIcon={<FileDownload />}
                      endIcon={!isMobile && <ExpandMore />}
                      sx={{ minWidth: { xs: 'auto', sm: 'auto' } }}
                    >
                      {isMobile ? <FileDownload /> : 'Export'}
                    </ExportMenuButton>
                  </Box>
                </Box>

                {/* Active Filters */}
                {(searchTerm || filterType !== 'all' || filterCategory !== 'all' || (dateRange.startDate && dateRange.endDate)) && (
                  <Box sx={{ mb: 2 }}>
                    {searchTerm && (
                      <FilterChip
                        icon={<Search />}
                        label={`Search: "${searchTerm}"`}
                        onDelete={() => setSearchTerm('')}
                        size="small"
                      />
                    )}
                    {filterType !== 'all' && (
                      <FilterChip
                        icon={filterType === 'income' ? <TrendingUp /> : <TrendingDown />}
                        label={`Type: ${filterType}`}
                        onDelete={() => setFilterType('all')}
                        size="small"
                      />
                    )}
                    {filterCategory !== 'all' && (
                      <FilterChip
                        icon={<Category />}
                        label={`Category: ${filterCategory}`}
                        onDelete={() => setFilterCategory('all')}
                        size="small"
                      />
                    )}
                    {dateRange.startDate && dateRange.endDate && (
                      <FilterChip
                        icon={<DateRange />}
                        label={`${new Date(dateRange.startDate).toLocaleDateString()} - ${new Date(dateRange.endDate).toLocaleDateString()}`}
                        onDelete={clearDateRange}
                        size="small"
                      />
                    )}
                  </Box>
                )}

                {/* Transactions Display - Responsive */}
                {isMobile ? (
                  // Mobile: Card view
                  <Box>
                    {paginatedTransactions.length === 0 ? (
                      <Box sx={{ textAlign: 'center', py: 4 }}>
                        <Receipt sx={{ fontSize: 48, color: '#1B5E20', mb: 2 }} />
                        <Typography variant="body1" color="text.secondary" gutterBottom>
                          No transactions found
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          {searchTerm || filterType !== 'all' || filterCategory !== 'all' || (dateRange.startDate && dateRange.endDate)
                            ? 'Try adjusting your filters' 
                            : 'Tap "+" to add'}
                        </Typography>
                      </Box>
                    ) : (
                      paginatedTransactions.map(transaction => renderMobileTransactionCard(transaction))
                    )}
                  </Box>
                ) : (
                  // Desktop/Tablet: Table view
                  <ResponsiveTableContainer>
                    <Table size={isTablet ? "small" : "medium"}>
                      <TableHead>
                        <TableRow>
                          <StyledTableCell>Date</StyledTableCell>
                          <StyledTableCell>Type</StyledTableCell>
                          <StyledTableCell>Category</StyledTableCell>
                          <StyledTableCell>Description</StyledTableCell>
                          <StyledTableCell align="right">Amount</StyledTableCell>
                          <StyledTableCell align="center">Actions</StyledTableCell>
                        </TableRow>
                      </TableHead>
                      <TableBody>
                        {paginatedTransactions.length === 0 ? (
                          <TableRow>
                            <TableCell colSpan={6} align="center" sx={{ py: 4 }}>
                              <Receipt sx={{ fontSize: 48, color: '#1B5E20', mb: 2 }} />
                              <Typography variant="body1" color="text.secondary" gutterBottom>
                                No transactions found
                              </Typography>
                              <Typography variant="body2" color="text.secondary">
                                {searchTerm || filterType !== 'all' || filterCategory !== 'all' || (dateRange.startDate && dateRange.endDate)
                                  ? 'Try adjusting your filters' 
                                  : 'Click "ADD NEW TRANSACTION" to get started'}
                              </Typography>
                            </TableCell>
                          </TableRow>
                        ) : (
                          paginatedTransactions.map((transaction) => (
                            <TableRow key={transaction.id} hover>
                              {editingId === transaction.id ? (
                                // Edit Mode
                                <>
                                  <TableCell>
                                    <TextField
                                      type="date"
                                      size="small"
                                      value={editForm.date}
                                      onChange={(e) => setEditForm({ ...editForm, date: e.target.value })}
                                      fullWidth
                                    />
                                  </TableCell>
                                  <TableCell>
                                    <Select
                                      size="small"
                                      value={editForm.type}
                                      onChange={(e) => setEditForm({ ...editForm, type: e.target.value })}
                                      fullWidth
                                    >
                                      <MenuItem value="income">Income</MenuItem>
                                      <MenuItem value="expense">Expense</MenuItem>
                                    </Select>
                                  </TableCell>
                                  <TableCell>
                                    <TextField
                                      size="small"
                                      value={editForm.category}
                                      onChange={(e) => setEditForm({ ...editForm, category: e.target.value })}
                                      fullWidth
                                    />
                                  </TableCell>
                                  <TableCell>
                                    <TextField
                                      size="small"
                                      value={editForm.description}
                                      onChange={(e) => setEditForm({ ...editForm, description: e.target.value })}
                                      fullWidth
                                    />
                                  </TableCell>
                                  <TableCell align="right">
                                    <TextField
                                      type="number"
                                      size="small"
                                      value={editForm.amount}
                                      onChange={(e) => setEditForm({ ...editForm, amount: e.target.value })}
                                      InputProps={{
                                        startAdornment: <InputAdornment position="start">$</InputAdornment>,
                                      }}
                                      sx={{ width: 120 }}
                                    />
                                  </TableCell>
                                  <TableCell align="center">
                                    <Tooltip title="Save">
                                      <IconButton 
                                        sx={{ color: '#1B5E20' }}
                                        size="small"
                                        onClick={() => saveEdit(transaction.id)}
                                      >
                                        <Save />
                                      </IconButton>
                                    </Tooltip>
                                    <Tooltip title="Cancel">
                                      <IconButton 
                                        sx={{ color: '#FFC107' }}
                                        size="small"
                                        onClick={cancelEditing}
                                      >
                                        <Cancel />
                                      </IconButton>
                                    </Tooltip>
                                  </TableCell>
                                </>
                              ) : (
                                // View Mode
                                <>
                                  <TableCell>
                                    {new Date(transaction.date).toLocaleDateString()}
                                  </TableCell>
                                  <TableCell>
                                    <Chip
                                      icon={transaction.type === 'income' ? <TrendingUp /> : <TrendingDown />}
                                      label={transaction.type}
                                      size="small"
                                      sx={{
                                        backgroundColor: transaction.type === 'income' ? '#1B5E20' : '#FFC107',
                                        color: transaction.type === 'income' ? '#FFFFFF' : '#000000',
                                      }}
                                    />
                                  </TableCell>
                                  <TableCell>
                                    <Chip
                                      icon={<Category />}
                                      label={transaction.category}
                                      size="small"
                                      sx={{ borderColor: '#1B5E20', color: '#1B5E20' }}
                                      variant="outlined"
                                    />
                                  </TableCell>
                                  <TableCell>
                                    {transaction.description || '-'}
                                  </TableCell>
                                  <TableCell align="right">
                                    <Box display="flex" alignItems="center" justifyContent="flex-end" gap={1}>
                                      {isMoneyVisibleForTransaction(transaction.id) ? (
                                        transaction.type === 'income' ? (
                                          <IncomeCell>+{formatCurrency(transaction.amount)}</IncomeCell>
                                        ) : (
                                          <ExpenseCell>-{formatCurrency(transaction.amount)}</ExpenseCell>
                                        )
                                      ) : (
                                        <Typography sx={{ color: '#666', fontWeight: 500 }}>
                                          {formatHiddenCurrency()}
                                        </Typography>
                                      )}
                                      <Tooltip title={isMoneyVisibleForTransaction(transaction.id) ? "Hide Amount" : "Show Amount"}>
                                        <IconButton 
                                          size="small" 
                                          onClick={() => toggleTransactionMoneyVisibility(transaction.id)}
                                          sx={{ color: '#1B5E20' }}
                                        >
                                          {isMoneyVisibleForTransaction(transaction.id) ? <VisibilityOff fontSize="small" /> : <VisibilityIcon fontSize="small" />}
                                        </IconButton>
                                      </Tooltip>
                                    </Box>
                                  </TableCell>
                                  <TableCell align="center">
                                    <Tooltip title="View">
                                      <IconButton 
                                        sx={{ color: '#2196F3' }}
                                        size="small"
                                        onClick={() => handleViewTransaction(transaction)}
                                      >
                                        <Visibility />
                                      </IconButton>
                                    </Tooltip>
                                    <Tooltip title="Edit">
                                      <IconButton 
                                        sx={{ color: '#1B5E20' }}
                                        size="small"
                                        onClick={() => startEditing(transaction)}
                                      >
                                        <Edit />
                                      </IconButton>
                                    </Tooltip>
                                    <Tooltip title="Delete">
                                      <IconButton 
                                        sx={{ color: '#FFC107' }}
                                        size="small"
                                        onClick={() => deleteTransaction(transaction.id)}
                                      >
                                        <DeleteIcon />
                                      </IconButton>
                                    </Tooltip>
                                  </TableCell>
                                </>
                              )}
                            </TableRow>
                          ))
                        )}
                      </TableBody>
                    </Table>
                  </ResponsiveTableContainer>
                )}

                {/* Pagination */}
                <TablePagination
                  rowsPerPageOptions={isMobile ? [3, 5, 10] : [5, 10, 25, 50]}
                  component="div"
                  count={filteredTransactions.length}
                  rowsPerPage={rowsPerPage}
                  page={page}
                  onPageChange={handleChangePage}
                  onRowsPerPageChange={handleChangeRowsPerPage}
                  labelRowsPerPage={isMobile ? "" : "Rows:"}
                  labelDisplayedRows={({ from, to, count }) => 
                    isMobile ? `${from}-${to}/${count}` : `${from}-${to} of ${count}`
                  }
                  sx={{
                    '.MuiTablePagination-select': {
                      borderRadius: 1,
                    },
                    '.MuiTablePagination-selectIcon': {
                      color: '#1B5E20',
                    },
                    '.MuiTablePagination-toolbar': {
                      flexWrap: 'wrap',
                      justifyContent: isMobile ? 'center' : 'flex-end',
                    },
                    mt: 2,
                  }}
                />
              </Paper>
            )}

            {/* Mobile Filter Drawer */}
            <MobileFilterDrawer
              anchor="right"
              open={mobileFilterOpen}
              onClose={handleMobileFilterClose}
            >
              <Box sx={{ p: 2 }}>
                <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
                  <Typography variant="h6" fontWeight="bold" sx={{ color: '#1B5E20' }}>
                    Filters
                  </Typography>
                  <IconButton onClick={handleMobileFilterClose}>
                    <Close />
                  </IconButton>
                </Box>
                
                <Divider sx={{ mb: 2, borderColor: '#FFC107' }} />
                
                {/* Search */}
                <Typography variant="subtitle2" gutterBottom sx={{ color: '#1B5E20', fontWeight: 600 }}>
                  Search
                </Typography>
                <TextField
                  size="small"
                  fullWidth
                  placeholder="Search by category or description"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <Search fontSize="small" sx={{ color: '#1B5E20' }} />
                      </InputAdornment>
                    ),
                    endAdornment: searchTerm && (
                      <InputAdornment position="end">
                        <IconButton size="small" onClick={() => setSearchTerm('')}>
                          <Clear fontSize="small" sx={{ color: '#1B5E20' }} />
                        </IconButton>
                      </InputAdornment>
                    )
                  }}
                  sx={{ mb: 2 }}
                />
                
                {/* Transaction Type */}
                <Typography variant="subtitle2" gutterBottom sx={{ color: '#1B5E20', fontWeight: 600 }}>
                  Transaction Type
                </Typography>
                <Select
                  size="small"
                  fullWidth
                  value={filterType}
                  onChange={(e) => setFilterType(e.target.value)}
                  sx={{ mb: 2 }}
                >
                  <MenuItem value="all">All Types</MenuItem>
                  <MenuItem value="income">Income Only</MenuItem>
                  <MenuItem value="expense">Expense Only</MenuItem>
                </Select>

                {/* Category */}
                <Typography variant="subtitle2" gutterBottom sx={{ color: '#1B5E20', fontWeight: 600 }}>
                  Category
                </Typography>
                <Select
                  size="small"
                  fullWidth
                  value={filterCategory}
                  onChange={(e) => setFilterCategory(e.target.value)}
                  sx={{ mb: 2 }}
                >
                  {categories.map(cat => (
                    <MenuItem key={cat} value={cat}>
                      {cat === 'all' ? 'All Categories' : cat}
                    </MenuItem>
                  ))}
                </Select>

                {/* Sort By */}
                <Typography variant="subtitle2" gutterBottom sx={{ color: '#1B5E20', fontWeight: 600 }}>
                  Sort By
                </Typography>
                <Select
                  size="small"
                  fullWidth
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  sx={{ mb: 2 }}
                >
                  <MenuItem value="date">Date</MenuItem>
                  <MenuItem value="amount">Amount</MenuItem>
                  <MenuItem value="category">Category</MenuItem>
                </Select>

                {/* Sort Order */}
                <Typography variant="subtitle2" gutterBottom sx={{ color: '#1B5E20', fontWeight: 600 }}>
                  Sort Order
                </Typography>
                <Select
                  size="small"
                  fullWidth
                  value={sortOrder}
                  onChange={(e) => setSortOrder(e.target.value)}
                  sx={{ mb: 3 }}
                >
                  <MenuItem value="desc">Newest / Highest First</MenuItem>
                  <MenuItem value="asc">Oldest / Lowest First</MenuItem>
                </Select>

                {/* Action Buttons */}
                <Box display="flex" gap={1}>
                  <Button
                    fullWidth
                    variant="outlined"
                    size="medium"
                    onClick={clearFilters}
                    startIcon={<Clear />}
                    sx={{ borderColor: '#FFC107', color: '#FFC107' }}
                  >
                    Clear All
                  </Button>
                  <Button
                    fullWidth
                    variant="contained"
                    size="medium"
                    onClick={handleMobileFilterClose}
                    sx={{
                      background: 'linear-gradient(45deg, #1B5E20 30%, #4CAF50 90%)',
                    }}
                  >
                    Apply
                  </Button>
                </Box>
              </Box>
            </MobileFilterDrawer>

            {/* Mobile FAB for adding transaction */}
            <Zoom in={!showForm && isMobile && viewMode !== 'charts'}>
              <MobileFab 
                color="primary" 
                aria-label="add"
                onClick={toggleForm}
              >
                <AddIcon />
              </MobileFab>
            </Zoom>

            {/* Filter Menu - Desktop */}
            <Menu
              anchorEl={anchorEl}
              open={Boolean(anchorEl) && !isMobile}
              onClose={handleFilterMenuClose}
            >
              <Box sx={{ p: 2, minWidth: 250 }}>
                <Typography variant="subtitle2" gutterBottom fontWeight="bold" sx={{ color: '#1B5E20' }}>
                  Filter & Sort
                </Typography>
                <Divider sx={{ mb: 2, borderColor: '#FFC107' }} />
                
                <Typography variant="caption" color="text.secondary" gutterBottom>
                  Transaction Type
                </Typography>
                <Select
                  size="small"
                  fullWidth
                  value={filterType}
                  onChange={(e) => setFilterType(e.target.value)}
                  sx={{ mb: 2 }}
                >
                  <MenuItem value="all">All Types</MenuItem>
                  <MenuItem value="income">Income Only</MenuItem>
                  <MenuItem value="expense">Expense Only</MenuItem>
                </Select>

                <Typography variant="caption" color="text.secondary" gutterBottom>
                  Category
                </Typography>
                <Select
                  size="small"
                  fullWidth
                  value={filterCategory}
                  onChange={(e) => setFilterCategory(e.target.value)}
                  sx={{ mb: 2 }}
                >
                  {categories.map(cat => (
                    <MenuItem key={cat} value={cat}>
                      {cat === 'all' ? 'All Categories' : cat}
                    </MenuItem>
                  ))}
                </Select>

                <Typography variant="caption" color="text.secondary" gutterBottom>
                  Sort By
                </Typography>
                <Select
                  size="small"
                  fullWidth
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  sx={{ mb: 2 }}
                >
                  <MenuItem value="date">Date</MenuItem>
                  <MenuItem value="amount">Amount</MenuItem>
                  <MenuItem value="category">Category</MenuItem>
                </Select>

                <Typography variant="caption" color="text.secondary" gutterBottom>
                  Sort Order
                </Typography>
                <Select
                  size="small"
                  fullWidth
                  value={sortOrder}
                  onChange={(e) => setSortOrder(e.target.value)}
                  sx={{ mb: 2 }}
                >
                  <MenuItem value="desc">Newest / Highest First</MenuItem>
                  <MenuItem value="asc">Oldest / Lowest First</MenuItem>
                </Select>

                <Button
                  fullWidth
                  variant="outlined"
                  size="small"
                  onClick={clearFilters}
                  startIcon={<Clear />}
                  sx={{ borderColor: '#FFC107', color: '#FFC107' }}
                >
                  Clear All Filters
                </Button>
              </Box>
            </Menu>
            
            {/* Data Management Menu */}
            <Menu
              anchorEl={dataMenuAnchorEl}
              open={Boolean(dataMenuAnchorEl)}
              onClose={handleDataMenuClose}
            >
              <MenuItem onClick={resetToSample}>
                <Restore fontSize="small" sx={{ mr: 1, color: '#1B5E20' }} />
                Load Sample Data
              </MenuItem>
              <MenuItem component="label">
                <Upload fontSize="small" sx={{ mr: 1, color: '#1B5E20' }} />
                Import from CSV
                <input
                  type="file"
                  accept=".csv"
                  hidden
                  onChange={importFromCSV}
                />
              </MenuItem>
              <MenuItem onClick={clearAllData} sx={{ color: '#FFC107' }}>
                <DeleteSweep fontSize="small" sx={{ mr: 1 }} />
                Clear All Data
              </MenuItem>
            </Menu>
            
            {/* Export Menu */}
            <Menu
              anchorEl={exportAnchorEl}
              open={Boolean(exportAnchorEl)}
              onClose={handleExportMenuClose}
            >
              <MenuItem onClick={exportToCSV}>
                <TableChart fontSize="small" sx={{ mr: 1, color: '#1B5E20' }} />
                Export to CSV
              </MenuItem>
              <MenuItem onClick={exportToPDF}>
                <PictureAsPdf fontSize="small" sx={{ mr: 1, color: '#FFC107' }} />
                Export to PDF
              </MenuItem>
            </Menu>

            {/* Date Range Dialog */}
            <DateRangeDialog
              open={dateRangeDialogOpen}
              onClose={handleCloseDateRangeDialog}
              TransitionComponent={Transition}
              keepMounted
              fullScreen={isMobile}
            >
              <DialogTitle sx={{ 
                bgcolor: '#1B5E20', 
                color: '#FFFFFF', 
                display: 'flex', 
                alignItems: 'center', 
                gap: 1,
                py: { xs: 1.5, sm: 2 }
              }}>
                <DateRange />
                <Typography variant={isMobile ? "subtitle1" : "h6"}>
                  Select Date Range
                </Typography>
              </DialogTitle>
              <DialogContent dividers sx={{ p: { xs: 2, sm: 3 } }}>
                <Typography variant="subtitle2" gutterBottom sx={{ color: '#1B5E20', fontWeight: 600 }}>
                  Quick Select
                </Typography>
                <DateRangeContainer>
                  <QuickDateButton
                    variant="outlined"
                    size={isMobile ? "small" : "medium"}
                    onClick={() => setPresetDateRange('today')}
                    startIcon={<Today />}
                  >
                    Today
                  </QuickDateButton>
                  <QuickDateButton
                    variant="outlined"
                    size={isMobile ? "small" : "medium"}
                    onClick={() => setPresetDateRange('week')}
                    startIcon={<EventNote />}
                  >
                    7 Days
                  </QuickDateButton>
                  <QuickDateButton
                    variant="outlined"
                    size={isMobile ? "small" : "medium"}
                    onClick={() => setPresetDateRange('month')}
                    startIcon={<EventNote />}
                  >
                    30 Days
                  </QuickDateButton>
                  <QuickDateButton
                    variant="outlined"
                    size={isMobile ? "small" : "medium"}
                    onClick={() => setPresetDateRange('quarter')}
                    startIcon={<EventNote />}
                  >
                    3 Months
                  </QuickDateButton>
                  <QuickDateButton
                    variant="outlined"
                    size={isMobile ? "small" : "medium"}
                    onClick={() => setPresetDateRange('year')}
                    startIcon={<EventNote />}
                  >
                    12 Months
                  </QuickDateButton>
                </DateRangeContainer>

                <Divider sx={{ my: 2, borderColor: '#FFC107' }} />

                <Typography variant="subtitle2" gutterBottom sx={{ color: '#1B5E20', fontWeight: 600 }}>
                  Custom Range
                </Typography>
                
                <DateRangeContainer>
                  <TextField
                    label="Start Date"
                    type="date"
                    value={dateRange.startDate}
                    onChange={(e) => setDateRange({ ...dateRange, startDate: e.target.value, preset: 'custom' })}
                    fullWidth
                    InputLabelProps={{ shrink: true }}
                    size={isMobile ? "small" : "medium"}
                    sx={{
                      '& .MuiOutlinedInput-root': {
                        '& fieldset': {
                          borderColor: '#1B5E20',
                        },
                      },
                    }}
                  />
                  <TextField
                    label="End Date"
                    type="date"
                    value={dateRange.endDate}
                    onChange={(e) => setDateRange({ ...dateRange, endDate: e.target.value, preset: 'custom' })}
                    fullWidth
                    InputLabelProps={{ shrink: true }}
                    size={isMobile ? "small" : "medium"}
                    sx={{
                      '& .MuiOutlinedInput-root': {
                        '& fieldset': {
                          borderColor: '#1B5E20',
                        },
                      },
                    }}
                  />
                </DateRangeContainer>

                {dateRange.startDate && dateRange.endDate && new Date(dateRange.startDate) > new Date(dateRange.endDate) && (
                  <Alert severity="error" sx={{ mt: 2, borderRadius: 2 }}>
                    Start date cannot be after end date
                  </Alert>
                )}
              </DialogContent>
              <DialogActions sx={{ p: { xs: 1.5, sm: 2 }, bgcolor: '#F5F5F5', flexDirection: { xs: 'column', sm: 'row' } }}>
                <Button 
                  onClick={clearDateRange}
                  fullWidth={isMobile}
                  sx={{ color: '#FFC107' }}
                >
                  Clear
                </Button>
                <Button 
                  onClick={handleCloseDateRangeDialog}
                  variant="outlined"
                  fullWidth={isMobile}
                  sx={{ borderColor: '#1B5E20', color: '#1B5E20' }}
                >
                  Cancel
                </Button>
                <Button 
                  onClick={applyDateRange}
                  variant="contained"
                  fullWidth={isMobile}
                  disabled={dateRange.startDate && dateRange.endDate && new Date(dateRange.startDate) > new Date(dateRange.endDate)}
                  sx={{
                    background: 'linear-gradient(45deg, #1B5E20 30%, #4CAF50 90%)',
                    '&:hover': {
                      background: 'linear-gradient(45deg, #4CAF50 30%, #1B5E20 90%)',
                    },
                    '&:disabled': {
                      background: '#ccc',
                    }
                  }}
                >
                  Apply
                </Button>
              </DialogActions>
            </DateRangeDialog>

            {/* View Transaction Dialog */}
            <ViewDialog
              open={viewDialogOpen}
              onClose={handleCloseViewDialog}
              TransitionComponent={Transition}
              keepMounted
              fullScreen={isMobile}
            >
              <DialogTitle sx={{ 
                bgcolor: '#1B5E20', 
                color: '#FFFFFF', 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'space-between',
                py: { xs: 1.5, sm: 2 }
              }}>
                <Box display="flex" alignItems="center" gap={1}>
                  <Visibility />
                  <Typography variant={isMobile ? "subtitle1" : "h6"}>
                    Transaction Details
                  </Typography>
                </Box>
                <IconButton onClick={handleCloseViewDialog} size="small" sx={{ color: '#FFFFFF' }}>
                  <Close />
                </IconButton>
              </DialogTitle>
              <DialogContent dividers>
                {selectedTransaction && (
                  <Box>
                    <DetailItem>
                      <DetailLabel>Date:</DetailLabel>
                      <DetailValue>{new Date(selectedTransaction.date).toLocaleDateString()}</DetailValue>
                    </DetailItem>
                    <DetailItem>
                      <DetailLabel>Type:</DetailLabel>
                      <Chip
                        icon={selectedTransaction.type === 'income' ? <TrendingUp /> : <TrendingDown />}
                        label={selectedTransaction.type}
                        size="small"
                        sx={{
                          backgroundColor: selectedTransaction.type === 'income' ? '#1B5E20' : '#FFC107',
                          color: selectedTransaction.type === 'income' ? '#FFFFFF' : '#000000',
                        }}
                      />
                    </DetailItem>
                    <DetailItem>
                      <DetailLabel>Category:</DetailLabel>
                      <Chip
                        icon={<Category />}
                        label={selectedTransaction.category}
                        size="small"
                        sx={{ borderColor: '#1B5E20', color: '#1B5E20' }}
                        variant="outlined"
                      />
                    </DetailItem>
                    <DetailItem>
                      <DetailLabel>Amount:</DetailLabel>
                      <Box display="flex" alignItems="center" gap={1}>
                        {showMoney || isMoneyVisibleForTransaction(selectedTransaction.id) ? (
                          selectedTransaction.type === 'income' ? (
                            <IncomeCell>+{formatCurrency(selectedTransaction.amount)}</IncomeCell>
                          ) : (
                            <ExpenseCell>-{formatCurrency(selectedTransaction.amount)}</ExpenseCell>
                          )
                        ) : (
                          <Typography sx={{ color: '#666', fontWeight: 500 }}>
                            {formatHiddenCurrency()}
                          </Typography>
                        )}
                        <Tooltip title={isMoneyVisibleForTransaction(selectedTransaction.id) ? "Hide Amount" : "Show Amount"}>
                          <IconButton 
                            size="small" 
                            onClick={() => toggleTransactionMoneyVisibility(selectedTransaction.id)}
                            sx={{ color: '#1B5E20' }}
                          >
                            {isMoneyVisibleForTransaction(selectedTransaction.id) ? <VisibilityOff fontSize="small" /> : <VisibilityIcon fontSize="small" />}
                          </IconButton>
                        </Tooltip>
                      </Box>
                    </DetailItem>
                    <DetailItem>
                      <DetailLabel>Description:</DetailLabel>
                      <DetailValue>{selectedTransaction.description || 'No description provided'}</DetailValue>
                    </DetailItem>
                    <DetailItem>
                      <DetailLabel>Transaction ID:</DetailLabel>
                      <DetailValue sx={{ fontSize: '0.8rem', color: '#666' }}>{selectedTransaction.id}</DetailValue>
                    </DetailItem>
                  </Box>
                )}
              </DialogContent>
              <DialogActions sx={{ p: { xs: 1.5, sm: 2 }, bgcolor: '#F5F5F5' }}>
                <Button 
                  onClick={handleCloseViewDialog} 
                  variant="contained"
                  fullWidth={isMobile}
                  sx={{
                    background: 'linear-gradient(45deg, #1B5E20 30%, #4CAF50 90%)',
                  }}
                >
                  Close
                </Button>
              </DialogActions>
            </ViewDialog>

            {/* Snackbar for notifications */}
            <Snackbar
              open={snackbar.open}
              autoHideDuration={5000}
              onClose={handleCloseSnackbar}
              anchorOrigin={{ vertical: 'bottom', horizontal: isMobile ? 'center' : 'left' }}
            >
              <Alert 
                onClose={handleCloseSnackbar} 
                severity={snackbar.severity}
                sx={{ 
                  width: '100%',
                  borderLeft: `4px solid ${snackbar.severity === 'success' ? '#1B5E20' : '#FFC107'}` 
                }}
                variant="filled"
              >
                {snackbar.message}
              </Alert>
            </Snackbar>
          </Container>
        </Box>
      </EthioPattern>
    </ThemeProvider>
  );
}

export default Dashboard;