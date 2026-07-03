import React, { useState } from "react";
import FileViewer from "react-file-viewer";
import "./Resume.css";
import FilePreviewModal from "src/components/Modals/FilePreviewModal";
const pdf = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/Pdf/file.pdf";
import { MdOutlineFileDownload } from "react-icons/md";

const index = ({ candidateInfo }) => {
  const [numPages, setNumPages] = useState(null);
  const [pageNumber, setPageNumber] = useState(1);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedFile, setSelectedFile] = useState(null);

  const openFilePreview = (fileUrl) => {
    setSelectedFile(fileUrl);
    setIsModalOpen(true);
  };

  const closeFilePreview = () => {
    setIsModalOpen(false);
    setSelectedFile(null);
  };

  /*To Prevent right click on screen*/
  document.addEventListener("contextmenu", (event) => {
    event.preventDefault();
  });

  function changePage(offset) {
    setPageNumber((prevPageNumber) => prevPageNumber + offset);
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
              <div className="resume_main my-3 cursor-pointer" onClick={() => openFilePreview(info?.resume)}>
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
        <FilePreviewModal show={isModalOpen} onClose={closeFilePreview} fileUrl={selectedFile} />
    </>
  );
};

export default index;
