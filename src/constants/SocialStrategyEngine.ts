import React from 'react';
import { FaImage, FaTiktok, FaFileAlt, FaArrowRight } from 'react-icons/fa';
import { FaLinkedin, FaXTwitter, FaInstagram, FaThreads, FaYoutube, FaFacebookF, FaPinterest, FaGoogle } from "react-icons/fa6";
import { RiVideoLine } from 'react-icons/ri';


import { SocialStrategyAccounts, SocialStrategyContentType, SocialStrategyMediaType } from "src/enums/socialStrategyEnum";

const DepartmentImg = "https://stgstretegic.blob.core.windows.net/dashboard-assets/assets/OKR Circles/Departments.png";
const StepsImg = "https://stgstretegic.blob.core.windows.net/dashboard-assets/assets/OKR Circles/Steps.png";
const WorkspacePlaceholder = "https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/Logo/stretegicLogo.png"
const img2 = 'https://stgstretegic.blob.core.windows.net/dashboard-assets/NewDesignAssests/Icons/img2.png'

export const staticWidgetsData = [
    { title: 'Engagement Rate', value: '45.5k' },
    { title: 'Traffic from Social', value: '24.5k' },
    { title: 'Leads from Social', value: '243' },
    { title: 'Social Conversion Rate', value: '7.2%' },
];
export const OKRProgressCardData = [
    {
        title: 'Expand Enterprise Customer Base',
        completed: '45.5',
        status: "Active",
        keyResults: [
            { label: "Close 10 new enterprise deals", percent: 60, color: "#2394AE" },
            { label: "Engage with 25 leads", percent: 30, color: "#28a745" },
            { label: "Go with other leads", percent: 10, color: "#F5A41D" },
        ],
        campaigns: ["LinkedIn Ads", "Webinar Series", "Execution Thought Leadership"]
    },
    {
        title: 'Increase Market Share by 10%',
        completed: '24.5',
        status: "Active",
        keyResults: [
            { label: "Launch new product line", percent: 20, color: "#2394AE" },
            { label: "Optimize pricing model", percent: 40, color: "#F5A41D" },
        ],
        campaigns: ["Email Outreach", "Social Media Push"]
    },
];
export const campaignPostData = [
    {
        type: "IMAGE POST",
        title: "Consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore...",
        date: "2022-08-01T12:00:00",
        impressions: 1200,
        users: 800,
        clicks: 450,
        img: DepartmentImg,
    },
    {
        type: "VIDEO POST",
        title: "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut al...",
        date: "2022-08-02T12:00:00",
        impressions: 950,
        users: 620,
        clicks: 310,
        img: StepsImg,

    },
    {
        type: "TEXT POST",
        title: "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat...",
        date: "2022-08-03T12:00:00",
        impressions: 1000,
        users: 700,
        clicks: 390,
    },
];
export const performGoalTabData = [
    {
        title: 'Expand Enterprise Customer Base',
        completed: '45.5',
        status: "Active",
        keyResults: [
            { label: "Close 10 new enterprise deals", percent: 60, color: "#2394AE" },
            { label: "Engage with 25 leads", percent: 30, color: "#28a745" },
            { label: "Go with other leads", percent: 10, color: "#F5A41D" },
        ],
        campaigns: ["LinkedIn Ads", "Webinar Series", "Execution Thought Leadership"]
    },
    {
        title: 'Increase Market Share by 10%',
        completed: '24.5',
        status: "Active",
        keyResults: [
            { label: "Launch new product line", percent: 20, color: "#2394AE" },
            { label: "Optimize pricing model", percent: 40, color: "#F5A41D" },
        ],
        campaigns: ["Email Outreach", "Social Media Push"]
    },
];
export const contentThemeCalData = [
    {
        week: 'May 6-12',
        thember: 'Radiology',
        objective: 'Expand Enterprise Comapny',
        channel: 'ary'
    },
    {
        week: 'May 13-19',
        thember: 'Cardiology',
        objective: 'Opening new Compan',
        channel: 'ary'
    },
    {
        week: 'May-20',
        thember: 'Pathology',
        objective: 'Grow Enterprise Team',
        channel: 'ary'
    },
    {
        week: 'May-10',
        thember: 'Pathology',
        objective: 'Colapse Comapny',
        channel: 'ary'
    }
];
export const socialChannelsData = [
    {
        platform: 'LinkedIn',
        icon: 'linkedin', // Optional for icon logic
        primaryAudience: 'Enterprise Decision Makers',
        contentFocus: 'Industry Expertise',
        postingFrequency: '3x Weekly',
        primaryGoal: 'Lead Generation',
    },
    {
        platform: 'X',
        icon: 'twitter', // Can be used to load respective icon
        primaryAudience: 'Tech Industry/Media',
        contentFocus: 'News/Updates',
        postingFrequency: 'Daily',
        primaryGoal: 'Brand Awareness',
    },
    {
        platform: 'Instagram',
        icon: 'instagram',
        primaryAudience: 'Creative Professionals',
        contentFocus: 'Visual Storytelling',
        postingFrequency: '3x Weekly',
        primaryGoal: 'Brand Engagement',
    },
    {
        platform: 'LinkedIn',
        icon: 'linkedin', // Optional for icon logic
        primaryAudience: 'Enterprise Decision Makers',
        contentFocus: 'Industry Expertise',
        postingFrequency: '3x Weekly',
        primaryGoal: 'Lead Generation',
    },
    {
        platform: 'X',
        icon: 'twitter', // Can be used to load respective icon
        primaryAudience: 'Tech Industry/Media',
        contentFocus: 'News/Updates',
        postingFrequency: 'Daily',
        primaryGoal: 'Brand Awareness',
    },
    {
        platform: 'Instagram',
        icon: 'instagram',
        primaryAudience: 'Creative Professionals',
        contentFocus: 'Visual Storytelling',
        postingFrequency: '3x Weekly',
        primaryGoal: 'Brand Engagement',
    },
];

