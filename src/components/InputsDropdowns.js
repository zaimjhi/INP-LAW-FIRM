import { useMemo } from "react";
import "./InputsDropdowns.css";

const InputsDropdowns = ({
  dropHereToFlex,
  dropHereToHeight,
  uploadWidth,
  uploadPaddingRight,
  maxSize5GBGap,
  propPadding,
}) => {
  const inputsDropdownsStyle = useMemo(() => {
    return {
      flex: dropHereToFlex,
      height: dropHereToHeight,
    };
  }, [dropHereToFlex, dropHereToHeight]);

  const attachmentStyle = useMemo(() => {
    return {
      width: uploadWidth,
      paddingRight: uploadPaddingRight,
    };
  }, [uploadWidth, uploadPaddingRight]);

  const attachment1Style = useMemo(() => {
    return {
      gap: maxSize5GBGap,
    };
  }, [maxSize5GBGap]);

  const messageStyle = useMemo(() => {
    return {
      padding: propPadding,
    };
  }, [propPadding]);

  return (
    <div className="inputs-dropdowns11" style={inputsDropdownsStyle}>
      <div className="attachment" style={attachmentStyle}>
        Sampul
      </div>
      <div className="attachment1" style={attachment1Style}>
        <div className="text18">
          <img className="system-icons" alt="" src="/system-icons.svg" />
          <div className="imageattachmentjpg">img10224.jpg</div>
        </div>
        <img className="system-icons1" alt="" src="/system-icons-1.svg" />
      </div>
      <div className="input-field10">
        <div className="message1" style={messageStyle}>
          <img
            className="system-icons2"
            loading="eager"
            alt=""
            src="/system-icons-2.svg"
          />
          <div className="drop-here-to-container">
            <span>{`Drop here to attach or `}</span>
            <span className="upload">upload</span>
          </div>
          <div className="max-size-5gb">Max size: 5GB</div>
        </div>
      </div>
    </div>
  );
};

export default InputsDropdowns;
