import { useCallback, useEffect, useRef, useState } from 'react'
import BrandCategories from 'src/components/BrandCategories'
import Styles from "./styles.module.scss"
import Heading from 'src/components/common/Heading';
import { useAuth } from 'src/hooks/useAuth';
import BrnadCultureModal from "src/components/Modals/BrandCultureModal";
import IconButton from 'src/components/common/IconButton';
import { RiShareForwardLine } from 'react-icons/ri';
import { useSelector } from 'react-redux';
import { AppDispatch, RootState, useAppSelector } from 'src/store';
import { handleCustomGoalModalToggle, selectCultureStrategyByFacing } from 'src/store/apps/categories';
import { getBusinessGoalsFetchAction, getUserBusinessGoalsFetchAction, possesCardsFetchAction } from 'src/store/apps/global';
import { useDispatch } from 'react-redux';
import { modifyCategoriesDataForMap, modifyRobiData, uploadBrandLogoIfBlob } from 'src/business/BrandCulture';
import HandleWidget from '../HandleWidgets';
import { useBCS } from 'src/hooks/form/useBCS';
import { useLocation, useNavigate } from 'react-router-dom';
import CreateNewGoalModal from 'src/components/Modals/CreateNewGoalModal';
import { useRobiAi } from 'src/hooks/useRobiAi';
import { useGetCategoriesQuery } from 'src/Services/RTK/CategoriesService';

import Button from 'src/components/common/Button'

const CustomerFacing = () => {
    const { data: categories = [], isLoading, refetch } = useGetCategoriesQuery({ isAdmin: true, facing: "CUSTOMER" }, { refetchOnMountOrArgChange: false, refetchOnReconnect: false, refetchOnFocus: false });
    const goalFetchTriggered = useRef(false);
    const dispatch = useDispatch<AppDispatch>();
    const navigate = useNavigate();
    const routerLocation = useLocation();
    const robiBcsData = routerLocation.state;
    const { vapi } = useRobiAi();
    const { permission } = useAuth()
    const { saveCultureStrategy, getAdminCategories } = useBCS()
    const cultureStrategy = useAppSelector((s) => selectCultureStrategyByFacing(s, 'CUSTOMER'));
    const showCustomGoalModal = useSelector((state: RootState) => state.category.showCustomGoalModal);
    const business_goals = useSelector((state: RootState) => state.global.business_goals);
    const posses_cards = useSelector((state: RootState) => state.global.posses_cards);
    const [modalShow, setModalShow] = useState(false);
    const [pdfLoading, setpdfLoading] = useState(false)
    const [submitLoading, setSubmitLoading] = useState(false)

    const onSubmit = useCallback(async () => {
        try {
            setSubmitLoading(true);
            const finalCultureStrategy = await uploadBrandLogoIfBlob(cultureStrategy);

            await saveCultureStrategy({ cultureStrategy: finalCultureStrategy, facing: "CUSTOMER" });
            if (!posses_cards?.length) {
                await dispatch(possesCardsFetchAction({ facing: "CUSTOMER" }));
            }
        } catch (error) {
            console.error("Submit error:", error);
        } finally {
            setSubmitLoading(false);
        }
    }, [cultureStrategy, dispatch, posses_cards?.length, saveCultureStrategy]);

    const handleShowModal = useCallback(async () => {
        try {
            setModalShow(true);
            setpdfLoading(true);

            refetch()
            if (!business_goals?.length) {
                await dispatch(getBusinessGoalsFetchAction({ facing: "CUSTOMER" }));
            }

            if (!posses_cards?.length) {
                await dispatch(possesCardsFetchAction({ facing: "CUSTOMER" }));
            }
        } catch (error) {
            console.error("Show modal error:", error);
        } finally {
            setpdfLoading(false);
        }
    }, [dispatch, business_goals?.length, posses_cards?.length]);

    const updateGoalDropDownList = useCallback((success: boolean) => {
        goalFetchTriggered.current = false;
        dispatch(handleCustomGoalModalToggle());
        
        if (success) {
            if (!permission['BCSAdmin']) {
                dispatch(getUserBusinessGoalsFetchAction(dispatch));
            } else {
                dispatch(getBusinessGoalsFetchAction({ facing: "CUSTOMER" }));
            }
        }
    }, [dispatch, permission]);

    // const handleRobiSaveAction = useCallback(async () => {
    //     const data = modifyRobiData(robiBcsData?.data);

    //     try {
    //         await saveCultureStrategy({ cultureStrategy: data, facing: "CUSTOMER" }, false);
    //         await getAdminCategories({ facing: "CUSTOMER" });

    //         navigate("/brand-culture-strategy?facing=CUSTOMER", { state: {} });

    //         if (vapi) {
    //             vapi.say(`
    //       Your Customer-Facing Brand Culture Strategy has been created.
    //       Would you like to create Business to Customer or Business to Business Persona?
    //     `);
    //         }
    //     } catch (error) {
    //         console.error("Robi Save Error:", error);
    //     }
    // }, [robiBcsData?.data, saveCultureStrategy, getAdminCategories, navigate, vapi]);

        const hasSpokenRef = useRef(false);

        const handleRobiSaveAction = useCallback(async () => {
        const data = modifyRobiData(robiBcsData?.data);

        // Optional safety: no data → no action
        if (!data) return;

        try {
            await saveCultureStrategy(
            { cultureStrategy: data, facing: "CUSTOMER" },
            false
            );

            await getAdminCategories({ facing: "CUSTOMER" });

            navigate("/brand-culture-strategy?facing=CUSTOMER", { state: {} });
            if (vapi && !hasSpokenRef.current) {
            hasSpokenRef.current = true;

            vapi.say(`
                Your Customer-Facing Brand Culture Strategy has been created.
                Would you like to create Business to Customer or Business to Business Persona?
            `);
            }
        } catch (error) {
            console.error("Robi Save Error:", error);
        }
        }, [
        robiBcsData?.data,
        saveCultureStrategy,
        getAdminCategories,
        navigate,
        vapi
        ]);

    useEffect(() => {
        if (robiBcsData?.data?.length) {
            handleRobiSaveAction();
        }
    }, [robiBcsData?.data, handleRobiSaveAction]);

    return (!isLoading &&
        <>
            <div className={Styles.BrandCultureHeader}>
                <BrandCategories category={categories} />
                <div className='text-end'>
                    <IconButton
                        icon={<RiShareForwardLine />}
                        onClick={() => handleShowModal()}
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
                                    <div className={Styles.CategoryIcon}>
                                        <img fetchPriority="high" decoding="async"src={category?.icon} alt="headingImg" />
                                    </div>
                                    <Heading label={category?.title} variant="heading2" />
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
            <div className='d-flex pt-2 justify-content-end '>
                <Button
                    label="Save"
                    variant="filled"
                    color="primary"
                    isLoading={submitLoading}
                    disable={submitLoading}
                    onClick={onSubmit}
                />
            </div>
            <BrnadCultureModal
                pdfLoading={pdfLoading}
                show={modalShow}
                onHide={() => setModalShow(false)}
                facing={"CUSTOMER"}
            />
            <CreateNewGoalModal
                facing={"CUSTOMER"}
                show={showCustomGoalModal}
                onHide={(success: boolean) => {
                    goalFetchTriggered.current = false; // reset cleanly
                    updateGoalDropDownList(success);
                }}
            />
        </>
    )
}

export default CustomerFacing; 