import { BrowserRouter as Router, Routes, Route, Outlet } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import HomePage from './pages/HomePage'
import QuienesSomos from './pages/QuienesSomos'
import NuestrosServicios from './pages/NuestrosServicios'
import CreceConNosotros from './pages/CreceConNosotros'
import UneteNuestroEquipo from './pages/UneteNuestroEquipo'
import Blog from './pages/Blog'
import BlogPost from './pages/BlogPost'
import Contacto from './pages/Contacto'
import Terminos from './pages/Terminos'
import ScrollToTop from './components/ScrollToTop'

// Admin
import { AdminAuthProvider } from './admin/AdminAuthContext'
import AdminLogin from './admin/AdminLogin'
import AdminLayout from './admin/AdminLayout'
import Dashboard from './admin/Dashboard'
import AdminContactos from './admin/AdminContactos'
import AdminAspirantes from './admin/AdminAspirantes'
import AdminBlogList from './admin/AdminBlogList'
import AdminBlogEditor from './admin/AdminBlogEditor'

function PublicLayout() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-grow">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}

function AdminSection() {
  return (
    <AdminAuthProvider>
      <Routes>
        <Route index element={<AdminLogin />} />
        <Route element={<AdminLayout />}>
          <Route path="dashboard"       element={<Dashboard />} />
          <Route path="contactos"       element={<AdminContactos />} />
          <Route path="aspirantes"      element={<AdminAspirantes />} />
          <Route path="blog"            element={<AdminBlogList />} />
          <Route path="blog/nuevo"      element={<AdminBlogEditor />} />
          <Route path="blog/editar/:id" element={<AdminBlogEditor />} />
        </Route>
      </Routes>
    </AdminAuthProvider>
  )
}

function App() {
  return (
    <Router>
      <ScrollToTop />
      <Routes>
        {/* Sitio público */}
        <Route element={<PublicLayout />}>
          <Route path="/"                     element={<HomePage />} />
          <Route path="/quienes-somos"        element={<QuienesSomos />} />
          <Route path="/nuestros-servicios"   element={<NuestrosServicios />} />
          <Route path="/crece-con-nosotros"   element={<CreceConNosotros />} />
          <Route path="/unete-nuestro-equipo" element={<UneteNuestroEquipo />} />
          <Route path="/blog"                 element={<Blog />} />
          <Route path="/blog/:slug"           element={<BlogPost />} />
          <Route path="/contacto"             element={<Contacto />} />
          <Route path="/terminos"             element={<Terminos />} />
        </Route>

        {/* Panel admin */}
        <Route path="/admin/*" element={<AdminSection />} />
      </Routes>
    </Router>
  )
}

export default App
