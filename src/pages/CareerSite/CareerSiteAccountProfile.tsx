import { Row, Col, Container } from "react-bootstrap";
import { lazy, useEffect, useState } from "react";
import Button from 'src/components/common/Button'
import Heading from 'src/components/common/Heading';
const InputField = lazy(() => import("src/components/common/Form/InputField"));

import { IUser } from "src/types/auth";
import { ILocation } from "src/types/global";
import { useCareerSite } from "src/hooks/form/useCareerSite";
import { useAuth } from "src/hooks/useAuth";

const CareerSiteAccountProfile = () => {

    const { user } = useAuth();

  const [location, setLocation] = useState<ILocation>({
    type: "Point",
    coordinates: [0, 0],
    formattedAddress: "",
    street: "",
    zipcode: "",
    city: "",
    state: "",
    country: "",
  });

  const onSubmit = (data: IUser) => {

  };


  useEffect(() => {
    if (user?.location?.formattedAddress)
      setLocation(user?.location)
  }, [])

  const genderArr = [
    {
      label: "Male",
      value: "Male",
    },
    {
      label: "Female",
      value: "Female",
    },
    {
      label: "custom",
      value: "custom",
    },
  ];

  const {
    store: {
      accountDetails
    },
    form: {
      control,
      handleSubmit,
      watch,
    },
  } = useCareerSite(null)
  return (
    <>
      <Container>
        <Row>
          <Col md={9}>
            <Heading label="Edit Profile" />
            <form 
              >
              <Row>
                <Col md={6}>
                  <InputField control={control} type="text" name="accountName" label="Account Name" disabled={true} />
                </Col>
                <Col md={6}>
                  <InputField control={control} type="text" name="firstName" label="First Name" disabled={true} />
                </Col>
                <Col md={6}>
                  <InputField control={control} type="text" name="lastName" label="Last Name" disabled={true} />
                </Col>
                <Col md={6}>
                  <InputField control={control} type="text" name="email" label="Email" disabled={true} />
                </Col>
                <Col md={6}>
                  <InputField control={control} type="text" name="companyName" label="Company Name" disabled={true} />
                </Col>
                <Col md={12}>
                  <div className="text-right">
                    <Button
                      color="black"
                      variant="transparent"
                      label="Cancel"
                    />
                    <Button
                      label="Save"
                      variant="filled"
                      color="secondary"
                      type="submit"
                    />
                  </div>
                </Col>
              </Row>
            </form>
          </Col>
        </Row>
      </Container>
    </>
  );
};

export default CareerSiteAccountProfile;
