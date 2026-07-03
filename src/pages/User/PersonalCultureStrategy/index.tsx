import { useEffect, useRef, useState } from "react";
import { uniqBy } from "lodash";
import { RiShareForwardLine } from "react-icons/ri";
import Styles from "./styles.module.scss";
import IconButton from "src/components/common/IconButton";
import { useDispatch } from "react-redux";
import { skillsFetchAction, getBusinessGoalsFetchAction, getUserBusinessGoalsFetchAction, } from "src/store/apps/global";
import { AppDispatch} from "src/store";
import UserBrandCategories from "src/components/UserBrandCategories";
import PersonalBrandCultureModal from "src/components/Modals/PersonalBrandCultureModal";
import { useBCS } from "src/hooks/form/useBCS";
import { useNavigate } from "react-router-dom";
import Loading from "src/components/Loading";
import IdentifyCareerPathModal from "src/components/Modals/IdentifyCareerPathModal";
import { HiOutlineChevronLeft } from "react-icons/hi";
import HandleWidget from "src/pages/Admin/BrandCultureStrategyAdmin/HandleWidgets";
import { modifyCategoriesDataForMap } from "src/business/BrandCulture";
import { handleCareerPathModalToggle, handleCustomGoalModalToggle, handleCategories } from "src/store/apps/categories";
import { useGetCategoriesQuery } from "src/Services/RTK/CategoriesService";
import CreateNewGoalModal from "src/components/Modals/CreateNewGoalModal";
import { useAuth } from "src/hooks/useAuth";
import Button from 'src/components/common/Button'
import Heading from 'src/components/common/Heading';

function PersonalCultureStrategy() {
  const navigate = useNavigate();
  const dispatch = useDispatch<AppDispatch>();
  const { saveUserCultureStrategy, store: { categories, showIdenitfyCareerPathModal, showCustomGoalModal, cultureStrategy } } = useBCS();
  const { permission, } = useAuth();
  const legacyHydrateOnce = useRef(false);
  const { data: userCategoriesRtk, isLoading: userCategoriesLoading, refetch: refetchUserCategories } = useGetCategoriesQuery(
    { isAdmin: false },
    { refetchOnMountOrArgChange: false }
  );
  const [PageLoading, setLoading] = useState(true)
  const [pdfLoading, setpdfLoading] = useState(false)
  const [modalShow, setModalShow] = useState(false);
  const [submitLoading, setSubmitLoading] = useState(false)

  useEffect(() => {
    if (userCategoriesRtk === undefined) return;
    const rows = Array.isArray(userCategoriesRtk) ? userCategoriesRtk : [];
    const uniqueCategories = uniqBy([...rows], "_id");
    const data = uniqueCategories.map((item) => ({
      ...item,
      subCategories: uniqBy([...(item?.subCategories ?? [])], "_id"),
    }));
    const isFirstLegacyHydrate = !legacyHydrateOnce.current;
    legacyHydrateOnce.current = true;
    dispatch(
      handleCategories({
        data,
        isReset: isFirstLegacyHydrate ? { reset: true } : {},
      })
    );
  }, [dispatch, userCategoriesRtk]);

  const onSubmit = async () => {
    setSubmitLoading(true)
    await saveUserCultureStrategy({ cultureStrategy: cultureStrategy, facing: null })
    setSubmitLoading(false)
    if (!permission['BCSAdmin']) {
      await dispatch(getUserBusinessGoalsFetchAction(dispatch));
    } else {
      await dispatch(getBusinessGoalsFetchAction(dispatch));
    }
  }

  const fetchData = async () => {
    setLoading(true)
    await dispatch(skillsFetchAction({ page: 1, limit: 10 }));
    if (!permission['BCSAdmin']) {
      await dispatch(getUserBusinessGoalsFetchAction(dispatch));
    } else {
      await dispatch(getBusinessGoalsFetchAction(dispatch));
    }
    setLoading(false)
  }

  const HandleShowModal = async () => {
    setModalShow(true)
    setpdfLoading(true)
    await refetchUserCategories();

    if (!permission['BCSAdmin']) {
      dispatch(getUserBusinessGoalsFetchAction(dispatch));
    } else {
      dispatch(getBusinessGoalsFetchAction(dispatch));
    }
    setpdfLoading(false)

  }

  const updateGoalDropDownList = (success) => {
    if (success) {
      if (!permission['BCSAdmin']) {
        dispatch(getUserBusinessGoalsFetchAction(dispatch));
      } else {
        dispatch(getBusinessGoalsFetchAction(dispatch));
      }
    }
    dispatch(handleCustomGoalModalToggle())
  }

  useEffect(() => {
    fetchData()
  }, []);

  return (
    <Loading
      loaded={!PageLoading && !userCategoriesLoading}
      loaderContainerClass="loaderContainerStyle"
      loaderWrapperClass=""
    >
      <div>
        <div className="d-flex align-items-center">
          <span className="f32 cursor-pointer d-flex align-items-center" onClick={() => navigate(-1)}>
            <HiOutlineChevronLeft />
          </span>
          <div className={Styles.MainHeading}>Personal Brand Culture Strategy</div>
        </div>
        <div className={Styles.PersonalCultureHeader}>
          <UserBrandCategories />
          <div className='text-end m-0'>
            <IconButton
              icon={<RiShareForwardLine />}
              onClick={() => HandleShowModal()}
              content="Share"
              tooltipPlacement="auto"
            />
          </div>
        </div>
        <div className={Styles.MainWrapper} id="containerElement">
          <div className={Styles.RightLine}>
            {modifyCategoriesDataForMap(categories)?.map((category) => {
              return (
                <div key={category._id}>
                  <div className={Styles.PlanMainWrapper}>
                    <div className={Styles.IconWrapper}>
                      <img fetchPriority="high" decoding="async"src={category.icon} alt="headingImg" />
                    </div>
                    <Heading label={category.title} variant="heading2" />
                  </div>

                  {category.subCategories.map((subCategory) => {
                    const q = subCategory?.questions;
                    return (
                      <HandleWidget
                        key={q?._id ?? subCategory._id}
                        question={q}
                      />
                    );
                  })}
                </div>
              )
            })}
          </div>
        </div>
        <div className='d-flex justify-content-end'>
          <Button
            label="Save"
            variant="filled"
            color="primary"
            onClick={onSubmit}
            disable={submitLoading}
            isLoading={submitLoading}
          />
        </div>

      </div>
      <IdentifyCareerPathModal show={showIdenitfyCareerPathModal} onHide={() => dispatch(handleCareerPathModalToggle())} />
      <CreateNewGoalModal show={showCustomGoalModal} onHide={updateGoalDropDownList} />
      <PersonalBrandCultureModal pdfLoading={pdfLoading} show={modalShow} onHide={() => setModalShow(false)} />
    </Loading>
  );
}

export default PersonalCultureStrategy;