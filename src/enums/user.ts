export enum Ethnicity_Codes {
    White = 'WHITE',
    Black = 'BLACK',
    Hispanic = 'HISPANIC',
    Asian = 'ASIAN',
    Pacific_Islander = 'PACIFIC ISLANDER',
    American_Indian = 'AMERICAN INDIAN',
    Two_or_More_Races = 'TWO OR MORE RACES',
    Prefer_not_to_disclose = 'PREFER NOT TO DISCLOSE',
}

const Ethnicity_Codes_Array = [
    {
        _id: Ethnicity_Codes.White,
        title: 'White'
    },
    {
        _id: Ethnicity_Codes.Black,
        title: 'Black'
    },
    {
        _id: Ethnicity_Codes.Hispanic,
        title: 'Hispanic'
    },
    {
        _id: Ethnicity_Codes.Asian,
        title: 'Asian'
    },
    {
        _id: Ethnicity_Codes.Pacific_Islander,
        title: 'Pacific Islander'
    },
    {
        _id: Ethnicity_Codes.American_Indian,
        title: 'American Indian'
    },
    {
        _id: Ethnicity_Codes.Two_or_More_Races,
        title: 'Two or More Races'
    },
    {
        _id: Ethnicity_Codes.Prefer_not_to_disclose,
        title: 'Prefer not to disclose'
    }

]


enum PersonOfColor {
    BLACK = "Black",
    ASIAN = "Asian",
    LATINO_LATINA = "Latino Latina",
    NATIVE_AMERICAN = "Native American",
    PACIFIC_ISLANDER = "Pacific Islander",
    MULTIRACIAL = "Multiracial",
    OTHER = "Other"
}

const PersonOfColor_Array = [
    {
        _id: PersonOfColor.BLACK,
        title: 'Black'
    },
    {
        _id: PersonOfColor.ASIAN,
        title: 'Asian'
    },
    {
        _id: PersonOfColor.LATINO_LATINA,
        title: 'Latino Latina'
    },
    {
        _id: PersonOfColor.NATIVE_AMERICAN,
        title: 'Native American'
    },
    {
        _id: PersonOfColor.PACIFIC_ISLANDER,
        title: 'Pacific Islander'
    },
    {
        _id: PersonOfColor.MULTIRACIAL,
        title: 'Multiracial'
    },
    {
        _id: PersonOfColor.OTHER,
        title: 'Other'
    },
]



enum jobLevel_Enums {
    Entry_level = "ENTRY-LEVEL",
    Mid_level = "MID-LEVEL",
    Senior_level = "SENIOR-LEVEL",
    Manager = "MANAGER",
    Director = "DIRECTOR",
    Vice_President = "VICE PRESIDENT",
    Executive = "EXECUTIVE",
}


const jobLevel_Enums_Array = [
    {
        _id: jobLevel_Enums.Entry_level,
        title: 'Entry-level'
    },
    {
        _id: jobLevel_Enums.Mid_level,
        title: 'Mid-level'
    },
    {
        _id: jobLevel_Enums.Senior_level,
        title: 'Senior-level'
    },
    {
        _id: jobLevel_Enums.Manager,
        title: 'Manager'
    },
    {
        _id: jobLevel_Enums.Director,
        title: 'Director'
    },
    {
        _id: jobLevel_Enums.Executive,
        title: 'Executive'
    },

]


export { Ethnicity_Codes_Array, PersonOfColor_Array, jobLevel_Enums_Array }