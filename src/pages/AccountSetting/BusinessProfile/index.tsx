import { lazy } from "react";
import { Row, Col, Container } from "react-bootstrap";
import Button from "../../../components/common/Button";
const adminImg = "https://stgstretegic.blob.core.windows.net/dashboard-assets/assets/images/admin-img.png";
import { useForm } from "react-hook-form";
const Input = lazy(() => import("src/components/Input"));
import Heading from 'src/components/common/Heading';
import Styles from "./styles.module.scss";

const BusinessProfile = () => {

  const {
    register,
    handleSubmit,
    formState,
    formState: { errors },
  } = useForm({});


  const onSubmit = (body: object) => {
    let apiData = {
      ...body,
    };
  };


  return (
    <>
      <Container>
        <Row>
          <Col md={12}>
            <div className="businessProfileSetting-heading">
              <Heading label='Business Profile Setting' variant="heading1" />
            </div>
            <div className='mt-4'>
              <img fetchPriority="high" decoding="async"loading="lazy" src={adminImg} alt="new" />
            </div>
          </Col>
        </Row>
        <form onSubmit={handleSubmit(onSubmit)}>
          <Row>
            <Col md={12}>
              <div className={Styles.profilesettingform}>
                <div className="row">
                  <Col md={6} className={Styles.coltxt}>
                    <label>Name</label>
                    <Input
                      type="text"
                      placeholder="Business Name"
                      label="name"
                      register={register}
                      formState={formState}
                      errors={errors?.name?.type}
                      minLength={3}
                      required={false}
                    />
                  </Col>
                  <Col md={6} className={Styles.coltxt}>
                    <label>Email</label>
                    <Input
                      type="email"
                      placeholder="Youremail@gmail.com"
                      label="email"
                      disabled={true}
                      register={register}
                      formState={formState}
                      errors={errors?.email?.type}
                      required={false}
                    />
                  </Col>

                  <Col md={6} className={Styles.coltxt}>
                    <label>Website</label>
                    <Input
                      type="text"
                      placeholder="www.youtube.com"
                      label="website"
                      register={register}
                      formState={formState}
                      errors={errors?.website?.type}
                    />
                  </Col>

                  <Col md={6} className={Styles.coltxt}>
                    <label>Location</label>
                    <Input
                      type="text"
                      placeholder="location..."
                      label="address"
                      register={register}
                      formState={formState}
                      errors={errors?.address?.type}
                    />
                  </Col>
                  <Col md={12} className='mt-4'>
                    <Heading label='Social Link' variant="heading2" />
                  </Col>
                  <Col md={6} className={Styles.coltxt}>
                    <label>Facebook</label>
                    <Input
                      type="text"
                      placeholder="Profile.userher"
                      label="facebook_link"
                      register={register}
                      formState={formState}
                      errors={errors?.facebook_link?.type}
                    />
                  </Col>
                  <Col md={6} className={Styles.coltxt}>
                    <label>Twitter</label>
                    <Input
                      type="text"
                      placeholder="Profile.userher"
                      label="twitter_link"
                      register={register}
                      formState={formState}
                      errors={errors?.twitter_link?.type}
                    />
                  </Col>
                  <Col md={6} className={Styles.coltxt}>
                    <label>Instagram</label>
                    <Input
                      type="text"
                      placeholder="Profile.userher"
                      label="instagram_link"
                      register={register}
                      formState={formState}
                      errors={errors?.instagram_link?.type}
                    />
                  </Col>
                  <Col md={6} className={Styles.coltxt}>
                    <label>Linkdin</label>
                    <Input
                      type="text"
                      placeholder="Profile.userher"
                      label="linkedin_link"
                      register={register}
                      formState={formState}
                      errors={errors?.linkedin_link?.type}
                    />
                  </Col>
                </div>
              </div>
            </Col>
            <Col md={12} className={Styles.btn}>
              <div>
                <Button
                  type="button"
                  color="black"
                  variant="transparent"
                  label="Cancel"
                  size="smallBtn"
                />
                <Button
                  type="submit"
                  label="Save"
                  variant="filled"
                  color="secondary"
                  size="smallBtn"
                />
              </div>
            </Col>
          </Row>
        </form>
      </Container>
    </>
  );
};

export default BusinessProfile;
