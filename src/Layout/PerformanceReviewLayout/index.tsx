import { Suspense, useEffect, useMemo, useState } from "react"
import { Outlet, useLocation, useNavigate, useParams } from "react-router-dom"
import InnerLoader from "src/components/InnerLoader";
import Styles from "./styles.module.scss"
import { Col, Row } from "react-bootstrap";
import Heading from "src/components/common/Heading";
import RenderAvatar from "src/components/common/RenderAvatar";
import Button from "src/components/common/Button";
import PerformanceReviewSidebar from "src/components/PerformanceReviewSidebar";
import { IoIosArrowDown, IoIosArrowUp } from "react-icons/io";
import ProfileServices from "src/Services/profile.service";
import Skeleton from "react-loading-skeleton";

const printItems = ['Print', 'Print Summary', 'Print Details', 'Print All'];
const exportItems = ['Export', 'Export as PDF', 'Export as Excel', 'Export as CSV'];

const PerformanceReviewLayout = () => {
    const location = useLocation()
    const navigate = useNavigate()
    const { id } = useParams()

    const [openDropdown, setOpenDropdown] = useState<string | null>(null);
    const [selectedPrint, setSelectedPrint] = useState(printItems[0]);
    const [selectedExport, setSelectedExport] = useState(exportItems[0]);

    const [profileUser, setProfileUser] = useState<any>(null);
    const [profileUserLoading, setProfileUserLoading] = useState(false);

    useEffect(() => {
        if (!id) {
            navigate(-1);
            return;
        }

        const loadUser = async () => {
            try {
                setProfileUserLoading(true);
                const res = await ProfileServices.get(id);
                setProfileUser(res?.data?.data || null);
            } catch (e) {
                setProfileUser(null);
            } finally {
                setProfileUserLoading(false);
            }
        };

        loadUser();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [id])

    const headerInfo = useMemo(() => {
        const first = profileUser?.firstName || '';
        const last = profileUser?.lastName || '';
        const name = `${first} ${last}`.trim() || 'User';
        const designation = profileUser?.position || profileUser?.jobTitle || '';

        const isSeeking = Boolean(profileUser?.mentorship?.isLookingForMentorship);
        const isOpen = Boolean(profileUser?.mentorship?.isOpenToMentorship);
        const mentorshipLine = isSeeking ? 'Seeking Mentor' : isOpen ? 'Open to Mentorship' : '';

        return {
            name,
            designation,
            mentorshipLine,
            avatarUrl: profileUser?.profilePicUrl,
        };
    }, [profileUser]);

    return (
        <div className={Styles.SettingLayoutMainWrapper}>
            <div className={`${Styles.SettingLayoutMain} ${Styles.settingMainContent}`}>
                <div className={Styles.SettingLayoutHeaderMain}>
                    <Row className="p-0 m-0">
                        <Col xs={12}>
                            <Heading label="Account" variant="heading1" customClasses="graphik-medium my-2" />
                        </Col>
                    </Row>
                    <Row className="align-items-center justify-content-between">
                        <Col md={3}>
                            <div className={Styles.ProfileInfoBoxMainWrapper}>
                                <div>
                                    {profileUserLoading ? (
                                        <Skeleton circle height={56} width={56} />
                                    ) : (
                                        <RenderAvatar
                                            image={headerInfo.avatarUrl}
                                            varaint="round"
                                            name={headerInfo.name}
                                            size="medium-2"
                                        />
                                    )}
                                </div>
                                <div>
                                    {profileUserLoading ? (
                                        <>
                                            <Skeleton height={16} width={140} style={{ marginBottom: 6 }} />
                                            <Skeleton height={12} width={120} style={{ marginBottom: 6 }} />
                                            <Skeleton height={12} width={110} />
                                        </>
                                    ) : (
                                        <>
                                            <div className={Styles.UserName}>{headerInfo.name}</div>
                                            <div className={Styles.UserDesignation}>{headerInfo.designation}</div>
                                            {headerInfo.mentorshipLine ? (
                                                <div className={Styles.UserDesignation2}>{headerInfo.mentorshipLine}</div>
                                            ) : null}
                                        </>
                                    )}
                                </div>
                            </div>
                        </Col>
                        <Col md={9}>
                            <div className={Styles.ActionButtonsMainWrapper}>
                                {profileUserLoading ? (
                                    <>
                                        <Skeleton height={36} width={180} style={{ borderRadius: 999 }} />
                                        <Skeleton height={36} width={190} style={{ borderRadius: 999 }} />
                                        <Skeleton height={36} width={90} style={{ borderRadius: 999 }} />
                                        <Skeleton height={36} width={90} style={{ borderRadius: 8 }} />
                                        <Skeleton height={36} width={90} style={{ borderRadius: 8 }} />
                                    </>
                                ) : (
                                    <>
                                        <Button
                                            label="Plan Performance Review"
                                            variant="filled"
                                            size="medium"
                                            color="yellowBtn"
                                            className="f16 graphik-medium"
                                            style={{color:"black"}}
                                            onClick={() => navigate(`/performance-review/plan/${id}`)}
                                        />
                                        {!location?.pathname?.includes("past-reviews") ?
                                            <Button
                                                label="Past Performance Reviews"
                                                variant="filled"
                                                color="secondary"
                                                size="medium"
                                                className="f16 graphik-medium"
                                                onClick={() => navigate(`/performance-review/past-reviews/${id}`)}
                                            />
                                            : null}
                                        <Button
                                            label="Share"
                                            variant="filled"
                                            size="medium"
                                            className="f16 graphik-medium"
                                        // onClick={() => navigate("/setting/direct-reports")}
                                        />
                                        {/* Print dropdown — exact pattern from AdminHome BadgesCards */}
                                        <div
                                            onMouseEnter={() => setOpenDropdown('print')}
                                            onMouseLeave={() => setOpenDropdown(null)}
                                            className={Styles.DropdownMainWrapper}
                                        >
                                            <div className={Styles.DropdownMain}>
                                                <div className={Styles.DropdownName}>{selectedPrint}</div>
                                                <div className={Styles.DropdownIcon}>
                                                    {openDropdown === 'print' ? <IoIosArrowUp /> : <IoIosArrowDown />}
                                                </div>
                                            </div>
                                            {openDropdown === 'print' && (
                                                <div className={Styles.DropdownMenuMain}>
                                                    {printItems.map((item) => (
                                                        <div
                                                            key={item}
                                                            className={Styles.DropdownMenuName}
                                                            onClick={() => { setSelectedPrint(item); setOpenDropdown(null); }}
                                                        >
                                                            {item}
                                                        </div>
                                                    ))}
                                                </div>
                                            )}
                                        </div>
                                        {/* Export dropdown — exact pattern from AdminHome BadgesCards */}
                                        <div
                                            onMouseEnter={() => setOpenDropdown('export')}
                                            onMouseLeave={() => setOpenDropdown(null)}
                                            className={Styles.DropdownMainWrapper}
                                        >
                                            <div className={Styles.DropdownMain}>
                                                <div className={Styles.DropdownName}>{selectedExport}</div>
                                                <div className={Styles.DropdownIcon}>
                                                    {openDropdown === 'export' ? <IoIosArrowUp /> : <IoIosArrowDown />}
                                                </div>
                                            </div>
                                            {openDropdown === 'export' && (
                                                <div className={Styles.DropdownMenuMain}>
                                                    {exportItems.map((item) => (
                                                        <div
                                                            key={item}
                                                            className={Styles.DropdownMenuName}
                                                            onClick={() => { setSelectedExport(item); setOpenDropdown(null); }}
                                                        >
                                                            {item}
                                                        </div>
                                                    ))}
                                                </div>
                                            )}
                                        </div>
                                    </>
                                )}
                            </div>
                        </Col>
                    </Row>
                    <div style={{ textAlign: "center" }} className="mb-1 mt-1">
                        <hr className="0" style={{ width: "100%", color: "var(--light-gray)", height: "2px" }} />
                    </div>
                </div>
                <Row className="p-0 m-0 mt-1">
                    <Col md={12} lg={3} xl={2}>
                        <PerformanceReviewSidebar user={profileUser} />
                    </Col>
                    <Col md={12} lg={9} xl={10}>
                        <Suspense fallback={<InnerLoader />}>
                            <Outlet></Outlet>
                        </Suspense>
                    </Col>
                </Row>

                {/* <div>
                </div> */}
            </div>
        </div>
    )
}

export default PerformanceReviewLayout