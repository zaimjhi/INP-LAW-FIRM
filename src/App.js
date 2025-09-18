import { useEffect } from "react";
import {
  Routes,
  Route,
  useNavigationType,
  useLocation,
} from "react-router-dom";
import KLandingPage from "./pages/KLandingPage";
import KAboutPage from "./pages/KAboutPage";
import GetToKnowPage from "./pages/GetToKnowPage";
import KClientsPage from "./pages/KClientsPage";
import KContactPage from "./pages/KContactPage";
import KLoginPage from "./pages/KLoginPage";
import KDashboardPage from "./pages/KDashboardPage";
import KEditPage from "./pages/KEditPage";
import KNewPage from "./pages/KNewPage";
import KBlogsPage from "./pages/KBlogsPage";
import KBlogPage from "./pages/KBlogPage";
import MLandingPage from "./pages/MLandingPage";
import AboutPage from "./pages/AboutPage";
import BlogsPage from "./pages/BlogsPage";
import BlogPage from "./pages/BlogPage";
import ClientsPage from "./pages/ClientsPage";
import ContactPage from "./pages/ContactPage";
import LoginPage from "./pages/LoginPage";
import DashboardPage from "./pages/DashboardPage";
import EditPage from "./pages/EditPage";
import NewPage from "./pages/NewPage";
import GetToKnowPage1 from "./pages/GetToKnowPage1";

function App() {
  const action = useNavigationType();
  const location = useLocation();
  const pathname = location.pathname;

  useEffect(() => {
    if (action !== "POP") {
      window.scrollTo(0, 0);
    }
  }, [action, pathname]);

  useEffect(() => {
    let title = "";
    let metaDescription = "";

    switch (pathname) {
      case "/":
        title = "";
        metaDescription = "";
        break;
      case "/kabout-page":
        title = "";
        metaDescription = "";
        break;
      case "/get-to-know-page":
        title = "";
        metaDescription = "";
        break;
      case "/kclients-page":
        title = "";
        metaDescription = "";
        break;
      case "/kcontact-page":
        title = "";
        metaDescription = "";
        break;
      case "/klogin-page":
        title = "";
        metaDescription = "";
        break;
      case "/kdashboard-page":
        title = "";
        metaDescription = "";
        break;
      case "/kedit-page":
        title = "";
        metaDescription = "";
        break;
      case "/knew-page":
        title = "";
        metaDescription = "";
        break;
      case "/kblogs-page":
        title = "";
        metaDescription = "";
        break;
      case "/kblog-page":
        title = "";
        metaDescription = "";
        break;
      case "/mlanding-page":
        title = "";
        metaDescription = "";
        break;
      case "/about-page":
        title = "";
        metaDescription = "";
        break;
      case "/blogs-page":
        title = "";
        metaDescription = "";
        break;
      case "/blog-page":
        title = "";
        metaDescription = "";
        break;
      case "/clients-page":
        title = "";
        metaDescription = "";
        break;
      case "/contact-page":
        title = "";
        metaDescription = "";
        break;
      case "/login-page":
        title = "";
        metaDescription = "";
        break;
      case "/dashboard-page":
        title = "";
        metaDescription = "";
        break;
      case "/edit-page":
        title = "";
        metaDescription = "";
        break;
      case "/new-page":
        title = "";
        metaDescription = "";
        break;
      case "/get-to-know-page1":
        title = "";
        metaDescription = "";
        break;
    }

    if (title) {
      document.title = title;
    }

    if (metaDescription) {
      const metaDescriptionTag = document.querySelector(
        'head > meta[name="description"]'
      );
      if (metaDescriptionTag) {
        metaDescriptionTag.content = metaDescription;
      }
    }
  }, [pathname]);

  return (
    <Routes>
      <Route path="/" element={<KLandingPage />} />
      <Route path="/kabout-page" element={<KAboutPage />} />
      <Route path="/get-to-know-page" element={<GetToKnowPage />} />
      <Route path="/kclients-page" element={<KClientsPage />} />
      <Route path="/kcontact-page" element={<KContactPage />} />
      <Route path="/klogin-page" element={<KLoginPage />} />
      <Route path="/kdashboard-page" element={<KDashboardPage />} />
      <Route path="/kedit-page" element={<KEditPage />} />
      <Route path="/knew-page" element={<KNewPage />} />
      <Route path="/kblogs-page" element={<KBlogsPage />} />
      <Route path="/kblog-page" element={<KBlogPage />} />
      <Route path="/mlanding-page" element={<MLandingPage />} />
      <Route path="/about-page" element={<AboutPage />} />
      <Route path="/blogs-page" element={<BlogsPage />} />
      <Route path="/blog-page" element={<BlogPage />} />
      <Route path="/clients-page" element={<ClientsPage />} />
      <Route path="/contact-page" element={<ContactPage />} />
      <Route path="/login-page" element={<LoginPage />} />
      <Route path="/dashboard-page" element={<DashboardPage />} />
      <Route path="/edit-page" element={<EditPage />} />
      <Route path="/new-page" element={<NewPage />} />
      <Route path="/get-to-know-page1" element={<GetToKnowPage1 />} />
    </Routes>
  );
}
export default App;
