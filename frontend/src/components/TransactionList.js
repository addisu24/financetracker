import React, { useEffect, useState, useCallback, useRef } from "react";
import {
  Paper,
  Typography,
  Button,
  Box,
  Chip,
  IconButton,
  Avatar,
  alpha,
  useTheme,
  Skeleton,
  Fade,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TablePagination,
  TableSortLabel,
  Tooltip,
  InputBase,
  FormControl,
  Select,
  MenuItem,
  Badge,
  Zoom,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Grid,
  Divider,
  Slide,
  Container,
  ToggleButton,
  ToggleButtonGroup,
  Card,
  CardContent,
  CardActions,
  useMediaQuery,
  LinearProgress,
  Alert,
  Snackbar,
  Menu,
  ListItemIcon,
  ListItemText,
  Radio,
  RadioGroup,
  FormControlLabel,
  FormLabel,
  Checkbox,
  List,
  ListItem,
  Stepper,
  Step,
  StepLabel,
  StepContent,
  Fab,
  SpeedDial,
  SpeedDialAction,
  SpeedDialIcon,
  AppBar,
  Toolbar,
  IconButton as MuiIconButton,
  Drawer,
  ListItemButton,
  Collapse,
  AlertTitle,
  Rating,
  Tab,
  Tabs,
} from "@mui/material";
import {
  Timeline,
  TimelineItem,
  TimelineSeparator,
  TimelineConnector,
  TimelineContent,
  TimelineDot,
  TimelineOppositeContent,
} from "@mui/lab";
import { styled, keyframes } from "@mui/material/styles";
import {
  DeleteOutline,
  Edit,
  Visibility,
  TrendingUp,
  TrendingDown,
  AttachMoney,
  Fastfood,
  DirectionsCar,
  Business,
  Work,
  Category,
  Search,
  FilterList,
  Clear,
  DateRange,
  Download,
  Print,
  Refresh,
  Close,
  Save,
  Info,
  ViewList,
  ViewModule,
  PieChart as PieChartIcon,
  ShowChart,
  Receipt,
  AccountBalance,
  ShoppingCart,
  Restaurant,
  Home,
  LocalHospital,
  School,
  SportsEsports,
  Movie,
  FitnessCenter,
  GetApp,
  PictureAsPdf,
  TableChart,
  FileDownload,
  CloudDownload,
  Archive,
  Email,
  Share,
  MoreVert,
  Dashboard,
  Timeline as TimelineIcon,
  CompareArrows,
  Assessment,
  Notifications,
  Settings,
  AccountCircle,
  Menu as MenuIcon,
  ChevronLeft,
  ChevronRight,
  ExpandLess,
  ExpandMore,
  Star,
  StarBorder,
  CheckCircle,
  Warning,
  Error,
  Info as InfoIcon,
  Add,
  Remove,
  DragIndicator,
  Sort,
  ViewColumn,
  PlaylistAddCheck,
  AssessmentOutlined,
  TimelineOutlined,
  PieChartOutline,
  BarChartOutlined,
  ShowChartOutlined,
  BubbleChart,
  MultilineChart,
  ScatterPlot,
  TableRows,
  GridView,
  Apps,
  FilterAlt,
  FilterAltOff,
  Bookmark,
  BookmarkBorder,
  PushPin,
  PushPinOutlined,
} from "@mui/icons-material";
import {
  BarChart,
  Bar,
  PieChart,
  Pie,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip as RechartsTooltip,
  Legend,
  ResponsiveContainer,
  Cell,
  Area,
  AreaChart,
  ComposedChart,
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Treemap,
  Scatter,
  ScatterChart,
  ZAxis,
  Funnel,
  FunnelChart,
  LabelList,
  Sankey,
  Rectangle,
} from "recharts";
import * as XLSX from 'xlsx';
import jsPDF from 'jspdf';
import 'jspdf-autotable';
import { saveAs } from 'file-saver';
import { format, subDays, subMonths, subYears, startOfDay, isWithinInterval } from 'date-fns';
import { CSVLink } from 'react-csv';
import API from "../api";

// Ethio Telecom Brand Colors
const ethioTelecomColors = {
  primary: '#006B3F',    // Ethio Telecom Green
  secondary: '#FEDD00',   // Ethio Telecom Yellow
  darkGreen: '#004D2B',   // Darker Green
  lightGreen: '#E8F5E9',  // Light Green background
  darkYellow: '#CCB100',  // Darker Yellow
  lightYellow: '#FFF9C4', // Light Yellow background
  gradient: 'linear-gradient(135deg, #006B3F 0%, #FEDD00 100%)',
  gradientGreen: 'linear-gradient(135deg, #006B3F 0%, #004D2B 100%)',
  gradientYellow: 'linear-gradient(135deg, #FEDD00 0%, #CCB100 100%)',
};

// Animations
const float = keyframes`
  0% { transform: translateY(0px); }
  50% { transform: translateY(-10px); }
  100% { transform: translateY(0px); }
`;

const pulse = keyframes`
  0% { transform: scale(1); }
  50% { transform: scale(1.05); }
  100% { transform: scale(1); }
`;

const shimmer = keyframes`
  0% { background-position: -1000px 0; }
  100% { background-position: 1000px 0; }
`;

const glow = keyframes`
  0% { box-shadow: 0 0 5px rgba(0, 107, 63, 0.3); }
  50% { box-shadow: 0 0 20px rgba(254, 221, 0, 0.6); }
  100% { box-shadow: 0 0 5px rgba(0, 107, 63, 0.3); }
`;

const rotate = keyframes`
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
`;

// Transition for dialog
const Transition = React.forwardRef(function Transition(props, ref) {
  return <Slide direction="up" ref={ref} {...props} />;
});

// Styled Components with Ethio Telecom colors
const StyledPaper = styled(Paper)(({ theme }) => ({
  padding: theme.spacing(3),
  borderRadius: theme.spacing(2),
  backgroundColor: 'rgba(255, 255, 255, 0.97)',
  backdropFilter: "blur(10px)",
  border: `1px solid ${ethioTelecomColors.primary}`,
  boxShadow: `0 8px 32px ${alpha(ethioTelecomColors.primary, 0.15)}`,
  position: 'relative',
  overflow: 'hidden',
  transition: 'all 0.3s ease-in-out',
  '&::before': {
    content: '""',
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: '4px',
    background: `linear-gradient(90deg, ${ethioTelecomColors.primary} 0%, ${ethioTelecomColors.secondary} 50%, ${ethioTelecomColors.primary} 100%)`,
    animation: `${shimmer} 2s infinite`,
  },
  '&:hover': {
    boxShadow: `0 12px 48px ${alpha(ethioTelecomColors.primary, 0.25)}`,
    transform: 'translateY(-2px)',
  },
}));

const GradientText = styled(Typography)(({ theme }) => ({
  background: `linear-gradient(135deg, ${ethioTelecomColors.primary} 0%, ${ethioTelecomColors.darkGreen} 50%, ${ethioTelecomColors.secondary} 100%)`,
  WebkitBackgroundClip: 'text',
  WebkitTextFillColor: 'transparent',
  backgroundClip: 'text',
  fontWeight: 800,
  textShadow: '2px 2px 4px rgba(0,0,0,0.1)',
}));

const AnimatedBox = styled(Box)(({ theme, delay = 0 }) => ({
  animation: `${float} 3s ease-in-out infinite`,
  animationDelay: `${delay}s`,
}));

const SearchBox = styled(Box)(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  backgroundColor: alpha(ethioTelecomColors.primary, 0.04),
  borderRadius: theme.spacing(3),
  padding: theme.spacing(0.5, 1.5),
  transition: "all 0.3s ease-in-out",
  border: '1px solid transparent',
  "&:hover": {
    backgroundColor: alpha(ethioTelecomColors.primary, 0.06),
    borderColor: ethioTelecomColors.secondary,
    transform: 'scale(1.02)',
    boxShadow: `0 4px 12px ${alpha(ethioTelecomColors.secondary, 0.2)}`,
  },
  "&:focus-within": {
    backgroundColor: alpha(ethioTelecomColors.primary, 0.02),
    boxShadow: `0 0 0 3px ${alpha(ethioTelecomColors.secondary, 0.3)}`,
    borderColor: ethioTelecomColors.secondary,
    transform: 'scale(1.02)',
  },
}));

const StyledTableHead = styled(TableHead)(({ theme }) => ({
  "& .MuiTableCell-head": {
    backgroundColor: alpha(ethioTelecomColors.primary, 0.08),
    color: ethioTelecomColors.primary,
    fontWeight: 700,
    fontSize: "0.9rem",
    borderBottom: `2px solid ${alpha(ethioTelecomColors.secondary, 0.5)}`,
  },
}));

const StyledTableRow = styled(TableRow)(({ theme, type }) => ({
  transition: "all 0.3s ease-in-out",
  cursor: 'pointer',
  "&:hover": {
    backgroundColor: alpha(ethioTelecomColors.secondary, 0.1),
    transform: "scale(1.002)",
    boxShadow: `0 4px 12px ${alpha('#000', 0.08)}`,
  },
  "& .action-buttons": {
    opacity: 0.3,
    transition: "opacity 0.3s ease-in-out",
  },
  "&:hover .action-buttons": {
    opacity: 1,
  },
}));

const StyledTableCell = styled(TableCell)(({ theme }) => ({
  padding: theme.spacing(1.5, 2),
  fontSize: "0.95rem",
  borderBottom: `1px solid ${alpha(ethioTelecomColors.primary, 0.1)}`,
}));

const AmountCell = styled(Box)(({ theme, type }) => ({
  display: "flex",
  alignItems: "center",
  gap: theme.spacing(1),
  color: type === "income" ? ethioTelecomColors.primary : '#8B0000',
  fontWeight: 700,
  animation: type === "income" ? `${pulse} 2s ease-in-out infinite` : 'none',
}));

const CategoryChip = styled(Chip)(({ theme, categorycolor }) => ({
  borderRadius: theme.spacing(2),
  fontWeight: 600,
  fontSize: "0.8rem",
  height: 28,
  backgroundColor: alpha(categorycolor || ethioTelecomColors.primary, 0.15),
  color: categorycolor || ethioTelecomColors.primary,
  border: `1px solid ${alpha(categorycolor || ethioTelecomColors.primary, 0.3)}`,
  transition: 'all 0.3s ease-in-out',
  "& .MuiChip-icon": {
    color: "inherit",
    fontSize: "1rem",
  },
  "&:hover": {
    transform: 'scale(1.05)',
    backgroundColor: alpha(categorycolor || ethioTelecomColors.secondary, 0.2),
    borderColor: ethioTelecomColors.secondary,
    boxShadow: `0 2px 8px ${alpha(categorycolor || ethioTelecomColors.secondary, 0.3)}`,
  },
}));

const SummaryCard = styled(Box)(({ theme, color, bgColor }) => ({
  padding: theme.spacing(2.5),
  borderRadius: theme.spacing(3),
  background: bgColor || `linear-gradient(135deg, ${color || ethioTelecomColors.primary} 0%, ${alpha(color || ethioTelecomColors.primary, 0.8)} 100%)`,
  border: `1px solid ${alpha(ethioTelecomColors.secondary, 0.3)}`,
  textAlign: "center",
  transition: "all 0.3s ease-in-out",
  position: 'relative',
  overflow: 'hidden',
  color: '#FFFFFF',
  "&:hover": {
    transform: "translateY(-4px) scale(1.02)",
    borderColor: ethioTelecomColors.secondary,
    boxShadow: `0 12px 24px ${alpha('#000', 0.3)}`,
    '&::after': {
      transform: 'translateX(100%)',
    },
  },
  '&::after': {
    content: '""',
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    background: `linear-gradient(90deg, transparent, ${alpha('#FFFFFF', 0.2)}, transparent)`,
    transform: 'translateX(-100%)',
    transition: 'transform 0.6s ease-in-out',
  },
}));

const ActionButton = styled(IconButton)(({ theme, actioncolor }) => ({
  margin: theme.spacing(0, 0.5),
  backgroundColor: alpha(actioncolor || ethioTelecomColors.primary, 0.1),
  color: actioncolor || ethioTelecomColors.primary,
  transition: 'all 0.3s ease-in-out',
  "&:hover": {
    backgroundColor: alpha(actioncolor || ethioTelecomColors.secondary, 0.2),
    color: ethioTelecomColors.secondary,
    transform: 'scale(1.1) rotate(5deg)',
    boxShadow: `0 4px 12px ${alpha(actioncolor || ethioTelecomColors.secondary, 0.3)}`,
  },
}));

const DetailItem = styled(Box)(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  gap: theme.spacing(2),
  padding: theme.spacing(2),
  borderRadius: theme.spacing(2),
  backgroundColor: alpha(ethioTelecomColors.primary, 0.03),
  border: `1px solid ${alpha(ethioTelecomColors.primary, 0.1)}`,
  transition: 'all 0.3s ease-in-out',
  "&:hover": {
    backgroundColor: alpha(ethioTelecomColors.secondary, 0.08),
    borderColor: ethioTelecomColors.secondary,
    transform: 'translateX(4px)',
    boxShadow: `0 4px 12px ${alpha(ethioTelecomColors.secondary, 0.2)}`,
  },
}));

const FilterSelect = styled(Select)(({ theme }) => ({
  borderRadius: theme.spacing(3),
  backgroundColor: 'white',
  transition: 'all 0.3s ease-in-out',
  '& .MuiOutlinedInput-notchedOutline': {
    borderColor: alpha(ethioTelecomColors.primary, 0.3),
  },
  '&:hover .MuiOutlinedInput-notchedOutline': {
    borderColor: ethioTelecomColors.secondary,
  },
  '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
    borderColor: ethioTelecomColors.primary,
    borderWidth: '2px',
  },
  '&:hover': {
    transform: 'translateY(-1px)',
    boxShadow: `0 4px 12px ${alpha(ethioTelecomColors.secondary, 0.2)}`,
  },
}));

