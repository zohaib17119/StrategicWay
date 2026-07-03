import { useEffect, useState } from "react";
import global from "src/global.module.scss";
import Styles from "./styles.module.scss";
import { useDispatch } from "react-redux"
import { AppDispatch } from "src/store";
import { TbEdit } from "react-icons/tb";
import { RxCross1 } from "react-icons/rx";
import { useNavigate, useSearchParams } from "react-router-dom";
import { handleCultureStrategy } from "src/store/apps/categories";
import ConfirmationModal from "src/components/Modals/ConfirmationModal";
import { usePersona } from "src/hooks/form/usePersona";
import { useConfiguration } from "src/hooks/useConfiguration";
import { uploadBrandLogoIfBlob } from "src/business/BrandCulture";
import { useBCS } from "src/hooks/form/useBCS";
import { FaPlus } from "react-icons/fa";
import { useGetAllCategoriesQuery } from "src/Services/RTK/CategoriesService";
import Heading from 'src/components/common/Heading';
import Button from 'src/components/common/Button'

function CustomerPersonaWidget(question) {

  const navigate = useNavigate()
  const dispatch = useDispatch<AppDispatch>()
  const { store: { cultureStrategy }, saveCultureStrategy } = useBCS()
  const { icon, title } = question.subcategory
  const { deletePersona } = usePersona()
  const [deleteModal, setDeleteModal] = useState(false)
  const [deletePersonaId, setDeletePersonaId] = useState(null)
  const personaList = question?.answers?.answer
  const [param, setParam] = useSearchParams()
  const { meta: jobTitleMeta } = useConfiguration("jobTitle")
  const Jobtitles = (Array.isArray(jobTitleMeta) ? jobTitleMeta : []).map((m: any) =>
    typeof m === "string" ? { _id: m, title: m } : { _id: m?.id ?? m?._id, title: m?.name ?? m?.title ?? m?.value }
  )
  const [submitB2BLoading, setSubmitB2BLoading] = useState(false)
  const [submitB2CLoading, setSubmitB2CLoading] = useState(false)

  let facing = param.get("facing") || "EMPLOYEE"
  const { refetch } = useGetAllCategoriesQuery({ facing: facing }, { refetchOnMountOrArgChange: false, })

  useEffect(() => {
    dispatch(handleCultureStrategy({
      question: question?._id,
      answer: personaList?.map((el) => el?._id),
      facing: facing,
      type: question.type
    }))
  }, [])

  const handleDelete = (id) => {
    setDeletePersonaId(id)
    setDeleteModal(true)
  }

  const proceedFolderInTrash = async () => {
    await deletePersona({ deletePersonaId, questionId: question?._id })
    setDeleteModal(false)
    setDeletePersonaId(null)
    await refetch()
  }
  return (
    <>
      <div className={Styles.BrandAuditBox}>
        <div className={Styles.BrandAuditImage}>
          <img fetchPriority="high" decoding="async"loading="lazy" src={icon} alt="Question" className={global.fullImg} />
        </div>
        <div className={Styles.BrandAuditText}>
          <div className={`${Styles.BrandAuditHeadingBox}`}>
            <Heading label={title} color="dullBlack" />
          </div>
          <div className={Styles.Question}>
            <p>{question?.question}</p>
          </div>
        </div>
      </div>


      <div className={`${Styles.PersonaAnswerBoxMainWrapper} `}>
        {personaList?.length ? personaList?.map((data, index) => {
          return (
            <>
              <div className={Styles.PersonaAnswerBoxMain}>
                <div className={Styles.AnswerHeadingMainWrapper}>
                  <div className={Styles.AnswerHeading}>Persona {index + 1}: {data?.title}</div>
                  <div className={Styles.ActionButtonMain}>
                    <div><TbEdit onClick={() => {
                      if (data?.type === "B2B") {
                        navigate(`/brand-culture-strategy/create-b2b-persona?questionId=${question?._id}&personaId=${data?._id}`)
                      } else {
                        navigate(`/brand-culture-strategy/create-b2c-persona?questionId=${question?._id}&personaId=${data?._id}`)
                      }
                    }
                    } /></div>
                    <div><RxCross1 onClick={() => { handleDelete(data?._id) }} /></div>
                  </div>
                </div>
                <div className={Styles.AnswerSubHeading}>{data?.type === "B2B" ? "Business to Business" : "Business to Consumer"}</div>
                <div className={Styles.PersonaDetailMainWrapper}>
                  <div className={Styles.PersonaDetail}>
                    <div className={Styles.PersonaDetailQuestion}>Age</div>
                    <div className={Styles.PersonaDetailAnswer}>{data?.meta?.generation?.value}</div>
                  </div>
                  <div className={Styles.PersonaDetail}>
                    <div className={Styles.PersonaDetailQuestion}>Occupation</div>
                    <div className={Styles.PersonaDetailAnswer}>{Jobtitles?.filter(job => (data?.jobTitles ?? data?.jobTitleIds)?.includes(job._id))?.map(job => job?.title)?.join(", ")}
                    </div>
                  </div>
                  <div className={Styles.PersonaDetail}>
                    <div className={Styles.PersonaDetailQuestion}>Location</div>
                    <div className={Styles.PersonaDetailAnswer}>{data?.meta?.location?.country}</div>
                  </div>
                </div>
              </div>
            </>
          )
        })
          : <div className={Styles.NotFound}>No Persona Found...</div>}
        <div className={Styles.ButtonBoxMainWrapper}>
          <Button
            label="New B2B Persona"
            variant="filled"
            color="secondary"
            isLoading={submitB2BLoading}
            onClick={async () => {
              setSubmitB2BLoading(true)
              let finalCultureStrategy = await uploadBrandLogoIfBlob(cultureStrategy)
              await saveCultureStrategy({ cultureStrategy: finalCultureStrategy, facing: "CUSTOMER" }, false)
              setSubmitB2BLoading(false)
              navigate(`/brand-culture-strategy/create-b2b-persona?questionId=${question?._id}`)
            }}
            prefixicon={<FaPlus />}
            customClasses='f16 brandBtn'
          />
          <Button
            label="New B2C Persona"
            variant="filled"
            color="secondary"
            isLoading={submitB2CLoading}
            onClick={async () => {
              setSubmitB2CLoading(true)
              let finalCultureStrategy = await uploadBrandLogoIfBlob(cultureStrategy)
              await saveCultureStrategy({ cultureStrategy: finalCultureStrategy, facing: "CUSTOMER" }, false)
              setSubmitB2CLoading(false)
              navigate(`/brand-culture-strategy/create-b2c-persona?questionId=${question?._id}`)
            }}
            prefixicon={<FaPlus />}
            customClasses='f16'
          />
        </div>
      </div>
      <ConfirmationModal
        show={deleteModal}
        onHide={() => setDeleteModal(false)}
        okLabel={"YES"}
        cancelLabel={"NO"}
        title={"Confirmation!"}
        confirmation={"Are you sure you want to delete this Persona?"}
        cancel={() => setDeleteModal(false)}
        proceed={proceedFolderInTrash}
      />
    </>

  );
}

export default CustomerPersonaWidget;