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
import Compare from "./assets/Pages/Compare";
import SearchResults from "./assets/Pages/SearchResult";

// College & Brochure Pages
import Amity from "./assets/Pages/Amity";
import Manipal from "./assets/Pages/Manipal";
import Upes from "./assets/Pages/Upes";
import Jain from "./assets/Pages/Jain";
import Sharda from "./assets/Pages/Sharda";
import Nmims from "./assets/Pages/Nmims";
import Vgu from "./assets/Pages/Vgu";
import Dypatil from "./assets/Pages/Dypatil";
import Lpu from "./assets/Pages/Lpu";


// Dashboard Pages
import Dashboard from "./assets/Pages/Dashboard";
import MyCourses from "./assets/Pages/MyCourses";
import Progress from "./assets/Pages/Progress";
import Settings from "./assets/Pages/Settings";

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
    </>
  );
}

export default function App() {
  return (
    <AppLayout>
      <Routes>
        {/* Wrap Landing in error boundary */}
        <Route
          path="/"
          element={
            <ErrorBoundary>
              <Landing />
            </ErrorBoundary>
          }
        />

        <Route path="/about" element={<About />} />
        <Route path="/services" element={<Services />} />
        <Route path="/listofcollege" element={<ListofCollege />} />
        <Route path="/bookdemo" element={<BookDemo />} />
        <Route path="/privacy" element={<Privacy />} />
        <Route path="/coursesearch" element={<CourseSearch />} />

        <Route path="/search" element={<CombinedSearch />} />
        <Route path="/courses/:slug" element={<CourseDetails />} />
        <Route path="/universities/:slug" element={<UniversityDetails />} />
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
        <Route path="/compare" element={<Compare />} />

        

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
