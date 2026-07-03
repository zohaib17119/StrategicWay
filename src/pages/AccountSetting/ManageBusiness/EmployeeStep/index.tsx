import { lazy, useEffect, useMemo, useState } from "react";
import { Row, Col, Accordion, Table } from "react-bootstrap";
import { BsDownload } from "react-icons/bs";
const UploadLoader = lazy(() => import("src/components/UploadLoader"));
import Button from 'src/components/common/Button'
const ControlledRadioGroup = lazy(() => import("src/components/common/Form/ControlledRadioGroup"));
const FileUploader = lazy(() => import("src/components/common/Form/FileUploader"));
import Heading from 'src/components/common/Heading';
import globalStyles from "src/global.module.scss";
import { useBusiness } from "src/hooks/form/useBusiness";
import { useProfile } from "src/hooks/form/useProfile";
import Styles from "./styles.module.scss";
const docsIcon = "https://stgstretegic.blob.core.windows.net/dashboard-assets/assets/images/docs-icon.png"
const MergeAauthButton = lazy(() => import("src/components/MergeAuthButton"));
const ExportCSV = lazy(() => import("src/components/ExportCSV"));
import { HiMiniXMark } from "react-icons/hi2";
import Papa from "papaparse";
import { Ethnicity_Codes } from "src/enums/user";
import { checkUsersAndReturnDuplicateEmails, checkUsersAndReturnDuplicateIds, isDateLessThanOrEqualToToday, isValidDateOfBirth, isValidEmail, isValidName, isValidNumInRange, isValidPhoneNumber } from "src/utils/dataValidation";
import { EmployeesImportTypes } from "src/constants/employees";
import CommonModal from "src/components/Modals/CommonModal";
import { useAuth } from "src/hooks/useAuth";
import { domainConfig } from "src/hooks/useDomainConfig";
const BootstrapToast = lazy(() => import("src/components/BootstrapToast"));
const delImg = "https://stgstretegic.blob.core.windows.net/dashboard-assets/assets/images/del-modal-img.png";


