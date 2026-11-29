import React, { Suspense } from "react";
import { Routes, Route, BrowserRouter } from "react-router-dom";
import { useState, useEffect } from "react";
import { Preloader } from "../Components/Preloader/Preloader";
import { Header } from "../Components/Header/Header";
import { Footer } from "../Components/Footer/Footer";
import ScrollToTop from "../Components/ScrollToTop";
import { Home } from "./Home";
import { PageNotFound } from "../Components/PageNotFound";
import { About } from "./About";
import { Services } from "./Services";
import { Contact } from "./Contact";
import { Projects } from "./Projects";

export const Layout = () => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1000);
    return () => clearTimeout(timer);
  }, []);

  // const location = useLocation();
  // const isAuthPage =
  //    location.pathname === "/signup" || location.pathname==="/"||location.pathname==="*";

  return (
    <>
      {loading ? (
        <Preloader />
      ) : (
        <div>
          {/* {!isAuthPage && <Header />} */}
          <Header />
          <main>
            <Suspense>
              <ScrollToTop />

              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/about" element={<About/>}/>
                <Route path="/services" element={<Services/>}/>
                <Route path="/contact" element={<Contact/>}/>
                <Route path="/projects" element={<Projects/>}/>

                <Route path="*" element={<PageNotFound />} />
              </Routes>
            </Suspense>
          </main>
          <Footer />
          {/* {!isAuthPage && <Footer />} */}
        </div>
      )}
    </>
  );
};
