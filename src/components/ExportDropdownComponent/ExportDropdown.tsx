import React, { useState } from "react";
import { IoIosArrowUp, IoIosArrowDown } from "react-icons/io";
import { ImSpinner8 } from "react-icons/im";
import Styles from "./styles.module.scss";

interface ExportDropdownProps {
    generatePDF: () => void;
    generateXLS?: () => void;
    pdfDownloadLoading: boolean;
    xlsDownloadLoading?: boolean;
}

const ExportDropdown: React.FC<ExportDropdownProps> = ({
    generatePDF,
    generateXLS,
    pdfDownloadLoading,
    xlsDownloadLoading,
}) => {
    const [isOpen, setIsOpen] = useState(false);

    const handleMouseEnter = () => setIsOpen(true);
    const handleMouseLeave = () => setIsOpen(false);

    return (
        <div
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
            className={Styles.DropdownMainWrapper}
        >
            <div className={Styles.DropdownMain}>
                <div className={Styles.DropdownName}>Export Dashboard</div>
                <div className={Styles.DropdownIcon}>
                    {isOpen ? <IoIosArrowUp /> : <IoIosArrowDown />}
                </div>
            </div>
            {isOpen && (
                <div className={Styles.DropdownMenuMain}>
                    <div className={Styles.DropdownMenuName} onClick={generatePDF}>
                        PDF
                        {pdfDownloadLoading && (
                            <span className={Styles.spinner}>
                                <ImSpinner8 className="f20 c-primary" />
                            </span>
                        )}
                    </div>
                    {generateXLS && (
                        <div className={Styles.DropdownMenuName} onClick={generateXLS}>
                            XLS
                            {xlsDownloadLoading && (
                                <span className={Styles.spinner}>
                                    <ImSpinner8 className="f20 c-primary" />
                                </span>
                            )}
                        </div>
                    )}
                </div>
            )}
        </div>
    );
};

export default ExportDropdown;