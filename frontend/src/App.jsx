import { Route, Routes } from 'react-router-dom'
import PublicLayout from './layout/PublicLayout'
import AdminDashboard from './pages/AdminDashboard'
import ContactPage from './pages/ContactPage'
import ContentPage from './pages/ContentPage'
import GalleryPage from './pages/GalleryPage'
import HomePage from './pages/HomePage'
import PlaceholderPage from './pages/PlaceholderPage'
import { publicPages } from './data/publicPages'

function App() {
  return (
    <Routes>
      <Route element={<PublicLayout />}>
        <Route index element={<HomePage />} />
        <Route path="about" element={<ContentPage page={publicPages.about} />} />
        <Route path="courses" element={<ContentPage page={publicPages.courses} />} />
        <Route path="methodology" element={<ContentPage page={publicPages.methodology} />} />
        <Route path="acharyas" element={<ContentPage page={publicPages.acharyas} />} />
        <Route path="services" element={<ContentPage page={publicPages.services} />} />
        <Route path="resources" element={<ContentPage page={publicPages.resources} />} />
        <Route path="community" element={<ContentPage page={publicPages.community} />} />
        <Route path="events" element={<ContentPage page={publicPages.events} />} />
        <Route path="gallery" element={<GalleryPage />} />
        <Route path="faq" element={<ContentPage page={publicPages.faq} />} />
        <Route path="contact" element={<ContactPage />} />
        <Route path="vedic-knowledge" element={<ContentPage page={publicPages.courses} />} />
        <Route path="activities" element={<ContentPage page={publicPages.events} />} />
      </Route>
      <Route path="/admin" element={<AdminDashboard />} />
      <Route path="*" element={<PlaceholderPage title="Page Not Found" />} />
    </Routes>
  )
}

export default App
