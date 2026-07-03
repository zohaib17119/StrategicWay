import Styles from "./styles.module.scss";
import { LuCalendarDays } from "react-icons/lu";
import { AiOutlineBell } from "react-icons/ai";
import RenderAvatar from "../common/RenderAvatar";
import { FiSearch } from "react-icons/fi";
import { memo, useEffect, useRef, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import Search from "../common/Search";
import { useNotification } from "src/hooks/useNotification";
import WorkspaceParticipants from "../WorkspaceParticipants";
import { TbGridDots } from "react-icons/tb";
import { BsQuestionCircle } from "react-icons/bs";
import { toggleSidebarClose, } from "src/store/apps/LayoutActions";
import { useDispatch } from "react-redux";
import { AppDispatch } from "src/store";
import { checkpermissionFunction } from "src/utils/checkpermissionFunction";
import { useAuth } from "src/hooks/useAuth";
import { domainConfig } from "src/hooks/useDomainConfig";
const MenuIcon = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/Icons/menu-icon.png"
const Logo = domainConfig.logos.auth

interface IHeader {
  onClick: any,
  moreTabClick?: any,
}
function Header({ onClick, moreTabClick }: IHeader) {
  const dispatch = useDispatch<AppDispatch>();
  const { permission, user } = useAuth();
  const { unreadCount } = useNotification()
  const navigate = useNavigate();
  const [searchClicked, setSearchClicked] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const searchRef = useRef<HTMLInputElement>(null);
  const searchResultsRef = useRef<HTMLDivElement>(null);

  const checkPermissionForRobiSupport = checkpermissionFunction(permission, "robiCustomerSupport", user?.role_code)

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
    <div className={Styles.HeaderMainWrapper}>
      <div className="d-flex align-items-center justify-content-between gap-4">
        <div className={Styles.SidebarButton} onClick={() => { dispatch(toggleSidebarClose()); }}>
          <img fetchPriority="high" decoding="async"src={MenuIcon} alt="Toggle_Icon" />
        </div>
        <div className={Styles.stretegicLogo}>
          <Link to={"/"}>
            <img fetchPriority="high" decoding="async"src={Logo} alt={`${domainConfig.brandName}_logo`} />
          </Link>
        </div>

      </div>
      <div className={Styles.RightSideHeaderWrapper}>
        <div >
          <WorkspaceParticipants />
        </div>
        <div>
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
            <div className={Styles.SearchIcon} onClick={() => setSearchClicked(!searchClicked)}>
              <FiSearch />
            </div>
          )}
        </div>
        <div className={Styles.CalendarIcon}>
          <Link to="/calendar" >
            <LuCalendarDays />
          </Link>
        </div>
        <div className={Styles.BellIcon}>
          <Link to="/notification" >
            <AiOutlineBell />
            {!unreadCount ? null :
              <div className={Styles.TotalMessageCount}>{unreadCount}</div>
            }
          </Link>
        </div>
        {checkPermissionForRobiSupport == "hide" ? null : (
          <div className={Styles.SupportIcon}>
            <Link to="/robi-support" >
              <BsQuestionCircle />
            </Link>
          </div>
        )}
        <div onClick={moreTabClick} className={Styles.MoreTabIcon}>
          <TbGridDots />
        </div>
        <div className={Styles.ProfileImage} onClick={onClick}>
          <RenderAvatar
            image={user?.profilePicUrl ?? ''}
            name={`${user?.firstName} ${user?.lastName}`}
            varaint="round"
            size="x-small-2"
            customClass="avatar-cover"
          />
        </div>
      </div>
    </div >
  );
}
export default memo(Header);