const StyledDialog = styled(Dialog)(({ theme }) => ({
  '& .MuiDialog-paper': {
    borderRadius: theme.spacing(4),
    backgroundColor: 'rgba(255, 255, 255, 0.98)',
    backdropFilter: 'blur(20px)',
    border: `1px solid ${ethioTelecomColors.secondary}`,
    backgroundImage: 'none',
    boxShadow: `0 24px 48px rgba(0, 0, 0, 0.2)`,
    animation: `${float} 3s ease-in-out infinite`,
  },
}));

const StyledCard = styled(Card)(({ theme, type }) => ({
  borderRadius: theme.spacing(3),
  backgroundColor: type === 'income' ? ethioTelecomColors.primary : '#8B0000',
  border: `1px solid ${alpha(ethioTelecomColors.secondary, 0.3)}`,
  transition: 'all 0.4s ease-in-out',
  position: 'relative',
  overflow: 'visible',
  color: '#FFFFFF',
  '&:hover': {
    transform: 'translateY(-8px) scale(1.02)',
    boxShadow: `0 20px 40px ${alpha('#000', 0.3)}`,
    borderColor: ethioTelecomColors.secondary,
    '& .card-actions': {
      opacity: 1,
      transform: 'translateY(0)',
    },
    '&::before': {
      transform: 'scaleX(1)',
    },
  },
  '&::before': {
    content: '""',
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: '4px',
    background: type === 'income' 
      ? `linear-gradient(90deg, ${ethioTelecomColors.secondary}, #FFFFFF)` 
      : 'linear-gradient(90deg, #FFD700, #FFFFFF)',
    borderTopLeftRadius: theme.spacing(3),
    borderTopRightRadius: theme.spacing(3),
    transform: 'scaleX(0)',
    transition: 'transform 0.4s ease-in-out',
  },
}));

const ViewToggle = styled(ToggleButtonGroup)(({ theme }) => ({
  backgroundColor: 'white',
  borderRadius: theme.spacing(4),
  padding: theme.spacing(0.5),
  boxShadow: `0 2px 8px ${alpha('#000', 0.05)}`,
  '& .MuiToggleButton-root': {
    border: 'none',
    borderRadius: theme.spacing(4),
    padding: theme.spacing(1, 2.5),
    color: ethioTelecomColors.primary,
    transition: 'all 0.3s ease-in-out',
    '&.Mui-selected': {
      backgroundColor: alpha(ethioTelecomColors.secondary, 0.2),
      color: ethioTelecomColors.secondary,
      '&:hover': {
        backgroundColor: alpha(ethioTelecomColors.secondary, 0.3),
      },
    },
    '&:hover': {
      backgroundColor: alpha(ethioTelecomColors.primary, 0.08),
      transform: 'scale(1.05)',
    },
  },
}));

const ChartContainer = styled(Paper)(({ theme }) => ({
  padding: theme.spacing(3),
  borderRadius: theme.spacing(3),
  backgroundColor: 'white',
  border: `1px solid ${alpha(ethioTelecomColors.secondary, 0.3)}`,
  height: '100%',
  minHeight: 400,
  transition: 'all 0.3s ease-in-out',
  '&:hover': {
    boxShadow: `0 12px 24px ${alpha(ethioTelecomColors.secondary, 0.2)}`,
    transform: 'translateY(-2px)',
  },
}));

const DownloadButton = styled(Button)(({ theme }) => ({
  borderRadius: theme.spacing(3),
  padding: theme.spacing(1, 3),
  background: ethioTelecomColors.gradient,
  color: 'white',
  transition: 'all 0.3s ease-in-out',
  '&:hover': {
    transform: 'translateY(-2px) scale(1.05)',
    boxShadow: `0 8px 16px ${alpha(ethioTelecomColors.primary, 0.4)}`,
    '& .download-icon': {
      animation: `${float} 1s ease-in-out infinite`,
    },
  },
  '& .download-icon': {
    transition: 'all 0.3s ease-in-out',
  },
}));

const FloatingActionButton = styled(Fab)(({ theme }) => ({
  position: 'fixed',
  bottom: theme.spacing(4),
  right: theme.spacing(4),
  background: ethioTelecomColors.gradient,
  color: 'white',
  '&:hover': {
    transform: 'scale(1.1) rotate(90deg)',
    boxShadow: `0 8px 16px ${alpha(ethioTelecomColors.secondary, 0.4)}`,
  },
}));

const StyledSpeedDial = styled(SpeedDial)(({ theme }) => ({
  position: 'fixed',
  bottom: theme.spacing(4),
  right: theme.spacing(4),
  '& .MuiSpeedDial-fab': {
    background: ethioTelecomColors.gradient,
    '&:hover': {
      transform: 'scale(1.1)',
    },
  },
}));

const StyledAppBar = styled(AppBar)(({ theme }) => ({
  background: 'rgba(255, 255, 255, 0.95)',
  backdropFilter: 'blur(10px)',
  boxShadow: `0 2px 20px ${alpha(ethioTelecomColors.secondary, 0.2)}`,
  borderBottom: `1px solid ${alpha(ethioTelecomColors.secondary, 0.3)}`,
}));

const DrawerHeader = styled('div')(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  padding: theme.spacing(2),
  justifyContent: 'space-between',
  borderBottom: `1px solid ${alpha(ethioTelecomColors.secondary, 0.3)}`,
}));

const StyledTabs = styled(Tabs)(({ theme }) => ({
  '& .MuiTabs-indicator': {
    backgroundColor: ethioTelecomColors.secondary,
    height: 3,
  },
  '& .MuiTab-root': {
    color: ethioTelecomColors.primary,
    '&.Mui-selected': {
      color: ethioTelecomColors.secondary,
    },
  },
}));

const getCategoryIcon = (category) => {
  switch(category?.toLowerCase()) {
    case 'food': return <Restaurant fontSize="small" />;
    case 'transport': return <DirectionsCar fontSize="small" />;
    case 'business': return <Business fontSize="small" />;
    case 'salary': return <Work fontSize="small" />;
    case 'shopping': return <ShoppingCart fontSize="small" />;
    case 'entertainment': return <Movie fontSize="small" />;
    case 'bills': return <Receipt fontSize="small" />;
    case 'health': return <LocalHospital fontSize="small" />;
    case 'education': return <School fontSize="small" />;
    case 'sports': return <FitnessCenter fontSize="small" />;
    case 'home': return <Home fontSize="small" />;
    case 'gift': return <Card fontSize="small" />;
    default: return <Category fontSize="small" />;
  }
};

const getCategoryColor = (category) => {
  switch(category?.toLowerCase()) {
    case 'food': return '#8B4513';
    case 'transport': return '#2F4F4F';
    case 'business': return '#000080';
    case 'salary': return ethioTelecomColors.primary;
    case 'shopping': return '#800080';
    case 'entertainment': return '#8B8000';
    case 'bills': return '#B22222';
    case 'health': return '#008B8B';
    case 'education': return '#4B0082';
    case 'sports': return '#CD5C5C';
    case 'home': return '#2E8B57';
    case 'gift': return '#B8860B';
    default: return ethioTelecomColors.primary;
  }
};

const getCategoryGradient = (category) => {
  const color = getCategoryColor(category);
  return `linear-gradient(135deg, ${color} 0%, ${alpha(color, 0.7)} 100%)`;
};

