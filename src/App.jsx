import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./Pages/Home";
import Profil from "./Pages/Profil";
import Reytinglar from "./Pages/Reytinglar";
import Shop from "./Pages/Shop";
import Talim from "./Pages/Talim";
import Trenirovka from "./Pages/Trenirovka";
import Vazifalar from "./Pages/Vazifalar";
import Voice from "./Pages/Voice";

export default function App() {
  return (
    <div>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/profil" element={<Profil />} />
        <Route path="/reytinglar" element={<Reytinglar />} />
        <Route path="/shop" element={<Shop />} />
        <Route path="/talim" element={<Talim />} />
        <Route path="/trenirovka" element={<Trenirovka />} />
        <Route path="/vazifalar" element={<Vazifalar />} />
        <Route path="/voice" element={<Voice />} />
      </Routes>
    </div>
  );
}
