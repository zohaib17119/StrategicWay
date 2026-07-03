import OTPInput from 'react-otp-input'

interface IOtpInputComponent {
    otp: string
    setOtp: (param: string) => void
    inpLength?: number
    inputType?: 'number' | 'password' | 'tel' | 'text'
}

const OtpInputComponent = ({ otp, setOtp, inpLength = 6, inputType = 'number' }: IOtpInputComponent) => {

    return (
        <div className='cusOtpInp_main'>
            <OTPInput
            value={otp}
            onChange={setOtp}
            numInputs={inpLength}
            renderSeparator={<span> </span>}
            renderInput={(props) => <input {...props} />}
            inputStyle={{
                marginRight: "10px",
                width: "70px",
                height: "70px",
                padding: "0px",
                border:'none',
                background: 'aliceblue'
            }}
            shouldAutoFocus
            inputType={inputType}
        />
        </div>
    )
}

export default OtpInputComponent