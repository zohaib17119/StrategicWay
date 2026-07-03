import { lazy } from 'react'
import { Col, Row } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import Button from 'src/components/common/Button'
const InputField = lazy(() => import("src/components/common/Form/InputField"));
import Heading from 'src/components/common/Heading'
import { useAuth } from "src/hooks/useAuth";

const ResetPasswordSendOtp = () => {
  const navigate = useNavigate();
  const { user, forgetPasswordForm: {
    control,
    handleSubmit,
  }, handleForgetPassword, ForgetPasswordStatus } = useAuth();

  const onSubmit = (body) => {
    const data = {
      email: user.email
    }
    handleForgetPassword(data).then((res) => {
      if (res?.statusCode === "10000") {
        navigate('/setting/otp')
      }
    })
  }

  return (
    <div>
      <Row>
        <Col md={6}>
          <Heading label='Forgot Password' variant='heading2' />
          <form onSubmit={handleSubmit(onSubmit)}>
            <InputField
              name='email' type='email' control={control}
              label='Email' varaint='square' placeholder='Enter email...'
              defaultValue={user?.email} disabled={true}
            />
            <p className='my-2 f18 graphik-light'>
              We&lsquo;ll send a verification code to this email.
            </p>
            <Button label='Continue' type='submit' isLoading={ForgetPasswordStatus === 'pending'} />
          </form>
        </Col>
      </Row>
    </div>
  )
}

export default ResetPasswordSendOtp