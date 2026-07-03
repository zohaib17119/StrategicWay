import React, { useEffect, useRef } from 'react';

const AudioWave: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const audioContextRef = useRef<AudioContext | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const dataArrayRef = useRef<Uint8Array | null>(null);
  const bufferLengthRef = useRef<number | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
    audioContextRef.current = audioContext;

    const analyser = audioContext.createAnalyser();
    analyser.fftSize = 256;
    analyserRef.current = analyser;

    const bufferLength = analyser.frequencyBinCount;
    bufferLengthRef.current = bufferLength;

    const dataArray = new Uint8Array(bufferLength);
    dataArrayRef.current = dataArray;

    const canvasCtx = canvas.getContext('2d');
    if (!canvasCtx) return;

    navigator.mediaDevices.getUserMedia({ audio: true })
      .then(stream => {
        const source = audioContext.createMediaStreamSource(stream);
        source.connect(analyser);

        const draw = () => {
          if (!analyser || !dataArray) return;

          analyser.getByteFrequencyData(dataArray);

          canvasCtx.fillStyle = 'rgb(255, 255, 255)';
          canvasCtx.fillRect(0, 0, canvas.width, canvas.height);

          const barWidth = (canvas.width / bufferLength) * 2.5;
          let barHeight;
          let x = 0;

          for (let i = 0; i < bufferLength; i++) {
            barHeight = dataArray[i] / 2;

            canvasCtx.fillStyle = 'rgb(0, 0, 0)';
            canvasCtx.fillRect(x, canvas.height - barHeight / 2, barWidth, barHeight);

            x += barWidth + 1;
          }

          requestAnimationFrame(draw);
        };

        draw();
      })
      .catch(err => {
        console.error('Error accessing audio stream: ', err);
      });

    return () => {
      audioContext.close();
    };
  }, []);

  return <canvas ref={canvasRef}  />;
};

export default AudioWave;
