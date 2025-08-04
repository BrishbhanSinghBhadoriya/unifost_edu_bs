// src/App.jsx
import React from "react";
import { Routes, Route, useLocation } from "react-router-dom";

// Error Boundary
import ErrorBoundary from "./assets/Components/ErrorBoundary";

// Features
import Login from "./Features/Auth/Login";
import Register from "./Features/Auth/Register";


// Components
import Header from "./assets/Components/Header";
import Footer from "./assets/Components/Footer";
import EnquiryForm from "./assets/Components/EnquiryForm";
import ChatbotWidget from "./assets/Components/ChatbotWidget";

// General Pages
import Landing from "./assets/Pages/Landing";
import About from "./assets/Pages/About";
import Services from "./assets/Pages/Services";
import ListofCollege from "./assets/Pages/Listofcollege";
import BookDemo from "./assets/Pages/Bookdemo";
import Privacy from "./assets/Pages/Privacy";
import CourseSearch from "./assets/Pages/CourseSearch";
import CombinedSearch from "./assets/Pages/CombinedSearch";
import CourseDetails from "./assets/Pages/CourseDetails";
import UniversityDetails from "./assets/Pages/UniversityDetails";
import SearchResults from "./assets/Pages/SearchResult";
import CourseResults from "./assets/Pages/CourseResults";
import ComparePage from "./assets/Pages/ComparePage";

// College Pages
import Amity from "./assets/Pages/Amity";
import Manipal from "./assets/Pages/Manipal";
import Upes from "./assets/Pages/Upes";
import Jain from "./assets/Pages/Jain";
import Sharda from "./assets/Pages/Sharda";
import Nmims from "./assets/Pages/Nmims";
import Vgu from "./assets/Pages/Vgu";
import Dypatil from "./assets/Pages/Dypatil";
import Lpu from "./assets/Pages/Lpu";

// University List
import MbaOnline from "./assets/Pages/MbaOnline";
import BcaOnline from "./assets/Pages/BcaOnline";
import McaOnline from "./assets/Pages/McaOnline";
import BbaOnline from "./assets/Pages/BbaOnline";
import McomOnline from "./assets/Pages/McomOnline";
import BAOnline from "./assets/Pages/BAOnline";

// Blogs
import BlogsPage from "./assets/Pages/Blogs/BlogsPage";
import MBADistanceVsOnline from "./assets/Pages/Blogs/MBADistanceVsOnline";
import BestOnlineBBA2025 from "./assets/Pages/Blogs/BestOnlineBBA2025";
import ManipalVsAmityOnlineMBA from "./assets/Pages/Blogs/ManipalVsAmityOnlineMBA";
import LpuOnlineReview from "./assets/Pages/Blogs/LPUOnlineReview";
import JainUGCApproval from "./assets/Pages/Blogs/JainUGCApproval";
import ChooseOnlineUniversity from "./assets/Pages/Blogs/ChooseOnlineUniversity";
import ScholarshipAndEMI from "./assets/Pages/Blogs/ScholarshipAndEMI";
import WorkingMBA from "./assets/Pages/Blogs/WorkingMBA";
import CareerAfterOnlineMBA from "./assets/Pages/Blogs/CareerAfterOnlineMBA";

// Dashboard
import Dashboard from "./assets/Pages/Dashboard";
import MyCourses from "./assets/Pages/Mycourses";
import Progress from "./assets/Pages/Progress";
import Settings from "./assets/Pages/Settings";

// App Layout Function
function AppLayout({ children }) {
  const location = useLocation();
  const hideHeaderFooter =
    location.pathname.startsWith("/dashboard") ||
    ["/login", "/register"].includes(location.pathname);

  return (
    <>
      {!hideHeaderFooter && <Header />}
      {children}
      {!hideHeaderFooter && <Footer />}
      {!hideHeaderFooter && <ChatbotWidget />}
    </>
  );
}

// App Component
export default function App() {
  return (
    <AppLayout>
      <Routes>
        <Route path="/" element={<ErrorBoundary><Landing /></ErrorBoundary>} />
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<Services />} />
        <Route path="/listofcollege" element={<ListofCollege />} />
        <Route path="/bookdemo" element={<BookDemo />} />
        <Route path="/privacy" element={<Privacy />} />
        <Route path="/coursesearch" element={<CourseSearch />} />
        <Route path="/search" element={<CombinedSearch />} />
        <Route path="/courses/:slug" element={<CourseDetails />} />
        <Route path="/universities/:slug" element={<UniversityDetails />} />
        <Route path="/course-results" element={<CourseResults />} />
        <Route path="/compare" element={<ComparePage />} />
        <Route path="/search" element={<SearchResults />} />

        {/* College Pages */}
        <Route path="/amity" element={<Amity />} />
        <Route path="/manipal" element={<Manipal />} />
        <Route path="/upes" element={<Upes />} />
        <Route path="/jain" element={<Jain />} />
        <Route path="/sharda" element={<Sharda />} />
        <Route path="/nmims" element={<Nmims />} />
        <Route path="/vgu" element={<Vgu />} />
        <Route path="/dypatil" element={<Dypatil />} />
        <Route path="/lpu" element={<Lpu />} />

        {/* University Lists */}
        <Route path="/mba-online" element={<MbaOnline />} />
        <Route path="/bca-online" element={<BcaOnline />} />
        <Route path="/mca-online" element={<McaOnline />} />
        <Route path="/bba-online" element={<BbaOnline />} />
        <Route path="/mcom-online" element={<McomOnline />} />
        <Route path="/ba-online" element={<BAOnline />} />

        {/* Blogs */}
        <Route path="/blog/blog-page" element={<BlogsPage />} />
        <Route path="/blog/mba-online-vs-distance" element={<MBADistanceVsOnline />} />
        <Route path="/blog/best-online-bba-2025" element={<BestOnlineBBA2025 />} />
        <Route path="/blog/manipal-vs-amity-online-mba" element={<ManipalVsAmityOnlineMBA />} />
        <Route path="/blog/lpu-online-review" element={<LpuOnlineReview />} />
        <Route path="/blog/jain-ugc-approval" element={<JainUGCApproval />} />
        <Route path="/blog/choose-online-university" element={<ChooseOnlineUniversity />} />
        <Route path="/blog/scholarship-and-emi" element={<ScholarshipAndEMI />} />
        <Route path="/blog/working-mba" element={<WorkingMBA />} />
        <Route path="/blog/career-after-online-mba" element={<CareerAfterOnlineMBA />} />

        {/* Dashboard */}
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/dashboard/courses" element={<MyCourses />} />
        <Route path="/dashboard/progress" element={<Progress />} />
        <Route path="/dashboard/settings" element={<Settings />} />

        {/* Auth & Enquiry */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/enquiry" element={<EnquiryForm />} />
      </Routes>
    </AppLayout>
  );
}
