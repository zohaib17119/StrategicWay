/* eslint-disable @typescript-eslint/no-explicit-any */

import Styles from './styles.module.scss'
import Button from "../../components/common/Button";
const archiveImg = 'https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/Icons/archiveModalIcon.png'
import Heading from 'src/components/common/Heading';
import { useCourse } from "src/hooks/form/useCourse";

function ArchiveModalComponent(props: any) {
  // @ts-ignore: Ignoring TSLint Warnings
  const { store: { course } } = useCourse(null);
  // @ts-ignore: Ignoring TSLint Warnings
  const publishStatus = !course?.isArchive;
  return (
    <>
      <div className={Styles.deleteModalMain}>
        <div className={Styles.modalIcon}>
          <img fetchPriority="high" decoding="async"loading="lazy" src={archiveImg} alt="Delete Icon" />
        </div>
        <Heading label='Are you Sure?' variant='heading2' />
        {props.customText ?
          <p className='f16 graphik-reg'>{props.customText}</p>
          :
          props.seqStatus ?
          <p className='f16 graphik-reg'>You are <b>{props.seqStatus}</b> a sequence with a title of</p>
          :
          <p className='f16 graphik-reg'>You are {props.buttonText ? props.buttonText === "Block Goal" ? "blocking" : "unblocking" : "archiving"} a {props?.goalModal ? "Goal" : "module"}  with a title of</p>
        }
        {
          props.title ?
            <p className={`f16 graphik-semibold ${Styles.moduleTitle}`}>{props.title}</p>
            : null
        }
        <Button label={` ${publishStatus ? 'Archive Module' : props.buttonText ? props.buttonText : 'Unarchive Module'} `} onClick={props.onSubmit}  variant='secondary' size='large' />
        <Button label='Cancel' onClick={() => props.setShow(false)} variant='outlined' color='black' size='large' />
      </div>
    </>
  )
}

export default ArchiveModalComponent
