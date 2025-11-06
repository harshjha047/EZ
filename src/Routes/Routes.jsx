import { createBrowserRouter, createRoutesFromElements, Route } from "react-router-dom";
import App from "../App";
import Hero from "../Pages/Hero";
import AboutUs from "../Pages/AboutUs";
import Contect from "../Pages/Contect";

export const router = createBrowserRouter(
  createRoutesFromElements(
    <Route path="/" element={<App />}>
      <Route path="" element={<Hero />}></Route>
      <Route path="/about" element={<AboutUs />}></Route>
      <Route path="/contect" element={<Contect />}></Route>
    </Route>
    ))