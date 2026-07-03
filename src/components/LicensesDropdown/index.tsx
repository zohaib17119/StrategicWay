import { useEffect, useState } from 'react'
import { useBusiness } from 'src/hooks/form/useBusiness';
import Styles from './styles.module.scss'
import { IoChevronDownSharp, IoChevronUpOutline } from 'react-icons/io5';
import { useAuth } from 'src/hooks/useAuth';


interface ILicensesDropdown {
    selectedLicenses: string[]
    setSelectedLicenses: any
}
const LicensesDropdown = ({ selectedLicenses, setSelectedLicenses }: ILicensesDropdown) => {

  const { user } = useAuth();
    const { getAllLicenses, store: { licenses } } = useBusiness(null)

    const [isDropdownOpen, setIsDropdownOpen] = useState(false)


    useEffect(() => {
        if (!user?.businessId) return
        getAllLicenses(user?.businessId)
    }, [user?.businessId])



    const onCheckedLicenses = (e) => {
        let isExist = selectedLicenses.find((ele) => ele === e.target.value)
        if (isExist) {
            let newUsers = selectedLicenses.filter((ele) => ele !== e.target.value)
            setSelectedLicenses(newUsers)
        }
        else {
            let newUsers = [...selectedLicenses, e.target.value]
            setSelectedLicenses(newUsers)
        }
    }



    return (
        <div className={Styles.licensesDropdownMain}>
            <div
                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                className={`${Styles.licensesPlaceholder} ${isDropdownOpen ? Styles.openPlac : ''} cursor-pointer c-gray f18 py-2 dflexCenter justify-content-between`}
            >
                <span>Licenses</span>
                <span>
                    {
                        isDropdownOpen ?
                            <IoChevronUpOutline />
                            :
                            <IoChevronDownSharp />
                    }
                </span>
            </div>
            {
                isDropdownOpen ?
                    <div className='mt-4'>
                        {
                            licenses?.length ?
                                licenses?.map((license) => {
                                    return (
                                        <div className={`d-flex align-items-start gap-2 my-2 cursor-pointer ${Styles.licenseOption}`} key={license?.resourceId}>
                                            <span>
                                                <input
                                                    type='checkbox'
                                                    value={license?.resourceId}
                                                    onClick={(e) => onCheckedLicenses(e)}
                                                    className={Styles.checkboxLicense}
                                                />
                                            </span>
                                            <div>
                                                <span className='d-block text-capitalize graphik-reg f16 lh-1'>{license?.resourceDetails?.name}</span>
                                                <span className='c-gray graphik-reg f14'>{license?.availableLicenses} out of {license?.totalLicenses} licenses available</span>
                                            </div>
                                        </div>
                                    )
                                })
                                :
                                <p className='c-gray graphik-reg'>No licenses found</p>
                        }
                    </div>
                    :
                    ''
            }

        </div>
    )
}

export default LicensesDropdown