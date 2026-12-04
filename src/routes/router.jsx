import { createBrowserRouter } from "react-router";
import RootLayout from "../layouts/RootLayout";
import DashboardLayout from "../layouts/DashboardLayout";
import ErrorPage from "../pages/ErrorPage";
import Home from "../pages/Home/Home";
import Services from "../pages/Services/Services";
import ServiceDetails from "../pages/ServiceDetails/ServiceDetails";
import About from "../pages/About";
import Contact from "../pages/Contact";
import Coverage from "../pages/Coverage";
import Decorators from "../pages/Decorators";
import Login from "../pages/Auth/Login";
import Register from "../pages/Auth/Register";
import Payment from "../pages/Payment/Payment";
import PrivateRoute from "./PrivateRoute";
import { AdminRoute, DecoratorRoute } from "./RoleRoute";
import DashboardHome from "../pages/Dashboard/DashboardHome";
import Profile from "../pages/Dashboard/Profile";
import MyBookings from "../pages/Dashboard/User/MyBookings";
import PaymentHistory from "../pages/Dashboard/User/PaymentHistory";
import PaymentSuccess from "../pages/Payment/PaymentSuccess";
import ManageBookings from "../pages/Dashboard/Admin/ManageBookings";
import ManageServices from "../pages/Dashboard/Admin/ManageServices";
import ManageDecorators from "../pages/Dashboard/Admin/ManageDecorators";
import ManageUsers from "../pages/Dashboard/Admin/ManageUsers";
import Analytics from "../pages/Dashboard/Admin/Analytics";
import AssignedProjects from "../pages/Dashboard/Decorator/AssignedProjects";
import TodaySchedule from "../pages/Dashboard/Decorator/TodaySchedule";
import Earnings from "../pages/Dashboard/Decorator/Earnings";

const router = createBrowserRouter([
  {
    path: "/",
    element: <RootLayout />,
    errorElement: <ErrorPage />,
    children: [
      { index: true, element: <Home /> },
      { path: "services", element: <Services /> },
      { path: "services/:id", element: <ServiceDetails /> },
      { path: "decorators", element: <Decorators /> },
      { path: "about", element: <About /> },
      { path: "contact", element: <Contact /> },
      { path: "coverage", element: <Coverage /> },
      { path: "login", element: <Login /> },
      { path: "register", element: <Register /> },
      {
        path: "payment/:bookingId",
        element: (
          <PrivateRoute>
            <Payment />
          </PrivateRoute>
        ),
      },
    ],
  },
  {
    path: "/dashboard",
    element: (
      <PrivateRoute>
        <DashboardLayout />
      </PrivateRoute>
    ),
    errorElement: <ErrorPage />,
    children: [
      { index: true, element: <DashboardHome /> },
      { path: "profile", element: <Profile /> },
      // user
      { path: "my-bookings", element: <MyBookings /> },
      { path: "payment-history", element: <PaymentHistory /> },
      { path: "payment-success", element: <PaymentSuccess /> },
      // admin
      { path: "manage-bookings", element: <AdminRoute><ManageBookings /></AdminRoute> },
      { path: "manage-services", element: <AdminRoute><ManageServices /></AdminRoute> },
      { path: "manage-decorators", element: <AdminRoute><ManageDecorators /></AdminRoute> },
      { path: "manage-users", element: <AdminRoute><ManageUsers /></AdminRoute> },
      { path: "analytics", element: <AdminRoute><Analytics /></AdminRoute> },
      // decorator
      { path: "assigned-projects", element: <DecoratorRoute><AssignedProjects /></DecoratorRoute> },
      { path: "today", element: <DecoratorRoute><TodaySchedule /></DecoratorRoute> },
      { path: "earnings", element: <DecoratorRoute><Earnings /></DecoratorRoute> },
    ],
  },
  { path: "*", element: <ErrorPage /> },
]);

export default router;
