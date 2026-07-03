import { toast } from "react-toastify";
import { getVapiPrivateKey } from "src/config/env";
import { newRobiServer } from "../Services/httpRobi.service";
import { vapi } from "../context/RobiAiContext";


const getVapiChatDetails = async (chatId: string) => {
    try {
        if (!chatId) return; 
        const response = await newRobiServer.get(`/v1/vapi/chats/${chatId}`);
        return response?.data;
    } catch (error) {
        console.log("getVapiChatDetails error ", error);
    }
}

const uploadFileToVapi = async (selectedFile: any) => {
    const formData = new FormData();
    formData.append("file", selectedFile);

    const response = await fetch("https://api.vapi.ai/file", {
        method: "POST",
        headers: {
            "Authorization": `Bearer ${getVapiPrivateKey()}`
        },
        body: formData,
    });
    const res = await response.json()
    if (res?.id) {
        return res
    }
}


const getVapiAssitantDetails = async (assistantId: string) => {
    try {
        const response = await newRobiServer.get(`/vapi/assistants/${assistantId}`);
        return response?.data
    } catch (error) {
        console.log("getVapiAssitantDetails error ", error)
    }

}


const updateVapiAssitantDetails = async (assistantId: string, body: any) => {
    try {
        const response = await newRobiServer.patch(`/vapi/assistants/${assistantId}`, body);
        return response?.data
    } catch (error) {
        console.log("updateVapiAssitantDetails error ", error)
    }
}




const testRobiForVapiCall = async (assistantId: string, assistantOverrides?: {
    systemPrompt?: string;
    firstMessage?: string;
    voiceId?: string;
} | any) => {
    try {
        const assistantDetails = await getVapiAssitantDetails(assistantId)
        if (assistantDetails?.id) {
            // Clean up unnecessary fields
            if (assistantDetails?.orgId) {
                delete assistantDetails?.orgId
                delete assistantDetails?.id
                delete assistantDetails?.createdAt
                delete assistantDetails?.updatedAt
                delete assistantDetails?.isServerUrlSecretSet
            }

            // clear toolIds list in assistantDetails.models
            if (assistantDetails?.model) {
                assistantDetails.model.toolIds = []
            }

            // Apply overrides if provided (prompt, firstMessage, etc.)
            if (assistantOverrides) {
                if (assistantOverrides?.systemPrompt) {
                    // Update system prompt
                    if (assistantDetails?.model?.messages && assistantDetails.model.messages.length > 0) {
                        assistantDetails.model.messages[0].content = assistantOverrides.systemPrompt
                    }
                }
                if (assistantOverrides?.firstMessage) {
                    assistantDetails.firstMessage = assistantOverrides.firstMessage
                }
                if (assistantOverrides?.voiceId) {
                    assistantDetails.voice = {
                        ...assistantDetails.voice,
                        voiceId: assistantOverrides.voiceId
                    }
                }
            }
            await vapi.start(assistantDetails);
        } else {
            throw new Error("Failed to fetch assistant details");
        }
    } catch (error) {
        console.error("testRobiForVapiCall error:", error)
        toast.error("Failed to start test call")
    }
}


const stopTestRobiForVapiCall = () => {
    vapi.stop();
}


export {
    uploadFileToVapi,
    getVapiAssitantDetails,
    updateVapiAssitantDetails,
    testRobiForVapiCall,
    stopTestRobiForVapiCall,
    getVapiChatDetails
}