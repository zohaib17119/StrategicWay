import { useEffect, useRef } from "react";

const EmailiFrame = ({ content }) => {

    const iframeRef: any = useRef();

    useEffect(() => {
        if (iframeRef?.current) {
            const iframeDoc = iframeRef.current.contentDocument || iframeRef.current.contentWindow.document;
            iframeDoc.open();
            iframeDoc.write(content); // Write the email HTML content to the iframe document
            iframeDoc.close();
        }
    }, [content]);

    return (
        <iframe
            ref={iframeRef}
            title="Email Content"
            style={{
                width: '100%',
                height: '300px', // Adjust height as necessary
                marginTop: '10px',
            }}
        />
    );
};

export default EmailiFrame;