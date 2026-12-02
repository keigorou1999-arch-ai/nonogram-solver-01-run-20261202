import{readdirSync as R,readFileSync as F,writeFileSync as W,mkdirSync as M}from'fs'
let X=Math,n=0,B=7e5,D=R('/input').sort()
D.map((d,j)=>{let[[w,h],...K]=F(`/input/${d}/puzzle.txt`,'utf8').trim().split('\n').map(l=>l.split(' ').map(Number).filter(x=>x)),N=w*h,L=w+h,
Q=K.map((k,i)=>[...Array(i<h?w:h)].map((_,x)=>i<h?i*w+x:x*w+i-h)),T=K.map(k=>[0,...k.flatMap(t=>[...Array(t).fill(1),0])]),
m=[new Float64Array(N),new Float64Array(N)],a=new Float64Array(6e3),b=new Float64Array(6e3),f=[],e=[],q=[],k=0,c=0,v=1e9,p=1e9,r=0,z,H,G,s,
Z=n+(B-n)*2/(D.length-j+1),
y=l=>{let p=T[l],S=p.length,o=Q[l].length,i,s,z,t,g;n++;a.fill(0,0,S);a[0]=1
for(i=0;i<o;i++){for(t=q[i],z=s=0;s<S;s++)z+=a[i*S+S+s]=(p[s]?0:a[i*S+s]*(1-t))+(s&&a[i*S+s-1]*(p[s]?t:1-t));if(!z)return;for(s=0;s<S;)a[i*S+S+s++]/=z}
b.fill(0,o*S,o*S+S);b[o*S+S-1]=b[o*S+S-2]=1
for(i=o;i--;){for(t=q[i],z=s=0;s<S;s++)z+=b[i*S+s]=(p[s]?0:b[i*S+S+s]*(1-t))+(s+1<S&&b[i*S+S+s+1]*(p[s+1]?t:1-t));if(!z)return;for(s=0;s<S;)b[i*S+s++]/=z}
for(i=0;i<o;i++){for(g=0,z=a[i*S]*b[i*S+S],s=1;s<S;s++)p[s]?g+=a[i*S+s-1]*b[i*S+S+s]:z+=(a[i*S+s-1]+a[i*S+s])*b[i*S+S+s];f[i]=g*q[i];e[i]=z*(1-q[i]);if(!f[i]&&!e[i])return}return 1},
P=(G,D)=>{let I=new Uint8Array(L),l;for(l of D)I[l]=1;for(D=[...D];D.length;){l=D.shift();I[l]=0;Q[l].map((c,i)=>q[i]=G[c]?2-G[c]:.5);if(!y(l))return
Q[l].map((c,i)=>{if(!G[c]&&!(f[i]&&e[i])){G[c]=f[i]?1:2;let o=l<h?h+i:i;I[o]++||D.push(o)}})}return G},
U=G=>{for(let l=0;l<L;l++){let O=m[l<h?0:1],I=m[l<h?1:0];Q[l].map((c,i)=>q[i]=G[c]?2-G[c]:1/(1+X.exp(X.max(-18,X.min(18,-I[c])))));if(y(l))Q[l].map((c,i)=>{let x=f[i]/q[i],t=e[i]/(1-q[i]);G[c]||x&&t&&(O[c]=O[c]/2+X.log(x/t)/2)})}},
V=(G,D)=>{if(k>z||n>Z||!P(G,D)){k++;return}let u=G.filter(x=>!x).length,i=-1,s=-1,t,o;u<v&&(v=u,H=G.slice());c++%3||U(G)
for(t=0;t<N;t++)if(!G[t]&&X.abs(m[0][t]+m[1][t])>=s)s=X.abs(m[0][t]+m[1][t]),i=t;if(i<0)return G
for(t of[o=m[0][i]+m[1][i]>0?1:2,3-o]){let A=G.slice();A[i]=t;if(A=V(A,[i/w|0,h+i%w]))return A}},
O=P(new Uint8Array(N),[...Q.keys()])
for(s=0;s<20;s++)U(O)
for(s=O,z=100;!(G=V(s.slice(),[]))&&n<Z;z=k+100){r=v<p?0:r+1;p=v;v=1e9;let x=[],Y=[]
for(let t=0;t<N;t++)if(!H[t])for(let o=-r;o<=r;o++)x[(t/w|0)+o]=Y[t%w+o]=1
s=H.map((g,t)=>x[t/w|0]||Y[t%w]?O[t]:g)}
G=G||H||O;M(`/output/${d}`);W(`/output/${d}/solution.txt`,Q.slice(0,h).map(L=>L.map(p=>'.#.'[G[p]]).join('')).join('\n'))})
