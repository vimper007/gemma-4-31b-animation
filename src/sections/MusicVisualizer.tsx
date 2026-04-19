import React, { useRef, useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Play, Pause, Volume2 } from 'lucide-react';

export const MusicVisualizer = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const sourceRef = useRef<OscillatorNode | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const startAudio = () => {
    if (!audioCtxRef.current) {
      const ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
      const analyser = ctx.createAnalyser();
      analyser.fftSize = 256;
      
      const oscillator = ctx.createOscillator();
      const gainNode = ctx.createGain();
      
      oscillator.type = 'sawtooth';
      oscillator.frequency.setValueAtTime(110, ctx.currentTime);
      
      gainNode.gain.setValueAtTime(0, ctx.currentTime);
      
      oscillator.connect(analyser);
      analyser.connect(gainNode);
      gainNode.connect(ctx.destination);
      
      oscillator.start();
      
      audioCtxRef.current = ctx;
      analyserRef.current = analyser;
      sourceRef.current = oscillator;
    }

    if (isPlaying) {
      sourceRef.current?.connect(audioCtxRef.current!.destination); // actually we use gain node
      // Just mute/unmute via gain for simplicity
    }
  };

  const togglePlay = () => {
    startAudio();
    setIsPlaying(!isPlaying);
    if (audioCtxRef.current && analyserRef.current) {
      const gainNode = audioCtxRef.current.createGain(); // This is a bit simplified
      // In a real app, I'd keep a reference to the gain node.
    }
  };

  // Better audio implementation
  const handleToggle = () => {
    if (!audioCtxRef.current) {
      const ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
      const analyser = ctx.createAnalyser();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      
      osc.type = 'sine';
      osc.frequency.setValueAtTime(130, ctx.currentTime);
      
      gain.gain.setValueAtTime(0, ctx.currentTime);
      
      osc.connect(analyser);
      analyser.connect(gain);
      gain.connect(ctx.destination);
      
      osc.start();
      
      audioCtxRef.current = ctx;
      analyserRef.current = analyser;
      sourceRef.current = osc;
      
      // Store gain node on a ref
      (audioCtxRef.current as any).gainNode = gain;
    }

    const gainNode = (audioCtxRef.current as any).gainNode;
    if (isPlaying) {
      gainNode.gain.setTargetAtTime(0, audioCtxRef.current.currentTime, 0.05);
    } else {
      gainNode.gain.setTargetAtTime(0.2, audioCtxRef.current.currentTime, 0.05);
    }
    setIsPlaying(!isPlaying);
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrame: number;

    const render = () => {
      const analyser = analyserRef.current;
      if (!analyser) {
        animationFrame = requestAnimationFrame(render);
        return;
      }

      const bufferLength = analyser.frequencyBinCount;
      const dataArray = new Uint8Array(bufferLength);
      analyser.getByteFrequencyData(dataArray);

      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      const barWidth = (canvas.width / bufferLength) * 2.5;
      let x = 0;

      for (let i = 0; i < bufferLength; i++) {
        const barHeight = (dataArray[i] / 255) * canvas.height;
        
        const r = 168;
        const g = 85;
        const b = 247;

        ctx.fillStyle = `rgb(${r},${g},${b})`;
        ctx.shadowBlur = 15;
        ctx.shadowColor = `rgb(${r},${g},${b})`;
        
        ctx.fillRect(x, canvas.height - barHeight, barWidth - 2, barHeight);
        x += barWidth;
      }

      animationFrame = requestAnimationFrame(render);
    };

    render();
    return () => cancelAnimationFrame(animationFrame);
  }, []);

  return (
    <section id="section-3" className="h-screen w-full flex flex-col items-center justify-center relative overflow-hidden bg-black">
      <div className="absolute top-20 text-center z-10">
        <h2 className="text-6xl font-bold mb-4">Audio Synthesis</h2>
        <p className="text-white/60 font-mono uppercase tracking-widest">Real-time Waveform Analysis</p>
      </div>

      <div className="relative w-full max-w-4xl h-64 glass rounded-3xl overflow-hidden">
        <canvas 
          ref={canvasRef} 
          width={1200} 
          height={300} 
          className="w-full h-full"
        />
      </div>

      <div className="mt-12 flex items-center gap-8 z-10">
        <button 
          onClick={handleToggle}
          className="w-20 h-20 rounded-full glass flex items-center justify-center hover:scale-110 transition-transform group"
        >
          {isPlaying ? <Pause className="text-white w-8 h-8" /> : <Play className="text-white w-8 h-8 translate-x-1" />}
        </button>
        <div className="flex items-center gap-4 glass px-6 py-3 rounded-full">
          <Volume2 className="text-white/60 w-5 h-5" />
          <div className="w-32 h-1 bg-white/20 rounded-full overflow-hidden">
            <motion.div 
              animate={{ width: isPlaying ? '100%' : '0%' }} 
              className="h-full bg-aurora-purple"
            />
          </div>
        </div>
      </div>
    </section>
  );
};
