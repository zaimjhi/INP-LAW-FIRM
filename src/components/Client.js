import { useMemo } from "react";
import "./Client.css";

const Client = ({
  clientFrame,
  pTJakartaPropertindoPerse,
  image36,
  propPadding,
  propMinWidth,
  propHeight,
}) => {
  const client1Style = useMemo(() => {
    return {
      padding: propPadding,
    };
  }, [propPadding]);

  const footerFrameStyle = useMemo(() => {
    return {
      minWidth: propMinWidth,
    };
  }, [propMinWidth]);

  const pTJakartaPropertindo1Style = useMemo(() => {
    return {
      height: propHeight,
    };
  }, [propHeight]);

  return (
    <div className="client1" style={client1Style}>
      <div className="footer-frame2" style={footerFrameStyle}>
        <div className="client-frame">{clientFrame}</div>
        <div
          className="pt-jakarta-propertindo1"
          style={pTJakartaPropertindo1Style}
        >
          {pTJakartaPropertindoPerse}
        </div>
      </div>
      <img className="image-36-icon2" alt="" src={image36} />
    </div>
  );
};

export default Client;
