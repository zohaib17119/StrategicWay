import React from 'react'
import { Col, Row } from 'react-bootstrap'
import Styles from './styles.module.scss'
import { useAuth } from 'src/hooks/useAuth'
import { Link } from 'react-router'
import Button from 'src/components/common/Button'
import { domainConfig } from 'src/hooks/useDomainConfig';
const img1 = 'https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/Icons/img1.png'
import bannerBg from '../../assets/bgBanne.png'

const UserLearningBanner = () => {
    const { ThemeSettings } = useAuth()
    return (
        <div className={Styles.LearningBannerMainWrapper}
            style={{ backgroundImage: `${ThemeSettings?.ai_detail?.name === "Booker" ? "linear-gradient(0deg, var(--secondary), var(--secondary))," : ""} url(${bannerBg})`, }}
        >
            <Row className="align-items-center">
                <Col lg={7}>
                    <div className={Styles.BannerMainHeading}>Take your {ThemeSettings?.ai_detail?.name === "Booker" ? "academics" : "career"} to the next level</div>
                    <div className={Styles.BannerLeft}>
                        <div className={Styles.BannerSubHeading}>{ThemeSettings?.ai_detail?.name === "Booker" ? "Booker will guide you through many courses. Improve and invest in yourself through learning." : `${domainConfig.brandName} will guide you through many courses. Improve and invest in yourself through learning.`} </div>
                        <div className={Styles.StartLearnigBtn}>
                            <Link to={"/learning-courses"}>
                                <Button learningButton label='Start Learning' />
                            </Link>
                        </div>
                    </div>
                </Col>
                <Col lg={5}>
                    <div className="position-relative">
                        <div className={`${Styles.BannerCategoryBoxLayer} `}>
                            <div className={`${Styles.BannerCategoryBox}`}>
                                <div className={Styles.BannerCategoryImageMain}>
                                    <img fetchPriority="high" decoding="async"loading="lazy" src={ThemeSettings?.ai_detail?.name === "Booker" ? ThemeSettings?.ai_detail?.course_placeholder : img1} alt="course" />
                                </div>
                                <div>
                                    <div className={Styles.BannerCategoryHeading}>{ThemeSettings?.ai_detail?.name === "Booker" ? "Foundations of Algebra:" : "Community Diversity"}</div>
                                    <div className={Styles.BannerCategorySubHeading}>{ThemeSettings?.ai_detail?.name === "Booker" ? "Equations and Inequalities" : "65 courses available"}</div>
                                </div>
                            </div>
                        </div>
                        <div className={`${Styles.BannerCategoryBoxLayer}`}>
                            <div className={`${Styles.BannerCategoryBox}`}>
                                <div className={Styles.BannerCategoryImageMain}>
                                    <img fetchPriority="high" decoding="async"loading="lazy" src={ThemeSettings?.ai_detail?.name === "Booker" ? ThemeSettings?.ai_detail?.course_placeholder : img1} alt="course" />
                                </div>
                                <div>
                                    <div className={Styles.BannerCategoryHeading}>{ThemeSettings?.ai_detail?.name === "Booker" ? "Foundations of Algebra:" : "Linear Equations"}</div>
                                    <div className={Styles.BannerCategorySubHeading}>{ThemeSettings?.ai_detail?.name === "Booker" ? "Equations and Inequalities" : "In this course, we learn to solve linear equations"}</div>
                                </div>
                            </div>
                        </div>
                        <div className={`${Styles.BannerCategoryBoxLayer} ${Styles.BannerCategoryBoxLayerCoverOut} `}>
                            <div className={`${Styles.BannerCategoryBox} `}>
                                <div className={Styles.BannerCategoryImageMain}>
                                    <img fetchPriority="high" decoding="async"loading="lazy" src={ThemeSettings?.ai_detail?.name === "Booker" ? ThemeSettings?.ai_detail?.course_placeholder : img1} alt="course" />
                                </div>
                                <div>
                                    <div className={Styles.BannerCategoryHeading}>{ThemeSettings?.ai_detail?.name === "Booker" ? "Foundations of Algebra:" : "Polynomials"}</div>
                                    <div className={Styles.BannerCategorySubHeading}>{ThemeSettings?.ai_detail?.name === "Booker" ? "Equations and Inequalities" : "In this course, we will learn about Polynomial Operations – Addition, subtraction, multiplication, division."}</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </Col>
            </Row>
        </div>
    )
}

export default UserLearningBanner