export const initialColors = [
    { name: "Black", hex: "#000000" },
    { name: "Blue_Classic", hex: "#2394AE" },
    { name: "Blue_Dark", hex: "#233849" },
    { name: "Blue_Medium", hex: "#1E70A0" },
    { name: "White", hex: "#FFFFFF" },
];
export const brandLogos = [
    { name: "Icon.png", url: WorkspacePlaceholder },
    { name: "Logo_Black.png", url: img2 },
    { name: "Logo_Color.png", url: WorkspacePlaceholder },
];
export const brandImagery = [
    { name: "Brand Strategy.png", url: WorkspacePlaceholder },
    { name: "CX.png", url: img2 },
];
export const Ad_Campaign_Prompt = "Create a polished advertising campaign asset that promotes innovative, AI-powered solutions tailored to the retail industry. The content should focus on engaging retail professionals who are aiming to drive growth, enhance customer loyalty, and improve in-store engagement. Craft a strong headline that communicates transformation or modernization within retail operations, paired with a subheadline that briefly addresses common challenges such as declining foot traffic or fragmented customer data. Visually, the asset should depict a confident retail employee or manager using technology, such as a tablet, within a modern, clean store environment. Include subtle digital or data-related visual elements to reinforce the tech-forward message. Ensure there is a clear and professional call-to-action button, such as “Learn More”, and maintain a tone that feels professional, forward-thinking, and approachable. The final design should be suitable for use in digital ads, social media banners, or landing page hero sections";
export const Recognition_Stories_Prompt = "Develop a human-centered recognition story asset that highlights an employee's achievement within the retail environment. The asset should share a short, inspiring narrative that focuses on an employee's success, whether through outstanding service, sales achievements, or leadership. Use a warm and authentic tone, accompanied by an image that shows the employee smiling or being recognized in a professional yet relatable retail setting. Include a motivating headline, such as “Employee Spotlight” or “Celebrating Success”, along with a real or imagined quote from the employee about their experience working in the company. This content should be suitable for sharing as internal communication, social media posts, or on company career pages.";
export const Recruitment_Campaign_Prompt = "Create an engaging recruitment campaign asset aimed at attracting new talent to the retail industry. Focus the messaging on career growth, teamwork, and a positive, dynamic work environment. Use a motivational headline such as “Join the Future of Retail” or “Grow Your Career With Us”, supported by professional imagery showing a diverse team of retail employees working together or engaging happily with customers. Optionally, include a brief testimonial or quote from a current employee about their personal development or satisfaction working with the company. Ensure there is a clear call-to-action button like “Apply Now” to encourage conversions. Maintain a tone that feels aspirational, welcoming, and professional. This asset should be designed for use on job boards, recruitment websites, or professional social network.";
export const Image_Quotes_Prompt = "Design an inspirational content asset that combines a professional retail-related image with a motivational or leadership-focused quote. The background image should reflect a modern retail environment, such as shelves, storefronts, or retail employees interacting with customers. Overlay the chosen quote using an elegant and clear font, ensuring high readability without cluttering the visual. The tone should feel uplifting, professional, and modern, suitable for audiences seeking inspiration around innovation, teamwork, or business growth. The final image + quote combination should be formatted appropriately for social media sharing across platforms like LinkedIn, Instagram, or Facebook.";




