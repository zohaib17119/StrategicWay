import { useCallback, useEffect, useRef } from 'react';
import { createClient, DeepgramClient, LiveClient, LiveTranscriptionEvent, LiveTranscriptionEvents } from "@deepgram/sdk";
import { toast } from "react-toastify";

const TARGET_SAMPLE_RATE = 16000;
const FINAL_TRANSCRIPT_DEBOUNCE_MS = 700;

// Helper function to downsample audio buffer
const downsampleBuffer = (input: Float32Array, inputSampleRate: number, targetSampleRate: number): Float32Array => {
  if (!inputSampleRate || !targetSampleRate || inputSampleRate <= targetSampleRate) {
    return input;
  }

  const sampleRateRatio = inputSampleRate / targetSampleRate;
  const newLength = Math.round(input.length / sampleRateRatio);
  const result = new Float32Array(newLength);
  let offsetResult = 0;
  let offsetInput = 0;

  while (offsetResult < newLength) {
    const nextOffsetInput = Math.round((offsetResult + 1) * sampleRateRatio);
    let accum = 0;
    let count = 0;
    for (let i = offsetInput; i < nextOffsetInput && i < input.length; i += 1) {
      accum += input[i];
      count += 1;
    }
    result[offsetResult] = count > 0 ? accum / count : 0;
    offsetResult += 1;
    offsetInput = nextOffsetInput;
  }
  return result;
};

// Helper function to convert float to 16-bit PCM
const floatTo16BitPCM = (input: Float32Array): ArrayBuffer => {
  const buffer = new ArrayBuffer(input.length * 2);
  const view = new DataView(buffer);
  input.forEach((sample, index) => {
    const clamped = Math.max(-1, Math.min(1, sample));
    view.setInt16(index * 2, clamped < 0 ? clamped * 0x8000 : clamped * 0x7fff, true);
  });
  return buffer;
};

export interface DeepgramVoiceRecognitionProps {
  onTranscript?: (text: string, isFinal: boolean) => void;
  onError?: (error: Error) => void;
  enabled?: boolean;
  language?: string;
  endpointing?: number;
}

