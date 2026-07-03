import { useEffect, useState } from 'react'
import { Col, Row } from 'react-bootstrap'
import Styles from './styles.module.scss'
import InputField from 'src/components/common/Form/InputField'
import { LiaEditSolid } from 'react-icons/lia'
import SelectOne from 'src/components/common/Form/SelectOne'
import { dealStagesArr } from 'src/constants/crm'
import { useCrm } from 'src/hooks/form/useCrm'
import { useSearchParams } from 'react-router-dom'
import { IContact } from 'src/types/crm'
import Button from 'src/components/common/Button'
import { useConfiguration } from 'src/hooks/useConfiguration'
import Heading from 'src/components/common/Heading'
import { fetchAllConfigurationMeta } from 'src/store/apps/global'
import { useDispatch } from 'react-redux'
import { AppDispatch } from 'src/store'


const OverviewTab = () => {
    const dispatch = useDispatch<AppDispatch>()
    const [params] = useSearchParams();
    const id = params.get('id');

    const {
        form: {
            control,
            handleSubmit
        },
        updateContact,
        getContactById,
        store: { contact, status }
    } = useCrm(id || null);


    const [IsDisabledField, setIsDisabledField] = useState(true)
    const [SelectedLifeCycyle, setSelectedLifeCycyle] = useState(dealStagesArr[0])
    const [selectedCompany, setSelectedCompany] = useState(null)
    const [selectedJobTitle, setSelectedJobTitle] = useState(null)

    const { meta: jobTitles } = useConfiguration('jobTitle')
    const { meta: organizations } = useConfiguration('organization')


    useEffect(() => {
        if (contact?.jobTitle) {
            setSelectedJobTitle({
                _id: contact?.jobTitle,
                title: contact?.jobTitle,
            })
        }
        if (contact?.organization) {
            setSelectedCompany(contact?.organization)
        }
        if (contact?.stage) {
            setSelectedLifeCycyle({
                _id: contact?.stage,
                title: contact?.stage
            })
        }
    }, [contact])



    const onSubmit = async (data: IContact) => {
        if (!id) return
        data.jobTitle = selectedJobTitle?.title
        data.organization = {
            name: selectedCompany?.name,
            _id: selectedCompany?.apolloId || selectedCompany?._id || selectedCompany?.name,
        }
        data.stage = SelectedLifeCycyle?._id
        
        try {
            const { payload } = await updateContact(id, data);
            if (payload?.statusCode === "10000") {
                getContactById(id)
                setIsDisabledField(true);
            }
        } catch (error) {
            console.error("Error updating contact:", error);
        }
    }




    useEffect(() => {
        if (!jobTitles?.length || !organizations?.length) {
            dispatch(fetchAllConfigurationMeta('getConfig'))
        }
    }, [jobTitles, organizations])

    return (
        <div>
            <div className={`${Styles.overviewAndEditMain} dflexCenter justify-content-between mt-4`}>
                <p className='f20 graphik-medium'>Overview</p>
                <span className='f26 c-primary' onClick={() => setIsDisabledField(!IsDisabledField)}>
                    <LiaEditSolid />
                </span>
            </div>
            <form onSubmit={handleSubmit(onSubmit)}>
                <div className={Styles.OverviewFieldRow}>
                    <Row className='align-items-center'>
                        <Col md={6}> <p className='c-gray f20 graphik-reg'>Company</p> </Col>
                        <Col md={6}>
                        {IsDisabledField ?
                            (  
                                <Heading label={`${selectedCompany?.name ? selectedCompany?.name : 'N/A'}`} className='f20 graphik-reg px-4'/>
                            )
                            : 
                            (
                                <SelectOne
                                    value={selectedCompany}
                                    onChange={(e) => setSelectedCompany(e)}
                                    options={organizations || []}
                                    variant='round'
                                    disabled={IsDisabledField}
                                    customClasses='over-select'
                                />
                            ) 
                        }
                        </Col>
                    </Row>
                </div>
                <div className={Styles.OverviewFieldRow}>
                    <Row className='align-items-center'>
                        <Col md={6}> <p className='c-gray f20 graphik-reg'>Job Title</p> </Col>
                        <Col md={6}>
                        {IsDisabledField ?
                            (  
                                <Heading label={`${selectedJobTitle?.title ? selectedJobTitle?.title : 'N/A'}`} className='f20 graphik-reg px-4'/>
                            )
                            : 
                            (
                                <SelectOne
                                    value={selectedJobTitle}
                                    onChange={(e) => setSelectedJobTitle(e)}
                                    options={jobTitles || []}
                                    variant='round'
                                    disabled={IsDisabledField}
                                    customClasses='over-select'
                                />
                            ) 
                        }
                            
                        </Col>
                    </Row>
                </div>
                <div className={Styles.OverviewFieldRow}>
                    <Row className='align-items-center'>
                        <Col md={6}> <p className='c-gray f20 graphik-reg'>Email</p> </Col>
                        <Col md={6}>
                        {IsDisabledField ?
                            (  
                                <Heading label={`${contact?.email}`} className='f20 graphik-reg px-4'/>
                            )
                            : 
                            (
                                <InputField control={control} name="email" varaint='borderLess' disabled={IsDisabledField} placeholder="Email" customClass='overSelect' />
                            )
                        }
                        </Col>
                    </Row>
                </div>
                <div className={Styles.OverviewFieldRow}>
                    <Row className='align-items-center'>
                        <Col md={6}> <p className='c-gray f20 graphik-reg'>Phone Number</p> </Col>
                        <Col md={6}>
                        {IsDisabledField ?
                            (  
                                <Heading label={`${contact?.phoneNumber}`} className='f20 graphik-reg px-4'/>
                            )
                            : 
                            (
                                <InputField control={control} name="phoneNumber" varaint='borderLess' disabled={IsDisabledField} placeholder="Number" customClass='overSelect' />
                            )
                        }
                        </Col>
                    </Row>
                </div>
                <div className={Styles.OverviewFieldRow}>
                    <Row className='align-items-center'>
                        <Col md={6}> <p className='c-gray f20 graphik-reg'>LinkedIn</p> </Col>
                        <Col md={6}>
                        {IsDisabledField ?
                            (  
                                <Heading label={`${contact?.linkedinUrl ? contact?.linkedinUrl : 'N/A'}`} className='f20 graphik-reg px-4 oneline-text'/>
                            )
                            : 
                            (
                                <InputField control={control} name="linkedinUrl" varaint='borderLess' disabled={IsDisabledField} placeholder="LinkedIn" customClass='overSelect' />
                            )
                        }
                        </Col>
                    </Row>
                </div>
                <div className={Styles.OverviewFieldRow}>
                    <Row className='align-items-center'>
                        <Col md={6}> <p className='c-gray f20 graphik-reg'>Deal Value</p> </Col>
                        <Col md={6}>
                            <Heading label={`$ ${contact?.totalDealValue || '0'}`} className='f20 graphik-reg px-4 oneline-text'/>
                        </Col>
                    </Row>
                </div>
                <div className={Styles.OverviewFieldRow}>
                    <Row className='align-items-center'>
                        <Col md={6}> <p className='c-gray f20 graphik-reg'>Life Cycle Stage</p> </Col>
                        <Col md={6}>
                        {IsDisabledField ?
                            (  
                                <Heading label={`${SelectedLifeCycyle?.title}`} className='f20 graphik-reg px-4'/>
                            )
                            : 
                            (
                                <SelectOne
                                    value={SelectedLifeCycyle}
                                    onChange={(e) => setSelectedLifeCycyle(e)}
                                    options={dealStagesArr}
                                    disabled={IsDisabledField}
                                    variant='round'
                                    customClasses='over-select'
                                />
                            )
                        }
                        </Col>
                    </Row>
                </div>
                {
                    !IsDisabledField ?
                        <div className="mt-4 pt-2 text-right">
                            <Button
                                type='submit'
                                label='Update'
                                isLoading={status === "pending"}
                                disable={status === "pending"}
                            />
                        </div>
                        : ''
                }
            </form>
        </div>
    )
}

export default OverviewTab