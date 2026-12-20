import React from 'react';
import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';

type Props = {
  background: React.ReactNode;
  foreground?: React.ReactNode;
  card: React.ReactNode;
  enter: number;
  exit: number;
  point: number;
  words: {at: number; text: string}[];
};

const clamp = (x: number) => Math.max(0, Math.min(1, x));
const ease = (x: number) => 1 - (1 - clamp(x)) ** 3;

export function SpokenBeat({background, foreground, card, enter, exit, point, words}: Props) {
  const {fps, width} = useVideoConfig();
  const t = useCurrentFrame() / fps;
  const progress = ease((t-enter)/0.24) * (1-ease((t-exit)/0.19));
  const zoom = 1 + 0.11 * ease((t-point+0.22)/0.22);
  const typed = words.filter(w => w.at <= t).map(w =>
    Array.from(w.text).slice(0, Math.ceil(clamp((t-w.at+1/fps)/0.11)*Array.from(w.text).length)).join('')
  ).join(' ');
  return <AbsoluteFill style={{overflow:'hidden'}}>
    <AbsoluteFill style={{transform:'scale('+zoom+')',transformOrigin:'50% 45%'}}>
      {background}
      {progress > 0 && <div style={{position:'absolute',left:'8%',top:'8%',width:'84%',
        height:foreground?'36%':'21%',overflow:'hidden',transform:'translateY('+(-120*(1-progress))+'%)'}}>{card}</div>}
      {foreground && <AbsoluteFill>{foreground}</AbsoluteFill>}
    </AbsoluteFill>
    <div style={{position:'absolute',top:'64%',left:'8%',width:'79%',textAlign:'center',
      fontFamily:'Arial, sans-serif',fontWeight:800,fontSize:width*0.059,color:'white',
      textShadow:'0 3px 12px #000'}}>{typed}</div>
  </AbsoluteFill>;
}
