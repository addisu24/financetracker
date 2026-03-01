import Navbar from "./Navbar";
import AddTransaction from "./AddTransaction";
import TransactionList from "./TransactionList";
import { Container } from "@mui/material";

function Dashboard() {
  return (
    <>
      <Navbar />
      <Container sx={{ mt: 4 }}>
        <AddTransaction />
        <TransactionList />
      </Container>
    </>
  );
}

export default Dashboard;