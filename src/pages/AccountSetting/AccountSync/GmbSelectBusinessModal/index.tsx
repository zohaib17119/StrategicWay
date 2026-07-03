import axios from "axios"
import { useEffect, useState } from "react"
import { RxCross2 } from "react-icons/rx"
import Button from "src/components/common/Button"
import CommonModal from "src/components/Modals/CommonModal"
import { useCrm } from "src/hooks/form/useCrm"


interface ICrmKnowledgeUploadModal {
    show: boolean
    setShow: (param: boolean) => void
}

const GmbSelectBusinessModal = ({ show, setShow }: ICrmKnowledgeUploadModal) => {

    const { connectGmbAccountGroup, store: { gmbData } } = useCrm(null)
    const [selectedGrp, setSelectedGrp] = useState("")
    const [selectedBusiness, setSelectedBusiness] = useState(null)
    const [selectedGrpBusinesses, setSelectedGrpBusinesses] = useState([])


    const getBusinessFromGrp = async (grpId: string) => {
        const locationsResp = await axios.get(
            `https://mybusinessbusinessinformation.googleapis.com/v1/${grpId}/locations?readMask=name,title,storeCode,metadata`,
            {
                headers: {
                    Authorization: `Bearer ${gmbData?.access_token}`,
                },
            }
        );
        if (locationsResp?.data?.locations?.length) {
            setSelectedGrpBusinesses(locationsResp?.data?.locations)
            return
        }
        setSelectedGrpBusinesses([])
    }

    useEffect(() => {
        if (selectedGrp) {
            getBusinessFromGrp(selectedGrp)
        }
    }, [selectedGrp])



    const onSubmit = async () => {
        const body = {
            access_token: gmbData?.access_token,
            refresh_token: gmbData?.refresh_token,
            token_expiry: gmbData?.token_expiry,
            email: gmbData?.email,
            meta: {
                accountId: selectedGrp,
                ...selectedBusiness
            }
        }
        await connectGmbAccountGroup(body).then(() => {
            setShow(false)
        })
    }


    return (
        <>
            <CommonModal
                show={show}
                setShow={(e) => {
                    setShow(e)
                }}
                Component={<>
                    <div className='dflexCenter justify-content-between'>
                        <p className='f28 graphik-medium'>Select GMB Group</p>
                        <span className='c-gray cursor-pointer' onClick={() => setShow(false)}> <RxCross2 /> </span>
                    </div>
                    <div className="mt-4">

                        <p className='f24 graphik-medium'>Select Group</p>
                        {
                            gmbData?.gmbGroups?.length ?
                                gmbData?.gmbGroups?.map((ele) => {
                                    return (
                                        <div key={ele?.accountNumber} className="dflexCenter gap-2 cursor-pointer f20 my-2">
                                            <input type="radio" name="gmb_group" id={ele?.name} value={ele?.name} onChange={(e) => setSelectedGrp(e.target.value)} />
                                            <label htmlFor={ele?.name} >{ele?.accountName}</label>
                                        </div>
                                    )
                                })
                                :
                                ''
                        }

                        <hr />
                        <p className='f24 graphik-medium'>Select Business</p>

                        {
                            selectedGrpBusinesses?.length ?
                                selectedGrpBusinesses?.map((ele) => {
                                    return (
                                        <div key={ele?.name} className="dflexCenter gap-2 cursor-pointer f20 my-2">
                                            <input type="radio" name="gmb_location" id={ele?.name} value={ele?.name} onChange={() => setSelectedBusiness(ele)} />
                                            <label htmlFor={ele?.name} >{ele?.title}</label>
                                        </div>
                                    )
                                })
                                :
                                ''
                        }

                        <div className='mt-4'>
                            <Button label='Save' onClick={onSubmit} />
                        </div>
                    </div>
                </>}
                size="w-800"
                backdrop="static"
            />
        </>
    )
}

export default GmbSelectBusinessModal