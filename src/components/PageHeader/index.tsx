/* eslint-disable @typescript-eslint/no-explicit-any */
import { useEffect, useState } from "react";
import Styles from "./styles.module.scss";
import Heading from "../../components/common/Heading";
import { useLocation } from "react-router-dom";
import { domainConfig } from "src/hooks/useDomainConfig";

function PageHeader({ headers, label, variant, createSurveyPage= false }: { headers: any, label?: string, variant?: "heading1" | "heading9", createSurveyPage? : boolean }) {
  const [page_heading, setPageHeading] = useState(createSurveyPage ? "Templates" : domainConfig.brandName);
  const location = useLocation();
  const page_header = headers.get(location.pathname);

  useEffect(() => {
    headers.has(location.pathname) ? setPageHeading(page_header) : null;
  }, [page_header]);

  return (
    <div className={Styles.pageHeader}>
      <div className={Styles.pageHeading}>
        <Heading label={label || page_heading} variant={variant || "heading1"} />
      </div>
    </div>
  );
}

export default PageHeader;
