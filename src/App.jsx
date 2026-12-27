import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout.jsx'
import Home from './pages/Home.jsx'
import News from './pages/News.jsx'
import NewsDetail from './pages/NewsDetail.jsx'
import About from './pages/About.jsx'
import Council from './pages/Council.jsx'
import { DecisionDetail, LawDetail } from './pages/CouncilDetail.jsx'
import PersonDetail from './pages/PersonDetail.jsx'
import Announcements from './pages/Announcements.jsx'
import AnnouncementDetail from './pages/AnnouncementDetail.jsx'
import Transparency from './pages/Transparency.jsx'
import Citizen137 from './pages/Citizen137.jsx'
import StreetNaming from './pages/StreetNaming.jsx'
import Banners from './pages/Banners.jsx'
import CityMapPage from './pages/CityMapPage.jsx'
import Request137Detail from './pages/Request137Detail.jsx'
import SearchPage from './pages/SearchPage.jsx'
import { CarTaxPage, PropertyTaxPage } from './pages/Taxes.jsx'
import CitizenPortal from './pages/CitizenPortal.jsx'
import UrbanPermits from './pages/UrbanPermits.jsx'
import DayNightMarket, { MarketStallDetail } from './pages/DayNightMarket.jsx'
import NotFound from './pages/NotFound.jsx'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/news" element={<News />} />
        <Route path="/news/:id" element={<NewsDetail />} />
        <Route path="/about" element={<About />} />
        <Route path="/about/people/:id" element={<PersonDetail />} />
        <Route path="/council" element={<Council />} />
        <Route path="/council/decisions/:id" element={<DecisionDetail />} />
        <Route path="/council/laws/:id" element={<LawDetail />} />
        <Route path="/council/members/:id" element={<PersonDetail />} />
        <Route path="/announcements" element={<Announcements />} />
        <Route path="/announcements/:id" element={<AnnouncementDetail />} />
        <Route path="/transparency" element={<Transparency />} />
        <Route path="/citizen137" element={<Citizen137 />} />
        <Route path="/street-naming" element={<StreetNaming />} />
        <Route path="/banners" element={<Banners />} />
        <Route path="/city-map" element={<CityMapPage />} />
        <Route path="/citizen137/:code" element={<Request137Detail />} />
        <Route path="/search" element={<SearchPage />} />
        <Route path="/car-tax" element={<CarTaxPage />} />
        <Route path="/property-tax" element={<PropertyTaxPage />} />
        <Route path="/citizen-portal" element={<CitizenPortal />} />
        <Route path="/urban-permits" element={<UrbanPermits />} />
        <Route path="/day-night-market" element={<DayNightMarket />} />
        <Route path="/day-night-market/:id" element={<MarketStallDetail />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
