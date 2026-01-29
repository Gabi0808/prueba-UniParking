import { createBrowserRouter } from "react-router";
import Home from "./pages/Home";
import CategoryView from "./pages/CategoryView";
import ParkingDetail from "./pages/ParkingDetail";
import ReservationForm from "./pages/ReservationForm";
import MyReservations from "./pages/MyReservations";
import NotFound from "./pages/NotFound";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Home,
  },
  {
    path: "/category/:type",
    Component: CategoryView,
  },
  {
    path: "/parking/:id",
    Component: ParkingDetail,
  },
  {
    path: "/reserve/:id",
    Component: ReservationForm,
  },
  {
    path: "/reservations",
    Component: MyReservations,
  },
  {
    path: "*",
    Component: NotFound,
  },
]);
