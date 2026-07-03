import React, { useState } from 'react';
import CommonModal from "src/components/Modals/CommonModal";
import Button from "src/components/common/Button";
import Input from "src/components/common/Input";
import TextArea from "src/components/common/TextArea";
import Heading from "src/components/common/Heading";
import { toast } from "react-toastify";
import { createInstaMediaContainer, publishInstaMediaContainer } from "src/utils/SocialMediaFunc";

interface InstagramTestPostModalProps {
    show: boolean;
    onHide: () => void;
    userAccessToken: string;
    instagramAccountId: string;
}

const InstagramTestPostModal: React.FC<InstagramTestPostModalProps> = ({ show, onHide, userAccessToken, instagramAccountId }) => {
    const [imageUrl, setImageUrl] = useState("https://www.mamp.one/wp-content/uploads/2024/09/image-resources2.jpg");
    const [caption, setCaption] = useState("Excited to share this update with our community! #NewPost");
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
            // Step 1: Create Media Container
            setStatusMessage("Uploading media...");
            const containerData = await createInstaMediaContainer(
                instagramAccountId,
                imageUrl,
                caption,
                userAccessToken
            );
            
            if (!containerData || !containerData.id) {
                throw new Error("Media upload failed. Please try again.");
            }

            await new Promise(resolve => setTimeout(resolve, 5000));
            
            // Step 2: Publish Media
            setStatusMessage("Publishing post...");
            const publishData = await publishInstaMediaContainer(
                instagramAccountId,
                containerData.id,
                userAccessToken
            );

            if (!publishData || !publishData.id) {
                throw new Error("Publishing failed. Please try again.");
            }
            
            toast.success("Post published successfully!");
            setStatusMessage("Published successfully!");
            setTimeout(() => {
                 onHide();
                 setStatusMessage("");
            }, 1000);

        } catch (error: any) {
            console.error("Publish Error:", error);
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
                    <Heading label="Create Instagram Post" variant="heading1" customClasses="f24 graphik-bold mb-2" />
                    <p className="mb-4 text-gray-600 f14 graphik-reg">
                        Compose and publish content directly to your connected Instagram Business account.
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
                            label="Caption"
                            name="caption"
                            value={caption}
                            onChange={(e: any) => setCaption(e.target.value)}
                            placeholder="Write a caption..."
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

export default InstagramTestPostModal;
