import { Routes, Route, Navigate } from 'react-router-dom'

import { DashboardLayout } from '../shared/layouts/DashboardLayout'
import { DashboardPage } from '../features/dashboard/pages/DashboardPage'
import { ProductosPage } from '../features/productos/pages/ProductosPage'
import { SuplidoresPage } from '../features/suplidores/pages/SuplidoresPage'
import { ComprasPage } from '../features/compras/pages/ComprasPage'
import { VentasPage } from '../features/ventas/pages/VentasPage'
import { InventarioPage } from '../features/inventario/pages/InventarioPage'
import { AnalisisPage } from '../features/analisis/pages/AnalisisPage'
import LoginPage from '../features/login/loginPage'
import { PrivateRoutes } from './privateRoute'
import RegisterPage from '../features/register/registerPage'

export default function AppRouter() {
  return (
    <Routes>
      {/* RUTA PÚBLICA: El login debe ser accesible siempre */}
      <Route path="/login" element={<LoginPage />} />
      {/* en el futuro esto se puede considerar que sea una ruta privada */}
      {/* ya que la logica seria que solo empleados pueden iniciar sesion */}
      <Route path='register' element={<RegisterPage />}/>

      {/* RUTAS PROTEGIDAS: Todo lo que esté aquí dentro requiere token */}
      <Route element={<PrivateRoutes />}>
        <Route path="/" element={<DashboardLayout />}>
          <Route index element={<Navigate to="/dashboard" replace />} />
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/productos" element={<ProductosPage />} />
          <Route path="/suplidores" element={<SuplidoresPage />} />
          <Route path="/compras" element={<ComprasPage />} />
          <Route path="/ventas" element={<VentasPage />} />
          <Route path="/inventario" element={<InventarioPage />} />
          <Route path="/analisis" element={<AnalisisPage />} />
        </Route>
      </Route>

      {/* Redirección por defecto si escriben cualquier otra cosa */}
      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  );
}
