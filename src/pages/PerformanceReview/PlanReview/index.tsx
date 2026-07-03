import React, { useEffect, useMemo, useState } from 'react';
import { Row, Col, Modal } from 'react-bootstrap';
import { useDispatch } from 'react-redux';
import { useNavigate, useParams } from 'react-router-dom';
import { toast } from 'react-toastify';
import Button from 'src/components/common/Button';
import Loader from 'src/components/Loader';
import Styles from './styles.module.scss';
import Heading from 'src/components/common/Heading';
import check from 'src/assets/CHECK.png';
import SurveyReader from 'src/components/Survey/SurveyReader';
import SurveyTemplateServices from 'src/Services/surveytemplate.service';
import { useCreatePerformanceReview } from 'src/hooks/form/usePerformanceReview';

import { useConfiguration } from 'src/hooks/useConfiguration';
import { AppDispatch } from 'src/store';
import { fetchAllConfigurationMeta } from 'src/store/apps/global';
import { getTodayDate } from 'src/utils/date';
import ProfileServices from 'src/Services/profile.service';


const EMPLOYEE_REVIEW_FORM_IDENTIFIER = 'performance.review.employee.review.form';
const INTERIM_EVALUATION_FORM_IDENTIFIER = 'performance.review.interim.evaluation.form';

function getSurveyTemplateIdFromConfigurationMeta(meta: unknown): string {
    if (!meta || typeof meta !== 'object') return '';
    const obj = meta as Record<string, unknown>;
    const id = obj.surveyTemplateId ?? obj.templateId ?? obj.survey_template_id;
    return typeof id === 'string' ? id : '';
}

function getSurveyJsonFromConfigurationMeta(meta: unknown): any | null {
    if (!meta) return null;

    // Sometimes meta itself might be a JSON string.
    if (typeof meta === 'string') {
        try {
            return JSON.parse(meta);
        } catch {
            return null;
        }
    }

    if (typeof meta !== 'object') return null;
    const obj = meta as Record<string, unknown>;

    // In configuration collection, SurveyJS template is often stored under `meta.template`.
    const template = obj.template;
    if (template) {
        if (typeof template === 'string') {
            try {
                return JSON.parse(template);
            } catch {
                // fallthrough
            }
        }
        if (typeof template === 'object') return template;
    }

    const survey = obj.survey ?? obj.surveyJson ?? obj.survey_json ?? obj.json;
    if (!survey) return null;

    if (typeof survey === 'string') {
        try {
            return JSON.parse(survey);
        } catch {
            return null;
        }
    }

    if (typeof survey === 'object') return survey;
    return null;
}

