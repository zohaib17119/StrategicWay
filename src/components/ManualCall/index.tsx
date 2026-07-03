import { useState, useEffect, useRef } from 'react';
import { Device } from '@twilio/voice-sdk';
import { useDispatch, useSelector } from 'react-redux';
import { useLocation } from 'react-router-dom';
import { RootState } from 'src/store';
import { useCrm } from 'src/hooks/form/useCrm';
import { ImPhoneHangUp } from 'react-icons/im';
import { IoCall, IoMicOff, IoMic, IoVolumeHigh, IoVolumeMute, IoChevronDown, IoChevronUp } from 'react-icons/io5';
import styles from './styles.module.scss';
import { Button } from 'react-bootstrap';
import RenderAvatar from '../common/RenderAvatar';
import { endMyCall } from 'src/store/apps/CallClient';
import { HiOutlineArrowsUpDown } from 'react-icons/hi2';
import { MdOutlineAddIcCall } from 'react-icons/md';
import { useAuth } from 'src/hooks/useAuth';
import cameraPermissionManager from 'src/utils/cameraPermissionManager';

const MAX_CALL_DURATION = 3600; // 1 hour in seconds

const ManualCall = () => {
    const { user: currentUser } = useAuth()
    const { initManualCall } = useCrm(null);
    const location = useLocation();
    const [device, setDevice] = useState<Device | null>(null);
    const [status, setStatus] = useState('Idle');
    const [isMuted, setIsMuted] = useState(false);
    const [isSpeakerOn, setIsSpeakerOn] = useState(false);
    const [isMinimized, setIsMinimized] = useState(false);
    const [callTime, setCallTime] = useState(0);
    const [isCallActive, setIsCallActive] = useState(false);
    const [isConnected, setIsConnected] = useState(false); // Track if call is actually connected
    const callTimerRef = useRef<ReturnType<typeof setInterval> | null>(null);
    const callRef = useRef<any>(null);

    const activeConnectionRef = useRef<any>(null);
    const { selectedContact } = useSelector((state: RootState) => state.call);
    const dispatch = useDispatch();
    const identity = currentUser._id;

    // Auto-minimize when route/location changes
    useEffect(() => {
        if (isCallActive) {
            setIsMinimized(true);
        }
    }, [location.pathname]);

    // Auto-minimize when tab/window loses focus or user navigates away
    useEffect(() => {
        const handleVisibilityChange = () => {
            if (document.hidden && isCallActive) {
                setIsMinimized(true);
            }
        };

        const handleBlur = () => {
            if (isCallActive) {
                setIsMinimized(true);
            }
        };

        const handlePopState = () => {
            if (isCallActive) {
                setIsMinimized(true);
            }
        };

        document.addEventListener('visibilitychange', handleVisibilityChange);
        window.addEventListener('blur', handleBlur);
        window.addEventListener('popstate', handlePopState);

        return () => {
            document.removeEventListener('visibilitychange', handleVisibilityChange);
            window.removeEventListener('blur', handleBlur);
            window.removeEventListener('popstate', handlePopState);
        };
    }, [isCallActive]);

    useEffect(() => {
        let twilioDevice: Device | null = null;

        const setupDevice = async () => {
            try {
            const response = await initManualCall(identity);
            const token = response?.payload?.data;

            twilioDevice = new Device(token, {});

            twilioDevice.on('registered', () => {
                setStatus('Ready to make calls');
            });

            twilioDevice.on('error', (error) => {
                console.error('Twilio Device error:', error);
                setStatus(`Error: ${error.message}`);
                setIsCallActive(false);
                setIsConnected(false);
            });

            twilioDevice.on('unregistered', () => {
                setStatus('Device unregistered');
                setIsCallActive(false);
                setIsConnected(false);
            });

            // IMPORTANT (v2+): register the device
            await twilioDevice.register();

            setDevice(twilioDevice);
            } catch (error) {
            console.error('Error setting up Twilio device:', error);
            setStatus('Error setting up device');
            }
        };

        setupDevice();

        return () => {
            stopCallTimer();
            if (twilioDevice) {
            try {
                twilioDevice.destroy();
            } catch {}
            }
        };
    }, [identity]);


    const makeCall = async () => {
        if (!device || !selectedContact?.phoneNumber) return;

        try {
            setStatus('Calling...');
            setIsCallActive(true);
            setIsConnected(false);

            const call = await device.connect({ params: { To: selectedContact.phoneNumber } });
            callRef.current = call;

            call.on('accept', () => {
                console.log("Call accepted", {
            muted: call.isMuted?.(),
            hasMute: typeof call.mute === "function",
            hasSpeakerSet: typeof device.audio?.speakerDevices?.set === "function",
            hasSetSinkId: typeof (HTMLMediaElement.prototype as any).setSinkId === "function",
            isHttps: window.location.protocol === "https:"
        });
            callRef.current = call;          // ✅ ensure accepted call is in ref
            setIsConnected(true);
            setStatus('On a call');
            startCallTimer();                // ✅ timer starts on pickup
            });


            call.on('disconnect', () => {
            console.log('Call disconnected');
            stopCallTimer();
            setStatus('Call Ended');
            setIsCallActive(false);
            setIsConnected(false);
            setIsMuted(false);
            setIsSpeakerOn(false);
            activeConnectionRef.current = null;
            });

            call.on('cancel', () => {
            console.log('Call cancelled');
            stopCallTimer();
            setStatus('Call cancelled');
            setIsCallActive(false);
            setIsConnected(false);
            activeConnectionRef.current = null;
            });

            call.on('reject', () => {
            console.log('Call rejected');
            stopCallTimer();
            setStatus('Call rejected');
            setIsCallActive(false);
            setIsConnected(false);
            activeConnectionRef.current = null;
            });

            call.on('error', (error) => {
            console.error('Call error:', error);
            stopCallTimer();
            setStatus('Call failed');
            setIsCallActive(false);
            setIsConnected(false);
            activeConnectionRef.current = null;
            });
        } catch (error) {
            console.error('Error making call:', error);
            stopCallTimer();
            setStatus('Call failed');
            setIsCallActive(false);
            setIsConnected(false);
            activeConnectionRef.current = null;
        }
    };

    const endCall = () => {
        if (device) {
            device.disconnectAll();
        }
        stopCallTimer();
        setStatus('Call Ended');
        setIsCallActive(false);
        setIsConnected(false);
        setIsMuted(false);
        setIsSpeakerOn(false);
        setTimeout(() => dispatch(endMyCall()), 500);
    };

    const startCallTimer = () => {
        setCallTime(0);
        if (callTimerRef.current) clearInterval(callTimerRef.current);
        callTimerRef.current = setInterval(() => {
            setCallTime(prevTime => {
                if (prevTime + 1 >= MAX_CALL_DURATION) {
                    endCall();
                    return MAX_CALL_DURATION;
                }
                return prevTime + 1;
            });
        }, 1000);
    };

    const stopCallTimer = () => {
        if (callTimerRef.current) {
            clearInterval(callTimerRef.current);
            callTimerRef.current = null;
        }
        // setCallTime(0);
    };

    const toggleMute = async () => {
        const call = callRef.current;
        if (!call || !isConnected || !device) return;

        const next = !call.isMuted();

        try {
            call.mute(next);

            const inputDevices = device.audio?.availableInputDevices;
            const activeInput = device.audio?.inputDevice;

            setIsMuted(call.isMuted());
            console.log("Muted:", call.isMuted());
        } catch (e) {
            console.error("Mute failed:", e);
        }
    };

    const toggleSpeaker = async () => {
        if (!device || !isConnected) return;

        const isSecure = window.isSecureContext || window.location.hostname === "localhost";
        if (!isSecure) {
            console.warn("Speaker switching requires HTTPS (or localhost).");
            return;
        }

        try {
            await navigator.mediaDevices.getUserMedia({ audio: true });

            const outputs = (await navigator.mediaDevices.enumerateDevices())
            .filter(d => d.kind === "audiooutput");

            if (outputs.length < 2) {
            console.warn("Only one audio output found; speaker toggle won't have a visible effect.");
            return;
            }

            const defaultOut = outputs.find(d => d.deviceId === "default") || outputs[0];
            const altOut = outputs.find(d => d.deviceId !== defaultOut.deviceId) || outputs[1];

            const nextOn = !isSpeakerOn;
            const nextId = nextOn ? altOut.deviceId : defaultOut.deviceId;

            await device.audio.speakerDevices.set([nextId]);
            setIsSpeakerOn(nextOn);
        } catch (e) {
            console.error("Speaker toggle failed:", e);
        }
    };

    const formatTime = (seconds: number) => {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
    };

    return (
        <div
            className={`${styles.callContainer} 
                ${isMinimized ? styles.minimized : ''} 
                ${!isMinimized && !isConnected ? styles.compact : ''}
            `}
        >
            {isMinimized ? (
                <>
                    <Button onClick={() => setIsMinimized(false)} variant="ghost" className={styles.toggleIconExpand}>
                        <IoChevronUp />
                    </Button>
                    <div className="d-flex align-items-center" style={{ gap: '8px' }}>
                        <HiOutlineArrowsUpDown className='c-gray' style={{ fontSize: '16px' }} />
                        <span style={{ fontSize: '15px', fontWeight: '500', color: '#343a40' }}>
                            {selectedContact?.name || 'Unknown'} - {formatTime(callTime)}
                        </span>
                    </div>
                    <div onClick={endCall} className='cursor-pointer' style={{ display: 'flex', alignItems: 'center' }}>
                        <ImPhoneHangUp className='f20 c-red' />
                    </div>
                </>
            ) : (
                <>
                    <div className={styles.profileContainer}>
                        <RenderAvatar
                            image={selectedContact?.profilePicUrl}
                            name={`${selectedContact?.name}`}
                            varaint='round'
                            size='medium'
                        />
                        <h1 className={styles.contactName}>{selectedContact?.name || 'Unknown'}</h1>
                    </div>
                    <p className={styles.callStatus}>{status}</p>
                    {isConnected && <p className={styles.callTimer}>{formatTime(callTime)}</p>}
                    
                    {/* Only show controls during connected call */}
                    {isConnected && (
                        <div className={styles.controlPanel}>
                            <div className={styles.controlItem}>
                                <p onClick={toggleMute} className={styles.icon}>
                                    {isMuted ? <IoMicOff /> : <IoMic className='c-primary' />}
                                </p>
                                <p className='c-gray f12'>mute</p>
                            </div>
                            <div className={styles.controlItem}>
                                <p onClick={toggleSpeaker} className={styles.icon}>
                                    {isSpeakerOn ? <IoVolumeHigh className='c-primary' /> : <IoVolumeMute />}
                                </p>
                                <p className='c-gray f12'>speaker</p>
                            </div>
                        </div>
                    )}
                    
                    <div className={styles.callButtons}>
                        {/* Show Dial button only when call is not active */}
                        {!isCallActive && (
                            <div>
                                <Button onClick={makeCall} variant="ghost" className={styles.callButton}>
                                    <IoCall className='c-white f28' />
                                </Button>
                                <p>Dial Call</p>
                            </div>
                        )}
                        
                        {/* Show End Call button only when call is active */}
                        {isCallActive && (
                            <div>
                                <Button onClick={endCall} variant="ghost" className={styles.endCallButton}>
                                    <ImPhoneHangUp className='c-white f28' />
                                </Button>
                                <p>End Call</p>
                            </div>
                        )}
                    </div>

                    <Button onClick={() => setIsMinimized(true)} variant="ghost" className={styles.toggleIconContract}>
                        <IoChevronDown />
                    </Button>
                </>
            )}
        </div>
    );
};

export default ManualCall;
