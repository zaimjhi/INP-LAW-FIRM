import { useMemo } from "react";
import "./BlogCard.css";

const BlogCard = ({ image25, propMargin, propPadding }) => {
  const blogTitleGoesStyle = useMemo(() => {
    return {
      margin: propMargin,
    };
  }, [propMargin]);

  const textButtonStyle = useMemo(() => {
    return {
      padding: propPadding,
    };
  }, [propPadding]);

  return (
    <div className="blog-card1">
      <img className="image-25-icon2" loading="eager" alt="" src={image25} />
      <div className="blog-card-inner">
        <div className="frame-parent3">
          <div className="blog-title-goes-here-group">
            <h2 className="blog-title-goes2" style={blogTitleGoesStyle}>
              Blog Title Goes Here
            </h2>
            <div className="frame-wrapper2">
              <div className="icon-group">
                <img className="icon17" alt="" src="/icon-2.svg" />
                <div className="february-20241">12 February 2024</div>
              </div>
            </div>
          </div>
          <div className="lorem-ipsum-dolor4">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam
            aliquet, leo sit amet lacinia egestas, ex magna ...
          </div>
          <div className="text-button6" style={textButtonStyle}>
            <div className="tiny-btn3">Read More</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BlogCard;
