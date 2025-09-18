import NavbarInstance from "../components/NavbarInstance";
import Footer1 from "../components/Footer1";
import "./GetToKnowPage1.css";

const GetToKnowPage1 = () => {
  return (
    <div className="get-to-know-page1">
      <NavbarInstance />
      <section className="background-rectangle1">
        <img
          className="image-70-icon"
          loading="eager"
          alt=""
          src="/image-704@2x.png"
        />
        <div className="lorem-ipsum-dolor-container">
          <p className="lorem-ipsum-dolor3">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Praesent in
            augue consequat lacus semper tincidunt ut eget mi. Morbi maximus
            nunc mi, eu bibendum erat consequat sit amet. Aenean et viverra
            felis, a sagittis augue. Nullam augue velit, tempus sed tortor et,
            tincidunt porta dolor. Ut fringilla ex lectus. Etiam gravida purus
            ac nibh imperdiet congue. In dapibus neque diam, non egestas mi
            ornare id. Aliquam imperdiet ex nibh, non sagittis justo efficitur
            at. Ut eu mauris ante. Cras eget finibus nibh. Vestibulum sagittis
            nibh in porta facilisis.
          </p>
          <p className="blank-line">&nbsp;</p>
          <p className="fusce-velit-urna">
            Fusce velit urna, tristique a ex eu, dignissim convallis mauris.
            Nulla laoreet sed ante at imperdiet. Orci varius natoque penatibus
            et magnis dis parturient montes, nascetur ridiculus mus. Nam eget
            interdum urna. Integer tristique at tellus non molestie. Phasellus
            facilisis euismod eros eget finibus. Curabitur elit sem, congue vel
            interdum id, fermentum ut ligula. Suspendisse nec neque magna.
            Suspendisse metus est, interdum vitae lacus at, bibendum mollis leo.
            Fusce enim lorem, ultrices eu ullamcorper nec, iaculis sed risus.
            Fusce faucibus tempor pretium. Cras fringilla eros mauris, id
            suscipit elit efficitur et. Aliquam est nisi, euismod eget arcu eu,
            molestie fermentum purus. Nulla hendrerit odio sed augue placerat,
            sit amet venenatis augue rhoncus. Maecenas sed efficitur nibh. Proin
            ut nisl tellus.
          </p>
          <p className="blank-line1">&nbsp;</p>
          <p className="nam-in-pharetra">
            Nam in pharetra velit, semper commodo elit. In efficitur lorem sit
            amet maximus ultrices. Aenean pretium sit amet mauris in tincidunt.
            Nulla vulputate tincidunt sollicitudin. Etiam mollis a massa eget
            consequat. Aliquam erat volutpat. Curabitur ac augue sed sapien
            mattis placerat. Suspendisse lacinia ultricies libero, eget egestas
            odio vulputate id. Nunc nec quam suscipit, tincidunt libero
            placerat, porttitor urna. Phasellus ultrices lorem sed maximus
            ultricies. Etiam metus quam, lobortis vitae molestie ac, pulvinar
            quis nibh.
          </p>
        </div>
      </section>
      <Footer1 propGap="20px" propGap1="20px" />
    </div>
  );
};

export default GetToKnowPage1;
