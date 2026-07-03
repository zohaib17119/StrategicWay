import { useEffect, useState } from 'react'
import Styles from "./styles.module.scss"
import CareerPathRecommendationCard from 'src/components/common/CareerPathRecommendationCard'
import ConfirmCareerPathModal from 'src/components/Modals/ConfirmCareerPathModal'
import { HiOutlineChevronLeft } from 'react-icons/hi'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { useCareerPath } from 'src/hooks/form/useCareerPath'
import SkeletonLoading from 'src/components/SkeletonLoading'
import CareerPathRecommendationSkeletonLoader from 'src/components/SkeltonLoaders/CareerPathRecommendation'
import { AppDispatch } from 'src/store'
import { useDispatch } from 'react-redux'
import { handleCareerPathModalToggle } from 'src/store/apps/categories'
import { useGetCategoriesQuery } from 'src/Services/RTK/CategoriesService'
import Button from 'src/components/common/Button'
const BannerImage = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/Logo/CareerRecommendationUnselectImage.png"
const SelectedBannerImage = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/Logo/CareerRecommendationSelectImage.png"

const CareerRecommendations = () => {
    const navigate = useNavigate()
    const dispatch = useDispatch<AppDispatch>()
    const [params] = useSearchParams();
    const searchCareerName = params.get("search");
    const { data: categories = [] } = useGetCategoriesQuery({ isAdmin: false, facing: "EMPLOYEE" },{ refetchOnMountOrArgChange: false });
    const { store: { aiRecommendCareerPath, status }, getAllCareerPathAiRecommendation, getAllChangeCareerPathAiRecommendation } = useCareerPath();
    const lifeExperiences = categories[0]?.subCategories[0]?.questions?.answers?.answer?.map((el) => el?.title) || []
    const workSkills = categories[1]?.subCategories[0]?.questions?.answers?.answer?.map((el) => el?.title) || []
    const [IdenitfyCareerPathModal, setIdenitfyCareerPathModal] = useState(false)
    const [selectedRecommendation, setSelectedRecommendation] = useState({
        _id: null,
        title: null,
        description: null,
        skills: [],
        level: [{ title: null }],
        name: null,
        index: null,
    })

    const handleIdentifyCareerPathModalDisplay = () => {
        dispatch(handleCareerPathModalToggle())
        setIdenitfyCareerPathModal(true);
    }

    useEffect(() => {
        if (aiRecommendCareerPath?.length) return
        if (searchCareerName?.length) {
            getAllChangeCareerPathAiRecommendation({ title: searchCareerName });
        } else if (lifeExperiences?.length && workSkills?.length) {
            getAllCareerPathAiRecommendation({
                lifeExperiences: lifeExperiences?.join(" "),
                workSkills: workSkills?.join(" "),
            });
        }
    }, [lifeExperiences?.length, workSkills?.length]);

    return (
        <>
            <div className={Styles.MainWrapper}>
                <div className={Styles.LeftSideMainWrapper}>
                    <div className={Styles.CareerRecommendationMainWrapper}>
                        <div className='d-flex align-items-center'>
                            <span className="f32 cursor-pointer d-flex align-items-center" onClick={() => navigate(-1)}>
                                <HiOutlineChevronLeft />
                            </span>
                            <div className={Styles.MainHeading}>Careers</div>
                        </div>
                        <div className={Styles.SubHeading}>Recommended for you</div>
                        <div className={Styles.CareerRecommendationMain}>
                            <SkeletonLoading
                                loaded={status !== "pending" ? true : false}
                                loader={<CareerPathRecommendationSkeletonLoader />}>
                                {aiRecommendCareerPath?.map((el: any, index: any) => {
                                    const uniqueId = `recommendation-${index}`;
                                    return (
                                        <>
                                            <CareerPathRecommendationCard
                                                Label={workSkills?.join(", ")?.toLowerCase()}
                                                CareerRecommendationHeading={el?.title}
                                                Description={el?.description}
                                                setSelectedRecommendation={setSelectedRecommendation}
                                                selectedRecommendation={selectedRecommendation}
                                                el={{ ...el, _id: uniqueId }}
                                                index={index}
                                            />
                                        </>
                                    )
                                })}
                            </SkeletonLoading>
                        </div>
                    </div>
                </div>
                <div className={Styles.RightSideMainWrapper}>
                    {selectedRecommendation?.title ?
                        <>
                            <div className={Styles.BannerImageMainWrapper}>
                                <div className={Styles.TopButton}>
                                    <button>{selectedRecommendation?.level[3]?.title}</button>
                                </div>

                                <div className={Styles.Bottom2}>
                                    <button>{selectedRecommendation?.level[2]?.title}</button>
                                </div>

                                <div className={Styles.Bottom1}>
                                    <button>{selectedRecommendation?.level[1]?.title}</button>
                                </div>

                                <img fetchPriority="high" decoding="async"src={SelectedBannerImage} alt="" />
                                <div className={Styles.RightButton}>
                                    <button>{selectedRecommendation?.level[0]?.title}</button>
                                </div>

                            </div>
                            <div className={Styles.SelectedRecommendHeading}>{selectedRecommendation?.title}</div>
                            <div className={Styles.SelectedRecommendDescription}>{selectedRecommendation?.description}</div>
                            <div className='d-flex justify-content-center w-75'>
                                <Button
                                    label='Select Career Path'
                                    variant='filled'
                                    color='secondary'
                                    onClick={() => handleIdentifyCareerPathModalDisplay()}
                                />
                            </div>
                        </>
                        :
                        <div className={Styles.BannerImageMainWrapper}>
                            <img fetchPriority="high" decoding="async"src={BannerImage} alt="" />
                        </div>}
                </div>

            </div>
            <ConfirmCareerPathModal show={IdenitfyCareerPathModal} onHide={() => setIdenitfyCareerPathModal(false)} selectedRecommendation={selectedRecommendation} />
        </>

    )
}

export default CareerRecommendations