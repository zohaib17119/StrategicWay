import { lazy, useEffect } from 'react'
import { Col, Row } from 'react-bootstrap';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { toast } from 'react-toastify';
import Button from 'src/components/common/Button'
const InputField = lazy(() => import("src/components/common/Form/InputField"));
import Heading from 'src/components/common/Heading'
import { useProfile } from 'src/hooks/form/useProfile';

const UserAccountSetup = () => {
    const {
        userPassSetupform: {
            control,
            handleSubmit,
        },
        getUserByInvitationHash,
        setPasswordforHashUser,
        store: { profile }
    } = useProfile(null);

    const [param] = useSearchParams();
    const hash = param.get('uuid')

    const navigate = useNavigate();

    useEffect(() => {
        if (!hash) return navigate('/auth/login')
        getUserByInvitationHash(hash)
    }, [hash])


    const onSubmit = (data: any) => {
        if (!profile._id || profile?.isinvitationHashExpired) {
            toast.error("Link is expired")
            navigate('/auth/login');
            return 
        }
        delete data.confirmPassword
        setPasswordforHashUser(profile._id, data)
    }

    return (
        <Row className='dflexCenter justify-content-center' style={{ height: '100vh' }}>
            <Col  lg={1.5} xl={2} ></Col>
            <Col xm={10}sm={11} lg={9} xl={8} >
                <form className='p-4' onSubmit={handleSubmit(onSubmit)}>
                    <Heading label='Setup Your Password' variant='heading1' />
                    <p className="my-3 py-2 graphik-reg">
                        Password must meet the following criteria:
                    </p>
                    <ul className="graphik-reg">
                        <li>Minimum of 12 characters</li>
                        <li>At least 1 uppercase and 1 lowercase letter</li>
                        <li>The password must contain a numeric character</li>
                        <li>At least 1 special character</li>
                    </ul>
                    <Col md={12} className='mt-4'>
                        <InputField
                            control={control}
                            type="password"
                            name="password"
                            label="Password"
                            color="colored" 
                            varaint="round"
                        />
                    </Col>
                    <Col md={12} className='mt-4'>
                        <InputField
                            control={control}
                            type="password"
                            name="confirmPassword"
                            label="Confirm Password"
                            color="colored" 
                            varaint="round"
                        />
                    </Col>
                    <Col md={12} className='mt-4 text-right'>
                        <Button label='Submit' type='submit' color='secondary' />
                        {/* <Button label='Submit' color='secondary' onClick={() => navigate('/auth/login')} /> */}
                    </Col>
                </form>
            </Col>
            <Col lg={1.5} xl={2}></Col>
        </Row>
    )   
}

export default UserAccountSetup