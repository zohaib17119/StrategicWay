import { Table } from 'react-bootstrap'
import Button from 'src/components/common/Button'
import Styles from '../styles.module.scss'
import { useNavigate } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { useCrm } from 'src/hooks/form/useCrm'
import { getCrmStageColor } from 'src/utils/crmUtils'
import PaginationComponent from 'src/components/Pagination'
import SelectObjWithDbSearch from 'src/components/SelectObjWithDbSearch'

import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import SkeletonLoading from 'src/components/SkeletonLoading'
import UserListLoader from 'src/components/SkeltonLoaders/UserListLoader'
import { FaChevronDown } from 'react-icons/fa6'
import TooltipCustom from 'src/components/common/TooltipCustom'
import { MdDeleteOutline } from 'react-icons/md'
import CommonModal from 'src/components/Modals/CommonModal'
import Heading from 'src/components/common/Heading'
const delImg = 'https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/Icons/deleteModalIcon.png'

const DealsTab = () => {

    const {
        getCrmDeals,
        deleteCrmDeal,
        getCrmStats,
        store: { crmDeals, dealTotal, status }
    } = useCrm(null);

    const navigate = useNavigate();
    const [currentPage, setCurrentPage] = useState(1)
    const [DealDateFilter, setDealDateFilter] = useState(null)
    const [selectedContact, setSelectedContact] = useState([])

    const [SelectedDealForDel, setSelectedDealForDel] = useState(null)
    const [showDeleteModal, setShowDeleteModal] = useState(false)

    const deaslListLimit = 5


    useEffect(() => {
        let searchQuery = '';
        if (DealDateFilter) {
            searchQuery += `date=${DealDateFilter}`;
        }
        if (selectedContact?.length) {
            searchQuery += `${searchQuery ? '&' : ''}contactId=${selectedContact[0]?._id}`;
        }

        getCrmDeals({ page: currentPage, limit: deaslListLimit, query: searchQuery })

    }, [currentPage])



    useEffect(() => {
        let searchQuery = '';
        if (DealDateFilter) {
            searchQuery += `date=${DealDateFilter}`;
        }
        if (selectedContact?.length) {
            searchQuery += `${searchQuery ? '&' : ''}contactId=${selectedContact[0]?._id}`;
        }
        getCrmDeals({ page: 1, limit: deaslListLimit, query: searchQuery })
        setCurrentPage(1)

    }, [selectedContact, DealDateFilter])




    const onDeleteCrmDeal = () => {
        deleteCrmDeal(SelectedDealForDel).then(({ payload }) => {
            if (payload?.statusCode === "10000") {
                setShowDeleteModal(false)
                setDealDateFilter(null)
                setSelectedContact([])
                setCurrentPage(1)
                getCrmDeals({ page: 1, limit: deaslListLimit, query: '' })
                getCrmStats()

            }
        })
    }

    return (
        <>
            <div className='my-4'>
                <div className={`${Styles.responisveDeal} dflexCenter justify-content-between`}>
                    <Button label='+ Create Deal' color='secondary' onClick={() => navigate(`/crm/create-deal`)} />
                    <div className={`${Styles.DealMain} dflexCenter gap-3`}>
                        <div className={`${Styles.dealsDateFilterMain} dflexCenter justify-content-start`}>
                            <DatePicker
                                selected={DealDateFilter}
                                onChange={(date: Date | null) => setDealDateFilter(date || new Date())}
                                dateFormat={'MMMM YYYY'}
                                showMonthYearPicker
                                showFullMonthYearPicker
                                placeholderText={`All`}
                                className={Styles.dealsDatePickerComp}
                            />
                            <span className={Styles.datePickerDropDownIcon}> <FaChevronDown /> </span>
                        </div>

                        <SelectObjWithDbSearch
                            selectedUsers={selectedContact}
                            setSelectedUsers={setSelectedContact}
                            multiple={false}
                            placeholder='All Users'
                        />
                    </div>
                </div>
                <SkeletonLoading
                    loaded={status === "pending" ? false : true}
                    loader={<UserListLoader />}
                >

                    <>
                        <div className={`${Styles.ScollableDiv} w-100 mt-4`} >
                            <Table className={`${Styles.table}`}>
                                <thead>
                                    <th className='graphik-reg-i c-gray py-3'>Deal Name</th>
                                    <th className='graphik-reg-i c-gray py-3'>Sales Rep</th>
                                    <th className='graphik-reg-i c-gray py-3'>Contact Name</th>
                                    <th className='graphik-reg-i c-gray py-3'>Stage</th>
                                    <th className='graphik-reg-i c-gray py-3'>Value</th>
                                    <th></th>
                                </thead>
                                <tbody>

                                    {
                                        crmDeals?.length ?
                                            crmDeals?.map((deal) => {
                                                return (
                                                    <tr key={deal?._id}>
                                                        <td className='py-3 graphik-medium' onClick={() => navigate(`/crm/deal-details?id=${deal?._id}`)}>{deal?.name}</td>
                                                        <td className='py-3 graphik-reg' onClick={() => navigate(`/crm/deal-details?id=${deal?._id}`)}>{deal?.salesRep?.firstName} {deal?.salesRep?.lastName}</td>
                                                        <td className='py-3 graphik-reg' onClick={() => navigate(`/crm/deal-details?id=${deal?._id}`)}>{deal?.contactId?.name}</td>
                                                        <td className='py-3 graphik-reg dflexCenter gap-2' onClick={() => navigate(`/crm/deal-details?id=${deal?._id}`)}>
                                                            <span className='dotBadge' style={{ backgroundColor: `${getCrmStageColor(deal?.stage)}` }}></span>
                                                            <span>{deal?.stage}</span>
                                                        </td>
                                                        <td className='py-3 graphik-reg' onClick={() => navigate(`/crm/deal-details?id=${deal?._id}`)}>${deal?.value}</td>
                                                        <td>
                                                            <TooltipCustom
                                                                icon={
                                                                    <MdDeleteOutline
                                                                        className='f24'
                                                                        onClick={() => {
                                                                            setSelectedDealForDel(deal?._id)
                                                                            setShowDeleteModal(true)
                                                                        }}
                                                                    />
                                                                }
                                                                content={"Delete Deal Permanently"}
                                                                key='sequence'
                                                                placement='top-start'
                                                                contentColor={'c-primary'}
                                                            />
                                                        </td>
                                                    </tr>
                                                )
                                            })
                                            :
                                            <tr>
                                                <td className='p-4 graphik-reg text-center' colSpan={5}>
                                                    No Deals Found
                                                </td>
                                            </tr>
                                    }

                                </tbody>
                            </Table>
                        </div>

                        {
                            crmDeals?.length ?
                                <div className="dflexCenter justify-content-center mt-2">
                                    <PaginationComponent currentPage={currentPage} setCurrentPage={setCurrentPage} total={dealTotal || 0} limit={deaslListLimit} />
                                </div>
                                :
                                ''
                        }
                    </>
                </SkeletonLoading>
            </div>


            <CommonModal
                show={showDeleteModal}
                setShow={(e) => setShowDeleteModal(e)}
                Component={
                    <>
                        <div className='text-center'>
                            <img fetchPriority="high" decoding="async"loading="lazy" src={delImg} alt="Delete Icon" />
                            <br />
                            <Heading label='Are you Sure?' variant='heading2' />
                            <p className='f16 graphik-reg my-2'>You are deleting a Deal</p>
                            <p className={`f16 graphik-reg my-2 ${Styles.warning}`}>
                                All data will be deleted and cannot be undone. Do you still want to continue?
                            </p>
                            <Button
                                label='Delete Deal'
                                onClick={onDeleteCrmDeal}
                                variant='secondary' size='large' customClasses='mt-2'
                                isLoading={status === "pending"}
                                disable={status === "pending"}
                            />
                            <Button
                                label='Cancel'
                                onClick={() => setShowDeleteModal(false)}
                                variant='outlined' color='black' size='large' customClasses='mt-2'
                                disable={status === "pending"}
                            />
                        </div>
                    </>
                }
                backdrop="static"
            />
        </>
    )
}

export default DealsTab