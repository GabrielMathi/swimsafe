// QR Code version 6, error correction L, byte mode. 41 x 41 modules plus quiet zone.
function qrMatrix(value) {
  const bytes = new TextEncoder().encode(value);
  if (bytes.length > 134) throw Error("Adresse trop longue. Utilisez une URL de 134 octets maximum.");
  const bits = [];
  function add(n, width) { for (let i=width-1;i>=0;i--) bits.push((n>>i)&1); }
  add(4,4); add(bytes.length,8);
  bytes.forEach(b=>add(b,8)); add(0,4);
  const data=[];
  for(let i=0;i<bits.length;i+=8) data.push(parseInt(bits.slice(i,i+8).join(""),2));
  for(let i=0;data.length<136;i++)data.push(i%2?17:236);
  function times(a,b) {
    let out=0;
    for (;b;b>>=1) {
      if(b&1)out^=a;
      a=(a<<1)^((a&128)?285:0);
    }
    return out;
  }
  let gen=[1], alpha=1;
  for(let i=0;i<18;i++) {
    gen.push(0);
    for(let j=gen.length-1;j>0;j--)gen[j]^=times(gen[j-1],alpha);
    alpha=times(alpha,2);
  }
  function ecc(block) {
    const r=Array(18).fill(0);
    block.forEach(b=>{
      const lead=b^r.shift();
      r.push(0);
      for(let j=0;j<18;j++)r[j]^=times(gen[j+1],lead);
    });
    return r;
  }
  const a=data.slice(0,68),b=data.slice(68);
  bits.length=0;
  for(const [l,r] of [[a,b],[ecc(a),ecc(b)]]) l.forEach((x,i)=>{add(x,8);add(r[i],8)});
  const n=41,m=Array.from({length:n},()=>Array(n).fill(null));
  for(let i=0;i<n;i++)m[6][i]=m[i][6]=1-i%2;
  for (const [x,y] of [[3,3],[37,3],[3,37],[34,34]]) {
    const alignment=x===34,r=alignment?2:4;
    for(let j=-r;j<=r;j++)for(let i=-r;i<=r;i++) {
      if(x+i<0||x+i>=n||y+j<0||y+j>=n)continue;
      const d=Math.max(Math.abs(i),Math.abs(j));
      m[y+j][x+i]=+(alignment?d!==1:d!==2&&d!==4);
    }
  }
  const format=i=>(0x77c4>>i)&1;
  for(let i=0;i<6;i++)m[i][8]=format(i);
  m[7][8]=format(6);m[8][8]=format(7);m[8][7]=format(8);
  for(let i=9;i<15;i++)m[8][14-i]=format(i);
  for(let i=0;i<8;i++)m[8][n-1-i]=format(i);
  for(let i=8;i<15;i++)m[n-15+i][8]=format(i);
  m[n-8][8]=1;
  let index=0, up=true;
  for(let col=n-1;col>0;col-=2){
    if(col===6)col--;
    for(let j=0;j<n;j++){
      const y=up?n-1-j:j;
      for(let x=col;x>=col-1;x--)if(m[y][x]===null)m[y][x]=(bits[index++]||0)^+((x+y)%2===0);
    }
    up=!up;
  }
  return m;
}
