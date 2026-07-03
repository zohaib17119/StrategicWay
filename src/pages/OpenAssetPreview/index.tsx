import { useLocation } from "react-router-dom";
import FileViewer from "react-file-viewer";
import queryString from "query-string";
import Styles from "./styles.module.scss";

const OpenAssetPreview = () => {
  const location = useLocation();
  const { search } = location;
  let currentAsset = "";
  let currentAssetType = "";
  const queryParams = queryString.parse(search);
  if (
    typeof queryParams.asset === "string" &&
    typeof queryParams.assetType === "string"
  ) {
    currentAsset = queryParams.asset;
    currentAssetType = queryParams.assetType;
  } 
  const recognizeAssetAndDisplay = () => {
    const fileInfo = currentAsset?.split(/[#?]/)[0].split(".").pop().trim();
    if (currentAssetType == "image") {
      return (
        <img
          src={currentAsset}
          alt="chat image"
          className={Styles.imageStyling}
        />
      );
    } else if (currentAssetType == "video") {
      return (
        <video height="200px" controls>
          <source src={currentAsset} />
        </video>
      );
    } else if (currentAssetType == "audio") {
      return (
        <audio controls style={{ height: "100px" }}>
          <source src={currentAsset} type="audio/ogg" />
          Your browser does not support the audio element.
        </audio>
      );
    } else if (fileInfo == "pdf") {
      return (
        <div className={Styles.documentsStyling}>
          <a href={currentAsset} target="_blank">
            <FileViewer
              fileType={fileInfo}
              filePath={currentAsset}
              onError={(e) => {
                console.error(e, "file error");
              }}
            />
          </a>
        </div>
      );
    } else if (fileInfo == "doc" || fileInfo == "docx") {
      return (
        <div className={Styles.documentsStyling}>
          <a href={currentAsset} target="_blank">
            <FileViewer
              fileType={fileInfo}
              filePath={currentAsset}
              onError={(e) => {
                console.error(e, "file error");
              }}
            />
            {/* <img fetchPriority="high" decoding="async"loading="lazy" src={DOCX} alt="file" className={Styles.documentsStyling} /> */}
          </a>
        </div>
      );
    } else if (fileInfo == "ppt" || fileInfo == "pptx") {
      return (
        <div className={Styles.documentsStyling}>
          <a href={currentAsset} target="_blank">
            <FileViewer
              fileType={fileInfo}
              filePath={currentAsset}
              onError={(e) => {
                console.error(e, "file error");
              }}
            />
            {/* <img fetchPriority="high" decoding="async"loading="lazy" src={SHEET} alt="file" className={Styles.documentsStyling} /> */}
          </a>
        </div>
      );
    } else if (fileInfo == "xls" || fileInfo == "xlsx") {
      return (
        <div className={Styles.documentsStyling}>
          <a href={currentAsset} target="_blank">
            <FileViewer
              fileType={fileInfo}
              filePath={currentAsset}
              onError={(e) => {
                console.error(e, "file error");
              }}
            />
            {/* <img fetchPriority="high" decoding="async"loading="lazy" src={SHEET} alt="file" className={Styles.documentsStyling} /> */}
          </a>
        </div>
      );
    } else if (fileInfo == "txt") {
      return (
        <div className={Styles.documentsStyling}>
          <a href={currentAsset} target="_blank">
            <FileViewer
              fileType={fileInfo}
              filePath={currentAsset}
              onError={(e) => {
                console.error(e, "file error");
              }}
            />
            {/* <img fetchPriority="high" decoding="async"loading="lazy" src={SHEET} alt="file" className="native_file_uploader" /> */}
          </a>
        </div>
      );
    } else return null;
  };
  return (
    <div className={Styles.wrapper}>
      {currentAsset ? (
        <>{recognizeAssetAndDisplay()}</>
      ) : (
        <h1 style={{ color: "white" }}>404 Not Found</h1>
      )}
    </div>
  );
};

export default OpenAssetPreview;
