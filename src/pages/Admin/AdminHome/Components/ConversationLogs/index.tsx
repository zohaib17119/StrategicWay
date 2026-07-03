
import { useEffect, useState } from "react";
import Heading from 'src/components/common/Heading';
import { IoIosArrowDown, IoIosArrowUp } from "react-icons/io";
import ConversationLogGraph from "./Components/ConversationLogGraph";
import CallAttributionSource from "./Components/CallAttributionSourcePieChart";
import CallsDetailsTable from "./Components/CallsDetailsTable";
import { useProductStatistics } from "src/hooks/form/useProductStatistics";
import { getDateRange } from "src/utils/fromDateToDateCal";
import { miliSecondToDateFormatUTC } from "src/utils/milisecondToDateFormat";
import { useSalesStatistics } from "src/hooks/form/useSalesStatistics";
import moment from "moment";

const ConversationLog = ({ global, Styles }) => {
    const { productStatistics, getProductStatistics } = useProductStatistics();
    const { productSalesStatistics, getProductSalesStatistics } = useSalesStatistics();
    const [isOpen, setIsOpen] = useState(null);
    const handleMouseEnter = (dropdownId: any) => () => setIsOpen(dropdownId);
    const handleMouseLeave = () => setIsOpen(null);

    const [conversationLogFilter, setConversationLogFilter] = useState('week')
    const [displayDate, setDisplayDate] = useState({ fromDate: 'select', toDate: 'select' })

    useEffect(() => {
        let dates = getDateRange(conversationLogFilter)
        setDisplayDate({ fromDate: miliSecondToDateFormatUTC(dates.fromDate), toDate: miliSecondToDateFormatUTC(dates.toDate) })
        getProductStatistics({ category: conversationLogFilter === 'week' ? '%Y-%m-%d' : '%V', ...dates });
        getProductSalesStatistics({ fromDate: dates.fromDate, toDate: dates.toDate })
    }, [conversationLogFilter]);
    
    return (
        <>
            <div className="row p-0 m-0 mt-4">
                <Heading
                    label="Conversations Log"
                    customClasses="p-0 mt-2 mb-4"
                    variant="FontS28-FontFamSemibold"
                />
            </div>
            <div className={`row p-0 m-0 d-flex  align-items-center ${Styles.conversationLogFilter}`}>
                <div className="col-xl-2" >
                    <div
                        onMouseEnter={handleMouseEnter("DateFilter")}
                        onMouseLeave={handleMouseLeave}
                        className={Styles.DropdownMainWrapper}>
                        <div className={Styles.DropdownMain}>
                            <div className={Styles.DropdownName}>{conversationLogFilter === 'week' ? 'Last 7 Days' : conversationLogFilter === 'this-month' ? 'This Month' : conversationLogFilter === 'last-month' ? 'Last Month' : 'Please Select'}</div>
                            <div className={Styles.DropdownIcon}>
                                {isOpen === "DateFilter" ? <IoIosArrowUp /> : <IoIosArrowDown />}
                            </div>
                        </div>
                        {isOpen === "DateFilter" ?
                            <div className={Styles.DropdownMenuMain}>
                                <div className={Styles.DropdownMenuName} onClick={() => setConversationLogFilter('week')} >Last 7 Days</div>
                                <div className={Styles.DropdownMenuName} onClick={() => setConversationLogFilter('this-month')} >This Month</div>
                                <div className={Styles.DropdownMenuName} onClick={() => setConversationLogFilter('last-month')} >Last Month</div>
                            </div>
                            : null}

                    </div>
                    <div>
                    </div>
                </div>
                <div className="col-xl-6" >
                    <div style={{ color: 'grey' }}>
                        {moment(displayDate.fromDate).format("MM/DD/YYYY")} - {moment(displayDate.toDate).format("dddd, MM/DD/YYYY")}
                    </div>
                </div>
            </div>
            <div className="align-items-center row row-cols-lg-12 row-cols-sm-12 p-0 m-0 mt-2">
                <div className="col-md-6 col-lg-3 " >
                    <div className={`${Styles.hmStatBox} `}>
                        <Heading label='Web Conversations' variant="heading4" customClasses="p-0" className="f16 graphik-medium" />
                        <Heading label={`${productSalesStatistics?.webBound}`} variant="heading4" customClasses="p-0 c-primary" />
                    </div>
                </div>
                <div className="col-md-6 col-lg-3 ">
                    <div className={`${Styles.hmStatBox} `}>
                        <Heading label='Total Calls' variant="heading4" customClasses="p-0" className="f16 graphik-medium" />
                        <Heading label={`${productSalesStatistics?.totalCalls}`} variant="heading4" customClasses="p-0 c-primary" />
                    </div>
                </div>
                <div className="col-md-6 col-lg-3 ">
                    <div className={`${Styles.hmStatBox} `}>
                        <Heading label='Avg Talk Time' variant="heading4" customClasses="p-0" className="f16 graphik-medium" />
                        <Heading label={productSalesStatistics?.avgTalkTime ? moment(productSalesStatistics?.avgTalkTime).format("h:mm") : "N/A"} variant="heading4" customClasses="p-0 c-primary" />
                    </div>
                </div>
                <div className="col-md-6 col-lg-3 ">
                    <div className={`${Styles.hmStatBox} `}>
                        <Heading label='Action' variant="heading4" customClasses="p-0" className="f16 graphik-medium" />
                        <Heading label={`${productSalesStatistics?.callActions}`} variant="heading4" customClasses="p-0 c-primary" />
                    </div>
                </div>
            </div>

            <div className={`row p-0 m-0 ${global.cardboxshadowqa} mt-4`}>
                <div className={"col-md-12 col-lg-8 col-xl-9"}>
                    <ConversationLogGraph
                        productStatistics={productStatistics}
                        displayDate={displayDate}
                        mode={conversationLogFilter === 'week' ? 'day' : 'week'}
                    />
                </div>
                <div className={"col-md-12 col-lg-4 col-xl-3 mb-5"} >
                    <CallAttributionSource
                        productStatistics={productStatistics}
                    />
                </div>
                <div className="row  m-0 mt-4">
                    <CallsDetailsTable />
                </div>
            </div>
        </>
    )
}
export default ConversationLog