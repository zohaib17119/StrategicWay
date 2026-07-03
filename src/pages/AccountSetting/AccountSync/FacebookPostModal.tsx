import React, { useState } from 'react';
import CommonModal from "src/components/Modals/CommonModal";
import Button from "src/components/common/Button";
import Input from "src/components/common/Input";
import TextArea from "src/components/common/TextArea";
import Heading from "src/components/common/Heading";
import { toast } from "react-toastify";
import { createFacebookPagePost } from "src/utils/SocialMediaFunc";
import { getDomainConfig } from "src/config/domain.config";

interface FacebookPostModalProps {
    show: boolean;
    onHide: () => void;
    pageAccessToken: string;
    pageId: string;
}

const FacebookPostModal: React.FC<FacebookPostModalProps> = ({ show, onHide, pageAccessToken, pageId }) => {
    const [imageUrl, setImageUrl] = useState("https://www.mamp.one/wp-content/uploads/2024/09/image-resources2.jpg");
    const [message, setMessage] = useState(`Sharing a new update on our Facebook Page! #${getDomainConfig().brandName}`);
    const [loading, setLoading] = useState(false);
    const [statusMessage, setStatusMessage] = useState("");

    const handlePublish = async () => {
        if (!imageUrl) {
            toast.error("Please enter a valid Image URL");
            return;
        }

        setLoading(true);
        setStatusMessage("Initializing...");

        try {
            setStatusMessage("Publishing to Facebook...");
            const response = await createFacebookPagePost(
                pageId,
                imageUrl,
                message,
                pageAccessToken
            );
            
            if (!response || !response.id) {
                throw new Error("Publishing failed. Please try again.");
            }
            
            toast.success("Post published successfully to Facebook!");
            setStatusMessage("Published successfully!");
            setTimeout(() => {
                 onHide();
                 setStatusMessage("");
            }, 1000);

        } catch (error: any) {
            console.error("Facebook Publish Error:", error);
            const errorMessage = error.response?.data?.error?.message || error.message || "An unexpected error occurred.";
            toast.error(errorMessage);
            setStatusMessage("Error occurred.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <CommonModal
            show={show}
            setShow={onHide}
            Component={
                <div style={{ padding: '10px' }}>
                    <Heading label="Create Facebook Post" variant="heading1" customClasses="f24 graphik-bold mb-2" />
                    <p className="mb-4 text-gray-600 f14 graphik-reg">
                        Compose and publish content directly to your connected Facebook Page.
                    </p>

                    <div className="mb-4">
                        <Input
                            label="Image URL (Public JPEG)"
                            name="imageUrl"
                            value={imageUrl}
                            onChange={(e) => setImageUrl(e.target.value)}
                            placeholder="https://example.com/image.jpg"
                        />
                         {imageUrl && (
                            <div className="mt-2" style={{ maxHeight: '150px', overflow: 'hidden', borderRadius: '8px' }}>
                                <img 
                                    src={imageUrl} 
                                    alt="Preview" 
                                    style={{ width: '100%', objectFit: 'cover' }} 
                                    onError={(e) => (e.currentTarget.style.display = 'none')}
                                />
                            </div>
                        )}
                    </div>

                    <div className="mb-4">
                        <TextArea
                            label="Message"
                            name="message"
                            value={message}
                            onChange={(e: any) => setMessage(e.target.value)}
                            placeholder="Write a message..."
                            variant="normal"
                        />
                    </div>

                    {statusMessage && (
                        <div className={`mb-4 f12 ${statusMessage.includes("Error") ? "c-red" : "c-primary"}`}>
                            Status: {statusMessage}
                        </div>
                    )}

                    <div className="flex justify-end gap-3 mt-4 text-right">
                        <Button
                            label="Cancel"
                            variant="transparent"
                            onClick={onHide}
                            disable={loading}
                        />
                        <Button
                            label={loading ? "Publishing..." : "Publish Post"}
                            onClick={handlePublish}
                            disable={loading}
                            isLoading={loading}
                        />
                    </div>
                </div>
            }
        />
    );
};

export default FacebookPostModal;