export const useDeepgramVoiceRecognition = ({
  onTranscript,
  onError,
  enabled = false,
  language = 'en-US',
  endpointing = 1000,
}: DeepgramVoiceRecognitionProps) => {
  const deepgramClientRef = useRef<DeepgramClient | null>(null);
  const deepgramLiveRef = useRef<LiveClient | null>(null);
  const mediaStreamRef = useRef<MediaStream | null>(null);
  const audioContextRef = useRef<AudioContext | null>(null);
  const audioSourceRef = useRef<MediaStreamAudioSourceNode | null>(null);
  const audioProcessorRef = useRef<ScriptProcessorNode | null>(null);
  const audioSilenceGainRef = useRef<GainNode | null>(null);
  const pendingSpeechChunksRef = useRef<string[]>([]);
  const pendingFinalTimerRef = useRef<number | null>(null);
  const isActiveRef = useRef(false);
  const keepAliveIntervalRef = useRef<number | null>(null);

  // Get or create Deepgram client
  const getDeepgramClient = useCallback((): DeepgramClient => {
    if (deepgramClientRef.current) return deepgramClientRef.current;
    
    const deepgramApiKey = import.meta.env.VITE_DEEPGRAM_API_KEY as string | undefined;
    if (!deepgramApiKey) {
      throw new Error('Missing VITE_DEEPGRAM_API_KEY value for Deepgram');
    }
    
    deepgramClientRef.current = createClient(deepgramApiKey);
    return deepgramClientRef.current;
  }, []);

  // Schedule final transcript callback (for debouncing multiple final chunks)
  const scheduleFinalTranscript = useCallback(() => {
    if (pendingFinalTimerRef.current) {
      clearTimeout(pendingFinalTimerRef.current);
    }
    
    pendingFinalTimerRef.current = window.setTimeout(() => {
      // Combine all pending chunks and send once
      const combined = pendingSpeechChunksRef.current.join(' ').replace(/\s+/g, ' ').trim();
      if (combined && onTranscript && pendingSpeechChunksRef.current.length > 0) {
        console.log('[DeepgramVoiceRecognition] Sending final transcript after debounce:', combined);
        onTranscript(combined, true);
        // Clear pending chunks after sending
        pendingSpeechChunksRef.current = [];
      }
      pendingFinalTimerRef.current = null;
    }, FINAL_TRANSCRIPT_DEBOUNCE_MS);
  }, [onTranscript]);

  // Stop voice recognition
  const stop = useCallback(() => {
    console.log('[DeepgramVoiceRecognition] Stopping...');
    isActiveRef.current = false;

    // Stop audio processor
    if (audioProcessorRef.current) {
      try {
        audioProcessorRef.current.disconnect();
      } catch (e) {
        console.error('Error disconnecting audio processor', e);
      }
      audioProcessorRef.current = null;
    }

    // Stop audio source
    if (audioSourceRef.current) {
      try {
        audioSourceRef.current.disconnect();
      } catch (e) {
        console.error('Error disconnecting audio source', e);
      }
      audioSourceRef.current = null;
    }

    // Stop gain node
    if (audioSilenceGainRef.current) {
      try {
        audioSilenceGainRef.current.disconnect();
      } catch (e) {
        console.error('Error disconnecting gain node', e);
      }
      audioSilenceGainRef.current = null;
    }

    // Close Deepgram connection
    if (deepgramLiveRef.current) {
      try {
        deepgramLiveRef.current.requestClose();
        try {
          deepgramLiveRef.current.finish();
        } catch (finishError) {
          console.error('Failed to finish Deepgram connection', finishError);
        }
      } catch (error) {
        console.error('Failed to request Deepgram close', error);
      }
      deepgramLiveRef.current.removeAllListeners();
      deepgramLiveRef.current = null;
    }

    // Stop media stream
    if (mediaStreamRef.current) {
      mediaStreamRef.current.getTracks().forEach((track) => {
        track.stop();
      });
      mediaStreamRef.current = null;
    }

    // Close audio context
    if (audioContextRef.current) {
      audioContextRef.current.close().catch((e) => {
        console.error('Error closing audio context', e);
      });
      audioContextRef.current = null;
    }

    // Clear pending timers
    if (pendingFinalTimerRef.current) {
      clearTimeout(pendingFinalTimerRef.current);
      pendingFinalTimerRef.current = null;
    }
    
    // Clear keepalive interval
    if (keepAliveIntervalRef.current) {
      clearInterval(keepAliveIntervalRef.current);
      keepAliveIntervalRef.current = null;
    }
    
    pendingSpeechChunksRef.current = [];
  }, []);

  // Start voice recognition
  const start = useCallback(async () => {
    console.log('[DeepgramVoiceRecognition] Starting...');
    
    if (isActiveRef.current || deepgramLiveRef.current) {
      console.log('[DeepgramVoiceRecognition] Already active, ignoring duplicate start');
      return;
    }

    try {
      const AudioContextCtor = (window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext) as typeof AudioContext | undefined;
      if (!AudioContextCtor) {
        throw new Error('Web Audio API is not available in this browser');
      }

      // Get user media
      console.log('[DeepgramVoiceRecognition] 🎤 Requesting microphone access...');
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: {
          echoCancellation: true,
          noiseSuppression: true,
          channelCount: 1,
        },
      });
      console.log('[DeepgramVoiceRecognition] ✅ Microphone access granted');

      mediaStreamRef.current = stream;
      const audioContext = new AudioContextCtor();
      audioContextRef.current = audioContext;
      
      if (audioContext.state === 'suspended') {
        console.log('[DeepgramVoiceRecognition] 🔄 Resuming suspended audio context...');
        await audioContext.resume().catch(() => undefined);
      }
      
      console.log('[DeepgramVoiceRecognition] 🎵 Audio context state:', audioContext.state);

      const actualSampleRate = Math.max(1, Math.floor(audioContext.sampleRate || TARGET_SAMPLE_RATE));
      const effectiveSampleRate = actualSampleRate >= TARGET_SAMPLE_RATE ? TARGET_SAMPLE_RATE : actualSampleRate;
      console.log('[DeepgramVoiceRecognition] 🎛️ Sample rates - Actual:', actualSampleRate, 'Effective:', effectiveSampleRate);

      // Initialize Deepgram client
      const client = getDeepgramClient();
      const live = client.listen.live({
        model: 'nova-2',
        language: language,
        smart_format: true,
        punctuate: true,
        interim_results: true,
        filler_words: false,
        vad_events: true,
        endpointing: endpointing,
        encoding: 'linear16',
        sample_rate: effectiveSampleRate,
        channels: 1,
        // Add keepalive to prevent timeout
        keepalive: true,
      });

      live.removeAllListeners();
      
      live.on(LiveTranscriptionEvents.Open, () => {
        console.log('[DeepgramVoiceRecognition] ✅ Deepgram connection established');
        isActiveRef.current = true;
        
        // Start keepalive mechanism (send keepalive every 5 seconds)
        // This prevents timeout when user is silent
        if (keepAliveIntervalRef.current) {
          clearInterval(keepAliveIntervalRef.current);
        }
        
        keepAliveIntervalRef.current = window.setInterval(() => {
          const connection = deepgramLiveRef.current;
          if (connection) {
            try {
              // Check if connection is still open before sending keepalive
              if (typeof connection.getReadyState === 'function') {
                const state = connection.getReadyState();
                if (state === 1) { // 1 = OPEN
                  connection.keepAlive();
                  console.log('[DeepgramVoiceRecognition] 💓 Keepalive sent');
                }
              }
            } catch (error) {
              console.warn('[DeepgramVoiceRecognition] Failed to send keepalive:', error);
            }
          }
        }, 5000); // Send keepalive every 5 seconds
      });

      live.on(LiveTranscriptionEvents.Close, (event) => {
        console.log('[DeepgramVoiceRecognition] ❌ Deepgram connection closed', {
          code: (event as CloseEvent | undefined)?.code,
          reason: (event as CloseEvent | undefined)?.reason,
        });
        isActiveRef.current = false;
        deepgramLiveRef.current = null;
        
        // Clear keepalive interval
        if (keepAliveIntervalRef.current) {
          clearInterval(keepAliveIntervalRef.current);
          keepAliveIntervalRef.current = null;
        }
      });

      live.on(LiveTranscriptionEvents.Error, (event) => {
        console.error('[DeepgramVoiceRecognition] ⚠️ Deepgram error:', event);
        
        // Check if it's a timeout error (NET0001)
        const errorStr = JSON.stringify(event);
        if (errorStr.includes('NET0001') || errorStr.includes('timeout')) {
          console.warn('[DeepgramVoiceRecognition] 🔄 Timeout detected - connection will auto-restart if enabled');
          // Don't show error toast for timeout - it will auto-restart
        } else {
          // For other errors, show toast
          if (onError) {
            onError(new Error('Deepgram connection error'));
          } else {
            toast.error('Speech recognition connection lost. Please try again.');
          }
        }
        
        stop();
      });

      live.on(LiveTranscriptionEvents.Transcript, (event: LiveTranscriptionEvent) => {
        const alternative = event?.channel?.alternatives?.[0];
        const text = alternative?.transcript?.trim();
        if (!text) return;

        if (event.is_final || event.speech_final || event.from_finalize) {
          console.log('[DeepgramVoiceRecognition] Final transcript', text);
          pendingSpeechChunksRef.current.push(text);
          
          // Cancel any pending debounced call
          if (pendingFinalTimerRef.current) {
            clearTimeout(pendingFinalTimerRef.current);
            pendingFinalTimerRef.current = null;
          }
          
          // Immediately send final transcript (no debounce for final chunks)
          // This allows immediate API call which can be aborted if user continues
          const combined = pendingSpeechChunksRef.current.join(' ').replace(/\s+/g, ' ').trim();
          if (onTranscript && combined) {
            console.log('[DeepgramVoiceRecognition] Sending final transcript immediately:', combined);
            onTranscript(combined, true);
            // Clear chunks after sending
            pendingSpeechChunksRef.current = [];
          }
        } else {
          console.log('[DeepgramVoiceRecognition] Interim transcript', text);
          const combined = [...pendingSpeechChunksRef.current, text].join(' ').replace(/\s+/g, ' ').trim();
          if (onTranscript && combined) {
            onTranscript(combined, false);
          }
          // Cancel any pending final transcript timer when interim comes
          if (pendingFinalTimerRef.current) {
            clearTimeout(pendingFinalTimerRef.current);
            pendingFinalTimerRef.current = null;
          }
        }
      });

      deepgramLiveRef.current = live;

      // Set up audio processing
      const source = audioContext.createMediaStreamSource(stream);
      audioSourceRef.current = source;
      const processor = audioContext.createScriptProcessor(4096, 1, 1);
      audioProcessorRef.current = processor;
      const gainNode = audioContext.createGain();
      gainNode.gain.value = 0; // Mute output to prevent feedback
      audioSilenceGainRef.current = gainNode;

      processor.onaudioprocess = (event) => {
        const connection = deepgramLiveRef.current;
        if (!connection || !isActiveRef.current) return;
        
        const inputBuffer = event.inputBuffer.getChannelData(0);
        const normalized = downsampleBuffer(inputBuffer, actualSampleRate, effectiveSampleRate);
        const pcmBuffer = floatTo16BitPCM(normalized);
        
        try {
          // Check connection state before sending
          if (typeof connection.getReadyState === 'function') {
            const state = connection.getReadyState();
            if (state !== 1) { // 1 = OPEN
              // Connection not open, skip this chunk
              return;
            }
          }
          
          // Send audio data to Deepgram
          connection.send(pcmBuffer);
        } catch (error) {
          console.error('[DeepgramVoiceRecognition] ❌ Unable to send audio chunk:', error);
        }
      };

      source.connect(processor);
      processor.connect(gainNode);
      gainNode.connect(audioContext.destination);
      
      console.log('[DeepgramVoiceRecognition] 🔗 Audio pipeline connected successfully');
      console.log('[DeepgramVoiceRecognition] ✅ Voice recognition started');

      isActiveRef.current = true;
    } catch (error) {
      console.error('[DeepgramVoiceRecognition] Failed to initialize microphone capture', error);
      stop();
      if (onError) {
        onError(error instanceof Error ? error : new Error('Failed to initialize microphone'));
      } else {
        toast.error('Failed to start voice recognition. Please check microphone permissions.');
      }
      throw error;
    }
  }, [getDeepgramClient, language, endpointing, onTranscript, onError, scheduleFinalTranscript, stop]);

  // Auto start/stop based on enabled prop
  useEffect(() => {
    if (enabled) {
      start().catch((error) => {
        console.error('[DeepgramVoiceRecognition] Failed to start', error);
      });
    } else {
      stop();
    }

    return () => {
      stop();
    };
  }, [enabled, start, stop]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      stop();
    };
  }, [stop]);

  return {
    start,
    stop,
    isActive: isActiveRef.current,
  };
};

