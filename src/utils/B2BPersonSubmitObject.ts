export const createFinalObject = (FormValues, location, questionId, personaId) => {
    return {
        ...(personaId ? {} : {
            type: "B2B",
            questionId: questionId
        }),
        title: FormValues.personaTitle,
        industries: FormValues?.industry?.map(industry => industry._id) || [],
        channels: FormValues?.channel?.map(channel => channel._id) || [],
        jobTitles: FormValues?.jobTitles?.map(jobTitle => jobTitle._id) || [],
        meta: {
            location: location,
            companySize: { _id: FormValues.companySize?.title, value: FormValues.companySize?.title, title: FormValues.companySize?.title },
            revenue: { _id: FormValues.revenue?.title, value: FormValues.revenue?.title, title: FormValues.revenue?.title },
            generation: { _id: FormValues.generation?.title, value: FormValues.generation?.title, title: FormValues.generation?.title },
            educationLevel: { _id: FormValues.educationLevel?.title, value: FormValues.educationLevel?.title, title: FormValues.revenue?.title },
            purchasingHabits: FormValues.purchasingHabits,
            decisionMakingProcess: FormValues.decisionMakingProcess,
            productUsage: FormValues.productUsage,
            challenges: FormValues.challenges,
            goals: FormValues.goals,
            keyMessages: FormValues.keyMessages,
            valueProposition: FormValues.valueProposition,
            toneAndStyle: FormValues.toneAndStyle,
        }
    };
};
