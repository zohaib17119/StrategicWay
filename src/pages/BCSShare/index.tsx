import { useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import Styles from "./styles.module.scss";
import { fetchCategoriesByUserId, } from "src/store/apps/categories";
import { AppDispatch } from "src/store";
import { useSearchParams } from "react-router-dom";
import { Col, Row } from "react-bootstrap";
import { Document, Page, } from "react-pdf"
import { FaChevronLeft, FaChevronRight, FaSpinner } from 'react-icons/fa';
import PdfHtmlForPreview from "./BCSPdfs/PdfHtmlForPreview";
import html2pdf from "html2pdf.js";

const BCSShare = () => {
  const dispatch = useDispatch<AppDispatch>();
  const refForConvertAndDownload = useRef<HTMLDivElement | null>(null);
  const [param] = useSearchParams();
  let facing = param.get("facing") || "EMPLOYEE"

  const userId = param.get("user");
  const businessId = param.get("business");
  const { publicCategories } = useSelector((state: any) => state.category);

  const [Loading, setLoading] = useState(true);
  const [pdfUrl, setPdfUrl] = useState(null);
  const [numPages, setNumPages] = useState(null);
  const [pageNumber, setPageNumber] = useState(1);
  const [pdfInstance, setPdfInstance] = useState(null)

  const onDocumentLoadSuccess = ({ numPages }) => {
    setNumPages(numPages);
    setPageNumber(1);
  };

  const generatePdf = async () => {
    setLoading(true);
    try {
      const options = {
        margin: 10,
        padding: 20,
        filename: "BrandCultureStrategy.pdf",
        image: { type: "png", quality: 1 },
        html2canvas: {
          scale: 2,
          useCORS: true,
          backgroundColor: null,
        },
        jsPDF: {
          unit: "pt",
          format: "a4",
          orientation: "portrait",
        },
      };

      const worker = html2pdf()
        .from(refForConvertAndDownload.current)
        .set(options)
        .toPdf();

      worker.get("pdf").then((pdfObj) => {
        const pdfBlob = pdfObj.output("blob");
        const pdfBlobUrl = URL.createObjectURL(pdfBlob);
        setPdfUrl(pdfBlobUrl);
        setPdfInstance(pdfObj);
        setLoading(false);
      });
    } catch (err) {
      console.error("PDF Generation Error:", err);
      setLoading(false);
    }
  };

  useEffect(() => {
    dispatch(fetchCategoriesByUserId({ userId, businessId, facing }))
  }, [])

  useEffect(() => {
    generatePdf()
  }, [publicCategories])

  return (

    <Row>
      <Col md={5}>
        <div className={Styles.leftBoxesMain}>
          <div style={{ opacity: 0, height: 0, overflow: "hidden" }}>
            <PdfHtmlForPreview refForConvertAndDownload={refForConvertAndDownload} />
          </div>
          {Loading ? (
            <div className="text-center p-4 ">
              <FaSpinner size="2x" className="c-gray loader_spinner" />
              <p className="mt-2">Generating preview...</p>
            </div>
          ) : (
            <>
              <Document
                file={pdfUrl}
                onLoadSuccess={onDocumentLoadSuccess}
              >
                <Page pageNumber={pageNumber} />
              </Document>
              <p className={`${Styles.slidesCount} f12 c-gray mt-3`}>
                <FaChevronLeft
                  onClick={() => setPageNumber((prev) => Math.max(prev - 1, 1))}
                />
                <span style={{ margin: "0 10px" }}>Page {pageNumber} of {numPages || "--"}</span>
                <FaChevronRight
                  onClick={() => setPageNumber((prev) => Math.min(prev + 1, numPages))}
                />
              </p>
            </>
          )}
        </div>
      </Col>
    </Row >

  );
};

export default BCSShare;
