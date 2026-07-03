import React, { useState } from 'react'
import Styles from "./styles.module.scss"
import { Accordion } from 'react-bootstrap';
import GroupChat from './GroupChat';
import DirectChat from './DirectChat';
import { useAppSelector } from 'src/store';

function InboxTab() {
    const [activeAccordion, setActiveAccordion] = useState('');

    const toggleAccordion = (section) => {
        setActiveAccordion(section === activeAccordion ? '' : section);
    };

    // Calculate total unread counts
    const directUnseenCount = useAppSelector((state) => state.Chat?.directChatLastSeenData);
    const spacesUnseenCount = useAppSelector((state) => state.Chat?.WsChatLastSeenData);
    
    const totalDirectUnread = Object?.values(directUnseenCount || {})?.reduce((acc: number, chat: any) => acc + (chat?.unSeenCount || 0), 0) || 0;
    const totalSpacesUnread = Object?.values(spacesUnseenCount || {})?.reduce((acc: number, chat: any) => acc + (chat?.unSeenCount || 0), 0) || 0;
   
    return (
        <div className={Styles.inboxContainer}>
            <Accordion activeKey={activeAccordion}>
                <DirectChat 
                    toggleAccordion={toggleAccordion} 
                    activeAccordion={activeAccordion}
                    totalUnread={totalDirectUnread}
                />
                <GroupChat 
                    toggleAccordion={toggleAccordion} 
                    activeAccordion={activeAccordion}
                    totalUnread={totalSpacesUnread}
                />
            </Accordion>
        </div>
    );
}

export default InboxTab