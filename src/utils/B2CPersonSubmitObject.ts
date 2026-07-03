export const createB2CFinalObject = (FormValues, location, questionId, personaId) => {
    return {
        ...(personaId ? {} : {
            type: "B2C",
            questionId: questionId
        }),
        title: FormValues.personaTitle,
        industryIds: FormValues?.industry?.map(industry => industry._id) || [],
        channelIds: FormValues?.channel?.map(channel => channel._id) || [],
        jobTitleIds: FormValues?.jobTitles?.map(jobTitle => jobTitle._id) || [],
        meta: {
            location: location,
            generation: { _id: FormValues.generation?.title, value: FormValues.generation?.title, title: FormValues.generation?.title },
            gender: { _id: FormValues.gender?.title, value: FormValues.gender?.title, title: FormValues.gender?.title },
            income: FormValues.income,
            lifeStyle: FormValues.lifeStyle,
            interest: FormValues.interest,
            challenges: FormValues.challenges,
            goals: FormValues.goals,
            purchasingHabits: FormValues.purchasingHabits,
            brandLoyalty: FormValues.brandLoyalty,
            usageRate: FormValues.usageRate,
            keyMessages: FormValues.keyMessages,
            valueProposition: FormValues.valueProposition,
            toneAndStyle: FormValues.toneAndStyle,
        }
    };
};
