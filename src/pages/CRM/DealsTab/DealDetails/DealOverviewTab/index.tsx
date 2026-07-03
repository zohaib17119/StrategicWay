import { useEffect, useState } from 'react'
import { Col, Row } from 'react-bootstrap'
import Styles from '../styles.module.scss'
import InputField from 'src/components/common/Form/InputField'
import { LiaEditSolid } from 'react-icons/lia'
import SelectOne from 'src/components/common/Form/SelectOne'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { dealStagesArr } from 'src/constants/crm'
import { useCrm } from 'src/hooks/form/useCrm'
import Button from 'src/components/common/Button'

const DealOverviewTab = () => {

    const {
        crmDealForm: {
            setValue,
            control,
            watch
        },
        getCrmDealById,
        updateCrmDeal,
        store: { crmDeal, status }
    } = useCrm(null);

    const navigate = useNavigate();

    const [IsDisabledField, setIsDisabledField] = useState(true)

    const [StageCycle, setStageCycle] = useState(dealStagesArr[0])

    const [params] = useSearchParams();

    const id = params.get('id')



    const onSelectChange = (e) => {
        setStageCycle(e)
    }


    useEffect(() => {
        if (!id) return
        getCrmDealById(id)
    }, [id])


    useEffect(() => {
        if (id && crmDeal?._id) {
            setValue('value', crmDeal?.value)
            setStageCycle({
                _id: crmDeal.stage,
                title: crmDeal.stage,
            })
        }
    }, [crmDeal])


    const onUpdate = async () => {
        let data = {
            value: watch('value'),
            stage: StageCycle?._id
        }
        await updateCrmDeal(crmDeal._id, data)

    }


    return (
        <div>
            <div className={`${Styles.delaOverviewAndEditMain} dflexCenter justify-content-between mt-4`}>
                <p className='f20 graphik-reg'>Overview</p>
                <span className='f26 c-primary' onClick={() => setIsDisabledField(!IsDisabledField)}>
                    <LiaEditSolid />
                </span>
            </div>
            <div className={Styles.DealOverviewFieldRow}>
                <Row className='align-items-center'>
                    <Col md={6}> <p className='c-gray f20 graphik-reg'>Value</p> </Col>
                    <Col md={6}>
                        <InputField control={control} name="value" varaint='borderLess' disabled={IsDisabledField} placeholder={`$${crmDeal?.value}`} />
                    </Col>
                </Row>
            </div>
            <div className={Styles.DealOverviewFieldRow}>
                <Row className='align-items-center'>
                    <Col md={6}> <p className='c-gray f20 graphik-reg'>Sales Stage Cycle</p> </Col>
                    <Col md={6}>
                        <SelectOne
                            value={StageCycle}
                            onChange={(e) => onSelectChange(e)}
                            options={dealStagesArr}
                            disabled={IsDisabledField}
                        />
                    </Col>
                </Row>
            </div>
            <div className={Styles.DealOverviewFieldRow}>
                <Row className='align-items-center'>
                    <Col md={6}> <p className='c-gray f20 graphik-reg'>Contact</p> </Col>
                    <Col md={6}>
                        <span className='graphik-reg c-primary cursor-pointer' onClick={() => navigate(`/crm/lead-details?id=${crmDeal?.contactId?._id}`)}>{crmDeal?.contactId?.name}</span>
                    </Col>
                </Row>
            </div>
            {
                !IsDisabledField ?
                    <div className='mt-2 text-right'>
                        <Button
                            type='button'
                            label='Save'
                            onClick={onUpdate}
                            isLoading={status === "pending"}
                            disable={status === "pending"}
                        />
                    </div>
                    :
                    ''
            }
        </div>
    )
}

export default DealOverviewTab