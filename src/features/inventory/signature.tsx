import { useEffect, useRef } from 'react';
import SignaturePad from 'signature_pad';
import { Eraser, Upload } from 'lucide-react';
import { Button } from '@/components/ui/button';
export function Signature({label,onChange}:{label:string;onChange:(value:string)=>void}) {
 const canvas=useRef<HTMLCanvasElement>(null); const pad=useRef<SignaturePad | null>(null); const upload=useRef<HTMLInputElement>(null);
 useEffect(()=>{ if(!canvas.current) return; const instance=new SignaturePad(canvas.current); pad.current=instance; const end=()=>onChange(instance.toDataURL()); instance.addEventListener('endStroke',end); return ()=>{instance.removeEventListener('endStroke',end);instance.off();}; },[onChange]);
 return <div className="signature-field"><div className="flex items-center justify-between"><label>{label}</label><div className="flex gap-1"><Button type="button" variant="ghost" size="icon" title="Clear signature" aria-label={`Clear ${label}`} onClick={()=>{pad.current?.clear();onChange('');}}><Eraser/></Button><Button type="button" variant="ghost" size="icon" title="Upload signature" aria-label={`Upload ${label}`} onClick={()=>upload.current?.click()}><Upload/></Button></div></div><canvas ref={canvas} width={480} height={150} aria-label={label}/><input ref={upload} type="file" accept="image/png,image/jpeg" hidden onChange={e=>{const file=e.target.files?.[0];if(!file)return;if(file.size>2_000_000){window.alert('Signature images must be smaller than 2 MB.');return;}const reader=new FileReader();reader.onload=()=>{if(typeof reader.result==='string'){pad.current?.fromDataURL(reader.result);onChange(reader.result);}};reader.readAsDataURL(file);}}/><span className="signature-line">Signature</span></div>;
}
