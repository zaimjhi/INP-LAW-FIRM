import { useState } from "react";
import { Button, Menu, MenuItem } from "@mui/material";
import { Link } from "react-router-dom";
import "./NavbarLogoFrame.css";

const NavbarLogoFrame = () => {
  const [chngLengBtnAnchorEl, setChngLengBtnAnchorEl] = useState(null);
  const chngLengBtnOpen = Boolean(chngLengBtnAnchorEl);
  const handleChngLengBtnClick = (event) => {
    setChngLengBtnAnchorEl(event.currentTarget);
  };
  const handleChngLengBtnClose = () => {
    setChngLengBtnAnchorEl(null);
  };
  return (
    <section className="navbar-logo-frame">
      <header className="navbar6">
        <img
          className="logo-1-icon"
          loading="eager"
          alt=""
          src="/logo-1@2x.png"
        />
        <div className="frame-navbar">
          <div className="texthover11">
            <Link className="frame-content" to="/kabout-page">
              About
            </Link>
          </div>
          <div className="texthover12">
            <Link className="texthover13" to="/kclients-page">
              Clients
            </Link>
          </div>
          <div className="texthover14">
            <Link className="texthover15" to="/kblogs-page">
              Blogs
            </Link>
          </div>
        </div>
        <div className="chng-leng-btn2">
          <Button
            sx={{ width: 141 }}
            id="button-Languange"
            aria-controls="menu-Languange"
            aria-haspopup="true"
            aria-expanded={chngLengBtnOpen ? "true" : undefined}
            onClick={handleChngLengBtnClick}
            color="info"
          >
            Languange
          </Button>
          <Menu
            anchorEl={chngLengBtnAnchorEl}
            open={chngLengBtnOpen}
            onClose={handleChngLengBtnClose}
          >
            <MenuItem onClick={handleChngLengBtnClose}>Indonesia</MenuItem>
            <MenuItem onClick={handleChngLengBtnClose}>English</MenuItem>
          </Menu>
        </div>
      </header>
    </section>
  );
};

export default NavbarLogoFrame;
