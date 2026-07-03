import Styles from './styles.module.scss';

import Button from 'src/components/common/Button'
import Heading from 'src/components/common/Heading';
import { domainConfig } from 'src/hooks/useDomainConfig';
const switchIcon = domainConfig.logos.favicon;
interface IWorkSpaceSwitchModalProps {
  currentWorkspaceName: string;
  newWorkspaceName: string;
  onSubmit: () => void;
  setShow?: (param: boolean) => void;
  status?: "idle" | "pending" | "success" | "error";
}

function WorkSpaceSwitchModal({ currentWorkspaceName, newWorkspaceName, onSubmit, setShow, status = "idle", }: IWorkSpaceSwitchModalProps) {
    return (
        <div className={Styles.deleteModalMain}>
            <div className={Styles.modalIcon}>
                <img fetchPriority="high" decoding="async" loading="lazy" src={switchIcon} alt="Workspace Switch Icon" />
            </div>
            <Heading label="Switch Workspace?" variant="heading2" />

            {currentWorkspaceName && (
                <p className={`f16 graphik-reg ${Styles.moduleTitle}`}> Currently in: <span className='graphik-semibold'>{currentWorkspaceName}</span>  </p>
            )}

            <p className={`f16 graphik-reg ${Styles.warning}`}>
                Do you want to leave <b> "{currentWorkspaceName}" </b> and join <b> "{newWorkspaceName}"</b>?
            </p>

            <Button
                isLoading={status === "pending"}
                disable={status === "pending"}
                label={`Join "${newWorkspaceName}"`}
                onClick={onSubmit}
                variant="secondary"
                size="large"
            />
            <Button
                disable={status === "pending"}
                label="Cancel"
                onClick={() => setShow(false)}
                variant="outlined"
                color="black"
                size="large"
            />
        </div>
    );
}

export default WorkSpaceSwitchModal;
