import { useEffect, useState } from "react"
import { FaChevronLeft } from "react-icons/fa";
import { useSearchParams } from "react-router";
import RobiAIEmailEditor from "src/components/common/RobiAIEmailEditor"
import { CONTACTS_SOURCE } from "src/constants/crm";
import { useCrm } from "src/hooks/form/useCrm";
import { useAuth } from 'src/hooks/useAuth'

const FinancialEmailTab = ({ onBack }: { onBack: () => void }) => {

    const { user } = useAuth()

    const {
        getConnectedEmailAccDetails,
        getContactById,
        store: { contact, connectedAcc },
    } = useCrm(null);

    const [searchParams] = useSearchParams();

    const externalId = searchParams.get("externalId");

    const [newEmailBody, setNewEmailBody] = useState({
        subject: '',
        body: ''
    })

    useEffect(() => {
        if (externalId) {
            getContactById(externalId);
        }
        if (user?.thirdPartyAuthTokens?.access_token) {
            console.log("user?.thirdPartyAuthTokens?.accountType ", user?.thirdPartyAuthTokens?.accountType)
            getConnectedEmailAccDetails(user?.thirdPartyAuthTokens?.accountType)
        }
    }, [externalId, user]);

    return (
        <div>
            <p className="cursor-pointer" onClick={onBack}>
                <FaChevronLeft />
            </p>
            <RobiAIEmailEditor
                from={connectedAcc?.mail || connectedAcc?.email}
                to={contact?.email}
                emailBody={newEmailBody}
                setEmailBody={setNewEmailBody}
                contactId={contact?._id}
                isReply={false}
                callback={() => onBack()}
            />
        </div>
    )
}

export default FinancialEmailTab