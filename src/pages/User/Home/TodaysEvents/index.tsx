import React, { useEffect } from 'react'
import Styles from "./styles.module.scss"
import { HiDotsVertical } from 'react-icons/hi'
import { Swiper, SwiperSlide } from 'swiper/react';
import { TbMathGreater } from 'react-icons/tb'
import { useEvent } from 'src/hooks/form/useEvent';
import { getInitials } from 'src/utils/getInitials';
import moment from 'moment';
import { useNavigate } from 'react-router-dom';
const AvatarImage = ({ src, name }) => {
    const [isValid, setIsValid] = React.useState(true);

    useEffect(() => {
        if (src) {
            const img = new Image();
            img.src = src;
            img.onload = () => setIsValid(true);
            img.onerror = () => setIsValid(false);
        } else {
            setIsValid(false);
        }
    }, [src]);

    return isValid ? (
        <img fetchPriority="high" decoding="async"src={src} alt={name} className={Styles.avatarImg} />
    ) : (
        <p className={Styles.avatarStyling}>{getInitials(name)}</p>
    );
};

const TodayEvent = () => {
    const navigate = useNavigate()
    const { store: { todaysEvents, status }, getTodaysEvents } = useEvent(null)

    useEffect(() => {
        if (!todaysEvents?.length) getTodaysEvents()
    }, [])

    return (
        <div className={Styles.TodayEventMainWrapper}>
            <div className={Styles.TodayEventLeftMain}>
                <div className={Styles.TodayEventLeftHeading}>Todays Events</div>
                <div className={Styles.TodayEventLeftHeadingLine}>
                    <hr />
                </div>
            </div>
            <div className={Styles.TodayEventMiddleMain}>
                <div className="row  p-0 m-0">
                    {status === "pending" ? <div className={Styles.NotFound}>Loading...</div> : todaysEvents?.length ?
                        <Swiper
                            spaceBetween={0}
                            slidesPerView={"auto"}
                            breakpoints={{
                                0: {
                                    slidesPerView: 1,
                                },
                                390: {
                                    slidesPerView: 1,
                                },
                                768: {
                                    slidesPerView: 1,
                                },
                                1024: {
                                    slidesPerView: 2,
                                },
                                1280: {
                                    slidesPerView: 2,
                                },
                                1440: {
                                    slidesPerView: 3.2,
                                },
                            }}
                        >
                            {todaysEvents?.map((el) => {
                                const start = moment(el?.meta?.startDate);
                                const end = moment(el?.meta?.endDate);
                                const duration = moment.duration(end.diff(start));
                                const hours = Math.floor(duration.asHours());
                                const minutes = duration.minutes();
                                const totalHours = `${hours} hrs${minutes ? ` ${minutes} min` : ''}`;
                                return (
                                    <SwiperSlide>
                                        <div className={`row  p-0 m-0 ${Styles.EventMainWrapper}`} onClick={() => navigate(`/event-detail/${el?._id}`)}>
                                            <div className="col-2 p-0  m-0">
                                                <div className={Styles.ImageCardMain}>
                                                    {el?.users?.length ? el?.users?.slice(0, 3)?.map((user, index) => (
                                                        <div key={index} className={Styles[`ImageCard${index > 0 ? index + 1 : ''}`]}>
                                                            <AvatarImage src={user?.profilePicUrl} name={user?.firstName + " " + user?.lastName} />
                                                        </div>
                                                    )) : null}
                                                </div>
                                            </div>
                                            <div className="col-9 p-0  m-0">
                                                <div className={Styles.EventDetailMain}>
                                                    <div className={Styles.EventHeadingMainWrapper} >
                                                        <div className={Styles.EventHeading}>{el?.title}</div>
                                                        <div className={Styles.EventIcon}>
                                                            <HiDotsVertical />
                                                        </div>
                                                    </div>
                                                    <div className={Styles.EventTimeDuration}>({totalHours})</div>
                                                    <div className={Styles.EventTime}>{moment(el?.meta?.startDate).format("hh:mm a")} - {moment(el?.meta?.endDate).format("hh:mm a")}</div>
                                                </div>
                                            </div>
                                            <div className="col-1 p-0  m-0">
                                                <div className={Styles.DividerLine}>
                                                    <hr />
                                                </div>
                                            </div>
                                        </div>
                                    </SwiperSlide>
                                )
                            })}
                        </Swiper> : <div className={Styles.NotFound}>No Events Today...</div>}
                </div>
            </div>

            <div className={Styles.TodayEventRightMain}>
                <div onClick={() => navigate("/events")} className={Styles.TodayEventRightHeading}>View All <br /> <span>Events <TbMathGreater /></span></div>
            </div>
        </div>
    )
}

export default TodayEvent