const PlanPerformanceReview: React.FC = () => {
    const dispatch = useDispatch<AppDispatch>();
    const navigate = useNavigate();
    const params = useParams();
    const userIdFromRoute = params?.id as string | undefined;

    const { createPerformanceReview, isCreating, resetStatus } = useCreatePerformanceReview();

    const employeeReviewConfig = useConfiguration(EMPLOYEE_REVIEW_FORM_IDENTIFIER);
    const interimEvaluationConfig = useConfiguration(INTERIM_EVALUATION_FORM_IDENTIFIER);

    const [selectedForm, setSelectedForm] = useState<string | null>(null);
    const [reviewPeriod, setReviewPeriod] = useState({
        startDate: '',
        endDate: ''
    });
    const [dueDate, setDueDate] = useState('');
    const [showSuccessModal, setShowSuccessModal] = useState(false);
    const [selectedSurveyJson, setSelectedSurveyJson] = useState<any | null>(null);
    const [selectedSurveyLoading, setSelectedSurveyLoading] = useState(false);
    const today = useMemo(() => getTodayDate(), []);
    const [profileUser, setProfileUser] = useState<any>(null);
    const [profileUserLoading, setProfileUserLoading] = useState(false);

    const employeeName = useMemo(() => {
        const first = profileUser?.firstName || '';
        const last = profileUser?.lastName || '';
        return `${first} ${last}`.trim() || 'Employee';
    }, [profileUser]);

    useEffect(() => {
        // Configurations are not guaranteed to be preloaded on app start.
        // If they are missing, fetch all configurations once.
        const missingEmployee = !employeeReviewConfig?._id;
        const missingInterim = !interimEvaluationConfig?._id;
        if (missingEmployee || missingInterim) {
            dispatch(fetchAllConfigurationMeta('getConfig'));
        }
    }, [dispatch, employeeReviewConfig?._id, interimEvaluationConfig?._id]);

    useEffect(() => {
        const loadUser = async () => {
            if (!userIdFromRoute) return;
            try {
                setProfileUserLoading(true);
                const res = await ProfileServices.get(userIdFromRoute);
                setProfileUser(res?.data?.data || null);
            } catch {
                setProfileUser(null);
            } finally {
                setProfileUserLoading(false);
            }
        };

        loadUser();
    }, [userIdFromRoute]);

    const handleFormSelect = (formId: string) => {
        setSelectedForm(formId);
    };

    const toISODateStart = (yyyyMmDd: string) => {
        if (!yyyyMmDd) return '';
        return `${yyyyMmDd}T00:00:00.000Z`;
    };

    const handleSendForm = async () => {
        if (!selectedForm) {
            toast.error('Please select a form.');
            return;
        }
        if (!userIdFromRoute) {
            toast.error('Missing user id.');
            return;
        }
        if (!reviewPeriod.startDate || !reviewPeriod.endDate) {
            toast.error('Please select a review period.');
            return;
        }
        if (!dueDate) {
            toast.error('Please select a self-assessment due date.');
            return;
        }

        try {
            await createPerformanceReview({
                templateIdentifier: selectedForm,
                reviewPeriodFrom: toISODateStart(reviewPeriod.startDate),
                reviewPeriodTo: toISODateStart(reviewPeriod.endDate),
                selfAssessmentDueDate: toISODateStart(dueDate),
                userId: userIdFromRoute,
            });

            resetStatus();
            toast.success('Assessment sent.');
            navigate('/setting/direct-reports');
        } catch {
            // toast is handled in redux slice
        }
    };

    const handleCloseModal = () => {
        setShowSuccessModal(false);
        resetStatus();
        // Optionally reset form or navigate away
    };

    const handleOkModal = () => {
        setShowSuccessModal(false);
        resetStatus();
        navigate('/setting/direct-reports');
    };

    const forms = useMemo(() => {
        return [
            {
                id: EMPLOYEE_REVIEW_FORM_IDENTIFIER,
                title: 'Employee Review Form',
                subtitle: '',
                meta: employeeReviewConfig?.meta,
            },
            {
                id: INTERIM_EVALUATION_FORM_IDENTIFIER,
                title: 'Interim (30/60/90 Day) Evaluation',
                subtitle: '',
                meta: interimEvaluationConfig?.meta,
            },
        ];
    }, [employeeReviewConfig?.meta, interimEvaluationConfig?.meta]);

    const selectedFormData = forms.find(f => f.id === selectedForm);

    useEffect(() => {
        let cancelled = false;

        const loadSurveyFromMeta = async () => {
            setSelectedSurveyJson(null);
            if (!selectedFormData) return;

            const meta = (selectedFormData as any)?.meta;
            const fromMeta = getSurveyJsonFromConfigurationMeta(meta);
            if (fromMeta) {
                setSelectedSurveyJson(fromMeta);
                return;
            }

            const templateId = getSurveyTemplateIdFromConfigurationMeta(meta);
            if (!templateId) return;

            try {
                setSelectedSurveyLoading(true);
                const res = await SurveyTemplateServices.getById(templateId);
                // API shape in this repo: { data: { data: <template> } }
                const template = res?.data?.data;
                const rawSurvey = template?.survey;

                let parsed: any = null;
                if (typeof rawSurvey === 'string') {
                    try {
                        parsed = JSON.parse(rawSurvey);
                    } catch {
                        parsed = null;
                    }
                } else if (typeof rawSurvey === 'object') {
                    parsed = rawSurvey;
                }

                if (!cancelled) setSelectedSurveyJson(parsed);
            } catch {
                if (!cancelled) setSelectedSurveyJson(null);
            } finally {
                if (!cancelled) setSelectedSurveyLoading(false);
            }
        };

        loadSurveyFromMeta();
        return () => {
            cancelled = true;
        };
    }, [selectedFormData?.id, (selectedFormData as any)?.meta]);

    return (
        <>
            {/* {isCreating ? (
                <div className={Styles.loaderOverlay}>
                    <Loader />
                </div>
            ) : null} */}
            <div className={Styles.planReviewContainer}>
            <Heading label="Plan Performance Review" variant="heading1" customClasses="mx-4 my-2" />
            <Row className="g-0">
                <Col lg={4} className={Styles.leftSection}>
                    <div className={Styles.planSection}>
                        <h2 className={Styles.mainTitle}>Plan a Performance Review</h2>
                        <p className={Styles.subtitle}>
                            Select a self-assessment form for {employeeName} to complete.
                        </p>
                        <p className={Styles.description}>
                            After they complete the self-assessment, you can review their answers and use the same form to assess their performance yourself.
                        </p>

                        {/* Form Selection */}
                        <div className={Styles.formSelection}>
                            {forms.map((form) => (
                                <div
                                    key={form.id}
                                    className={`${Styles.formOption} ${selectedForm === form.id ? Styles.selected : ''}`}
                                    onClick={() => handleFormSelect(form.id)}
                                >
                                    <div className={Styles.formTitle}>{form.title}</div>
                                    {form.subtitle ? <div className={Styles.formSubtitle}>{form.subtitle}</div> : null}
                                </div>
                            ))}
                        </div>

                        {/* Review Period */}
                        <div className={Styles.dateSection}>
                            <h3 className={Styles.sectionTitle}>Review Period</h3>
                            <div className={Styles.dateInputs}>
                                <input
                                    type="date"
                                    placeholder="Start Date (MM/DD/YYYY)"
                                    value={reviewPeriod.startDate}
                                    onChange={(e) => {
                                        const next = e.target.value;
                                        setReviewPeriod({ ...reviewPeriod, startDate: next });
                                    }}
                                    className={Styles.dateInput}
                                />
                                <span className={Styles.dateSeparator}>to</span>
                                <input
                                    type="date"
                                    placeholder="End Date (MM/DD/YYYY)"
                                    value={reviewPeriod.endDate}
                                    min={reviewPeriod.startDate}
                                    onChange={(e) => {
                                        const next = e.target.value;
                                        // Prevent end date from being earlier than start date
                                        if (reviewPeriod.startDate && next < reviewPeriod.startDate) {
                                            return;
                                        }
                                        setReviewPeriod({ ...reviewPeriod, endDate: next });
                                    }}
                                    className={Styles.dateInput}
                                />
                            </div>
                        </div>

                        {/* Self-Assessment Due Date */}
                        <div className={Styles.dateSection}>
                            <h3 className={Styles.sectionTitle}>Self-Assessment Due Date</h3>
                            <p className={Styles.dueDescription}>
                                The employee must complete the self-assessment form and submit their response by:
                            </p>
                            <input
                                type="date"
                                placeholder="Due Date (MM/DD/YYYY)"
                                value={dueDate}
                                min={today}
                                onChange={(e) => {
                                    const next = e.target.value;
                                    // Prevent setting due date to past dates
                                    if (next && next < today) {
                                        return;
                                    }
                                    setDueDate(next);
                                }}
                                className={Styles.dateInput}
                            />
                        </div>

                        {/* Send Button */}
                        <Button
                            label="Send Form"
                            variant="filled"
                            size="medium"
                            onClick={handleSendForm}
                            disable={!selectedForm || isCreating}
                            isLoading={isCreating}
                            className={Styles.sendButton}
                        />
                    </div>
                </Col>

                <Col lg={8} className={Styles.rightSection}>
                    <div className={Styles.previewSection}>
                        <div className={Styles.previewHeader}>
                            <h2 className={Styles.previewTitle}>Form Preview</h2>
                            {selectedForm ? (
                                <p className={Styles.previewSubtitle}>
                                    This is the form that will be sent to {employeeName}. You will have the chance
                                    to fill it out later.
                                </p>
                            ) : null}
                        </div>

                        {!selectedForm ? (
                            <div className={Styles.previewPanel}>
                                <div className={Styles.emptyPreview}>
                                    <p>Select a form to preview it here.</p>
                                </div>
                            </div>
                        ) : (
                            <div className={Styles.previewPanel}>
                                <div className={Styles.previewBody}>
                                    {selectedSurveyLoading ? (
                                        <div className={Styles.emptyPreview}>
                                            <p>Loading preview…</p>
                                        </div>
                                    ) : selectedSurveyJson ? (
                                        <div className={Styles.surveyPreview}>
                                            <SurveyReader
                                                selectedSurvey={selectedSurveyJson}
                                                onSurveyReady={(survey) => {
                                                    survey.mode = "display";
                                                    survey.readOnly = false;
                                                    survey.showCompletedPage = false;
                                                }}
                                            />
                                        </div>
                                    ) : (
                                        <div className={Styles.emptyPreview}>
                                            <p>Form template is not configured.</p>
                                        </div>
                                    )}
                                </div>
                            </div>
                        )}
                    </div>
                </Col>
            </Row>

            {/* Success Modal */}
            <Modal
                show={showSuccessModal}
                onHide={handleCloseModal}
                centered
                className={Styles.successModal}
            >
                <Modal.Body className={Styles.successModalBody}>
                    <button
                        className={Styles.closeButton}
                        onClick={handleCloseModal}
                        aria-label="Close"
                    >
                        ×
                    </button>
                    <div className="d-flex align-items-center justify-content-center">
                        <img src={check} alt="Checkmark" className={Styles.checkmarkIcon} />
                    </div>
                    <h3 className={`${Styles.modalTitle} text-center`}>Assessment Sent!</h3>
                    <p className={`${Styles.modalMessage} text-center`}>
                        You will receive a notification when {employeeName} completes the form.
                    </p>
                    <div className="d-flex justify-content-center mb-3">
                        <Button
                            label="OK"
                            variant="filled"
                            size="medium"
                            onClick={handleOkModal}
                            className={Styles.okButton}
                        />
                    </div>

                </Modal.Body>
            </Modal>
            </div>
        </>
    );
};

export default PlanPerformanceReview;
