import { useMemo } from "react";
import "./FrameComponent10.css";

const FrameComponent10 = ({ image25, propPadding }) => {
  const frameDiv1Style = useMemo(() => {
    return {
      padding: propPadding,
    };
  }, [propPadding]);

  return (
    <div className="blog-card-wrapper2" style={frameDiv1Style}>
      <div className="blog-card6">
        <img className="image-25-icon9" loading="eager" alt="" src={image25} />
        <div className="frame-parent20">
          <div className="blog-title-goes-here-parent3">
            <b className="blog-title-goes8">Blog Title Goes Here</b>
            <div className="lorem-ipsum-dolor-wrapper">
              <div className="lorem-ipsum-dolor13">
                <img
                  className="icon54"
                  loading="eager"
                  alt=""
                  src="/icon-2.svg"
                />
                <div className="february-20246">12 February 2024</div>
              </div>
            </div>
          </div>
          <div className="lorem-ipsum-dolor14">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam
            aliquet, leo sit amet lacinia egestas, ex magna ...
          </div>
          <div className="text-button17">
            <div className="tiny-btn13">Read More</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FrameComponent10;
