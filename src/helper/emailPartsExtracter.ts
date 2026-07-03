// Helper function to decode base64 encoded strings
const decodeBase64 = (encodedString) => {
    // Gmail uses base64url encoding; replace '-' with '+' and '_' with '/'
    const decodedString = atob(
        encodedString.replace(/-/g, "+").replace(/_/g, "/")
    );
    return decodedString;
};


// Helper function to extract the "From" email address from headers

// Helper function to extract specific headers (e.g., Subject, From)
const getEmailHeader = (headers, name: 'Subject' | 'Date' | 'From' | 'To') => {
    const header = headers?.find((header) => header.name === name);
    return header ? header.value : 'N/A';
};

// Recursive function to find the HTML part within nested parts
const findHtmlPart = (parts) => {
    for (const part of parts) {
        if (part.mimeType === "text/html") {
            return part;
        }
        if (part.parts) {
            const nestedHtmlPart = findHtmlPart(part.parts);
            if (nestedHtmlPart) return nestedHtmlPart;
        }
    }
    return null;
};


// Helper function to extract and decode the HTML body from the message
const getStyledEmailBody = (message) => {
    if (!message.payload.parts) {
        return message.payload.body.data ? decodeBase64(message.payload.body.data) : 'No body content';
    }

    // Look for the HTML part (it might also be nested inside another part)
    let htmlPart = message.payload.parts.find((part) => part.mimeType === "text/html");
    if (!htmlPart) {
        // Sometimes the HTML might be nested inside other parts
        htmlPart = findHtmlPart(message.payload.parts);
    }

    return htmlPart && htmlPart.body && htmlPart.body.data
        ? decodeBase64(htmlPart.body.data)
        : 'No styled content available';
};




const getGmailSenderAddress = (input: string) => {
    if (!input) return null;
    // Match email inside angle brackets OR a standalone email
    const match = input.match(/<?([a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,})>?/);
    return match ? match[1] : null;
}



export {
    getEmailHeader,
    getStyledEmailBody,
    getGmailSenderAddress
}