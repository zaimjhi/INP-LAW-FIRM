import { useMemo } from "react";
import "./BlogCard2.css";

const BlogCard2 = ({ image25, propFlex, propAlignSelf }) => {
  const blogCard1Style = useMemo(() => {
    return {
      flex: propFlex,
      alignSelf: propAlignSelf,
    };
  }, [propFlex, propAlignSelf]);

  return (
    <div className="blog-card5" style={blogCard1Style}>
      <img className="image-25-icon8" loading="eager" alt="" src={image25} />
      <div className="frame-parent19">
        <div className="blog-title-goes-here-parent2">
          <b className="blog-title-goes7">Blog Title Goes Here</b>
          <div className="frame-wrapper5">
            <div className="icon-parent2">
              <img className="icon53" alt="" src="/icon-2.svg" />
              <div className="february-20245">12 February 2024</div>
            </div>
          </div>
        </div>
        <div className="lorem-ipsum-dolor12">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam
          aliquet, leo sit amet lacinia egestas, ex magna ...
        </div>
        <div className="text-button16">
          <div className="tiny-btn12">Read More</div>
        </div>
      </div>
    </div>
  );
};

export default BlogCard2;
