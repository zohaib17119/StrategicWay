import { FiCalendar } from "react-icons/fi";
import Heading from "src/components/common/Heading";
import { dateFormatShort, getFirstDateOfCurrentMonth, getTodayDateForInput, } from "src/utils/date";
import { Navigation, Pagination, } from 'swiper/modules';
import { Swiper, SwiperSlide } from "swiper/react";
import Styles from "./styles.module.scss";
import { useState, useRef, useEffect } from "react";
import { useSalesStatistics } from "src/hooks/form/useSalesStatistics";
import StaticsCards from "./StaticsCards";
import { Calduration } from "src/utils/calculateCallDuration";
import ViewPageGraph from "../Graphs/ViewPageGraph";
import { useKpisGraphData } from "src/hooks/form/useKpisGraphData";
import { addMissingDays } from "src/utils/missingDataIncluded";
import { miliSecondToDateFormatUTC } from "src/utils/milisecondToDateFormat";
import { getDateRange } from "src/utils/fromDateToDateCal";
import moment from "moment";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import { useAuth } from "src/hooks/useAuth";


const websiteStatistics = () => {
  const { permission, user } = useAuth();
  const [dateFilter, setDateFilter] = useState({
    startDate: getFirstDateOfCurrentMonth(),
    endDate: getTodayDateForInput(),
  });
  const [activeSlideIndex, setActiveSlideIndex] = useState(0);
  const {
    salesStatistics,
    getCallSalesStatistics,
    getPageViews,
    getUniqueVisitorsContacts,
  } = useSalesStatistics();
  const swiperRef = useRef(null);
  const prevRef = useRef(null);
  const nextRef = useRef(null);
  const [conversationLogFilter, setConversationLogFilter] = useState('week')
  const { kpisGraphData, getKpisGraphData } = useKpisGraphData();
  const { hours, minutes, seconds } = Calduration(salesStatistics?.avgTalkTime);
  const [displayDate, setDisplayDate] = useState({ fromDate: 'select', toDate: 'select' })
  const formattedMinutes = minutes < 10 ? `0${minutes}` : minutes;
  const formattedSeconds = seconds < 10 ? `0${seconds}` : seconds;
  useEffect(() => {
    const fromDate = new Date(dateFilter.startDate).getTime();
    const toDate = ((new Date(dateFilter.endDate).getTime()) + 86399999);
    let dates = getDateRange(conversationLogFilter)
    setDisplayDate({ fromDate: miliSecondToDateFormatUTC(dates.fromDate), toDate: miliSecondToDateFormatUTC(dates.toDate) })
    getCallSalesStatistics({ fromDate: dates.fromDate, toDate: dates.toDate })
    getKpisGraphData(fromDate, toDate);
  }, [conversationLogFilter]);


  useEffect(() => {
    getUniqueVisitorsContacts()
    getPageViews()
  }, [])

  const handleCardClick = (index) => {
    setActiveSlideIndex(index);
    if (swiperRef.current) {
      swiperRef.current.swiper.slideTo(index);
    }
  };

  const transformData = (data) => {
    if (data.length) {
      let dates = getDateRange(conversationLogFilter)
      data = addMissingDays(data, dates.fromDate, dates.toDate)
    }
    return data.map((item, index) => ({
      name: ++index,
      date: `${item.day.split('-')[2]}`,
      count: item.count,
    }));
  };
  const transformDataIntoMinutes = (data) => {
    let dates = getDateRange(conversationLogFilter)
    if (data.length) {
      data = addMissingDays(data, dates.fromDate, dates.toDate)
    }
    return data.map((item, index) => {
      const { minutes } = Calduration(item.count);
      return {
        name: ++index,
        count: minutes,
        date: `${item.day.split('-')[2]}`,
      };
    });
  };
  const mygoals_data1 = transformData(kpisGraphData?.data?.totalCalls);
  const mygoals_data2 = transformData(kpisGraphData?.data?.uniqueVisitors);
  const mygoals_data3 = transformData(kpisGraphData?.data?.uniqueContacts);
  const mygoals_dataRobiCon = transformData(kpisGraphData?.data?.webBound);
  const mygoals_dataMeetingBooked = transformData(kpisGraphData?.data?.callActions);
  const mygoals_data4 = transformDataIntoMinutes(kpisGraphData?.data?.avgTalkTime);

  const WebStatistics1 = [
    { label: "Page Views", data: mygoals_data1 },
    { label: "Unique Visitors", data: mygoals_data2 },
    { label: "Robi Conversations", data: mygoals_dataRobiCon },
    { label: "Avg Conversation Time", data: mygoals_data4 },
    { label: "New Contacts", data: mygoals_data3 },
    { label: "Meetings Booked", data: mygoals_dataMeetingBooked },
  ];
  const swiperLabels = [
    'Page Views',
    "Unique Visitors",
    "Robi Conversations",
    "Avg Conversation Time",
    "New Contacts",
    "Meetings Booked",
  ]

  const colors = [
    "#bf161f",
    "#2394ae",
    "#000",
    "#000",
    "#f5a41d",
    "#bf161f",
  ];

  return (
    <>
      <div className="row p-0 m-0 mt-4">
        {permission['pageViews'] ?
          <div className="dflexCenter justify-content-center col-lg-12 col-xl-6">
            <div style={{ width: '100%' }}>
              <div className="dflexCenter justify-content-between mt-2">
                <Heading
                  label={swiperLabels[activeSlideIndex]}
                  customClasses="f24"
                  variant="heading4"
                />
                <div className={Styles.alignTheDateWidgetsIcon}>
                  <div className="dflexCenter justify-content-between">
                    <p className="f20 graphik-reg">From: </p>
                    <label
                      htmlFor="calender_date"
                      className={`calenderIconOnly_label_Admin_Dashboard ${Styles.marginBottomOfDateIcon}`}
                    >
                      <input
                        type="date"
                        name="calender_date"
                        id="calender_date"
                        value={dateFilter.startDate}
                        onChange={(e) =>
                          setDateFilter({
                            ...dateFilter,
                            startDate: e.target.value,
                          })
                        }
                      />
                      <span>
                        <FiCalendar style={{ cursor: "pointer" }} />
                      </span>
                    </label>
                  </div>
                  <div className="dflexCenter justify-content-between align-items-center px-4">
                    <p className="f20 graphik-reg">To: </p>
                    <label
                      htmlFor="calender_date"
                      className={`calenderIconOnly_label_Admin_Dashboard ${Styles.marginBottomOfDateIcon}`}
                    >
                      <input
                        type="date"
                        name="calender_date"
                        id="calender_date"
                        value={dateFilter.endDate}
                        onChange={(e) =>
                          setDateFilter({
                            ...dateFilter,
                            endDate: e.target.value,
                          })
                        }
                      />
                      <span>
                        <FiCalendar />
                      </span>
                    </label>
                  </div>
                </div>
              </div>
              <div className={`${Styles.alignTheDateWidgetsDate} mb-2`}>
                <div className={Styles.dateInpMain}>
                  <div className={Styles.dateFormateStart}>
                    {dateFormatShort(dateFilter.startDate)}
                  </div>
                  <div className={Styles.dateFormateEnd}>
                    {dateFormatShort(dateFilter.endDate)}
                  </div>
                </div>
              </div>
            </div>
            <span
              ref={prevRef}
              className="EssitySliderchangeColorOnDisabled c-gray f17 cursor-pointer"
            >
              <FaChevronLeft />
            </span>
            <Swiper
              spaceBetween={0}
              centeredSlides={true}
              autoplay={false}
              modules={[Pagination, Navigation]}
              slidesPerView={1}
              navigation={{
                prevEl: prevRef.current,
                nextEl: nextRef.current,
              }}
              className={`analytics-slider-qa ${Styles.MystatisticSlider}`}
              onSlideChange={(swiper) => {
                setActiveSlideIndex(swiper.activeIndex)
              }}
              initialSlide={activeSlideIndex}
              ref={swiperRef}

            >
              {WebStatistics1?.map((element, index) => (
                <SwiperSlide key={index}>
                  <div className={`${Styles.analyticsGraphMain} mt-4`}>
                    <ViewPageGraph
                      data={element.data}
                      customizedDots={false}
                      CustomizedDotColors={`${colors[index % colors.length]}`}
                      unit={`${element?.label === 'Average Conversation Time' ? 'min' : element?.label === 'New Contacts' ? '' : "k"}`}

                    />
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>

            <span
              ref={nextRef}
              className="EssitySliderchangeColorOnDisabled c-gray f17 cursor-pointer"
            >
              <FaChevronRight />
            </span>
          </div>
          : null}
        {permission['statistics'] ?
          <div className="col-lg-12 col-xl-6 p-0 m-0">
            <Heading
              label="Statistics"
              variant="heading3"
              className="mt-2 mb-3"
            />
            <div className="row p-0 m-0">
              <StaticsCards
                label={'Page Views'}
                value={salesStatistics.pageViews}
                index={0}
                handleCardClick={handleCardClick}
                colors={'#bf161f'}
              />
              <StaticsCards
                label={'Unique Visitors'}
                value={salesStatistics.uniqueVisitors}
                index={1}
                handleCardClick={handleCardClick}
                colors={'#2394ae'}
              />
              <StaticsCards
                label={'Robi Conversations'}
                value={salesStatistics?.webBound}
                index={2}
                handleCardClick={handleCardClick}
                colors={'#000'}
              />
              <StaticsCards
                label={'Avg Conversation Time'}
                value={salesStatistics?.webBound ? moment(salesStatistics?.webBound).format("h:mm") : "N/A"}
                index={3}
                handleCardClick={handleCardClick}
                colors={'#000'}
              />
              <StaticsCards
                label={'New Contacts'}
                value={salesStatistics.uniqueContacts}
                index={4}
                handleCardClick={handleCardClick}
                colors={'#f5a41d'}
              />
              <StaticsCards
                label={'Meetings Booked'}
                value={salesStatistics?.callActions}
                index={5}
                handleCardClick={handleCardClick}
                colors={'#bf161f'}
              />
            </div>
          </div> : null}

      </div >
    </>
  );
};

export default websiteStatistics;