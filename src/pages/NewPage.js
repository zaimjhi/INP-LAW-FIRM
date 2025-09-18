import Client1 from "../components/Client1";
import PageFrame from "../components/PageFrame";
import TextEditor from "../components/TextEditor";
import "./NewPage.css";

const NewPage = () => {
  return (
    <div className="new-page">
      <Client1
        showClient={false}
        showPartnersFrame={false}
        showPtJakartaFrame={false}
        showTextFrame={false}
        showPTJakartaPropertindo={false}
        showImage36Icon={false}
        showKonsultanHukumPerusahaanC={false}
        mewakiliMendampingiAlignSelf="unset"
        mewakiliMendampingiWidth="964px"
        propRowGap="unset"
        propFlex="unset"
        propHeight="39px"
        propHeight1="unset"
        propAlignSelf="stretch"
        propAlignSelf1="stretch"
        propWidth="570px"
      />
      <PageFrame />
      <TextEditor />
    </div>
  );
};

export default NewPage;