// UI options: label + icons; apiType is the contentType sent to the API
export const fileTypeMapping = [
    {
        id: SocialStrategyMediaType.TEXT_TO_IMAGE,
        label: "Text to Image",
        apiType: SocialStrategyContentType.IMAGE,
        iconLeft: FaFileAlt,
        iconRight: FaImage,
        iconArrow: FaArrowRight,
    },
    {
        id: SocialStrategyMediaType.TEXT_TO_VIDEO,
        label: "Text to Video",
        apiType: SocialStrategyContentType.VIDEO,
        iconLeft: FaFileAlt,
        iconRight: RiVideoLine,
        iconArrow: FaArrowRight,
    },
    {
        id: SocialStrategyMediaType.IMAGE_TO_VIDEO,
        label: "Image to Video",
        apiType: SocialStrategyContentType.VIDEO,
        iconLeft: FaImage,
        iconRight: RiVideoLine,
        iconArrow: FaArrowRight,
    },
    {
        id: SocialStrategyMediaType.UGC,
        label: "UGC Video",
        apiType: SocialStrategyContentType.UGC,
        iconLeft: RiVideoLine,
        iconRight: RiVideoLine,
        iconArrow: FaArrowRight,
    },
];

export const platformIconMapping = [
  { account: SocialStrategyAccounts.LINKEDIN, Icon: FaLinkedin },
  { account: SocialStrategyAccounts.TWITTER, Icon: FaXTwitter },
  { account: SocialStrategyAccounts.INSTAGRAM, Icon: FaInstagram },
  { account: SocialStrategyAccounts.YOUTUBE, Icon: FaYoutube },
  { account: SocialStrategyAccounts.FACEBOOK, Icon: FaFacebookF },
  { account: SocialStrategyAccounts.PINTEREST, Icon: FaPinterest },
  { account: SocialStrategyAccounts.GMB, Icon: FaGoogle },
  { account: SocialStrategyAccounts.THREADS, Icon: FaThreads },
  { account: SocialStrategyAccounts.TIKTOK, Icon: FaTiktok },
];


export const UGC_AVATAR_VALUES = [
    "emily_vertical_primary", "emily_vertical_secondary", "marcus_vertical_primary", "marcus_vertical_secondary",
    "mira_vertical_primary", "mira_vertical_secondary", "jasmine_vertical_primary", "jasmine_vertical_secondary",
    "jasmine_vertical_walking", "aisha_vertical_walking", "elena_vertical_primary", "elena_vertical_secondary",
    "any_male_vertical_primary", "any_female_vertical_primary", "any_male_vertical_secondary", "any_female_vertical_secondary",
    "any_female_vertical_walking", "emily_primary", "emily_side", "marcus_primary", "marcus_side", "aisha_walking",
    "elena_primary", "elena_side", "any_male_primary", "any_female_primary", "any_male_side", "any_female_side",
]
const formatAvatarLabel = (value: string) =>
    value.split("_").map((w) => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase()).join(" ");

export const UGC_AVATAR_OPTIONS = UGC_AVATAR_VALUES.map((id) => ({ _id: id, title: formatAvatarLabel(id) }));
