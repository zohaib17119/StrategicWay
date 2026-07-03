import { useEffect, useState } from 'react';
import { FaChevronLeft } from 'react-icons/fa6';
import { useNavigate, useSearchParams } from 'react-router-dom'
import Heading from 'src/components/common/Heading'
import RobiAIEmailEditor from 'src/components/common/RobiAIEmailEditor'
import { useCrm } from 'src/hooks/form/useCrm';
import { useAuth } from 'src/hooks/useAuth';
import { useAppSelector } from 'src/store';
import cookies from 'src/utils/cookies';

const Email = () => {

  const { permission, user } = useAuth();

    const {
        getConnectedEmailAccDetails,
        store: { connectedAcc, status }
    } = useCrm(null);

    const [params] = useSearchParams();
    const email = params.get('email')
    const contactId = params.get('contactId')
    const navigate = useNavigate();

    const [newEmailBody, setNewEmailBody] = useState({
        subject: '',
        body: ''
    })


    useEffect(() => {
        if (user?.thirdPartyAuthTokens?.access_token) {
            getConnectedEmailAccDetails(user?.thirdPartyAuthTokens?.accountType)
        }
    }, [user])

    return (
        <>
            <div className="dflexCenter justify-content-start mb-4 mt-4">
                <p className="cursor-pointer px-2" onClick={() => navigate(`/crm/lead-details?id=${contactId}`)}>
                    <FaChevronLeft />
                </p>
                <Heading label='Customer Relationship Management' variant='heading2' />
            </div>
            <div className='mt-2'>
                <RobiAIEmailEditor
                    from={connectedAcc?.mail || connectedAcc?.email}
                    to={email}
                    emailBody={newEmailBody}
                    setEmailBody={setNewEmailBody}
                    contactId={contactId}
                    disableBtn={status === "pending"}
                    callback={() => navigate(`/crm/lead-details?id=${contactId}`)}
                />
            </div>
        </>
    )
}

export default Email