import React, { useEffect, useState } from "react";

export const CourseVideoPreview = React.memo(function CourseVideoPreview({ file }: { file?: File | null }) {
    const [url, setUrl] = useState<string>("");

    useEffect(() => {
        if (!file) {
            setUrl("");
            return;
        }
        const u = URL.createObjectURL(file);
        setUrl(u);
        return () => {
            URL.revokeObjectURL(u);
        };
    }, [file]);

    if (!file || !url) return null;

    return (
        <video src={url} />
    );
});
