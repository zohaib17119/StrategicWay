import { useEffect, useState } from 'react'
import Styles from "./styles.module.scss"
import { HiOutlineChevronLeft } from 'react-icons/hi'
import { useNavigate, useSearchParams } from 'react-router-dom'
import IdentifyCareerPathModal from 'src/components/Modals/IdentifyCareerPathModal'
import { useGoals } from 'src/hooks/form/useGoals'
import { useCareerPath } from 'src/hooks/form/useCareerPath'
import Loading from "src/components/Loading";
import Button from 'src/components/common/Button'
const SelectedBannerImage = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/Logo/CareerRecommendationSelectImage.png"
interface SelectedRecommendationProps {
  _id: string,
  name: string,
  description: string,
  skills: string[]
}
const CareerPath = () => {
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const id = params.get('id')

  const { getOneGoal, store: { goalWithTask, status: goalStatus } } = useGoals(null)
  const { getAllCareerPathLevels, store: { career, status } } = useCareerPath();
  const [CareerPathModal, setCareerPathModal] = useState(false)
  const [currentJobLevel, setCurrentJobLevel] = useState({ title: "", description: "" })
  const [CurrentCareer, setCurrentCareer] = useState({})
  const [selectedLevelIndex, setSelectedLevelIndex] = useState(0);

  const handleIdentifyCareerPathModalDisplay = () => {
    setCareerPathModal(true);
  }

  const handleButtonClick = (index:number) => {
    setSelectedLevelIndex(index);
    setCurrentJobLevel(career?.jobLevels[index]);
  };

  useEffect(() => {
    if (!id) return
    getAllCareerPathLevels();
    getOneGoal({ id: id, pagination: { page: 1, limit: 6 } });
  }, [id]);

  useEffect(() => {
    if (!career?.jobLevels?.length) return
    setCurrentCareer(career?.jobLevels)
    setCurrentJobLevel(career?.jobLevels[0] || { title: "", description: "" })
  }, [career?.jobLevels]);

  let goalPercentage = goalWithTask?.percentage || 0

  return (
    <>
      <Loading
        loaded={status && goalStatus !== "pending" ? true : false}
        loaderContainerClass="loaderContainerStyle"
        loaderWrapperClass=""
      >
        <div className={Styles.MainWrapper}>
          <div className={Styles.CareerRecommendationMainWrapper}>
            <div className='d-flex align-items-center'>
              <span className="f32 cursor-pointer d-flex align-items-center" onClick={() => navigate(-1)}>
                <HiOutlineChevronLeft />
              </span>
              <div className={Styles.MainHeading}>Career Path</div>
            </div>

            <div className={Styles.KeyContributorMain}>
              <div className={Styles.KeyContributionHeading}>{CurrentCareer[0]?.title || ""}</div>
              <div className={Styles.KeyContribution}>{CurrentCareer[3]?.title || ""}</div>
            </div>
            <div className={Styles.ProgressBar}>
              <div className={Styles.ProgressBarDone} style={
                Number(goalPercentage) <= 25 ? { backgroundColor: "#BF161F", width: `${Number(goalPercentage)}%` } :
                  Number(goalPercentage) <= 50 ? { backgroundColor: "#F5A41D", width: `${Number(goalPercentage)}%` } :
                    Number(goalPercentage) <= 75 ? { backgroundColor: "#1E70A0", width: `${Number(goalPercentage)}%` } :
                      Number(goalPercentage) <= 100 ? { backgroundColor: "#2394AE", width: `${Number(goalPercentage)}%` } :
                        { backgroundColor: "#DBDBDB", width: "0%" }
              }></div>
            </div>
            <div className={Styles.ProgressPercentage}>{goalPercentage.toFixed(2)}%<span>Complete</span></div>
          </div>

          <div className={Styles.ContentMainWrapper}>
            <div className={Styles.LeftSideMainWrapper}>
              <div className={Styles.KeyContributorMainHeading}>{currentJobLevel?.title || ""}</div>
              <div className={Styles.KeyContributorDescription}>
                {currentJobLevel?.description || ""}
              </div>
              <div className={Styles.CareerButton}>
                <Button
                  label='Change Career Path'
                  variant='filled'
                  color='primary'
                  onClick={() => handleIdentifyCareerPathModalDisplay()}
                />
              </div>
            </div>
            <div className={Styles.RightSideMainWrapper}>
            <>
              <div className={Styles.BannerImageMainWrapper}>
                <div className={Styles.TopButton1}>
                  <button
                    onClick={() => handleButtonClick(3)}
                    className={
                      selectedLevelIndex === 3 ? Styles.showBLue : Styles.showBlack
                    }
                  >
                    {CurrentCareer[3]?.title || ""}
                  </button>
                </div>
                <div className={Styles.TopButton2}>
                  <button
                    onClick={() => handleButtonClick(2)}
                    className={
                      selectedLevelIndex === 2 ? Styles.showBLue : Styles.showBlack
                    }
                  >
                    {CurrentCareer[2]?.title || ""}
                  </button>
                </div>
                <img fetchPriority="high" decoding="async"src={SelectedBannerImage} alt="" />
                <div className={Styles.BottomButton1}>
                  <button
                    onClick={() => handleButtonClick(1)}
                    className={
                      selectedLevelIndex === 1 ? Styles.showBLue : Styles.showBlack
                    }
                  >
                    {CurrentCareer[1]?.title || ""}
                  </button>
                </div>
                <div className={Styles.BottomButton2}>
                  <button
                    onClick={() => handleButtonClick(0)}
                    className={
                      selectedLevelIndex === 0 ? Styles.showBLue : Styles.showBlack
                    }
                  >
                    {CurrentCareer[0]?.title || ""}
                  </button>
                </div>
              </div>
            </>
          </div>
          </div>
        </div>
      </Loading>

      <IdentifyCareerPathModal show={CareerPathModal} onHide={() => setCareerPathModal(false)} />

      {/* <ConfirmCareerPathModal show={IdentifyCareerPathModal} onHide={() => setIdentifyCareerPathModal(false)} /> */}
    </>
  )
}

export default CareerPath