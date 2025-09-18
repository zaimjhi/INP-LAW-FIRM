import { useState } from "react";
import { Button, Menu, MenuItem } from "@mui/material";
import { Link } from "react-router-dom";
import "./FrameImage.css";

const FrameImage = () => {
  const [chngLengBtnAnchorEl, setChngLengBtnAnchorEl] = useState(null);
  const chngLengBtnOpen = Boolean(chngLengBtnAnchorEl);
  const handleChngLengBtnClick = (event) => {
    setChngLengBtnAnchorEl(event.currentTarget);
  };
  const handleChngLengBtnClose = () => {
    setChngLengBtnAnchorEl(null);
  };
  return (
    <section className="frame-image">
      <div className="advocate-card">
        <header className="navbar5">
          <img
            className="navbar-item"
            loading="eager"
            alt=""
            src="/group-30@2x.png"
          />
          <nav className="text-block1">
            <div className="texthover6">
              <Link className="frame-set" to="/kabout-page">
                About
              </Link>
            </div>
            <div className="texthover7">
              <Link className="texthover8" to="/kclients-page">
                Clients
              </Link>
            </div>
            <div className="texthover9">
              <Link className="texthover10" to="/kblogs-page">
                Blogs
              </Link>
            </div>
          </nav>
          <div className="chng-leng-btn1">
            <Button
              sx={{ width: 141 }}
              id="button-Languange"
              aria-controls="menu-Languange"
              aria-haspopup="true"
              aria-expanded={chngLengBtnOpen ? "true" : undefined}
              onClick={handleChngLengBtnClick}
              color="primary"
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
        <div className="footer-section">
          <img className="bankruptcy-icon" alt="" src="/bankruptcy@2x.png" />
          <div className="contact-details">
            <div className="shape-containers">
              <img
                className="body-btn-icon"
                loading="eager"
                alt=""
                src="/20240203-090900-1@2x.png"
              />
              <h1 className="experienced-lawyers-are">
                Experienced lawyers are ready to help
              </h1>
            </div>
            <div className="address-label">
              <div className="pexelsorashimazaki" />
              <div className="thorough-precise-smart1">
                Thorough, Precise, Smart: Delivering Quality, Timeliness and
                Efficiency in Legal Services
              </div>
            </div>
          </div>
          <div className="container-header">
            <div className="text-button5">
              <b className="h4-btn">Get in Touch</b>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FrameImage;
