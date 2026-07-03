import { useState, useEffect, useRef, Suspense } from "react";
import Styles from "./styles.module.scss";
import { Outlet, useLocation } from "react-router-dom";
import WorkspaceUsersVideoSlider from "src/components/WorkspaceUsersVideoSlider";
import { useSelector } from "react-redux";
import { toggleRightTabsVisibility, toggleRightTabsclose, toggleRightTabsopen, SidebarClose } from "src/store/apps/LayoutActions";
import { AppDispatch, RootState, useAppSelector } from "src/store";
import { useDispatch } from "react-redux";
import { use100Ms } from "src/hooks/use100Ms";
import RobiTextFieldPopup from "src/components/common/RobiTextFieldPopup";
import AppRightTabs from "../AppRightTab";
import Loader from "src/components/Loader";
import ManualCall from "src/components/ManualCall";
import SliderPopupComponent from "src/components/WorkspaceUsersVideoSlider/SliderPopupComponent";
import VendorHeader from "src/components/VendorHeader";
import VendorAppSidebar from "../VendorAppSidebar";
import { handleWorkSpaceConnected } from "src/store/apps/global";
import RightTabCollapseToggle from "src/components/RightTabCollapseToggle";

const VendorLayout = ({ showRightTab = false }) => {
  const ref = useRef(null);
  const location = useLocation();
  const dispatch = useDispatch<AppDispatch>();
  const [showDropDown, setShowDropDown] = useState(false);
  const [asideLeftHeight, setAsideLeftHeight] = useState(120);
  const [asideLeftRight, setAsideLeftRight] = useState(260);
  const [showMoreTab, setShowMoreTab] = useState(false);
  const showCall = useSelector((state: RootState) => state.call.showCall);
  const screenSharingRef = useAppSelector((state: RootState) => state.Workspace.screenSharingRef);
  const screenSharingUser = useAppSelector((state: RootState) => state.Workspace.screenSharingUser);
  const {  IsSidebarOpen, IsRightTabsVisible } = useSelector((state: any) => state.LayoutActions);
  const { LocalPeer } = use100Ms();
  const [show, setShow] = useState(false);
  const [progress, setProgress] = useState(100);
  const { peers } = use100Ms(LocalPeer)
  const [showSlider, setShowSlider] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  useEffect(() => {
    const handleResize = () => {

      if (window.innerWidth <= 1400) {
        dispatch(toggleRightTabsclose());
      }

      if (window.innerWidth > 1400) {
        dispatch(toggleRightTabsopen());
      }

      if (window.innerWidth <= 1400) {
        dispatch(SidebarClose());
      }



      if (window.innerWidth >= 1700) {
        setAsideLeftHeight(135);
        setAsideLeftRight(220)
      }

      else {
        setAsideLeftHeight(105);
        setAsideLeftRight(220);
      }

    };
    window.addEventListener('resize', handleResize);
    handleResize();
    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  const getClassName = () => {
    if (showRightTab == true) return `${Styles.layOutLeftSide}  `;
    return `${Styles.layoutWidth} ${Styles.outletRight}`;
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (ref.current && !ref.current.contains(event.target)) {
        setShowDropDown(false); setShowMoreTab(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const handleMoreTabClick = () => {
    setShowMoreTab(!showMoreTab);
    if (!showMoreTab) { setShowDropDown(false); }
  };

  const handleProfileBoxToggle = () => {
    setShowDropDown(!showDropDown);
    if (!showDropDown) { setShowMoreTab(false); }
  };

  useEffect(() => {
    if (!screenSharingRef && !screenSharingUser) {
      setShow(true)
      setShowSlider(true)
      setProgress(150);
    }
    else {
      setShow(false)

    }
  }, [screenSharingRef, screenSharingUser])

  useEffect(() => {
    if (showSlider) {
      const timer = setInterval(() => {
        setProgress((prevProgress) => {
          if (prevProgress <= 0) {
            clearInterval(timer);
            setShowSlider(false);
            return 0;
          }
          return prevProgress - 10;
        });
      }, 1000);

      return () => clearInterval(timer);
    }
  }, [showSlider]);
useEffect(()=>{
  if(location.pathname !== "/workspacesfile/webcams" && peers.length){
    dispatch(handleWorkSpaceConnected({isconnected : true}))
  }else{
    dispatch(handleWorkSpaceConnected({isconnected : false}))
  }
},[location.pathname,peers])
  return (
    <div>
      <div ref={ref}>
        <VendorHeader onClick={handleProfileBoxToggle} moreTabClick={handleMoreTabClick} />
      </div>
      <div className={Styles.AppLayoutMainWrapper}>
        <VendorAppSidebar />
        <div className={`${Styles.mainContent}`}
          style={{
            width: window.innerWidth <= 1024 ? 'calc(100% - 105px)'
              : IsSidebarOpen && !location.pathname?.includes('/setting') ? `calc(100% - ${asideLeftHeight + asideLeftRight}px)`
                : `calc(100% - ${asideLeftHeight}px)`,
          }}
         
        >
          <div className={Styles.pagesInnerContent} >
            <div className="d-flex justify-content-between">
              <div className={getClassName()}>
                <div className={showRightTab ? Styles.outletMain : Styles.outletRight}>
                  <Suspense fallback={<Loader customLoaderContainer="loaderContainerStyle" customLoaderWrapper="" />}>
                    <Outlet></Outlet>
                  </Suspense>
                </div>
              </div>
              {showRightTab ?
                <div className={`${IsRightTabsVisible ? Styles.show_asideRight : Styles.collapsed_asideRight} ${Styles.layOutRightSide}`}>
                  <RightTabCollapseToggle 
                    isCollapsed={!IsRightTabsVisible}
                    onToggle={() => dispatch(toggleRightTabsVisibility())}
                  />
                  <div className={Styles.rightTabContentVendor}>
                    {IsRightTabsVisible && (
                      <>
                        <p className={Styles.CrossIcon}>
                          <span onClick={() => { dispatch(toggleRightTabsVisibility()); }}> x </span>
                        </p>
                        <AppRightTabs />
                      </>
                    )}
                  </div>
                </div> : null}
            </div>
          </div>
        </div>
        {(location.pathname !== "/workspacesfile/webcams" && peers.length) ?
          <WorkspaceUsersVideoSlider
            peers={peers}
            style={IsSidebarOpen ? { width: `calc(100% - ${asideLeftHeight + asideLeftRight}px)`, } : { width: `calc(100% - ${asideLeftHeight}px)`, }}
          />
          : null}
        {location.pathname !== "/workspacesfile/webcams" && showSlider &&
          <SliderPopupComponent progressBar={progress} width='360px' height='200px' show={show} setShow={setShow} screenSharingUser={screenSharingUser} screenSharingRef={screenSharingRef} />
        }
        <RobiTextFieldPopup />
        {showCall && <ManualCall />}
      </div>
    </div >
  );
};

export default VendorLayout;