/* eslint-disable @typescript-eslint/no-explicit-any */
import Styles from './styles.module.scss'
import Button from "../../components/common/Button";
const delImg = 'https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/Icons/deleteModalIcon.png'
import Heading from 'src/components/common/Heading';

function DeleteModalComponent(props: any) {
  return (
    <>
      <div className={Styles.deleteModalMain}>
        <div className={Styles.modalIcon}>
          <img fetchPriority="high" decoding="async"loading="lazy" src={delImg} alt="Delete Icon" />
        </div>
        <Heading label='Are you Sure?' variant='heading2' />
        {
          props.title ?
            <div>
              {props.confirmationTitle ? 
                <p className='f16 graphik-reg'>Do you want to delete this {props.confirmationTitle}?</p>
                :
                <p className='f16 graphik-reg'>You are deleting a {props?.goalModal ? "Goal" : "module"} with a title of</p>
              }
              {props.isHTMLText ? 
                <p
                  className={`f16 graphik-semibold ${Styles.moduleTitle}`}
                  dangerouslySetInnerHTML={{ __html: props.title }}
                />
                :
                <p className={`f16 graphik-semibold ${Styles.moduleTitle}`}>{props.title}</p>
              }
            </div>
            : null
        }
        <p className={`f16 graphik-reg ${Styles.warning}`}>
          All data will be deleted and cannot be undone. Do you still want to continue?
        </p>
        <Button label={props.confirmationTitle? `Delete ${props.confirmationTitle}` : 'Delete Goal'} onClick={props.onSubmit} variant='secondary' size='large' className='text-capitalize' />
        <Button label='Cancel' onClick={() => props.setShow(false)} variant='outlined' color='black' size='large' />
      </div>
    </>
  )
}

export default DeleteModalComponent
