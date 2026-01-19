import { useState } from "react";
import { Link } from "react-router-dom";
import NavMenu from "@/layout//HeaderContent/NavMenu";

import logo from "/assets/img/logo/logo.png";

import mainMenuData from "@/jsondata/menuItem.json";

interface SubmenuItem {
  name: string;
  to: string;
}
interface MenuItem {
  name: string;
  to?: string;
  submenu?: SubmenuItem[];
}

const mainMenu: MenuItem[] = mainMenuData;

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [offcanvasOpen, setOffcanvasOpen] = useState(false);
  const [activeMobileMenu, setActiveMobileMenu] = useState<number | null>(null);

  const toggleMobileMenu = (i: number) => {
    setActiveMobileMenu(activeMobileMenu === i ? null : i);
  };

  const closeAll = () => {
    setMobileOpen(false);
    setOffcanvasOpen(false);
  };

  return (
    <>
      <div
        className={`overlay ${mobileOpen || offcanvasOpen ? "active" : ""}`}
        onClick={closeAll}
      ></div>

      <div className="header-area">
        <div id="header-sticky">
          <div className="navigation">
            <div className="container">
              <div className="row align-items-center">
                <div className="col-xl-5 col-lg-4 col-6">
                  <div className="logo">
                    <Link to="/" className="logo">
                      <img src={logo} alt="logo" style={{ width: "200px", height: "auto" }} />
                    </Link>
                  </div>
                </div>

                <div className="col-xl-6 col-lg-7 d-none d-lg-block text-lg-end">
                  <div className="main-menu">
                    <NavMenu menu={mainMenu} />
                  </div>
                </div>

                <div className="col-xl-1 col-lg-1 d-none d-lg-inline-block">
                  <div className="header-right">
                    <div
                      className="menu-trigger"
                      onClick={() => setOffcanvasOpen(true)}
                    >
                      <span className="lines"></span>
                      <span className="lines"></span>
                      <span className="lines"></span>
                    </div>
                  </div>
                </div>

                <div className="mobile-nav-bar col-6 d-block d-lg-none">
                  <div className="mobile-nav-wrap">
                    <div id="hamburger" onClick={() => setMobileOpen(true)}>
                      <i className="las la-bars"></i>
                    </div>

                    <div className={`mobile-nav ${mobileOpen ? "show" : ""}`}>
                      <button className="close-nav" onClick={closeAll}>
                        <i className="las la-times-circle"></i>
                      </button>

                      <nav className="sidebar-nav">
                        <ul className="metismenu" id="mobile-menu">
                          {mainMenu.map((item, index) => (
                            <li key={index}>
                              {item.submenu ? (
                                <>
                                  <Link
                                    to={"#"}
                                    className="has-arrow"
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      toggleMobileMenu(index);
                                    }}
                                  >
                                    {item.name}
                                  </Link>

                                  <ul
                                    className={`sub-menu collapse ${
                                      activeMobileMenu === index ? " in" : ""
                                    }`}
                                    style={{
                                      display:
                                        activeMobileMenu === index
                                          ? "block"
                                          : "none",
                                    }}
                                  >
                                    {item.submenu.map((sub, i) => (
                                      <li key={i}>
                                        <Link to={sub.to} onClick={closeAll}>
                                          {sub.name}
                                        </Link>
                                      </li>
                                    ))}
                                  </ul>
                                </>
                              ) : (
                                <Link to={item.to || "#"} onClick={closeAll}>
                                  {item.name}
                                </Link>
                              )}
                            </li>
                          ))}
                        </ul>
                      </nav>

                      <div className="action-bar">
                        <Link to="mailto:edenetilahun@gmail.com">
                          <i className="las la-envelope"></i>edenetilahun@gmail.com
                        </Link>
                        <Link to="tel:+251948881">
                          <i className="las la-phone"></i>+251 948 8815
                        </Link>
                        <Link to="/contact" className="theme-btn">
                          Contact Us
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* RIGHT OFFCANVAS */}
      <div className={`extra-info ${offcanvasOpen ? "active" : ""}`}>
        <div className="close-icon menu-close">
          <button onClick={closeAll}>
            <i className="las la-times"></i>
          </button>
        </div>

        <div className="logo-side">
          <Link to="/" className="logo">
            <img src="/assets/img/logo/logo-white.png" alt="" style={{ width: "200px", height: "auto" }}/>
          </Link>
        </div>

        <div className="side-info">
          <div className="contact-list mb-40">
            <p>
              Welcome to EdenArch, architecture and interior
              design by Eden Eskinder.
            </p>
            <img src="/assets/img/offcanvas-img.jpg" alt="" />

            <div className="mt-30 mb-30">
              <Link to="/contact" className="white-btn">
                Get In Touch
              </Link>
            </div>
          </div>

          <div className="social-area-wrap">
            <Link to="#">
              <i className="lab la-facebook-f"></i>
            </Link>
            <Link to="#">
              <i className="lab la-instagram"></i>
            </Link>
            <Link to="#">
              <i className="lab la-linkedin-in"></i>
            </Link>
            <Link to="#">
              <i className="lab la-skype"></i>
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
