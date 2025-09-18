import { useMemo } from "react";
import "./RootFrame.css";

const RootFrame = ({
  blogs,
  blogs1,
  latesUpdateFromOurBoutiqu,
  blogsWidth,
  blogsFlexDirection,
  latesUpdateFromAlignSelf,
  propMarginTop,
  propWidth,
  propMarginLeft,
  propHeight,
  propLineHeight,
}) => {
  const frameDivStyle = useMemo(() => {
    return {
      width: blogsWidth,
      flexDirection: blogsFlexDirection,
    };
  }, [blogsWidth, blogsFlexDirection]);

  const blogsStyle = useMemo(() => {
    return {
      alignSelf: latesUpdateFromAlignSelf,
    };
  }, [latesUpdateFromAlignSelf]);

  const blogs1Style = useMemo(() => {
    return {
      marginTop: propMarginTop,
      width: propWidth,
      marginLeft: propMarginLeft,
    };
  }, [propMarginTop, propWidth, propMarginLeft]);

  const latesUpdateFromStyle = useMemo(() => {
    return {
      height: propHeight,
      lineHeight: propLineHeight,
    };
  }, [propHeight, propLineHeight]);

  return (
    <div className="root-frame">
      <div className="navbar10">
        <header className="frame-parent17">
          <img
            className="frame-child22"
            loading="eager"
            alt=""
            src="/group-302@2x.png"
          />
          <img className="icon52" alt="" src="/icon.svg" />
        </header>
      </div>
      <div className="frame-parent18">
        <div className="blogs-parent" style={frameDivStyle}>
          <h1 className="blogs2" style={blogsStyle}>
            {blogs}
          </h1>
          <div className="blogs3" style={blogs1Style}>
            {blogs1}
          </div>
        </div>
        <h1 className="lates-update-from1" style={latesUpdateFromStyle}>
          {latesUpdateFromOurBoutiqu}
        </h1>
      </div>
    </div>
  );
};

export default RootFrame;
