import Heading from 'src/components/common/Heading'
import MergeAauthButton from 'src/components/MergeAuthButton'
import UploadLoader from 'src/components/UploadLoader'
import globalStyles from 'src/global.module.scss'
import { useBusiness } from 'src/hooks/form/useBusiness'

const ConnectCRM = () => {
  const { store: { status } } = useBusiness(null)


  return (
    <div className={`${globalStyles.cardboxshadowqa} my-3`}>
      <Heading label="Connect to External Data and Analytics Platforms" variant="heading3" />
      <hr />
      <MergeAauthButton
        linkType='crm'
      />
      {
        status === "pending" ?
          <UploadLoader text="Fetching Data" />
          :
          ''
      }
    </div>
  )
}

export default ConnectCRM