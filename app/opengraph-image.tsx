import { ImageResponse } from 'next/og';

export const alt = 'Mayank Thakur — Full-Stack Developer & Product Builder';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OpenGraphImage() {
  return new ImageResponse(
    <div style={{width:'100%',height:'100%',display:'flex',flexDirection:'column',justifyContent:'space-between',padding:'72px',background:'#111a16',color:'#f4f5ec',fontFamily:'Arial'}}>
      <div style={{display:'flex',alignItems:'center',justifyContent:'space-between',fontSize:18,letterSpacing:5,color:'#b6d66a'}}>
        <span>M. T. / MAYANK THAKUR</span><span>PORTFOLIO · 2026</span>
      </div>
      <div style={{display:'flex',flexDirection:'column',gap:12}}>
        <div style={{fontSize:26,color:'#b6d66a',letterSpacing:3}}>FULL-STACK ENGINEERING · PRODUCT BUILDING</div>
        <div style={{fontSize:86,fontWeight:700,letterSpacing:-5,lineHeight:1.02}}>Mayank Thakur</div>
        <div style={{fontSize:42,color:'#b6d66a',fontStyle:'italic'}}>From idea to production.</div>
      </div>
      <div style={{display:'flex',justifyContent:'space-between',fontSize:20,color:'#c7d0c5'}}>
        <span>Next.js · Node.js · Supabase · Firebase</span><span>mayank.sitelytc.com</span>
      </div>
    </div>,
    size
  );
}
