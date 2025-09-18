import { useMemo } from "react";
import "./Client1.css";

const Client1 = ({
  showClient,
  showPartnersFrame,
  showPtJakartaFrame,
  showTextFrame,
  showPTJakartaPropertindo,
  showImage36Icon,
  showKonsultanHukumPerusahaanC,
  mewakiliMendampingiAlignSelf,
  mewakiliMendampingiWidth,
  propRowGap,
  propFlex,
  propHeight,
  propHeight1,
  propAlignSelf,
  propAlignSelf1,
  propWidth,
}) => {
  const clientStyle = useMemo(() => {
    return {
      alignSelf: mewakiliMendampingiAlignSelf,
      width: mewakiliMendampingiWidth,
    };
  }, [mewakiliMendampingiAlignSelf, mewakiliMendampingiWidth]);

  const partnersFrameStyle = useMemo(() => {
    return {
      rowGap: propRowGap,
    };
  }, [propRowGap]);

  const ptJakartaFrameStyle = useMemo(() => {
    return {
      flex: propFlex,
      height: propHeight,
    };
  }, [propFlex, propHeight]);

  const textFrameStyle = useMemo(() => {
    return {
      height: propHeight1,
      alignSelf: propAlignSelf,
    };
  }, [propHeight1, propAlignSelf]);

  const pTJakartaPropertindoStyle = useMemo(() => {
    return {
      alignSelf: propAlignSelf1,
      width: propWidth,
    };
  }, [propAlignSelf1, propWidth]);

  return (
    showClient && (
      <div className="client" style={clientStyle}>
        {showPartnersFrame && (
          <div className="partners-frame" style={partnersFrameStyle}>
            {showPtJakartaFrame && (
              <div className="pt-jakarta-frame" style={ptJakartaFrameStyle}>
                {showTextFrame && (
                  <div className="text-frame" style={textFrameStyle}>
                    01
                  </div>
                )}
                {showPTJakartaPropertindo && (
                  <div
                    className="pt-jakarta-propertindo"
                    style={pTJakartaPropertindoStyle}
                  >
                    PT Jakarta Propertindo (Perseroda)
                  </div>
                )}
              </div>
            )}
            {showImage36Icon && (
              <img
                className="image-36-icon1"
                loading="eager"
                alt=""
                src="/image-361@2x.png"
              />
            )}
          </div>
        )}
        {showKonsultanHukumPerusahaanC && (
          <div className="konsultan-hukum-perusahaan-container">
            <ul className="konsultan-hukum-perusahaan-re">
              <li className="konsultan-hukum-perusahaan">
                Konsultan Hukum Perusahaan (Retainer Client);
              </li>
              <li className="legal-drafting">{`Legal Drafting & Legal Review;
`}</li>
              <li className="memberikan-pendapat-hukum">
                Memberikan Pendapat Hukum (Legal Opini/Legal Memorandum);
              </li>
              <li className="negosiasi-dengan-mitra">
                Negosiasi dengan mitra klien;
              </li>
              <li>{`Mewakili & mendampingi sengketa di Pengadilan dan Badan Arbitrase Nasional Indonesia. `}</li>
            </ul>
          </div>
        )}
      </div>
    )
  );
};

export default Client1;
