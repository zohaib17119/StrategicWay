import { useEffect, useState } from 'react'
import Styles from "./styles.module.scss"
import Heading from 'src/components/common/Heading';
import { Col, Row } from 'react-bootstrap';
import { useForm } from 'react-hook-form';
import { useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import SelectOne from 'src/components/common/Form/SelectOne';
import PersonaInfo from 'src/components/PersonaInfo';
import { usePersona } from 'src/hooks/form/usePersona';
import { Gender, Generations } from 'src/constants/B2BPersonaStaticData';
import ControlledLocationField from 'src/components/common/Form/ControlledLocationFIeld';
import AddableInput from 'src/utils/HookFormAddableInput';
import { ILocation } from 'src/types/global';
import { createB2CFinalObject } from 'src/utils/B2CPersonSubmitObject';
import { toast } from 'react-toastify';
import { B2CExampleData } from 'src/constants/PersonaExampleData';
import SelectCustom from 'src/components/common/Form/SelectCustom';
import B2BDropdownAddModal from 'src/components/Modals/B2BDropdownsOptionsAddModal';
import Button from 'src/components/common/Button'
import { useConfiguration } from 'src/hooks/useConfiguration';
import { useDispatch } from 'react-redux';
import { AppDispatch } from 'src/store';
import { addConfigurationMeta, fetchAllConfigurationMeta, updateConfigurationMetaById } from 'src/store/apps/global';

const YellowCircle = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/icons for later delete/Yellow Circle.png"
const TickYellowCircle = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/icons for later delete/Yellow Circle Tick.png"

const toOption = (m: any, labelKey: 'name' | 'title' = 'name') => {
  if (typeof m === 'string') return { _id: m, name: m, title: m, label: m };
  const id = m?.id ?? m?._id;
  const label = m?.[labelKey] ?? m?.name ?? m?.title ?? m?.value ?? '';
  return { _id: id, name: label, title: label, label };
};

const normalizeIndustryOptions = (meta: any[]) => (meta || []).map((m: any) => toOption(m, 'name'));
const normalizeChannelOptions = (meta: any[]) => (meta || []).map((m: any) => toOption(m, 'name'));
const normalizeJobTitleOptions = (meta: any[]) => (meta || []).map((m: any) => toOption(m, 'name'));

const CreateB2CPersona = () => {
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
  const [FormValues, setFormValues] = useState({
    personaTitle: "",
    generation: { _id: "", value: "", title: "", label: "" },
    gender: { _id: "", value: "", title: "", label: "" },
    industry: [],
    jobTitles: [],
    channel: [],
    income: "",
    lifeStyle: [""],
    interest: [""],
    challenges: [""],
    goals: [""],
    purchasingHabits: [""],
    brandLoyalty: [""],
    usageRate: [""],
    keyMessages: [""],
    valueProposition: "",
    toneAndStyle: "",
  })

  const routerLocation = useLocation();
  const robiData = routerLocation.state;


  // DropDown List And Search States
  const [IndustrySearch, setIndustrySearch] = useState("")
  const [ChannelSearch, setChannelSearch] = useState("")
  const [JobTitleSearch, setJobTitleSearch] = useState("")

  // Modal States
  const [IndustryModal, setIndustryModal] = useState(false)
  const [ChannelModal, setChannelModal] = useState(false)
  const [JobTitlesModal, setJobTitlesModal] = useState(false)
  const [createLoading, setCreateLoading] = useState(false)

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

  const getDetailsByName = (title: string) => {
    const detailsItem = B2CExampleData.find((item) => item.name === title);
    if (detailsItem?.data?.length > 2) {
      return detailsItem?.data?.slice(0, 2) + ",..";
    }
    else {
      return detailsItem?.data;
    }
  }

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
    const finalObject = createB2CFinalObject(FormValues, location, questionId, personaId);
    if (personaId) {
      await updatePersona(finalObject, personaId, "/brand-culture-strategy?facing=CUSTOMER",)
    }
    else {
      await savePersona(finalObject, "/brand-culture-strategy?facing=CUSTOMER")
    }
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
      setIndustrySearch("")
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
      setChannelSearch("")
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
      setJobTitleSearch("")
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
        gender: persona.meta.gender || { _id: "", value: "", title: "", label: "" },
        generation: persona.meta.generation || { _id: "", value: "", title: "", label: "" },
        jobTitles: CheckForSelectedJobTitles(),
        channel: CheckForSelectedChannel(),
        industry: CheckForSelectedIndustries(),
        income: persona.meta.income || "",
        lifeStyle: persona.meta.lifeStyle || [""],
        interest: persona.meta.interest || [""],
        challenges: persona.meta.challenges || [""],
        goals: persona.meta.goals || [""],
        purchasingHabits: persona.meta.purchasingHabits || [""],
        brandLoyalty: persona.meta.brandLoyalty || [""],
        usageRate: persona.meta.usageRate || [""],
        keyMessages: persona.meta.keyMessages || [""],
        valueProposition: persona.meta.valueProposition || "",
        toneAndStyle: persona.meta.toneAndStyle || "",
      };
      setLocation(persona?.meta?.location)
      setFormValues(filteredData)
    }
  }, [persona, personaId, industries, channels, jobTitles])

  useEffect(() => {
    if (robiData) {
      const mappedData = {
        personaTitle: robiData?.personsName || "",
        gender: { _id: "", value: robiData?.gender, title: robiData?.gender, label: robiData?.gender },
        generation: { _id: "", value: robiData?.generation, title: robiData?.generation, label: robiData?.generation },
        jobTitles: robiData?.jobTitle?.map(job => ({
          _id: job.id || "",
          value: job.title,
          label: job.title
        })) || [],
        channel: robiData?.channels?.map(channel => ({
          _id: channel.id || "",
          value: channel.title,
          label: channel.title
        })) || [],
        industry: robiData?.industry?.map(ind => ({
          _id: ind.id || "",
          value: ind.name,
          label: ind.name
        })) || [],
        income: robiData?.income || "",
        lifeStyle: [robiData?.lifeStyle || ""],
        interest: robiData?.interest || [""],
        challenges: robiData?.challenges || [""],
        goals: robiData?.goal || [""],
        purchasingHabits: robiData?.purchasingHabits || [""],
        brandLoyalty: robiData?.brandLoyalty || [""],
        usageRate: robiData?.usageRate || [""],
        keyMessages: robiData?.keyMessages || [""],
        valueProposition: robiData?.valueProposition || "",
        toneAndStyle: robiData?.toneandStyle || "",
      };
      setFormValues(mappedData);
      setLocation({ ...location, formattedAddress: robiData?.locations, country: robiData?.locations });
    }
  }, [robiData]);

  const BasicSection = FormValues?.gender?.title?.length > 1 && FormValues?.generation?.title?.length > 1 && FormValues?.income?.length > 2 && location?.country?.length > 1 && FormValues?.industry?.length > 0 && FormValues?.jobTitles?.length > 0
  const DetailedSection = FormValues?.lifeStyle[0]?.length > 1 && FormValues?.interest[0]?.length > 1 && FormValues?.challenges[0]?.length > 1 && FormValues?.goals[0]?.length > 1
  const BehavioralSection = FormValues?.purchasingHabits[0]?.length > 1 && FormValues?.brandLoyalty[0]?.length > 1 && FormValues?.usageRate[0]?.length > 1
  const ChannelsSection = FormValues?.channel?.length > 0
  const MessagingSection = FormValues?.keyMessages[0]?.length > 1 && FormValues?.valueProposition?.length > 1 && FormValues?.toneAndStyle?.length > 1
  return (
    <>
      <div className='mt-3 mb-1'>
        <Heading label={"B2C Persona Development"} variant="heading1" className="graph" />
      </div>

      <div className={Styles.MainWrapper}>
        <div className='w-75 mx-3'>
          <div className="f20 graphik-reg">Persona Name</div>
          <input className={Styles.RegularInput} type="text" value={FormValues.personaTitle} name="personaTitle" onChange={(e) => setFormValues({ ...FormValues, [e.target.name]: e.target.value })} />
        </div>
        <div className={Styles.RightLine}>

          <div className={`${Styles.PlanMainWrapper} mt-4`}>


            <div className={Styles.SubHeadingMain}>
              <Heading label={"Basic Information"} variant="heading2" className='f20' />
            </div>
            <div className={Styles.CircleImageMain}>
              <img fetchPriority="high" decoding="async" src={BasicSection ? TickYellowCircle : YellowCircle} alt="headingImg" />
            </div>
          </div>

          <div className={Styles.InputsFormMainWrapper}>
            <Row className="p-0 m-0">
              <Col className={`mt-2 m-0`} xl={6} lg={12}>
                <div className='d-flex justify-content-between align-items-center py-2'>
                  <div className="f16 graphik-reg">Gender</div>
                  <PersonaInfo detailsInfo={getDetailsByName("Gender")} />
                </div>
                {Gender?.length ?
                  <SelectOne
                    value={FormValues?.gender}
                    options={Gender}
                    onChange={(e) => setFormValues({ ...FormValues, "gender": e })}
                    placeholder="Select"
                    variant="squared"
                    customClasses="B2BSelectPlacholder"
                  />
                  : null}
              </Col>

              <Col className={`mt-2 m-0`} xl={6} lg={12}>
                <div>
                  <div className='d-flex justify-content-between align-items-center py-2'>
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
                </div>
              </Col>
              <Col className={`mt-2 m-0`} xl={6} lg={12}>
                <div className='d-flex justify-content-between align-items-center my-2'>
                  <div className="f16 graphik-reg">Job Title</div>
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
              <Col className={`mt-2 m-0`} xl={6} lg={12}>
                <div className='d-flex justify-content-between align-items-center my-2'>
                  <div className="f16 graphik-reg">Income</div>
                  <PersonaInfo detailsInfo={getDetailsByName("Income")} />
                </div>
                <input className={Styles.RegularInput} type="text" value={FormValues?.income} name="income" onChange={(e) => setFormValues({ ...FormValues, [e.target.name]: e.target.value })} />
              </Col>
              <Col className={`mt-2 m-0`} xl={6} lg={12}>
                <div className='d-flex justify-content-between align-items-center'>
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
              <Col className={`mt-2 m-0`} xl={6} lg={12}>
                <div className='d-flex justify-content-between align-items-center'>
                  <div className="f16 graphik-reg">Industry</div>
                  <PersonaInfo detailsInfo={getDetailsByName("Industry")} />
                </div>
                <div className='mt-2'>
                  <SelectCustom
                    multiple
                    value={FormValues?.industry}
                    options={industries || []}
                    onChange={(e) => setFormValues({ ...FormValues, "industry": e })}
                    variant="squared"
                    placeholder={"Industry"}
                    addable={false}
                    personaMultipleSelect={true}
                    customClass="addJobSelectFields_rim selectGoals_rim"
                    showModal={() => setIndustryModal(true)}
                  />
                </div>

              </Col>
            </Row>
          </div>

          <div className={Styles.PlanMainWrapper}>
          
            <div className={Styles.SubHeadingMain}>
              <Heading label={"Detailed Profile"} variant="heading2" className='f20' />
            </div>
              <div className={Styles.CircleImageMain}>
              <img fetchPriority="high" decoding="async" src={DetailedSection ? TickYellowCircle : YellowCircle} alt="headingImg" />
            </div>
          </div>
          <div className={Styles.InputsFormMainWrapper}>
            <Row className="p-0 m-0">
              <Col className={`mt-2 m-0`} sm={12}>
                <div className='d-flex justify-content-between align-items-center'>
                  <div className="f16 graphik-reg">LifeStyle</div>
                  <PersonaInfo detailsInfo={getDetailsByName("LifeStyle")} />
                </div>
                <AddableInput
                  values={FormValues.lifeStyle}
                  Styles={Styles}
                  name="lifeStyle"
                  onChange={(newValues) => handleFieldChange("lifeStyle", newValues)}
                />
              </Col>
              <Col className={`mt-2 m-0`} sm={12}>
                <div className='d-flex justify-content-between align-items-center'>
                  <div className="f16 graphik-reg">Interest</div>
                  <PersonaInfo detailsInfo={getDetailsByName("Interest")} />
                </div>
                <AddableInput
                  values={FormValues.interest}
                  Styles={Styles}
                  name="interest"
                  onChange={(newValues) => handleFieldChange("interest", newValues)}
                />
              </Col>

              <Col className={`mt-2 m-0`} sm={12}>
                <div className='d-flex justify-content-between align-items-center'>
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
              <Heading label={"Behavioral Segmentation"} variant="heading2" className='f20' />
            </div>
             <div className={Styles.CircleImageMain}>
              <img fetchPriority="high" decoding="async" src={BehavioralSection ? TickYellowCircle : YellowCircle} alt="headingImg" />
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
                  values={FormValues.purchasingHabits}
                  Styles={Styles}
                  name="purchasingHabits"
                  onChange={(newValues) => handleFieldChange("purchasingHabits", newValues)}
                />
              </Col>

              <Col className={`mt-2 m-0`} sm={12}>
                <div className='d-flex justify-content-between align-items-center'>
                  <div className="f16 graphik-reg">Brand Loyalty</div>
                  <PersonaInfo detailsInfo={getDetailsByName("BrandLoyalty")} />
                </div>
                <AddableInput
                  values={FormValues.brandLoyalty}
                  Styles={Styles}
                  name="brandLoyalty"
                  onChange={(newValues) => handleFieldChange("brandLoyalty", newValues)}
                />
              </Col>

              <Col className={`mt-2 m-0`} sm={12}>
                <div className='d-flex justify-content-between align-items-center'>
                  <div className="f16 graphik-reg">Usage Rate</div>
                  <PersonaInfo detailsInfo={getDetailsByName("UsageRate")} />
                </div>
                <AddableInput
                  values={FormValues.usageRate}
                  Styles={Styles}
                  name="usageRate"
                  onChange={(newValues) => handleFieldChange("usageRate", newValues)}
                />
              </Col>
            </Row>
          </div>

          <div className={Styles.PlanMainWrapper}>
           
            <div className={Styles.SubHeadingMain}>
              <Heading label={"Preferred Communication Channels"} variant="heading2" className='f20' />
            </div>
             <div className={Styles.CircleImageMain}>
              <img fetchPriority="high" decoding="async" src={ChannelsSection ? TickYellowCircle : YellowCircle} alt="headingImg" />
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
              <img fetchPriority="high" decoding="async" src={MessagingSection ? TickYellowCircle : YellowCircle} alt="headingImg" />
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
                  <PersonaInfo detailsInfo={getDetailsByName("ToneAndStyle")} />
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
          onClick={() => SubmitPersonaForm()}
          customClasses='f16'
        />
      </div>
      <B2BDropdownAddModal
        show={IndustryModal}
        onHide={() => setIndustryModal(false)}
        name={"industry"}
        label={"Industry"}
        isLoading={createLoading}
        disable={createLoading}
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

export default CreateB2CPersona