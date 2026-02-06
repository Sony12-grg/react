import { createBrowserRouter, RouterProvider } from "react-router-dom";
import MainLayout from "./Layout/Mainlayout";
import Home from "./pages/home/Home";
import Menu from "./pages/menu/Menu";
import About from "./pages/About/About";
import Contact from "./pages/contact/Contact";

const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    children: [
      { index: true, element: <Home /> },
      { path: "menu", element: <Menu /> },
      { path: "about", element: <About /> },
      { path: "contact", element: <Contact /> }
    ],
  },
]);

export default function App() {
  return <RouterProvider router={router} />;
}
