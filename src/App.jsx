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
import UrbanPermits from './pages/UrbanPermits.jsx'
import DayNightMarket, { MarketStallDetail } from './pages/DayNightMarket.jsx'
import CitizenLogin, { CitizenEntry, LegacyCitizenRequestEntry } from './pages/citizen/CitizenLogin.jsx'
import CitizenLayout from './pages/citizen/CitizenLayout.jsx'
import CitizenDashboard from './pages/citizen/CitizenDashboard.jsx'
import CitizenRequests from './pages/citizen/CitizenRequests.jsx'
import CitizenBills from './pages/citizen/CitizenBills.jsx'
import CitizenServices from './pages/citizen/CitizenServices.jsx'
import CitizenNotifications from './pages/citizen/CitizenNotifications.jsx'
import CitizenProfile from './pages/citizen/CitizenProfile.jsx'
import NotFound from './pages/NotFound.jsx'

export default function App() {
  return (
    <Routes>
      {/* قسمت ۱: سایت عمومی شهرداری */}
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
        <Route path="/street-naming" element={<StreetNaming />} />
        <Route path="/city-map" element={<CityMapPage />} />
        <Route path="/day-night-market" element={<DayNightMarket />} />
        <Route path="/day-night-market/:id" element={<MarketStallDetail />} />
        <Route path="/search" element={<SearchPage />} />

        {/* مسیرهای قدیمی خدمات شهروندی: ورود از دروازه پنل انجام می‌شود */}
        <Route path="/citizen-portal" element={<CitizenEntry next="/citizen" />} />
        <Route path="/citizen137" element={<CitizenEntry next="/citizen/requests/new" />} />
        <Route path="/citizen137/:code" element={<LegacyCitizenRequestEntry />} />
        <Route path="/car-tax" element={<CitizenEntry next="/citizen/bills/car" />} />
        <Route path="/property-tax" element={<CitizenEntry next="/citizen/bills/property" />} />
        <Route path="/urban-permits" element={<CitizenEntry next="/citizen/permits" />} />
        <Route path="/banners" element={<CitizenEntry next="/citizen/banners" />} />

        <Route path="*" element={<NotFound />} />
      </Route>

      {/* قسمت ۲: دروازه ورود و پنل شهروندان */}
      <Route path="/citizen-login" element={<CitizenLogin />} />
      <Route path="/citizen" element={<CitizenLayout />}>
        <Route index element={<CitizenDashboard />} />
        <Route path="requests" element={<CitizenRequests />} />
        <Route path="requests/new" element={<Citizen137 embedded />} />
        <Route path="requests/:code" element={<Request137Detail embedded />} />
        <Route path="bills" element={<CitizenBills />} />
        <Route path="bills/car" element={<CarTaxPage embedded />} />
        <Route path="bills/property" element={<PropertyTaxPage embedded />} />
        <Route path="permits" element={<UrbanPermits embedded />} />
        <Route path="banners" element={<Banners embedded />} />
        <Route path="street-naming" element={<StreetNaming embedded />} />
        <Route path="services" element={<CitizenServices />} />
        <Route path="notifications" element={<CitizenNotifications />} />
        <Route path="profile" element={<CitizenProfile />} />
      </Route>
    </Routes>
  )
}
