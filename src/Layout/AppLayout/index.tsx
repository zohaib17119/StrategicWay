import { useState, useEffect, useMemo } from 'react';
import Styles from './styles.module.scss';
import { Outlet, useMatches, useLocation, useNavigate } from 'react-router-dom';
import AppSidebarNavigation from 'src/components/AppSidebarNavigation';
import AppSidebar from '../AppSidebar';
import AppRightTabs from '../AppRightTab';
import { shallowEqual, useDispatch, useSelector } from 'react-redux';
import { AppDispatch, RootState } from 'src/store';
import { toggleRightTabsVisibility, toggleRightTabsclose, toggleRightTabsopen } from 'src/store/apps/LayoutActions';
import NewAppHeader from 'src/components/NewAppHeader';
import RightTabCollapseToggle from 'src/components/RightTabCollapseToggle';
import { use100Ms } from 'src/hooks/use100Ms';
import { handleWorkSpaceConnected } from 'src/store/apps/global';
import WorkspaceLayoutSlider from 'src/components/WorkspaceLayoutSlider';
import ManualCall from 'src/components/ManualCall';
import PerformanceReviewCompleteModal from 'src/pages/PerformanceReview/PerformanceReviewMeeting/PerformanceReviewCompleteModal';
import { cleanupRecaptchaBadge } from 'src/utils/recaptcha';
import RobiTaskStatusToast from 'src/components/RobiTaskStatusToast';

function useWindowWidth() {
  const [w, setW] = useState(() => (typeof window !== "undefined" ? window.innerWidth : 1920));
  useEffect(() => {
    let rAF = 0;
    const onResize = () => {
      cancelAnimationFrame(rAF);
      rAF = requestAnimationFrame(() => {
        // avoid setState if unchanged
        const next = window.innerWidth;
        setW((prev) => (prev === next ? prev : next));
      });
    };
    window.addEventListener("resize", onResize);
    return () => {
      cancelAnimationFrame(rAF);
      window.removeEventListener("resize", onResize);
    };
  }, []);
  return w;
}

function getWidthBucket(w: number) {
  if (w <= 1024) return "mobile";
  if (w <= 1024) return "narrow";
  return "wide";
}
export default function NewAppLayout() {
  const dispatch = useDispatch<AppDispatch>();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const matches = useMatches();
  const location = useLocation();
  const navigate = useNavigate();
  const { LocalPeer } = use100Ms();
  const { peers } = use100Ms(LocalPeer);
  // @ts-ignore
  const showRightTab = [...matches].reverse().find((m) => (m as any).handle && "showRightTab" in (m as any).handle)?.handle?.showRightTab ?? false;
  const { IsRightTabsVisible } = useSelector((state: RootState) => state.LayoutActions, shallowEqual);
  const showCall = useSelector((state: RootState) => state.call.showCall);

  const isWorkspaceWebcamsRoute = location.pathname === "/workspacesfile/webcams";
  const isPerformanceReviewMeetingRoute = location.pathname.startsWith("/performance-review-meeting/");
  const shouldHideWorkspaceCallSlider = isWorkspaceWebcamsRoute || isPerformanceReviewMeetingRoute;

  const prCompleteNotes = (location.state as any)?.prCompleteNotes as string | undefined;
  const showPrComplete = Boolean(prCompleteNotes && prCompleteNotes.trim());

  const toggleSidebar = () => setSidebarOpen(!sidebarOpen);

  const winWidth = useWindowWidth();
  const widthBucket = useMemo(() => getWidthBucket(winWidth), [winWidth]);
  // Workspace connection effect
  useEffect(() => {
    if (!shouldHideWorkspaceCallSlider && peers.length) {
      dispatch(handleWorkSpaceConnected({ isconnected: true }));
    } else {
      dispatch(handleWorkSpaceConnected({ isconnected: false }));
    }
  }, [shouldHideWorkspaceCallSlider, peers, dispatch]);

  useEffect(() => {
    if (widthBucket === "mobile" || widthBucket === "narrow") {
      dispatch(toggleRightTabsclose());
    } else {
      dispatch(toggleRightTabsopen());
    }
  }, [widthBucket, dispatch]);

  useEffect(() => {
    cleanupRecaptchaBadge();
  }, [location.pathname]);

  return (
    <div className={Styles.container}>
      <NewAppHeader toggleSidebar={toggleSidebar} />

      <div className={Styles.mainContent}>
        <AppSidebarNavigation />
        <AppSidebar sidebarOpen={sidebarOpen} />

        <div className={`${Styles.InnerPageContainer} ${location.pathname === '/robi-ai' ? Styles.noPadding : ''}`} onClick={() => {
          if (sidebarOpen) {
            setSidebarOpen(false);
          }
        }}>
          <main className={`${Styles.mainArea} ${location.pathname === '/robi-ai' ? Styles.noPadding : ''}`} >
            <Outlet />
          </main>
          {showRightTab ?
            <div className={`${Styles.rightTabContainer} ${!IsRightTabsVisible ? Styles.collapsed : ''}`}>
              <RightTabCollapseToggle 
                isCollapsed={!IsRightTabsVisible}
                onToggle={() => dispatch(toggleRightTabsVisibility())}
              />
              <div className={Styles.rightTabContent}>
                <div className={Styles.rightTabCloseButton}>
                  <span onClick={() => dispatch(toggleRightTabsVisibility())}>×</span>
                </div>
                <AppRightTabs />
              </div>
            </div>
            : null}
          {!shouldHideWorkspaceCallSlider && peers.length ?
            <WorkspaceLayoutSlider peers={peers} />
            : null}
          {showCall && <ManualCall />}
        </div>
      </div>

      <PerformanceReviewCompleteModal
        show={showPrComplete}
        notesText={prCompleteNotes || ""}
        onDone={() => {
          // Clear navigation state so the modal doesn't re-open.
          navigate(location.pathname, { replace: true, state: null });
        }}
      />

      <RobiTaskStatusToast />
    </div>
  );
}

