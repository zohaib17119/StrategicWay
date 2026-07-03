import { useEffect } from 'react'
import Styles from './styles.module.scss'

interface IUploadLoader{
  text?: string
  variant?: 'singleline' | 'multiline'
}
function UploadLoader({ text = 'Uploading', variant='singleline' }: IUploadLoader) {

  useEffect(() => {
    document.body.classList.add('pointer-events-none');

    return () => {
      document.body.classList.remove('pointer-events-none');
    }
  }, []);

  return (
    <div className={`${Styles.UploadLoaderMain} ${Styles[variant]}`}>
      <p className={`${Styles[variant]} dflexCenter`}> <span className={Styles.uploadText}> {text} </span> <span className={Styles.dots}></span><span className={Styles.dots}></span><span className={Styles.dots}></span> </p>
    </div>
  )
}

export default UploadLoader