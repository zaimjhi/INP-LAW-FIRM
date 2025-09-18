import RootFrame from "./RootFrame";
import "./ContainerFrame.css";

const ContainerFrame = () => {
  return (
    <section className="container-frame">
      <RootFrame
        blogs="Blogs"
        blogs1="Blogs"
        latesUpdateFromOurBoutiqu="Lates update from our boutique law firm"
      />
      <div className="blog-slider1">
        <img
          className="blog-slider-item"
          loading="eager"
          alt=""
          src="/rectangle-481@2x.png"
        />
        <h1 className="blog-title-goes6">Blog Title Goes Here</h1>
        <div className="text-button15">
          <div className="tiny-btn11">Read More</div>
        </div>
      </div>
    </section>
  );
};

export default ContainerFrame;
