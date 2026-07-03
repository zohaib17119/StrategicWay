import React, { useState } from "react";
import FileViewer from "react-file-viewer";
import { MdOutlineFileDownload } from "react-icons/md";
import "./Resume.css";
const pdf = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/Pdf/file.pdf";

const index = ({ candidateInfo }) => {
  const [numPages, setNumPages] = useState(null);
  const [pageNumber, setPageNumber] = useState(1);

  /*To Prevent right click on screen*/
  document.addEventListener("contextmenu", (event) => {
    event.preventDefault();
  });

  /*When document gets loaded successfully*/
  function onDocumentLoadSuccess({ numPages }) {
    setNumPages(numPages);
    setPageNumber(1);
  }

  function changePage(offset) {
    setPageNumber((prevPageNumber) => prevPageNumber + offset);
  }

  function previousPage() {
    changePage(-1);
  }

  function nextPage() {
    changePage(1);
  }
  function get_url_extension(url) {
    return url.split(/[#?]/)[0].split(".").pop().trim();
  }
  const onButtonClick = () => {
    // using Java Script method to get PDF file
    fetch(pdf).then((response) => {
      response.blob().then((blob) => {
        const fileURL = window.URL.createObjectURL(blob);

        let alink = document.createElement("a");
        alink.href = fileURL;
        alink.download = "SamplePDF.pdf";
        alink.click();
      });
    });
  };

  return (
    <>
      {candidateInfo?.length > 0
        ? candidateInfo?.map((info, index) => {
          return (
            <React.Fragment key={index + 1}>
              <div className="resume_main my-3">
                <FileViewer
                  fileType={get_url_extension(info?.resume)}
                  filePath={info?.resume}
                  onError={(e) => { console.error(e, "file error") }}
                />
              </div>
              <div className="buttonc">
                <button className="download_resume" type="button">
                  <a href={info?.resume} download className="text-light">
                    <MdOutlineFileDownload />
                    Resume
                  </a>
                </button>
              </div>
            </React.Fragment>
          );
        })
        : null}
    </>
  );
};

export default index;