function TransactionList() {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const isTablet = useMediaQuery(theme.breakpoints.down('md'));
  
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [orderBy, setOrderBy] = useState("date");
  const [order, setOrder] = useState("desc");
  const [searchTerm, setSearchTerm] = useState("");
  const [typeFilter, setTypeFilter] = useState("all");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [dateFilter, setDateFilter] = useState("all");
  const [viewMode, setViewMode] = useState('table');
  const [chartType, setChartType] = useState('bar');
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [dateRange, setDateRange] = useState({ start: null, end: null });
  const [showFilters, setShowFilters] = useState(false);
  const [sortBy, setSortBy] = useState('date');
  const [sortDirection, setSortDirection] = useState('desc');
  const [bookmarkedTransactions, setBookmarkedTransactions] = useState([]);
  const [pinnedTransactions, setPinnedTransactions] = useState([]);
  const [selectedTransactions, setSelectedTransactions] = useState([]);
  const [bulkMode, setBulkMode] = useState(false);
  const [exportFormat, setExportFormat] = useState('excel');
  const [exportDialogOpen, setExportDialogOpen] = useState(false);
  const [exportOptions, setExportOptions] = useState({
    includeHeaders: true,
    includeSummary: true,
    dateRange: 'all',
    columns: ['date', 'description', 'category', 'type', 'amount'],
  });
  const [notification, setNotification] = useState({ open: false, message: '', severity: 'success' });
  const [anchorEl, setAnchorEl] = useState(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [activeTab, setActiveTab] = useState(0);
  const [statsPeriod, setStatsPeriod] = useState('month');
  const [trendData, setTrendData] = useState([]);
  const [forecastData, setForecastData] = useState([]);
  const [insights, setInsights] = useState([]);
  const [selectedMetric, setSelectedMetric] = useState('amount');
  const [comparisonData, setComparisonData] = useState([]);
  
  // Dialog states
  const [viewDialogOpen, setViewDialogOpen] = useState(false);
  const [editDialogOpen, setEditDialogOpen] = useState(false);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [bulkDeleteDialogOpen, setBulkDeleteDialogOpen] = useState(false);
  const [selectedTransaction, setSelectedTransaction] = useState(null);
  const [editFormData, setEditFormData] = useState({
    amount: "",
    type: "income",
    category: "Food",
    description: "",
    date: "",
  });

  const categories = ["Food", "Salary", "Transport", "Business", "Shopping", "Entertainment", "Bills", "Health", "Education", "Sports", "Home", "Gift", "Other"];

  // Refs
  const tableRef = useRef(null);
  const fileInputRef = useRef(null);

  useEffect(() => {
    loadTransactions();
    loadBookmarks();
    loadPinned();
  }, []);

  useEffect(() => {
    calculateTrends();
    generateInsights();
  }, [transactions, statsPeriod]);

  const loadTransactions = async () => {
    try {
      setLoading(true);
      const response = await API.get("/transactions");
      setTransactions(response.data);
      showNotification('Transactions loaded successfully!', 'success');
    } catch (error) {
      console.error("Error loading transactions:", error);
      showNotification('Error loading transactions. Please try again.', 'error');
    } finally {
      setLoading(false);
    }
  };

  const loadBookmarks = () => {
    const saved = localStorage.getItem('bookmarkedTransactions');
    if (saved) {
      setBookmarkedTransactions(JSON.parse(saved));
    }
  };

  const loadPinned = () => {
    const saved = localStorage.getItem('pinnedTransactions');
    if (saved) {
      setPinnedTransactions(JSON.parse(saved));
    }
  };

  const showNotification = (message, severity) => {
    setNotification({ open: true, message, severity });
  };

  const handleCloseNotification = () => {
    setNotification({ ...notification, open: false });
  };

  // View Dialog Handlers
  const handleView = (transaction) => {
    setSelectedTransaction(transaction);
    setViewDialogOpen(true);
  };

  const handleCloseView = () => {
    setViewDialogOpen(false);
    setSelectedTransaction(null);
  };

  // Edit Dialog Handlers
  const handleEdit = (transaction) => {
    setSelectedTransaction(transaction);
    setEditFormData({
      amount: transaction.amount,
      type: transaction.type,
      category: transaction.category,
      description: transaction.description || "",
      date: transaction.date,
    });
    setEditDialogOpen(true);
  };

  const handleCloseEdit = () => {
    setEditDialogOpen(false);
    setSelectedTransaction(null);
    setEditFormData({
      amount: "",
      type: "income",
      category: "Food",
      description: "",
      date: "",
    });
  };

  const handleEditChange = (e) => {
    setEditFormData({ ...editFormData, [e.target.name]: e.target.value });
  };

  const handleSaveEdit = async () => {
    if (!editFormData.amount || !editFormData.date) {
      showNotification('Amount and Date are required', 'warning');
      return;
    }

    try {
      await API.put(`/transactions/${selectedTransaction.id}`, editFormData);
      await loadTransactions();
      handleCloseEdit();
      showNotification('Transaction updated successfully!', 'success');
    } catch (error) {
      console.error("Error updating transaction:", error);
      showNotification('Error updating transaction. Please try again.', 'error');
    }
  };

  // Delete Dialog Handlers
  const handleDeleteClick = (transaction) => {
    setSelectedTransaction(transaction);
    setDeleteDialogOpen(true);
  };

  const handleCloseDelete = () => {
    setDeleteDialogOpen(false);
    setSelectedTransaction(null);
  };

  const handleConfirmDelete = async () => {
    try {
      await API.delete(`/transactions/${selectedTransaction.id}`);
      setTransactions(transactions.filter((t) => t.id !== selectedTransaction.id));
      handleCloseDelete();
      showNotification('Transaction deleted successfully!', 'success');
    } catch (error) {
      console.error("Error deleting transaction:", error);
      showNotification('Error deleting transaction. Please try again.', 'error');
    }
  };

  // Bulk Delete
  const handleBulkDeleteClick = () => {
    if (selectedTransactions.length === 0) {
      showNotification('Please select transactions to delete', 'warning');
      return;
    }
    setBulkDeleteDialogOpen(true);
  };

  const handleConfirmBulkDelete = async () => {
    try {
      await Promise.all(selectedTransactions.map(id => API.delete(`/transactions/${id}`)));
      setTransactions(transactions.filter(t => !selectedTransactions.includes(t.id)));
      setSelectedTransactions([]);
      setBulkDeleteDialogOpen(false);
      showNotification(`${selectedTransactions.length} transactions deleted successfully!`, 'success');
    } catch (error) {
      console.error("Error deleting transactions:", error);
      showNotification('Error deleting transactions. Please try again.', 'error');
    }
  };

  // Bookmark handlers
  const handleBookmark = (transaction) => {
    let updated;
    if (bookmarkedTransactions.includes(transaction.id)) {
      updated = bookmarkedTransactions.filter(id => id !== transaction.id);
      showNotification('Transaction removed from bookmarks', 'info');
    } else {
      updated = [...bookmarkedTransactions, transaction.id];
      showNotification('Transaction bookmarked!', 'success');
    }
    setBookmarkedTransactions(updated);
    localStorage.setItem('bookmarkedTransactions', JSON.stringify(updated));
  };

  const handlePin = (transaction) => {
    let updated;
    if (pinnedTransactions.includes(transaction.id)) {
      updated = pinnedTransactions.filter(id => id !== transaction.id);
      showNotification('Transaction unpinned', 'info');
    } else {
      updated = [...pinnedTransactions, transaction.id];
      showNotification('Transaction pinned!', 'success');
    }
    setPinnedTransactions(updated);
    localStorage.setItem('pinnedTransactions', JSON.stringify(updated));
  };

  // Selection handlers
  const handleSelectAll = () => {
    if (selectedTransactions.length === paginatedTransactions.length) {
      setSelectedTransactions([]);
    } else {
      setSelectedTransactions(paginatedTransactions.map(t => t.id));
    }
  };

  const handleSelectTransaction = (id) => {
    setSelectedTransactions(prev =>
      prev.includes(id) ? prev.filter(tId => tId !== id) : [...prev, id]
    );
  };

  // Export functions
  const handleExportClick = () => {
    setExportDialogOpen(true);
  };

  const handleExportClose = () => {
    setExportDialogOpen(false);
  };

  const exportToExcel = () => {
    try {
      const dataToExport = exportOptions.dateRange === 'all' 
        ? filteredTransactions 
        : filterTransactionsByDateRange(filteredTransactions, exportOptions.dateRange);

      const worksheet = XLSX.utils.json_to_sheet(dataToExport.map(t => ({
        Date: formatDate(t.date),
        Description: t.description || '-',
        Category: t.category,
        Type: t.type,
        Amount: t.amount,
      })));

      const workbook = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(workbook, worksheet, "Transactions");

      if (exportOptions.includeSummary) {
        const summarySheet = XLSX.utils.json_to_sheet([{
          'Total Income': totalIncome,
          'Total Expenses': totalExpenses,
          'Balance': balance,
          'Average Transaction': filteredTransactions.length > 0 
            ? filteredTransactions.reduce((sum, t) => sum + Number(t.amount), 0) / filteredTransactions.length 
            : 0,
          'Transaction Count': filteredTransactions.length,
        }]);
        XLSX.utils.book_append_sheet(workbook, summarySheet, "Summary");
      }

      XLSX.writeFile(workbook, `transactions_${format(new Date(), 'yyyy-MM-dd_HH-mm')}.xlsx`);
      handleExportClose();
      showNotification('Excel file downloaded successfully!', 'success');
    } catch (error) {
      console.error('Error exporting to Excel:', error);
      showNotification('Error exporting to Excel', 'error');
    }
  };

  const exportToPDF = () => {
    try {
      const doc = new jsPDF();
      
      // Add header with Ethio Telecom colors
      doc.setFillColor(0, 107, 63); // Ethio Telecom Green
      doc.rect(0, 0, 210, 30, 'F');
      doc.setTextColor(254, 221, 0); // Ethio Telecom Yellow
      doc.setFontSize(20);
      doc.text('Transaction Report', 105, 20, { align: 'center' });
      
      doc.setTextColor(0, 0, 0);
      doc.setFontSize(10);
      doc.text(`Generated: ${format(new Date(), 'yyyy-MM-dd HH:mm')}`, 20, 40);
      
      // Add summary
      doc.setFontSize(12);
      doc.text('Summary', 20, 50);
      
      doc.setFontSize(10);
      doc.text(`Total Income: $${totalIncome.toFixed(2)}`, 20, 60);
      doc.text(`Total Expenses: $${totalExpenses.toFixed(2)}`, 20, 65);
      doc.text(`Balance: $${balance.toFixed(2)}`, 20, 70);
      doc.text(`Total Transactions: ${filteredTransactions.length}`, 20, 75);
      
      // Add table
      const tableData = filteredTransactions.map(t => [
        formatDate(t.date),
        t.description || '-',
        t.category,
        t.type,
        `$${t.amount.toFixed(2)}`,
      ]);
      
      doc.autoTable({
        startY: 85,
        head: [['Date', 'Description', 'Category', 'Type', 'Amount']],
        body: tableData,
        theme: 'striped',
        headStyles: { fillColor: [0, 107, 63] }, // Ethio Telecom Green
        styles: { fontSize: 8 },
        columnStyles: {
          0: { cellWidth: 30 },
          1: { cellWidth: 50 },
          2: { cellWidth: 25 },
          3: { cellWidth: 20 },
          4: { cellWidth: 25 },
        },
      });
      
      doc.save(`transactions_${format(new Date(), 'yyyy-MM-dd_HH-mm')}.pdf`);
      handleExportClose();
      showNotification('PDF file downloaded successfully!', 'success');
    } catch (error) {
      console.error('Error exporting to PDF:', error);
      showNotification('Error exporting to PDF', 'error');
    }
  };

  const exportToCSV = () => {
    try {
      const headers = ['Date', 'Description', 'Category', 'Type', 'Amount'];
      const data = filteredTransactions.map(t => [
        formatDate(t.date),
        t.description || '-',
        t.category,
        t.type,
        t.amount,
      ]);
      
      const csvContent = [
        headers.join(','),
        ...data.map(row => row.join(','))
      ].join('\n');
      
      const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
      saveAs(blob, `transactions_${format(new Date(), 'yyyy-MM-dd_HH-mm')}.csv`);
      
      handleExportClose();
      showNotification('CSV file downloaded successfully!', 'success');
    } catch (error) {
      console.error('Error exporting to CSV:', error);
      showNotification('Error exporting to CSV', 'error');
    }
  };

  const handleExport = () => {
    switch (exportFormat) {
      case 'excel':
        exportToExcel();
        break;
      case 'pdf':
        exportToPDF();
        break;
      case 'csv':
        exportToCSV();
        break;
      default:
        break;
    }
  };

  const handleViewModeChange = (event, newMode) => {
    if (newMode !== null) {
      setViewMode(newMode);
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return format(date, 'MMM dd, yyyy HH:mm');
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 2,
    }).format(amount);
  };

  const handleRequestSort = (property) => {
    const isAsc = orderBy === property && order === "asc";
    setOrder(isAsc ? "desc" : "asc");
    setOrderBy(property);
  };

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  const clearFilters = () => {
    setSearchTerm("");
    setTypeFilter("all");
    setCategoryFilter("all");
    setDateFilter("all");
    setSelectedCategories([]);
    showNotification('All filters cleared', 'info');
  };

  const filterTransactionsByDateRange = (transactions, range) => {
    const now = new Date();
    let startDate;
    
    switch (range) {
      case 'today':
        startDate = startOfDay(now);
        break;
      case 'week':
        startDate = subDays(now, 7);
        break;
      case 'month':
        startDate = subMonths(now, 1);
        break;
      case 'quarter':
        startDate = subMonths(now, 3);
        break;
      case 'year':
        startDate = subYears(now, 1);
        break;
      default:
        return transactions;
    }
    
    return transactions.filter(t => new Date(t.date) >= startDate);
  };

  // Filter and sort transactions
  const filteredTransactions = transactions
    .filter((t) => {
      const matchesSearch = 
        t.description?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        t.category?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        t.amount.toString().includes(searchTerm);
      
      const matchesType = typeFilter === "all" || t.type === typeFilter;
      const matchesCategory = categoryFilter === "all" || t.category === categoryFilter;
      const matchesSelectedCategories = selectedCategories.length === 0 || selectedCategories.includes(t.category);
      
      let matchesDate = true;
      if (dateFilter !== "all") {
        const transactionDate = new Date(t.date);
        const today = new Date();
        const daysDiff = Math.floor((today - transactionDate) / (1000 * 60 * 60 * 24));
        
        if (dateFilter === "today") matchesDate = daysDiff === 0;
        else if (dateFilter === "week") matchesDate = daysDiff <= 7;
        else if (dateFilter === "month") matchesDate = daysDiff <= 30;
        else if (dateFilter === "quarter") matchesDate = daysDiff <= 90;
        else if (dateFilter === "year") matchesDate = daysDiff <= 365;
      }
      
      return matchesSearch && matchesType && matchesCategory && matchesDate && matchesSelectedCategories;
    })
    .sort((a, b) => {
      const isAsc = order === "asc";
      let comparison = 0;
      
      switch (orderBy) {
        case "amount":
          comparison = a.amount - b.amount;
          break;
        case "date":
          comparison = new Date(a.date) - new Date(b.date);
          break;
        case "category":
          comparison = a.category.localeCompare(b.category);
          break;
        case "type":
          comparison = a.type.localeCompare(b.type);
          break;
        default:
          comparison = 0;
      }
      
      return isAsc ? comparison : -comparison;
    });

  const paginatedTransactions = filteredTransactions.slice(
    page * rowsPerPage,
    page * rowsPerPage + rowsPerPage
  );

  // Calculate summary statistics
  const totalIncome = filteredTransactions
    .filter(t => t.type === "income")
    .reduce((sum, t) => sum + Number(t.amount), 0);
  
  const totalExpenses = filteredTransactions
    .filter(t => t.type === "expense")
    .reduce((sum, t) => sum + Number(t.amount), 0);
  
  const balance = totalIncome - totalExpenses;

  // Get unique categories for filter
  const uniqueCategories = ["all", ...new Set(transactions.map(t => t.category))];

  // Prepare chart data
  const getCategoryChartData = () => {
    const categoryMap = new Map();
    
    filteredTransactions.forEach(t => {
      const amount = Number(t.amount);
      if (categoryMap.has(t.category)) {
        categoryMap.set(t.category, {
          ...categoryMap.get(t.category),
          [t.type]: (categoryMap.get(t.category)[t.type] || 0) + amount,
          total: (categoryMap.get(t.category).total || 0) + amount,
        });
      } else {
        categoryMap.set(t.category, {
          category: t.category,
          income: t.type === 'income' ? amount : 0,
          expense: t.type === 'expense' ? amount : 0,
          total: amount,
          color: getCategoryColor(t.category),
        });
      }
    });
    
    return Array.from(categoryMap.values());
  };

  const getTimeChartData = () => {
    const timeMap = new Map();
    const now = new Date();
    const daysToShow = 30;
    
    for (let i = daysToShow - 1; i >= 0; i--) {
      const date = subDays(now, i);
      const dateStr = format(date, 'yyyy-MM-dd');
      timeMap.set(dateStr, {
        date: dateStr,
        displayDate: format(date, 'MMM dd'),
        income: 0,
        expense: 0,
        balance: 0,
      });
    }
    
    filteredTransactions.forEach(t => {
      const dateStr = format(new Date(t.date), 'yyyy-MM-dd');
      if (timeMap.has(dateStr)) {
        const entry = timeMap.get(dateStr);
        if (t.type === 'income') {
          entry.income += Number(t.amount);
        } else {
          entry.expense += Number(t.amount);
        }
        entry.balance = entry.income - entry.expense;
      }
    });
    
    return Array.from(timeMap.values());
  };

  const getTypeChartData = () => {
    return [
      { name: 'Income', value: totalIncome, color: ethioTelecomColors.primary },
      { name: 'Expenses', value: totalExpenses, color: '#8B0000' },
    ];
  };

  const getMonthlyTrendData = () => {
    const monthlyMap = new Map();
    const monthsToShow = 12;
    
    for (let i = monthsToShow - 1; i >= 0; i--) {
      const date = subMonths(new Date(), i);
      const monthKey = format(date, 'yyyy-MM');
      monthlyMap.set(monthKey, {
        month: format(date, 'MMM yyyy'),
        income: 0,
        expense: 0,
        balance: 0,
      });
    }
    
    filteredTransactions.forEach(t => {
      const monthKey = format(new Date(t.date), 'yyyy-MM');
      if (monthlyMap.has(monthKey)) {
        const entry = monthlyMap.get(monthKey);
        if (t.type === 'income') {
          entry.income += Number(t.amount);
        } else {
          entry.expense += Number(t.amount);
        }
        entry.balance = entry.income - entry.expense;
      }
    });
    
    return Array.from(monthlyMap.values());
  };

  const calculateTrends = () => {
    const monthlyData = getMonthlyTrendData();
    setTrendData(monthlyData);
    
    // Simple forecasting (moving average)
    if (monthlyData.length >= 3) {
      const lastThree = monthlyData.slice(-3);
      const avgIncome = lastThree.reduce((sum, d) => sum + d.income, 0) / 3;
      const avgExpense = lastThree.reduce((sum, d) => sum + d.expense, 0) / 3;
      
      const forecast = [];
      for (let i = 1; i <= 3; i++) {
        const nextDate = new Date();
        nextDate.setMonth(nextDate.getMonth() + i);
        forecast.push({
          month: format(nextDate, 'MMM yyyy'),
          income: avgIncome * (1 + i * 0.05), // 5% growth assumption
          expense: avgExpense * (1 + i * 0.03), // 3% growth assumption
          balance: avgIncome * (1 + i * 0.05) - avgExpense * (1 + i * 0.03),
          isForecast: true,
        });
      }
      setForecastData(forecast);
    }
  };

  const generateInsights = () => {
    const insights = [];
    
    // Highest spending category
    const categoryExpenses = {};
    filteredTransactions
      .filter(t => t.type === 'expense')
      .forEach(t => {
        categoryExpenses[t.category] = (categoryExpenses[t.category] || 0) + t.amount;
      });
    
    const topCategory = Object.entries(categoryExpenses)
      .sort((a, b) => b[1] - a[1])[0];
    
    if (topCategory) {
      insights.push({
        type: 'warning',
        title: 'Highest Spending Category',
        message: `You spent the most on ${topCategory[0]}: ${formatCurrency(topCategory[1])}`,
        icon: <Warning color="warning" />,
      });
    }
    
    // Savings rate
    if (totalIncome > 0) {
      const savingsRate = (balance / totalIncome) * 100;
      insights.push({
        type: savingsRate >= 20 ? 'success' : savingsRate >= 10 ? 'info' : 'warning',
        title: 'Savings Rate',
        message: `Your savings rate is ${savingsRate.toFixed(1)}%`,
        icon: savingsRate >= 20 ? <CheckCircle color="success" /> : <InfoIcon color="info" />,
      });
    }
    
    // Transaction frequency
    if (filteredTransactions.length > 0) {
      const oldestDate = new Date(Math.min(...filteredTransactions.map(t => new Date(t.date))));
      const daysRange = Math.ceil((new Date() - oldestDate) / (1000 * 60 * 60 * 24));
      const avgPerDay = filteredTransactions.length / daysRange;
      insights.push({
        type: 'info',
        title: 'Transaction Frequency',
        message: `Average ${avgPerDay.toFixed(1)} transactions per day`,
        icon: <InfoIcon color="info" />,
      });
    }
    
    // Large transactions
    const largeTransactions = filteredTransactions.filter(t => t.amount > 1000);
    if (largeTransactions.length > 0) {
      insights.push({
        type: 'info',
        title: 'Large Transactions',
        message: `You have ${largeTransactions.length} transactions over $1,000`,
        icon: <InfoIcon color="info" />,
      });
    }
    
    setInsights(insights);
  };

  const categoryChartData = getCategoryChartData();
  const timeChartData = getTimeChartData();
  const typeChartData = getTypeChartData();
  const monthlyTrendData = getMonthlyTrendData();

  // Render Table View
  const renderTableView = () => (
    <>
      {bulkMode && (
        <Box sx={{ mb: 2, p: 2, bgcolor: alpha(ethioTelecomColors.secondary, 0.1), borderRadius: 2 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
              <Checkbox
                checked={selectedTransactions.length === paginatedTransactions.length && paginatedTransactions.length > 0}
                indeterminate={selectedTransactions.length > 0 && selectedTransactions.length < paginatedTransactions.length}
                onChange={handleSelectAll}
                sx={{
                  color: ethioTelecomColors.primary,
                  '&.Mui-checked': {
                    color: ethioTelecomColors.secondary,
                  },
                }}
              />
              <Typography variant="body2" sx={{ color: ethioTelecomColors.primary }}>
                {selectedTransactions.length} selected
              </Typography>
            </Box>
            <Box sx={{ display: 'flex', gap: 1 }}>
              <Button
                variant="outlined"
                size="small"
                startIcon={<DeleteOutline />}
                onClick={handleBulkDeleteClick}
                sx={{
                  borderColor: '#8B0000',
                  color: '#8B0000',
                  '&:hover': {
                    borderColor: '#8B0000',
                    bgcolor: alpha('#8B0000', 0.1),
                  },
                }}
              >
                Delete Selected
              </Button>
              <Button
                variant="outlined"
                size="small"
                onClick={() => setBulkMode(false)}
                sx={{
                  borderColor: ethioTelecomColors.primary,
                  color: ethioTelecomColors.primary,
                }}
              >
                Cancel
              </Button>
            </Box>
          </Box>
        </Box>
      )}

      <TableContainer sx={{ borderRadius: 3, overflow: "auto", boxShadow: `0 4px 12px ${alpha('#000', 0.05)}` }}>
        <Table stickyHeader>
          <StyledTableHead>
            <TableRow>
              {bulkMode && (
                <StyledTableCell padding="checkbox">
                  <Checkbox
                    checked={selectedTransactions.length === paginatedTransactions.length && paginatedTransactions.length > 0}
                    indeterminate={selectedTransactions.length > 0 && selectedTransactions.length < paginatedTransactions.length}
                    onChange={handleSelectAll}
                    sx={{
                      color: ethioTelecomColors.primary,
                      '&.Mui-checked': {
                        color: ethioTelecomColors.secondary,
                      },
                    }}
                  />
                </StyledTableCell>
              )}
              <StyledTableCell>
                <TableSortLabel
                  active={orderBy === "date"}
                  direction={orderBy === "date" ? order : "asc"}
                  onClick={() => handleRequestSort("date")}
                  sx={{
                    '& .MuiTableSortLabel-icon': {
                      color: `${ethioTelecomColors.secondary} !important`,
                    }
                  }}
                >
                  Date & Time
                </TableSortLabel>
              </StyledTableCell>
              <StyledTableCell>Description</StyledTableCell>
              <StyledTableCell>
                <TableSortLabel
                  active={orderBy === "category"}
                  direction={orderBy === "category" ? order : "asc"}
                  onClick={() => handleRequestSort("category")}
                  sx={{
                    '& .MuiTableSortLabel-icon': {
                      color: `${ethioTelecomColors.secondary} !important`,
                    }
                  }}
                >
                  Category
                </TableSortLabel>
              </StyledTableCell>
              <StyledTableCell>
                <TableSortLabel
                  active={orderBy === "type"}
                  direction={orderBy === "type" ? order : "asc"}
                  onClick={() => handleRequestSort("type")}
                  sx={{
                    '& .MuiTableSortLabel-icon': {
                      color: `${ethioTelecomColors.secondary} !important`,
                    }
                  }}
                >
                  Type
                </TableSortLabel>
              </StyledTableCell>
              <StyledTableCell align="right">
                <TableSortLabel
                  active={orderBy === "amount"}
                  direction={orderBy === "amount" ? order : "asc"}
                  onClick={() => handleRequestSort("amount")}
                  sx={{
                    '& .MuiTableSortLabel-icon': {
                      color: `${ethioTelecomColors.secondary} !important`,
                    }
                  }}
                >
                  Amount
                </TableSortLabel>
              </StyledTableCell>
              <StyledTableCell align="center">Actions</StyledTableCell>
            </TableRow>
          </StyledTableHead>

          <TableBody>
            {paginatedTransactions.length === 0 ? (
              <TableRow>
                <StyledTableCell colSpan={bulkMode ? 7 : 6} align="center" sx={{ py: 8 }}>
                  <Box sx={{ textAlign: "center" }}>
                    <Avatar
                      sx={{
                        width: 80,
                        height: 80,
                        bgcolor: alpha(ethioTelecomColors.primary, 0.1),
                        color: ethioTelecomColors.primary,
                        margin: "0 auto 16px",
                        animation: `${float} 3s ease-in-out infinite`,
                      }}
                    >
                      <Search fontSize="large" />
                    </Avatar>
                    <GradientText variant="h5" gutterBottom>
                      No transactions found
                    </GradientText>
                    <Typography variant="body2" color="text.secondary">
                      Try adjusting your filters or add a new transaction
                    </Typography>
                  </Box>
                </StyledTableCell>
              </TableRow>
            ) : (
              paginatedTransactions.map((transaction) => (
                <StyledTableRow 
                  key={transaction.id} 
                  type={transaction.type}
                  selected={selectedTransactions.includes(transaction.id)}
                  onClick={() => bulkMode && handleSelectTransaction(transaction.id)}
                  sx={{
                    bgcolor: selectedTransactions.includes(transaction.id) ? alpha(ethioTelecomColors.secondary, 0.1) : 'inherit',
                  }}
                >
                  {bulkMode && (
                    <StyledTableCell padding="checkbox" onClick={(e) => e.stopPropagation()}>
                      <Checkbox
                        checked={selectedTransactions.includes(transaction.id)}
                        onChange={() => handleSelectTransaction(transaction.id)}
                        sx={{
                          color: ethioTelecomColors.primary,
                          '&.Mui-checked': {
                            color: ethioTelecomColors.secondary,
                          },
                        }}
                      />
                    </StyledTableCell>
                  )}
                  <StyledTableCell>
                    <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                      <DateRange fontSize="small" sx={{ color: ethioTelecomColors.primary }} />
                      <Typography variant="body2" sx={{ fontWeight: 500 }}>
                        {formatDate(transaction.date)}
                      </Typography>
                    </Box>
                  </StyledTableCell>
                  
                  <StyledTableCell>
                    <Typography variant="body2" sx={{ fontWeight: 500 }}>
                      {transaction.description || "—"}
                    </Typography>
                  </StyledTableCell>
                  
                  <StyledTableCell>
                    <CategoryChip
                      icon={getCategoryIcon(transaction.category)}
                      label={transaction.category}
                      size="small"
                      categorycolor={getCategoryColor(transaction.category)}
                    />
                  </StyledTableCell>
                  
                  <StyledTableCell>
                    <Chip
                      icon={transaction.type === "income" ? <TrendingUp /> : <TrendingDown />}
                      label={transaction.type === "income" ? "Income" : "Expense"}
                      size="small"
                      sx={{
                        backgroundColor: transaction.type === "income" 
                          ? alpha(ethioTelecomColors.primary, 0.1)
                          : alpha('#8B0000', 0.1),
                        color: transaction.type === "income" 
                          ? ethioTelecomColors.primary
                          : '#8B0000',
                        fontWeight: 600,
                        borderRadius: 2,
                        border: `1px solid ${transaction.type === "income" 
                          ? alpha(ethioTelecomColors.primary, 0.3)
                          : alpha('#8B0000', 0.3)}`,
                      }}
                    />
                  </StyledTableCell>
                  
                  <StyledTableCell align="right">
                    <AmountCell type={transaction.type}>
                      <AttachMoney fontSize="small" />
                      {transaction.type === "income" ? "+" : "-"}
                      {Number(transaction.amount).toFixed(2)}
                    </AmountCell>
                  </StyledTableCell>
                  
                  <StyledTableCell align="center">
                    <Box className="action-buttons" sx={{ display: "flex", justifyContent: "center", gap: 0.5 }}>
                      <Tooltip title="Bookmark">
                        <ActionButton
                          size="small"
                          actioncolor={bookmarkedTransactions.includes(transaction.id) ? ethioTelecomColors.secondary : ethioTelecomColors.primary}
                          onClick={(e) => {
                            e.stopPropagation();
                            handleBookmark(transaction);
                          }}
                        >
                          {bookmarkedTransactions.includes(transaction.id) ? <Star /> : <StarBorder />}
                        </ActionButton>
                      </Tooltip>
                      
                      <Tooltip title="Pin">
                        <ActionButton
                          size="small"
                          actioncolor={pinnedTransactions.includes(transaction.id) ? ethioTelecomColors.secondary : ethioTelecomColors.primary}
                          onClick={(e) => {
                            e.stopPropagation();
                            handlePin(transaction);
                          }}
                        >
                          {pinnedTransactions.includes(transaction.id) ? <PushPin /> : <PushPinOutlined />}
                        </ActionButton>
                      </Tooltip>
                      
                      <Tooltip title="View Details">
                        <ActionButton
                          size="small"
                          actioncolor="#000080"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleView(transaction);
                          }}
                        >
                          <Visibility fontSize="small" />
                        </ActionButton>
                      </Tooltip>
                      
                      <Tooltip title="Edit Transaction">
                        <ActionButton
                          size="small"
                          actioncolor={ethioTelecomColors.primary}
                          onClick={(e) => {
                            e.stopPropagation();
                            handleEdit(transaction);
                          }}
                        >
                          <Edit fontSize="small" />
                        </ActionButton>
                      </Tooltip>
                      
                      <Tooltip title="Delete Transaction">
                        <ActionButton
                          size="small"
                          actioncolor="#8B0000"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleDeleteClick(transaction);
                          }}
                        >
                          <DeleteOutline fontSize="small" />
                        </ActionButton>
                      </Tooltip>
                    </Box>
                  </StyledTableCell>
                </StyledTableRow>
              ))
            )}
          </TableBody>
        </Table>
      </TableContainer>

      {/* Pagination */}
      <Box sx={{ mt: 3, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <TablePagination
          component="div"
          count={filteredTransactions.length}
          page={page}
          onPageChange={handleChangePage}
          rowsPerPage={rowsPerPage}
          onRowsPerPageChange={handleChangeRowsPerPage}
          rowsPerPageOptions={[5, 10, 25, 50, 100]}
          sx={{
            '& .MuiTablePagination-select': {
              borderRadius: 2,
            }
          }}
        />
        
        <Box sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
          <Badge 
            badgeContent={filteredTransactions.length} 
            sx={{
              '& .MuiBadge-badge': {
                bgcolor: ethioTelecomColors.secondary,
                color: '#FFFFFF',
                fontWeight: 'bold',
              }
            }}
          >
            <Typography variant="body2" color="text.secondary">
              Total Transactions
            </Typography>
          </Badge>
          
          <Button
            variant="outlined"
            size="small"
            startIcon={<PlaylistAddCheck />}
            onClick={() => setBulkMode(!bulkMode)}
            sx={{
              borderRadius: 2,
              borderColor: bulkMode ? ethioTelecomColors.secondary : ethioTelecomColors.primary,
              color: bulkMode ? ethioTelecomColors.secondary : ethioTelecomColors.primary,
            }}
          >
            {bulkMode ? 'Exit Bulk Mode' : 'Bulk Actions'}
          </Button>
        </Box>
      </Box>
    </>
  );

  // Render Card View
  const renderCardView = () => (
    <Box>
      <Grid container spacing={3}>
        {paginatedTransactions.length === 0 ? (
          <Grid item xs={12}>
            <Box sx={{ textAlign: "center", py: 8 }}>
              <Avatar
                sx={{
                  width: 80,
                  height: 80,
                  bgcolor: alpha(ethioTelecomColors.primary, 0.1),
                  color: ethioTelecomColors.primary,
                  margin: "0 auto 16px",
                  animation: `${float} 3s ease-in-out infinite`,
                }}
              >
                <Search fontSize="large" />
              </Avatar>
              <GradientText variant="h5" gutterBottom>
                No transactions found
              </GradientText>
              <Typography variant="body2" color="text.secondary">
                Try adjusting your filters or add a new transaction
              </Typography>
            </Box>
          </Grid>
        ) : (
          paginatedTransactions.map((transaction, index) => (
            <Grid item xs={12} sm={6} md={4} lg={3} key={transaction.id}>
              <Zoom in timeout={500 + index * 100}>
                <StyledCard type={transaction.type}>
                  <CardContent>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <Avatar
                          sx={{
                            bgcolor: transaction.type === 'income' 
                              ? alpha('#FFFFFF', 0.2)
                              : alpha('#FFFFFF', 0.2),
                            color: '#FFFFFF',
                            animation: `${pulse} 2s ease-in-out infinite`,
                          }}
                        >
                          {getCategoryIcon(transaction.category)}
                        </Avatar>
                        <Box>
                          <Typography variant="subtitle2" sx={{ color: alpha('#FFFFFF', 0.8) }}>
                            {transaction.category}
                          </Typography>
                          <Typography variant="caption" sx={{ color: alpha('#FFFFFF', 0.6) }}>
                            {formatDate(transaction.date)}
                          </Typography>
                        </Box>
                      </Box>
                      <Box sx={{ display: 'flex', gap: 0.5 }}>
                        <IconButton
                          size="small"
                          onClick={() => handleBookmark(transaction)}
                          sx={{
                            color: bookmarkedTransactions.includes(transaction.id) ? '#FFD700' : alpha('#FFFFFF', 0.8),
                          }}
                        >
                          {bookmarkedTransactions.includes(transaction.id) ? <Star /> : <StarBorder />}
                        </IconButton>
                        <Chip
                          icon={transaction.type === "income" ? <TrendingUp /> : <TrendingDown />}
                          label={transaction.type === "income" ? "Income" : "Expense"}
                          size="small"
                          sx={{
                            backgroundColor: alpha('#FFFFFF', 0.2),
                            color: '#FFFFFF',
                            fontWeight: 600,
                            borderRadius: 2,
                          }}
                        />
                      </Box>
                    </Box>

                    <Typography variant="h4" sx={{ 
                      fontWeight: 800,
                      color: '#FFFFFF',
                      mb: 2,
                      textShadow: '2px 2px 4px rgba(0,0,0,0.3)',
                    }}>
                      {transaction.type === 'income' ? '+' : '-'}{formatCurrency(transaction.amount)}
                    </Typography>

                    <Typography variant="body2" sx={{ color: alpha('#FFFFFF', 0.8), mb: 2, minHeight: 40 }}>
                      {transaction.description || 'No description provided'}
                    </Typography>

                    <LinearProgress
                      variant="determinate"
                      value={transaction.type === 'income' ? 100 : 75}
                      sx={{
                        height: 6,
                        borderRadius: 3,
                        backgroundColor: alpha('#FFFFFF', 0.2),
                        '& .MuiLinearProgress-bar': {
                          backgroundColor: '#FFFFFF',
                          backgroundImage: `linear-gradient(90deg, ${alpha('#FFFFFF', 0.3)}, transparent)`,
                        },
                      }}
                    />
                  </CardContent>
                  
                  <CardActions sx={{ justifyContent: 'flex-end', p: 2, pt: 0 }}>
                    <Box className="card-actions" sx={{ 
                      opacity: isMobile ? 1 : 0, 
                      transition: 'all 0.3s ease-in-out',
                      transform: isMobile ? 'translateY(0)' : 'translateY(10px)',
                    }}>
                      <Tooltip title="View Details">
                        <IconButton
                          size="small"
                          sx={{ color: '#FFFFFF' }}
                          onClick={() => handleView(transaction)}
                        >
                          <Visibility fontSize="small" />
                        </IconButton>
                      </Tooltip>
                      
                      <Tooltip title="Edit Transaction">
                        <IconButton
                          size="small"
                          sx={{ color: '#FFFFFF' }}
                          onClick={() => handleEdit(transaction)}
                        >
                          <Edit fontSize="small" />
                        </IconButton>
                      </Tooltip>
                      
                      <Tooltip title="Delete Transaction">
                        <IconButton
                          size="small"
                          sx={{ color: '#FFFFFF' }}
                          onClick={() => handleDeleteClick(transaction)}
                        >
                          <DeleteOutline fontSize="small" />
                        </IconButton>
                      </Tooltip>
                    </Box>
                  </CardActions>
                </StyledCard>
              </Zoom>
            </Grid>
          ))
        )}
      </Grid>

      {/* Pagination for Card View */}
      <Box sx={{ mt: 4, display: "flex", justifyContent: "center" }}>
        <TablePagination
          component="div"
          count={filteredTransactions.length}
          page={page}
          onPageChange={handleChangePage}
          rowsPerPage={rowsPerPage}
          onRowsPerPageChange={handleChangeRowsPerPage}
          rowsPerPageOptions={[6, 12, 24, 48, 96]}
        />
      </Box>
    </Box>
  );

  // Render Chart View
  const renderChartView = () => (
    <Box>
      {/* Chart Type Selector */}
      <Box sx={{ mb: 4, display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: 2 }}>
        <ToggleButtonGroup
          value={chartType}
          exclusive
          onChange={(e, newType) => newType && setChartType(newType)}
          sx={{
            backgroundColor: 'white',
            borderRadius: 4,
            '& .MuiToggleButton-root': {
              border: 'none',
              borderRadius: 4,
              px: 3,
              py: 1,
              color: ethioTelecomColors.primary,
              transition: 'all 0.3s ease-in-out',
              '&.Mui-selected': {
                backgroundColor: alpha(ethioTelecomColors.secondary, 0.2),
                color: ethioTelecomColors.secondary,
                '&:hover': {
                  backgroundColor: alpha(ethioTelecomColors.secondary, 0.3),
                },
              },
              '&:hover': {
                backgroundColor: alpha(ethioTelecomColors.primary, 0.05),
                transform: 'translateY(-2px)',
              },
            },
          }}
        >
          <ToggleButton value="bar">
            <BarChartOutlined sx={{ mr: 1 }} /> Bar
          </ToggleButton>
          <ToggleButton value="pie">
            <PieChartOutline sx={{ mr: 1 }} /> Pie
          </ToggleButton>
          <ToggleButton value="line">
            <ShowChartOutlined sx={{ mr: 1 }} /> Line
          </ToggleButton>
          <ToggleButton value="area">
            <TimelineOutlined sx={{ mr: 1 }} /> Area
          </ToggleButton>
          <ToggleButton value="radar">
            <BubbleChart sx={{ mr: 1 }} /> Radar
          </ToggleButton>
          <ToggleButton value="scatter">
            <ScatterPlot sx={{ mr: 1 }} /> Scatter
          </ToggleButton>
        </ToggleButtonGroup>

        <ToggleButtonGroup
          value={statsPeriod}
          exclusive
          onChange={(e, newPeriod) => newPeriod && setStatsPeriod(newPeriod)}
          sx={{
            backgroundColor: 'white',
            borderRadius: 4,
            '& .MuiToggleButton-root': {
              border: 'none',
              borderRadius: 4,
              px: 2,
              color: ethioTelecomColors.primary,
            },
          }}
        >
          <ToggleButton value="week">Week</ToggleButton>
          <ToggleButton value="month">Month</ToggleButton>
          <ToggleButton value="quarter">Quarter</ToggleButton>
          <ToggleButton value="year">Year</ToggleButton>
        </ToggleButtonGroup>
      </Box>

      <Grid container spacing={3}>
        {/* Main Chart */}
        <Grid item xs={12} lg={8}>
          <ChartContainer>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
              <Typography variant="h6" sx={{ color: ethioTelecomColors.primary, fontWeight: 700 }}>
                Financial Overview
              </Typography>
              <Chip
                icon={<Assessment />}
                label={`${filteredTransactions.length} Transactions`}
                size="small"
                sx={{
                  bgcolor: alpha(ethioTelecomColors.secondary, 0.1),
                  color: ethioTelecomColors.secondary,
                  borderRadius: 2,
                }}
              />
            </Box>
            <ResponsiveContainer width="100%" height={400}>
              {chartType === 'bar' && (
                <ComposedChart data={categoryChartData}>
                  <CartesianGrid strokeDasharray="3 3" stroke={alpha('#000', 0.1)} />
                  <XAxis dataKey="category" />
                  <YAxis />
                  <RechartsTooltip
                    formatter={(value) => formatCurrency(value)}
                    contentStyle={{
                      backgroundColor: 'white',
                      border: `1px solid ${alpha(ethioTelecomColors.secondary, 0.3)}`,
                      borderRadius: 12,
                      boxShadow: `0 4px 12px ${alpha('#000', 0.1)}`,
                    }}
                  />
                  <Legend />
                  <Bar dataKey="income" fill={ethioTelecomColors.primary} radius={[8, 8, 0, 0]} />
                  <Bar dataKey="expense" fill="#8B0000" radius={[8, 8, 0, 0]} />
                </ComposedChart>
              )}

              {chartType === 'pie' && (
                <PieChart>
                  <Pie
                    data={typeChartData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                    outerRadius={150}
                    fill="#8884d8"
                    dataKey="value"
                    animationBegin={0}
                    animationDuration={1500}
                  >
                    {typeChartData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <RechartsTooltip
                    formatter={(value) => formatCurrency(value)}
                    contentStyle={{
                      backgroundColor: 'white',
                      border: `1px solid ${alpha(ethioTelecomColors.secondary, 0.3)}`,
                      borderRadius: 12,
                    }}
                  />
                  <Legend />
                </PieChart>
              )}

              {chartType === 'line' && (
                <LineChart data={timeChartData}>
                  <CartesianGrid strokeDasharray="3 3" stroke={alpha('#000', 0.1)} />
                  <XAxis dataKey="displayDate" />
                  <YAxis />
                  <RechartsTooltip
                    formatter={(value) => formatCurrency(value)}
                    contentStyle={{
                      backgroundColor: 'white',
                      border: `1px solid ${alpha(ethioTelecomColors.secondary, 0.3)}`,
                      borderRadius: 12,
                    }}
                  />
                  <Legend />
                  <Line type="monotone" dataKey="income" stroke={ethioTelecomColors.primary} strokeWidth={3} dot={{ r: 4 }} activeDot={{ r: 8 }} />
                  <Line type="monotone" dataKey="expense" stroke="#8B0000" strokeWidth={3} dot={{ r: 4 }} activeDot={{ r: 8 }} />
                  <Line type="monotone" dataKey="balance" stroke={ethioTelecomColors.secondary} strokeWidth={3} dot={{ r: 4 }} activeDot={{ r: 8 }} />
                </LineChart>
              )}

              {chartType === 'area' && (
                <AreaChart data={timeChartData}>
                  <CartesianGrid strokeDasharray="3 3" stroke={alpha('#000', 0.1)} />
                  <XAxis dataKey="displayDate" />
                  <YAxis />
                  <RechartsTooltip
                    formatter={(value) => formatCurrency(value)}
                    contentStyle={{
                      backgroundColor: 'white',
                      border: `1px solid ${alpha(ethioTelecomColors.secondary, 0.3)}`,
                      borderRadius: 12,
                    }}
                  />
                  <Legend />
                  <Area type="monotone" dataKey="income" stackId="1" stroke={ethioTelecomColors.primary} fill={alpha(ethioTelecomColors.primary, 0.3)} />
                  <Area type="monotone" dataKey="expense" stackId="1" stroke="#8B0000" fill={alpha('#8B0000', 0.3)} />
                </AreaChart>
              )}

              {chartType === 'radar' && (
                <RadarChart cx="50%" cy="50%" outerRadius="80%" data={categoryChartData}>
                  <PolarGrid />
                  <PolarAngleAxis dataKey="category" />
                  <PolarRadiusAxis />
                  <Radar name="Income" dataKey="income" stroke={ethioTelecomColors.primary} fill={alpha(ethioTelecomColors.primary, 0.3)} fillOpacity={0.6} />
                  <Radar name="Expense" dataKey="expense" stroke="#8B0000" fill={alpha('#8B0000', 0.3)} fillOpacity={0.6} />
                  <Legend />
                  <RechartsTooltip />
                </RadarChart>
              )}

              {chartType === 'scatter' && (
                <ScatterChart>
                  <CartesianGrid />
                  <XAxis type="number" dataKey="amount" name="Amount" unit="$" />
                  <YAxis type="number" dataKey="date" name="Date" />
                  <ZAxis type="number" range={[100]} />
                  <RechartsTooltip cursor={{ strokeDasharray: '3 3' }} />
                  <Scatter name="Transactions" data={filteredTransactions} fill={ethioTelecomColors.secondary} />
                </ScatterChart>
              )}
            </ResponsiveContainer>
          </ChartContainer>
        </Grid>

        {/* Summary Cards */}
        <Grid item xs={12} lg={4}>
          <Grid container spacing={2}>
            <Grid item xs={12}>
              <ChartContainer>
                <Typography variant="h6" gutterBottom sx={{ color: ethioTelecomColors.primary, fontWeight: 700 }}>
                  Category Distribution
                </Typography>
                <ResponsiveContainer width="100%" height={250}>
                  <PieChart>
                    <Pie
                      data={categoryChartData}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      outerRadius={100}
                      fill="#8884d8"
                      dataKey="total"
                      animationBegin={0}
                      animationDuration={1500}
                    >
                      {categoryChartData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <RechartsTooltip
                      formatter={(value) => formatCurrency(value)}
                      contentStyle={{
                        backgroundColor: 'white',
                        border: `1px solid ${alpha(ethioTelecomColors.secondary, 0.3)}`,
                        borderRadius: 12,
                      }}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </ChartContainer>
            </Grid>

            <Grid item xs={12}>
              <ChartContainer>
                <Typography variant="h6" gutterBottom sx={{ color: ethioTelecomColors.primary, fontWeight: 700 }}>
                  Quick Stats
                </Typography>
                <Box sx={{ mt: 2 }}>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2, p: 1, borderRadius: 1, '&:hover': { bgcolor: alpha(ethioTelecomColors.secondary, 0.05) } }}>
                    <Typography variant="body2" color="text.secondary">Average Transaction:</Typography>
                    <Typography variant="body1" sx={{ fontWeight: 700, color: ethioTelecomColors.primary }}>
                      {formatCurrency(filteredTransactions.reduce((sum, t) => sum + Number(t.amount), 0) / (filteredTransactions.length || 1))}
                    </Typography>
                  </Box>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2, p: 1, borderRadius: 1, '&:hover': { bgcolor: alpha(ethioTelecomColors.secondary, 0.05) } }}>
                    <Typography variant="body2" color="text.secondary">Highest Income:</Typography>
                    <Typography variant="body1" sx={{ fontWeight: 700, color: ethioTelecomColors.primary }}>
                      {formatCurrency(Math.max(...filteredTransactions.filter(t => t.type === 'income').map(t => t.amount), 0))}
                    </Typography>
                  </Box>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2, p: 1, borderRadius: 1, '&:hover': { bgcolor: alpha(ethioTelecomColors.secondary, 0.05) } }}>
                    <Typography variant="body2" color="text.secondary">Highest Expense:</Typography>
                    <Typography variant="body1" sx={{ fontWeight: 700, color: '#8B0000' }}>
                      {formatCurrency(Math.max(...filteredTransactions.filter(t => t.type === 'expense').map(t => t.amount), 0))}
                    </Typography>
                  </Box>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2, p: 1, borderRadius: 1, '&:hover': { bgcolor: alpha(ethioTelecomColors.secondary, 0.05) } }}>
                    <Typography variant="body2" color="text.secondary">Transaction Count:</Typography>
                    <Typography variant="body1" sx={{ fontWeight: 700, color: ethioTelecomColors.secondary }}>
                      {filteredTransactions.length}
                    </Typography>
                  </Box>
                  <Divider sx={{ my: 2, borderColor: alpha(ethioTelecomColors.secondary, 0.3) }} />
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', p: 1 }}>
                    <Typography variant="body2" color="text.secondary">Net Balance:</Typography>
                    <Typography variant="h5" sx={{ fontWeight: 800, color: balance >= 0 ? ethioTelecomColors.primary : '#8B0000' }}>
                      {formatCurrency(balance)}
                    </Typography>
                  </Box>
                </Box>
              </ChartContainer>
            </Grid>
          </Grid>
        </Grid>
      </Grid>
    </Box>
  );

  // Render Timeline View
  const renderTimelineView = () => (
    <Box sx={{ maxHeight: 600, overflow: 'auto', pr: 2 }}>
      <Timeline position="alternate">
        {paginatedTransactions.map((transaction, index) => (
          <TimelineItem key={transaction.id}>
            <TimelineOppositeContent color="text.secondary">
              {formatDate(transaction.date)}
            </TimelineOppositeContent>
            <TimelineSeparator>
              <TimelineDot sx={{
                bgcolor: transaction.type === 'income' ? ethioTelecomColors.primary : '#8B0000',
                animation: `${pulse} 2s ease-in-out infinite`,
              }}>
                {transaction.type === 'income' ? <TrendingUp /> : <TrendingDown />}
              </TimelineDot>
              {index < paginatedTransactions.length - 1 && <TimelineConnector sx={{ bgcolor: alpha(ethioTelecomColors.secondary, 0.3) }} />}
            </TimelineSeparator>
            <TimelineContent>
              <Paper elevation={3} sx={{ p: 2, borderRadius: 2 }}>
                <Typography variant="h6" component="span" sx={{ color: transaction.type === 'income' ? ethioTelecomColors.primary : '#8B0000' }}>
                  {formatCurrency(transaction.amount)}
                </Typography>
                <Typography>{transaction.description || 'No description'}</Typography>
                <CategoryChip
                  icon={getCategoryIcon(transaction.category)}
                  label={transaction.category}
                  size="small"
                  categorycolor={getCategoryColor(transaction.category)}
                  sx={{ mt: 1 }}
                />
              </Paper>
            </TimelineContent>
          </TimelineItem>
        ))}
      </Timeline>
    </Box>
  );

  if (loading) {
    return (
      <Box sx={{
        minHeight: '100vh',
        position: 'relative',
        background: `linear-gradient(135deg, ${alpha(ethioTelecomColors.lightGreen, 0.5)} 0%, ${alpha(ethioTelecomColors.lightYellow, 0.5)} 100%)`,
        py: 4,
      }}>
        <Container maxWidth="xl" sx={{ position: 'relative', zIndex: 2 }}>
          <StyledPaper>
            <Box sx={{ mb: 3 }}>
              <Skeleton variant="text" width={300} height={60} sx={{ bgcolor: alpha(ethioTelecomColors.primary, 0.1) }} />
              <Skeleton variant="text" width={400} height={30} sx={{ bgcolor: alpha(ethioTelecomColors.primary, 0.1) }} />
            </Box>
            <Grid container spacing={2} sx={{ mb: 3 }}>
              {[1, 2, 3].map((i) => (
                <Grid item xs={4} key={i}>
                  <Skeleton variant="rounded" height={100} sx={{ borderRadius: 3, bgcolor: alpha(ethioTelecomColors.primary, 0.1) }} />
                </Grid>
              ))}
            </Grid>
            <Skeleton variant="rounded" height={500} sx={{ borderRadius: 3, bgcolor: alpha(ethioTelecomColors.primary, 0.1) }} />
          </StyledPaper>
        </Container>
      </Box>
    );
  }

  return (
    <Box sx={{
      minHeight: '100vh',
      position: 'relative',
      background: `linear-gradient(135deg, ${ethioTelecomColors.lightGreen} 0%, ${ethioTelecomColors.lightYellow} 100%)`,
      pb: 8,
    }}>

      {/* Drawer */}
      <Drawer
        anchor="left"
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        PaperProps={{
          sx: {
            width: 280,
            bgcolor: 'rgba(255, 255, 255, 0.95)',
            backdropFilter: 'blur(10px)',
            borderRight: `1px solid ${alpha(ethioTelecomColors.secondary, 0.3)}`,
          },
        }}
      >
        <DrawerHeader>
          <GradientText variant="h6">Menu</GradientText>
          <IconButton onClick={() => setDrawerOpen(false)}>
            <ChevronLeft />
          </IconButton>
        </DrawerHeader>
        
        <List component="nav">
          <ListItemButton selected={activeTab === 0} onClick={() => setActiveTab(0)}>
            <ListItemIcon><Dashboard sx={{ color: ethioTelecomColors.primary }} /></ListItemIcon>
            <ListItemText primary="Dashboard" />
          </ListItemButton>
          
          <ListItemButton selected={activeTab === 1} onClick={() => setActiveTab(1)}>
            <ListItemIcon><TimelineIcon sx={{ color: ethioTelecomColors.primary }} /></ListItemIcon>
            <ListItemText primary="Analytics" />
          </ListItemButton>
          
          <ListItemButton selected={activeTab === 2} onClick={() => setActiveTab(2)}>
            <ListItemIcon><Assessment sx={{ color: ethioTelecomColors.primary }} /></ListItemIcon>
            <ListItemText primary="Reports" />
          </ListItemButton>
          
          <ListItemButton>
            <ListItemIcon><Bookmark sx={{ color: ethioTelecomColors.primary }} /></ListItemIcon>
            <ListItemText primary="Bookmarks" />
            <Chip size="small" label={bookmarkedTransactions.length} sx={{ bgcolor: alpha(ethioTelecomColors.secondary, 0.2), color: ethioTelecomColors.secondary }} />
          </ListItemButton>
          
          <ListItemButton>
            <ListItemIcon><PushPin sx={{ color: ethioTelecomColors.primary }} /></ListItemIcon>
            <ListItemText primary="Pinned" />
            <Chip size="small" label={pinnedTransactions.length} sx={{ bgcolor: alpha(ethioTelecomColors.secondary, 0.2), color: ethioTelecomColors.secondary }} />
          </ListItemButton>
        </List>
      </Drawer>

      {/* Content */}
      <Container maxWidth="xl" sx={{ position: 'relative', zIndex: 2, mt: 1 }}>
        <Fade in timeout={800}>
          <Box>
            {/* Header */}
            <Box sx={{ mb: 1, textAlign: 'center' }}>
              <AnimatedBox>
                <GradientText 
                  variant={isMobile ? "h4" : "h2"} 
                  gutterBottom
                  sx={{
                    fontWeight: 400,
                    textShadow: '2px 2px 4px rgba(0,0,0,0.1)',
                  }}
                >
                  Transaction History
                </GradientText>
              </AnimatedBox>
            </Box>
            
            <StyledPaper>
              {/* Header with Summary Cards - Ethio Telecom Colors */}
              <Box sx={{ mb: 4 }}>
                <Box sx={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 3 }}>
                  <Zoom in timeout={500}>
                    <SummaryCard 
                      color={ethioTelecomColors.primary}
                      bgColor={ethioTelecomColors.gradientGreen}
                    >
                      <Typography variant="caption" sx={{ color: alpha('#FFFFFF', 0.8) }} gutterBottom>
                        Total Income
                      </Typography>
                      <Typography variant="h5" sx={{ color: '#FFFFFF', fontWeight: 800 }}>
                        {formatCurrency(totalIncome)}
                      </Typography>
                      <TrendingUp sx={{ color: '#FFFFFF', mt: 1, opacity: 0.8 }} />
                    </SummaryCard>
                  </Zoom>
                  
                  <Zoom in timeout={600}>
                    <SummaryCard 
                      color="#8B0000"
                      bgColor="linear-gradient(135deg, #8B0000 0%, #B22222 100%)"
                    >
                      <Typography variant="caption" sx={{ color: alpha('#FFFFFF', 0.8) }} gutterBottom>
                        Total Expenses
                      </Typography>
                      <Typography variant="h5" sx={{ color: '#FFFFFF', fontWeight: 800 }}>
                        {formatCurrency(totalExpenses)}
                      </Typography>
                      <TrendingDown sx={{ color: '#FFFFFF', mt: 1, opacity: 0.8 }} />
                    </SummaryCard>
                  </Zoom>
                  
                  <Zoom in timeout={700}>
                    <SummaryCard 
                      color={ethioTelecomColors.secondary}
                      bgColor={ethioTelecomColors.gradientYellow}
                    >
                      <Typography variant="caption" sx={{ color: alpha('#000', 0.7) }} gutterBottom>
                        Balance
                      </Typography>
                      <Typography 
                        variant="h5" 
                        sx={{ 
                          color: '#000',
                          fontWeight: 800 
                        }}
                      >
                        {formatCurrency(balance)}
                      </Typography>
                      <AccountBalance sx={{ color: '#000', mt: 1, opacity: 0.8 }} />
                    </SummaryCard>
                  </Zoom>
                </Box>
              </Box>

              {/* Filters and View Toggle */}
              <Box sx={{ mb: 3, display: "flex", flexWrap: "wrap", gap: 2, alignItems: "center" }}>
                <SearchBox sx={{ flex: 1, minWidth: 300 }}>
                  <Search sx={{ color: ethioTelecomColors.primary, mr: 1 }} />
                  <InputBase
                    placeholder="Search transactions..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    sx={{ flex: 1 }}
                  />
                  {searchTerm && (
                    <IconButton size="small" onClick={() => setSearchTerm("")}>
                      <Clear fontSize="small" sx={{ color: ethioTelecomColors.primary }} />
                    </IconButton>
                  )}
                </SearchBox>

                <FormControl size="small" sx={{ minWidth: 140 }}>
                  <FilterSelect
                    value={typeFilter}
                    onChange={(e) => setTypeFilter(e.target.value)}
                    displayEmpty
                  >
                    <MenuItem value="all">All Types</MenuItem>
                    <MenuItem value="income">Income Only</MenuItem>
                    <MenuItem value="expense">Expense Only</MenuItem>
                  </FilterSelect>
                </FormControl>

                <FormControl size="small" sx={{ minWidth: 150 }}>
                  <FilterSelect
                    value={categoryFilter}
                    onChange={(e) => setCategoryFilter(e.target.value)}
                    displayEmpty
                  >
                    <MenuItem value="all">All Categories</MenuItem>
                    {uniqueCategories.slice(1).map(cat => (
                      <MenuItem key={cat} value={cat}>{cat}</MenuItem>
                    ))}
                  </FilterSelect>
                </FormControl>

                <FormControl size="small" sx={{ minWidth: 140 }}>
                  <FilterSelect
                    value={dateFilter}
                    onChange={(e) => setDateFilter(e.target.value)}
                    displayEmpty
                  >
                    <MenuItem value="all">All Time</MenuItem>
                    <MenuItem value="today">Today</MenuItem>
                    <MenuItem value="week">Last 7 Days</MenuItem>
                    <MenuItem value="month">Last 30 Days</MenuItem>
                    <MenuItem value="quarter">Last 90 Days</MenuItem>
                    <MenuItem value="year">Last 365 Days</MenuItem>
                  </FilterSelect>
                </FormControl>
                <Box sx={{ display: "flex", gap: 1, ml: 'auto' }}>
                  <ViewToggle
                    value={viewMode}
                    exclusive
                    onChange={handleViewModeChange}
                    size={isMobile ? "small" : "medium"}
                  >
                    <ToggleButton value="table">
                      <TableRows sx={{ mr: isMobile ? 0 : 1 }} />
                      {!isMobile && "Table"}
                    </ToggleButton>
                    <ToggleButton value="cards">
                      <GridView sx={{ mr: isMobile ? 0 : 1 }} />
                      {!isMobile && "Cards"}
                    </ToggleButton>
                    <ToggleButton value="charts">
                      <BarChartOutlined sx={{ mr: isMobile ? 0 : 1 }} />
                      {!isMobile && "Charts"}
                    </ToggleButton>
                  </ViewToggle>

                  <Tooltip title="Download">
                    <DownloadButton
                      variant="contained"
                      startIcon={<GetApp className="download-icon" />}
                      onClick={handleExportClick}
                      size="small"
                    >
                      Export
                    </DownloadButton>
                  </Tooltip>
                  
                  <Tooltip title="Refresh">
                    <IconButton 
                      onClick={loadTransactions} 
                      size="small" 
                      sx={{ 
                        borderRadius: 2,
                        bgcolor: alpha(ethioTelecomColors.primary, 0.1),
                        color: ethioTelecomColors.primary,
                        animation: loading ? `${rotate} 1s linear infinite` : 'none',
                        '&:hover': {
                          bgcolor: alpha(ethioTelecomColors.secondary, 0.2),
                          color: ethioTelecomColors.secondary,
                        }
                      }}
                    >
                      <Refresh />
                    </IconButton>
                  </Tooltip>
                </Box>
              </Box>

              {/* Advanced Filters */}
              <Collapse in={showFilters}>
                <Box sx={{ mb: 3, p: 2, bgcolor: alpha(ethioTelecomColors.secondary, 0.05), borderRadius: 2 }}>
                  <Typography variant="subtitle2" gutterBottom sx={{ color: ethioTelecomColors.primary }}>
                    Advanced Filters
                  </Typography>
                  <Grid container spacing={2}>
                    <Grid item xs={12} md={6}>
                      <FormControl component="fieldset">
                        <FormLabel component="legend">Categories</FormLabel>
                        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                          {uniqueCategories.slice(1).map(cat => (
                            <Chip
                              key={cat}
                              label={cat}
                              onClick={() => {
                                if (selectedCategories.includes(cat)) {
                                  setSelectedCategories(selectedCategories.filter(c => c !== cat));
                                } else {
                                  setSelectedCategories([...selectedCategories, cat]);
                                }
                              }}
                              color={selectedCategories.includes(cat) ? 'primary' : 'default'}
                              sx={{
                                bgcolor: selectedCategories.includes(cat) ? alpha(ethioTelecomColors.secondary, 0.2) : 'transparent',
                                color: selectedCategories.includes(cat) ? ethioTelecomColors.secondary : ethioTelecomColors.primary,
                                borderColor: ethioTelecomColors.secondary,
                              }}
                            />
                          ))}
                        </Box>
                      </FormControl>
                    </Grid>
                    
                    <Grid item xs={12} md={6}>
                      <FormControl component="fieldset">
                        <FormLabel component="legend">Sort By</FormLabel>
                        <RadioGroup row value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
                          <FormControlLabel value="date" control={<Radio />} label="Date" />
                          <FormControlLabel value="amount" control={<Radio />} label="Amount" />
                          <FormControlLabel value="category" control={<Radio />} label="Category" />
                        </RadioGroup>
                      </FormControl>
                      
                      <FormControl component="fieldset" sx={{ mt: 1 }}>
                        <FormLabel component="legend">Sort Direction</FormLabel>
                        <RadioGroup row value={sortDirection} onChange={(e) => setSortDirection(e.target.value)}>
                          <FormControlLabel value="asc" control={<Radio />} label="Ascending" />
                          <FormControlLabel value="desc" control={<Radio />} label="Descending" />
                        </RadioGroup>
                      </FormControl>
                    </Grid>
                  </Grid>
                </Box>
              </Collapse>

              {/* Results count */}
              <Box sx={{ mb: 1, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <Box>
                  <Typography variant="body2" color="text.secondary">
                    Showing {viewMode === 'cards' ? paginatedTransactions.length : filteredTransactions.length} of {filteredTransactions.length} transactions
                  </Typography>
                  {bookmarkedTransactions.length > 0 && (
                    <Typography variant="caption" color="text.secondary">
                      {bookmarkedTransactions.length} bookmarked
                    </Typography>
                  )}
                </Box>
                {(typeFilter !== "all" || categoryFilter !== "all" || dateFilter !== "all" || searchTerm || selectedCategories.length > 0) && (
                  <Chip
                    label="Filters applied"
                    size="small"
                    onDelete={clearFilters}
                    sx={{ 
                      borderRadius: 2,
                      bgcolor: alpha(ethioTelecomColors.secondary, 0.2),
                      color: ethioTelecomColors.secondary,
                      borderColor: ethioTelecomColors.secondary,
                      '& .MuiChip-deleteIcon': {
                        color: ethioTelecomColors.secondary,
                      },
                    }}
                  />
                )}
              </Box>

              {/* Dynamic View Rendering */}
              {viewMode === 'table' && renderTableView()}
              {viewMode === 'cards' && renderCardView()}
              {viewMode === 'charts' && renderChartView()}
              {viewMode === 'timeline' && renderTimelineView()}
            </StyledPaper>
          </Box>
        </Fade>
      </Container>

      {/* Export Dialog */}
      <StyledDialog
        open={exportDialogOpen}
        onClose={handleExportClose}
        TransitionComponent={Transition}
        maxWidth="sm"
        fullWidth
      >
        <DialogTitle sx={{ borderBottom: `1px solid ${alpha(ethioTelecomColors.secondary, 0.3)}` }}>
          <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
            <GetApp sx={{ color: ethioTelecomColors.primary }} />
            <Typography variant="h6" sx={{ color: ethioTelecomColors.primary }}>Export Transactions</Typography>
          </Box>
        </DialogTitle>
        <DialogContent dividers sx={{ borderColor: alpha(ethioTelecomColors.secondary, 0.3) }}>
          <Grid container spacing={3}>
            <Grid item xs={12}>
              <FormControl component="fieldset">
                <FormLabel component="legend">Export Format</FormLabel>
                <RadioGroup row value={exportFormat} onChange={(e) => setExportFormat(e.target.value)}>
                  <FormControlLabel value="excel" control={<Radio />} label="Excel (.xlsx)" />
                  <FormControlLabel value="pdf" control={<Radio />} label="PDF (.pdf)" />
                  <FormControlLabel value="csv" control={<Radio />} label="CSV (.csv)" />
                </RadioGroup>
              </FormControl>
            </Grid>

            <Grid item xs={12}>
              <FormControl component="fieldset">
                <FormLabel component="legend">Include</FormLabel>
                <FormControlLabel
                  control={
                    <Checkbox
                      checked={exportOptions.includeHeaders}
                      onChange={(e) => setExportOptions({ ...exportOptions, includeHeaders: e.target.checked })}
                    />
                  }
                  label="Include Headers"
                />
                <FormControlLabel
                  control={
                    <Checkbox
                      checked={exportOptions.includeSummary}
                      onChange={(e) => setExportOptions({ ...exportOptions, includeSummary: e.target.checked })}
                    />
                  }
                  label="Include Summary"
                />
              </FormControl>
            </Grid>

            <Grid item xs={12}>
              <FormControl fullWidth>
                <FormLabel>Date Range</FormLabel>
                <Select
                  value={exportOptions.dateRange}
                  onChange={(e) => setExportOptions({ ...exportOptions, dateRange: e.target.value })}
                >
                  <MenuItem value="all">All Transactions</MenuItem>
                  <MenuItem value="week">Last 7 Days</MenuItem>
                  <MenuItem value="month">Last 30 Days</MenuItem>
                  <MenuItem value="quarter">Last 90 Days</MenuItem>
                  <MenuItem value="year">Last Year</MenuItem>
                </Select>
              </FormControl>
            </Grid>

            <Grid item xs={12}>
              <Typography variant="body2" color="text.secondary">
                You are about to export {filteredTransactions.length} transactions
              </Typography>
            </Grid>
          </Grid>
        </DialogContent>
        <DialogActions sx={{ p: 2, borderTop: `1px solid ${alpha(ethioTelecomColors.secondary, 0.3)}` }}>
          <Button 
            onClick={handleExportClose}
            variant="outlined"
            startIcon={<Close />}
            sx={{ 
              borderRadius: 2,
              borderColor: ethioTelecomColors.primary,
              color: ethioTelecomColors.primary,
              '&:hover': {
                borderColor: ethioTelecomColors.secondary,
                backgroundColor: alpha(ethioTelecomColors.secondary, 0.1),
              }
            }}
          >
            Cancel
          </Button>
          <Button
            onClick={handleExport}
            variant="contained"
            startIcon={<GetApp />}
            sx={{ 
              borderRadius: 2,
              bgcolor: ethioTelecomColors.primary,
              '&:hover': {
                bgcolor: ethioTelecomColors.darkGreen,
              }
            }}
          >
            Export
          </Button>
        </DialogActions>
      </StyledDialog>

      {/* View Dialog */}
      <StyledDialog
        open={viewDialogOpen}
        onClose={handleCloseView}
        TransitionComponent={Transition}
        maxWidth="sm"
        fullWidth
      >
        {selectedTransaction && (
          <>
            <DialogTitle sx={{ pb: 1, borderBottom: `1px solid ${alpha(ethioTelecomColors.secondary, 0.3)}` }}>
              <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                <Avatar
                  sx={{
                    bgcolor: selectedTransaction.type === "income" 
                      ? alpha(ethioTelecomColors.primary, 0.1)
                      : alpha('#8B0000', 0.1),
                    color: selectedTransaction.type === "income" 
                      ? ethioTelecomColors.primary
                      : '#8B0000',
                  }}
                >
                  {selectedTransaction.type === "income" ? <TrendingUp /> : <TrendingDown />}
                </Avatar>
                <Box>
                  <Typography variant="h6" sx={{ color: ethioTelecomColors.primary }}>Transaction Details</Typography>
                  <Typography variant="caption" color="text.secondary">
                    ID: {selectedTransaction.id}
                  </Typography>
                </Box>
                <Box sx={{ ml: 'auto' }}>
                  <IconButton onClick={() => handleBookmark(selectedTransaction)}>
                    {bookmarkedTransactions.includes(selectedTransaction.id) ? <Star sx={{ color: ethioTelecomColors.secondary }} /> : <StarBorder />}
                  </IconButton>
                  <IconButton onClick={() => handlePin(selectedTransaction)}>
                    {pinnedTransactions.includes(selectedTransaction.id) ? <PushPin sx={{ color: ethioTelecomColors.secondary }} /> : <PushPinOutlined />}
                  </IconButton>
                </Box>
              </Box>
            </DialogTitle>
            <DialogContent dividers sx={{ borderColor: alpha(ethioTelecomColors.secondary, 0.3) }}>
              <Grid container spacing={2}>
                <Grid item xs={6}>
                  <DetailItem>
                    <AttachMoney sx={{ color: ethioTelecomColors.primary }} />
                    <Box>
                      <Typography variant="caption" color="text.secondary">
                        Amount
                      </Typography>
                      <Typography variant="body1" sx={{ 
                        fontWeight: 700,
                        color: selectedTransaction.type === "income" 
                          ? ethioTelecomColors.primary
                          : '#8B0000'
                      }}>
                        {selectedTransaction.type === "income" ? "+" : "-"}
                        {formatCurrency(selectedTransaction.amount)}
                      </Typography>
                    </Box>
                  </DetailItem>
                </Grid>
                
                <Grid item xs={6}>
                  <DetailItem>
                    <Category sx={{ color: ethioTelecomColors.primary }} />
                    <Box>
                      <Typography variant="caption" color="text.secondary">
                        Category
                      </Typography>
                      <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                        {getCategoryIcon(selectedTransaction.category)}
                        <Typography variant="body2">{selectedTransaction.category}</Typography>
                      </Box>
                    </Box>
                  </DetailItem>
                </Grid>

                <Grid item xs={12}>
                  <DetailItem>
                    <Info sx={{ color: ethioTelecomColors.primary }} />
                    <Box>
                      <Typography variant="caption" color="text.secondary">
                        Description
                      </Typography>
                      <Typography variant="body1">
                        {selectedTransaction.description || "No description provided"}
                      </Typography>
                    </Box>
                  </DetailItem>
                </Grid>

                <Grid item xs={6}>
                  <DetailItem>
                    <DateRange sx={{ color: ethioTelecomColors.primary }} />
                    <Box>
                      <Typography variant="caption" color="text.secondary">
                        Date & Time
                      </Typography>
                      <Typography variant="body2">
                        {formatDate(selectedTransaction.date)}
                      </Typography>
                    </Box>
                  </DetailItem>
                </Grid>

                <Grid item xs={6}>
                  <DetailItem>
                    {selectedTransaction.type === "income" ? (
                      <TrendingUp sx={{ color: ethioTelecomColors.primary }} />
                    ) : (
                      <TrendingDown sx={{ color: '#8B0000' }} />
                    )}
                    <Box>
                      <Typography variant="caption" color="text.secondary">
                        Transaction Type
                      </Typography>
                      <Chip
                        label={selectedTransaction.type === "income" ? "Income" : "Expense"}
                        size="small"
                        sx={{
                          backgroundColor: selectedTransaction.type === "income" 
                            ? alpha(ethioTelecomColors.primary, 0.1)
                            : alpha('#8B0000', 0.1),
                          color: selectedTransaction.type === "income" 
                            ? ethioTelecomColors.primary
                            : '#8B0000',
                          fontWeight: 600,
                          border: `1px solid ${selectedTransaction.type === "income" 
                            ? alpha(ethioTelecomColors.primary, 0.3)
                            : alpha('#8B0000', 0.3)}`,
                        }}
                      />
                    </Box>
                  </DetailItem>
                </Grid>
              </Grid>
            </DialogContent>
            <DialogActions sx={{ p: 2, borderTop: `1px solid ${alpha(ethioTelecomColors.secondary, 0.3)}` }}>
              <Button 
                onClick={handleCloseView}
                variant="outlined"
                startIcon={<Close />}
                sx={{ 
                  borderRadius: 2,
                  borderColor: ethioTelecomColors.primary,
                  color: ethioTelecomColors.primary,
                  '&:hover': {
                    borderColor: ethioTelecomColors.secondary,
                    backgroundColor: alpha(ethioTelecomColors.secondary, 0.1),
                  }
                }}
              >
                Close
              </Button>
              <Button
                onClick={() => {
                  handleCloseView();
                  handleEdit(selectedTransaction);
                }}
                variant="contained"
                startIcon={<Edit />}
                sx={{ 
                  borderRadius: 2,
                  bgcolor: ethioTelecomColors.primary,
                  '&:hover': {
                    bgcolor: ethioTelecomColors.darkGreen,
                  }
                }}
              >
                Edit
              </Button>
            </DialogActions>
          </>
        )}
      </StyledDialog>

      {/* Edit Dialog */}
      <StyledDialog
        open={editDialogOpen}
        onClose={handleCloseEdit}
        TransitionComponent={Transition}
        maxWidth="sm"
        fullWidth
      >
        <DialogTitle sx={{ borderBottom: `1px solid ${alpha(ethioTelecomColors.secondary, 0.3)}` }}>
          <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
            <Edit sx={{ color: ethioTelecomColors.primary }} />
            <Typography variant="h6" sx={{ color: ethioTelecomColors.primary }}>Edit Transaction</Typography>
          </Box>
        </DialogTitle>
        <DialogContent dividers sx={{ borderColor: alpha(ethioTelecomColors.secondary, 0.3) }}>
          <Grid container spacing={2}>
            <Grid item xs={12} md={6}>
              <TextField
                label="Amount"
                name="amount"
                type="number"
                fullWidth
                value={editFormData.amount}
                onChange={handleEditChange}
                InputProps={{
                  startAdornment: <AttachMoney sx={{ color: ethioTelecomColors.primary }} />,
                }}
                sx={{
                  '& .MuiOutlinedInput-root': {
                    '&:hover fieldset': {
                      borderColor: ethioTelecomColors.secondary,
                    },
                    '&.Mui-focused fieldset': {
                      borderColor: ethioTelecomColors.primary,
                    },
                  },
                }}
              />
            </Grid>

            <Grid item xs={12} md={6}>
              <FormControl fullWidth>
                <Select
                  name="type"
                  value={editFormData.type}
                  onChange={handleEditChange}
                  displayEmpty
                  sx={{
                    '&:hover .MuiOutlinedInput-notchedOutline': {
                      borderColor: ethioTelecomColors.secondary,
                    },
                    '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                      borderColor: ethioTelecomColors.primary,
                    },
                  }}
                >
                  <MenuItem value="income">Income</MenuItem>
                  <MenuItem value="expense">Expense</MenuItem>
                </Select>
              </FormControl>
            </Grid>

            <Grid item xs={12} md={6}>
              <FormControl fullWidth>
                <Select
                  name="category"
                  value={editFormData.category}
                  onChange={handleEditChange}
                  displayEmpty
                  sx={{
                    '&:hover .MuiOutlinedInput-notchedOutline': {
                      borderColor: ethioTelecomColors.secondary,
                    },
                    '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                      borderColor: ethioTelecomColors.primary,
                    },
                  }}
                >
                  {categories.map((cat) => (
                    <MenuItem key={cat} value={cat}>{cat}</MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>

            <Grid item xs={12} md={6}>
              <TextField
                label="Date"
                name="date"
                type="datetime-local"
                fullWidth
                InputLabelProps={{ shrink: true }}
                value={editFormData.date}
                onChange={handleEditChange}
                sx={{
                  '& .MuiOutlinedInput-root': {
                    '&:hover fieldset': {
                      borderColor: ethioTelecomColors.secondary,
                    },
                    '&.Mui-focused fieldset': {
                      borderColor: ethioTelecomColors.primary,
                    },
                  },
                }}
              />
            </Grid>

            <Grid item xs={12}>
              <TextField
                label="Description"
                name="description"
                fullWidth
                multiline
                rows={3}
                value={editFormData.description}
                onChange={handleEditChange}
                sx={{
                  '& .MuiOutlinedInput-root': {
                    '&:hover fieldset': {
                      borderColor: ethioTelecomColors.secondary,
                    },
                    '&.Mui-focused fieldset': {
                      borderColor: ethioTelecomColors.primary,
                    },
                  },
                }}
              />
            </Grid>
          </Grid>
        </DialogContent>
        <DialogActions sx={{ p: 2, borderTop: `1px solid ${alpha(ethioTelecomColors.secondary, 0.3)}` }}>
          <Button 
            onClick={handleCloseEdit}
            variant="outlined"
            startIcon={<Close />}
            sx={{ 
              borderRadius: 2,
              borderColor: ethioTelecomColors.primary,
              color: ethioTelecomColors.primary,
              '&:hover': {
                borderColor: ethioTelecomColors.secondary,
                backgroundColor: alpha(ethioTelecomColors.secondary, 0.1),
              }
            }}
          >
            Cancel
          </Button>
          <Button
            onClick={handleSaveEdit}
            variant="contained"
            startIcon={<Save />}
            sx={{ 
              borderRadius: 2,
              bgcolor: ethioTelecomColors.primary,
              '&:hover': {
                bgcolor: ethioTelecomColors.darkGreen,
              }
            }}
          >
            Save Changes
          </Button>
        </DialogActions>
      </StyledDialog>

      {/* Delete Confirmation Dialog */}
      <StyledDialog
        open={deleteDialogOpen}
        onClose={handleCloseDelete}
        TransitionComponent={Transition}
        maxWidth="xs"
        fullWidth
      >
        <DialogTitle sx={{ borderBottom: `1px solid ${alpha(ethioTelecomColors.secondary, 0.3)}` }}>
          <Box sx={{ display: "flex", alignItems: "center", gap: 1, color: '#8B0000' }}>
            <DeleteOutline />
            <Typography variant="h6">Confirm Delete</Typography>
          </Box>
        </DialogTitle>
        <DialogContent dividers sx={{ borderColor: alpha(ethioTelecomColors.secondary, 0.3) }}>
          {selectedTransaction && (
            <Box sx={{ textAlign: "center", py: 2 }}>
              <Avatar
                sx={{
                  width: 70,
                  height: 70,
                  bgcolor: alpha('#8B0000', 0.1),
                  color: '#8B0000',
                  margin: "0 auto 16px",
                  animation: `${pulse} 2s ease-in-out infinite`,
                }}
              >
                <DeleteOutline fontSize="large" />
              </Avatar>
              <Typography variant="body1" gutterBottom>
                Are you sure you want to delete this transaction?
              </Typography>
              <Box sx={{ 
                mt: 2, 
                p: 2, 
                bgcolor: alpha(ethioTelecomColors.primary, 0.03),
                borderRadius: 2,
                border: `1px solid ${alpha('#8B0000', 0.3)}`,
              }}>
                <Typography variant="subtitle2" gutterBottom sx={{ color: ethioTelecomColors.primary }}>
                  {selectedTransaction.description || "No description"}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {formatCurrency(selectedTransaction.amount)} • {selectedTransaction.category}
                </Typography>
              </Box>
              <Typography variant="caption" color="text.secondary" sx={{ mt: 2, display: "block" }}>
                This action cannot be undone.
              </Typography>
            </Box>
          )}
        </DialogContent>
        <DialogActions sx={{ p: 2, borderTop: `1px solid ${alpha(ethioTelecomColors.secondary, 0.3)}` }}>
          <Button 
            onClick={handleCloseDelete}
            variant="outlined"
            startIcon={<Close />}
            sx={{ 
              borderRadius: 2,
              borderColor: ethioTelecomColors.primary,
              color: ethioTelecomColors.primary,
              '&:hover': {
                borderColor: ethioTelecomColors.secondary,
                backgroundColor: alpha(ethioTelecomColors.secondary, 0.1),
              }
            }}
          >
            Cancel
          </Button>
          <Button
            onClick={handleConfirmDelete}
            variant="contained"
            color="error"
            startIcon={<DeleteOutline />}
            sx={{ 
              borderRadius: 2,
              bgcolor: '#8B0000',
              '&:hover': {
                bgcolor: '#8B0000',
              }
            }}
          >
            Delete
          </Button>
        </DialogActions>
      </StyledDialog>

      {/* Bulk Delete Confirmation Dialog */}
      <StyledDialog
        open={bulkDeleteDialogOpen}
        onClose={() => setBulkDeleteDialogOpen(false)}
        TransitionComponent={Transition}
        maxWidth="xs"
        fullWidth
      >
        <DialogTitle sx={{ borderBottom: `1px solid ${alpha(ethioTelecomColors.secondary, 0.3)}` }}>
          <Box sx={{ display: "flex", alignItems: "center", gap: 1, color: '#8B0000' }}>
            <DeleteOutline />
            <Typography variant="h6">Bulk Delete</Typography>
          </Box>
        </DialogTitle>
        <DialogContent dividers sx={{ borderColor: alpha(ethioTelecomColors.secondary, 0.3) }}>
          <Box sx={{ textAlign: "center", py: 2 }}>
            <Avatar
              sx={{
                width: 70,
                height: 70,
                bgcolor: alpha('#8B0000', 0.1),
                color: '#8B0000',
                margin: "0 auto 16px",
              }}
            >
              <DeleteOutline fontSize="large" />
            </Avatar>
            <Typography variant="body1" gutterBottom>
              Are you sure you want to delete {selectedTransactions.length} transactions?
            </Typography>
            <Typography variant="caption" color="text.secondary">
              This action cannot be undone.
            </Typography>
          </Box>
        </DialogContent>
        <DialogActions sx={{ p: 2, borderTop: `1px solid ${alpha(ethioTelecomColors.secondary, 0.3)}` }}>
          <Button 
            onClick={() => setBulkDeleteDialogOpen(false)}
            variant="outlined"
            startIcon={<Close />}
            sx={{ 
              borderRadius: 2,
              borderColor: ethioTelecomColors.primary,
              color: ethioTelecomColors.primary,
            }}
          >
            Cancel
          </Button>
          <Button
            onClick={handleConfirmBulkDelete}
            variant="contained"
            color="error"
            startIcon={<DeleteOutline />}
            sx={{ 
              borderRadius: 2,
              bgcolor: '#8B0000',
            }}
          >
            Delete All
          </Button>
        </DialogActions>
      </StyledDialog>

      {/* Floating Action Button */}
      <StyledSpeedDial
        ariaLabel="SpeedDial"
        icon={<SpeedDialIcon />}
        direction="up"
      >
        <SpeedDialAction
          icon={<Add />}
          tooltipTitle="Add Transaction"
          onClick={() => {/* Navigate to add transaction */}}
        />
        <SpeedDialAction
          icon={<GetApp />}
          tooltipTitle="Export"
          onClick={handleExportClick}
        />
        <SpeedDialAction
          icon={<Print />}
          tooltipTitle="Print"
          onClick={() => window.print()}
        />
        <SpeedDialAction
          icon={<Share />}
          tooltipTitle="Share"
          onClick={() => {/* Share functionality */}}
        />
      </StyledSpeedDial>

      {/* Notification Snackbar */}
      <Snackbar
        open={notification.open}
        autoHideDuration={6000}
        onClose={handleCloseNotification}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
      >
        <Alert 
          onClose={handleCloseNotification} 
          severity={notification.severity}
          sx={{ 
            width: '100%',
            borderRadius: 2,
            boxShadow: `0 4px 12px ${alpha('#000', 0.1)}`,
          }}
        >
          {notification.message}
        </Alert>
      </Snackbar>
    </Box>
  );
}

export default TransactionList;