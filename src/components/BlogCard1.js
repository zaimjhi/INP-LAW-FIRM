import { useMemo } from "react";
import "./BlogCard1.css";

const BlogCard1 = ({
  image25,
  propTop,
  propLeft,
  propMargin,
  propPosition,
  propMargin1,
}) => {
  const blogCardStyle = useMemo(() => {
    return {
      top: propTop,
      left: propLeft,
      margin: propMargin,
      position: propPosition,
    };
  }, [propTop, propLeft, propMargin, propPosition]);

  const blogTitleGoes1Style = useMemo(() => {
    return {
      margin: propMargin1,
    };
  }, [propMargin1]);

  return (
    <div className="blog-card4" style={blogCardStyle}>
      <img className="image-25-icon5" loading="eager" alt="" src={image25} />
      <div className="frame-parent8">
        <div className="frame-wrapper4">
          <div className="blog-title-goes-here-parent1">
            <div className="blog-title-goes5" style={blogTitleGoes1Style}>
              Blog Title Goes Here
            </div>
            <div className="icon-container-wrapper">
              <div className="icon-container1">
                <img className="icon39" alt="" src="/icon-2.svg" />
                <div className="february-20243">12 February 2024</div>
              </div>
            </div>
          </div>
        </div>
        <div className="lorem-ipsum-dolor9">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam
          aliquet, leo sit amet lacinia egestas, ex magna finibus augue, et
          sodales ante ex ...
        </div>
        <div className="text-button8">
          <div className="tiny-btn5">Read More</div>
        </div>
      </div>
    </div>
  );
};

export default BlogCard1;
