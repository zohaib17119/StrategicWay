import { useEffect, useState } from 'react'
import { Col, Row } from 'react-bootstrap'
import { useLocation, useNavigate } from 'react-router-dom'
import UploadLoader from 'src/components/UploadLoader'
import { useCareerSite } from 'src/hooks/form/useCareerSite'

const CreateSite = () => {
  const { state } = useLocation()
  const navigate = useNavigate();
  const { addCareerSite } = useCareerSite(null)
  const [siteName, setSiteName] = useState('')
  const [loading, setLoading] = useState(true)
  const [stateMessage, setStateMessage] = useState('Template Id not found.')
  const onSubmitHandler = async (e) => {
    e.preventDefault()
    if(siteName.length === 0){
      alert('Please Enter a Valid Site Name.')
      setLoading(false)
      return
    }
    let siteNameWithoutSpace = (siteName.trim()).replaceAll(' ',  '')
    setLoading(true)
    await addCareerSite({
      template_id: String(state.item.template_id),
      business_name: siteNameWithoutSpace
    }).then(() => {
      setLoading(false)
    }).catch(() => {
      setLoading(false)
    })
  }

  useEffect(() => {
    if (state?.item && state?.item.template_id) {
      setStateMessage('')
      setLoading(false)
    } else {
      navigate('/career/careerSite')
    }
  }, [])

  return (
    <>
      {loading ? <UploadLoader text="creating new site...(loading)" /> : null}
      {stateMessage.length ? (stateMessage) : (
        <>
          <div style={{ display: 'flex', flexDirection: 'column', width: '100%', marginRight: '100px' }}>
            <Row style={{ width: '100%' }}>
              <Col sm={12}>
                <div style={{ width: '100%', marginBottom: '30px' }}>
                  <h3 style={{ margin: '0 auto' }}>Start with the ({state?.item ? `${state?.item?.template_name}` : null}) template?</h3>
                </div>
              </Col>
            </Row>
            <Row style={{ boxShadow: '5px 10px 15px #888888' }}>
              <Col sm={6} style={{ backgroundColor: '#dce0e6', padding: '40px 10px', }}>
                <div style={{ width: '100%', display: 'flex', justifyContent: 'center', alignItems: 'center', }}>
                  {state?.item ? <img fetchPriority="high" decoding="async"loading="lazy" src={state?.item?.desktop_thumbnail_url} style={{ margin: '0 auto', objectFit: 'contain', width: '100%', height: '100%', borderRadius: '10px', boxShadow: '8px 8px 10px #888888' }} /> : null}
                </div>
              </Col>
              <Col sm={6}>
                <div style={{ width: '100%', height: '100%', display: 'flex', justifyContent: 'center', alignItems: 'center', flexDirection: 'column' }}>
                  <h1 style={{ fontFamily: 'sans serif' }}>Build Your Website</h1>
                  <div>
                    <div style={{ width: '100%', gap: '20px' }}>
                      <Row style={{ margin: '10px 0px', maxWidth: '400px' }}>
                        Site name (so you can find your site easily)
                        <input type='text' placeholder='Enter your site name' onChange={(e) => setSiteName(e.target.value)} />
                      </Row>
                    </div>
                    <div style={{ width: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', marginTop: '50px' }}>
                      <p style={{ textAlign: 'center', marginBottom: '30px' }}><button style={{ backgroundColor: 'black', color: 'white', padding: '10px 20px', borderRadius: '100px', width: '200px' }} onClick={onSubmitHandler}>Start Building</button></p>
                      <p><a href={state?.item?.preview_url} target='_blank'>Preview</a></p>
                    </div>
                  </div>
                </div>
              </Col>
            </Row>
          </div>
        </>
      )}
    </>
  )
}

export default CreateSite