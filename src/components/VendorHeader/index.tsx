/* eslint-disable @typescript-eslint/no-explicit-any */
import Styles from "./styles.module.scss";
import { useEffect, useRef, useState } from "react";
const Logo = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/Logo/stretegic-logo.png"

interface IHeader {
  onClick: any,
  moreTabClick?: any,
}
function VendorHeader({ onClick, moreTabClick }: IHeader) {
  const [searchClicked, setSearchClicked] = useState(false);
  const searchRef = useRef<HTMLInputElement>(null);
  const searchResultsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(event.target as Node) &&
        searchResultsRef.current && !searchResultsRef.current.contains(event.target as Node)) {
        setSearchClicked(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [searchRef, searchResultsRef]);
  return (
    <div className={Styles.headerMain}>
      <div className="d-flex gap-lg-4 gap-md-3">
        {/* <div className={Styles.menuIcon}>
          <img fetchPriority="high" decoding="async"src={MenuIcon} alt="menu icon" onClick={() => {
            dispatch(toggleSidebarClose());
          }} />
        </div> */}
        <div className={Styles.stretegicLogo}>
        
            <img fetchPriority="high" decoding="async"src={Logo} alt="stretegic logo" />
      
        </div>
      </div>
      <div className="d-flex align-items-center">
        {/* <div className="me-4">
          <WorkspaceParticipants />
        </div> */}
        {/* <ul className="d-flex align-items-center justify-content-end">
          {searchClicked ? (
            <Search
              ref={searchRef}
              searchResultsRef={searchResultsRef}
              placeholder={"Search keyword..."}
              icon={true}
              customClasses="headersearch"
              variant="search1"
              onChange={(e) => {
                if (e.target.value.length > 0) {
                  setSearchQuery(e.target.value);
                }
              }}
              onKeyPress={(e) => {
                if (searchQuery.length > 0 && e.keyCode === 13) {
                  navigate("/search", {
                    state: { searchQuery: (e.target as HTMLInputElement).value },
                  });
                }
              }}
              buttonFunc={() => setSearchClicked(false)}
              value={searchQuery}
            />
          ) : (
            <li
              onClick={() => setSearchClicked(!searchClicked)}
            >
              <div className={Styles.search_icon}>
                <FiSearch />
              </div>
            </li>
          )}
          <li>
            <Link to="/calendar" className={Styles.iconHead}>
              <LuCalendarDays />
            </Link>
          </li>
          <li>
            <Link to="/notification" className={Styles.iconHead}>
              <AiOutlineBell />
              {!unreadCount ? null :
                <div className={Styles.TotalMessageCount}>{unreadCount}</div>
              }
            </Link>
          </li>
          {checkPermissionForRobiSupport == "hide" ? null : (
            <li>
              <Link to="/robi-support" className={Styles.iconHead}>
                <BsQuestionCircle />
              </Link>
            </li>
          )}
          <li onClick={moreTabClick}>
            <span className={Styles.iconHead}>
              <TbGridDots />
            </span>
          </li>
          <li className={Styles.profileImg} onClick={onClick}>
            <RenderAvatar
              image={user?.profilePicUrl ?? ''}
              name={`${user?.firstName} ${user?.lastName}`}
              varaint="round"
              size="x-small-2"
              customClass="avatar-cover"
              key={Math.random()}
            />
          </li>
        </ul> */}
      </div>
    </div>
  );
}
export default VendorHeader;