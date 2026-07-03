export const stripHtmlTags = (text: any) => {
    if (!text) return "";

    const stringText = String(text); // Ensure it's a string
    return stringText?.replace(/<\/?[^>]+(>|$)/g, "");
};