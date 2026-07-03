import { Tab, Tabs } from 'react-bootstrap'
import Heading from 'src/components/common/Heading'
import { useNavigate, useSearchParams } from 'react-router-dom'
import EngagementSequenceCard from 'src/components/EngagementSequenceCard'
import Button from 'src/components/common/Button'
import { useSeqeunce } from 'src/hooks/form/useSeqeunce'
import Styles from "./styles.module.scss"
import { useAuth } from 'src/hooks/useAuth'
import SequenceTaskLoader from 'src/components/SkeltonLoaders/SequenceTaskLoader'

const Sequence = () => {
    const [param, setParam] = useSearchParams()
    let status = param.get("status") || "ALL"
    const navigate = useNavigate()
    const { sequences, isFetching, deleteSequence, updateSequence } = useSeqeunce({ listParams: { status: status !== "ALL" ? status : "" } });
    const { permission, user, } = useAuth();

    const HandleStatusChange = async (e, sequence) => {
        e.stopPropagation();
        await updateSequence({ name: sequence?.name, status: sequence?.status === "PAUSED" || status === "COMPLETED" ? "ACTIVE" : "PAUSED" }, sequence?._id)
    }

    const HandleSequenceDelete = async (e, el) => {
        e.stopPropagation();
        await deleteSequence(el?._id);
    }

    return (
        <>
            <div className={Styles.SequenceHeaderMainWrapper}>
                <Heading label="Sequences" variant="heading1" customClasses="f40 graphik-medium mt-3" />
                <div>
                    {permission["sequencesAdmin"] ?
                        <Button
                            label="Create New Sequences"
                            size="medium"
                            color="primary"
                            customClasses="f20 mt-3 px-4 py-2"
                            onClick={() => navigate("/sequence/create-sequence")}
                            disable={!user?.thirdPartyAuthTokens?.access_token && !user?.business?.phone?.number}
                        />
                        : null}
                </div>
            </div>
            {!user?.thirdPartyAuthTokens?.access_token ?
                <div className={Styles.ConnectAccountNotification}>
                    <div className={Styles.NotificationMessage}>You need to connect your personal email to your account to use Sequences.</div>
                    <div>
                        <Button
                            label="Connect Email"
                            size="medium"
                            color="secondary"
                            customClasses="f16 px-4 py-2"
                            onClick={() => navigate("/setting/account-sync?redirectUrl=/sequence")}
                        />
                    </div>
                </div>
                : null}

            {!user?.business?.phone?.number ?
                <div className={Styles.ConnectAccountNotification}>
                    <div className={Styles.NotificationMessage}>You need to connect your personal Phone Number to your account to use Sequences.</div>
                    <div>
                        <Button
                            label="Connect Phone Number"
                            size="medium"
                            color="secondary"
                            customClasses="f16 px-4 py-2"
                            onClick={() => navigate("/setting/account-sync?redirectUrl=/sequence")}
                        />
                    </div>
                </div>
                : null}

            <div className='mt-3'>
                <Tabs
                    defaultActiveKey={status}
                    transition={false}
                    activeKey={status}
                    id="noanim-tab-example"
                    className="sequence-Navigation-Tab"
                    onSelect={(key) => setParam({ status: key })}
                >
                    <Tab eventKey="ALL" title="All" >
                        <div className={Styles.SequenceCardMainWrapper}>
                            {isFetching ? <SequenceTaskLoader count={4} avatarCount={4} /> : sequences && sequences?.length > 0 ? sequences?.map((el) => {
                                return (
                                    <EngagementSequenceCard
                                        id={el?._id}
                                        key={el?._id}
                                        sequenceName={el?.name}
                                        sequenceDescription={el?.contacts?.map((el) => el?.contact?.organization?.name)}
                                        createdAt={el?.createdAt}
                                        status={el?.status}
                                        contacts={el?.contacts}
                                        HandleStatusChange={HandleStatusChange}
                                        HandleSequenceDelete={HandleSequenceDelete}
                                        {...el}
                                    />
                                )
                            }) : <div className={Styles.NotFound}>You do not have any Sequences.</div>}
                        </div>
                    </Tab>
                    <Tab eventKey="ACTIVE" title="Active" >
                        <div className={Styles.SequenceCardMainWrapper}>
                            {isFetching ? <SequenceTaskLoader count={4} avatarCount={4} /> : sequences && sequences?.length > 0 ? sequences?.map((el) => {
                                return (
                                    <EngagementSequenceCard
                                        id={el?._id}
                                        key={el?._id}
                                        sequenceName={el?.name}
                                        sequenceDescription={el?.contacts?.map((el) => el?.contact?.organization?.name)}
                                        createdAt={el?.createdAt}
                                        status={el?.status}
                                        contacts={el?.contacts}
                                        HandleStatusChange={HandleStatusChange}
                                        HandleSequenceDelete={HandleSequenceDelete}
                                        {...el}
                                    />
                                )
                            }) : <div className={Styles.NotFound}>You do not have any Active Sequences.</div>}
                        </div>
                    </Tab>
                    <Tab eventKey="PAUSED" title="Paused" >
                        <div className={Styles.SequenceCardMainWrapper}>
                            {isFetching ? <SequenceTaskLoader count={4} avatarCount={4} /> : sequences && sequences?.length > 0 ? sequences?.map((el) => {
                                return (
                                    <EngagementSequenceCard
                                        id={el?._id}
                                        key={el?._id}
                                        sequenceName={el?.name}
                                        sequenceDescription={el?.contacts?.map((el) => el?.contact?.organization?.name)}
                                        createdAt={el?.createdAt}
                                        status={el?.status}
                                        contacts={el?.contacts}
                                        HandleStatusChange={HandleStatusChange}
                                        HandleSequenceDelete={HandleSequenceDelete}
                                        {...el}
                                    />
                                )
                            }) : <div className={Styles.NotFound}>You do not have any Pending Sequences.</div>}
                        </div>
                    </Tab>
                    <Tab eventKey="COMPLETED" title="Completed" >
                        <div className={Styles.SequenceCardMainWrapper}>
                            {isFetching ? <SequenceTaskLoader count={4} avatarCount={4} /> : sequences && sequences?.length > 0 ? sequences?.map((el) => {
                                return (
                                    <EngagementSequenceCard
                                        id={el?._id}
                                        key={el?._id}
                                        sequenceName={el?.name}
                                        sequenceDescription={el?.contacts?.map((el) => el?.contact?.organization?.name)}
                                        createdAt={el?.createdAt}
                                        status={el?.status}
                                        contacts={el?.contacts}
                                        HandleStatusChange={HandleStatusChange}
                                        HandleSequenceDelete={HandleSequenceDelete}
                                        {...el}
                                    />
                                )
                            }) : <div className={Styles.NotFound}>You do not have any Completed Sequences.</div>}
                        </div>
                    </Tab>
                </Tabs>
            </div>
        </>
    )
}
export default Sequence