import { useState } from 'react'
import { IoIosArrowDown, IoIosArrowUp } from 'react-icons/io'
import Styles from './styles.module.scss'
import { ImSpinner8 } from 'react-icons/im';
const ExportBtn = () => {
     const [isOpen, setIsOpen] = useState(null);
      const handleMouseEnter = (dropdownId: any) => () => setIsOpen(dropdownId);
      const handleMouseLeave = () => setIsOpen(null);
    
  return (
    <>
      <div
          onMouseEnter={handleMouseEnter("exportbtn")}
          onMouseLeave={handleMouseLeave}
          className={Styles.DropdownMainWrapper}>
          <div className={Styles.DropdownMain}
          >
            <div className={Styles.DropdownName}>Export Report</div>
            <div className={Styles.DropdownIcon}>
              {isOpen === "exportbtn" ?
                <IoIosArrowUp />
                :
                <IoIosArrowDown />
              }
            </div>
          </div>
          {
            isOpen === "exportbtn" ?
              <div className={Styles.DropdownMenuMain}>
                <div className={Styles.DropdownMenuName} >
                  PDF
                  {/* {pdfDownloadLoading === true ? <span className={Styles.spinner}><ImSpinner8 className="f20 c-primary" /></span> : ""} */}
                </div>
                <div className={Styles.DropdownMenuName}>XLS</div>
              </div>
              : null
          }
        </div>
    </>
  )
}

export default ExportBtn
