import { Routes, Route } from "react-router-dom";
import PrivateRoute from "./Routes/PrivateRoute";
import Home from "./Pages/Home";
import Lugat from "./Pages/Lugat";
import Login from "./Pages/Login";
import Register from "./Pages/Register";
import Profil from "./Pages/Profil";
import Reytinglar from "./Pages/Reytinglar";
import Shop from "./Pages/Shop";
import Talim from "./Pages/Talim";
import Trenirovka from "./Pages/Trenirovka";
import Vazifalar from "./Pages/Vazifalar";
import Voice from "./Pages/Voice";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/register" element={<Register />} />

      <Route
        path="/home"
        element={
          <PrivateRoute>
            <Home />
          </PrivateRoute>
        }
      >
        <Route index element={<Talim />} />
        <Route path="talim" element={<Talim />} />
        <Route path="lugat" element={<Lugat />} />
        <Route path="profil" element={<Profil />} />
        <Route path="reytinglar" element={<Reytinglar />} />
        <Route path="shop" element={<Shop />} />
        <Route path="trenirovka" element={<Trenirovka />} />
        <Route path="vazifalar" element={<Vazifalar />} />
        <Route path="voice" element={<Voice />} />
      </Route>
    </Routes>
  );
}
