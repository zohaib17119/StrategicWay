import { memo, useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import Styles from "./styles.module.scss";
import "src/components/Widgets/PossessWidget/style.css";
import PossesCard from "src/components/common/PossesCard";
import { AppDispatch, RootState } from "src/store";
import { useDispatch, useSelector, shallowEqual } from "react-redux";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import { handleCultureStrategy } from "src/store/apps/categories";
import { useSearchParams } from "react-router-dom";
import { useAuth } from "src/hooks/useAuth";
import Heading from "src/components/common/Heading";
import { fingerprintPopulatedBcsAnswer, idsFromPopulatedBcsAnswer } from "src/utils/bcsAnswerArrayIds";

type PossessCardItem = {
  _id: string;
  title: string;
  image?: string;
  description?: string;
  permissionModifier?: string;
};

const SWIPER_BREAKPOINTS = {
  0: { slidesPerView: 1, spaceBetween: 10 },
  580: { slidesPerView: 1, spaceBetween: 10 },
  786: { slidesPerView: 2, spaceBetween: 10 },
  1000: { slidesPerView: 2, spaceBetween: 20 },
  1024: { slidesPerView: 1, spaceBetween: 20 },
  1300: { slidesPerView: 2, spaceBetween: 20 },
  1600: { slidesPerView: 3, spaceBetween: 10 },
  1800: { slidesPerView: 4, spaceBetween: 20 },
  2400: { slidesPerView: 6, spaceBetween: 20 },
};

function PossessWidgetBase(question: any) {
  const dispatch = useDispatch<AppDispatch>();
  const [searchParams] = useSearchParams();
  const facing = searchParams.get("facing") || "EMPLOYEE";
  /** null = pending rehydration from server; string = last dispatched signature (empty string is valid) */
  const prevSigRef = useRef<string | null>(null);
  const { permission } = useAuth();
  const possessCards = useSelector((s: RootState) => (s as any).global.posses_cards as PossessCardItem[] | undefined, shallowEqual);
  const { icon, title } = question?.subcategory || {};
  const questionText = question?.question || "";

  const rawAnswer = question?.answers?.answer;
  const serverFingerprint = useMemo(
    () => fingerprintPopulatedBcsAnswer(rawAnswer),
    [question?._id, rawAnswer]
  );
  const [selectedIds, setSelectedIds] = useState<Set<string>>(
    () => new Set(idsFromPopulatedBcsAnswer(question?.answers?.answer))
  );

  // RTK cache merge can omit `answer` for a frame — skip so fingerprint "" does not wipe selection.
  useLayoutEffect(() => {
    const raw = question?.answers?.answer;
    if (raw === undefined) return;

    const ids = idsFromPopulatedBcsAnswer(raw);
    prevSigRef.current = null;
    setSelectedIds(new Set(ids));
  }, [serverFingerprint]);

  const visibleCards = useMemo(() => {
    if (!possessCards) return [];
    return possessCards?.filter((c) => !c?.permissionModifier || permission[c?.permissionModifier]);
  }, [possessCards, permission]);

  const handleToggle = useCallback((id: string, checked: boolean) => {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (checked) next?.add(id);
      else next?.delete(id);
      return next;
    });
  }, []);

  useEffect(() => {
    const signature = Array.from(selectedIds)
      .sort((a, b) => (a > b ? 1 : -1))
      .join(",");
    if (prevSigRef.current !== null && signature === prevSigRef.current) return;
    prevSigRef.current = signature;

    dispatch(
      handleCultureStrategy({
        question: question?._id,
        answer: Array.from(selectedIds),
        facing,
        type: question?.type,
      })
    );
  }, [dispatch, selectedIds, question?._id, question?.type, facing]);

  return (
    <>
      <div className={Styles.PossessBoxMainWrapper}>
        <div className={Styles.PossessIcon}>
          <img fetchPriority="high" decoding="async"loading="lazy" src={icon} alt="logo" />
        </div>
        <div className={Styles.PossessBoxMain}>
          <div className={Styles.PossessHeadingMain}>
            <Heading label={title} color="dullBlack" />
          </div>
          {questionText ? (
            <div className={Styles.PossessBoxText}>
              <p>{questionText}</p>
            </div>
          ) : null}
        </div>
      </div>

      <div className={Styles.EmployeeAuditAnswerBoxMainWrapper}>
        {visibleCards?.length > 0 && (
          <Swiper
            modules={[Pagination, Navigation]}
            navigation
            spaceBetween={0}
            slidesPerView={"auto"}
            className="posses_card_swiper"
            breakpoints={SWIPER_BREAKPOINTS}
          >
            {visibleCards?.map((card) => {
              const isChecked = selectedIds.has(card?._id);
              const tooltipPosition = card?.title === "Brand Strategy" || card?.title === "Technology & Digital" ? "bottom" : "top";

              return (
                <SwiperSlide key={card?._id} style={{ padding: "0px 30px" }}>
                  <PossesCard
                    id={card?._id}
                    image={card?.image}
                    title={card?.title}
                    description={card?.description}
                    checked={isChecked}
                    position={tooltipPosition}
                    selectPossess={(_, id: string, nextChecked?: boolean) =>
                      handleToggle(id, Boolean(nextChecked ?? !isChecked))
                    }
                  />
                </SwiperSlide>
              );
            })}
          </Swiper>
        )}
      </div>
    </>
  );
}

export default memo(PossessWidgetBase);