const EmployeeStep = () => {
  const {
    form: { control, watch },
  } = useProfile(null);

  const importType: "full" | "partial" = watch('importType')
  const {
    uploadUsersCsvFile,
    getBusinessDetails,
    store: { status, correctData, missingData },
  } = useBusiness(null);
  const { ThemeSettings } = useAuth();
  const showEmployeeFields =
    ThemeSettings?.themeSetting?.showEmployeeFields ??
    ThemeSettings?.onboarding?.showEmployeeFields ??
    true;
  const jobTitleKey = ThemeSettings?.onboarding?.jobTitleKey || 'Job Title';
  const departmentKey = ThemeSettings?.onboarding?.departmentKey || 'Department';
  const isSupervisorIdRequired = Boolean(
    ThemeSettings?.onboarding?.isSupervisorIdIsRequired ??
    ThemeSettings?.onboarding?.isSupervisorIdRequired
  );
  const isSupervisorRequired = Boolean(ThemeSettings?.onboarding?.isSupervisorRequired);
  const shouldIncludeSupervisorEmail = isSupervisorRequired && !isSupervisorIdRequired;
  const isPhoneNumberOptional = Boolean(ThemeSettings?.onboarding?.isPhoneNumberOptional);


  const [selectedFile, setSelectedFile] = useState(null);
  const [getEmplTouched, setGetEmplTouched] = useState(false);
  const [ShowFullImportModal, setShowFullImportModal] = useState(false);


  const [ScanningFile, setScanningFile] = useState(false);
  const [FileData, setFileData] = useState({
    duplicateEmails: [],
    duplicateIds: [],
    properUsersData: [],
    improperUsersData: []
  });

  const [ShowErrorToast, setShowErrorToast] = useState(false);
  const [FileMisORExtraCols, setFileMisORExtraCols] = useState({
    missingColumns: [],
    extraColumns: [],
  });



  const onDeselectFile = () => {
    setSelectedFile(null)
    setFileData({
      duplicateEmails: [],
      duplicateIds: [],
      properUsersData: [],
      improperUsersData: []
    })
    setFileMisORExtraCols({
      missingColumns: [],
      extraColumns: []
    })
  }


  const selectedColumns = [
    'firstName', 'lastName', 'email', 'employeeId', 'phoneNumber', 'position', 'department', 'dateOfBirth', 'gender', 'ethnicity', 'disability',
    'tenure', 'hireDate', 'supervisorEmail', 'salary', 'satisfactionLevel', 'satisfactionLevelDate',
    'performanceLevel', 'performanceLevelDate', 'enpsRating', 'role', 'location'
  ]


  const requiredColumns = useMemo(() => {
    const columns = ['firstName', 'lastName', 'email'];
    if (!isPhoneNumberOptional) {
      columns.push('phoneNumber');
    }
    columns.push('position', 'department', 'role');
    if (shouldIncludeSupervisorEmail) {
      columns.push('supervisorEmail');
    }
    return columns;
  }, [isPhoneNumberOptional, shouldIncludeSupervisorEmail])


  const onUpload = () => {
    if (!selectedFile?.name) return
    setScanningFile(true)
    Papa.parse(selectedFile,
      {
        header: true,
        skipEmptyLines: true,
        transformHeader: (header) => {
          // Customize header names here
          switch (header) {
            case 'User ID':
              return 'employeeId';
            case 'First Name':
              return 'firstName';
            case 'Last Name':
              return 'lastName';
            case 'Email':
              return 'email';
            case 'Phone Number':
              return 'phoneNumber';
            case jobTitleKey:
              return 'position';
            case departmentKey:
              return 'department';
            case 'DOB':
              return 'dateOfBirth';
            case 'Address':
              return 'location';
            case 'Gender':
              return 'gender';
            case 'Ethnicity':
              return 'ethnicity';
            case 'Disability':
              return 'disability';
            case 'Tenure':
              return 'tenure';
            case 'Hire Date':
              return 'hireDate';
            case 'Supervisor Email':
              return 'supervisorEmail';
            case 'Annual Salary':
              return 'salary';
            case 'User Assessment Score':
              return 'satisfactionLevel';
            case 'User Assessment Date':
              return 'satisfactionLevelDate';
            case 'Performance Review Score':
              return 'performanceLevel';
            case 'Performance Review Date':
              return 'performanceLevelDate';
            case 'eNPS Rating':
              return 'enpsRating';
            case 'stretegic Role':
              return 'role';
            // Add more cases for other headers as needed
            default:
              return header;
          }

        },
        complete: function (results: any) {
          const allFields = results.meta.fields?.filter((field: any) => field !== '')
          const missingColumns = requiredColumns.filter((col) => !allFields.includes(col));
          if (missingColumns.length > 0) {
            setFileMisORExtraCols(
              {
                ...FileMisORExtraCols,
                missingColumns: missingColumns
              }
            )
            setShowErrorToast(true);
            return;
          }
          // Validate no additional columns
          const extraColumns = allFields.filter((col: any) => !selectedColumns.includes(col));
          if (extraColumns.length > 0) {
            setFileMisORExtraCols(
              {
                ...FileMisORExtraCols,
                extraColumns: extraColumns
              }
            )
            setShowErrorToast(true);
            return;
          }
          const userData = results?.data.filter((obj: any) => {
            const values = Object.values(obj);
            return !values.every(value => value === '' || (typeof value === 'string' && value.trim() === ''));
          });

          const duplicatedEmails = checkUsersAndReturnDuplicateEmails(userData)
          const duplicatedEmployeeIDs = checkUsersAndReturnDuplicateIds(userData)
          if (duplicatedEmails.length || duplicatedEmployeeIDs.length) {
            setFileData({
              ...FileData,
              duplicateEmails: duplicatedEmails,
              duplicateIds: duplicatedEmployeeIDs
            })
          }
          if (duplicatedEmails.length || duplicatedEmployeeIDs.length) return
          const properUsersData = []
          const improperUsersData = [];
          for (const user of userData) {
            if(user?.ethnicity?.length){
              user.ethnicity = user?.ethnicity?.trim()
            }
            const shouldValidateEmployeeFields = showEmployeeFields;
            const validEthnicty = user?.ethnicity === '' || user?.ethnicity === undefined || Object.values(Ethnicity_Codes).includes(user?.ethnicity?.toUpperCase() as Ethnicity_Codes);
            const validDisability = user?.disability === '' || user?.disability === undefined || user?.disability?.toLowerCase() === 'yes' || user?.disability?.toLowerCase() === 'no'
            const isValidPerformanceLevel = !shouldValidateEmployeeFields || user?.performanceLevel === undefined || isValidNumInRange(user?.performanceLevel, 5)
            const isValidSatisfactionLevel = !shouldValidateEmployeeFields || user?.satisfactionLevel === undefined || isValidNumInRange(user?.satisfactionLevel, 5)
            const isValidENPSRating = !shouldValidateEmployeeFields || user?.enpsRating === undefined || isValidNumInRange(user?.enpsRating, 10)
            const isValidSalary = shouldValidateEmployeeFields ? (user?.salary !== undefined && isNaN(Number(user?.salary))) : false // false means true here
            const isValidTenure = shouldValidateEmployeeFields ? (user?.tenure !== undefined && isNaN(Number(user?.tenure))) : false // false means true here
            const isValidDOB = !user?.dateOfBirth?.length || isValidDateOfBirth(user?.dateOfBirth) // Either Empty or Proper date
            const isEmailValid = isValidEmail(user?.email) && user?.email?.length > 0
            const supervisorEmail = typeof user?.supervisorEmail === 'string' ? user?.supervisorEmail?.trim() : user?.supervisorEmail
            const hasSupervisorEmail = !!supervisorEmail?.length
            const isValidSupervisorEmail = shouldIncludeSupervisorEmail ? (hasSupervisorEmail && isValidEmail(supervisorEmail)) : (!hasSupervisorEmail || isValidEmail(supervisorEmail))
            const isValidAssessmentScoreDate = !shouldValidateEmployeeFields || !user?.satisfactionLevelDate?.length ||  isDateLessThanOrEqualToToday(user?.satisfactionLevelDate)
            const isValidPerformaceScoreDate = !shouldValidateEmployeeFields || !user?.performanceLevelDate?.length ||  isDateLessThanOrEqualToToday(user?.performanceLevelDate)
            const isValidHireDate = !shouldValidateEmployeeFields || !user?.hireDate?.length || isDateLessThanOrEqualToToday(user?.hireDate)
            const isValidFirstName = isValidName(user?.firstName) && user?.firstName?.length >= 3
            const isValidLastName = isValidName(user?.lastName) && user?.lastName?.length >= 3
            
            const phoneNumber = typeof user?.phoneNumber === 'string' ? user?.phoneNumber?.trim() : user?.phoneNumber;
            const hasPhoneNumber = typeof phoneNumber === 'string' ? phoneNumber.length > 0 : Boolean(phoneNumber);
            const normalizedPhoneNumber = typeof phoneNumber === 'string' ? phoneNumber : hasPhoneNumber ? String(phoneNumber) : '';
            const isValidPhNumber = hasPhoneNumber ? isValidPhoneNumber(normalizedPhoneNumber) : isPhoneNumberOptional;
            const hasPhoneNumberError = !isValidPhNumber && (!isPhoneNumberOptional || hasPhoneNumber);
            
            const isValidJobTitle = isValidName(user?.position) && user?.position?.length >= 2
            const isValidDepartment = isValidName(user?.department) && user?.department?.length >= 2
            const isValidGender = !user?.gender?.length || isValidName(user?.gender)
            const isValidRole = isValidName(user?.role) && user?.role?.length >= 2


            if (!validEthnicty || !validDisability || !isValidPerformanceLevel ||
              !isValidSatisfactionLevel || !isValidENPSRating || !isValidDOB || !isEmailValid || !isValidAssessmentScoreDate ||
              !isValidPerformaceScoreDate || !isValidHireDate || !isValidFirstName || !isValidLastName || !isValidSupervisorEmail || isValidSalary || isValidTenure || !isValidGender || hasPhoneNumberError) {
              const errorLogs = []
              if (!isValidFirstName) {
                errorLogs.push(2) // errorLogs.push('Invalid First Name')
              }
              if (!isValidLastName) {
                errorLogs.push(3) // errorLogs.push('Invalid Last Name')
              }
              if (!isEmailValid) {
                errorLogs.push(4) // errorLogs.push('Invalid Email')
              }
              if (hasPhoneNumberError) {
                errorLogs.push(5) // errorLogs.push('Invalid Phone Number')
              }
              if (!isValidJobTitle) {
                errorLogs.push(6) // errorLogs.push('Invalid Job Title')
              }
              if (!isValidDepartment) {
                errorLogs.push(7) // errorLogs.push('Invalid Department')
              }
              if (!isValidDOB) {
                errorLogs.push(16) // errorLogs.push('Invalid DOB')
              }
              if (!isValidGender) {
                errorLogs.push(10) // errorLogs.push('Invalid Gender')
              }
              if (!validEthnicty) {
                errorLogs.push(11) // errorLogs.push('Invalid Ethnicity')
              }
              if (!validDisability) {
                errorLogs.push(12) // errorLogs.push('Invalid Disability')
              }
              if (showEmployeeFields && isValidTenure) {
                errorLogs.push(13) // errorLogs.push('Invalid Tenure')
              }
              if (showEmployeeFields && !isValidHireDate) {
                errorLogs.push(14) // errorLogs.push('Invalid Hire Date')
              }
              if (!isValidSupervisorEmail) {
                errorLogs.push(8) // errorLogs.push('Invalid Supervisor Email')
              }
              if (showEmployeeFields && isValidSalary) {
                errorLogs.push(17) // errorLogs.push('Invalid Salary')
              }
              if (showEmployeeFields && !isValidSatisfactionLevel) {
                errorLogs.push(18) // errorLogs.push('Invalid Assessment Score')
              }
              if (showEmployeeFields && !isValidAssessmentScoreDate) {
                errorLogs.push(19) // errorLogs.push('Invalid Assessment Score Date')
              }
              if (showEmployeeFields && !isValidPerformanceLevel) {
                errorLogs.push(20) // errorLogs.push('Invalid Performance Score')
              }
              if (showEmployeeFields && !isValidPerformaceScoreDate) {
                errorLogs.push(21) // errorLogs.push('Invalid Performance Score Date')
              }
              if (showEmployeeFields && !isValidENPSRating) {
                errorLogs.push(22) // errorLogs.push('Invalid eNPS Rating')
              }
              if (!isValidRole) {
                errorLogs.push(9) // errorLogs.push('Invalid eNPS Rating')
              }
              improperUsersData.push({
                user: user,
                errorLogs: errorLogs
              })
            } else {
              properUsersData.push(user)
            }
          }
          setFileData({
            ...FileData,
            properUsersData: properUsersData,
            improperUsersData: improperUsersData
          })

        },
      }
    );
    setScanningFile(false)
  };


  const downloadTemplate = () => {
    const headers = [
      'User ID',
      'First Name',
      'Last Name',
      'Email',
    ];

    if (!isPhoneNumberOptional) {
      headers.push('Phone Number');
    }

    headers.push(
      jobTitleKey,
      departmentKey,
      'DOB',
      'Address',
      'Gender',
      'Ethnicity',
      'Disability',
    );

    if (showEmployeeFields) {
      headers.push('Tenure', 'Hire Date');
    }

    if (shouldIncludeSupervisorEmail) {
      headers.push('Supervisor Email');
    }

    if (showEmployeeFields) {
      headers.push(
        'Annual Salary',
        'User Assessment Score',
        'User Assessment Date',
        'Performance Review Score',
        'Performance Review Date',
        'eNPS Rating',
      );
    }
    headers.push('stretegic Role');

    const sampleRow: Record<string, string> = {
      'User ID': 'EMP-67959',
      'First Name': 'user',
      'Last Name': 'user',
      'Email': 'user@xyz.com',
      [jobTitleKey]: 'System Engineer',
      [departmentKey]: 'Sales Department',
      'DOB': '10/10/2001',
      'Address': 'ST 1/10 xyz',
      'Gender': 'female',
      'Ethnicity': 'Prefer not to disclose',
      'Disability': 'No',
    };

    if (!isPhoneNumberOptional) {
      sampleRow['Phone Number'] = '866-261-6030';
    }

    if (showEmployeeFields) {
      sampleRow['Tenure'] = '2';
      sampleRow['Hire Date'] = '02/01/2023';
    }

    if (shouldIncludeSupervisorEmail) {
      sampleRow['Supervisor Email'] = 'user2@xyz.com';
    }

    if (showEmployeeFields) {
      Object.assign(sampleRow, {
        'Annual Salary': '100000',
        'User Assessment Score': '5',
        'User Assessment Date': '02/01/2024',
        'Performance Review Score': '5',
        'Performance Review Date': '02/01/2024',
        'eNPS Rating': '10',
      });
    }
    sampleRow['stretegic Role'] = 'Content Manager';

    const csvContent = Papa.unparse({
      fields: headers,
      data: [sampleRow],
    });

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'stretegic User Data Template.csv';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };


  const createUsers = async () => {
    setShowFullImportModal(false)
    setGetEmplTouched(true)
    const arr = FileData.properUsersData.map((data) => {

      const user: any = {}
      if(data?.gender){
        user.gender = data?.gender?.charAt(0).toUpperCase() + data?.gender?.slice(1)
      }
      if(data?.ethnicity){
        user.ethnicity = data?.ethnicity?.toUpperCase()
      }
      if(data?.position){
        user.position = data?.position?.toUpperCase()
      }
      if(data?.email){
        user.email = data?.email?.toLowerCase()
      }
      if(data?.supervisorEmail){
        user.supervisorEmail = data?.supervisorEmail?.toLowerCase()
      }
      if(showEmployeeFields && data?.satisfactionLevel){
        user.satisfactionLevel = Number(data?.satisfactionLevel)
      }
      if(showEmployeeFields && data?.performanceLevel){
        user.performanceLevel = Number(data?.performanceLevel)
      }
      if(showEmployeeFields && data?.tenure){
        user.tenure = Number(data?.tenure)
      }
      if(showEmployeeFields && data?.salary){
        user.salary = Number(data?.salary)
      }
      if(showEmployeeFields && data?.enpsRating){
        user.enpsRating = Number(data?.enpsRating)
      }
      if(data?.dateOfBirth){
        user.dateOfBirth = new Date(data?.dateOfBirth)
      }
      if(showEmployeeFields && data?.hireDate){
        user.hireDate = new Date(data?.hireDate)
      }
      if(showEmployeeFields && data?.satisfactionLevelDate){
        user.satisfactionLevelDate = new Date(data?.satisfactionLevelDate)
      }
      if(showEmployeeFields && data?.performanceLevelDate){
        user.performanceLevelDate = new Date(data?.performanceLevelDate)
      }
      if(data?.location){
        user.location = {
          type: "Point",
          coordinates: [null, null],
          formattedAddress: data?.location,
          street: "",
          zipcode: "",
          city: "",
          state: "",
          country: ""
        }
      }
      return {
        ...data,
        ...user
      }
    })

    if (arr?.length) {
      await uploadUsersCsvFile(arr, importType)
    }
  }

  const onCreateUsers = async () => {
    if (importType === "full") {
      setShowFullImportModal(true)
      return
    }
    createUsers()
  }

  useEffect(() => {
    getBusinessDetails()
  }, [])



  

  return (
    <>
      <div className={`${globalStyles.cardboxshadowqa} my-3`}>
        <Heading label="Before you start:" variant="heading3" />
        <div>
          <>
            <hr className="mt-4" />
            <Col md={12}>
              <ControlledRadioGroup
                control={control}
                name="importType"
                label="Choose your import type"
                options={EmployeesImportTypes}
                varient="singlOptionInLine"
                defaultValue={EmployeesImportTypes[0].value}
                color="primary"
              />
            </Col>
          </>

        </div>
      </div>
      <>
        <div className={`${globalStyles.cardboxshadowqa} my-3`}>
          <Heading label="Prepare CSV file" variant="heading3" />
          <hr />
          <ul className={`${Styles.fileUploadStepsList} px-4`}>
            <li>
              <Heading label="Prepare your users data" variant="heading4" />
              <p>Export your people from other platform to a CSV file.</p>
            </li>
            <li>
              <Heading
                label="Download our User Data template"
                variant="heading4"
              />
              <Row className="align-items-center">
                <Col md={5}>
                  <p>
                    The template includes sample users to show you the proper
                    format to use when updating the file.
                  </p>
                </Col>
                <Col md={7} className="text-right">
                  <Button label="Download CSV Template" icon={<BsDownload />} onClick={downloadTemplate} />
                </Col>
              </Row>
            </li>
            <li>
              <Heading label="Add your data and save" variant="heading4" />
              <p>
                Add your data to the relevant columns. Save the file as CSV and
                upload it.
              </p>
            </li>
          </ul>
          <hr />

          <div>
            <Accordion>
              <Accordion.Item eventKey="1">
                <Accordion.Header>
                  <Heading label="Data Acceptation Criteria" variant="heading4" />
                </Accordion.Header>
                <Accordion.Body>
                  <ol>
                    <li>Dates must be in format MM/DD/YYYY</li>
                    <li>Gender can be male , female or any custom text</li>
                    <li>
                      <p>Ethnicity should be one of the following only:</p>
                      <ul className="dflexCenter gap-2 px-3">
                        <li className="c-primary">White</li>
                        <li>|</li>
                        <li className="c-red">Black</li>
                        <li>|</li>
                        <li className="c-yellow">Hispanic</li>
                        <li>|</li>
                        <li className="c-primary">Asian</li>
                        <li>|</li>
                        <li className="c-red">Pacific Islander</li>
                        <li>|</li>
                        <li className="c-yellow">American Indian</li>
                        <li>|</li>
                        <li className="c-primary">Two or More Races</li>
                        <li>|</li>
                        <li className="c-red">Prefer not to disclose</li>
                      </ul>
                    </li>
                    <li>Disability can be  <span className="c-primary">&quot;yes&quot;</span>  or <span className="c-red">&quot;no&quot;</span> only</li>
                    <li>Assessment score and Performace score must be in range 0 to 5</li>
                    <li>eNPS rating must be in range 0 to 10</li>
                  </ol>
                </Accordion.Body>
              </Accordion.Item>
            </Accordion>
          </div>

          <hr />
          <Heading label="Upload Your CSV" variant="heading3" />
          <FileUploader
            getUploadedFile={(e) => {
              setShowErrorToast(false)
              setSelectedFile(e.target.files[0]);
              e.target.value = ''
            }}
            multiple={false}
            acceptExtension={'.csv'}
          />
          {
            selectedFile?.name ?
              <>
                <div className="py-4 dflexCenter align-items-end gap-4">
                  <div>
                    <div className="dflexCenter align-items-start gap-2">
                      <img loading="lazy" src={docsIcon} alt="docsIcon" style={{ width: '100px' }} />
                      <span onClick={onDeselectFile} className="f30 c-red onhover-c-primary cursor-pointer"> <HiMiniXMark /> </span>
                    </div>
                    <p> {selectedFile?.name} </p>
                  </div>
                  <Button label="Upload File" onClick={onUpload} />
                </div>
                <Accordion>
                  {
                    FileData?.duplicateEmails?.length || FileData?.duplicateIds?.length ?
                      <div>
                        <p className="c-red">Please remove duplications and re-upload file to continue</p>
                      </div>
                      : ''
                  }
                  {
                    FileData?.duplicateEmails?.length ?
                      <Accordion.Item className="px-4" eventKey="2">
                        <Accordion.Header>
                          <div className={` dflexCenter w-100 justify-content-between`}>
                            <div className='dflexCenter gap-2'>
                              <Heading label='Duplicated Emails' variant='heading4' />
                            </div>
                            <span className={` mx-3`}>{FileData?.duplicateEmails?.length || 0}</span>
                          </div>
                        </Accordion.Header>
                        <Accordion.Body>
                          {
                            FileData?.duplicateEmails?.map((email, index) => {
                              return (
                                <li key={index}>{email}</li>
                              )
                            })
                          }
                        </Accordion.Body>
                      </Accordion.Item>
                      : ''
                  }
                  {
                    FileData?.duplicateIds?.length ?
                      <Accordion.Item className="px-4" eventKey="3">
                        <Accordion.Header>
                          <div className={` dflexCenter w-100 justify-content-between`}>
                            <div className='dflexCenter gap-2'>
                              <Heading label='Duplicated User Ids' variant='heading4' />
                            </div>
                            <span className={` mx-3`}>{FileData?.duplicateIds?.length || 0}</span>
                          </div>
                        </Accordion.Header>
                        <Accordion.Body>
                          {
                            FileData?.duplicateIds?.map((employeeId, index) => {
                              return (
                                <li key={index}>{employeeId}</li>
                              )
                            })
                          }
                        </Accordion.Body>
                      </Accordion.Item>
                      : ''
                  }
                  {
                    FileData?.improperUsersData?.length ?
                      <Accordion.Item className="px-4" eventKey="4">
                        <Accordion.Header>
                          <div className={` dflexCenter w-100 justify-content-between`}>
                            <div className='dflexCenter gap-2'>
                              <Heading label='Users With Improper Data' variant='heading4' />
                            </div>
                            <span className={`c-red mx-3`}>{FileData?.improperUsersData?.length || 0}</span>
                          </div>
                        </Accordion.Header>
                        <Accordion.Body>
                          <div className={Styles.usersListTable_main}>
                            <Table>
                              <thead>
                                <tr>
                                  <th>User ID</th>
                                  <th>First Name</th>
                                  <th>Last Name</th>
                                  <th>Email</th>
                                  {!isPhoneNumberOptional && <th>Phone Number</th>}
                                  <th>{jobTitleKey}</th>
                                  <th>{departmentKey}</th>
                                  {shouldIncludeSupervisorEmail && <th>Supervisor Email</th>}
                                  <th>{domainConfig?.brandName} Role</th>
                                  <th>Address</th>
                                  <th>Gender</th>
                                  <th>Ethnicity</th>
                                  <th>Disability</th>
                                  {showEmployeeFields && <th>Tenure</th>}
                                  {showEmployeeFields && <th>Hire Date</th>}
                                  <th>DOB</th>
                                  {/* <th>Job Level</th> */}
                                  {showEmployeeFields && <th>Annual Salary</th>}
                                  {showEmployeeFields && <th>User Assessment Score</th>}
                                  {showEmployeeFields && <th>User Assessment Date</th>}
                                  {showEmployeeFields && <th>Performance Review Score</th>}
                                  {showEmployeeFields && <th>Performance Review Date</th>}
                                  {showEmployeeFields && <th>eNPS Rating</th>}
                                </tr>
                              </thead>
                              <tbody>
                                {
                                  FileData?.improperUsersData?.map((ele, index) => {
                                    return (
                                      <tr key={index}>
                                        <td className={`${ele?.errorLogs?.includes(1) ? 'c-red' : ''} text-capitalize`}> {ele?.user?.employeeId} </td>
                                        <td className={`${ele?.errorLogs?.includes(2) ? 'c-red' : ''} text-capitalize`}> {ele?.errorLogs?.includes(2) && !ele?.user?.firstName.length ? 'Required*' : ''} {ele?.user?.firstName}</td>
                                        <td className={`${ele?.errorLogs?.includes(3) ? 'c-red' : ''} text-capitalize`}> {ele?.errorLogs?.includes(3) && !ele?.user?.lastName.length ? 'Required*' : ''} {ele?.user?.lastName} </td>
                                        <td className={`${ele?.errorLogs?.includes(4) ? 'c-red' : ''}`}> {ele?.errorLogs?.includes(4) && !ele?.user?.email.length ? 'Required*' : ''} {ele?.user?.email} </td>
                                        {!isPhoneNumberOptional && (
                                          <td className={`${ele?.errorLogs?.includes(5) ? 'c-red' : ''}`}>
                                            {ele?.errorLogs?.includes(5) && !ele?.user?.phoneNumber.length ? 'Required*' : ''} {ele?.user?.phoneNumber}
                                          </td>
                                        )}
                                        <td className={`${ele?.errorLogs?.includes(6) ? 'c-red' : ''} text-capitalize`}> {ele?.errorLogs?.includes(6) && !ele?.user?.position.length ? 'Required*' : ''} {ele?.user?.position} </td>
                                        <td className={`${ele?.errorLogs?.includes(7) ? 'c-red' : ''} text-capitalize`}> {ele?.errorLogs?.includes(7) && !ele?.user?.department.length ? 'Required*' : ''} {ele?.user?.department} </td>
                                        {shouldIncludeSupervisorEmail && (
                                          <td className={`${ele?.errorLogs?.includes(8) ? 'c-red' : ''} text-capitalize`}>
                                            {ele?.errorLogs?.includes(8) && !ele?.user?.supervisorEmail?.length ? 'Required*' : ''} {ele?.user?.supervisorEmail}
                                          </td>
                                        )}
                                        <td className={`${ele?.errorLogs?.includes(9) ? 'c-red' : ''} text-capitalize`}>
                                          {ele?.errorLogs?.includes(9) && !ele?.user?.role?.length ? 'Required*' : ''} {ele?.user?.role}
                                        </td>
                                        <td className={`${ele?.errorLogs?.includes(23) ? 'c-red' : ''} text-capitalize`}> {ele?.user?.location} </td>
                                        <td className={`${ele?.errorLogs?.includes(10) ? 'c-red' : ''} text-capitalize`}> {ele?.user?.gender} </td>
                                        <td className={`${ele?.errorLogs?.includes(11) ? 'c-red' : ''} text-capitalize`}> {ele?.user?.ethnicity} </td>
                                        <td className={`${ele?.errorLogs?.includes(12) ? 'c-red' : ''} text-capitalize`}> {ele?.user?.disability} </td>
                                        {showEmployeeFields && (
                                          <td className={`${ele?.errorLogs?.includes(13) ? 'c-red' : ''} text-capitalize`}> {ele?.user?.tenure} </td>
                                        )}
                                        {showEmployeeFields && (
                                          <td className={`${ele?.errorLogs?.includes(14) ? 'c-red' : ''} text-capitalize`}> {ele?.user?.hireDate} </td>
                                        )}
                                        {/* <td className={`${ele?.errorLogs?.includes(15) ? 'c-red' : ''} text-capitalize`}> {ele?.user?.jobLevel} </td> */}
                                        <td className={`${ele?.errorLogs?.includes(16) ? 'c-red' : ''} text-capitalize`}> {ele?.user?.dateOfBirth} </td>
                                        {showEmployeeFields && (
                                          <td className={`${ele?.errorLogs?.includes(17) ? 'c-red' : ''} text-capitalize`}> {ele?.user?.salary} </td>
                                        )}
                                        {showEmployeeFields && (
                                          <td className={`${ele?.errorLogs?.includes(18) ? 'c-red' : ''} text-capitalize`}> {ele?.user?.satisfactionLevel} </td>
                                        )}
                                        {showEmployeeFields && (
                                          <td className={`${ele?.errorLogs?.includes(19) ? 'c-red' : ''} text-capitalize`}> {ele?.user?.satisfactionLevelDate} </td>
                                        )}
                                        {showEmployeeFields && (
                                          <td className={`${ele?.errorLogs?.includes(20) ? 'c-red' : ''} text-capitalize`}> {ele?.user?.performanceLevel} </td>
                                        )}
                                        {showEmployeeFields && (
                                          <td className={`${ele?.errorLogs?.includes(21) ? 'c-red' : ''} text-capitalize`}> {ele?.user?.performanceLevelDate} </td>
                                        )}
                                        {showEmployeeFields && (
                                          <td className={`${ele?.errorLogs?.includes(22) ? 'c-red' : ''} text-capitalize`}> {ele?.user?.enpsRating} </td>
                                        )}
                                      </tr>
                                    )
                                  })
                                }
                              </tbody>
                            </Table>
                          </div>
                        </Accordion.Body>
                      </Accordion.Item>
                      : ''
                  }
                  {
                    FileData?.properUsersData?.length ?
                      <Accordion.Item className="px-4" eventKey="5">
                        <Accordion.Header>
                          <div className={` dflexCenter w-100 justify-content-between`}>
                            <div className='dflexCenter gap-2'>
                              <Heading label='Users With Proper Data' variant='heading4' />
                            </div>
                            <span className={`c-yellow mx-3`}>{FileData?.properUsersData?.length || 0}</span>
                          </div>
                        </Accordion.Header>
                        <Accordion.Body>
                          <div className={Styles.usersListTable_main}>
                            <Table>
                              <thead>
                                <tr>
                                  <th>User ID</th>
                                  <th>First Name</th>
                                  <th>Last Name</th>
                                  <th>Email</th>
                                  {!isPhoneNumberOptional && <th>Phone Number</th>}
                                  <th>{jobTitleKey}</th>
                                  <th>{departmentKey}</th>
                                  {shouldIncludeSupervisorEmail && <th>Supervisor Email</th>}
                                  <th>{domainConfig?.brandName} Role</th>
                                  <th>DOB</th>
                                  <th>Address</th>
                                  <th>Gender</th>
                                  <th>Ethnicity</th>
                                  <th>Disability</th>
                                  {showEmployeeFields && <th>Tenure</th>}
                                  {showEmployeeFields && <th>Hire Date</th>}
                                  {/* <th>Job Level</th> */}
                                  {showEmployeeFields && <th>Annual Salary</th>}
                                  {showEmployeeFields && <th>User Assessment Score</th>}
                                  {showEmployeeFields && <th>User Assessment Date</th>}
                                  {showEmployeeFields && <th>Performance Review Score</th>}
                                  {showEmployeeFields && <th>Performance Review Date</th>}
                                  {showEmployeeFields && <th>eNPS Rating</th>}
                                </tr>
                              </thead>
                              <tbody>
                                {
                                  FileData?.properUsersData?.map((user, index) => {
                                    return (
                                      <tr key={index}>
                                        <td className={`text-capitalize`}>{user?.employeeId} </td>
                                        <td className={`text-capitalize`}>{user?.firstName}</td>
                                        <td className={`text-capitalize`}> {user?.lastName} </td>
                                        <td> {user?.email} </td>
                                        {!isPhoneNumberOptional && <td> {user?.phoneNumber} </td>}
                                        <td className={`text-capitalize`}> {user?.position} </td>
                                        <td className={`text-capitalize`}> {user?.department} </td>
                                        {isSupervisorRequired && <td className={`text-capitalize`}> {user?.supervisorEmail} </td>}
                                        <td className={`text-capitalize`}> {user?.role} </td>
                                        <td className={`text-capitalize`}> {user?.dateOfBirth} </td>
                                        <td className={`text-capitalize`}> {user?.location} </td>
                                        <td className={`text-capitalize`}> {user?.gender} </td>
                                        <td className={`text-capitalize`}> {user?.ethnicity} </td>
                                        <td className={`text-capitalize`}> {user?.disability} </td>
                                        {showEmployeeFields && <td className={`text-capitalize`}> {user?.tenure} </td>}
                                        {showEmployeeFields && <td className={`text-capitalize`}> {user?.hireDate} </td>}
                                        {/* <td className={`text-capitalize`}> {user?.jobLevel} </td> */}
                                        {showEmployeeFields && <td className={`text-capitalize`}> {user?.salary} </td>}
                                        {showEmployeeFields && <td className={`text-capitalize`}> {user?.satisfactionLevel} </td>}
                                        {showEmployeeFields && <td className={`text-capitalize`}> {user?.satisfactionLevelDate} </td>}
                                        {showEmployeeFields && <td className={`text-capitalize`}> {user?.performanceLevel} </td>}
                                        {showEmployeeFields && <td className={`text-capitalize`}> {user?.performanceLevelDate} </td>}
                                        {showEmployeeFields && <td className={`text-capitalize`}> {user?.enpsRating} </td>}
                                      </tr>
                                    )
                                  })
                                }
                              </tbody>
                            </Table>
                          </div>
                        </Accordion.Body>
                      </Accordion.Item>
                      : ''
                  }
                </Accordion>
                {
                  FileData?.properUsersData?.length ?
                    <div className="mt-3">
                      <p>Click on the below button to create users with proper data:</p>
                      <Button label="Continue" onClick={onCreateUsers} />
                    </div>
                    : ''
                }
                <BootstrapToast
                  show={ShowErrorToast}
                  setShow={setShowErrorToast}
                  body={
                    <>
                      {
                        FileMisORExtraCols?.missingColumns.length ?
                          <div>
                            Please add following missing columns:
                            {
                              FileMisORExtraCols?.missingColumns?.map((column, index) => {
                                return (
                                  <span key={index} className="text-capitalize mx-2">
                                    {
                                      column === "location" ? 'Address' : column.replace(/([a-z0-9])([A-Z])/g, '$1 $2')
                                    }
                                  </span>
                                )
                              })
                            }
                          </div>
                          : ''
                      }
                      {
                        FileMisORExtraCols?.extraColumns.length ?
                          <div>
                            Please remove following extra columns:
                            {
                              FileMisORExtraCols?.extraColumns?.map((column, index) => {
                                return (
                                  <span key={index} className="mx-2">{column}</span>
                                )
                              })
                            }
                          </div>
                          : ''
                      }
                    </>
                  }
                />

              </>
              : ''
          }

        </div>
        {/* MERGE AUTH  */}
        <div className={`${globalStyles.cardboxshadowqa} my-3`}>
          <Heading label="Sync User Data" variant="heading3" />
          <hr />
          <MergeAauthButton
            linkType="hris"
          />
          <div>
            {
              correctData?.length ?
                <div className="mt-3">
                  <p className="my-2">Your Users data is fetched in our system now you can download csv file below.</p>
                  <p className="my-2">Below is the users data which is correct and you can careate their accounts by uploading CSV file to our system.</p>
                  <ExportCSV data={correctData} />
                </div>
                : ''
            }
            {
              missingData?.length ?
                <div className="mt-3">
                  <p className="my-2">Below is the users data which is incorrect or misisng any field, you can download this CSV as well and do modification in the file so you can create accounts for these users..</p>
                  <ExportCSV data={missingData} />
                </div>
                : ''
            }
          </div>
        </div>
        {
          status === "pending" && getEmplTouched ? <UploadLoader text="Creating Accounts" /> :
            status === "pending" && !correctData.length && !missingData.length ? <UploadLoader text="Fetching Users" /> : ''
        }

        {
          ScanningFile === true ?
            <UploadLoader text="Scanning File" />
            :
            ''
        }
        <CommonModal
          show={ShowFullImportModal}
          setShow={(e) => setShowFullImportModal(e)}
          Component={
            <>
              <div className='text-center'>
                <div>
                  <img loading="lazy" src={delImg} alt="Delete Icon" className='img-fluid' />
                </div>
                <div className='my-3 mt-4'>
                  <Heading label='Are you Sure?' variant='heading2' />
                  <p className='my-2'>You want to continue with <b className="graphik-semibold c-red">Full Import</b></p>
                  <p className='my-2'>Full import will delete all users which are not included in csv file.</p>
                </div>
                <div className='mt-4'>
                  <Button type='button' color='primary' label='Cancel' onClick={() => setShowFullImportModal(false)} />
                  <Button type='button' color='secondary' label='Continue' onClick={createUsers} />
                </div>
              </div>
            </>
          }
        />
      </>

    </>
  );
};

export default EmployeeStep;
