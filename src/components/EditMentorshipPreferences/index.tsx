import Styles from "./styles.module.scss";
import { useState } from "react";
import { Modal } from "react-bootstrap";
import Heading from "../common/Heading";
import Button from "../common/Button";
import ProfileServices from "src/Services/profile.service";
import { useAuth } from "src/hooks/useAuth";
import { useMentorship } from "src/hooks/form/useMentorship";
import { Checkbox } from "../common/Checkbox";
import { BsPencilSquare } from "react-icons/bs";
import { toast } from "react-toastify";
import { useBCS } from "src/hooks/form/useBCS";
import { modifyCategoriesDataForMentorShipMap } from "src/business/BrandCulture";
import HandleWidget from "src/pages/Admin/BrandCultureStrategyAdmin/HandleWidgets";
import { useGetCategoriesQuery } from "src/Services/RTK/CategoriesService";


const EditMentorshipPreferences = (props: { show: boolean; setShow: (boolean) => void; bio?: string; openToMentorship: boolean; }) => {

  const { permission, user, VerifyToken } = useAuth();
  const { data: categories = [] } = useGetCategoriesQuery({ isAdmin: !!permission?.BCSAdmin },{ refetchOnMountOrArgChange: false });
  const [bio, setBio] = useState(() => props.bio);
  const [showEditBio, setShowEditBio] = useState(false);
  const handleShowEditBio = () => setShowEditBio(true);
  const handleHideEditBio = () => {
    setShowEditBio(false)
    ProfileServices.updatebio({ bio: bio }).then(() => {
      toast.success("Bio Updated Successfully")
      VerifyToken()
    })
  };
  const { store: { cultureStrategy }, saveUserCultureStrategy } = useBCS()
  const handleClose = () => props.setShow(false);
  const { updateMentorshipPreference } = useMentorship()

  const onSubmit = async () => {
    await saveUserCultureStrategy({ cultureStrategy, facing: null })
  }

  return (
    <Modal
      show={props.show}
      onHide={handleClose}
      contentClassName={`rounded-5 ${Styles.modal}`}
      centered
    >
      <Modal.Header closeButton className={`p-0`}>
        <Modal.Title>
          <Heading label="Edit Mentorship Preferences" variant="heading3" />
        </Modal.Title>
      </Modal.Header>
      <hr className={Styles.menHR} />

      <Modal.Body className={`${Styles.modalBodyMain} p-0`}>
        <Heading label="Mentorship Status" variant="heading4" />
        <div className="mt-4">
          <Checkbox
            label="I'm Open to Mentorship"
            id="OpenToMentorship"
            value="OpenToMentorship"
            onChange={
              (e) => {
                updateMentorshipPreference({
                  isLookingForMentorship: user?.mentorship?.isLookingForMentorship ?? false,
                  isOpenToMentorship: !user?.mentorship?.isOpenToMentorship
                })
              }
            }
            defaultChecked={user?.mentorship?.isOpenToMentorship}
          />
          <Checkbox
            label="I'm seeking a Mentor"
            id="seekingMentor"
            value="seekingMentor"
            onChange={(e) => {
              updateMentorshipPreference({
                isLookingForMentorship: !user?.mentorship?.isLookingForMentorship,
                isOpenToMentorship: user?.mentorship?.isOpenToMentorship
              })
            }}
            defaultChecked={user?.mentorship?.isLookingForMentorship}
          />
        </div>
        <hr className={Styles.menHR} />

        <div className="dflexCenter justify-content-between my-2 p-0">
          <Heading label="Bio" variant="heading4" />
          {
            showEditBio ?
              <Button label='Save' type="button" onClick={handleHideEditBio} variant='transparent' color='primary' size='smallBtn' customClasses="m-0" />
              :
              <span className='c-primary f24' onClick={handleShowEditBio}>
                <BsPencilSquare className='c-primary' />
              </span>
          }
        </div>
        {
          showEditBio ?
            <textarea
              value={bio || user?.bio}
              onChange={(e) => setBio(e.target.value)}
              className={`${Styles.bioInp} graphik-reg`}
            />
            :
            <p className="f16 graphik-reg">{bio || user?.bio}</p>
        }
        <hr className={Styles.menHR} />
        <Heading label="Professional Skills" variant="heading4" />

        {modifyCategoriesDataForMentorShipMap(categories)?.map((category) => {
          return (
            <div>
              {category.subCategories.map((subCategory) => {
                return <HandleWidget question={subCategory.questions} />
              })}
            </div>
          )
        })}

        <Button onClick={onSubmit} label="Submit" size="smallBtn" />
      </Modal.Body>
    </Modal>
  )
}


export default EditMentorshipPreferences;