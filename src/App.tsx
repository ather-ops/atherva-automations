import { HashRouter, Route, Routes } from "react-router-dom";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import { ServicesIndex, ServiceDetail } from "./pages/Services";
import { Platform, WorkIndex, WorkDetail } from "./pages/Platform";
import { InsightsIndex, InsightDetail } from "./pages/Insights";
import { About, Credentials, Engagements, Faq, Security } from "./pages/Company";
import NotFound, { AlyxaPage, ContactPage, Legal, Sitemap } from "./pages/Support";
import "./pages.css";
import "./home.css";
import "./policy.css";
import "./theme.css";

export default function App() {
  return (
    <HashRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="services" element={<ServicesIndex />} />
          <Route path="services/:slug" element={<ServiceDetail />} />
          <Route path="platform" element={<Platform />} />
          <Route path="work" element={<WorkIndex />} />
          <Route path="work/:slug" element={<WorkDetail />} />
          <Route path="insights" element={<InsightsIndex />} />
          <Route path="insights/:slug" element={<InsightDetail />} />
          <Route path="about" element={<About />} />
          <Route path="engagements" element={<Engagements />} />
          <Route path="security" element={<Security />} />
          <Route path="credentials" element={<Credentials />} />
          <Route path="alyxa" element={<AlyxaPage />} />
          <Route path="contact" element={<ContactPage />} />
          <Route path="faq" element={<Faq />} />
          <Route path="privacy" element={<Legal kind="privacy" />} />
          <Route path="terms" element={<Legal kind="terms" />} />
          <Route path="sitemap" element={<Sitemap />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </HashRouter>
  );
}
