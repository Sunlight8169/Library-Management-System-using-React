import { BrowserRouter, Routes, Route } from "react-router-dom";

import AdminLogin from "./pages/AdminLogin";
import AdminHomePage from "./pages/AdminHomePage";
import UserHomePage from "./pages/UserHomePage";


import Maintenance from "./pages/Maintenance";
import AddMembership from "./pages/AddMembership";
import UpdateMembership from "./pages/UpdateMembership";
import AddBook from "./pages/AddBook";
import UpdateBook from "./pages/UpdateBook";
import UserManagement from "./pages/UserManagement";


import Transactions from "./pages/Transactions";
import BookAvailable from "./pages/BookAvailable";
import SearchResults from "./pages/SearchResults";
import BookIssue from "./pages/BookIssue";
import ReturnBook from "./pages/ReturnBook";
import PayFine from "./pages/PayFine";

import Reports from "./pages/Reports";
import ReportBooks from "./pages/ReportBooks";
import ReportMovies from "./pages/ReportMovies";
import ReportMember from "./pages/ReportMember";
import ActiveIssues from "./pages/ActiveIssues";
import OverdueReturns from "./pages/OverdueReturns";
import IssueRequests from "./pages/IssueRequests";

import ChartPage from "./pages/ChartPage";



function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<AdminLogin />} />
        <Route path="/admin-home" element={<AdminHomePage />} />
        <Route path="/user-home" element={<UserHomePage />} />

        <Route path="/maintenance" element={<Maintenance />} />
        <Route path="/add-membership" element={<AddMembership />} />
        <Route path="/update-membership" element={<UpdateMembership />} />
        <Route path="/add-book" element={<AddBook />} />
        <Route path="/update-book" element={<UpdateBook />} />
        <Route path="/user-management" element={<UserManagement />} /> 


        <Route path="/reports" element={<Reports />} />
        <Route path="/report-books" element={<ReportBooks />} />
        <Route path="/report-movies" element={<ReportMovies />} />
        <Route path="/report-members" element={<ReportMember />} />
        <Route path="/report-issues" element={<ActiveIssues />} />
        <Route path="/report-overdue" element={<OverdueReturns />} />
        <Route path="/report-pending" element={<IssueRequests />} />


        <Route path="/transactions" element={<Transactions />} />
        <Route path="/book-available" element={<BookAvailable />} />
        <Route path="/search-results" element={<SearchResults />} />
        <Route path="/book-issue" element={<BookIssue />} />
        <Route path="/return-book" element={<ReturnBook />} />
        <Route path="/pay-fine" element={<PayFine />} />

        <Route path="/chart" element={<ChartPage />} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;