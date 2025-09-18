import { useMemo } from "react";
import "./Navbar.css";

const Navbar = ({
  frameNavbarFlex,
  frameNavbarAlignSelf,
  frameNavbarTop,
  frameNavbarPosition,
  textHoverMargin,
  textHoverMargin1,
  iconMargin,
  chngLengBtnHeight,
  chngLengBtnWidth,
  chngLengBtnPadding,
  eNGHeight,
  eNGWidth,
}) => {
  const navbarStyle = useMemo(() => {
    return {
      flex: frameNavbarFlex,
      alignSelf: frameNavbarAlignSelf,
      top: frameNavbarTop,
      position: frameNavbarPosition,
    };
  }, [
    frameNavbarFlex,
    frameNavbarAlignSelf,
    frameNavbarTop,
    frameNavbarPosition,
  ]);

  const pTJakartaStyle = useMemo(() => {
    return {
      margin: textHoverMargin,
    };
  }, [textHoverMargin]);

  const textHoverStyle = useMemo(() => {
    return {
      margin: textHoverMargin1,
    };
  }, [textHoverMargin1]);

  const textHover1Style = useMemo(() => {
    return {
      margin: iconMargin,
    };
  }, [iconMargin]);

  const chngLengBtnStyle = useMemo(() => {
    return {
      height: chngLengBtnHeight,
      width: chngLengBtnWidth,
      padding: chngLengBtnPadding,
    };
  }, [chngLengBtnHeight, chngLengBtnWidth, chngLengBtnPadding]);

  const eNGStyle = useMemo(() => {
    return {
      height: eNGHeight,
      width: eNGWidth,
    };
  }, [eNGHeight, eNGWidth]);

  return (
    <header className="navbar7" style={navbarStyle}>
      <img
        className="logo-1-icon1"
        loading="eager"
        alt=""
        src="/logo-1@2x.png"
      />
      <div className="text-hover">
        <div className="texthover16">
          <div className="p-t-jakarta" style={pTJakartaStyle}>
            About
          </div>
        </div>
        <div className="texthover17">
          <div className="texthover18" style={textHoverStyle}>
            Clients
          </div>
        </div>
        <div className="texthover19">
          <div className="texthover20" style={textHover1Style}>
            Blogs
          </div>
        </div>
      </div>
      <div className="chng-leng-btn3" style={chngLengBtnStyle}>
        <img className="icon29" alt="" src="/icon.svg" />
        <b className="eng1" style={eNGStyle}>
          ENG
        </b>
        <img className="icon30" alt="" src="/icon-1.svg" />
      </div>
    </header>
  );
};

export default Navbar;
