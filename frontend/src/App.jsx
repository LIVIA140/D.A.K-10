import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import './App.css';
import Header from './componentes/header/Header';
import Footer from './componentes/footer/Footer';
import Home from './Home/Home';
import Catalogo from "./Catalogo/Catalogo";
import { CarritoProvider } from "./componentes/carrito/Usodelcarrito";
import PolerasCamisetas from "./Catalogo/Categoria/PolerasCamisetas.jsx";
import VestidosFaldas from "./Catalogo/Categoria/VestidosFaldas.jsx";
import ChamarrasAbrigos from "./Catalogo/Categoria/ChamarrasAbrigos.jsx";
import Entregas from './entregas/Entregas.jsx';
import ListaPaqueterias from './entregas/ListaPaqueterias.jsx';
import DetallePaqueteria from './entregas/DetallePaqueteria.jsx';

import { ProveedorAutenticacion } from "./autenticacion/ContextoAutenticacion.jsx";
import RutaProtegida from "./autenticacion/RutaProtegida.jsx";
import InicioSesion from "./autenticacion/InicioSesion.jsx";
import Registro from "./autenticacion/Registro.jsx";
import OlvideContrasena from "./autenticacion/OlvideContrasena.jsx";
import RestablecerContrasena from "./autenticacion/RestablecerContrasena.jsx";
import PanelAdministracion from "./administracion/PanelAdministracion.jsx";
import Productos from "./administracion/Productos.jsx";
import Reportes from "./administracion/Reportes.jsx";
import Accesos from "./administracion/Accesos.jsx";

export default function App() {
  return (
    <Router>
      <ProveedorAutenticacion>
        <CarritoProvider>
          <div className="min-h-screen bg-gray-50 flex flex-col justify-between">
            <Header />

            <main className="flex-grow">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/catalogo" element={<Catalogo />} />
                <Route path="/PolerasCamisetas" element={<PolerasCamisetas />} />
                <Route path="/VestidosFaldas" element={<VestidosFaldas />} />
                <Route path="/ChamarrasAbrigos" element={<ChamarrasAbrigos />} />
                <Route path="/Entregas" element={<Entregas />} />
                <Route path="/entregas/:ciudad" element={<ListaPaqueterias />} />
                <Route path="/entregas/:ciudad/:id" element={<DetallePaqueteria />} />

                {/* Acceso */}
                <Route path="/login" element={<InicioSesion />} />
                <Route path="/registro" element={<Registro />} />
                <Route path="/olvide-password" element={<OlvideContrasena />} />
                <Route path="/restablecer/:token" element={<RestablecerContrasena />} />

                {/* Panel de administración: solo rol "admin" */}
                <Route
                  path="/admin"
                  element={
                    <RutaProtegida roles={["admin"]}>
                      <PanelAdministracion />
                    </RutaProtegida>
                  }
                >
                  <Route index element={<Productos />} />
                  <Route path="reportes" element={<Reportes />} />
                  <Route path="logs" element={<Accesos />} />
                </Route>

                <Route path="*" element={<div className="p-5 text-center">Página no encontrada</div>} />
              </Routes>
            </main>

            <Footer />
          </div>
        </CarritoProvider>
      </ProveedorAutenticacion>
    </Router>
  );
}