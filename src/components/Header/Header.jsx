import { useState } from "react"
import "./Header.css"

const Header = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [activeMenu, setActiveMenu] = useState("home")

  const handleMenuClick = (menu) => {
    setActiveMenu(menu)
    setIsOpen(prev => !prev)
  }

  return (
    <nav>
      <div className="menu">
        <i
          className={`menu-icon ${isOpen ? "ri-close-fill" : "ri-menu-line"}`}
          onClick={() => setIsOpen(prev => !prev)}
        ></i>
      </div>

      <div className={`nav-menu ${isOpen ? "nav-open" : ""}`}>
        <ul className="menu">
          <li
            className={activeMenu === "home" ? "active" : ""}
            onClick={() => handleMenuClick("home")}
          >
            home
          </li>
          <li
            className={activeMenu === "service" ? "active" : ""}
            onClick={() => handleMenuClick("service")}
          >
            service
          </li>
          <li
            className={activeMenu === "about" ? "active" : ""}
            onClick={() => handleMenuClick("about")}
          >
            about
          </li>
          <li
            className={activeMenu === "project" ? "active" : ""}
            onClick={() => handleMenuClick("project")}
          >
            project
          </li>
        </ul>

        <ul className="social">
          <li><i className="ri-mail-fill"></i></li>
          <li><i className="ri-behance-fill"></i></li>
          <li><i className="ri-linkedin-box-fill"></i></li>
        </ul>

        <h1 className="p-name">
          <i>portfolio</i>
        </h1>
      </div>

      <div className="nav-contact">
        <i className="ri-phone-fill phone"></i>
        <h5 className="contact-name">contact with me</h5>
      </div>
    </nav>
  )
}

export default Header
