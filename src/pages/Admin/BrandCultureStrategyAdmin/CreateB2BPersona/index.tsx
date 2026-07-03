import { useEffect, useState } from 'react'
import Styles from "./styles.module.scss"
import Heading from 'src/components/common/Heading';
import { Col, Row } from 'react-bootstrap';
import { useForm } from 'react-hook-form';
import { useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import SelectOne from 'src/components/common/Form/SelectOne';
import PersonaInfo from 'src/components/PersonaInfo';
import { companySize, educationLevel, Generations, Revenue } from 'src/constants/B2BPersonaStaticData';
import { ILocation } from 'src/types/global';
import ControlledLocationField from 'src/components/common/Form/ControlledLocationFIeld';
import { usePersona } from 'src/hooks/form/usePersona';
import AddableInput from 'src/utils/HookFormAddableInput';
import { createFinalObject } from 'src/utils/B2BPersonSubmitObject';
import { toast } from 'react-toastify';
import SelectCustom from 'src/components/common/Form/SelectCustom';
import B2BDropdownAddModal from 'src/components/Modals/B2BDropdownsOptionsAddModal';
import { B2BExampleData } from 'src/constants/PersonaExampleData';
import { useRobiAi } from 'src/hooks/useRobiAi';
import { useConfiguration } from 'src/hooks/useConfiguration';
import { useDispatch } from 'react-redux';
import { AppDispatch } from 'src/store';
import { addConfigurationMeta, fetchAllConfigurationMeta, updateConfigurationMetaById } from 'src/store/apps/global';

import Button from 'src/components/common/Button'
const blueCircle = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/icons for later delete/Blue Circle.png"
const TickBlueCircle = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/icons for later delete/Blue Circle Tick.png"

// Normalize configuration meta to option shape for dropdowns (API: { id, name, value })
const toOption = (m: any, labelKey: 'name' | 'title' = 'name') => {
  if (typeof m === 'string') return { _id: m, name: m, title: m, label: m };
  const id = m?.id ?? m?._id;
  const label = m?.[labelKey] ?? m?.name ?? m?.title ?? m?.value ?? '';
  return { _id: id, name: label, title: label, label };
};
const normalizeIndustryOptions = (meta: any[]) => (meta || []).map((m: any) => toOption(m, 'name'));
const normalizeChannelOptions = (meta: any[]) => (meta || []).map((m: any) => toOption(m, 'name'));
const normalizeJobTitleOptions = (meta: any[]) => (meta || []).map((m: any) => toOption(m, 'name'));

const CreateB2BPersona = () => {
  const navigate = useNavigate()
  const dispatch = useDispatch<AppDispatch>()
  const [params] = useSearchParams();
  const questionId = params.get("questionId");
  const personaId = params.get("personaId");
  const { store: { status, persona }, savePersona, getPersonaDetail, updatePersona } = usePersona()
  const { meta: industryMeta, _id: industryConfigId } = useConfiguration('industries')
  const { meta: channelMeta, _id: channelConfigId } = useConfiguration('channels')
  const { meta: jobTitlesMeta, _id: jobTitleConfigId } = useConfiguration('jobTitle')
  const industries = normalizeIndustryOptions(Array.isArray(industryMeta) ? industryMeta : [])
  const channels = normalizeChannelOptions(Array.isArray(channelMeta) ? channelMeta : [])
  const jobTitles = normalizeJobTitleOptions(Array.isArray(jobTitlesMeta) ? jobTitlesMeta : [])
  const { control, setValue, watch, } = useForm({
    mode: "onChange",
  });
  const locationInpVal = watch("location");
  const { vapi } = useRobiAi();

  const [FormValues, setFormValues] = useState({
    personaTitle: "",
    companySize: { _id: "", value: "", title: "", label: "" },
    revenue: { _id: "", value: "", title: "", label: "" },
    generation: { _id: "", value: "", title: "", label: "" },
    educationLevel: { _id: "", value: "", title: "", label: "" },
    industry: [],
    jobTitles: [],
    channel: [],
    purchasingHabits: [""],
    decisionMakingProcess: [""],
    productUsage: [""],
    challenges: [""],
    goals: [""],
    keyMessages: [""],
    valueProposition: "",
    toneAndStyle: "",
  })

  const routerLocation = useLocation();
  const robiData = routerLocation.state;

  useEffect(() => {
    if(robiData) {
      setValue("location", robiData?.["location"] ?? "")
      setLocation(prev => {
        return {
          ...prev,
          country: robiData?.["location"]
        }
      })
      setFormValues((prev) => {
        return {
          ...prev,
          personaTitle: robiData?.["personaName"] ?? "",
          toneAndStyle: robiData?.["toneandStyle"] ?? "",
          valueProposition: robiData?.["valueProposition"] ?? "",
          industry: robiData?.["industry"]?.length > 0
            ? robiData?.["industry"]?.map(val => ({
               _id: val?.id || "1",
                label: val?.name,
                title: val?.name,
               }))
            : [],
          revenue: {
            _id: "1",
            label: robiData?.["revenue"] ?? "",
            value: robiData?.["revenue"] ?? "",
            title: robiData?.["revenue"] ?? "",
          },
          companySize: {
            _id: "1",
            label: robiData?.["companySize"] ?? "",
            value: robiData?.["companySize"] ?? "",
            title: robiData?.["companySize"] ?? "",
          },
          generation: {
            _id: "1",
            label: robiData?.["generation"] ?? "",
            value: robiData?.["generation"] ?? "",
            title: robiData?.["generation"] ?? "",
          },
          educationLevel: {
            _id: "1",
            label: robiData?.["education"] ?? "",
            value: robiData?.["education"] ?? "",
            title: robiData?.["education"] ?? "",
          },
          challenges: robiData?.["challenges"]?.length > 0
            ? robiData?.["challenges"]
            : [""],
          jobTitles: robiData?.["jobTitles"]?.length > 0
            ? robiData?.["jobTitles"]?.map(val => ({
                _id: val?.id || "1",
                label: val?.title,
                value: val?.title,
                title: val?.title,
              }))
            : [],
            channel: robiData?.["channels"]?.length > 0
            ? robiData?.["channels"]?.map(val => ({
                _id: val?.id || "1",
                label: val?.title,
                value: val?.title,
                title: val?.title,
              }))
            : [],
          purchasingHabits: robiData?.["purchasingHabits"]?.length > 0
            ? robiData?.["purchasingHabits"]
            : [""],
          decisionMakingProcess: robiData?.["decisionmakingProcess"]?.length > 0
            ? robiData?.["decisionmakingProcess"]
            : [""],
          productUsage: robiData?.["productUsage"]?.length > 0
            ? robiData?.["productUsage"]
            : [""],
          goals: robiData?.["goals"]?.length > 0
            ? robiData?.["goals"]
            : [""],
          keyMessages: robiData?.["keyMessages"]?.length > 0
            ? robiData?.["keyMessages"]
            : [""],
        };
      });
    }
  }, [])
  
  
  // DropDown List And Search States
  const [IndustrySearch, setIndustrySearch] = useState("")
  const [ChannelSearch, setChannelSearch] = useState("")
  const [JobTitleSearch, setJobTitleSearch] = useState("")

  // Modal States
  const [IndustryModal, setIndustryModal] = useState(false)
  const [ChannelModal, setChannelModal] = useState(false)
  const [JobTitlesModal, setJobTitlesModal] = useState(false)
  const [createLoading, setCreateLoading] = useState(false)

  const getDetailsByName = (title: string) => {
    const detailsItem = B2BExampleData.find((item) => item.name === title);
    if (detailsItem?.data?.length > 2) {
      return detailsItem?.data?.slice(0, 2) + ",..";
    }
    else {
      return detailsItem?.data;
    }
  }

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

  const handleFieldChange = (field, newValues) => {
    setFormValues((prevState) => ({ ...prevState, [field]: newValues, }));
  };

  const HandleIndustryChange = (e) => {
    const value = e.target.value
    setIndustrySearch(value)
  }

  const HandleChannelChange = (e) => {
    const value = e.target.value
    setChannelSearch(value)
  }

  const HandleJobTitleChange = (e) => {
    const value = e.target.value
    setJobTitleSearch(value)
  }

  const personaIndustryIds = persona?.industries ?? persona?.industryIds ?? []
  const personaChannelIds = persona?.channels ?? persona?.channelIds ?? []
  const personaJobTitleIds = persona?.jobTitles ?? persona?.jobTitleIds ?? []

  const CheckForSelectedIndustries = () => {
    const SelectedIndustries = industries?.map((industry: any) => {
      if (!personaIndustryIds?.includes(industry?._id)) return
      return {
        _id: industry?._id,
        value: industry?._id,
        label: industry?.name
      };
    })?.filter((item: any) => item != undefined)
    return SelectedIndustries
  }

  const CheckForSelectedChannel = () => {
    const SelectedChannels = channels?.map((channel: any) => {
      if (!personaChannelIds?.includes(channel?._id)) return
      return {
        _id: channel?._id,
        value: channel?._id,
        label: channel?.name
      };
    })?.filter((item: any) => item != undefined)
    return SelectedChannels
  }

  const CheckForSelectedJobTitles = () => {
    const SelectedJobTitles = jobTitles?.map((jobTitle: any) => {
      if (!personaJobTitleIds?.includes(jobTitle?._id)) return
      return {
        _id: jobTitle?._id,
        value: jobTitle?._id,
        label: jobTitle?.name
      };
    })?.filter((item: any) => item != undefined)
    return SelectedJobTitles
  }

  const SubmitPersonaForm = async () => {
    if (!FormValues?.personaTitle) return toast.error("Persona Name Required")
    if (!FormValues?.jobTitles?.length) return toast.error("Job Title Required")
    if (!FormValues?.generation.value) return toast.error("Please Select Generation")
    if (!location?.country.length) return toast.error("Location Required")
    const finalObject = createFinalObject(FormValues, location, questionId, personaId);
    if (personaId) {
      await updatePersona(finalObject, personaId, "/brand-culture-strategy?facing=CUSTOMER",)
    }
    else {
      await savePersona(finalObject, "/brand-culture-strategy?facing=CUSTOMER").then(() => {
        if (vapi && robiData && Object.keys(robiData).length > 0) {
            vapi.say(`The persona has been successfully created. 
              Please proceed to select the goals, followed by choosing campaigns, activations, and tactics to 
              customize your recommendations based on your organizational requirements.`);
        }
      })
    }
    setFormValues({
      personaTitle: "",
      companySize: { _id: "", value: "", title: "", label: "" },
      revenue: { _id: "", value: "", title: "", label: "" },
      generation: { _id: "", value: "", title: "", label: "" },
      educationLevel: { _id: "", value: "", title: "", label: "" },
      industry: [],
      jobTitles: [],
      channel: [],
      purchasingHabits: [""],
      decisionMakingProcess: [""],
      productUsage: [""],
      challenges: [""],
      goals: [""],
      keyMessages: [""],
      valueProposition: "",
      toneAndStyle: "",
    })
  }

  const toMetaString = (label: string) => label.trim();
  const normalizeMetaForSave = (meta: any[]) =>
    (meta || [])
      .map((item: any) => {
        if (typeof item === 'string') return item.trim();
        return (item?.name ?? item?.title ?? item?.value ?? '').trim();
      })
      .filter(Boolean);

  const HandleAddNewIndustry = async () => {
    if (!IndustrySearch?.trim()) return
    setCreateLoading(true)
    const currentMeta = normalizeMetaForSave(Array.isArray(industryMeta) ? industryMeta : [])
    const newItem = toMetaString(IndustrySearch)
    const newMeta = [...currentMeta, newItem]
    try {
      if (industryConfigId) {
        await dispatch(updateConfigurationMetaById({ id: industryConfigId, data: { meta: newMeta } })).unwrap()
      } else {
        await dispatch(addConfigurationMeta({ identifier: 'industries', meta: newMeta })).unwrap()
      }
      setIndustryModal(false)
      setIndustrySearch('')
    } finally {
      setCreateLoading(false)
    }
  }

  const HandleAddNewChannel = async () => {
    if (!ChannelSearch?.trim()) return
    setCreateLoading(true)
    const currentMeta = normalizeMetaForSave(Array.isArray(channelMeta) ? channelMeta : [])
    const newItem = toMetaString(ChannelSearch)
    const newMeta = [...currentMeta, newItem]
    try {
      if (channelConfigId) {
        await dispatch(updateConfigurationMetaById({ id: channelConfigId, data: { meta: newMeta } })).unwrap()
      } else {
        await dispatch(addConfigurationMeta({ identifier: 'channels', meta: newMeta })).unwrap()
      }
      setChannelModal(false)
      setChannelSearch('')
    } finally {
      setCreateLoading(false)
    }
  }

  const HandleAddNewJobTitle = async () => {
    if (!JobTitleSearch?.trim()) return
    setCreateLoading(true)
    const currentMeta = normalizeMetaForSave(Array.isArray(jobTitlesMeta) ? jobTitlesMeta : [])
    const newItem = toMetaString(JobTitleSearch)
    const newMeta = [...currentMeta, newItem]
    try {
      if (jobTitleConfigId) {
        await dispatch(updateConfigurationMetaById({ id: jobTitleConfigId, data: { meta: newMeta } })).unwrap()
      } else {
        await dispatch(addConfigurationMeta({ identifier: 'jobTitle', meta: newMeta })).unwrap()
      }
      setJobTitlesModal(false)
      setJobTitleSearch('')
    } finally {
      setCreateLoading(false)
    }
  }

  useEffect(() => {
    if (!industryMeta && !channelMeta && !jobTitlesMeta) {
      dispatch(fetchAllConfigurationMeta('getConfig'))
    }
  }, []);

  useEffect(() => {
    if (!personaId) return
    getPersonaDetail(personaId)
  }, [personaId])

  useEffect(() => {
    if (personaId && industries && channels && jobTitles && Object?.keys(persona)?.length) {
      const filteredData = {
        personaTitle: persona.title || "",
        companySize: persona.meta.companySize || { _id: "", value: "", title: "", label: "" },
        revenue: persona.meta.revenue || { _id: "", value: "", title: "", label: "" },
        generation: persona.meta.generation || { _id: "", value: "", title: "", label: "" },
        educationLevel: persona.meta.educationLevel || { _id: "", value: "", title: "", label: "" },
        jobTitles: CheckForSelectedJobTitles(),
        channel: CheckForSelectedChannel(),
        industry: CheckForSelectedIndustries(),
        purchasingHabits: persona.meta.purchasingHabits || [""],
        decisionMakingProcess: persona.meta.decisionMakingProcess || [""],
        productUsage: persona.meta.productUsage || [""],
        challenges: persona.meta.challenges || [""],
        goals: persona.meta.goals || [""],
        keyMessages: persona.meta.keyMessages || [""],
        valueProposition: persona.meta.valueProposition || "",
        toneAndStyle: persona.meta.toneAndStyle || "",
      };
      setLocation(persona?.meta?.location)
      setFormValues(filteredData)
    }
  }, [persona, personaId, industries, channels, jobTitles])

  const FirmographicSection = FormValues?.industry?.length > 0 && FormValues?.companySize?.title?.length > 1 && FormValues?.revenue?.title?.length > 1 && location?.country?.length > 1
  const DemographicSection = FormValues?.generation.title?.length > 1 && FormValues?.educationLevel?.title?.length > 1 && FormValues?.jobTitles?.length > 0
  const BehavioralSection = FormValues?.purchasingHabits[0]?.length > 1 && FormValues?.decisionMakingProcess[0]?.length > 1 && FormValues?.productUsage[0]?.length > 1
  const DetailedSection = FormValues?.challenges[0]?.length > 1 && FormValues?.goals[0]?.length > 1
  const ChannelsSection = FormValues?.channel?.length > 0
  const MessagingSection = FormValues?.keyMessages[0]?.length > 1 && FormValues?.valueProposition?.length > 1 && FormValues?.toneAndStyle?.length > 1

  return (
    <>
      <div className='mt-3 mb-1'>
        <Heading label={"B2B Persona Development"} variant="heading1" className="graph" />
      </div>
      <div className={Styles.MainWrapper}>
        <div className='w-75 mx-3'>
          <div className="f20 graphik-reg">Persona Name</div>
          <input className={Styles.RegularInput} type="text" value={FormValues.personaTitle} name="personaTitle" onChange={(e) => setFormValues({ ...FormValues, [e.target.name]: e.target.value })} />
        </div>
        <div className={Styles.RightLine}>
          <div className={`${Styles.PlanMainWrapper} mt-4`}>
           
            <div className={Styles.SubHeadingMain}>
              <Heading label={"Firmographic Segmentation"} variant="heading2" className='f20' />
            </div>
             <div className={Styles.CircleImageMain}>
              <img fetchPriority="high" decoding="async"src={FirmographicSection ? TickBlueCircle : blueCircle} alt="headingImg" />
            </div>
          </div>

          <div className={Styles.InputsFormMainWrapper}>
            <Row className="p-0 m-0">

              <Col className={`mt-2 m-0`} xl={6} lg={12}>
                <div className='d-flex justify-content-between align-items-center my-1'>
                  <div className="f16 graphik-reg">Industry</div>
                  <PersonaInfo detailsInfo={getDetailsByName("Industry")} />
                </div>
                <div>
                  <SelectCustom
                    multiple
                    value={FormValues?.industry}
                    options={industries || []}
                    onChange={(e) => setFormValues({ ...FormValues, "industry": e })}
                    variant="squared"
                    placeholder={"Industry"}
                    personaMultipleSelect={true}
                    customClass="addJobSelectFields_rim selectGoals_rim"
                    showModal={() => setIndustryModal(true)}
                  />
                </div>

              </Col>

              <Col className={` m-0`} xl={6} lg={12}>
                <div className='d-flex justify-content-between align-items-center py-2 my-1'>
                  <div className="f16 graphik-reg">Company Size</div>
                  <PersonaInfo
                    detailsInfo={getDetailsByName("CompanySize")}
                  />
                </div>
                <SelectOne
                  value={FormValues?.companySize}
                  options={companySize}
                  onChange={(e) => setFormValues({ ...FormValues, "companySize": e })}
                  placeholder="Select"
                  variant="squared"
                  customClasses="B2BSelectPlacholder"
                />
              </Col>

              <Col className={`mt-2 m-0`} xl={6} lg={12}>
                <div className='d-flex justify-content-between align-items-center my-1'>
                  <div className="f16 graphik-reg">Location</div>
                  <PersonaInfo detailsInfo={getDetailsByName("Location")} />
                </div>
                <ControlledLocationField
                  locationObj={location}
                  setLocationObj={setLocation}
                  control={control}
                  name="location"
                  value={locationInpVal}
                  setValue={setValue}
                  showLabel={false}
                />
              </Col>

              <Col className={` m-0`} xl={6} lg={12}>
                <div className='d-flex justify-content-between align-items-center py-2 my-1'>
                  <div className="f16 graphik-reg">Revenue</div>
                  <PersonaInfo detailsInfo={getDetailsByName("Revenue")} />
                </div>
                {Revenue?.length ?
                  <SelectOne
                    value={FormValues?.revenue}
                    options={Revenue}
                    onChange={(e) => setFormValues({ ...FormValues, "revenue": e })}
                    placeholder="Select"
                    variant="squared"
                    customClasses="B2BSelectPlacholder"
                  />
                  : null}
              </Col>
            </Row>
          </div>

          <div className={Styles.PlanMainWrapper}>
          
            <div className={Styles.SubHeadingMain}>
              <Heading label={"Demographic Segmentation of Decision Makers"} variant="heading2" className='f20' />
            </div>
              <div className={Styles.CircleImageMain}>
              <img fetchPriority="high" decoding="async"src={DemographicSection ? TickBlueCircle : blueCircle} alt="headingImg" />
            </div>
          </div>
          <div className={Styles.InputsFormMainWrapper}>
            <Row className="p-0 m-0">
              <Col className={`mt-2 m-0`} xl={6} lg={12}>
                <div className='d-flex justify-content-between align-items-center my-1'>
                  <div className="f16 graphik-reg">Generation</div>
                  <PersonaInfo detailsInfo={getDetailsByName("Generation")} />
                </div>
                {Generations?.length ?
                  <SelectOne
                    value={FormValues?.generation}
                    options={Generations}
                    onChange={(e) => setFormValues({ ...FormValues, "generation": e })}
                    placeholder="Select"
                    variant="squared"
                    customClasses="B2BSelectPlacholder"
                  />
                  : null}
              </Col>

              <Col className={`mt-2 m-0`} xl={6} lg={12}>
                <div className='d-flex justify-content-between align-items-center my-1'>
                  <div className="f16 graphik-reg">Education</div>
                  <PersonaInfo detailsInfo={getDetailsByName("EducationLevel")} />
                </div>
                {educationLevel?.length ?
                  <SelectOne
                    value={FormValues?.educationLevel}
                    options={educationLevel}
                    onChange={(e) => setFormValues({ ...FormValues, "educationLevel": e })}
                    placeholder="Select"
                    variant="squared"
                    customClasses="B2BSelectPlacholder"
                  />
                  : null}
              </Col>

              <Col className={`mt-2 m-0`} sm={12}>
                <div className='d-flex justify-content-between align-items-center my-1'>
                  <div className="f16 graphik-reg">Job Titles</div>
                  <PersonaInfo detailsInfo={getDetailsByName("JobTitles")} />
                </div>
                <SelectCustom
                  multiple
                  value={FormValues?.jobTitles}
                  options={jobTitles || []}
                  onChange={(e) => setFormValues({ ...FormValues, "jobTitles": e })}
                  variant="squared"
                  placeholder={"Job Titles"}
                  addable={false}
                  personaMultipleSelect={true}
                  customClass="addJobSelectFields_rim selectGoals_rim"
                  showModal={() => setJobTitlesModal(true)}
                />
              </Col>
            </Row>
          </div>

          <div className={Styles.PlanMainWrapper}>
           
            <div className={Styles.SubHeadingMain}>
              <Heading label={"Behavioral Segmentation"} variant="heading2" className='f20' />
            </div>
             <div className={Styles.CircleImageMain}>
              <img fetchPriority="high" decoding="async"src={BehavioralSection ? TickBlueCircle : blueCircle} alt="headingImg" />
            </div>
          </div>

          <div className={Styles.InputsFormMainWrapper}>
            <Row className="p-0 m-0">
              <Col className={`mt-2 m-0`} sm={12}>
                <div className='d-flex justify-content-between align-items-center'>
                  <div className="f16 graphik-reg">Purchasing Habits</div>
                  <PersonaInfo detailsInfo={getDetailsByName("PurchasingHabits")} />
                </div>
                <AddableInput
                  values={FormValues?.purchasingHabits}
                  Styles={Styles}
                  name="purchasingHabits"
                  onChange={(newValues) => handleFieldChange("purchasingHabits", newValues)}
                />
              </Col>

              <Col className={`mt-2 m-0`} sm={12}>
                <div className='d-flex justify-content-between align-items-center'>
                  <div className="f16 graphik-reg">Decision-Making Process</div>
                  <PersonaInfo detailsInfo={getDetailsByName("DecisionMakingProcess")} />
                </div>
                <AddableInput
                  values={FormValues.decisionMakingProcess}
                  Styles={Styles}
                  name="decisionMakingProcess"
                  onChange={(newValues) => handleFieldChange("decisionMakingProcess", newValues)}
                />
              </Col>
              <Col className={`mt-2 m-0`} sm={12}>
                <div className='d-flex justify-content-between align-items-center'>
                  <div className="f16 graphik-reg">Product Usage</div>
                  <PersonaInfo detailsInfo={getDetailsByName("ProductUsage")} />
                </div>
                <AddableInput
                  values={FormValues.productUsage}
                  Styles={Styles}
                  name="productUsage"
                  onChange={(newValues) => handleFieldChange("productUsage", newValues)}
                />
              </Col>
            </Row>
          </div>

          <div className={Styles.PlanMainWrapper}>
           
            <div className={Styles.SubHeadingMain}>
              <Heading label={"Detailed Profile"} variant="heading2" className='f20' />
            </div>
             <div className={Styles.CircleImageMain}>
              <img fetchPriority="high" decoding="async"src={DetailedSection ? TickBlueCircle : blueCircle} alt="headingImg" />
            </div>
          </div>
          <div className={Styles.InputsFormMainWrapper}>
            <Row className="p-0 m-0">
              <Col className={`mt-2 m-0`} sm={12}>
                <div className='d-flex justify-content-between align-items-center '>
                  <div className="f16 graphik-reg">Challenges</div>
                  <PersonaInfo detailsInfo={getDetailsByName("Challenges")} />
                </div>
                <AddableInput
                  values={FormValues.challenges}
                  Styles={Styles}
                  name="challenges"
                  onChange={(newValues) => handleFieldChange("challenges", newValues)}
                />
              </Col>
              <Col className={`mt-2 m-0`} sm={12}>
                <div className='d-flex justify-content-between align-items-center'>
                  <div className="f16 graphik-reg">Goals</div>
                  <PersonaInfo detailsInfo={getDetailsByName("Goals")} />
                </div>
                <AddableInput
                  values={FormValues.goals}
                  Styles={Styles}
                  name="goals"
                  onChange={(newValues) => handleFieldChange("goals", newValues)}
                />
              </Col>
            </Row>
          </div>

          <div className={Styles.PlanMainWrapper}>
           
            <div className={Styles.SubHeadingMain}>
              <Heading label={"Preferred Channels"} variant="heading2" className='f20' />
            </div>
             <div className={Styles.CircleImageMain}>
              <img fetchPriority="high" decoding="async"src={ChannelsSection ? TickBlueCircle : blueCircle} alt="headingImg" />
            </div>
          </div>
          <div className={Styles.InputsFormMainWrapper}>
            <Row className="p-0 m-0">
              <Col className={`mt-2 m-0`} md={12}>
                <div className='d-flex justify-content-between align-items-center my-1'>
                  <div className="f16 graphik-reg">Channels</div>
                  <PersonaInfo detailsInfo={getDetailsByName("Channels")} />
                </div>
                <SelectCustom
                  multiple
                  value={FormValues?.channel}
                  options={channels || []}
                  onChange={(e) => setFormValues({ ...FormValues, "channel": e })}
                  variant="squared"
                  placeholder={"Channel"}
                  addable={false}
                  personaMultipleSelect={true}
                  customClass="addJobSelectFields_rim selectGoals_rim"
                  showModal={() => setChannelModal(true)}
                />
              </Col>
            </Row>
          </div>

          <div className={Styles.PlanMainWrapper}>
           
            <div className={Styles.SubHeadingMain}>
              <Heading label={"Messaging Strategy"} variant="heading2" className='f20' />
            </div>
             <div className={Styles.CircleImageMain}>
              <img fetchPriority="high" decoding="async"src={MessagingSection ? TickBlueCircle : blueCircle} alt="headingImg" />
            </div>
          </div>
          <div className={Styles.InputsFormMainWrapper}>
            <Row className="p-0 m-0">
              <Col className={`mt-2 m-0`} sm={12}>
                <div className='d-flex justify-content-between align-items-center'>
                  <div className="f16 graphik-reg">Key Messages</div>
                  <PersonaInfo detailsInfo={getDetailsByName("KeyMessages")} />
                </div>
                <AddableInput
                  values={FormValues.keyMessages}
                  Styles={Styles}
                  name="keyMessages"
                  onChange={(newValues) => handleFieldChange("keyMessages", newValues)}
                />
              </Col>

              <Col className={`mt-2 m-0`} sm={12}>
                <div className='d-flex justify-content-between align-items-center my-1'>
                  <div className="f16 graphik-reg">Value Proposition</div>
                  <PersonaInfo detailsInfo={getDetailsByName("Values")} />
                </div>
                <input className={Styles.RegularInput} type="text" value={FormValues.valueProposition} name="valueProposition" onChange={(e) => setFormValues({ ...FormValues, [e.target.name]: e.target.value })} />
              </Col>

              <Col className={`mt-2 m-0`} sm={12}>
                <div className='d-flex justify-content-between align-items-center my-1'>
                  <div className="f16 graphik-reg">Tone And Style</div>
                  <PersonaInfo detailsInfo={getDetailsByName("LifeStyle")} />
                </div>
                <input className={Styles.RegularInput} type="text" value={FormValues.toneAndStyle} name="toneAndStyle" onChange={(e) => setFormValues({ ...FormValues, [e.target.name]: e.target.value })} />
              </Col>

            </Row>
          </div>
        </div>
      </div>
      <div className={Styles.ButtonBoxMainWrapper}>
        <Button
          label="Cancel"
          variant="transparent"
          color="primary"
          onClick={() => navigate("/brand-culture-strategy?facing=CUSTOMER")}
          customClasses='f16'
        />
        <Button
          label="Save"
          variant="filled"
          color="primary"
          isLoading={status === "pending" ? true : false}
          disable={status === "pending" ? true : false}
          onClick={SubmitPersonaForm}
          customClasses='f16'
          />
      </div>
      <B2BDropdownAddModal
        show={IndustryModal}
        onHide={() => setIndustryModal(false)}
        isLoading={createLoading}
        disable={createLoading}
        name={"industry"}
        label={"Industry"}
        handleSubmit={HandleAddNewIndustry}
        handleChange={HandleIndustryChange}
      />
      <B2BDropdownAddModal
        show={ChannelModal}
        onHide={() => setChannelModal(false)}
        isLoading={createLoading}
        disable={createLoading}
        name={"channel"}
        label={"Channel"}
        handleSubmit={HandleAddNewChannel}
        handleChange={HandleChannelChange}
      />
      <B2BDropdownAddModal
        show={JobTitlesModal}
        onHide={() => setJobTitlesModal(false)}
        isLoading={createLoading}
        disable={createLoading}
        name={"jobTitles"}
        label={"Job Titles"}
        handleSubmit={HandleAddNewJobTitle}
        handleChange={HandleJobTitleChange}
      />
    </>
  )
}

export default CreateB2BPersona