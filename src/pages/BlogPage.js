import FrameB from "../components/FrameB";
import FrameComponent11 from "../components/FrameComponent11";
import Footer1 from "../components/Footer1";
import "./BlogPage.css";

const BlogPage = () => {
  return (
    <div className="blog-page">
      <section className="blog-page-frame">
        <img className="seadsfasd-1-icon" alt="" src="/seadsfasd-1@2x.png" />
        <header className="navbar2">
          <div className="navbar-instance2">
            <img
              className="navbar-instance-child"
              loading="eager"
              alt=""
              src="/group-301@2x.png"
            />
            <img className="icon11" loading="eager" alt="" src="/icon1.svg" />
          </div>
        </header>
      </section>
      <FrameB />
      <section className="text-block">
        <div className="lorem-ipsum-dolor1">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Phasellus
          lectus tellus, malesuada pellentesque enim in, posuere pharetra
          lectus. Sed eleifend dictum ante, eget congue ligula tempor a. Duis
          tellus lacus, luctus sit amet tellus vel, aliquet pellentesque diam.
          Ut rutrum dolor ultricies tortor fermentum molestie. Praesent at
          semper ligula. Praesent eget pharetra orci, eu ornare neque. Mauris
          laoreet pretium nisl, non posuere massa luctus sit amet. Integer a
          tellus non neque aliquet maximus. Pellentesque mattis massa quis urna
          scelerisque, quis bibendum diam scelerisque. Praesent at sapien eget
          ipsum dignissim faucibus nec sit amet enim. Duis blandit auctor
          pharetra. Phasellus malesuada finibus odio, non aliquam nibh varius
          et. Pellentesque fermentum accumsan blandit. Fusce eu lacinia magna.
          Vivamus justo lacus, finibus non sapien ut, sollicitudin porta lorem.
          Cras feugiat rutrum neque eu sollicitudin.
        </div>
      </section>
      <section className="text-background">
        <h1 className="some-sub-title">Some sub title</h1>
        <div className="text-button-instance">
          <div className="fusce-sit-amet">
            Fusce sit amet tincidunt nulla. Maecenas et velit et nisi efficitur
            vulputate ac vel erat. Class aptent taciti sociosqu ad litora
            torquent per conubia nostra, per inceptos himenaeos. Praesent in sem
            tellus. Phasellus pulvinar est venenatis risus venenatis
            consectetur. Pellentesque justo justo, sollicitudin nec auctor at,
            rutrum nec orci. Vivamus aliquam elementum lectus ut sagittis.
            Aenean at semper dui, sit amet pharetra turpis. Duis euismod leo vel
            condimentum euismod. Etiam venenatis, purus consequat luctus
            ullamcorper, nunc diam fermentum massa, nec ultrices justo tellus
            quis tellus. Praesent ornare felis id nunc bibendum elementum. Etiam
            dui leo, volutpat vel ex vel, tempus facilisis orci. Cras maximus
            velit molestie neque tincidunt, a semper magna viverra. Nullam
            gravida tempus erat eu scelerisque. Quisque dapibus, augue at
            euismod elementum, risus erat laoreet nulla, quis facilisis eros dui
            sit amet velit.
          </div>
          <div className="fusce-sit-amet1">
            Fusce sit amet tincidunt nulla. Maecenas et velit et nisi efficitur
            vulputate ac vel erat. Class aptent taciti sociosqu ad litora
            torquent per conubia nostra, per inceptos himenaeos. Praesent in sem
            tellus. Phasellus pulvinar est venenatis risus venenatis
            consectetur. Pellentesque justo justo, sollicitudin nec auctor at,
            rutrum nec orci. Vivamus aliquam elementum lectus ut sagittis.
            Aenean at semper dui, sit amet pharetra turpis. Duis euismod leo vel
            condimentum euismod. Etiam venenatis, purus consequat luctus
            ullamcorper, nunc diam fermentum massa, nec ultrices justo tellus
            quis tellus. Praesent ornare felis id nunc bibendum elementum. Etiam
            dui leo, volutpat vel ex vel, tempus facilisis orci. Cras maximus
            velit molestie neque tincidunt, a semper magna viverra. Nullam
            gravida tempus erat eu scelerisque. Quisque dapibus, augue at
            euismod elementum, risus erat laoreet nulla, quis facilisis eros dui
            sit amet velit.
          </div>
          <img
            className="pexels-mikhail-nilov-8730998-1-icon"
            loading="eager"
            alt=""
            src="/pexelsmikhailnilov8730998-11@2x.png"
          />
        </div>
        <div className="in-hac-habitasse">
          In hac habitasse platea dictumst. Phasellus eu mauris quis velit
          convallis pulvinar. Sed gravida blandit imperdiet. Curabitur nulla
          ligula, auctor et nisi vel, varius blandit dolor. Pellentesque at
          lacus arcu. Sed ut lacus consectetur, iaculis nibh fringilla, suscipit
          metus. Nulla quis placerat tortor, eget luctus urna. Quisque at sapien
          orci. Donec varius massa sit amet pharetra faucibus. Nunc ultrices
          vulputate elit, at feugiat felis pharetra nec. Ut vehicula augue est,
          quis blandit tellus tempus et. Cras nec hendrerit sem.
        </div>
      </section>
      <section className="some-sub-title-parent">
        <h1 className="some-sub-title1">Some sub title</h1>
        <div className="donec-eget-elit">
          Donec eget elit justo. Vestibulum ante ipsum primis in faucibus orci
          luctus et ultrices posuere cubilia curae; Aliquam accumsan felis leo,
          non viverra urna placerat at. Duis pellentesque risus non euismod
          consequat. Cras luctus, dolor a convallis iaculis, quam sem ultrices
          mauris, sed sollicitudin massa nulla ac lectus. Nulla auctor, tellus
          vel venenatis porta, dolor nulla hendrerit nulla, non ultrices quam
          libero nec odio. Mauris tempus purus orci, mattis sagittis ligula
          cursus a. Nunc elit diam, pretium vel mauris ut, ullamcorper
          scelerisque quam. Donec ultricies ultrices lacus nec facilisis. Nam a
          tempor risus.
        </div>
      </section>
      <FrameComponent11 />
      <Footer1 propGap="unset" propGap1="unset" />
    </div>
  );
};

export default BlogPage;
