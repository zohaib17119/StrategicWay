import { useEffect, useState, useMemo } from "react";
import SelectOne from "../common/Form/SelectOne";
import { useRobiChatBot } from "src/hooks/form/UseRobiBot";
import CloneVoiceModal from "../Modals/CloneVoiceModal";
import { IoMicOutline } from "react-icons/io5";

interface IVoiceOption {
    value: string;
    label: any;
    voice_id?: string;
    name?: string;
    isCloneOption?: boolean;
    [key: string]: any;
}

interface IVoices {
    selectedVoice: IVoiceOption | null;
    setSelectedVoice: (v: IVoiceOption | null) => void;
    assitantVoiceId?: string;
}

const Voices = ({
    selectedVoice,
    setSelectedVoice,
    assitantVoiceId,
}: IVoices) => {
    const {
        getCloneVoices,
        store: { cloneVoices },
    } = useRobiChatBot();

    const [voices, setVoices] = useState<IVoiceOption[]>([]);
    const [showCloneVoiceModal, setShowCloneVoiceModal] = useState(false);

    //Fetch voices once 
    useEffect(() => {
        getCloneVoices({ type: "all" });
    }, []);

    // Normalize voices  
    const normalizeVoices = (list: any[] = []) =>
        list.map((v) => ({
            ...v,
            value: v.voice_id, // 🔑 required by Select
            label: v.name,
        }));

    // Build voice options
    useEffect(() => {
        if (!cloneVoices) return;

        const allVoices: IVoiceOption[] = [
            {
                value: "clone_voice",
                label: (
                    <div className="d-flex align-items-center">
                        <span className="c-primary f16 me-2">Clone a voice</span>
                        <IoMicOutline className="c-primary f24" />
                    </div>
                ),
                isCloneOption: true,
            },
            ...normalizeVoices(cloneVoices?.cloned?.voices),
            ...normalizeVoices(cloneVoices?.generated?.voices),
            ...normalizeVoices(cloneVoices?.premade?.voices),
            ...normalizeVoices(cloneVoices?.professional?.voices),
        ];

        setVoices(allVoices);
    }, [cloneVoices]);

    // Preselect assistant voice 
    useEffect(() => {
        if (!assitantVoiceId || !voices.length) return;

        const assistantVoice = voices.find(
            (v) => v.value === assitantVoiceId
        );

        if (assistantVoice) {
            setSelectedVoice(assistantVoice);
        }
    }, [assitantVoiceId, voices]);

    // Render                    
    return (
        <div>
            <SelectOne
                options={voices}
                value={selectedVoice}
                placeholder="Select voice"
                customClasses="createTaskPlaceHolder mb-2"
                onChange={(option: IVoiceOption) => {
                    if (option?.isCloneOption) {
                        setShowCloneVoiceModal(true);
                        setSelectedVoice(null);
                    } else {
                        setSelectedVoice(option);
                    }
                }}
            />

            <CloneVoiceModal
                show={showCloneVoiceModal}
                setShow={setShowCloneVoiceModal}
            />
        </div>
    );
};

export default Voices;
