export type PastPerformanceReviewSection = {
    title: string;
    items: { label: string; score: number }[];
    notes?: string;
};

export type PastPerformanceReview = {
    id: string;
    date: string;
    from: string;
    to: string;
    formTemplate: string;
    // Backward-compatible default sections (treated as supervisor evaluation if tabbed fields are missing)
    sections: PastPerformanceReviewSection[];
    // Tabbed content
    supervisorSections?: PastPerformanceReviewSection[];
    selfAssessmentSections?: PastPerformanceReviewSection[];
    // Videos
    meetingRecordingUrl?: string;
    selfAssessmentVideoUrl?: string;
    extraNotes?: string;
};

export const PastPerformanceReviewData: PastPerformanceReview[] = [
    {
        id: "rev-2023-01-05",
        date: "2023-01-05T00:00:00.000Z",
        from: "2022-01-02T00:00:00.000Z",
        to: "2023-01-01T00:00:00.000Z",
        formTemplate: "Employee Review Form",
        sections: [
            {
                title: "Section 1 - Job Performance (60% of total score)",
                items: [
                    { label: "Quality of Work", score: 4 },
                    { label: "Quantity of Work", score: 4 },
                ],
                notes:
                    "Shows a high level of productivity and delivers work of good quality. May benefit from additional support or guidance in certain situations to improve performance further.",
            },
            {
                title: "Section 2 - Personal Performance (20% of total score)",
                items: [
                    { label: "Dependability", score: 4 },
                    { label: "Attendance and Punctuality", score: 4 },
                    { label: "Interpersonal Skills", score: 4 },
                    { label: "Flexibility", score: 4 },
                    { label: "Communication Skills", score: 4 },
                    { label: "Teamwork", score: 4 },
                    { label: "Customer Service", score: 4 },
                ],
                notes:
                    "Maintains a positive attitude and is a reliable team member, always willing to assist others and contribute to the team’s success.",
            },
            {
                title: "Section 3 - Personal Improvement (20% of total score)",
                items: [
                    { label: "Change environmental support", score: 4 },
                    { label: "Quality improvement support", score: 4 },
                    { label: "Professional Growth", score: 4 },
                    { label: "Developmental goal accomplishment", score: 4 },
                ],
                notes:
                    "Shows consistent interest in learning and improving, actively seeking out feedback and applying it to personal development.",
            },
        ],
        supervisorSections: [
            {
                title: "Section 1 - Job Performance (60% of total score)",
                items: [
                    { label: "Quality of Work", score: 4 },
                    { label: "Quantity of Work", score: 4 },
                ],
                notes:
                    "Shows a high level of productivity and delivers work of good quality. May benefit from additional support or guidance in certain situations to improve performance further.",
            },
            {
                title: "Section 2 - Personal Performance (20% of total score)",
                items: [
                    { label: "Dependability", score: 4 },
                    { label: "Attendance and Punctuality", score: 4 },
                    { label: "Interpersonal Skills", score: 4 },
                    { label: "Flexibility", score: 4 },
                    { label: "Communication Skills", score: 4 },
                    { label: "Teamwork", score: 4 },
                    { label: "Customer Service", score: 4 },
                ],
                notes:
                    "Maintains a positive attitude and is a reliable team member, always willing to assist others and contribute to the team’s success.",
            },
            {
                title: "Section 3 - Personal Improvement (20% of total score)",
                items: [
                    { label: "Change environmental support", score: 4 },
                    { label: "Quality improvement support", score: 4 },
                    { label: "Professional Growth", score: 4 },
                    { label: "Developmental goal accomplishment", score: 4 },
                ],
                notes:
                    "Shows consistent interest in learning and improving, actively seeking out feedback and applying it to personal development.",
            },
        ],
        selfAssessmentSections: [
            {
                title: "Section 1 - Job Performance (60% of total score)",
                items: [
                    { label: "Quality of Work", score: 4 },
                    { label: "Quantity of Work", score: 4 },
                ],
                notes:
                    "Employee notes: I consistently meet deadlines and collaborate well with the team.",
            },
            {
                title: "Section 2 - Personal Performance (20% of total score)",
                items: [
                    { label: "Dependability", score: 4 },
                    { label: "Communication Skills", score: 4 },
                    { label: "Teamwork", score: 4 },
                ],
                notes:
                    "Employee notes: I’ve focused on proactive communication and supporting teammates during peak workload.",
            },
        ],
        extraNotes:
            "Overall strong performance for the review period. Focus next quarter on proactively sharing progress updates and documenting achievements throughout the year.",
    },
    {
        id: "rev-2022-01-05",
        date: "2022-01-05T00:00:00.000Z",
        from: "2021-01-01T00:00:00.000Z",
        to: "2022-01-01T00:00:00.000Z",
        formTemplate: "Employee Review Form",
        sections: [
            {
                title: "Section 1 - Job Performance (60% of total score)",
                items: [
                    { label: "Quality of Work", score: 3 },
                    { label: "Quantity of Work", score: 4 },
                ],
                notes:
                    "Meets expectations overall. Recommend adding a lightweight quality checklist before submitting final work.",
            },
            {
                title: "Section 2 - Personal Performance (20% of total score)",
                items: [
                    { label: "Dependability", score: 4 },
                    { label: "Attendance and Punctuality", score: 4 },
                    { label: "Interpersonal Skills", score: 4 },
                    { label: "Flexibility", score: 3 },
                    { label: "Communication Skills", score: 4 },
                    { label: "Teamwork", score: 4 },
                    { label: "Customer Service", score: 4 },
                ],
                notes:
                    "Strong collaborator and communicator. Continue strengthening adaptability during changing priorities.",
            },
            {
                title: "Section 3 - Personal Improvement (20% of total score)",
                items: [
                    { label: "Change environmental support", score: 3 },
                    { label: "Quality improvement support", score: 4 },
                    { label: "Professional Growth", score: 4 },
                    { label: "Developmental goal accomplishment", score: 3 },
                ],
                notes:
                    "Solid progress. Track goals weekly to improve follow-through and visibility.",
            },
        ],
        supervisorSections: [
            {
                title: "Section 1 - Job Performance (60% of total score)",
                items: [
                    { label: "Quality of Work", score: 3 },
                    { label: "Quantity of Work", score: 4 },
                ],
                notes:
                    "Meets expectations overall. Recommend adding a lightweight quality checklist before submitting final work.",
            },
            {
                title: "Section 2 - Personal Performance (20% of total score)",
                items: [
                    { label: "Dependability", score: 4 },
                    { label: "Attendance and Punctuality", score: 4 },
                    { label: "Interpersonal Skills", score: 4 },
                    { label: "Flexibility", score: 3 },
                    { label: "Communication Skills", score: 4 },
                    { label: "Teamwork", score: 4 },
                    { label: "Customer Service", score: 4 },
                ],
                notes:
                    "Strong collaborator and communicator. Continue strengthening adaptability during changing priorities.",
            },
            {
                title: "Section 3 - Personal Improvement (20% of total score)",
                items: [
                    { label: "Change environmental support", score: 3 },
                    { label: "Quality improvement support", score: 4 },
                    { label: "Professional Growth", score: 4 },
                    { label: "Developmental goal accomplishment", score: 3 },
                ],
                notes:
                    "Solid progress. Track goals weekly to improve follow-through and visibility.",
            },
        ],
        selfAssessmentSections: [
            {
                title: "Section 1 - Job Performance (60% of total score)",
                items: [
                    { label: "Quality of Work", score: 3 },
                    { label: "Quantity of Work", score: 4 },
                ],
                notes:
                    "Employee notes: I improved turnaround time and maintained consistent output across projects.",
            },
        ],
        extraNotes:
            "Good momentum overall. Recommend defining 2-3 measurable goals for the next period and reviewing mid-cycle.",
    },
];