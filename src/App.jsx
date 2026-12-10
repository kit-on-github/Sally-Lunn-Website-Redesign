
import { Routes, Route } from 'react-router'
import Menu from './pages/Menu.jsx'
import InnerMenu from './pages/innerMenu.jsx'
import Home from './pages/Home.jsx'

import About from './pages/About.jsx'

import Catering from './pages/Catering.jsx'
import Rentals from './pages/Rentals.jsx'
import InclusiveTeas from './pages/inclusiveTeas.jsx'
import ChildrensTeas from './pages/childrensTeas.jsx'
import Desserts from './pages/desserts.jsx'

import SiteLayout from './layouts/SiteLayout.jsx'
import PageContainer from './components/PageContainer.jsx'
import ImageGallery from './components/ImageGallery.jsx'
import homeImages from './data/homeImages.js'
import businessHours from './data/businessHours.js'
import BusinessHours from './components/BusinessHours.jsx'
import NotFound from './pages/NotFound.jsx'

function App() {
  return (
    <SiteLayout>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/menu" element={<Menu />} />
        <Route path="/inner-menu" element={<InnerMenu />} />
        <Route path="/about" element={<About />} />
        <Route path="/catering" element={<Catering />} />
        <Route path="/rentals" element={<Rentals />} />
        <Route path="/inclusive-teas" element={<InclusiveTeas />} />
        <Route path="/childrens-teas" element={<ChildrensTeas />} />
        <Route path="/desserts" element={<Desserts />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </SiteLayout>
  )
}

export default App
