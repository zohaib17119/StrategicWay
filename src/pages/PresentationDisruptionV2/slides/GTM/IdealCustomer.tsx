import Styles from "./styles.module.scss"
import TooltipCustom from "src/components/common/TooltipCustom"
import { IoNewspaperOutline } from "react-icons/io5";
import { SlLike } from "react-icons/sl";
import { CiMicrophoneOn } from "react-icons/ci";
import { TfiEmail } from "react-icons/tfi";
import { PiPlayCircle } from "react-icons/pi";
import { BsCalendar4Event } from "react-icons/bs";
import { IoPeopleOutline } from "react-icons/io5";
import { MdOutlineVideoSettings } from "react-icons/md";
import { GiVideoConference } from "react-icons/gi";

const Profile = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/presentation/profile.png"

const CHALLENGE_COLORS = ["#2563EB", "#1D4ED8", "#1E3A8A", "#111827"];

function parseBullets(raw: string | undefined): string[] {
    if (!raw) return [];
    return raw
        .split('\n')
        .map((line) => line.replace(/^[-•*]\s*/, '').trim())
        .filter(Boolean);
}

const IdealCustomer = ({ Variables }) => {
    const goals       = parseBullets(Variables?.ICP_Goals);
    const motivations = parseBullets(Variables?.ICP_Motivations);
    const questions   = parseBullets(Variables?.ICP_Questions);

    const challenges = [
        { label: Variables?.ICP_Challenge_1_Label, value: parseInt(Variables?.ICP_Challenge_1_Value || '75', 10) },
        { label: Variables?.ICP_Challenge_2_Label, value: parseInt(Variables?.ICP_Challenge_2_Value || '60', 10) },
        { label: Variables?.ICP_Challenge_3_Label, value: parseInt(Variables?.ICP_Challenge_3_Value || '50', 10) },
        { label: Variables?.ICP_Challenge_4_Label, value: parseInt(Variables?.ICP_Challenge_4_Value || '40', 10) },
    ].filter((c) => c.label);

    return (
        <div className={Styles.slideMain}>
            <div className={Styles.TitleContainer}>
                <h2 className={Styles.Title}>{Variables?.Title}</h2>
            </div>
            <div className={`${Styles.BulletContainer} ${Styles.idealCustomer}`}>
                <div className={Styles.profile}>
                    <div>
                        <img fetchPriority="high" decoding="async" src={Profile} alt="Profile" />
                    </div>
                    <div className={Styles.ProfileContent}>
                        <h3>{Variables?.ICP_Company_Type || 'Corp, Inc.'}</h3>
                        <h4>{Variables?.ICP_Job_Titles || ''}</h4>
                        <p>{Variables?.ICP_Description || ''}</p>
                    </div>
                    <div className={Styles.ProfileContentList}>
                        <div className={Styles.ProfileListWrapfirst}>
                            <div>
                                <h4>Employees</h4>
                                <p>{Variables?.ICP_Employees || '—'}</p>
                            </div>
                            <div>
                                <h4>Job Seniority</h4>
                                <p>{Variables?.ICP_Job_Seniority || '—'}</p>
                            </div>
                            <div>
                                <h4>Revenue</h4>
                                <p>{Variables?.ICP_Revenue || '—'}</p>
                            </div>
                        </div>
                        <div className={Styles.ProfileListWrap}>
                            <div>
                                <h4>Job Function</h4>
                                <p>{Variables?.ICP_Job_Function || '—'}</p>
                            </div>
                            <div>
                                <h4>Industry</h4>
                                <p>{Variables?.ICP_Industry || '—'}</p>
                            </div>
                            <div>
                                <h4>Location</h4>
                                <p>{Variables?.ICP_Location || '—'}</p>
                            </div>
                        </div>
                    </div>
                </div>
                <hr />
                <div className={Styles.Goals}>
                    <div>
                        <div className={Styles.GoalsContent}>
                            <h3>Goals</h3>
                            <ul>
                                {goals.length > 0
                                    ? goals.map((g, i) => <li key={i}>{g}</li>)
                                    : <li>{Variables?.ICP_Goals || ''}</li>
                                }
                            </ul>
                        </div>
                        <div>
                            <h3>Motivations</h3>
                            <ul>
                                {motivations.length > 0
                                    ? motivations.map((m, i) => <li key={i}>{m}</li>)
                                    : <li>{Variables?.ICP_Motivations || ''}</li>
                                }
                            </ul>
                        </div>
                    </div>
                    <div>
                        <h3>Preferred Content</h3>
                        <div className={Styles.preferredContent}>
                            <div>
                                <div className={Styles.PreferIcon}>
                                    <span><IoNewspaperOutline /></span> <p>News Articles</p>
                                </div>
                                <div className={Styles.PreferIcon}>
                                    <span><PiPlayCircle /></span> <p>Videos</p>
                                </div>
                                <div className={Styles.PreferIcon}>
                                    <span><TfiEmail /></span> <p>Emails</p>
                                </div>
                            </div>
                            <div>
                                <div className={Styles.PreferIcon}>
                                    <span><GiVideoConference /></span> <p>Conferences</p>
                                </div>
                                <div className={Styles.PreferIcon}>
                                    <span><CiMicrophoneOn /></span> <p>Podcasts</p>
                                </div>
                                <div className={Styles.PreferIcon}>
                                    <span><MdOutlineVideoSettings /></span> <p>Webinars</p>
                                </div>
                            </div>
                            <div>
                                <div className={Styles.PreferIcon}>
                                    <span><SlLike /></span> <p>Social</p>
                                </div>
                                <div className={Styles.PreferIcon}>
                                    <span><BsCalendar4Event /></span> <p>Events</p>
                                </div>
                                <div className={Styles.PreferIcon}>
                                    <span><IoPeopleOutline /></span> <p>Community</p>
                                </div>
                            </div>
                        </div>
                        <div>
                            <h3>Questions</h3>
                            <ul>
                                {questions.length > 0
                                    ? questions.map((q, i) => <li key={i}>{q}</li>)
                                    : <li>{Variables?.ICP_Questions || ''}</li>
                                }
                            </ul>
                        </div>
                    </div>
                </div>
                <div className={Styles.challanges}>
                    <h3>Challenges</h3>
                    {challenges.length > 0 && (
                        <>
                            <div className={Styles.ChallengeLegend}>
                                {challenges.map((c, i) => (
                                    <div key={i} className={Styles.LegendItem}>
                                        <span
                                            className={Styles.LegendDot}
                                            style={{ backgroundColor: CHALLENGE_COLORS[i] }}
                                        />
                                        <p>{c.label}</p>
                                    </div>
                                ))}
                            </div>
                            <div className={Styles.ChallengeBars}>
                                {challenges.map((c, i) => (
                                    <div key={i} className={Styles.ChallengeBarRow}>
                                        <div
                                            className={Styles.ChallengeBar}
                                            style={{
                                                width: `${Math.min(Math.max(c.value, 5), 100)}%`,
                                                backgroundColor: CHALLENGE_COLORS[i],
                                            }}
                                        />
                                    </div>
                                ))}
                            </div>
                        </>
                    )}
                </div>
            </div>
            <div className={Styles.BottomContainer}>
                <h4>{Variables?.Client_Name}</h4>
            </div>
        </div>
    )
}

export default IdealCustomer;
