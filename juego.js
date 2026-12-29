(()=>{var Yg=Object.create;var Sh=Object.defineProperty;var jg=Object.getOwnPropertyDescriptor;var qg=Object.getOwnPropertyNames;var Zg=Object.getPrototypeOf,Jg=Object.prototype.hasOwnProperty;var vp=(n=>typeof require<"u"?require:typeof Proxy<"u"?new Proxy(n,{get:(e,t)=>(typeof require<"u"?require:e)[t]}):n)(function(n){if(typeof require<"u")return require.apply(this,arguments);throw Error('Dynamic require of "'+n+'" is not supported')});var _p=(n,e)=>()=>{try{return e||n((e={exports:{}}).exports,e),e.exports}catch(t){throw e=0,t}},Ah=(n,e)=>{for(var t in e)Sh(n,t,{get:e[t],enumerable:!0})},$g=(n,e,t,i)=>{if(e&&typeof e=="object"||typeof e=="function")for(let s of qg(e))!Jg.call(n,s)&&s!==t&&Sh(n,s,{get:()=>e[s],enumerable:!(i=jg(e,s))||i.enumerable});return n};var Kg=(n,e,t)=>(t=n!=null?Yg(Zg(n)):{},$g(e||!n||!n.__esModule?Sh(t,"default",{value:n,enumerable:!0}):t,n));var J0=_p(()=>{});var $0=_p((IE,oh)=>{(function(n){"use strict";var e=function(y){var T,w=new Float64Array(16);if(y)for(T=0;T<y.length;T++)w[T]=y[T];return w},t=function(){throw new Error("no PRNG")},i=new Uint8Array(16),s=new Uint8Array(32);s[0]=9;var r=e(),a=e([1]),l=e([56129,1]),o=e([30883,4953,19914,30187,55467,16705,2637,112,59544,30585,16505,36039,65139,11119,27886,20995]),c=e([61785,9906,39828,60374,45398,33411,5274,224,53552,61171,33010,6542,64743,22239,55772,9222]),u=e([54554,36645,11616,51542,42930,38181,51040,26924,56412,64982,57905,49316,21502,52590,14035,8553]),h=e([26200,26214,26214,26214,26214,26214,26214,26214,26214,26214,26214,26214,26214,26214,26214,26214]),d=e([41136,18958,6951,50414,58488,44335,6150,12099,55207,15867,153,11085,57099,20417,9344,11139]);function g(y,T,w,m){y[T]=w>>24&255,y[T+1]=w>>16&255,y[T+2]=w>>8&255,y[T+3]=w&255,y[T+4]=m>>24&255,y[T+5]=m>>16&255,y[T+6]=m>>8&255,y[T+7]=m&255}function p(y,T,w,m,L){var J,Q=0;for(J=0;J<L;J++)Q|=y[T+J]^w[m+J];return(1&Q-1>>>8)-1}function M(y,T,w,m){return p(y,T,w,m,16)}function x(y,T,w,m){return p(y,T,w,m,32)}function _(y,T,w,m){for(var L=m[0]&255|(m[1]&255)<<8|(m[2]&255)<<16|(m[3]&255)<<24,J=w[0]&255|(w[1]&255)<<8|(w[2]&255)<<16|(w[3]&255)<<24,Q=w[4]&255|(w[5]&255)<<8|(w[6]&255)<<16|(w[7]&255)<<24,ge=w[8]&255|(w[9]&255)<<8|(w[10]&255)<<16|(w[11]&255)<<24,Se=w[12]&255|(w[13]&255)<<8|(w[14]&255)<<16|(w[15]&255)<<24,Je=m[4]&255|(m[5]&255)<<8|(m[6]&255)<<16|(m[7]&255)<<24,Le=T[0]&255|(T[1]&255)<<8|(T[2]&255)<<16|(T[3]&255)<<24,Dt=T[4]&255|(T[5]&255)<<8|(T[6]&255)<<16|(T[7]&255)<<24,Ve=T[8]&255|(T[9]&255)<<8|(T[10]&255)<<16|(T[11]&255)<<24,dt=T[12]&255|(T[13]&255)<<8|(T[14]&255)<<16|(T[15]&255)<<24,lt=m[8]&255|(m[9]&255)<<8|(m[10]&255)<<16|(m[11]&255)<<24,St=w[16]&255|(w[17]&255)<<8|(w[18]&255)<<16|(w[19]&255)<<24,Mt=w[20]&255|(w[21]&255)<<8|(w[22]&255)<<16|(w[23]&255)<<24,at=w[24]&255|(w[25]&255)<<8|(w[26]&255)<<16|(w[27]&255)<<24,yt=w[28]&255|(w[29]&255)<<8|(w[30]&255)<<16|(w[31]&255)<<24,gt=m[12]&255|(m[13]&255)<<8|(m[14]&255)<<16|(m[15]&255)<<24,He=L,Qe=J,ze=Q,je=ge,Ze=Se,A=Je,P=Le,U=Dt,k=Ve,O=dt,q=lt,ee=St,ae=Mt,pe=at,Me=yt,Ae=gt,z,ye=0;ye<20;ye+=2)z=He+ae|0,Ze^=z<<7|z>>>25,z=Ze+He|0,k^=z<<9|z>>>23,z=k+Ze|0,ae^=z<<13|z>>>19,z=ae+k|0,He^=z<<18|z>>>14,z=A+Qe|0,O^=z<<7|z>>>25,z=O+A|0,pe^=z<<9|z>>>23,z=pe+O|0,Qe^=z<<13|z>>>19,z=Qe+pe|0,A^=z<<18|z>>>14,z=q+P|0,Me^=z<<7|z>>>25,z=Me+q|0,ze^=z<<9|z>>>23,z=ze+Me|0,P^=z<<13|z>>>19,z=P+ze|0,q^=z<<18|z>>>14,z=Ae+ee|0,je^=z<<7|z>>>25,z=je+Ae|0,U^=z<<9|z>>>23,z=U+je|0,ee^=z<<13|z>>>19,z=ee+U|0,Ae^=z<<18|z>>>14,z=He+je|0,Qe^=z<<7|z>>>25,z=Qe+He|0,ze^=z<<9|z>>>23,z=ze+Qe|0,je^=z<<13|z>>>19,z=je+ze|0,He^=z<<18|z>>>14,z=A+Ze|0,P^=z<<7|z>>>25,z=P+A|0,U^=z<<9|z>>>23,z=U+P|0,Ze^=z<<13|z>>>19,z=Ze+U|0,A^=z<<18|z>>>14,z=q+O|0,ee^=z<<7|z>>>25,z=ee+q|0,k^=z<<9|z>>>23,z=k+ee|0,O^=z<<13|z>>>19,z=O+k|0,q^=z<<18|z>>>14,z=Ae+Me|0,ae^=z<<7|z>>>25,z=ae+Ae|0,pe^=z<<9|z>>>23,z=pe+ae|0,Me^=z<<13|z>>>19,z=Me+pe|0,Ae^=z<<18|z>>>14;He=He+L|0,Qe=Qe+J|0,ze=ze+Q|0,je=je+ge|0,Ze=Ze+Se|0,A=A+Je|0,P=P+Le|0,U=U+Dt|0,k=k+Ve|0,O=O+dt|0,q=q+lt|0,ee=ee+St|0,ae=ae+Mt|0,pe=pe+at|0,Me=Me+yt|0,Ae=Ae+gt|0,y[0]=He>>>0&255,y[1]=He>>>8&255,y[2]=He>>>16&255,y[3]=He>>>24&255,y[4]=Qe>>>0&255,y[5]=Qe>>>8&255,y[6]=Qe>>>16&255,y[7]=Qe>>>24&255,y[8]=ze>>>0&255,y[9]=ze>>>8&255,y[10]=ze>>>16&255,y[11]=ze>>>24&255,y[12]=je>>>0&255,y[13]=je>>>8&255,y[14]=je>>>16&255,y[15]=je>>>24&255,y[16]=Ze>>>0&255,y[17]=Ze>>>8&255,y[18]=Ze>>>16&255,y[19]=Ze>>>24&255,y[20]=A>>>0&255,y[21]=A>>>8&255,y[22]=A>>>16&255,y[23]=A>>>24&255,y[24]=P>>>0&255,y[25]=P>>>8&255,y[26]=P>>>16&255,y[27]=P>>>24&255,y[28]=U>>>0&255,y[29]=U>>>8&255,y[30]=U>>>16&255,y[31]=U>>>24&255,y[32]=k>>>0&255,y[33]=k>>>8&255,y[34]=k>>>16&255,y[35]=k>>>24&255,y[36]=O>>>0&255,y[37]=O>>>8&255,y[38]=O>>>16&255,y[39]=O>>>24&255,y[40]=q>>>0&255,y[41]=q>>>8&255,y[42]=q>>>16&255,y[43]=q>>>24&255,y[44]=ee>>>0&255,y[45]=ee>>>8&255,y[46]=ee>>>16&255,y[47]=ee>>>24&255,y[48]=ae>>>0&255,y[49]=ae>>>8&255,y[50]=ae>>>16&255,y[51]=ae>>>24&255,y[52]=pe>>>0&255,y[53]=pe>>>8&255,y[54]=pe>>>16&255,y[55]=pe>>>24&255,y[56]=Me>>>0&255,y[57]=Me>>>8&255,y[58]=Me>>>16&255,y[59]=Me>>>24&255,y[60]=Ae>>>0&255,y[61]=Ae>>>8&255,y[62]=Ae>>>16&255,y[63]=Ae>>>24&255}function b(y,T,w,m){for(var L=m[0]&255|(m[1]&255)<<8|(m[2]&255)<<16|(m[3]&255)<<24,J=w[0]&255|(w[1]&255)<<8|(w[2]&255)<<16|(w[3]&255)<<24,Q=w[4]&255|(w[5]&255)<<8|(w[6]&255)<<16|(w[7]&255)<<24,ge=w[8]&255|(w[9]&255)<<8|(w[10]&255)<<16|(w[11]&255)<<24,Se=w[12]&255|(w[13]&255)<<8|(w[14]&255)<<16|(w[15]&255)<<24,Je=m[4]&255|(m[5]&255)<<8|(m[6]&255)<<16|(m[7]&255)<<24,Le=T[0]&255|(T[1]&255)<<8|(T[2]&255)<<16|(T[3]&255)<<24,Dt=T[4]&255|(T[5]&255)<<8|(T[6]&255)<<16|(T[7]&255)<<24,Ve=T[8]&255|(T[9]&255)<<8|(T[10]&255)<<16|(T[11]&255)<<24,dt=T[12]&255|(T[13]&255)<<8|(T[14]&255)<<16|(T[15]&255)<<24,lt=m[8]&255|(m[9]&255)<<8|(m[10]&255)<<16|(m[11]&255)<<24,St=w[16]&255|(w[17]&255)<<8|(w[18]&255)<<16|(w[19]&255)<<24,Mt=w[20]&255|(w[21]&255)<<8|(w[22]&255)<<16|(w[23]&255)<<24,at=w[24]&255|(w[25]&255)<<8|(w[26]&255)<<16|(w[27]&255)<<24,yt=w[28]&255|(w[29]&255)<<8|(w[30]&255)<<16|(w[31]&255)<<24,gt=m[12]&255|(m[13]&255)<<8|(m[14]&255)<<16|(m[15]&255)<<24,He=L,Qe=J,ze=Q,je=ge,Ze=Se,A=Je,P=Le,U=Dt,k=Ve,O=dt,q=lt,ee=St,ae=Mt,pe=at,Me=yt,Ae=gt,z,ye=0;ye<20;ye+=2)z=He+ae|0,Ze^=z<<7|z>>>25,z=Ze+He|0,k^=z<<9|z>>>23,z=k+Ze|0,ae^=z<<13|z>>>19,z=ae+k|0,He^=z<<18|z>>>14,z=A+Qe|0,O^=z<<7|z>>>25,z=O+A|0,pe^=z<<9|z>>>23,z=pe+O|0,Qe^=z<<13|z>>>19,z=Qe+pe|0,A^=z<<18|z>>>14,z=q+P|0,Me^=z<<7|z>>>25,z=Me+q|0,ze^=z<<9|z>>>23,z=ze+Me|0,P^=z<<13|z>>>19,z=P+ze|0,q^=z<<18|z>>>14,z=Ae+ee|0,je^=z<<7|z>>>25,z=je+Ae|0,U^=z<<9|z>>>23,z=U+je|0,ee^=z<<13|z>>>19,z=ee+U|0,Ae^=z<<18|z>>>14,z=He+je|0,Qe^=z<<7|z>>>25,z=Qe+He|0,ze^=z<<9|z>>>23,z=ze+Qe|0,je^=z<<13|z>>>19,z=je+ze|0,He^=z<<18|z>>>14,z=A+Ze|0,P^=z<<7|z>>>25,z=P+A|0,U^=z<<9|z>>>23,z=U+P|0,Ze^=z<<13|z>>>19,z=Ze+U|0,A^=z<<18|z>>>14,z=q+O|0,ee^=z<<7|z>>>25,z=ee+q|0,k^=z<<9|z>>>23,z=k+ee|0,O^=z<<13|z>>>19,z=O+k|0,q^=z<<18|z>>>14,z=Ae+Me|0,ae^=z<<7|z>>>25,z=ae+Ae|0,pe^=z<<9|z>>>23,z=pe+ae|0,Me^=z<<13|z>>>19,z=Me+pe|0,Ae^=z<<18|z>>>14;y[0]=He>>>0&255,y[1]=He>>>8&255,y[2]=He>>>16&255,y[3]=He>>>24&255,y[4]=A>>>0&255,y[5]=A>>>8&255,y[6]=A>>>16&255,y[7]=A>>>24&255,y[8]=q>>>0&255,y[9]=q>>>8&255,y[10]=q>>>16&255,y[11]=q>>>24&255,y[12]=Ae>>>0&255,y[13]=Ae>>>8&255,y[14]=Ae>>>16&255,y[15]=Ae>>>24&255,y[16]=P>>>0&255,y[17]=P>>>8&255,y[18]=P>>>16&255,y[19]=P>>>24&255,y[20]=U>>>0&255,y[21]=U>>>8&255,y[22]=U>>>16&255,y[23]=U>>>24&255,y[24]=k>>>0&255,y[25]=k>>>8&255,y[26]=k>>>16&255,y[27]=k>>>24&255,y[28]=O>>>0&255,y[29]=O>>>8&255,y[30]=O>>>16&255,y[31]=O>>>24&255}function I(y,T,w,m){_(y,T,w,m)}function F(y,T,w,m){b(y,T,w,m)}var E=new Uint8Array([101,120,112,97,110,100,32,51,50,45,98,121,116,101,32,107]);function S(y,T,w,m,L,J,Q){var ge=new Uint8Array(16),Se=new Uint8Array(64),Je,Le;for(Le=0;Le<16;Le++)ge[Le]=0;for(Le=0;Le<8;Le++)ge[Le]=J[Le];for(;L>=64;){for(I(Se,ge,Q,E),Le=0;Le<64;Le++)y[T+Le]=w[m+Le]^Se[Le];for(Je=1,Le=8;Le<16;Le++)Je=Je+(ge[Le]&255)|0,ge[Le]=Je&255,Je>>>=8;L-=64,T+=64,m+=64}if(L>0)for(I(Se,ge,Q,E),Le=0;Le<L;Le++)y[T+Le]=w[m+Le]^Se[Le];return 0}function v(y,T,w,m,L){var J=new Uint8Array(16),Q=new Uint8Array(64),ge,Se;for(Se=0;Se<16;Se++)J[Se]=0;for(Se=0;Se<8;Se++)J[Se]=m[Se];for(;w>=64;){for(I(Q,J,L,E),Se=0;Se<64;Se++)y[T+Se]=Q[Se];for(ge=1,Se=8;Se<16;Se++)ge=ge+(J[Se]&255)|0,J[Se]=ge&255,ge>>>=8;w-=64,T+=64}if(w>0)for(I(Q,J,L,E),Se=0;Se<w;Se++)y[T+Se]=Q[Se];return 0}function C(y,T,w,m,L){var J=new Uint8Array(32);F(J,m,L,E);for(var Q=new Uint8Array(8),ge=0;ge<8;ge++)Q[ge]=m[ge+16];return v(y,T,w,Q,J)}function B(y,T,w,m,L,J,Q){var ge=new Uint8Array(32);F(ge,J,Q,E);for(var Se=new Uint8Array(8),Je=0;Je<8;Je++)Se[Je]=J[Je+16];return S(y,T,w,m,L,Se,ge)}var D=function(y){this.buffer=new Uint8Array(16),this.r=new Uint16Array(10),this.h=new Uint16Array(10),this.pad=new Uint16Array(8),this.leftover=0,this.fin=0;var T,w,m,L,J,Q,ge,Se;T=y[0]&255|(y[1]&255)<<8,this.r[0]=T&8191,w=y[2]&255|(y[3]&255)<<8,this.r[1]=(T>>>13|w<<3)&8191,m=y[4]&255|(y[5]&255)<<8,this.r[2]=(w>>>10|m<<6)&7939,L=y[6]&255|(y[7]&255)<<8,this.r[3]=(m>>>7|L<<9)&8191,J=y[8]&255|(y[9]&255)<<8,this.r[4]=(L>>>4|J<<12)&255,this.r[5]=J>>>1&8190,Q=y[10]&255|(y[11]&255)<<8,this.r[6]=(J>>>14|Q<<2)&8191,ge=y[12]&255|(y[13]&255)<<8,this.r[7]=(Q>>>11|ge<<5)&8065,Se=y[14]&255|(y[15]&255)<<8,this.r[8]=(ge>>>8|Se<<8)&8191,this.r[9]=Se>>>5&127,this.pad[0]=y[16]&255|(y[17]&255)<<8,this.pad[1]=y[18]&255|(y[19]&255)<<8,this.pad[2]=y[20]&255|(y[21]&255)<<8,this.pad[3]=y[22]&255|(y[23]&255)<<8,this.pad[4]=y[24]&255|(y[25]&255)<<8,this.pad[5]=y[26]&255|(y[27]&255)<<8,this.pad[6]=y[28]&255|(y[29]&255)<<8,this.pad[7]=y[30]&255|(y[31]&255)<<8};D.prototype.blocks=function(y,T,w){for(var m=this.fin?0:2048,L,J,Q,ge,Se,Je,Le,Dt,Ve,dt,lt,St,Mt,at,yt,gt,He,Qe,ze,je=this.h[0],Ze=this.h[1],A=this.h[2],P=this.h[3],U=this.h[4],k=this.h[5],O=this.h[6],q=this.h[7],ee=this.h[8],ae=this.h[9],pe=this.r[0],Me=this.r[1],Ae=this.r[2],z=this.r[3],ye=this.r[4],ke=this.r[5],tt=this.r[6],We=this.r[7],$e=this.r[8],ct=this.r[9];w>=16;)L=y[T+0]&255|(y[T+1]&255)<<8,je+=L&8191,J=y[T+2]&255|(y[T+3]&255)<<8,Ze+=(L>>>13|J<<3)&8191,Q=y[T+4]&255|(y[T+5]&255)<<8,A+=(J>>>10|Q<<6)&8191,ge=y[T+6]&255|(y[T+7]&255)<<8,P+=(Q>>>7|ge<<9)&8191,Se=y[T+8]&255|(y[T+9]&255)<<8,U+=(ge>>>4|Se<<12)&8191,k+=Se>>>1&8191,Je=y[T+10]&255|(y[T+11]&255)<<8,O+=(Se>>>14|Je<<2)&8191,Le=y[T+12]&255|(y[T+13]&255)<<8,q+=(Je>>>11|Le<<5)&8191,Dt=y[T+14]&255|(y[T+15]&255)<<8,ee+=(Le>>>8|Dt<<8)&8191,ae+=Dt>>>5|m,Ve=0,dt=Ve,dt+=je*pe,dt+=Ze*(5*ct),dt+=A*(5*$e),dt+=P*(5*We),dt+=U*(5*tt),Ve=dt>>>13,dt&=8191,dt+=k*(5*ke),dt+=O*(5*ye),dt+=q*(5*z),dt+=ee*(5*Ae),dt+=ae*(5*Me),Ve+=dt>>>13,dt&=8191,lt=Ve,lt+=je*Me,lt+=Ze*pe,lt+=A*(5*ct),lt+=P*(5*$e),lt+=U*(5*We),Ve=lt>>>13,lt&=8191,lt+=k*(5*tt),lt+=O*(5*ke),lt+=q*(5*ye),lt+=ee*(5*z),lt+=ae*(5*Ae),Ve+=lt>>>13,lt&=8191,St=Ve,St+=je*Ae,St+=Ze*Me,St+=A*pe,St+=P*(5*ct),St+=U*(5*$e),Ve=St>>>13,St&=8191,St+=k*(5*We),St+=O*(5*tt),St+=q*(5*ke),St+=ee*(5*ye),St+=ae*(5*z),Ve+=St>>>13,St&=8191,Mt=Ve,Mt+=je*z,Mt+=Ze*Ae,Mt+=A*Me,Mt+=P*pe,Mt+=U*(5*ct),Ve=Mt>>>13,Mt&=8191,Mt+=k*(5*$e),Mt+=O*(5*We),Mt+=q*(5*tt),Mt+=ee*(5*ke),Mt+=ae*(5*ye),Ve+=Mt>>>13,Mt&=8191,at=Ve,at+=je*ye,at+=Ze*z,at+=A*Ae,at+=P*Me,at+=U*pe,Ve=at>>>13,at&=8191,at+=k*(5*ct),at+=O*(5*$e),at+=q*(5*We),at+=ee*(5*tt),at+=ae*(5*ke),Ve+=at>>>13,at&=8191,yt=Ve,yt+=je*ke,yt+=Ze*ye,yt+=A*z,yt+=P*Ae,yt+=U*Me,Ve=yt>>>13,yt&=8191,yt+=k*pe,yt+=O*(5*ct),yt+=q*(5*$e),yt+=ee*(5*We),yt+=ae*(5*tt),Ve+=yt>>>13,yt&=8191,gt=Ve,gt+=je*tt,gt+=Ze*ke,gt+=A*ye,gt+=P*z,gt+=U*Ae,Ve=gt>>>13,gt&=8191,gt+=k*Me,gt+=O*pe,gt+=q*(5*ct),gt+=ee*(5*$e),gt+=ae*(5*We),Ve+=gt>>>13,gt&=8191,He=Ve,He+=je*We,He+=Ze*tt,He+=A*ke,He+=P*ye,He+=U*z,Ve=He>>>13,He&=8191,He+=k*Ae,He+=O*Me,He+=q*pe,He+=ee*(5*ct),He+=ae*(5*$e),Ve+=He>>>13,He&=8191,Qe=Ve,Qe+=je*$e,Qe+=Ze*We,Qe+=A*tt,Qe+=P*ke,Qe+=U*ye,Ve=Qe>>>13,Qe&=8191,Qe+=k*z,Qe+=O*Ae,Qe+=q*Me,Qe+=ee*pe,Qe+=ae*(5*ct),Ve+=Qe>>>13,Qe&=8191,ze=Ve,ze+=je*ct,ze+=Ze*$e,ze+=A*We,ze+=P*tt,ze+=U*ke,Ve=ze>>>13,ze&=8191,ze+=k*ye,ze+=O*z,ze+=q*Ae,ze+=ee*Me,ze+=ae*pe,Ve+=ze>>>13,ze&=8191,Ve=(Ve<<2)+Ve|0,Ve=Ve+dt|0,dt=Ve&8191,Ve=Ve>>>13,lt+=Ve,je=dt,Ze=lt,A=St,P=Mt,U=at,k=yt,O=gt,q=He,ee=Qe,ae=ze,T+=16,w-=16;this.h[0]=je,this.h[1]=Ze,this.h[2]=A,this.h[3]=P,this.h[4]=U,this.h[5]=k,this.h[6]=O,this.h[7]=q,this.h[8]=ee,this.h[9]=ae},D.prototype.finish=function(y,T){var w=new Uint16Array(10),m,L,J,Q;if(this.leftover){for(Q=this.leftover,this.buffer[Q++]=1;Q<16;Q++)this.buffer[Q]=0;this.fin=1,this.blocks(this.buffer,0,16)}for(m=this.h[1]>>>13,this.h[1]&=8191,Q=2;Q<10;Q++)this.h[Q]+=m,m=this.h[Q]>>>13,this.h[Q]&=8191;for(this.h[0]+=m*5,m=this.h[0]>>>13,this.h[0]&=8191,this.h[1]+=m,m=this.h[1]>>>13,this.h[1]&=8191,this.h[2]+=m,w[0]=this.h[0]+5,m=w[0]>>>13,w[0]&=8191,Q=1;Q<10;Q++)w[Q]=this.h[Q]+m,m=w[Q]>>>13,w[Q]&=8191;for(w[9]-=8192,L=(m^1)-1,Q=0;Q<10;Q++)w[Q]&=L;for(L=~L,Q=0;Q<10;Q++)this.h[Q]=this.h[Q]&L|w[Q];for(this.h[0]=(this.h[0]|this.h[1]<<13)&65535,this.h[1]=(this.h[1]>>>3|this.h[2]<<10)&65535,this.h[2]=(this.h[2]>>>6|this.h[3]<<7)&65535,this.h[3]=(this.h[3]>>>9|this.h[4]<<4)&65535,this.h[4]=(this.h[4]>>>12|this.h[5]<<1|this.h[6]<<14)&65535,this.h[5]=(this.h[6]>>>2|this.h[7]<<11)&65535,this.h[6]=(this.h[7]>>>5|this.h[8]<<8)&65535,this.h[7]=(this.h[8]>>>8|this.h[9]<<5)&65535,J=this.h[0]+this.pad[0],this.h[0]=J&65535,Q=1;Q<8;Q++)J=(this.h[Q]+this.pad[Q]|0)+(J>>>16)|0,this.h[Q]=J&65535;y[T+0]=this.h[0]>>>0&255,y[T+1]=this.h[0]>>>8&255,y[T+2]=this.h[1]>>>0&255,y[T+3]=this.h[1]>>>8&255,y[T+4]=this.h[2]>>>0&255,y[T+5]=this.h[2]>>>8&255,y[T+6]=this.h[3]>>>0&255,y[T+7]=this.h[3]>>>8&255,y[T+8]=this.h[4]>>>0&255,y[T+9]=this.h[4]>>>8&255,y[T+10]=this.h[5]>>>0&255,y[T+11]=this.h[5]>>>8&255,y[T+12]=this.h[6]>>>0&255,y[T+13]=this.h[6]>>>8&255,y[T+14]=this.h[7]>>>0&255,y[T+15]=this.h[7]>>>8&255},D.prototype.update=function(y,T,w){var m,L;if(this.leftover){for(L=16-this.leftover,L>w&&(L=w),m=0;m<L;m++)this.buffer[this.leftover+m]=y[T+m];if(w-=L,T+=L,this.leftover+=L,this.leftover<16)return;this.blocks(this.buffer,0,16),this.leftover=0}if(w>=16&&(L=w-w%16,this.blocks(y,T,L),T+=L,w-=L),w){for(m=0;m<w;m++)this.buffer[this.leftover+m]=y[T+m];this.leftover+=w}};function W(y,T,w,m,L,J){var Q=new D(J);return Q.update(w,m,L),Q.finish(y,T),0}function Z(y,T,w,m,L,J){var Q=new Uint8Array(16);return W(Q,0,w,m,L,J),M(y,T,Q,0)}function X(y,T,w,m,L){var J;if(w<32)return-1;for(B(y,0,T,0,w,m,L),W(y,16,y,32,w-32,y),J=0;J<16;J++)y[J]=0;return 0}function K(y,T,w,m,L){var J,Q=new Uint8Array(32);if(w<32||(C(Q,0,32,m,L),Z(T,16,T,32,w-32,Q)!==0))return-1;for(B(y,0,T,0,w,m,L),J=0;J<32;J++)y[J]=0;return 0}function ne(y,T){var w;for(w=0;w<16;w++)y[w]=T[w]|0}function le(y){var T,w,m=1;for(T=0;T<16;T++)w=y[T]+m+65535,m=Math.floor(w/65536),y[T]=w-m*65536;y[0]+=m-1+37*(m-1)}function ie(y,T,w){for(var m,L=~(w-1),J=0;J<16;J++)m=L&(y[J]^T[J]),y[J]^=m,T[J]^=m}function he(y,T){var w,m,L,J=e(),Q=e();for(w=0;w<16;w++)Q[w]=T[w];for(le(Q),le(Q),le(Q),m=0;m<2;m++){for(J[0]=Q[0]-65517,w=1;w<15;w++)J[w]=Q[w]-65535-(J[w-1]>>16&1),J[w-1]&=65535;J[15]=Q[15]-32767-(J[14]>>16&1),L=J[15]>>16&1,J[14]&=65535,ie(Q,J,1-L)}for(w=0;w<16;w++)y[2*w]=Q[w]&255,y[2*w+1]=Q[w]>>8}function re(y,T){var w=new Uint8Array(32),m=new Uint8Array(32);return he(w,y),he(m,T),x(w,0,m,0)}function me(y){var T=new Uint8Array(32);return he(T,y),T[0]&1}function Ue(y,T){var w;for(w=0;w<16;w++)y[w]=T[2*w]+(T[2*w+1]<<8);y[15]&=32767}function Be(y,T,w){for(var m=0;m<16;m++)y[m]=T[m]+w[m]}function pt(y,T,w){for(var m=0;m<16;m++)y[m]=T[m]-w[m]}function te(y,T,w){var m,L,J=0,Q=0,ge=0,Se=0,Je=0,Le=0,Dt=0,Ve=0,dt=0,lt=0,St=0,Mt=0,at=0,yt=0,gt=0,He=0,Qe=0,ze=0,je=0,Ze=0,A=0,P=0,U=0,k=0,O=0,q=0,ee=0,ae=0,pe=0,Me=0,Ae=0,z=w[0],ye=w[1],ke=w[2],tt=w[3],We=w[4],$e=w[5],ct=w[6],Re=w[7],At=w[8],st=w[9],Xt=w[10],It=w[11],un=w[12],rn=w[13],hn=w[14],ft=w[15];m=T[0],J+=m*z,Q+=m*ye,ge+=m*ke,Se+=m*tt,Je+=m*We,Le+=m*$e,Dt+=m*ct,Ve+=m*Re,dt+=m*At,lt+=m*st,St+=m*Xt,Mt+=m*It,at+=m*un,yt+=m*rn,gt+=m*hn,He+=m*ft,m=T[1],Q+=m*z,ge+=m*ye,Se+=m*ke,Je+=m*tt,Le+=m*We,Dt+=m*$e,Ve+=m*ct,dt+=m*Re,lt+=m*At,St+=m*st,Mt+=m*Xt,at+=m*It,yt+=m*un,gt+=m*rn,He+=m*hn,Qe+=m*ft,m=T[2],ge+=m*z,Se+=m*ye,Je+=m*ke,Le+=m*tt,Dt+=m*We,Ve+=m*$e,dt+=m*ct,lt+=m*Re,St+=m*At,Mt+=m*st,at+=m*Xt,yt+=m*It,gt+=m*un,He+=m*rn,Qe+=m*hn,ze+=m*ft,m=T[3],Se+=m*z,Je+=m*ye,Le+=m*ke,Dt+=m*tt,Ve+=m*We,dt+=m*$e,lt+=m*ct,St+=m*Re,Mt+=m*At,at+=m*st,yt+=m*Xt,gt+=m*It,He+=m*un,Qe+=m*rn,ze+=m*hn,je+=m*ft,m=T[4],Je+=m*z,Le+=m*ye,Dt+=m*ke,Ve+=m*tt,dt+=m*We,lt+=m*$e,St+=m*ct,Mt+=m*Re,at+=m*At,yt+=m*st,gt+=m*Xt,He+=m*It,Qe+=m*un,ze+=m*rn,je+=m*hn,Ze+=m*ft,m=T[5],Le+=m*z,Dt+=m*ye,Ve+=m*ke,dt+=m*tt,lt+=m*We,St+=m*$e,Mt+=m*ct,at+=m*Re,yt+=m*At,gt+=m*st,He+=m*Xt,Qe+=m*It,ze+=m*un,je+=m*rn,Ze+=m*hn,A+=m*ft,m=T[6],Dt+=m*z,Ve+=m*ye,dt+=m*ke,lt+=m*tt,St+=m*We,Mt+=m*$e,at+=m*ct,yt+=m*Re,gt+=m*At,He+=m*st,Qe+=m*Xt,ze+=m*It,je+=m*un,Ze+=m*rn,A+=m*hn,P+=m*ft,m=T[7],Ve+=m*z,dt+=m*ye,lt+=m*ke,St+=m*tt,Mt+=m*We,at+=m*$e,yt+=m*ct,gt+=m*Re,He+=m*At,Qe+=m*st,ze+=m*Xt,je+=m*It,Ze+=m*un,A+=m*rn,P+=m*hn,U+=m*ft,m=T[8],dt+=m*z,lt+=m*ye,St+=m*ke,Mt+=m*tt,at+=m*We,yt+=m*$e,gt+=m*ct,He+=m*Re,Qe+=m*At,ze+=m*st,je+=m*Xt,Ze+=m*It,A+=m*un,P+=m*rn,U+=m*hn,k+=m*ft,m=T[9],lt+=m*z,St+=m*ye,Mt+=m*ke,at+=m*tt,yt+=m*We,gt+=m*$e,He+=m*ct,Qe+=m*Re,ze+=m*At,je+=m*st,Ze+=m*Xt,A+=m*It,P+=m*un,U+=m*rn,k+=m*hn,O+=m*ft,m=T[10],St+=m*z,Mt+=m*ye,at+=m*ke,yt+=m*tt,gt+=m*We,He+=m*$e,Qe+=m*ct,ze+=m*Re,je+=m*At,Ze+=m*st,A+=m*Xt,P+=m*It,U+=m*un,k+=m*rn,O+=m*hn,q+=m*ft,m=T[11],Mt+=m*z,at+=m*ye,yt+=m*ke,gt+=m*tt,He+=m*We,Qe+=m*$e,ze+=m*ct,je+=m*Re,Ze+=m*At,A+=m*st,P+=m*Xt,U+=m*It,k+=m*un,O+=m*rn,q+=m*hn,ee+=m*ft,m=T[12],at+=m*z,yt+=m*ye,gt+=m*ke,He+=m*tt,Qe+=m*We,ze+=m*$e,je+=m*ct,Ze+=m*Re,A+=m*At,P+=m*st,U+=m*Xt,k+=m*It,O+=m*un,q+=m*rn,ee+=m*hn,ae+=m*ft,m=T[13],yt+=m*z,gt+=m*ye,He+=m*ke,Qe+=m*tt,ze+=m*We,je+=m*$e,Ze+=m*ct,A+=m*Re,P+=m*At,U+=m*st,k+=m*Xt,O+=m*It,q+=m*un,ee+=m*rn,ae+=m*hn,pe+=m*ft,m=T[14],gt+=m*z,He+=m*ye,Qe+=m*ke,ze+=m*tt,je+=m*We,Ze+=m*$e,A+=m*ct,P+=m*Re,U+=m*At,k+=m*st,O+=m*Xt,q+=m*It,ee+=m*un,ae+=m*rn,pe+=m*hn,Me+=m*ft,m=T[15],He+=m*z,Qe+=m*ye,ze+=m*ke,je+=m*tt,Ze+=m*We,A+=m*$e,P+=m*ct,U+=m*Re,k+=m*At,O+=m*st,q+=m*Xt,ee+=m*It,ae+=m*un,pe+=m*rn,Me+=m*hn,Ae+=m*ft,J+=38*Qe,Q+=38*ze,ge+=38*je,Se+=38*Ze,Je+=38*A,Le+=38*P,Dt+=38*U,Ve+=38*k,dt+=38*O,lt+=38*q,St+=38*ee,Mt+=38*ae,at+=38*pe,yt+=38*Me,gt+=38*Ae,L=1,m=J+L+65535,L=Math.floor(m/65536),J=m-L*65536,m=Q+L+65535,L=Math.floor(m/65536),Q=m-L*65536,m=ge+L+65535,L=Math.floor(m/65536),ge=m-L*65536,m=Se+L+65535,L=Math.floor(m/65536),Se=m-L*65536,m=Je+L+65535,L=Math.floor(m/65536),Je=m-L*65536,m=Le+L+65535,L=Math.floor(m/65536),Le=m-L*65536,m=Dt+L+65535,L=Math.floor(m/65536),Dt=m-L*65536,m=Ve+L+65535,L=Math.floor(m/65536),Ve=m-L*65536,m=dt+L+65535,L=Math.floor(m/65536),dt=m-L*65536,m=lt+L+65535,L=Math.floor(m/65536),lt=m-L*65536,m=St+L+65535,L=Math.floor(m/65536),St=m-L*65536,m=Mt+L+65535,L=Math.floor(m/65536),Mt=m-L*65536,m=at+L+65535,L=Math.floor(m/65536),at=m-L*65536,m=yt+L+65535,L=Math.floor(m/65536),yt=m-L*65536,m=gt+L+65535,L=Math.floor(m/65536),gt=m-L*65536,m=He+L+65535,L=Math.floor(m/65536),He=m-L*65536,J+=L-1+37*(L-1),L=1,m=J+L+65535,L=Math.floor(m/65536),J=m-L*65536,m=Q+L+65535,L=Math.floor(m/65536),Q=m-L*65536,m=ge+L+65535,L=Math.floor(m/65536),ge=m-L*65536,m=Se+L+65535,L=Math.floor(m/65536),Se=m-L*65536,m=Je+L+65535,L=Math.floor(m/65536),Je=m-L*65536,m=Le+L+65535,L=Math.floor(m/65536),Le=m-L*65536,m=Dt+L+65535,L=Math.floor(m/65536),Dt=m-L*65536,m=Ve+L+65535,L=Math.floor(m/65536),Ve=m-L*65536,m=dt+L+65535,L=Math.floor(m/65536),dt=m-L*65536,m=lt+L+65535,L=Math.floor(m/65536),lt=m-L*65536,m=St+L+65535,L=Math.floor(m/65536),St=m-L*65536,m=Mt+L+65535,L=Math.floor(m/65536),Mt=m-L*65536,m=at+L+65535,L=Math.floor(m/65536),at=m-L*65536,m=yt+L+65535,L=Math.floor(m/65536),yt=m-L*65536,m=gt+L+65535,L=Math.floor(m/65536),gt=m-L*65536,m=He+L+65535,L=Math.floor(m/65536),He=m-L*65536,J+=L-1+37*(L-1),y[0]=J,y[1]=Q,y[2]=ge,y[3]=Se,y[4]=Je,y[5]=Le,y[6]=Dt,y[7]=Ve,y[8]=dt,y[9]=lt,y[10]=St,y[11]=Mt,y[12]=at,y[13]=yt,y[14]=gt,y[15]=He}function we(y,T){te(y,T,T)}function Xe(y,T){var w=e(),m;for(m=0;m<16;m++)w[m]=T[m];for(m=253;m>=0;m--)we(w,w),m!==2&&m!==4&&te(w,w,T);for(m=0;m<16;m++)y[m]=w[m]}function nt(y,T){var w=e(),m;for(m=0;m<16;m++)w[m]=T[m];for(m=250;m>=0;m--)we(w,w),m!==1&&te(w,w,T);for(m=0;m<16;m++)y[m]=w[m]}function De(y,T,w){var m=new Uint8Array(32),L=new Float64Array(80),J,Q,ge=e(),Se=e(),Je=e(),Le=e(),Dt=e(),Ve=e();for(Q=0;Q<31;Q++)m[Q]=T[Q];for(m[31]=T[31]&127|64,m[0]&=248,Ue(L,w),Q=0;Q<16;Q++)Se[Q]=L[Q],Le[Q]=ge[Q]=Je[Q]=0;for(ge[0]=Le[0]=1,Q=254;Q>=0;--Q)J=m[Q>>>3]>>>(Q&7)&1,ie(ge,Se,J),ie(Je,Le,J),Be(Dt,ge,Je),pt(ge,ge,Je),Be(Je,Se,Le),pt(Se,Se,Le),we(Le,Dt),we(Ve,ge),te(ge,Je,ge),te(Je,Se,Dt),Be(Dt,ge,Je),pt(ge,ge,Je),we(Se,ge),pt(Je,Le,Ve),te(ge,Je,l),Be(ge,ge,Le),te(Je,Je,ge),te(ge,Le,Ve),te(Le,Se,L),we(Se,Dt),ie(ge,Se,J),ie(Je,Le,J);for(Q=0;Q<16;Q++)L[Q+16]=ge[Q],L[Q+32]=Je[Q],L[Q+48]=Se[Q],L[Q+64]=Le[Q];var dt=L.subarray(32),lt=L.subarray(16);return Xe(dt,dt),te(lt,lt,dt),he(y,lt),0}function _t(y,T){return De(y,T,s)}function mn(y,T){return t(T,32),_t(y,T)}function it(y,T,w){var m=new Uint8Array(32);return De(m,w,T),F(y,i,m,E)}var kt=X,nn=K;function Lt(y,T,w,m,L,J){var Q=new Uint8Array(32);return it(Q,L,J),kt(y,T,w,m,Q)}function Rn(y,T,w,m,L,J){var Q=new Uint8Array(32);return it(Q,L,J),nn(y,T,w,m,Q)}var sn=[1116352408,3609767458,1899447441,602891725,3049323471,3964484399,3921009573,2173295548,961987163,4081628472,1508970993,3053834265,2453635748,2937671579,2870763221,3664609560,3624381080,2734883394,310598401,1164996542,607225278,1323610764,1426881987,3590304994,1925078388,4068182383,2162078206,991336113,2614888103,633803317,3248222580,3479774868,3835390401,2666613458,4022224774,944711139,264347078,2341262773,604807628,2007800933,770255983,1495990901,1249150122,1856431235,1555081692,3175218132,1996064986,2198950837,2554220882,3999719339,2821834349,766784016,2952996808,2566594879,3210313671,3203337956,3336571891,1034457026,3584528711,2466948901,113926993,3758326383,338241895,168717936,666307205,1188179964,773529912,1546045734,1294757372,1522805485,1396182291,2643833823,1695183700,2343527390,1986661051,1014477480,2177026350,1206759142,2456956037,344077627,2730485921,1290863460,2820302411,3158454273,3259730800,3505952657,3345764771,106217008,3516065817,3606008344,3600352804,1432725776,4094571909,1467031594,275423344,851169720,430227734,3100823752,506948616,1363258195,659060556,3750685593,883997877,3785050280,958139571,3318307427,1322822218,3812723403,1537002063,2003034995,1747873779,3602036899,1955562222,1575990012,2024104815,1125592928,2227730452,2716904306,2361852424,442776044,2428436474,593698344,2756734187,3733110249,3204031479,2999351573,3329325298,3815920427,3391569614,3928383900,3515267271,566280711,3940187606,3454069534,4118630271,4000239992,116418474,1914138554,174292421,2731055270,289380356,3203993006,460393269,320620315,685471733,587496836,852142971,1086792851,1017036298,365543100,1126000580,2618297676,1288033470,3409855158,1501505948,4234509866,1607167915,987167468,1816402316,1246189591];function Qn(y,T,w,m){for(var L=new Int32Array(16),J=new Int32Array(16),Q,ge,Se,Je,Le,Dt,Ve,dt,lt,St,Mt,at,yt,gt,He,Qe,ze,je,Ze,A,P,U,k,O,q,ee,ae=y[0],pe=y[1],Me=y[2],Ae=y[3],z=y[4],ye=y[5],ke=y[6],tt=y[7],We=T[0],$e=T[1],ct=T[2],Re=T[3],At=T[4],st=T[5],Xt=T[6],It=T[7],un=0;m>=128;){for(Ze=0;Ze<16;Ze++)A=8*Ze+un,L[Ze]=w[A+0]<<24|w[A+1]<<16|w[A+2]<<8|w[A+3],J[Ze]=w[A+4]<<24|w[A+5]<<16|w[A+6]<<8|w[A+7];for(Ze=0;Ze<80;Ze++)if(Q=ae,ge=pe,Se=Me,Je=Ae,Le=z,Dt=ye,Ve=ke,dt=tt,lt=We,St=$e,Mt=ct,at=Re,yt=At,gt=st,He=Xt,Qe=It,P=tt,U=It,k=U&65535,O=U>>>16,q=P&65535,ee=P>>>16,P=(z>>>14|At<<18)^(z>>>18|At<<14)^(At>>>9|z<<23),U=(At>>>14|z<<18)^(At>>>18|z<<14)^(z>>>9|At<<23),k+=U&65535,O+=U>>>16,q+=P&65535,ee+=P>>>16,P=z&ye^~z&ke,U=At&st^~At&Xt,k+=U&65535,O+=U>>>16,q+=P&65535,ee+=P>>>16,P=sn[Ze*2],U=sn[Ze*2+1],k+=U&65535,O+=U>>>16,q+=P&65535,ee+=P>>>16,P=L[Ze%16],U=J[Ze%16],k+=U&65535,O+=U>>>16,q+=P&65535,ee+=P>>>16,O+=k>>>16,q+=O>>>16,ee+=q>>>16,ze=q&65535|ee<<16,je=k&65535|O<<16,P=ze,U=je,k=U&65535,O=U>>>16,q=P&65535,ee=P>>>16,P=(ae>>>28|We<<4)^(We>>>2|ae<<30)^(We>>>7|ae<<25),U=(We>>>28|ae<<4)^(ae>>>2|We<<30)^(ae>>>7|We<<25),k+=U&65535,O+=U>>>16,q+=P&65535,ee+=P>>>16,P=ae&pe^ae&Me^pe&Me,U=We&$e^We&ct^$e&ct,k+=U&65535,O+=U>>>16,q+=P&65535,ee+=P>>>16,O+=k>>>16,q+=O>>>16,ee+=q>>>16,dt=q&65535|ee<<16,Qe=k&65535|O<<16,P=Je,U=at,k=U&65535,O=U>>>16,q=P&65535,ee=P>>>16,P=ze,U=je,k+=U&65535,O+=U>>>16,q+=P&65535,ee+=P>>>16,O+=k>>>16,q+=O>>>16,ee+=q>>>16,Je=q&65535|ee<<16,at=k&65535|O<<16,pe=Q,Me=ge,Ae=Se,z=Je,ye=Le,ke=Dt,tt=Ve,ae=dt,$e=lt,ct=St,Re=Mt,At=at,st=yt,Xt=gt,It=He,We=Qe,Ze%16===15)for(A=0;A<16;A++)P=L[A],U=J[A],k=U&65535,O=U>>>16,q=P&65535,ee=P>>>16,P=L[(A+9)%16],U=J[(A+9)%16],k+=U&65535,O+=U>>>16,q+=P&65535,ee+=P>>>16,ze=L[(A+1)%16],je=J[(A+1)%16],P=(ze>>>1|je<<31)^(ze>>>8|je<<24)^ze>>>7,U=(je>>>1|ze<<31)^(je>>>8|ze<<24)^(je>>>7|ze<<25),k+=U&65535,O+=U>>>16,q+=P&65535,ee+=P>>>16,ze=L[(A+14)%16],je=J[(A+14)%16],P=(ze>>>19|je<<13)^(je>>>29|ze<<3)^ze>>>6,U=(je>>>19|ze<<13)^(ze>>>29|je<<3)^(je>>>6|ze<<26),k+=U&65535,O+=U>>>16,q+=P&65535,ee+=P>>>16,O+=k>>>16,q+=O>>>16,ee+=q>>>16,L[A]=q&65535|ee<<16,J[A]=k&65535|O<<16;P=ae,U=We,k=U&65535,O=U>>>16,q=P&65535,ee=P>>>16,P=y[0],U=T[0],k+=U&65535,O+=U>>>16,q+=P&65535,ee+=P>>>16,O+=k>>>16,q+=O>>>16,ee+=q>>>16,y[0]=ae=q&65535|ee<<16,T[0]=We=k&65535|O<<16,P=pe,U=$e,k=U&65535,O=U>>>16,q=P&65535,ee=P>>>16,P=y[1],U=T[1],k+=U&65535,O+=U>>>16,q+=P&65535,ee+=P>>>16,O+=k>>>16,q+=O>>>16,ee+=q>>>16,y[1]=pe=q&65535|ee<<16,T[1]=$e=k&65535|O<<16,P=Me,U=ct,k=U&65535,O=U>>>16,q=P&65535,ee=P>>>16,P=y[2],U=T[2],k+=U&65535,O+=U>>>16,q+=P&65535,ee+=P>>>16,O+=k>>>16,q+=O>>>16,ee+=q>>>16,y[2]=Me=q&65535|ee<<16,T[2]=ct=k&65535|O<<16,P=Ae,U=Re,k=U&65535,O=U>>>16,q=P&65535,ee=P>>>16,P=y[3],U=T[3],k+=U&65535,O+=U>>>16,q+=P&65535,ee+=P>>>16,O+=k>>>16,q+=O>>>16,ee+=q>>>16,y[3]=Ae=q&65535|ee<<16,T[3]=Re=k&65535|O<<16,P=z,U=At,k=U&65535,O=U>>>16,q=P&65535,ee=P>>>16,P=y[4],U=T[4],k+=U&65535,O+=U>>>16,q+=P&65535,ee+=P>>>16,O+=k>>>16,q+=O>>>16,ee+=q>>>16,y[4]=z=q&65535|ee<<16,T[4]=At=k&65535|O<<16,P=ye,U=st,k=U&65535,O=U>>>16,q=P&65535,ee=P>>>16,P=y[5],U=T[5],k+=U&65535,O+=U>>>16,q+=P&65535,ee+=P>>>16,O+=k>>>16,q+=O>>>16,ee+=q>>>16,y[5]=ye=q&65535|ee<<16,T[5]=st=k&65535|O<<16,P=ke,U=Xt,k=U&65535,O=U>>>16,q=P&65535,ee=P>>>16,P=y[6],U=T[6],k+=U&65535,O+=U>>>16,q+=P&65535,ee+=P>>>16,O+=k>>>16,q+=O>>>16,ee+=q>>>16,y[6]=ke=q&65535|ee<<16,T[6]=Xt=k&65535|O<<16,P=tt,U=It,k=U&65535,O=U>>>16,q=P&65535,ee=P>>>16,P=y[7],U=T[7],k+=U&65535,O+=U>>>16,q+=P&65535,ee+=P>>>16,O+=k>>>16,q+=O>>>16,ee+=q>>>16,y[7]=tt=q&65535|ee<<16,T[7]=It=k&65535|O<<16,un+=128,m-=128}return m}function Gt(y,T,w){var m=new Int32Array(8),L=new Int32Array(8),J=new Uint8Array(256),Q,ge=w;for(m[0]=1779033703,m[1]=3144134277,m[2]=1013904242,m[3]=2773480762,m[4]=1359893119,m[5]=2600822924,m[6]=528734635,m[7]=1541459225,L[0]=4089235720,L[1]=2227873595,L[2]=4271175723,L[3]=1595750129,L[4]=2917565137,L[5]=725511199,L[6]=4215389547,L[7]=327033209,Qn(m,L,T,w),w%=128,Q=0;Q<w;Q++)J[Q]=T[ge-w+Q];for(J[w]=128,w=256-128*(w<112?1:0),J[w-9]=0,g(J,w-8,ge/536870912|0,ge<<3),Qn(m,L,J,w),Q=0;Q<8;Q++)g(y,8*Q,m[Q],L[Q]);return 0}function Yn(y,T){var w=e(),m=e(),L=e(),J=e(),Q=e(),ge=e(),Se=e(),Je=e(),Le=e();pt(w,y[1],y[0]),pt(Le,T[1],T[0]),te(w,w,Le),Be(m,y[0],y[1]),Be(Le,T[0],T[1]),te(m,m,Le),te(L,y[3],T[3]),te(L,L,c),te(J,y[2],T[2]),Be(J,J,J),pt(Q,m,w),pt(ge,J,L),Be(Se,J,L),Be(Je,m,w),te(y[0],Q,ge),te(y[1],Je,Se),te(y[2],Se,ge),te(y[3],Q,Je)}function Cn(y,T,w){var m;for(m=0;m<4;m++)ie(y[m],T[m],w)}function Hn(y,T){var w=e(),m=e(),L=e();Xe(L,T[2]),te(w,T[0],L),te(m,T[1],L),he(y,m),y[31]^=me(w)<<7}function jn(y,T,w){var m,L;for(ne(y[0],r),ne(y[1],a),ne(y[2],a),ne(y[3],r),L=255;L>=0;--L)m=w[L/8|0]>>(L&7)&1,Cn(y,T,m),Yn(T,y),Yn(y,y),Cn(y,T,m)}function Wn(y,T){var w=[e(),e(),e(),e()];ne(w[0],u),ne(w[1],h),ne(w[2],a),te(w[3],u,h),jn(y,w,T)}function j(y,T,w){var m=new Uint8Array(64),L=[e(),e(),e(),e()],J;for(w||t(T,32),Gt(m,T,32),m[0]&=248,m[31]&=127,m[31]|=64,Wn(L,m),Hn(y,L),J=0;J<32;J++)T[J+32]=y[J];return 0}var Xn=new Float64Array([237,211,245,92,26,99,18,88,214,156,247,162,222,249,222,20,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,16]);function qt(y,T){var w,m,L,J;for(m=63;m>=32;--m){for(w=0,L=m-32,J=m-12;L<J;++L)T[L]+=w-16*T[m]*Xn[L-(m-32)],w=Math.floor((T[L]+128)/256),T[L]-=w*256;T[L]+=w,T[m]=0}for(w=0,L=0;L<32;L++)T[L]+=w-(T[31]>>4)*Xn[L],w=T[L]>>8,T[L]&=255;for(L=0;L<32;L++)T[L]-=w*Xn[L];for(m=0;m<32;m++)T[m+1]+=T[m]>>8,y[m]=T[m]&255}function Zt(y){var T=new Float64Array(64),w;for(w=0;w<64;w++)T[w]=y[w];for(w=0;w<64;w++)y[w]=0;qt(y,T)}function Ie(y,T,w,m){var L=new Uint8Array(64),J=new Uint8Array(64),Q=new Uint8Array(64),ge,Se,Je=new Float64Array(64),Le=[e(),e(),e(),e()];Gt(L,m,32),L[0]&=248,L[31]&=127,L[31]|=64;var Dt=w+64;for(ge=0;ge<w;ge++)y[64+ge]=T[ge];for(ge=0;ge<32;ge++)y[32+ge]=L[32+ge];for(Gt(Q,y.subarray(32),w+32),Zt(Q),Wn(Le,Q),Hn(y,Le),ge=32;ge<64;ge++)y[ge]=m[ge];for(Gt(J,y,w+64),Zt(J),ge=0;ge<64;ge++)Je[ge]=0;for(ge=0;ge<32;ge++)Je[ge]=Q[ge];for(ge=0;ge<32;ge++)for(Se=0;Se<32;Se++)Je[ge+Se]+=J[ge]*L[Se];return qt(y.subarray(32),Je),Dt}function Sn(y,T){var w=e(),m=e(),L=e(),J=e(),Q=e(),ge=e(),Se=e();return ne(y[2],a),Ue(y[1],T),we(L,y[1]),te(J,L,o),pt(L,L,y[2]),Be(J,y[2],J),we(Q,J),we(ge,Q),te(Se,ge,Q),te(w,Se,L),te(w,w,J),nt(w,w),te(w,w,L),te(w,w,J),te(w,w,J),te(y[0],w,J),we(m,y[0]),te(m,m,J),re(m,L)&&te(y[0],y[0],d),we(m,y[0]),te(m,m,J),re(m,L)?-1:(me(y[0])===T[31]>>7&&pt(y[0],r,y[0]),te(y[3],y[0],y[1]),0)}function rt(y,T,w,m){var L,J=new Uint8Array(32),Q=new Uint8Array(64),ge=[e(),e(),e(),e()],Se=[e(),e(),e(),e()];if(w<64||Sn(Se,m))return-1;for(L=0;L<w;L++)y[L]=T[L];for(L=0;L<32;L++)y[L+32]=m[L];if(Gt(Q,y,w),Zt(Q),jn(ge,Se,Q),Wn(Se,T.subarray(32)),Yn(ge,Se),Hn(J,ge),w-=64,x(T,0,J,0)){for(L=0;L<w;L++)y[L]=0;return-1}for(L=0;L<w;L++)y[L]=T[L+64];return w}var mt=32,N=24,R=32,$=16,ve=32,ue=32,Te=32,Ce=32,oe=32,ce=N,Fe=R,Ye=$,G=64,se=32,xe=64,be=32,Pe=64;n.lowlevel={crypto_core_hsalsa20:F,crypto_stream_xor:B,crypto_stream:C,crypto_stream_salsa20_xor:S,crypto_stream_salsa20:v,crypto_onetimeauth:W,crypto_onetimeauth_verify:Z,crypto_verify_16:M,crypto_verify_32:x,crypto_secretbox:X,crypto_secretbox_open:K,crypto_scalarmult:De,crypto_scalarmult_base:_t,crypto_box_beforenm:it,crypto_box_afternm:kt,crypto_box:Lt,crypto_box_open:Rn,crypto_box_keypair:mn,crypto_hash:Gt,crypto_sign:Ie,crypto_sign_keypair:j,crypto_sign_open:rt,crypto_secretbox_KEYBYTES:mt,crypto_secretbox_NONCEBYTES:N,crypto_secretbox_ZEROBYTES:R,crypto_secretbox_BOXZEROBYTES:$,crypto_scalarmult_BYTES:ve,crypto_scalarmult_SCALARBYTES:ue,crypto_box_PUBLICKEYBYTES:Te,crypto_box_SECRETKEYBYTES:Ce,crypto_box_BEFORENMBYTES:oe,crypto_box_NONCEBYTES:ce,crypto_box_ZEROBYTES:Fe,crypto_box_BOXZEROBYTES:Ye,crypto_sign_BYTES:G,crypto_sign_PUBLICKEYBYTES:se,crypto_sign_SECRETKEYBYTES:xe,crypto_sign_SEEDBYTES:be,crypto_hash_BYTES:Pe,gf:e,D:o,L:Xn,pack25519:he,unpack25519:Ue,M:te,A:Be,S:we,Z:pt,pow2523:nt,add:Yn,set25519:ne,modL:qt,scalarmult:jn,scalarbase:Wn};function Ne(y,T){if(y.length!==mt)throw new Error("bad key size");if(T.length!==N)throw new Error("bad nonce size")}function ot(y,T){if(y.length!==Te)throw new Error("bad public key size");if(T.length!==Ce)throw new Error("bad secret key size")}function fe(){for(var y=0;y<arguments.length;y++)if(!(arguments[y]instanceof Uint8Array))throw new TypeError("unexpected type, use Uint8Array")}function Tt(y){for(var T=0;T<y.length;T++)y[T]=0}n.randomBytes=function(y){var T=new Uint8Array(y);return t(T,y),T},n.secretbox=function(y,T,w){fe(y,T,w),Ne(w,T);for(var m=new Uint8Array(R+y.length),L=new Uint8Array(m.length),J=0;J<y.length;J++)m[J+R]=y[J];return X(L,m,m.length,T,w),L.subarray($)},n.secretbox.open=function(y,T,w){fe(y,T,w),Ne(w,T);for(var m=new Uint8Array($+y.length),L=new Uint8Array(m.length),J=0;J<y.length;J++)m[J+$]=y[J];return m.length<32||K(L,m,m.length,T,w)!==0?null:L.subarray(R)},n.secretbox.keyLength=mt,n.secretbox.nonceLength=N,n.secretbox.overheadLength=$,n.scalarMult=function(y,T){if(fe(y,T),y.length!==ue)throw new Error("bad n size");if(T.length!==ve)throw new Error("bad p size");var w=new Uint8Array(ve);return De(w,y,T),w},n.scalarMult.base=function(y){if(fe(y),y.length!==ue)throw new Error("bad n size");var T=new Uint8Array(ve);return _t(T,y),T},n.scalarMult.scalarLength=ue,n.scalarMult.groupElementLength=ve,n.box=function(y,T,w,m){var L=n.box.before(w,m);return n.secretbox(y,T,L)},n.box.before=function(y,T){fe(y,T),ot(y,T);var w=new Uint8Array(oe);return it(w,y,T),w},n.box.after=n.secretbox,n.box.open=function(y,T,w,m){var L=n.box.before(w,m);return n.secretbox.open(y,T,L)},n.box.open.after=n.secretbox.open,n.box.keyPair=function(){var y=new Uint8Array(Te),T=new Uint8Array(Ce);return mn(y,T),{publicKey:y,secretKey:T}},n.box.keyPair.fromSecretKey=function(y){if(fe(y),y.length!==Ce)throw new Error("bad secret key size");var T=new Uint8Array(Te);return _t(T,y),{publicKey:T,secretKey:new Uint8Array(y)}},n.box.publicKeyLength=Te,n.box.secretKeyLength=Ce,n.box.sharedKeyLength=oe,n.box.nonceLength=ce,n.box.overheadLength=n.secretbox.overheadLength,n.sign=function(y,T){if(fe(y,T),T.length!==xe)throw new Error("bad secret key size");var w=new Uint8Array(G+y.length);return Ie(w,y,y.length,T),w},n.sign.open=function(y,T){if(fe(y,T),T.length!==se)throw new Error("bad public key size");var w=new Uint8Array(y.length),m=rt(w,y,y.length,T);if(m<0)return null;for(var L=new Uint8Array(m),J=0;J<L.length;J++)L[J]=w[J];return L},n.sign.detached=function(y,T){for(var w=n.sign(y,T),m=new Uint8Array(G),L=0;L<m.length;L++)m[L]=w[L];return m},n.sign.detached.verify=function(y,T,w){if(fe(y,T,w),T.length!==G)throw new Error("bad signature size");if(w.length!==se)throw new Error("bad public key size");var m=new Uint8Array(G+y.length),L=new Uint8Array(G+y.length),J;for(J=0;J<G;J++)m[J]=T[J];for(J=0;J<y.length;J++)m[J+G]=y[J];return rt(L,m,m.length,w)>=0},n.sign.keyPair=function(){var y=new Uint8Array(se),T=new Uint8Array(xe);return j(y,T),{publicKey:y,secretKey:T}},n.sign.keyPair.fromSecretKey=function(y){if(fe(y),y.length!==xe)throw new Error("bad secret key size");for(var T=new Uint8Array(se),w=0;w<T.length;w++)T[w]=y[32+w];return{publicKey:T,secretKey:new Uint8Array(y)}},n.sign.keyPair.fromSeed=function(y){if(fe(y),y.length!==be)throw new Error("bad seed size");for(var T=new Uint8Array(se),w=new Uint8Array(xe),m=0;m<32;m++)w[m]=y[m];return j(T,w,!0),{publicKey:T,secretKey:w}},n.sign.publicKeyLength=se,n.sign.secretKeyLength=xe,n.sign.seedLength=be,n.sign.signatureLength=G,n.hash=function(y){fe(y);var T=new Uint8Array(Pe);return Gt(T,y,y.length),T},n.hash.hashLength=Pe,n.verify=function(y,T){return fe(y,T),y.length===0||T.length===0||y.length!==T.length?!1:p(y,0,T,0,y.length)===0},n.setPRNG=function(y){t=y},(function(){var y=typeof self<"u"?self.crypto||self.msCrypto:null;if(y&&y.getRandomValues){var T=65536;n.setPRNG(function(w,m){var L,J=new Uint8Array(m);for(L=0;L<m;L+=T)y.getRandomValues(J.subarray(L,L+Math.min(m-L,T)));for(L=0;L<m;L++)w[L]=J[L];Tt(J)})}else typeof vp<"u"&&(y=J0(),y&&y.randomBytes&&n.setPRNG(function(w,m){var L,J=y.randomBytes(m);for(L=0;L<m;L++)w[L]=J[L];Tt(J)}))})()})(typeof oh<"u"&&oh.exports?oh.exports:self.nacl=self.nacl||{})});var yp={"Flor solar":"Sunflower","da savia":"gives sap"," de savia por segundo":" sap per second",Nido:"Nest","cría bichos":"breeds critters","un bicho cada ":"a critter every "," s, hasta ":" s, up to ",Espino:"Thornbush",dispara:"shoots","saca ":"takes out "," bichos por segundo al que pasa cerca":" critters per second from anyone nearby","Roble escudo":"Shield Oak",aguanta:"holds the line","da +":"gives +","% de defensa a los claros vecinos":"% defense to neighboring glades","Hongo nodriza":"Nurse Mushroom","cría al lado":"breeds next door","cría acá y en cada claro vecino, hasta ":"breeds here and in each neighboring glade, up to "," bichos":" critters","Helecho escarcha":"Frost Fern",frena:"slows down","los enemigos cercanos van ":"nearby enemies move ","% más lento":"% slower",Lanzasemillas:"Seed Launcher",bombardea:"bombards","cada 6 s saca ":"every 6 s takes out "," bichos de un claro enemigo a distancia":" critters from a distant enemy glade","Liana veloz":"Swift Vine",acelera:"speeds up","la tropa que sale de acá va ":"troops leaving from here move ","% más rápido":"% faster","Flor de magma":"Magma Flower",quema:"burns","quema ":"burns "," por segundo a quien ataque acá o al lado":" per second on anyone attacking here or next door","Loto dorado":"Golden Lotus","mucha savia":"lots of sap"," de savia por segundo, pero se defiende mal":" sap per second, but defends poorly",Carnívora:"Flytrap",devora:"devours","cada 7 s se come ":"every 7 s eats "," enemigos de un bocado":" enemies in one bite","Cactus bomba":"Bomb Cactus",explota:"explodes","si la toman, explota y mata ":"if captured, explodes and kills ","Diente de león":"Dandelion","cada ":"every "," s saca ":" s takes out "," de un claro vecino, y si queda vacío es tuyo":" from a neighboring glade, and if it empties, it is yours",Prisma:"Prism",potencia:"boosts","las plantas vecinas rinden ":"neighboring plants yield ","% más":"% more","Árbol madre":"Mother Tree","savia y bichos":"sap and critters"," de savia y cría, hasta ":" sap and breeds, up to ","Raíces hondas":"Deep roots","Empezás cada batalla con ":"You start every battle with "," de savia extra":" extra sap","Savia espesa":"Thick sap","Entra ":"You get ","% más de savia":"% more sap","Crías sanas":"Healthy broods","Tus bichos nacen ":"Your critters are born ","Corteza dura":"Tough bark","Tus plantas tienen ":"Your plants have ","% más de vida":"% more health",Colmillos:"Fangs","Tus bichos pegan ":"Your critters hit ","% más fuerte":"% harder",Común:"Basic","parejo en todo":"balanced at everything",Blindado:"Armored","aguanta mucho, camina lento":"very tough, walks slowly",Veloz:"Fast","llega antes, aguanta menos":"gets there first, less tough",Escupidor:"Spitter","pega fuerte, es frágil":"hits hard, is fragile",Taladro:"Driller","rompe plantas y muros":"breaks plants and walls",Sanador:"Healer","cura a su grupo en la pelea":"heals its group in a fight",Tierra:"Earth","Sin sorpresas: ideal para aprender.":"No surprises: ideal for learning.",Musgo:"Moss",Pradera:"Meadow",Arcilla:"Clay",Raíz:"Root",Lluvia:"Rain","Cuando llueve, la savia rinde 40% más y todos caminan más lento.":"When it rains, sap yields 40% more and everyone walks slower.",Llovizna:"Drizzle",Charco:"Puddle",Aguacero:"Downpour",Diluvio:"Deluge",Fuego:"Fire","Se prenden claros. Sacá la tropa cuando veas el aviso.":"Glades catch fire. Move your troops out when you see the warning.",Chispa:"Spark",Brasa:"Ember",Hoguera:"Bonfire",Incendio:"Blaze",Hielo:"Ice","Algunos claros se congelan: ni crían ni dejan salir tropa.":"Some glades freeze: they stop breeding and troops can't leave.",Escarcha:"Frost",Nevada:"Snowfall",Glaciar:"Glacier",Ventisca:"Blizzard",Rayo:"Lightning","Caen rayos que matan media tropa. El aviso dura poco.":"Lightning kills half the troops it hits. The warning is short.",Nubarrón:"Storm Cloud",Relámpago:"Flash",Trueno:"Thunder",Tormenta:"Storm",Arena:"Sand","La tormenta de arena frena la tropa y ciega a los espinos.":"Sandstorms slow troops and blind Thornbushes.",Duna:"Dune",Espejismo:"Mirage",Oasis:"Oasis",Simún:"Simoom",Lava:"Lava","La lava brota en los claros y quema a quien esté ahí.":"Lava erupts in glades and burns whoever is there.",Fumarola:"Fumarole",Basalto:"Basalt",Cráter:"Crater",Erupción:"Eruption",Esporas:"Spores","Nubes tóxicas frenan las crías y enferman la tropa.":"Toxic clouds slow breeding and sicken troops.",Ciénaga:"Swamp",Moho:"Mold",Bruma:"Mist",Pantano:"Marsh",Meteoritos:"Meteorites","Un meteorito mata casi toda la tropa y baja un nivel la planta.":"A meteorite kills almost all the troops and lowers the plant one level.",Cometa:"Comet",Impacto:"Impact",Enjambre:"Swarm",Cinturón:"Belt",Viento:"Wind","Con las ráfagas todos corren 70% más: atacá y defendé rápido.":"During gusts everyone runs 70% faster: attack and defend quickly.",Brisa:"Breeze",Ráfaga:"Gust",Vendaval:"Gale",Ciclón:"Cyclone",Cristal:"Crystal","La luz rebota: todo lo que dispara llega 40% más lejos.":"Light bounces: everything that shoots reaches 40% farther.",Cuarzo:"Quartz",Amatista:"Amethyst",Geoda:"Geode",Espectro:"Spectrum",Eclipse:"Eclipse","Durante el eclipse casi no hay savia, pero se cría 70% más.":"During an eclipse there is almost no sap, but breeding is 70% faster.",Penumbra:"Penumbra",Ocaso:"Sunset",Umbra:"Umbra",Medianoche:"Midnight","Origen del Óxido":"Origin of the Rust","Rayos, meteoritos y eclipses, todo junto.":"Lightning, meteorites and eclipses, all at once.",Ceniza:"Ash",Núcleo:"Core","Tomá el Corazón de Óxido":"Capture the Rust Heart","Llegá a tener {v} claros":"Hold {v} glades","Tomá el claro dorado y aguantalo {v} segundos":"Capture the golden glade and hold it for {v} seconds","Aguantá {m} sin perder tu Corazón":"Survive {m} without losing your Heart","Tomá el Corazón de Óxido sin plantar Nidos":"Capture the Rust Heart without planting Nests","Derrotá al jefe: {j}":"Defeat the boss: {j}","Escarabajo Herrumbre":"Rust Beetle","Pisa fuerte: los claros vecinos pierden parte de la tropa.":"It stomps hard: neighboring glades lose part of their troops.","Reina Colmena":"Hive Queen","Pare bichos y los manda a tus claros.":"Spawns critters and sends them to your glades.","Gusano Taladro":"Drill Worm","Se entierra y aparece en tu frontera.":"Burrows and pops up at your border.","Araña de Cristal":"Crystal Spider","Teje telarañas que congelan tus claros.":"Spins webs that freeze your glades.","Coloso del Núcleo":"Core Colossus","Usa los golpes de todos los demás jefes.":"Uses every other boss's attack.","Lluvia de savia":"Sap shower","Entra 80% más de savia para los dos.":"Both sides get 80% more sap.",Sequía:"Drought","Entra 40% menos de savia, pero los dos arrancan con 140.":"Both sides get 40% less sap, but start with 140.","Todos corren":"Everybody runs","La tropa camina 60% más rápido.":"Troops walk 60% faster.","Sin infancia":"No childhood","Los dos arrancan en la etapa 2.":"Both sides start at stage 2.","Plantas de papel":"Paper plants","Todas las plantas tienen la mitad de vida.":"All plants have half their health.","Cielo enojado":"Angry sky","Caen rayos, lava, hielo y meteoritos sin parar.":"Nonstop lightning, lava, ice and meteorites.",Superpoblación:"Overpopulation","Los bichos nacen 60% más rápido.":"Critters are born 60% faster.","Visita del jefe":"The boss drops by","Un jefe camina por el planeta. Derrotalo para ganar.":"A boss walks around the planet. Defeat it to win.",Fácil:"Easy",Normal:"Normal",Difícil:"Hard",Caparazón:"Shell","+30% de vida para tus bichos":"+30% health for your critters",Alas:"Wings","Tus bichos se mueven 50% más rápido":"Your critters move 50% faster",Cosecha:"Harvest","+35% de savia en todo el planeta":"+35% sap across the planet","Espinas vivas":"Living thorns","Tus espinos pegan el doble":"Your Thornbushes hit twice as hard",Marea:"Tide","Tus nidos crían 50% más rápido":"Your Nests breed 50% faster",Titanes:"Titans","+40% de ataque: bichos gigantes":"+40% attack: giant critters",Tutorial:"Tutorial","Versión ":"Version ","Desafío del día":"Daily challenge",Ganar:"Win","Derrotar al jefe":"Defeat the boss","Ganar en menos de ":"Win in under ","Terminar con ":"Finish with "," claros o más":" glades or more","Perder 1 claro como mucho":"Lose 1 glade at most","Perder ":"Lose "," claros como mucho":" glades at most",Corazón:"Heart","Corazón de Óxido":"Rust Heart","Pozo de Óxido":"Rust Well","Criadero de Óxido":"Rust Hatchery","Garfio de Óxido":"Rust Hook","Se prende fuego un claro tuyo":"One of your glades is catching fire","Se te va a congelar un claro":"One of your glades is about to freeze","Va a caer un rayo en un claro tuyo":"Lightning is about to hit your glade","Va a brotar lava en un claro tuyo":"Lava is about to erupt in your glade","Una nube tóxica va a un claro tuyo":"A toxic cloud is heading for your glade","Cae un meteorito en un claro tuyo":"A meteorite is falling on your glade","Llueve: 40% más savia, tropa más lenta":"Rain: 40% more sap, slower troops","Tormenta de arena: tropa lenta, espinos ciegos":"Sandstorm: slow troops, blind Thornbushes","Ráfagas: todos corren 70% más":"Gusts: everyone runs 70% faster","Eclipse: poca savia, 70% más crías":"Eclipse: little sap, 70% more breeding","En llamas":"On fire",Congelado:"Frozen","Nube tóxica":"Toxic cloud",Vida:"Health",Ataque:"Attack",Defensa:"Defense",Curación:"Healing",Claro:"Glade","Cada círculo del planeta es un claro. Los verdes son tuyos, los grises son salvajes y los naranjas son del Óxido.":"Each circle on the planet is a glade. Green ones are yours, gray ones are wild and orange ones belong to the Rust.","Tocá el claro verde vacío que señala la flecha.":"Tap the empty green glade the arrow points to.",Savia:"Sap","La savia es tu moneda: con ella plantás y mejorás. Está arriba a la izquierda. La Flor solar te da más.":"Sap is your currency: you use it to plant and upgrade. It's at the top left. Sunflowers give you more.","Plantá una Flor solar en un claro vacío.":"Plant a Sunflower in an empty glade.",Bichos:"Critters","Los bichos son tu tropa: defienden y atacan. El número de cada claro es cuántos hay. Nacen en los Nidos.":"Critters are your troops: they defend and attack. The number on each glade is how many there are. They are born in Nests.","Plantá un Nido en el otro claro vacío.":"Plant a Nest in the other empty glade.",Clases:"Types","Hay seis clases de bichos: el blindado aguanta, el veloz llega antes, el taladro rompe muros. Cada Nido cría una.":"There are six types of critters: armored ones are tough, fast ones arrive first, drillers break walls. Each Nest breeds one type.",Atacar:"Attack","Para crecer, tomá claros vecinos. El panel te dice antes si ganás, si está parejo o si perdés.":"To grow, capture neighboring glades. The panel tells you beforehand if you win, if it's even or if you lose.","Tocá el claro gris que señala la flecha y atacalo.":"Tap the gray glade the arrow points to and attack it.",Rasgos:"Traits","Cada planta tiene vida, ataque, defensa y curación. Al mejorarla suben. Si no te sirve más, vendela por la mitad.":"Each plant has health, attack, defense and healing. They go up when you upgrade it. If you no longer need it, sell it for half.","Tocá la Flor solar para ver sus rasgos.":"Tap the Sunflower to see its traits.",Etapa:"Stage","Evolucionar te pasa de etapa: tus bichos pegan y aguantan más, y se abren mejoras. Además elegís una mutación.":"Evolving takes you to the next stage: your critters hit harder and last longer, and upgrades unlock. You also pick a mutation.",'Tocá el botón amarillo "Evolucionar" de arriba.':'Tap the yellow "Evolve" button at the top.',"Es tu planta principal: si cae, perdés. Podés rodearlo con un muro y sumarle torres que disparan.":"It's your main plant: if it falls, you lose. You can surround it with a wall and add towers that shoot.","Tocá tu Corazón y hacé un muro.":"Tap your Heart and build a wall.",Reunir:"Gather","Reunir junta en un claro los bichos libres de todos los demás. También podés mandar solo la mitad.":"Gathering brings the free critters from all your other glades into one. You can also send just half.",'Tocá un claro tuyo de la frontera y usá "Reunir".':'Tap one of your border glades and use "Gather".',"Ganás cuando tomás el Corazón de Óxido. Avanzá claro por claro y llegá con mucha tropa.":"You win by capturing the Rust Heart. Advance glade by glade and arrive with plenty of troops.","Tomá el Corazón de Óxido. Ya podés jugar solo.":"Capture the Rust Heart. You're ready to play on your own.",'<p class="nota2">Tutorial, ':'<p class="nota2">Tutorial, '," de ":" of ",Entendido:"Got it","Salir del tutorial":"Leave the tutorial","Cada círculo del planeta. Verde es tuyo, azul de tu aliado, gris salvaje y naranja del Óxido o de tu rival. En cada claro entra una planta.":"Each circle on the planet. Green is yours, blue is your ally's, gray is wild and orange is the Rust's or your rival's. Each glade fits one plant.","La planta principal de cada bando. Quien pierde el suyo pierde la batalla. Siempre guarda una parte de su tropa.":"Each side's main plant. Whoever loses theirs loses the battle. It always keeps some troops back.",Óxido:"Rust","Tu enemigo: oxida el planeta y maneja sus claros con la inteligencia del juego.":"Your enemy: it rusts the planet and runs its glades with the game's AI.","La moneda. Sirve para plantar, mejorar, evolucionar y construir. El número verde es cuánta entra por segundo.":"The currency. Used to plant, upgrade, evolve and build. The green number is how much comes in per second.","La tropa. El número de cada claro dice cuántos hay ahí. Defienden donde están y atacan los claros vecinos.":"Your troops. The number on each glade says how many are there. They defend where they stand and attack neighboring glades.","Clase de bicho":"Critter type"," La elegís en cada Nido, Corazón, Hongo nodriza y Árbol madre.":" You choose it in each Nest, Heart, Nurse Mushroom and Mother Tree.","Lo que resiste una planta cuando se quedó sin bichos que la defiendan.":"How much a plant can take once it has no critters left to defend it.","Cuántos bichos por segundo le saca una planta a quien la sitia.":"How many critters per second a plant takes from whoever besieges it.","Cuánto menos daño recibe la planta y su tropa.":"How much less damage the plant and its troops take.","Cuánta vida recupera por segundo. También ayuda a las plantas vecinas.":"How much health it recovers per second. It also helps neighboring plants.",Nivel:"Level","Lo que mejora una planta: de 1 a 3. Para subirlo hace falta savia y una etapa igual o mayor.":"What a plant upgrades: from 1 to 3. You need sap and a stage equal or higher.","Lo que evoluciona tu bando: de 1 a 4. Mejora a todos tus bichos y abre niveles y clases nuevas.":"What your side evolves: from 1 to 4. It improves all your critters and unlocks new levels and types.",Mutación:"Mutation","La ventaja que elegís al evolucionar. Dura toda la batalla.":"The perk you pick when evolving. It lasts the whole battle.",Muro:"Wall","Protege al Corazón: hay que romperlo antes de tocar a la tropa o a la planta. Se repara solo cuando nadie ataca.":"Protects the Heart: it must be broken before touching the troops or the plant. It repairs itself when nobody attacks.",Torres:"Towers","Le disparan a los enemigos que se acercan al Corazón.":"They shoot enemies that come near the Heart.","Junta en un claro los bichos libres de los demás: todos o la mitad.":"Brings the free critters from your other glades into one: all or half.",Vender:"Sell","Saca una planta y devuelve la mitad de lo que costó, con mejoras incluidas. El claro queda libre.":"Removes a plant and returns half of what it cost, upgrades included. The glade becomes free.","Plantas especiales":"Special plants","Ganás una cada 4 mundos y llevás hasta 3 a cada batalla.":"You win one every 4 worlds and carry up to 3 into each battle.",Objetivo:"Goal","Casi siempre es tomar el Corazón de Óxido. En algunos mundos es otro: tener cierta cantidad de claros, aguantar un tiempo, cuidar el claro dorado o ganar sin Nidos.":"Usually it's capturing the Rust Heart. In some worlds it's different: holding a number of glades, surviving for a while, keeping the golden glade or winning without Nests.",Estrellas:"Stars","Hay tres por mundo: ganar, hacerlo rápido y perder pocos claros. Podés juntarlas en intentos distintos.":"Three per world: win, win fast and lose few glades. You can collect them in separate attempts.",Mejoras:"Upgrades","Lo que comprás con estrellas. Quedan para siempre, menos en las partidas de a dos.":"What you buy with stars. They last forever, except in two-player games.",Jefe:"Boss","Un gigante cada 10 mundos. Camina hacia tus claros y protege el Corazón de Óxido: se gana derrotándolo a él. La vida que pierde no la recupera.":"A giant every 10 worlds. It walks toward your glades and protects the Rust Heart: you win by defeating it. It never recovers lost health.","Orden automática":"Auto order","Un claro manda solo su tropa a otro, o todos los que crían mandan al que elijas. Los puntos claros muestran el camino.":"A glade sends its troops to another by itself, or all breeding glades send to the one you pick. The light dots show the path.","Un mundo nuevo por día con una regla rara y tres plantas prestadas. Si ganás días seguidos, sube tu racha.":"A new world every day with an odd rule and three borrowed plants. Win several days in a row to grow your streak.",Ambiente:"Environment","Cambia cada 4 mundos y trae su peligro: rayos, lava, hielo, eclipses. El círculo rojo avisa dónde va a golpear.":"Changes every 4 worlds and brings its own danger: lightning, lava, ice, eclipses. The red circle warns where it will hit.","Cómo se juega":"How to play","Una batalla corta que explica cada concepto a medida que lo usás. Es opcional y no cambia tu avance.":"A short battle that explains each concept as you use it. It's optional and doesn't change your progress.","Empezar el tutorial":"Start the tutorial",Conceptos:"Concepts","Actualizando Zarvia…":"Updating Zarvia…","Se abre al ganar el mundo ":"Unlocks when you win world ","Volver a jugar":"Play again","A brotar":"Bloom!",Cerrado:"Locked",'<p class="nota2">Podés juntar las estrellas en intentos distintos.</p>':'<p class="nota2">You can collect the stars in separate attempts.</p>',Jugar:"Play",Cerrar:"Close","Gráficos ":"Graphics: ","<h2>Partida de a dos</h2><p>La batalla sigue mientras mirás esto.</p>":"<h2>Two-player game</h2><p>The battle goes on while you read this.</p>",Seguir:"Resume","Abandonar la partida":"Leave the game","<h2>Pausa</h2><p>":"<h2>Paused</h2><p>","Mundo ":"World "," de batalla.</p>":" of battle.</p>","Empezar de nuevo":"Start over","Salir al menú":"Exit to menu",automáticos:"auto",altos:"high",medios:"medium",bajos:"low",'<h2>Ya sabés jugar</h2><p>Terminaste el tutorial. Los conceptos quedan en "Cómo se juega".</p>':'<h2>You know how to play</h2><p>You finished the tutorial. The concepts stay under "How to play".</p>',"<h2>Tu Corazón se oxidó</h2><p>Pasa. Probá de nuevo o andá directo al primer mundo.</p>":"<h2>Your Heart rusted</h2><p>It happens. Try again or go straight to the first world.</p>","Repetir el tutorial":"Repeat the tutorial","Ir a los mundos":"Go to the worlds","Ver el resumen":"See the summary","<h2>Desafío ganado</h2><p>":"<h2>Challenge won</h2><p>"," de batalla.":" of battle."," Sumaste una estrella. Racha: ":" You earned a star. Streak: ","1 día":"1 day"," días":" days"," Mañana hay otro.</p>":" There's another one tomorrow.</p>","<h2>Tu Corazón se oxidó</h2><p>Aguantaste ":"<h2>Your Heart rusted</h2><p>You lasted "," Podés probar de nuevo las veces que quieras.</p>":" You can try again as many times as you like.</p>","Otra vez":"Try again","<h2>Ganaste</h2><p>":"<h2>You won</h2><p>","Cambiar mis plantas":"Change my plants","Volver al menú":"Back to menu","El Óxido se terminó":"The Rust is over"," volvió a brotar":" is blooming again","</div><p>Ganaste en ":"</div><p>You won in "," Una estrella nueva.":" One new star."," estrellas nuevas.":" new stars."," Completaste los 50 mundos.":" You completed all 50 worlds."," Ahora viene ":" Next up, ",'"><div><b>Planta nueva: ':'"><div><b>New plant: ',".</span><span>Plantarla cuesta ":".</span><span>Planting it costs ","Elegir qué plantas llevo":"Choose which plants I carry","Cuando un claro titila en rojo, sacá la tropa: se está por prender.":"When a glade blinks red, move the troops out: it's about to catch fire.","No dejes toda la tropa en un solo claro: si se congela, no sale.":"Don't keep all your troops in one glade: if it freezes, they can't leave.","Repartí la tropa: un rayo mata la mitad de la que encuentre.":"Spread your troops: lightning kills half of what it hits.","Atacá entre una tormenta de arena y la siguiente.":"Attack between one sandstorm and the next.","Corré la tropa apenas veas el aviso de lava.":"Move your troops as soon as you see the lava warning.","Repartí los nidos: la nube tóxica frena las crías.":"Spread your Nests: the toxic cloud slows breeding.","Tenés 5 segundos para vaciar el claro donde va a caer.":"You have 5 seconds to empty the glade where it will land.","Aprovechá la ráfaga para atacar lejos y volver.":"Use the gusts to attack far away and come back.","Los espinos llegan más lejos: poné uno cerca de cada frontera.":"Thornbushes reach farther: put one near each border.","Juntá savia antes del eclipse y criá tropa mientras dura.":"Save sap before the eclipse and breed troops while it lasts.","Repartí la tropa y guardá savia para el eclipse.":"Spread your troops and save sap for the eclipse.","Plantá espinos en la frontera y no dejes claros sin tropa.":"Plant Thornbushes at the border and don't leave glades without troops.","Ya estás en la última etapa.":"You're already at the last stage.","Te faltan ":"You need "," de savia para evolucionar.":" more sap to evolve.","<h2>Etapa ":"<h2>Stage ","</h2><p>Todos tus bichos pegan y aguantan más":"</h2><p>All your critters hit harder and last longer",", y tus plantas pueden subir a nivel ":", and your plants can reach level ",". Cuesta ":". Costs ",'. Elegí una mutación:</p><div class="fila"></div><button class="bot c">Ahora no</button>':'. Pick a mutation:</p><div class="fila"></div><button class="bot c">Not now</button>'," evolucionó a la etapa ":" evolved to stage ","Tu aliado":"Your ally","Tu rival":"Your rival","El Óxido":"The Rust","Los azules son de tu aliado. Si cae cualquiera de los dos Corazones, pierden.":"Blue ones are your ally's. If either Heart falls, you both lose.","Tomá el Corazón de tu rival antes de que tome el tuyo.":"Capture your rival's Heart before they capture yours.","Tocá un claro verde vacío y plantá una Flor solar.":"Tap an empty green glade and plant a Sunflower.","Bien. Ahora un Nido, que cría bichos.":"Good. Now a Nest, which breeds critters.","Tocá un claro vecino y atacalo cuando diga que ganás.":"Tap a neighboring glade and attack when it says you win.","Juntá ":"Gather "," de savia y tocá Evolucionar.":" sap and tap Evolve.","Buscá el Corazón de Óxido y tomalo.":"Find the Rust Heart and capture it.",Evolucionar:"Evolve","Etapa ":"Stage ","Etapa 4":"Stage 4","Se cortó con ":"Lost connection with ","tu aliado":"your ally","tu rival":"your rival",". Esperando ":". Waiting ","¡Tu Corazón va por la mitad de vida!":"Your Heart is down to half its health!","Tus claros: ":"Your glades: ","Aguantá ":"Survive ","Aguantá el claro dorado: ":"Hold the golden glade: ","Tomá el claro dorado":"Capture the golden glade","manda a otro claro":"sends to a glade","<h2>Orden automática</h2><p>La tropa que se junta en un claro sale sola hacia otro, sin que la toques. Dura hasta que la quites o pierdas el destino.":"<h2>Auto order</h2><p>Troops that build up in a glade leave for another one by themselves, without a tap. It lasts until you remove it or lose the destination."," Ahora ":" Right now ","1 claro manda":"1 glade sends"," claros mandan":" glades send"," acá.":" here.","Cambiar adónde manda este claro":"Change where this glade sends","Que este claro mande a otro":"This glade sends to another","Que todos los que crían manden acá":"All breeding glades send here","1 claro va a mandar":"1 glade will send"," claros van a mandar":" glades will send"," su tropa acá.":" its troops here.","Todavía no tenés otros claros que críen.":"You don't have other breeding glades yet.","Quitar la orden de este claro":"Remove this glade's order","Quitar todas las órdenes":"Remove all orders","Aviso: ":"Warning: "," bicho":" critter","¿Seguro? <b>+":"Sure? <b>+","Vender ":"Sell ","Vendida por ":"Sold for "," de savia. El claro quedó libre.":" sap. The glade is free.","Cría bichos<b>":"Breeds<b>","Marchan ":"Marching: "," bichos.":" critters.","No hay bichos libres para mover.":"No free critters to move.","Mandar todos":"Send all","Reunir todos":"Gather all","Mandar la mitad":"Send half","Reunir mitad":"Gather half","Orden automática<b>":"Auto order<b>","¿Adónde manda?":"Where should it send?","Tocá en el planeta uno de tus claros.":"Tap one of your glades on the planet.",Cancelar:"Cancel","Tocá un claro del planeta":"Tap a glade on the planet","Mi Corazón":"My Heart",Aliado:"Ally","Ver al jefe":"See the boss",Enemigo:"Enemy","Corazón enemigo":"Enemy Heart","¡Está el jefe! ":"The boss is here! ","Te falta savia: ":"Not enough sap: "," cuesta ":" costs ","Claro libre":"Free glade","Que vengan solos":"Auto-send here","Corazón, etapa ":"Heart, stage ",", nivel ":", level ","<b>Nivel ":"<b>Level ",". Vida ":". Health ","Falta evolucionar":"Evolve first","Subir ":"Upgrade ","Te falta savia.":"Not enough sap."," de tu aliado":", your ally's","Claro de tu aliado":"Your ally's glade","Podés cruzar por acá y mandarle bichos para defender.":"You can cross here and send critters to defend it."," de vida":" health","Está lejos: acercate tomando claros.":"It's far: get closer by capturing glades.","No tenés bichos libres al lado.":"You have no free critters next to it.","Con ":"With "," bichos no alcanza, pero la vida que le saques no la recupera.":" critters it's not enough, but it never recovers the health you take."," bichos está parejo.":" critters it's even."," bichos lo derrotás.":" critters you defeat it."," rival":" (rival)"," de Óxido":" of Rust","Claro rival":"Rival glade","Claro oxidado":"Rusted glade","Claro salvaje":"Wild glade"," defienden":" defending","El jefe protege este Corazón. Derrotalo a él para ganar.":"The boss protects this Heart. Defeat the boss to win.","Está lejos: primero tomá un claro vecino.":"It's far: capture a neighboring glade first."," bichos perdés.":" critters you lose."," bichos ganás.":" critters you win."," Tiene un muro de ":" It has a wall of ",": los taladros lo rompen el triple de rápido.":": drillers break it three times as fast.","Atacar con ":"Attack with ","¡Al ataque!":"Charge!","Va la mitad":"Sending half","Van todos":"Sending all","Mejorar ":"Upgrade ","Hacer ":"Build ","<span>Al máximo</span>":"<span>Maxed out</span>","Te falta savia: cuesta ":"Not enough sap: it costs ","Protege al Corazón y su tropa":"Protects the Heart and its troops","Resiste ":"Holds ","Disparan al que se acerca":"Shoot whoever comes near","Sacan ":"Take out "," por segundo":" per second","<h2>¿Qué bichos cría?</h2><p>Cambiar cuesta ":"<h2>Which critters?</h2><p>Changing costs ",'. Los que ya nacieron no cambian.</p><div class="clases"></div><button class="bot c">Cerrar</button>':`. The ones already born don't change.</p><div class="clases"></div><button class="bot c">Close</button>`,"Se abre en la etapa ":"Unlocks at stage ","Te falta savia":"Not enough sap","Elegí otro de tus claros.":"Pick another one of your glades.","Listo: ese claro manda solo su tropa.":"Done: that glade sends its troops by itself.","Perdiste un claro. Tocá para verlo.":"You lost a glade. Tap to see it.","¡Atacan tu ":"Under attack: your ","! Tocá para verlo.":"! Tap to see it.","¡Te atacan! Tocá para verlo.":"You're under attack! Tap to see it.","¡Atacan el Corazón de tu aliado!":"Your ally's Heart is under attack!",". Tocá para verlo.":". Tap to see it.","¡Rompieron tu muro!":"They broke your wall!","Se cortó una orden automática: perdiste el destino.":"An auto order stopped: you lost the destination.","¡El jefe pisó fuerte!":"The boss stomped!","¡El jefe mandó bichos nuevos!":"The boss sent new critters!","¡El jefe salió de abajo de la tierra! Tocá para verlo.":"The boss came up from underground! Tap to see it.","¡El jefe congeló claros tuyos! Tocá para verlos.":"The boss froze your glades! Tap to see them.","¡El jefe llegó a un claro tuyo! Tocá para verlo.":"The boss reached one of your glades! Tap to see it.","50 mundos":"50 worlds","Juntaste ":"You have "," de 150 estrellas. En los mundos 10, 20, 30, 40 y 50 hay un jefe.":" of 150 stars. There's a boss in worlds 10, 20, 30, 40 and 50.","<br>Jefe":"<br>Boss","Ganaste: ":"You won: ","Premio: ":"Prize: ","Mis plantas":"My plants","Llevás ":"You carry "," especiales a la batalla, además de las 3 básicas.":" special plants into battle, plus the 3 basic ones.","Ganás una planta nueva cada 4 mundos. Podés llevar hasta 3 a cada batalla.":"You win a new plant every 4 worlds. You can carry up to 3 into each battle.",Plantar:"Plant","Nivel ":"Level ","Se gana en el mundo ":"Won in world ","Ya llevás ":"You already carry ",". Sacá una para sumar ":". Remove one to add ","La llevás. Tocá para sacarla":"Carrying it. Tap to remove","Llevar a la batalla":"Carry into battle","Los demás se abren al avanzar en los mundos.":"The rest unlock as you advance through the worlds.","Plantas especiales que llevás: ":"Special plants you carry: ",ninguna:"none","Contra la IA":"Versus AI","Una batalla suelta, sin internet. No cambia tu avance en los mundos.":"A single battle, no internet needed. It doesn't change your progress in the worlds.",Dificultad:"Difficulty","El Óxido llegó a la etapa ":"The Rust reached stage "," y vos a la ":" and you reached stage ",": evolucioná antes.":": evolve sooner.","Te entró poca savia, ":"You got little sap, "," por segundo: plantá más Flores solares al principio.":" per second: plant more Sunflowers early on.","Criaste pocos bichos, ":"You bred few critters, "," en toda la batalla: sumá Nidos y subilos de nivel.":" in the whole battle: add Nests and level them up.","Perdiste ":"You lost "," claros: poné Espinos o Robles en la frontera.":" glades: put Thornbushes or Oaks at the border.",Resumen:"Summary","duró la batalla":"battle length","bichos criaste":"critters bred","enemigos sacaste":"enemies taken out","claros tomaste":"glades captured","claros perdiste":"glades lost","de savia juntaste":"sap collected","Claros de cada uno":"Glades per side",'" role="img" aria-label="Vos terminaste con ':'" role="img" aria-label="You ended with '," claros y el Óxido con ":" glades and the Rust with ",'" style="fill:#8BF07A">Vos ':'" style="fill:#8BF07A">You ','" style="fill:#FF9A62">Óxido ':'" style="fill:#FF9A62">Rust ',"Lo que más rindió":"What worked best"," de savia":" sap"," bichos criados":" critters bred","sacó ":"took out "," enemigos":" enemies","Para la próxima":"For next time",Volver:"Back","</b><span>para gastar. Se ganan 3 en cada mundo y 1 en cada desafío del día.</span>":"</b><span>to spend. Earn 3 in each world and 1 in each daily challenge.</span>","Quedan para siempre en los mundos, en el desafío y contra la IA. De a dos no se usan, para que sea parejo.":"They last forever in the worlds, the daily challenge and versus AI. Two-player games don't use them, to keep it fair.","<b>Ahora:</b> ":"<b>Now:</b> ","<b>Después:</b> ":"<b>Next:</b> ","Mejorar por ":"Upgrade for ","<b>Al máximo.</b>":"<b>Maxed out.</b>","Recuperar todas las estrellas gastadas":"Get back all spent stars","Hoy te prestan estas plantas":"Today you borrow these plants","Ya lo ganaste. Mañana hay uno nuevo.":"You already won it. There's a new one tomorrow.","Es el mismo mundo para todos y cambia cada día. Ganarlo da una estrella.":"It's the same world for everyone and changes daily. Winning it gives a star.","día seguido":"day in a row","días seguidos":"days in a row","mejor racha":"best streak","desafío ganado":"challenge won","desafíos ganados":"challenges won","Jugarlo otra vez":"Play it again",Ajustes:"Settings",Sonido:"Sound",Alta:"High",Media:"Medium",Baja:"Low",Efectos:"Effects",Música:"Music",Sí:"On",No:"Off",Gráficos:"Graphics",Automáticos:"Auto",Altos:"High",Medios:"Medium",Bajos:"Low","En automático el juego los baja solo si el teléfono no llega.":"On auto, the game lowers them by itself if the phone can't keep up.","Tu avance":"Your progress","Se guarda en este teléfono. Si lo cambiás o borrás la app, lo recuperás con un código.":"It's saved on this phone. If you change phones or delete the app, you can get it back with a code.","Guardar o recuperar mi avance":"Save or restore my progress","Copia del avance":"Progress backup","Mi avance en Zarvia: ":"My Zarvia progress: ",Guardar:"Save","Este código tiene tus mundos, estrellas, mejoras y plantas. Mandátelo por WhatsApp o sacale una foto. Cambia a medida que avanzás.":"This code holds your worlds, stars, upgrades and plants. Send it to yourself or take a photo. It changes as you advance.","Mandarme el código":"Send me the code","Pegá o escribí el código":"Paste or type the code","Código del avance":"Progress code",Recuperar:"Restore","Ese código no es válido. Fijate que esté completo.":"That code isn't valid. Check that it's complete.","<h2>¿Reemplazar tu avance?</h2><p>El código tiene ":"<h2>Replace your progress?</h2><p>The code has "," mundos ganados y ":" worlds won and "," estrellas. En este teléfono hay ":" stars. This phone has "," mundos y ":" worlds and "," estrellas, que se van a perder.</p>":" stars, which will be lost.</p>",Reemplazar:"Replace","Dos jugadores":"Two players","Cada uno en su teléfono, con internet y la misma versión de Zarvia.":"Each on their own phone, with internet and the same version of Zarvia.","Código de tu amigo":"Your friend's code","Ese código no está completo. Son 7 letras y números.":"That code isn't complete. It has 7 letters and numbers.","Tengo un código":"I have a code","Entrar a la partida":"Join the game","Quiero invitar":"I want to invite","Cómo juegan":"How to play","Juntos contra la IA":"Together versus AI","Uno contra uno":"One on one","Cada uno tiene su Corazón y usa sus propias plantas especiales. Si cae uno de los dos, pierden.":"Each has their own Heart and uses their own special plants. If either falls, you both lose.","Para que sea parejo, los dos juegan con tus plantas especiales":"To keep it fair, both play with your special plants",": por ahora ninguna":": none for now","Crear partida":"Create game",'Jugá conmigo a Zarvia. Abrí "Dos jugadores" y poné este código: ':'Play Zarvia with me. Open "Two players" and enter this code: ',"Tu partida":"Your game",Entrando:"Joining","Pasale este código a tu amigo. No cierres Zarvia por mucho rato mientras lo esperás.":"Give this code to your friend. Don't close Zarvia for long while you wait.","Buscando la partida ":"Looking for game ",". Tu amigo tiene que tener Zarvia abierto.":". Your friend needs to have Zarvia open.","Mandar por WhatsApp u otra app":"Send with WhatsApp or another app","Conectando…":"Connecting…","Conectados. Preparando la batalla…":"Connected. Preparing the battle…","Listo. Esperando a tu amigo…":"Ready. Waiting for your friend…","Buscando a tu amigo…":"Looking for your friend…","No se puede conectar. Fijate si tenés internet; sigo intentando.":"Can't connect. Check your internet; I'll keep trying.","<h2>Tu amigo salió</h2><p>La partida de a dos terminó.</p>":"<h2>Your friend left</h2><p>The two-player game is over.</p>","Tienen versiones distintas de Zarvia. Instalen la misma en los dos teléfonos.":"You have different versions of Zarvia. Install the same one on both phones.","Ganaron juntos":"You won together","Le ganaste":"You beat them","Cayó un Corazón":"A Heart fell","Ganó tu rival":"Your rival won"," Mándense bichos cuando ataquen al otro.":" Send each other critters when one is attacked.","Jugar otra":"Play another",' Si tu amigo toca "Jugar otra", arranca sola.':' If your friend taps "Play another", it starts by itself.',"Tu amigo salió de la partida.":"Your friend left the game.","Se perdió la conexión con tu amigo.":"The connection with your friend was lost.","<h2>Quedaste solo</h2><p>":"<h2>You're on your own</h2><p>"," Podés terminarla: la IA maneja ":" You can finish it: the AI plays ","a tu aliado.":"for your ally.","a tu rival.":"for your rival.","Seguir contra la IA":"Continue versus AI",'Este teléfono no puede mostrar gráficos 3D. Probá actualizar "Android System WebView" en Play Store.':`This phone can't show 3D graphics. Try updating "Android System WebView" in the Play Store.`,"Este teléfono no puede mostrar gráficos 3D. Probá actualizar el sistema.":"This phone can't show 3D graphics. Try updating the system.","Actualizado a la ":"Updated to ",'<h2>Bienvenido a Zarvia</h2><p>¿Querés un tutorial corto? Explica cada concepto mientras jugás. Lo podés hacer cuando quieras desde "Cómo se juega".</p>':'<h2>Welcome to Zarvia</h2><p>Want a short tutorial? It explains each concept while you play. You can do it any time from "How to play".</p>',"Hacer el tutorial":"Play the tutorial","Ahora no":"Not now",Meteorito:"Meteorite","Sonido: sí":"Sound: on","Sonido: no":"Sound: off",'Tocá el Nido, después "Cría bichos", y elegí otra clase.':'Tap the Nest, then "Breeds", and pick another type.',"Seguir la batalla guardada":"Resume the saved battle","Instalar la versión nueva":"Install the new version","Planeta anterior":"Previous planet","Planeta siguiente":"Next planet",Velocidad:"Speed",Pausa:"Pause","Brotando…":"Sprouting…","toma claros":"takes glades"};var Mp=n=>{try{let e=globalThis.Telefono;return(e&&e.leer?e.leer(n):null)??localStorage.getItem("brotal."+n)}catch{return null}},ex=()=>{if(typeof document>"u")return"es";let n=(Mp("idioma")||"").replace(/"/g,"");return n==="es"||n==="en"?n:Mp("mundo")!==null||/^es/i.test(navigator.language||"es")?"es":"en"},bp=typeof document>"u"?"":document.body.innerHTML.replace(/<script[^]*?<\/script>/g,""),er=ex()==="en",Rr=er?".":",",f=n=>er?yp[n]??n:n;function Sp(){if(!er)return;document.documentElement.lang="en";let n=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT),e=[];for(;n.nextNode();)e.push(n.currentNode);for(let t of e){let i=t.nodeValue.trim();i&&t.parentNode.nodeName!=="SCRIPT"&&(t.nodeValue=f(i))}for(let t of document.querySelectorAll("[aria-label]"))t.setAttribute("aria-label",f(t.getAttribute("aria-label")))}var im=0,ad=1,sm=2;var kr=1,rm=2,wa=3,fr=0,zn=1,xs=2,Gr=0,Ca=1,Uo=2,od=3,ld=4,am=5;var Vr=100,om=101,lm=102,cm=103,um=104,hm=200,dm=201,fm=202,pm=203,cd=204,ud=205,mm=206,gm=207,xm=208,vm=209,_m=210,ym=211,Mm=212,bm=213,Sm=214,uc=0,hc=1,dc=2,_a=3,fc=4,pc=5,mc=6,gc=7,hd=0,Am=1,Em=2,vs=0,dd=1,fd=2,pd=3,md=4,gd=5,xd=6,Hr=7;var vd=300,Vs=301,pr=302,Bo=303,Oo=304,xc=1e3,us=1001,vc=1002,xn=1003,Zc=1004;var _d=1005;var ei=1006,Tm=1007;var Wr=1008;var ui=1009,yd=1010,Md=1011,Fa=1012,Jc=1013,Ki=1014,ni=1015,Qi=1016,$c=1017,Kc=1018,Xr=1020,bd=35902,Sd=35899,Ad=1021,Ed=1022,es=1023,fs=1026,_s=1027,Qc=1028,eu=1029,mr=1030,tu=1031;var nu=1033,zo=33776,ko=33777,Go=33778,Vo=33779,iu=35840,su=35841,ru=35842,au=35843,ou=36196,lu=37492,cu=37496,uu=37488,hu=37489,Ho=37490,du=37491,fu=37808,pu=37809,mu=37810,gu=37811,xu=37812,vu=37813,_u=37814,yu=37815,Mu=37816,bu=37817,Su=37818,Au=37819,Eu=37820,Tu=37821,wu=36492,Cu=36494,Fu=36495,Ru=36283,Iu=36284,Wo=36285,Pu=36286;var mo=2300,_c=2301,lc=2302,Kh=2303,Qh=2400,ed=2401,td=2402;var wm=3200;var Lu=0,Cm=1,Hs="",vi="srgb",go="srgb-linear",xo="linear",Yt="srgb";var cc=7680;var Fm=519,Rm=512,Im=513,Pm=514,Td=515,Lm=516,Dm=517,wd=518,Cd=519,Nm=35044;var Fd="300 es",Ii=2e3,ya=2001;function tx(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}var nx={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(nx.Float16Array=Float16Array);function ix(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function vo(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Um(){let n=vo("canvas");return n.style.display="block",n}var Ap={},Ma=null;function Rd(...n){let e="THREE."+n.shift();Ma?Ma("log",e,...n):console.log(e,...n)}function Bm(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function vt(...n){n=Bm(n);let e="THREE."+n.shift();if(Ma)Ma("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function xt(...n){n=Bm(n);let e="THREE."+n.shift();if(Ma)Ma("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function hs(...n){let e=n.join(" ");e in Ap||(Ap[e]=!0,vt(...n))}function Om(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var zm={[uc]:uc,[dc]:mc,[fc]:fc,[_a]:pc,[hc]:hc,[mc]:dc,[gc]:gc,[pc]:_a},ps=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},qn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Eh=Math.PI/180,yc=180/Math.PI;function Xo(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(qn[n&255]+qn[n>>8&255]+qn[n>>16&255]+qn[n>>24&255]+"-"+qn[e&255]+qn[e>>8&255]+"-"+qn[e>>16&15|64]+qn[e>>24&255]+"-"+qn[t&63|128]+qn[t>>8&255]+"-"+qn[t>>16&255]+qn[t>>24&255]+qn[i&255]+qn[i>>8&255]+qn[i>>16&255]+qn[i>>24&255]).toLowerCase()}function Pt(n,e,t){return Math.max(e,Math.min(t,n))}function sx(n,e){return(n%e+e)%e}function Th(n,e,t){return(1-t)*n+t*e}function Du(n){return Math.pow(2,Math.floor(Math.log2(n)))}function Id(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function rx(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=Id(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function ax(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=Id(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var Bd=class Bd{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Pt(this.x,e.x,t.x),this.y=Pt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Pt(this.x,e,t),this.y=Pt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Pt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Pt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Bd.prototype.isVector2=!0;var qe=Bd,Pn=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,l){let o=i[s+0],c=i[s+1],u=i[s+2],h=i[s+3],d=r[a+0],g=r[a+1],p=r[a+2],M=r[a+3];if(h!==M||o!==d||c!==g||u!==p){let x=o*d+c*g+u*p+h*M;x<0&&(d=-d,g=-g,p=-p,M=-M,x=-x);let _=1-l;if(x<.9995){let b=Math.acos(x),I=Math.sin(b);_=Math.sin(_*b)/I,l=Math.sin(l*b)/I,o=o*_+d*l,c=c*_+g*l,u=u*_+p*l,h=h*_+M*l}else{o=o*_+d*l,c=c*_+g*l,u=u*_+p*l,h=h*_+M*l;let b=1/Math.sqrt(o*o+c*c+u*u+h*h);o*=b,c*=b,u*=b,h*=b}}e[t]=o,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,s,r,a){let l=i[s],o=i[s+1],c=i[s+2],u=i[s+3],h=r[a],d=r[a+1],g=r[a+2],p=r[a+3];return e[t]=l*p+u*h+o*g-c*d,e[t+1]=o*p+u*d+c*h-l*g,e[t+2]=c*p+u*g+l*d-o*h,e[t+3]=u*p-l*h-o*d-c*g,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,a=e._order,l=Math.cos,o=Math.sin,c=l(i/2),u=l(s/2),h=l(r/2),d=o(i/2),g=o(s/2),p=o(r/2);switch(a){case"XYZ":this._x=d*u*h+c*g*p,this._y=c*g*h-d*u*p,this._z=c*u*p+d*g*h,this._w=c*u*h-d*g*p;break;case"YXZ":this._x=d*u*h+c*g*p,this._y=c*g*h-d*u*p,this._z=c*u*p-d*g*h,this._w=c*u*h+d*g*p;break;case"ZXY":this._x=d*u*h-c*g*p,this._y=c*g*h+d*u*p,this._z=c*u*p+d*g*h,this._w=c*u*h-d*g*p;break;case"ZYX":this._x=d*u*h-c*g*p,this._y=c*g*h+d*u*p,this._z=c*u*p-d*g*h,this._w=c*u*h+d*g*p;break;case"YZX":this._x=d*u*h+c*g*p,this._y=c*g*h+d*u*p,this._z=c*u*p-d*g*h,this._w=c*u*h-d*g*p;break;case"XZY":this._x=d*u*h-c*g*p,this._y=c*g*h-d*u*p,this._z=c*u*p+d*g*h,this._w=c*u*h+d*g*p;break;default:vt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],l=t[5],o=t[9],c=t[2],u=t[6],h=t[10],d=i+l+h;if(d>0){let g=.5/Math.sqrt(d+1);this._w=.25/g,this._x=(u-o)*g,this._y=(r-c)*g,this._z=(a-s)*g}else if(i>l&&i>h){let g=2*Math.sqrt(1+i-l-h);this._w=(u-o)/g,this._x=.25*g,this._y=(s+a)/g,this._z=(r+c)/g}else if(l>h){let g=2*Math.sqrt(1+l-i-h);this._w=(r-c)/g,this._x=(s+a)/g,this._y=.25*g,this._z=(o+u)/g}else{let g=2*Math.sqrt(1+h-i-l);this._w=(a-s)/g,this._x=(r+c)/g,this._y=(o+u)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Pt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,l=t._x,o=t._y,c=t._z,u=t._w;return this._x=i*u+a*l+s*c-r*o,this._y=s*u+a*o+r*l-i*c,this._z=r*u+a*c+i*o-s*l,this._w=a*u-i*l-s*o-r*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,l=this.dot(e);l<0&&(i=-i,s=-s,r=-r,a=-a,l=-l);let o=1-t;if(l<.9995){let c=Math.acos(l),u=Math.sin(c);o=Math.sin(o*c)/u,t=Math.sin(t*c)/u,this._x=this._x*o+i*t,this._y=this._y*o+s*t,this._z=this._z*o+r*t,this._w=this._w*o+a*t,this._onChangeCallback()}else this._x=this._x*o+i*t,this._y=this._y*o+s*t,this._z=this._z*o+r*t,this._w=this._w*o+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Od=class Od{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ep.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ep.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,l=e.z,o=e.w,c=2*(a*s-l*i),u=2*(l*t-r*s),h=2*(r*i-a*t);return this.x=t+o*c+a*h-l*u,this.y=i+o*u+l*c-r*h,this.z=s+o*h+r*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Pt(this.x,e.x,t.x),this.y=Pt(this.y,e.y,t.y),this.z=Pt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Pt(this.x,e,t),this.y=Pt(this.y,e,t),this.z=Pt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Pt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,a=t.x,l=t.y,o=t.z;return this.x=s*o-r*l,this.y=r*a-i*o,this.z=i*l-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return wh.copy(this).projectOnVector(e),this.sub(wh)}reflect(e){return this.sub(wh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Pt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Od.prototype.isVector3=!0;var H=Od,wh=new H,Ep=new Pn,zd=class zd{constructor(e,t,i,s,r,a,l,o,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,l,o,c)}set(e,t,i,s,r,a,l,o,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=l,u[3]=t,u[4]=r,u[5]=o,u[6]=i,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],l=i[3],o=i[6],c=i[1],u=i[4],h=i[7],d=i[2],g=i[5],p=i[8],M=s[0],x=s[3],_=s[6],b=s[1],I=s[4],F=s[7],E=s[2],S=s[5],v=s[8];return r[0]=a*M+l*b+o*E,r[3]=a*x+l*I+o*S,r[6]=a*_+l*F+o*v,r[1]=c*M+u*b+h*E,r[4]=c*x+u*I+h*S,r[7]=c*_+u*F+h*v,r[2]=d*M+g*b+p*E,r[5]=d*x+g*I+p*S,r[8]=d*_+g*F+p*v,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],l=e[5],o=e[6],c=e[7],u=e[8];return t*a*u-t*l*c-i*r*u+i*l*o+s*r*c-s*a*o}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],l=e[5],o=e[6],c=e[7],u=e[8],h=u*a-l*c,d=l*o-u*r,g=c*r-a*o,p=t*h+i*d+s*g;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let M=1/p;return e[0]=h*M,e[1]=(s*c-u*i)*M,e[2]=(l*i-s*a)*M,e[3]=d*M,e[4]=(u*t-s*o)*M,e[5]=(s*r-l*t)*M,e[6]=g*M,e[7]=(i*o-c*t)*M,e[8]=(a*t-i*r)*M,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,l){let o=Math.cos(r),c=Math.sin(r);return this.set(i*o,i*c,-i*(o*a+c*l)+a+e,-s*c,s*o,-s*(-c*a+o*l)+l+t,0,0,1),this}scale(e,t){return hs("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ch.makeScale(e,t)),this}rotate(e){return hs("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ch.makeRotation(-e)),this}translate(e,t){return hs("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ch.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};zd.prototype.isMatrix3=!0;var bt=zd,Ch=new bt,Tp=new bt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),wp=new bt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ox(){let n={enabled:!0,workingColorSpace:go,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Yt&&(s.r=Ds(s.r),s.g=Ds(s.g),s.b=Ds(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Yt&&(s.r=va(s.r),s.g=va(s.g),s.b=va(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Hs?xo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[go]:{primaries:e,whitePoint:i,transfer:xo,toXYZ:Tp,fromXYZ:wp,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:vi},outputColorSpaceConfig:{drawingBufferColorSpace:vi}},[vi]:{primaries:e,whitePoint:i,transfer:Yt,toXYZ:Tp,fromXYZ:wp,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:vi}}}),n}var Nt=ox();function Ds(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function va(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var sa,Mc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{sa===void 0&&(sa=vo("canvas")),sa.width=e.width,sa.height=e.height;let s=sa.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=sa}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=vo("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ds(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Ds(t[i]/255)*255):t[i]=Ds(t[i]);return{data:t,width:e.width,height:e.height}}else return vt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},lx=0,ba=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:lx++}),this.uuid=Xo(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,l=s.length;a<l;a++)s[a].isDataTexture?r.push(Fh(s[a].image)):r.push(Fh(s[a]))}else r=Fh(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function Fh(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Mc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(vt("Texture: Unable to serialize Texture."),{})}var cx=0,Rh=new H,li=class n extends ps{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=us,s=us,r=ei,a=Wr,l=es,o=ui,c=n.DEFAULT_ANISOTROPY,u=Hs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:cx++}),this.uuid=Xo(),this.name="",this.source=new ba(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=l,this.internalFormat=null,this.type=o,this.offset=new qe(0,0),this.repeat=new qe(1,1),this.center=new qe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new bt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Rh).x}get height(){return this.source.getSize(Rh).y}get depth(){return this.source.getSize(Rh).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){vt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){vt(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==vd)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case xc:e.x=e.x-Math.floor(e.x);break;case us:e.x=e.x<0?0:1;break;case vc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case xc:e.y=e.y-Math.floor(e.y);break;case us:e.y=e.y<0?0:1;break;case vc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};li.DEFAULT_IMAGE=null;li.DEFAULT_MAPPING=vd;li.DEFAULT_ANISOTROPY=1;var kd=class kd{constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=Pt(e.w,-1,1);this.w=2*Math.acos(t);let i=Math.sqrt(1-t*t);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,o=e.elements,c=o[0],u=o[4],h=o[8],d=o[1],g=o[5],p=o[9],M=o[2],x=o[6],_=o[10];if(Math.abs(u-d)<.01&&Math.abs(h-M)<.01&&Math.abs(p-x)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+M)<.1&&Math.abs(p+x)<.1&&Math.abs(c+g+_-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let I=(c+1)/2,F=(g+1)/2,E=(_+1)/2,S=(u+d)/4,v=(h+M)/4,C=(p+x)/4;return I>F&&I>E?I<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(I),s=S/i,r=v/i):F>E?F<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(F),i=S/s,r=C/s):E<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),i=v/r,s=C/r),this.set(i,s,r,t),this}let b=Math.sqrt((x-p)*(x-p)+(h-M)*(h-M)+(d-u)*(d-u));return Math.abs(b)<.001&&(b=1),this.x=(x-p)/b,this.y=(h-M)/b,this.z=(d-u)/b,this.w=Math.acos((c+g+_-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Pt(this.x,e.x,t.x),this.y=Pt(this.y,e.y,t.y),this.z=Pt(this.z,e.z,t.z),this.w=Pt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Pt(this.x,e,t),this.y=Pt(this.y,e,t),this.z=Pt(this.z,e,t),this.w=Pt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Pt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};kd.prototype.isVector4=!0;var Kt=kd,bc=class extends ps{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ei,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Kt(0,0,e,t),this.scissorTest=!1,this.viewport=new Kt(0,0,e,t),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new li({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:ei,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){let l=this.textures[r],o=l.images?l.images[0]:l.image;o.width=e,o.height=t,o.depth=i,l.isData3DTexture!==!0&&(l.isArrayTexture=o.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=i),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new ba(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},_i=class extends bc{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},_o=class extends li{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=xn,this.minFilter=xn,this.wrapR=us,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Sc=class extends li{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=xn,this.minFilter=xn,this.wrapR=us,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var qc=class qc{constructor(e,t,i,s,r,a,l,o,c,u,h,d,g,p,M,x){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,l,o,c,u,h,d,g,p,M,x)}set(e,t,i,s,r,a,l,o,c,u,h,d,g,p,M,x){let _=this.elements;return _[0]=e,_[4]=t,_[8]=i,_[12]=s,_[1]=r,_[5]=a,_[9]=l,_[13]=o,_[2]=c,_[6]=u,_[10]=h,_[14]=d,_[3]=g,_[7]=p,_[11]=M,_[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new qc().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/ra.setFromMatrixColumn(e,0).length(),r=1/ra.setFromMatrixColumn(e,1).length(),a=1/ra.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),l=Math.sin(i),o=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let d=a*u,g=a*h,p=l*u,M=l*h;t[0]=o*u,t[4]=-o*h,t[8]=c,t[1]=g+p*c,t[5]=d-M*c,t[9]=-l*o,t[2]=M-d*c,t[6]=p+g*c,t[10]=a*o}else if(e.order==="YXZ"){let d=o*u,g=o*h,p=c*u,M=c*h;t[0]=d+M*l,t[4]=p*l-g,t[8]=a*c,t[1]=a*h,t[5]=a*u,t[9]=-l,t[2]=g*l-p,t[6]=M+d*l,t[10]=a*o}else if(e.order==="ZXY"){let d=o*u,g=o*h,p=c*u,M=c*h;t[0]=d-M*l,t[4]=-a*h,t[8]=p+g*l,t[1]=g+p*l,t[5]=a*u,t[9]=M-d*l,t[2]=-a*c,t[6]=l,t[10]=a*o}else if(e.order==="ZYX"){let d=a*u,g=a*h,p=l*u,M=l*h;t[0]=o*u,t[4]=p*c-g,t[8]=d*c+M,t[1]=o*h,t[5]=M*c+d,t[9]=g*c-p,t[2]=-c,t[6]=l*o,t[10]=a*o}else if(e.order==="YZX"){let d=a*o,g=a*c,p=l*o,M=l*c;t[0]=o*u,t[4]=M-d*h,t[8]=p*h+g,t[1]=h,t[5]=a*u,t[9]=-l*u,t[2]=-c*u,t[6]=g*h+p,t[10]=d-M*h}else if(e.order==="XZY"){let d=a*o,g=a*c,p=l*o,M=l*c;t[0]=o*u,t[4]=-h,t[8]=c*u,t[1]=d*h+M,t[5]=a*u,t[9]=g*h-p,t[2]=p*h-g,t[6]=l*u,t[10]=M*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ux,e,hx)}lookAt(e,t,i){let s=this.elements;return gi.subVectors(e,t),gi.lengthSq()===0&&(gi.z=1),gi.normalize(),tr.crossVectors(i,gi),tr.lengthSq()===0&&(Math.abs(i.z)===1?gi.x+=1e-4:gi.z+=1e-4,gi.normalize(),tr.crossVectors(i,gi)),tr.normalize(),Dl.crossVectors(gi,tr),s[0]=tr.x,s[4]=Dl.x,s[8]=gi.x,s[1]=tr.y,s[5]=Dl.y,s[9]=gi.y,s[2]=tr.z,s[6]=Dl.z,s[10]=gi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],l=i[4],o=i[8],c=i[12],u=i[1],h=i[5],d=i[9],g=i[13],p=i[2],M=i[6],x=i[10],_=i[14],b=i[3],I=i[7],F=i[11],E=i[15],S=s[0],v=s[4],C=s[8],B=s[12],D=s[1],W=s[5],Z=s[9],X=s[13],K=s[2],ne=s[6],le=s[10],ie=s[14],he=s[3],re=s[7],me=s[11],Ue=s[15];return r[0]=a*S+l*D+o*K+c*he,r[4]=a*v+l*W+o*ne+c*re,r[8]=a*C+l*Z+o*le+c*me,r[12]=a*B+l*X+o*ie+c*Ue,r[1]=u*S+h*D+d*K+g*he,r[5]=u*v+h*W+d*ne+g*re,r[9]=u*C+h*Z+d*le+g*me,r[13]=u*B+h*X+d*ie+g*Ue,r[2]=p*S+M*D+x*K+_*he,r[6]=p*v+M*W+x*ne+_*re,r[10]=p*C+M*Z+x*le+_*me,r[14]=p*B+M*X+x*ie+_*Ue,r[3]=b*S+I*D+F*K+E*he,r[7]=b*v+I*W+F*ne+E*re,r[11]=b*C+I*Z+F*le+E*me,r[15]=b*B+I*X+F*ie+E*Ue,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],l=e[5],o=e[9],c=e[13],u=e[2],h=e[6],d=e[10],g=e[14],p=e[3],M=e[7],x=e[11],_=e[15],b=o*g-c*d,I=l*g-c*h,F=l*d-o*h,E=a*g-c*u,S=a*d-o*u,v=a*h-l*u;return t*(M*b-x*I+_*F)-i*(p*b-x*E+_*S)+s*(p*I-M*E+_*v)-r*(p*F-M*S+x*v)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],a=e[5],l=e[9],o=e[2],c=e[6],u=e[10];return t*(a*u-l*c)-i*(r*u-l*o)+s*(r*c-a*o)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],l=e[5],o=e[6],c=e[7],u=e[8],h=e[9],d=e[10],g=e[11],p=e[12],M=e[13],x=e[14],_=e[15],b=t*l-i*a,I=t*o-s*a,F=t*c-r*a,E=i*o-s*l,S=i*c-r*l,v=s*c-r*o,C=u*M-h*p,B=u*x-d*p,D=u*_-g*p,W=h*x-d*M,Z=h*_-g*M,X=d*_-g*x,K=b*X-I*Z+F*W+E*D-S*B+v*C;if(K===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let ne=1/K;return e[0]=(l*X-o*Z+c*W)*ne,e[1]=(s*Z-i*X-r*W)*ne,e[2]=(M*v-x*S+_*E)*ne,e[3]=(d*S-h*v-g*E)*ne,e[4]=(o*D-a*X-c*B)*ne,e[5]=(t*X-s*D+r*B)*ne,e[6]=(x*F-p*v-_*I)*ne,e[7]=(u*v-d*F+g*I)*ne,e[8]=(a*Z-l*D+c*C)*ne,e[9]=(i*D-t*Z-r*C)*ne,e[10]=(p*S-M*F+_*b)*ne,e[11]=(h*F-u*S-g*b)*ne,e[12]=(l*B-a*W-o*C)*ne,e[13]=(t*W-i*B+s*C)*ne,e[14]=(M*I-p*E-x*b)*ne,e[15]=(u*E-h*I+d*b)*ne,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,l=e.y,o=e.z,c=r*a,u=r*l;return this.set(c*a+i,c*l-s*o,c*o+s*l,0,c*l+s*o,u*l+i,u*o-s*a,0,c*o-s*l,u*o+s*a,r*o*o+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,a=t._y,l=t._z,o=t._w,c=r+r,u=a+a,h=l+l,d=r*c,g=r*u,p=r*h,M=a*u,x=a*h,_=l*h,b=o*c,I=o*u,F=o*h,E=i.x,S=i.y,v=i.z;return s[0]=(1-(M+_))*E,s[1]=(g+F)*E,s[2]=(p-I)*E,s[3]=0,s[4]=(g-F)*S,s[5]=(1-(d+_))*S,s[6]=(x+b)*S,s[7]=0,s[8]=(p+I)*v,s[9]=(x-b)*v,s[10]=(1-(d+M))*v,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let a=ra.set(s[0],s[1],s[2]).length(),l=ra.set(s[4],s[5],s[6]).length(),o=ra.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Xi.copy(this);let c=1/a,u=1/l,h=1/o;return Xi.elements[0]*=c,Xi.elements[1]*=c,Xi.elements[2]*=c,Xi.elements[4]*=u,Xi.elements[5]*=u,Xi.elements[6]*=u,Xi.elements[8]*=h,Xi.elements[9]*=h,Xi.elements[10]*=h,t.setFromRotationMatrix(Xi),i.x=a,i.y=l,i.z=o,this}makePerspective(e,t,i,s,r,a,l=Ii,o=!1){let c=this.elements,u=2*r/(t-e),h=2*r/(i-s),d=(t+e)/(t-e),g=(i+s)/(i-s),p,M;if(o)p=r/(a-r),M=a*r/(a-r);else if(l===Ii)p=-(a+r)/(a-r),M=-2*a*r/(a-r);else if(l===ya)p=-a/(a-r),M=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return c[0]=u,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=g,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=M,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,a,l=Ii,o=!1){let c=this.elements,u=2/(t-e),h=2/(i-s),d=-(t+e)/(t-e),g=-(i+s)/(i-s),p,M;if(o)p=1/(a-r),M=a/(a-r);else if(l===Ii)p=-2/(a-r),M=-(a+r)/(a-r);else if(l===ya)p=-1/(a-r),M=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return c[0]=u,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=h,c[9]=0,c[13]=g,c[2]=0,c[6]=0,c[10]=p,c[14]=M,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};qc.prototype.isMatrix4=!0;var zt=qc,ra=new H,Xi=new zt,ux=new H(0,0,0),hx=new H(1,1,1),tr=new H,Dl=new H,gi=new H,Cp=new zt,Fp=new Pn,yi=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],l=s[8],o=s[1],c=s[5],u=s[9],h=s[2],d=s[6],g=s[10];switch(t){case"XYZ":this._y=Math.asin(Pt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,g),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Pt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(l,g),this._z=Math.atan2(o,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(Pt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,g),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(o,r));break;case"ZYX":this._y=Math.asin(-Pt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,g),this._z=Math.atan2(o,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Pt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(l,g));break;case"XZY":this._z=Math.asin(-Pt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(l,r)):(this._x=Math.atan2(-u,g),this._y=0);break;default:vt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Cp.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Cp,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Fp.setFromEuler(this),this.setFromQuaternion(Fp,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};yi.DEFAULT_ORDER="XYZ";var yo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},dx=0,Rp=new H,aa=new Pn,Fs=new zt,Nl=new H,ao=new H,fx=new H,px=new Pn,Ip=new H(1,0,0),Pp=new H(0,1,0),Lp=new H(0,0,1),Dp={type:"added"},mx={type:"removed"},oa={type:"childadded",child:null},Ih={type:"childremoved",child:null},Ph=!0,Lh=!0,ti=class n extends ps{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:dx++}),this.uuid=Xo(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new H,t=new yi,i=new Pn,s=new H(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new zt},normalMatrix:{value:new bt}}),this.matrix=new zt,this.matrixWorld=new zt,this.matrixAutoUpdate=Ph,this.matrixWorldAutoUpdate=Lh,this.matrixWorldNeedsUpdate=!1,this.layers=new yo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return aa.setFromAxisAngle(e,t),this.quaternion.multiply(aa),this}rotateOnWorldAxis(e,t){return aa.setFromAxisAngle(e,t),this.quaternion.premultiply(aa),this}rotateX(e){return this.rotateOnAxis(Ip,e)}rotateY(e){return this.rotateOnAxis(Pp,e)}rotateZ(e){return this.rotateOnAxis(Lp,e)}translateOnAxis(e,t){return Rp.copy(e).applyQuaternion(this.quaternion),this.position.add(Rp.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Ip,e)}translateY(e){return this.translateOnAxis(Pp,e)}translateZ(e){return this.translateOnAxis(Lp,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Fs.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Nl.copy(e):Nl.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),ao.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Fs.lookAt(ao,Nl,this.up):Fs.lookAt(Nl,ao,this.up),this.quaternion.setFromRotationMatrix(Fs),s&&(Fs.extractRotation(s.matrixWorld),aa.setFromRotationMatrix(Fs),this.quaternion.premultiply(aa.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(xt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Dp),oa.child=e,this.dispatchEvent(oa),oa.child=null):xt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(mx),Ih.child=e,this.dispatchEvent(Ih),Ih.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Fs.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Fs.multiply(e.parent.matrixWorld)),e.applyMatrix4(Fs),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Dp),oa.child=e,this.dispatchEvent(oa),oa.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ao,e,fx),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ao,px,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let a=0,l=r.length;a<l;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(l=>({...l})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(l,o){return l[o.uuid]===void 0&&(l[o.uuid]=o.toJSON(e)),o.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let o=l.shapes;if(Array.isArray(o))for(let c=0,u=o.length;c<u;c++){let h=o[c];r(e.shapes,h)}else r(e.shapes,o)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let o=0,c=this.material.length;o<c;o++)l.push(r(e.materials,this.material[o]));s.material=l}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let l=0;l<this.children.length;l++)s.children.push(this.children[l].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let l=0;l<this.animations.length;l++){let o=this.animations[l];s.animations.push(r(e.animations,o))}}if(t){let l=a(e.geometries),o=a(e.materials),c=a(e.textures),u=a(e.images),h=a(e.shapes),d=a(e.skeletons),g=a(e.animations),p=a(e.nodes);l.length>0&&(i.geometries=l),o.length>0&&(i.materials=o),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),d.length>0&&(i.skeletons=d),g.length>0&&(i.animations=g),p.length>0&&(i.nodes=p)}return i.object=s,i;function a(l){let o=[];for(let c in l){let u=l[c];delete u.metadata,o.push(u)}return o}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return hs('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ph}static set DEFAULT_MATRIX_AUTO_UPDATE(e){hs('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ph=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return hs('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Lh}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){hs('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Lh=e}};ti.DEFAULT_UP=new H(0,1,0);var ds=class extends ti{constructor(){super(),this.isGroup=!0,this.type="Group"}},gx={type:"move"},Sa=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ds,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ds,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ds,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null,l=this._targetRay,o=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let M of e.hand.values()){let x=t.getJointPose(M,i),_=this._getHandJoint(c,M);x!==null&&(_.matrix.fromArray(x.transform.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale),_.matrixWorldNeedsUpdate=!0,_.jointRadius=x.radius),_.visible=x!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=u.position.distanceTo(h.position),g=.02,p=.005;c.inputState.pinching&&d>g+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=g-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else o!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,o.eventsEnabled&&o.dispatchEvent({type:"gripUpdated",data:e,target:this})));l!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(gx)))}return l!==null&&(l.visible=s!==null),o!==null&&(o.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new ds;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},km={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Yi={h:0,s:0,l:0},Ir={h:0,s:0,l:0};function Dh(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var et=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=vi){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Nt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=Nt.workingColorSpace){return this.r=e,this.g=t,this.b=i,Nt.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=Nt.workingColorSpace){if(e=sx(e,1),t=Pt(t,0,1),i=Pt(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=Dh(a,r,e+1/3),this.g=Dh(a,r,e),this.b=Dh(a,r,e-1/3)}return Nt.colorSpaceToWorking(this,s),this}setStyle(e,t=vi){function i(r){r!==void 0&&parseFloat(r)<1&&vt("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],l=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:vt("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);vt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=vi){let i=km[e.toLowerCase()];return i!==void 0?this.setHex(i,t):vt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ds(e.r),this.g=Ds(e.g),this.b=Ds(e.b),this}copyLinearToSRGB(e){return this.r=va(e.r),this.g=va(e.g),this.b=va(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=vi){return Nt.workingToColorSpace(Zn.copy(this),e),Math.round(Pt(Zn.r*255,0,255))*65536+Math.round(Pt(Zn.g*255,0,255))*256+Math.round(Pt(Zn.b*255,0,255))}getHexString(e=vi){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Nt.workingColorSpace){Nt.workingToColorSpace(Zn.copy(this),t);let i=Zn.r,s=Zn.g,r=Zn.b,a=Math.max(i,s,r),l=Math.min(i,s,r),o,c,u=(l+a)/2;if(l===a)o=0,c=0;else{let h=a-l;switch(c=u<=.5?h/(a+l):h/(2-a-l),a){case i:o=(s-r)/h+(s<r?6:0);break;case s:o=(r-i)/h+2;break;case r:o=(i-s)/h+4;break}o/=6}return e.h=o,e.s=c,e.l=u,e}getRGB(e,t=Nt.workingColorSpace){return Nt.workingToColorSpace(Zn.copy(this),t),e.r=Zn.r,e.g=Zn.g,e.b=Zn.b,e}getStyle(e=vi){Nt.workingToColorSpace(Zn.copy(this),e);let t=Zn.r,i=Zn.g,s=Zn.b;return e!==vi?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Yi),this.setHSL(Yi.h+e,Yi.s+t,Yi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Yi),e.getHSL(Ir),Yi.s===0&&(Yi.h=Ir.h),Ir.s===0&&(Ir.h=Yi.h);let i=Th(Yi.h,Ir.h,t),s=Th(Yi.s,Ir.s,t),r=Th(Yi.l,Ir.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Zn=new et;et.NAMES=km;var Ns=class extends ti{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new yi,this.environmentIntensity=1,this.environmentRotation=new yi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},ji=new H,Rs=new H,Nh=new H,Is=new H,la=new H,ca=new H,Np=new H,Uh=new H,Bh=new H,Oh=new H,zh=new Kt,kh=new Kt,Gh=new Kt,Mo=class n{constructor(e=new H,t=new H,i=new H){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),ji.subVectors(e,t),s.cross(ji);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){ji.subVectors(s,t),Rs.subVectors(i,t),Nh.subVectors(e,t);let a=ji.dot(ji),l=ji.dot(Rs),o=ji.dot(Nh),c=Rs.dot(Rs),u=Rs.dot(Nh),h=a*c-l*l;if(h===0)return r.set(0,0,0),null;let d=1/h,g=(c*o-l*u)*d,p=(a*u-l*o)*d;return r.set(1-g-p,p,g)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Is)===null?!1:Is.x>=0&&Is.y>=0&&Is.x+Is.y<=1}static getInterpolation(e,t,i,s,r,a,l,o){return this.getBarycoord(e,t,i,s,Is)===null?(o.x=0,o.y=0,"z"in o&&(o.z=0),"w"in o&&(o.w=0),null):(o.setScalar(0),o.addScaledVector(r,Is.x),o.addScaledVector(a,Is.y),o.addScaledVector(l,Is.z),o)}static getInterpolatedAttribute(e,t,i,s,r,a){return zh.setScalar(0),kh.setScalar(0),Gh.setScalar(0),zh.fromBufferAttribute(e,t),kh.fromBufferAttribute(e,i),Gh.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(zh,r.x),a.addScaledVector(kh,r.y),a.addScaledVector(Gh,r.z),a}static isFrontFacing(e,t,i,s){return ji.subVectors(i,t),Rs.subVectors(e,t),ji.cross(Rs).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ji.subVectors(this.c,this.b),Rs.subVectors(this.a,this.b),ji.cross(Rs).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,a,l;la.subVectors(s,i),ca.subVectors(r,i),Uh.subVectors(e,i);let o=la.dot(Uh),c=ca.dot(Uh);if(o<=0&&c<=0)return t.copy(i);Bh.subVectors(e,s);let u=la.dot(Bh),h=ca.dot(Bh);if(u>=0&&h<=u)return t.copy(s);let d=o*h-u*c;if(d<=0&&o>=0&&u<=0&&o-u>0)return a=o/(o-u),t.copy(i).addScaledVector(la,a);Oh.subVectors(e,r);let g=la.dot(Oh),p=ca.dot(Oh);if(p>=0&&g<=p)return t.copy(r);let M=g*c-o*p;if(M<=0&&c>=0&&p<=0)return l=c/(c-p),t.copy(i).addScaledVector(ca,l);let x=u*p-g*h;if(x<=0&&h-u>=0&&g-p>=0)return Np.subVectors(r,s),l=(h-u)/(h-u+(g-p)),t.copy(s).addScaledVector(Np,l);let _=1/(x+M+d);return a=M*_,l=d*_,t.copy(i).addScaledVector(la,a).addScaledVector(ca,l)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ms=class{constructor(e=new H(1/0,1/0,1/0),t=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(qi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(qi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=qi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,l=r.count;a<l;a++)e.isMesh===!0?e.getVertexPosition(a,qi):qi.fromBufferAttribute(r,a),qi.applyMatrix4(e.matrixWorld),this.expandByPoint(qi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ul.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ul.copy(i.boundingBox)),Ul.applyMatrix4(e.matrixWorld),this.union(Ul)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,qi),qi.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(oo),Bl.subVectors(this.max,oo),ua.subVectors(e.a,oo),ha.subVectors(e.b,oo),da.subVectors(e.c,oo),!Vh(xx,ua,ha,da,Bl)))return!1;nr.subVectors(ha,ua),ir.subVectors(da,ha),Pr.subVectors(ua,da);let t=[0,-nr.z,nr.y,0,-ir.z,ir.y,0,-Pr.z,Pr.y,nr.z,0,-nr.x,ir.z,0,-ir.x,Pr.z,0,-Pr.x,-nr.y,nr.x,0,-ir.y,ir.x,0,-Pr.y,Pr.x,0];return Vh(t,ua,ha,da,Bl)?(Ol.crossVectors(nr,ir),t=[Ol.x,Ol.y,Ol.z],Vh(t,ua,ha,da,Bl)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,qi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(qi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ps[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ps[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ps[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ps[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ps[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ps[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ps[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ps[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ps),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ps=[new H,new H,new H,new H,new H,new H,new H,new H],qi=new H,Ul=new ms,ua=new H,ha=new H,da=new H,nr=new H,ir=new H,Pr=new H,oo=new H,Bl=new H,Ol=new H,Lr=new H,xx=[1,0,0,0,1,0,0,0,1];function Vh(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Lr.fromArray(n,r);let l=s.x*Math.abs(Lr.x)+s.y*Math.abs(Lr.y)+s.z*Math.abs(Lr.z),o=e.dot(Lr),c=t.dot(Lr),u=i.dot(Lr);if(Math.max(-Math.max(o,c,u),Math.min(o,c,u))>l)return!1}return!0}var Fn=new H,zl=new qe,vx=0,gn=class extends ps{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:vx++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Nm,this.updateRanges=[],this.gpuType=ni,this.version=0,this._normalizationScale=e!==void 0?Id(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)zl.fromBufferAttribute(this,t),zl.applyMatrix3(e),this.setXY(t,zl.x,zl.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Fn.fromBufferAttribute(this,t),Fn.applyMatrix3(e),this.setXYZ(t,Fn.x,Fn.y,Fn.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Fn.fromBufferAttribute(this,t),Fn.applyMatrix4(e),this.setXYZ(t,Fn.x,Fn.y,Fn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Fn.fromBufferAttribute(this,t),Fn.applyNormalMatrix(e),this.setXYZ(t,Fn.x,Fn.y,Fn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Fn.fromBufferAttribute(this,t),Fn.transformDirection(e),this.setXYZ(t,Fn.x,Fn.y,Fn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):rx(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):ax(e,this.array)}};var Ur=class extends gn{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Br=class extends gn{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Vt=class extends gn{constructor(e,t,i){super(new Float32Array(e),t,i)}},_x=new ms,lo=new H,Hh=new H,Us=class{constructor(e=new H,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):_x.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;lo.subVectors(e,this.center);let t=lo.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(lo,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Hh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(lo.copy(e.center).add(Hh)),this.expandByPoint(lo.copy(e.center).sub(Hh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},yx=0,Ri=new zt,Wh=new ti,fa=new H,xi=new ms,co=new ms,ls=new H,kl=new H,Gl=new H,An=class n extends ps{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:yx++}),this.uuid=Xo(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(tx(e)?Br:Ur)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new bt().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Ri.makeRotationFromQuaternion(e),this.applyMatrix4(Ri),this}rotateX(e){return Ri.makeRotationX(e),this.applyMatrix4(Ri),this}rotateY(e){return Ri.makeRotationY(e),this.applyMatrix4(Ri),this}rotateZ(e){return Ri.makeRotationZ(e),this.applyMatrix4(Ri),this}translate(e,t,i){return Ri.makeTranslation(e,t,i),this.applyMatrix4(Ri),this}scale(e,t,i){return Ri.makeScale(e,t,i),this.applyMatrix4(Ri),this}lookAt(e){return Wh.lookAt(e),Wh.updateMatrix(),this.applyMatrix4(Wh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(fa).negate(),this.translate(fa.x,fa.y,fa.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Vt(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&vt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ms);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){xt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];xi.setFromBufferAttribute(r),this.morphTargetsRelative?(kl.addVectors(this.boundingBox.min,xi.min),Gl.addVectors(this.boundingBox.max,xi.max),this.boundingBox.expandByPoint(kl),this.boundingBox.expandByPoint(Gl)):(this.boundingBox.expandByPoint(xi.min),this.boundingBox.expandByPoint(xi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&xt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Us);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){xt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(e){let i=this.boundingSphere.center;if(xi.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let l=t[r];co.setFromBufferAttribute(l),this.morphTargetsRelative?(kl.addVectors(xi.min,co.min),Gl.addVectors(xi.max,co.max),xi.expandByPoint(kl),xi.expandByPoint(Gl)):(xi.expandByPoint(co.min),xi.expandByPoint(co.max))}xi.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)ls.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(ls));if(t)for(let r=0,a=t.length;r<a;r++){let l=t[r],o=this.morphTargetsRelative;for(let c=0,u=l.count;c<u;c++)ls.fromBufferAttribute(l,c),o&&(fa.fromBufferAttribute(e,c),ls.add(fa)),s=Math.max(s,i.distanceToSquared(ls))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&xt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){xt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new gn(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let l=[],o=[],c=new Uint8Array(i.count);for(let B=0;B<i.count;B++)l[B]=new H,o[B]=new H;let u=new H,h=new H,d=new H,g=new qe,p=new qe,M=new qe,x=new H,_=new H;function b(B,D,W){c[B]=c[D]=c[W]=1,u.fromBufferAttribute(i,B),h.fromBufferAttribute(i,D),d.fromBufferAttribute(i,W),g.fromBufferAttribute(r,B),p.fromBufferAttribute(r,D),M.fromBufferAttribute(r,W),h.sub(u),d.sub(u),p.sub(g),M.sub(g);let Z=1/(p.x*M.y-M.x*p.y);isFinite(Z)&&(x.copy(h).multiplyScalar(M.y).addScaledVector(d,-p.y).multiplyScalar(Z),_.copy(d).multiplyScalar(p.x).addScaledVector(h,-M.x).multiplyScalar(Z),l[B].add(x),l[D].add(x),l[W].add(x),o[B].add(_),o[D].add(_),o[W].add(_))}let I=this.groups;I.length===0&&(I=[{start:0,count:e.count}]);for(let B=0,D=I.length;B<D;++B){let W=I[B],Z=W.start,X=W.count;for(let K=Z,ne=Math.min(e.count,Z+X);K<ne;K+=3)b(e.getX(K+0),e.getX(K+1),e.getX(K+2))}let F=new H,E=new H,S=new H,v=new H;function C(B){S.fromBufferAttribute(s,B),v.copy(S);let D=l[B];F.copy(D),F.sub(S.multiplyScalar(S.dot(D))).normalize(),F.lengthSq()===0&&(Math.abs(v.x)<.9?F.set(1,0,0):F.set(0,1,0),F.crossVectors(v,F).normalize()),E.crossVectors(v,D);let Z=E.dot(o[B])<0?-1:1;a.setXYZW(B,F.x,F.y,F.z,Z)}for(let B=0,D=i.count;B<D;++B)c[B]&&C(B);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new gn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,g=i.count;d<g;d++)i.setXYZ(d,0,0,0);let s=new H,r=new H,a=new H,l=new H,o=new H,c=new H,u=new H,h=new H;if(e)for(let d=0,g=e.count;d<g;d+=3){let p=e.getX(d+0),M=e.getX(d+1),x=e.getX(d+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,M),a.fromBufferAttribute(t,x),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),l.fromBufferAttribute(i,p),o.fromBufferAttribute(i,M),c.fromBufferAttribute(i,x),l.add(u),o.add(u),c.add(u),i.setXYZ(p,l.x,l.y,l.z),i.setXYZ(M,o.x,o.y,o.z),i.setXYZ(x,c.x,c.y,c.z)}else for(let d=0,g=t.count;d<g;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),i.setXYZ(d+0,u.x,u.y,u.z),i.setXYZ(d+1,u.x,u.y,u.z),i.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)ls.fromBufferAttribute(e,t),ls.normalize(),e.setXYZ(t,ls.x,ls.y,ls.z)}toNonIndexed(){function e(l,o){let c=l.array,u=l.itemSize,h=l.normalized,d=new c.constructor(o.length*u),g=0,p=0;for(let M=0,x=o.length;M<x;M++){l.isInterleavedBufferAttribute?g=o[M]*l.data.stride+l.offset:g=o[M]*u;for(let _=0;_<u;_++)d[p++]=c[g++]}return new gn(d,u,h)}if(this.index===null)return vt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let l in s){let o=s[l],c=e(o,i);t.setAttribute(l,c)}let r=this.morphAttributes;for(let l in r){let o=[],c=r[l];for(let u=0,h=c.length;u<h;u++){let d=c[u],g=e(d,i);o.push(g)}t.morphAttributes[l]=o}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let l=0,o=a.length;l<o;l++){let c=a[l];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let o=this.parameters;for(let c in o)o[c]!==void 0&&(e[c]=o[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let o in i){let c=i[o];e.data.attributes[o]=c.toJSON(e.data)}let s={},r=!1;for(let o in this.morphAttributes){let c=this.morphAttributes[o],u=[];for(let h=0,d=c.length;h<d;h++){let g=c[h];u.push(g.toJSON(e.data))}u.length>0&&(s[o]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let l=this.boundingSphere;return l!==null&&(e.data.boundingSphere=l.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],h=r[c];for(let d=0,g=h.length;d<g;d++)u.push(h[d].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,u=a.length;c<u;c++){let h=a[c];this.addGroup(h.start,h.count,h.materialIndex)}let l=e.boundingBox;l!==null&&(this.boundingBox=l.clone());let o=e.boundingSphere;return o!==null&&(this.boundingSphere=o.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Xh=new H,Mx=new H,bx=new bt,Zi=class{constructor(e=new H(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Xh.subVectors(i,t).cross(Mx.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(Xh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||bx.getNormalMatrix(e),s=this.coplanarPoint(Xh).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Sx=0,Bs=class extends ps{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Sx++}),this.uuid=Xo(),this.name="",this.type="Material",this.blending=Ca,this.side=fr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=cd,this.blendDst=ud,this.blendEquation=Vr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new et(0,0,0),this.blendAlpha=0,this.depthFunc=_a,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Fm,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=cc,this.stencilZFail=cc,this.stencilZPass=cc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){vt(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){vt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let l in r){let o=r[l];delete o.metadata,a.push(o)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new et().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Zi().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new qe().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new qe().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Ls=new H,Yh=new H,Vl=new H,Hl=new H,bo=class{constructor(e=new H,t=new H(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ls)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ls.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ls.copy(this.origin).addScaledVector(this.direction,t),Ls.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Yh.copy(e).add(t).multiplyScalar(.5),Vl.copy(t).sub(e).normalize(),Hl.copy(this.origin).sub(Yh);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Vl),l=Hl.dot(this.direction),o=-Hl.dot(Vl),c=Hl.lengthSq(),u=Math.abs(1-a*a),h,d,g,p;if(u>0)if(h=a*o-l,d=a*l-o,p=r*u,h>=0)if(d>=-p)if(d<=p){let M=1/u;h*=M,d*=M,g=h*(h+a*d+2*l)+d*(a*h+d+2*o)+c}else d=r,h=Math.max(0,-(a*d+l)),g=-h*h+d*(d+2*o)+c;else d=-r,h=Math.max(0,-(a*d+l)),g=-h*h+d*(d+2*o)+c;else d<=-p?(h=Math.max(0,-(-a*r+l)),d=h>0?-r:Math.min(Math.max(-r,-o),r),g=-h*h+d*(d+2*o)+c):d<=p?(h=0,d=Math.min(Math.max(-r,-o),r),g=d*(d+2*o)+c):(h=Math.max(0,-(a*r+l)),d=h>0?r:Math.min(Math.max(-r,-o),r),g=-h*h+d*(d+2*o)+c);else d=a>0?-r:r,h=Math.max(0,-(a*d+l)),g=-h*h+d*(d+2*o)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Yh).addScaledVector(Vl,d),g}intersectSphere(e,t){if(e.radius<0)return null;Ls.subVectors(e.center,this.origin);let i=Ls.dot(this.direction),s=Ls.dot(Ls)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),l=i-a,o=i+a;return o<0?null:l<0?this.at(o,t):this.at(l,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,l,o,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),u>=0?(r=(e.min.y-d.y)*u,a=(e.max.y-d.y)*u):(r=(e.max.y-d.y)*u,a=(e.min.y-d.y)*u),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),h>=0?(l=(e.min.z-d.z)*h,o=(e.max.z-d.z)*h):(l=(e.max.z-d.z)*h,o=(e.min.z-d.z)*h),i>o||l>s)||((l>i||i!==i)&&(i=l),(o<s||s!==s)&&(s=o),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Ls)!==null}intersectTriangle(e,t,i,s,r){let a=this.origin,l=this.direction,o=l.x,c=l.y,u=l.z,h=e.x-a.x,d=e.y-a.y,g=e.z-a.z,p=t.x-a.x,M=t.y-a.y,x=t.z-a.z,_=i.x-a.x,b=i.y-a.y,I=i.z-a.z,F=Math.abs(o),E=Math.abs(c),S=Math.abs(u),v,C,B,D,W,Z,X,K,ne,le,ie,he;if(F>=E&&F>=S?(B=o,Z=h,ne=p,he=_,o>=0?(v=c,C=u,D=d,W=g,X=M,K=x,le=b,ie=I):(v=u,C=c,D=g,W=d,X=x,K=M,le=I,ie=b)):E>=S?(B=c,Z=d,ne=M,he=b,c>=0?(v=u,C=o,D=g,W=h,X=x,K=p,le=I,ie=_):(v=o,C=u,D=h,W=g,X=p,K=x,le=_,ie=I)):(B=u,Z=g,ne=x,he=I,u>=0?(v=o,C=c,D=h,W=d,X=p,K=M,le=_,ie=b):(v=c,C=o,D=d,W=h,X=M,K=p,le=b,ie=_)),B===0)return null;let re=v/B,me=C/B,Ue=1/B,Be=D-re*Z,pt=W-me*Z,te=X-re*ne,we=K-me*ne,Xe=le-re*he,nt=ie-me*he,De=Xe*we-nt*te,_t=Be*nt-pt*Xe,mn=te*pt-we*Be;if(s){if(De<0||_t<0||mn<0)return null}else if((De<0||_t<0||mn<0)&&(De>0||_t>0||mn>0))return null;let it=De+_t+mn;if(it===0)return null;let kt=Ue*(De*Z+_t*ne+mn*he);return(it>0?kt<0:kt>0)?null:this.at(kt/it,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Pi=class extends Bs{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new et(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yi,this.combine=hd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Up=new zt,Dr=new bo,Wl=new Us,Bp=new H,Xl=new H,Yl=new H,jl=new H,Op=new H,zp=new H,kp=new H,ql=new qe,Zl=new qe,Jl=new qe,jh=new Kt,$l=new Kt,Gp=new H,Kl=new H,Bt=class extends ti{constructor(e=new An,t=new Pi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,i){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],l=s.morphTargetsRelative;i.fromBufferAttribute(r,t);let o=this.morphTargetInfluences;if(a&&o){$l.setScalar(0);for(let c=0,u=a.length;c<u;c++){let h=o[c];h!==0&&(jh.fromBufferAttribute(a[c],t),l?$l.addScaledVector(jh,h):$l.addScaledVector(jh.sub(i),h))}i.add($l)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Wl.copy(i.boundingSphere),Wl.applyMatrix4(r),Dr.copy(e.ray).recast(e.near),!(Wl.containsPoint(Dr.origin)===!1&&(Dr.intersectSphere(Wl,Bp)===null||Dr.origin.distanceToSquared(Bp)>(e.far-e.near)**2))&&(Up.copy(r).invert(),Dr.copy(e.ray).applyMatrix4(Up),!(i.boundingBox!==null&&Dr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Dr)))}_computeIntersections(e,t,i){let s,r=this.geometry,a=this.material,l=r.index,o=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,d=r.groups,g=r.drawRange;if(l!==null)if(Array.isArray(a))for(let p=0,M=d.length;p<M;p++){let x=d[p],_=a[x.materialIndex],b=Math.max(x.start,g.start),I=Math.min(l.count,Math.min(x.start+x.count,g.start+g.count));for(let F=b,E=I;F<E;F+=3){let S=l.getX(F),v=l.getX(F+1),C=l.getX(F+2);s=Ql(this,_,e,i,c,u,h,S,v,C),s&&(s.faceIndex=Math.floor(F/3),s.face.materialIndex=x.materialIndex,t.push(s))}}else{let p=Math.max(0,g.start),M=Math.min(l.count,g.start+g.count);for(let x=p,_=M;x<_;x+=3){let b=l.getX(x),I=l.getX(x+1),F=l.getX(x+2);s=Ql(this,a,e,i,c,u,h,b,I,F),s&&(s.faceIndex=Math.floor(x/3),t.push(s))}}else if(o!==void 0)if(Array.isArray(a))for(let p=0,M=d.length;p<M;p++){let x=d[p],_=a[x.materialIndex],b=Math.max(x.start,g.start),I=Math.min(o.count,Math.min(x.start+x.count,g.start+g.count));for(let F=b,E=I;F<E;F+=3){let S=F,v=F+1,C=F+2;s=Ql(this,_,e,i,c,u,h,S,v,C),s&&(s.faceIndex=Math.floor(F/3),s.face.materialIndex=x.materialIndex,t.push(s))}}else{let p=Math.max(0,g.start),M=Math.min(o.count,g.start+g.count);for(let x=p,_=M;x<_;x+=3){let b=x,I=x+1,F=x+2;s=Ql(this,a,e,i,c,u,h,b,I,F),s&&(s.faceIndex=Math.floor(x/3),t.push(s))}}}};function Ax(n,e,t,i,s,r,a,l){let o;if(e.side===zn?o=i.intersectTriangle(a,r,s,!0,l):o=i.intersectTriangle(s,r,a,e.side===fr,l),o===null)return null;Kl.copy(l),Kl.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Kl);return c<t.near||c>t.far?null:{distance:c,point:Kl.clone(),object:n}}function Ql(n,e,t,i,s,r,a,l,o,c){n.getVertexAttribute("position",l,Xl),n.getVertexAttribute("position",o,Yl),n.getVertexAttribute("position",c,jl);let u=Ax(n,e,t,i,Xl,Yl,jl,Gp);if(u){let h=new H;Mo.getBarycoord(Gp,Xl,Yl,jl,h),s&&(n.getVertexAttribute("uv",l,ql),n.getVertexAttribute("uv",o,Zl),n.getVertexAttribute("uv",c,Jl),u.uv=new qe().addScaledVector(ql,h.x).addScaledVector(Zl,h.y).addScaledVector(Jl,h.z)),r&&(n.getVertexAttribute("uv1",l,ql),n.getVertexAttribute("uv1",o,Zl),n.getVertexAttribute("uv1",c,Jl),u.uv1=new qe().addScaledVector(ql,h.x).addScaledVector(Zl,h.y).addScaledVector(Jl,h.z)),a&&(n.getVertexAttribute("normal",l,Op),n.getVertexAttribute("normal",o,zp),n.getVertexAttribute("normal",c,kp),u.normal=new H().addScaledVector(Op,h.x).addScaledVector(zp,h.y).addScaledVector(kp,h.z),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let d={a:l,b:o,c,normal:new H,materialIndex:0};Mo.getNormal(Xl,Yl,jl,d.normal),u.face=d,u.barycoord=h}return u}var So=class extends li{constructor(e=null,t=1,i=1,s,r,a,l,o,c=xn,u=xn,h,d){super(null,a,l,o,c,u,s,r,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Aa=class extends gn{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},pa=new zt,Vp=new zt,ec=[],Hp=new ms,Ex=new zt,uo=new Bt,ho=new Us,gs=class extends Bt{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Aa(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Ex)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ms),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,pa),Hp.copy(e.boundingBox).applyMatrix4(pa),this.boundingBox.union(Hp)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Us),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,pa),ho.copy(e.boundingSphere).applyMatrix4(pa),this.boundingSphere.union(ho)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=e*r+1;for(let l=0;l<i.length;l++)i[l]=s[a+l]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(uo.geometry=this.geometry,uo.material=this.material,uo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ho.copy(this.boundingSphere),ho.applyMatrix4(i),e.ray.intersectsSphere(ho)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,pa),Vp.multiplyMatrices(i,pa),uo.matrixWorld=Vp,uo.raycast(e,ec);for(let a=0,l=ec.length;a<l;a++){let o=ec[a];o.instanceId=r,o.object=this,t.push(o)}ec.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Aa(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new So(new Float32Array(s*this.count),s,this.count,Qc,ni));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let l=this.geometry.morphTargetsRelative?1:1-a,o=s*e;return r[o]=l,r.set(i,o+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Nr=new Us,Tx=new qe(.5,.5),tc=new H,rr=class{constructor(e=new Zi,t=new Zi,i=new Zi,s=new Zi,r=new Zi,a=new Zi){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){let l=this.planes;return l[0].copy(e),l[1].copy(t),l[2].copy(i),l[3].copy(s),l[4].copy(r),l[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Ii,i=!1){let s=this.planes,r=e.elements,a=r[0],l=r[1],o=r[2],c=r[3],u=r[4],h=r[5],d=r[6],g=r[7],p=r[8],M=r[9],x=r[10],_=r[11],b=r[12],I=r[13],F=r[14],E=r[15];if(s[0].setComponents(c-a,g-u,_-p,E-b).normalize(),s[1].setComponents(c+a,g+u,_+p,E+b).normalize(),s[2].setComponents(c+l,g+h,_+M,E+I).normalize(),s[3].setComponents(c-l,g-h,_-M,E-I).normalize(),i)s[4].setComponents(o,d,x,F).normalize(),s[5].setComponents(c-o,g-d,_-x,E-F).normalize();else if(s[4].setComponents(c-o,g-d,_-x,E-F).normalize(),t===Ii)s[5].setComponents(c+o,g+d,_+x,E+F).normalize();else if(t===ya)s[5].setComponents(o,d,x,F).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Nr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Nr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Nr)}intersectsSprite(e){Nr.center.set(0,0,0);let t=Tx.distanceTo(e.center);return Nr.radius=.7071067811865476+t,Nr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Nr)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(tc.x=s.normal.x>0?e.max.x:e.min.x,tc.y=s.normal.y>0?e.max.y:e.min.y,tc.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(tc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Wp=new zt,Ac=class n{constructor(){this.coordinateSystem=Ii,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Wp.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new rr),i[s].setFromProjectionMatrix(Wp,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new rr),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new n().copy(this)}};var Ec=class extends Bs{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new et(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Xp=new zt,nd=new bo,nc=new Us,ic=new H,Ao=class extends ti{constructor(e=new An,t=new Ec){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),nc.copy(i.boundingSphere),nc.applyMatrix4(s),nc.radius+=r,e.ray.intersectsSphere(nc)===!1)return;Xp.copy(s).invert(),nd.copy(e.ray).applyMatrix4(Xp);let l=r/s.getMaxScaleOnAxis(),o=l*l,c=i.index,h=i.attributes.position;if(c!==null){let d=Math.max(0,a.start),g=Math.min(c.count,a.start+a.count);for(let p=d,M=g;p<M;p++){let x=c.getX(p);ic.fromBufferAttribute(h,x),Yp(ic,x,o,s,e,t,this)}}else{let d=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let p=d,M=g;p<M;p++)ic.fromBufferAttribute(h,p),Yp(ic,p,o,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}};function Yp(n,e,t,i,s,r,a){let l=nd.distanceSqToPoint(n);if(l<t){let o=new H;nd.closestPointToPoint(n,o),o.applyMatrix4(i);let c=s.ray.origin.distanceTo(o);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(l),point:o,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Eo=class extends li{constructor(e=[],t=Vs,i,s,r,a,l,o,c,u){super(e,t,i,s,r,a,l,o,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};var Os=class extends li{constructor(e,t,i=Ki,s,r,a,l=xn,o=xn,c,u=fs,h=1){if(u!==fs&&u!==_s)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:h};super(d,s,r,a,l,o,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ba(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},To=class extends Os{constructor(e,t=Ki,i=Vs,s,r,a=xn,l=xn,o,c=fs){let u={width:e,height:e,depth:1},h=[u,u,u,u,u,u];super(e,e,t,i,s,r,a,l,o,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},wo=class extends li{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Ji=class n extends An{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let l=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let o=[],c=[],u=[],h=[],d=0,g=0;p("z","y","x",-1,-1,i,t,e,a,r,0),p("z","y","x",1,-1,i,t,-e,a,r,1),p("x","z","y",1,1,e,i,t,s,a,2),p("x","z","y",1,-1,e,i,-t,s,a,3),p("x","y","z",1,-1,e,t,i,s,r,4),p("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(o),this.setAttribute("position",new Vt(c,3)),this.setAttribute("normal",new Vt(u,3)),this.setAttribute("uv",new Vt(h,2));function p(M,x,_,b,I,F,E,S,v,C,B){let D=F/v,W=E/C,Z=F/2,X=E/2,K=S/2,ne=v+1,le=C+1,ie=0,he=0,re=new H;for(let me=0;me<le;me++){let Ue=me*W-X;for(let Be=0;Be<ne;Be++){let pt=Be*D-Z;re[M]=pt*b,re[x]=Ue*I,re[_]=K,c.push(re.x,re.y,re.z),re[M]=0,re[x]=0,re[_]=S>0?1:-1,u.push(re.x,re.y,re.z),h.push(Be/v),h.push(1-me/C),ie+=1}}for(let me=0;me<C;me++)for(let Ue=0;Ue<v;Ue++){let Be=d+Ue+ne*me,pt=d+Ue+ne*(me+1),te=d+(Ue+1)+ne*(me+1),we=d+(Ue+1)+ne*me;o.push(Be,pt,we),o.push(pt,te,we),he+=6}l.addGroup(g,he,B),g+=he,d+=ie}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var ar=class n extends An{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,l=0,o=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:l,thetaLength:o};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],d=[],g=[],p=0,M=[],x=i/2,_=0;b(),a===!1&&(e>0&&I(!0),t>0&&I(!1)),this.setIndex(u),this.setAttribute("position",new Vt(h,3)),this.setAttribute("normal",new Vt(d,3)),this.setAttribute("uv",new Vt(g,2));function b(){let F=new H,E=new H,S=0,v=(t-e)/i;for(let C=0;C<=r;C++){let B=[],D=C/r,W=D*(t-e)+e;for(let Z=0;Z<=s;Z++){let X=Z/s,K=X*o+l,ne=Math.sin(K),le=Math.cos(K);E.x=W*ne,E.y=-D*i+x,E.z=W*le,h.push(E.x,E.y,E.z),F.set(ne,v,le).normalize(),d.push(F.x,F.y,F.z),g.push(X,1-D),B.push(p++)}M.push(B)}for(let C=0;C<s;C++)for(let B=0;B<r;B++){let D=M[B][C],W=M[B+1][C],Z=M[B+1][C+1],X=M[B][C+1];(e>0||B!==0)&&(u.push(D,W,X),S+=3),(t>0||B!==r-1)&&(u.push(W,Z,X),S+=3)}c.addGroup(_,S,0),_+=S}function I(F){let E=p,S=new qe,v=new H,C=0,B=F===!0?e:t,D=F===!0?1:-1;for(let Z=1;Z<=s;Z++)h.push(0,x*D,0),d.push(0,D,0),g.push(.5,.5),p++;let W=p;for(let Z=0;Z<=s;Z++){let K=Z/s*o+l,ne=Math.cos(K),le=Math.sin(K);v.x=B*le,v.y=x*D,v.z=B*ne,h.push(v.x,v.y,v.z),d.push(0,D,0),S.x=ne*.5+.5,S.y=le*.5*D+.5,g.push(S.x,S.y),p++}for(let Z=0;Z<s;Z++){let X=E+Z,K=W+Z;F===!0?u.push(K,K+1,X):u.push(K+1,K,X),C+=3}c.addGroup(_,C,F===!0?1:2),_+=C}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},zs=class n extends ar{constructor(e=1,t=1,i=32,s=1,r=!1,a=0,l=Math.PI*2){super(0,e,t,i,s,r,a,l),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:l}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ea=class n extends An{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],a=[];l(s),c(i),u(),this.setAttribute("position",new Vt(r,3)),this.setAttribute("normal",new Vt(r.slice(),3)),this.setAttribute("uv",new Vt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function l(b){let I=new H,F=new H,E=new H;for(let S=0;S<t.length;S+=3)g(t[S+0],I),g(t[S+1],F),g(t[S+2],E),o(I,F,E,b)}function o(b,I,F,E){let S=E+1,v=[];for(let C=0;C<=S;C++){v[C]=[];let B=b.clone().lerp(F,C/S),D=I.clone().lerp(F,C/S),W=S-C;for(let Z=0;Z<=W;Z++)Z===0&&C===S?v[C][Z]=B:v[C][Z]=B.clone().lerp(D,Z/W)}for(let C=0;C<S;C++)for(let B=0;B<2*(S-C)-1;B++){let D=Math.floor(B/2);B%2===0?(d(v[C][D+1]),d(v[C+1][D]),d(v[C][D])):(d(v[C][D+1]),d(v[C+1][D+1]),d(v[C+1][D]))}}function c(b){let I=new H;for(let F=0;F<r.length;F+=3)I.x=r[F+0],I.y=r[F+1],I.z=r[F+2],I.normalize().multiplyScalar(b),r[F+0]=I.x,r[F+1]=I.y,r[F+2]=I.z}function u(){let b=new H;for(let I=0;I<r.length;I+=3){b.x=r[I+0],b.y=r[I+1],b.z=r[I+2];let F=x(b)/2/Math.PI+.5,E=_(b)/Math.PI+.5;a.push(F,1-E)}p(),h()}function h(){for(let b=0;b<a.length;b+=6){let I=a[b+0],F=a[b+2],E=a[b+4],S=Math.max(I,F,E),v=Math.min(I,F,E);S>.9&&v<.1&&(I<.2&&(a[b+0]+=1),F<.2&&(a[b+2]+=1),E<.2&&(a[b+4]+=1))}}function d(b){r.push(b.x,b.y,b.z)}function g(b,I){let F=b*3;I.x=e[F+0],I.y=e[F+1],I.z=e[F+2]}function p(){let b=new H,I=new H,F=new H,E=new H,S=new qe,v=new qe,C=new qe;for(let B=0,D=0;B<r.length;B+=9,D+=6){b.set(r[B+0],r[B+1],r[B+2]),I.set(r[B+3],r[B+4],r[B+5]),F.set(r[B+6],r[B+7],r[B+8]),S.set(a[D+0],a[D+1]),v.set(a[D+2],a[D+3]),C.set(a[D+4],a[D+5]),E.copy(b).add(I).add(F).divideScalar(3);let W=x(E);M(S,D+0,b,W),M(v,D+2,I,W),M(C,D+4,F,W)}}function M(b,I,F,E){E<0&&b.x===1&&(a[I]=b.x-1),F.x===0&&F.z===0&&(a[I]=E/2/Math.PI+.5)}function x(b){return Math.atan2(b.z,-b.x)}function _(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.detail)}},Co=class n extends Ea{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=1/i,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-i,0,-s,i,0,s,-i,0,s,i,-s,-i,0,-s,i,0,s,-i,0,s,i,0,-i,0,-s,i,0,-s,-i,0,s,i,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}};var Li=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){vt("Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),s=0,r=i.length,a;t?a=t:a=e*i[r-1];let l=0,o=r-1,c;for(;l<=o;)if(s=Math.floor(l+(o-l)/2),c=i[s]-a,c<0)l=s+1;else if(c>0)o=s-1;else{o=s;break}if(s=o,i[s]===a)return s/(r-1);let u=i[s],d=i[s+1]-u,g=(a-u)/d;return(s+g)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),l=this.getPoint(r),o=t||(a.isVector2?new qe:new H);return o.copy(l).sub(a).normalize(),o}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new H,s=[],r=[],a=[],l=new H,o=new zt;for(let g=0;g<=e;g++){let p=g/e;s[g]=this.getTangentAt(p,new H)}r[0]=new H,a[0]=new H;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),h=Math.abs(s[0].y),d=Math.abs(s[0].z);u<=c&&(c=u,i.set(1,0,0)),h<=c&&(c=h,i.set(0,1,0)),d<=c&&i.set(0,0,1),l.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],l),a[0].crossVectors(s[0],r[0]);for(let g=1;g<=e;g++){if(r[g]=r[g-1].clone(),a[g]=a[g-1].clone(),l.crossVectors(s[g-1],s[g]),l.length()>Number.EPSILON){l.normalize();let p=Math.acos(Pt(s[g-1].dot(s[g]),-1,1));r[g].applyMatrix4(o.makeRotationAxis(l,p))}a[g].crossVectors(s[g],r[g])}if(t===!0){let g=Math.acos(Pt(r[0].dot(r[e]),-1,1));g/=e,s[0].dot(l.crossVectors(r[0],r[e]))>0&&(g=-g);for(let p=1;p<=e;p++)r[p].applyMatrix4(o.makeRotationAxis(s[p],g*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Fo=class extends Li{constructor(e=0,t=0,i=1,s=1,r=0,a=Math.PI*2,l=!1,o=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=l,this.aRotation=o}getPoint(e,t=new qe){let i=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let l=this.aStartAngle+e*r,o=this.aX+this.xRadius*Math.cos(l),c=this.aY+this.yRadius*Math.sin(l);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=o-this.aX,g=c-this.aY;o=d*u-g*h+this.aX,c=d*h+g*u+this.aY}return i.set(o,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Tc=class extends Fo{constructor(e,t,i,s,r,a){super(e,t,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Pd(){let n=0,e=0,t=0,i=0;function s(r,a,l,o){n=r,e=l,t=-3*r+3*a-2*l-o,i=2*r-2*a+l+o}return{initCatmullRom:function(r,a,l,o,c){s(a,l,c*(l-r),c*(o-a))},initNonuniformCatmullRom:function(r,a,l,o,c,u,h){let d=(a-r)/c-(l-r)/(c+u)+(l-a)/u,g=(l-a)/u-(o-a)/(u+h)+(o-l)/h;d*=u,g*=u,s(a,l,d,g)},calc:function(r){let a=r*r,l=a*r;return n+e*r+t*a+i*l}}}var jp=new H,qp=new H,qh=new Pd,Zh=new Pd,Jh=new Pd,ks=class extends Li{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new H){let i=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,l=Math.floor(a),o=a-l;this.closed?l+=l>0?0:(Math.floor(Math.abs(l)/r)+1)*r:o===0&&l===r-1&&(l=r-2,o=1);let c,u;this.closed||l>0?c=s[(l-1)%r]:(qp.subVectors(s[0],s[1]).add(s[0]),c=qp);let h=s[l%r],d=s[(l+1)%r];if(this.closed||l+2<r?u=s[(l+2)%r]:(jp.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=jp),this.curveType==="centripetal"||this.curveType==="chordal"){let g=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(h),g),M=Math.pow(h.distanceToSquared(d),g),x=Math.pow(d.distanceToSquared(u),g);M<1e-4&&(M=1),p<1e-4&&(p=M),x<1e-4&&(x=M),qh.initNonuniformCatmullRom(c.x,h.x,d.x,u.x,p,M,x),Zh.initNonuniformCatmullRom(c.y,h.y,d.y,u.y,p,M,x),Jh.initNonuniformCatmullRom(c.z,h.z,d.z,u.z,p,M,x)}else this.curveType==="catmullrom"&&(qh.initCatmullRom(c.x,h.x,d.x,u.x,this.tension),Zh.initCatmullRom(c.y,h.y,d.y,u.y,this.tension),Jh.initCatmullRom(c.z,h.z,d.z,u.z,this.tension));return i.set(qh.calc(o),Zh.calc(o),Jh.calc(o)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new H().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Zp(n,e,t,i,s){let r=(i-e)*.5,a=(s-t)*.5,l=n*n,o=n*l;return(2*t-2*i+r+a)*o+(-3*t+3*i-2*r-a)*l+r*n+t}function wx(n,e){let t=1-n;return t*t*e}function Cx(n,e){return 2*(1-n)*n*e}function Fx(n,e){return n*n*e}function fo(n,e,t,i){return wx(n,e)+Cx(n,t)+Fx(n,i)}function Rx(n,e){let t=1-n;return t*t*t*e}function Ix(n,e){let t=1-n;return 3*t*t*n*e}function Px(n,e){return 3*(1-n)*n*n*e}function Lx(n,e){return n*n*n*e}function po(n,e,t,i,s){return Rx(n,e)+Ix(n,t)+Px(n,i)+Lx(n,s)}var wc=class extends Li{constructor(e=new qe,t=new qe,i=new qe,s=new qe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new qe){let i=t,s=this.v0,r=this.v1,a=this.v2,l=this.v3;return i.set(po(e,s.x,r.x,a.x,l.x),po(e,s.y,r.y,a.y,l.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Cc=class extends Li{constructor(e=new H,t=new H,i=new H,s=new H){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new H){let i=t,s=this.v0,r=this.v1,a=this.v2,l=this.v3;return i.set(po(e,s.x,r.x,a.x,l.x),po(e,s.y,r.y,a.y,l.y),po(e,s.z,r.z,a.z,l.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Fc=class extends Li{constructor(e=new qe,t=new qe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new qe){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new qe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Rc=class extends Li{constructor(e=new H,t=new H){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new H){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new H){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ic=class extends Li{constructor(e=new qe,t=new qe,i=new qe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new qe){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(fo(e,s.x,r.x,a.x),fo(e,s.y,r.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ro=class extends Li{constructor(e=new H,t=new H,i=new H){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new H){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(fo(e,s.x,r.x,a.x),fo(e,s.y,r.y,a.y),fo(e,s.z,r.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Pc=class extends Li{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new qe){let i=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),l=r-a,o=s[a===0?a:a-1],c=s[a],u=s[a>s.length-2?s.length-1:a+1],h=s[a>s.length-3?s.length-1:a+2];return i.set(Zp(l,o.x,c.x,u.x,h.x),Zp(l,o.y,c.y,u.y,h.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new qe().fromArray(s))}return this}},Dx=Object.freeze({__proto__:null,ArcCurve:Tc,CatmullRomCurve3:ks,CubicBezierCurve:wc,CubicBezierCurve3:Cc,EllipseCurve:Fo,LineCurve:Fc,LineCurve3:Rc,QuadraticBezierCurve:Ic,QuadraticBezierCurve3:Ro,SplineCurve:Pc});var Gs=class n extends Ea{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},Io=class n extends An{constructor(e=[new qe(0,-.5),new qe(.5,0),new qe(0,.5)],t=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:s},t=Math.floor(t),s=Pt(s,0,Math.PI*2);let r=[],a=[],l=[],o=[],c=[],u=1/t,h=new H,d=new qe,g=new H,p=new H,M=new H,x=0,_=0;for(let b=0;b<=e.length-1;b++)switch(b){case 0:x=e[b+1].x-e[b].x,_=e[b+1].y-e[b].y,g.x=_*1,g.y=-x,g.z=_*0,M.copy(g),g.normalize(),o.push(g.x,g.y,g.z);break;case e.length-1:M.normalize(),o.push(M.x,M.y,M.z);break;default:x=e[b+1].x-e[b].x,_=e[b+1].y-e[b].y,g.x=_*1,g.y=-x,g.z=_*0,p.copy(g),g.x+=M.x,g.y+=M.y,g.z+=M.z,g.normalize(),o.push(g.x,g.y,g.z),M.copy(p)}for(let b=0;b<=t;b++){let I=i+b*u*s,F=Math.sin(I),E=Math.cos(I);for(let S=0;S<=e.length-1;S++){h.x=e[S].x*F,h.y=e[S].y,h.z=e[S].x*E,a.push(h.x,h.y,h.z),d.x=b/t,d.y=S/(e.length-1),l.push(d.x,d.y);let v=o[3*S+0]*F,C=o[3*S+1],B=o[3*S+0]*E;c.push(v,C,B)}}for(let b=0;b<t;b++)for(let I=0;I<e.length-1;I++){let F=I+b*e.length,E=F,S=F+e.length,v=F+e.length+1,C=F+1;r.push(E,S,C),r.push(v,C,S)}this.setIndex(r),this.setAttribute("position",new Vt(a,3)),this.setAttribute("uv",new Vt(l,2)),this.setAttribute("normal",new Vt(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}},Or=class n extends Ea{constructor(e=1,t=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},zr=class n extends An{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,a=t/2,l=Math.floor(i),o=Math.floor(s),c=l+1,u=o+1,h=e/l,d=t/o,g=[],p=[],M=[],x=[];for(let _=0;_<u;_++){let b=_*d-a;for(let I=0;I<c;I++){let F=I*h-r;p.push(F,-b,0),M.push(0,0,1),x.push(I/l),x.push(1-_/o)}}for(let _=0;_<o;_++)for(let b=0;b<l;b++){let I=b+c*_,F=b+c*(_+1),E=b+1+c*(_+1),S=b+1+c*_;g.push(I,F,S),g.push(F,E,S)}this.setIndex(g),this.setAttribute("position",new Vt(p,3)),this.setAttribute("normal",new Vt(M,3)),this.setAttribute("uv",new Vt(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var Di=class n extends An{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,a=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:l},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let o=Math.min(a+l,Math.PI),c=0,u=[],h=new H,d=new H,g=[],p=[],M=[],x=[];for(let _=0;_<=i;_++){let b=[],I=_/i,F=a+I*l,E=e*Math.cos(F),S=Math.sqrt(e*e-E*E),v=0;_===0&&a===0?v=.5/t:_===i&&o===Math.PI&&(v=-.5/t);for(let C=0;C<=t;C++){let B=C/t,D=s+B*r;h.x=-S*Math.cos(D),h.y=E,h.z=S*Math.sin(D),p.push(h.x,h.y,h.z),d.copy(h).normalize(),M.push(d.x,d.y,d.z),x.push(B+v,1-I),b.push(c++)}u.push(b)}for(let _=0;_<i;_++)for(let b=0;b<t;b++){let I=u[_][b+1],F=u[_][b],E=u[_+1][b],S=u[_+1][b+1];(_!==0||a>0)&&g.push(I,F,S),(_!==i-1||o<Math.PI)&&g.push(F,E,S)}this.setIndex(g),this.setAttribute("position",new Vt(p,3)),this.setAttribute("normal",new Vt(M,3)),this.setAttribute("uv",new Vt(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var $i=class n extends An{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2,a=0,l=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r,thetaStart:a,thetaLength:l},i=Math.floor(i),s=Math.floor(s);let o=[],c=[],u=[],h=[],d=new H,g=new H,p=new H;for(let M=0;M<=i;M++){let x=a+M/i*l;for(let _=0;_<=s;_++){let b=_/s*r;g.x=(e+t*Math.cos(x))*Math.cos(b),g.y=(e+t*Math.cos(x))*Math.sin(b),g.z=t*Math.sin(x),c.push(g.x,g.y,g.z),d.x=e*Math.cos(b),d.y=e*Math.sin(b),p.subVectors(g,d).normalize(),u.push(p.x,p.y,p.z),h.push(_/s),h.push(M/i)}}for(let M=1;M<=i;M++)for(let x=1;x<=s;x++){let _=(s+1)*M+x-1,b=(s+1)*(M-1)+x-1,I=(s+1)*(M-1)+x,F=(s+1)*M+x;o.push(_,b,F),o.push(b,I,F)}this.setIndex(o),this.setAttribute("position",new Vt(c,3)),this.setAttribute("normal",new Vt(u,3)),this.setAttribute("uv",new Vt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var or=class n extends An{constructor(e=new Ro(new H(-1,-1,0),new H(-1,1,0),new H(1,1,0)),t=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let l=new H,o=new H,c=new qe,u=new H,h=[],d=[],g=[],p=[];M(),this.setIndex(p),this.setAttribute("position",new Vt(h,3)),this.setAttribute("normal",new Vt(d,3)),this.setAttribute("uv",new Vt(g,2));function M(){for(let I=0;I<t;I++)x(I);x(r===!1?t:0),b(),_()}function x(I){u=e.getPointAt(I/t,u);let F=a.normals[I],E=a.binormals[I];for(let S=0;S<=s;S++){let v=S/s*Math.PI*2,C=Math.sin(v),B=-Math.cos(v);o.x=B*F.x+C*E.x,o.y=B*F.y+C*E.y,o.z=B*F.z+C*E.z,o.normalize(),d.push(o.x,o.y,o.z),l.x=u.x+i*o.x,l.y=u.y+i*o.y,l.z=u.z+i*o.z,h.push(l.x,l.y,l.z)}}function _(){for(let I=1;I<=t;I++)for(let F=1;F<=s;F++){let E=(s+1)*(I-1)+(F-1),S=(s+1)*I+(F-1),v=(s+1)*I+F,C=(s+1)*(I-1)+F;p.push(E,S,C),p.push(S,v,C)}}function b(){for(let I=0;I<=t;I++)for(let F=0;F<=s;F++)c.x=I/t,c.y=F/s,g.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new Dx[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function Yr(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(Jp(s))s.isRenderTargetTexture?(vt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(Jp(s[0])){let r=[];for(let a=0,l=s.length;a<l;a++)r[a]=s[a].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function Jn(n){let e={};for(let t=0;t<n.length;t++){let i=Yr(n[t]);for(let s in i)e[s]=i[s]}return e}function Jp(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Nx(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Ld(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Nt.workingColorSpace}var Gm={clone:Yr,merge:Jn},Ux=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Bx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ci=class extends Bs{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ux,this.fragmentShader=Bx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Yr(e.uniforms),this.uniformsGroups=Nx(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new et().setHex(s.value);break;case"v2":this.uniforms[i].value=new qe().fromArray(s.value);break;case"v3":this.uniforms[i].value=new H().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Kt().fromArray(s.value);break;case"m3":this.uniforms[i].value=new bt().fromArray(s.value);break;case"m4":this.uniforms[i].value=new zt().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Lc=class extends ci{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Mi=class extends Bs{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new et(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new et(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Lu,this.normalScale=new qe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Dc=class extends Bs{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=wm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Nc=class extends Bs{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ma(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function sc(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var lr=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let a;t:{i:if(!(e<s)){for(let l=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===l)break;if(r=s,s=t[++i],e<s)break e}a=t.length;break t}if(!(e>=r)){let l=t[1];e<l&&(i=2,r=l);for(let o=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===o)break;if(s=r,r=t[--i-1],e>=r)break e}a=i,i=0;break t}break n}for(;i<a;){let l=i+a>>>1;e<t[l]?a=l:i=l+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Uc=class extends lr{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Qh,endingEnd:Qh}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,a=e+1,l=s[r],o=s[a];if(l===void 0)switch(this.getSettings_().endingStart){case ed:r=e,l=2*t-i;break;case td:r=s.length-2,l=t+s[r]-s[r+1];break;default:r=e,l=i}if(o===void 0)switch(this.getSettings_().endingEnd){case ed:a=e,o=2*i-t;break;case td:a=1,o=i+s[1]-s[0];break;default:a=e-1,o=t}let c=(i-t)*.5,u=this.valueSize;this._weightPrev=c/(t-l),this._weightNext=c/(o-i),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=e*l,c=o-l,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,g=this._weightNext,p=(i-t)/(s-t),M=p*p,x=M*p,_=-d*x+2*d*M-d*p,b=(1+d)*x+(-1.5-2*d)*M+(-.5+d)*p+1,I=(-1-g)*x+(1.5+g)*M+.5*p,F=g*x-g*M;for(let E=0;E!==l;++E)r[E]=_*a[u+E]+b*a[c+E]+I*a[o+E]+F*a[h+E];return r}},Bc=class extends lr{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=e*l,c=o-l,u=(i-t)/(s-t),h=1-u;for(let d=0;d!==l;++d)r[d]=a[c+d]*h+a[o+d]*u;return r}},Oc=class extends lr{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},zc=class extends lr{interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=e*l,c=o-l,u=this.inTangents,h=this.outTangents;if(!u||!h){let p=(i-t)/(s-t),M=1-p;for(let x=0;x!==l;++x)r[x]=a[c+x]*M+a[o+x]*p;return r}let d=l*2,g=e-1;for(let p=0;p!==l;++p){let M=a[c+p],x=a[o+p],_=g*d+p*2,b=h[_],I=h[_+1],F=e*d+p*2,E=u[F],S=u[F+1],v=zx(i,t,b,E,s);r[p]=Vm(v,M,I,S,x)}return r}};function Vm(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function Ox(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function zx(n,e,t,i,s){let r=(n-e)/(s-e);for(let a=0;a<8;a++){let l=Vm(r,e,t,i,s)-n;if(Math.abs(l)<1e-10)break;let o=Ox(r,e,t,i,s);if(Math.abs(o)<1e-10)break;r=Math.max(0,Math.min(1,r-l/o))}return r}var bi=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ma(t,this.TimeBufferType),this.values=ma(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:ma(e.times,Array),values:ma(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),sc(e.settings)&&(i.settings={inTangents:ma(e.settings.inTangents,Array),outTangents:ma(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Oc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Bc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Uc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new zc(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case mo:t=this.InterpolantFactoryMethodDiscrete;break;case _c:t=this.InterpolantFactoryMethodLinear;break;case lc:t=this.InterpolantFactoryMethodSmooth;break;case Kh:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return vt("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return mo;case this.InterpolantFactoryMethodLinear:return _c;case this.InterpolantFactoryMethodSmooth:return lc;case this.InterpolantFactoryMethodBezier:return Kh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;sc(this.settings)&&($p(this.settings.inTangents,e),$p(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;sc(this.settings)&&(Kp(this.settings.inTangents,e),Kp(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let l=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*l,a*l)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(xt("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(xt("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let l=0;l!==r;l++){let o=i[l];if(typeof o=="number"&&isNaN(o)){xt("KeyframeTrack: Time is not a valid number.",this,l,o),e=!1;break}if(a!==null&&a>o){xt("KeyframeTrack: Out of order keys.",this,l,o,a),e=!1;break}a=o}if(s!==void 0&&ix(s))for(let l=0,o=s.length;l!==o;++l){let c=s[l];if(isNaN(c)){xt("KeyframeTrack: Value is not a valid number.",this,l,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===lc,r=e.length-1,a=1;for(let l=1;l<r;++l){let o=!1,c=e[l],u=e[l+1];if(c!==u&&(l!==1||c!==e[0]))if(s)o=!0;else{let h=l*i,d=h-i,g=h+i;for(let p=0;p!==i;++p){let M=t[h+p];if(M!==t[d+p]||M!==t[g+p]){o=!0;break}}}if(o){if(l!==a){e[a]=e[l];let h=l*i,d=a*i;for(let g=0;g!==i;++g)t[d+g]=t[h+g]}++a}}if(r>0){e[a]=e[r];for(let l=r*i,o=a*i,c=0;c!==i;++c)t[o+c]=t[l+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,sc(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function $p(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function Kp(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}bi.prototype.ValueTypeName="";bi.prototype.TimeBufferType=Float32Array;bi.prototype.ValueBufferType=Float32Array;bi.prototype.DefaultInterpolation=_c;var cr=class extends bi{constructor(e,t,i){super(e,t,i)}};cr.prototype.ValueTypeName="bool";cr.prototype.ValueBufferType=Array;cr.prototype.DefaultInterpolation=mo;cr.prototype.InterpolantFactoryMethodLinear=void 0;cr.prototype.InterpolantFactoryMethodSmooth=void 0;var kc=class extends bi{constructor(e,t,i,s){super(e,t,i,s)}};kc.prototype.ValueTypeName="color";var Gc=class extends bi{constructor(e,t,i,s){super(e,t,i,s)}};Gc.prototype.ValueTypeName="number";var Vc=class extends lr{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=(i-t)/(s-t),c=e*l;for(let u=c+l;c!==u;c+=4)Pn.slerpFlat(r,0,a,c-l,a,c,o);return r}},Po=class extends bi{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new Vc(this.times,this.values,this.getValueSize(),e)}};Po.prototype.ValueTypeName="quaternion";Po.prototype.InterpolantFactoryMethodSmooth=void 0;var ur=class extends bi{constructor(e,t,i){super(e,t,i)}};ur.prototype.ValueTypeName="string";ur.prototype.ValueBufferType=Array;ur.prototype.DefaultInterpolation=mo;ur.prototype.InterpolantFactoryMethodLinear=void 0;ur.prototype.InterpolantFactoryMethodSmooth=void 0;var Hc=class extends bi{constructor(e,t,i,s){super(e,t,i,s)}};Hc.prototype.ValueTypeName="vector";var Wc=class{constructor(e,t,i){let s=this,r=!1,a=0,l=0,o,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(u){l++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,l),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,l),a===l&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),o?o(u):u},this.setURLModifier=function(u){return o=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=c.length;h<d;h+=2){let g=c[h],p=c[h+1];if(g.global&&(g.lastIndex=0),g.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Hm=new Wc,Xc=class{constructor(e){this.manager=e!==void 0?e:Hm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Xc.DEFAULT_MATERIAL_NAME="__DEFAULT";var Lo=class extends ti{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new et(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},hr=class extends Lo{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ti.DEFAULT_UP),this.updateMatrix(),this.groundColor=new et(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},$h=new zt,Qp=new H,em=new H,Yc=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new qe(512,512),this.mapType=ui,this.map=null,this.mapPass=null,this.matrix=new zt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new rr,this._frameExtents=new qe(1,1),this._viewportCount=1,this._viewports=[new Kt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Qp.setFromMatrixPosition(e.matrixWorld),t.position.copy(Qp),em.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(em),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){$h.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix($h,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,l=s?s.w/r.y:1,o=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===ya||e.reversedDepth?t.set(.5*a,0,0,.5*a+o,0,.5*l,0,.5*l+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+o,0,.5*l,0,.5*l+c,0,0,.5,.5,0,0,0,1),t.multiply($h)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},rc=new H,ac=new Pn,cs=new H,Do=class extends ti{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new zt,this.projectionMatrix=new zt,this.projectionMatrixInverse=new zt,this.coordinateSystem=Ii,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(rc,ac,cs),cs.x===1&&cs.y===1&&cs.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(rc,ac,cs.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){let s=super.updateWorldMatrix(e,t,i);return this.matrixWorld.decompose(rc,ac,cs),cs.x===1&&cs.y===1&&cs.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(rc,ac,cs.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},sr=new H,tm=new qe,nm=new qe,On=class extends Do{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=yc*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Eh*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return yc*2*Math.atan(Math.tan(Eh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){sr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(sr.x,sr.y).multiplyScalar(-e/sr.z),sr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(sr.x,sr.y).multiplyScalar(-e/sr.z)}getViewSize(e,t){return this.getViewBounds(e,tm,nm),t.subVectors(nm,tm)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Eh*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let o=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/o,t-=a.offsetY*i/c,s*=a.width/o,i*=a.height/c}let l=this.filmOffset;l!==0&&(r+=e*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var No=class extends Do{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,l=s+t,o=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,l-=u*this.view.offsetY,o=l-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,l,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},id=class extends Yc{constructor(){super(new No(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},dr=class extends Lo{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ti.DEFAULT_UP),this.updateMatrix(),this.target=new ti,this.shadow=new id}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var ga=-90,xa=1,Ta=class extends ti{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new On(ga,xa,e,t);s.layers=this.layers,this.add(s);let r=new On(ga,xa,e,t);r.layers=this.layers,this.add(r);let a=new On(ga,xa,e,t);a.layers=this.layers,this.add(a);let l=new On(ga,xa,e,t);l.layers=this.layers,this.add(l);let o=new On(ga,xa,e,t);o.layers=this.layers,this.add(o);let c=new On(ga,xa,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,l,o]=t;for(let c of t)this.remove(c);if(e===Ii)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(e===ya)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,l,o,c,u]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),g=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let M=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let x=!1;e.isWebGLRenderer===!0?x=e.state.buffers.depth.getReversed():x=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,3,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,4,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=M,e.setRenderTarget(i,5,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(h,d,g),e.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},jc=class extends On{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Dd="\\[\\]\\.:\\/",kx=new RegExp("["+Dd+"]","g"),Nd="[^"+Dd+"]",Gx="[^"+Dd.replace("\\.","")+"]",Vx=/((?:WC+[\/:])*)/.source.replace("WC",Nd),Hx=/(WCOD+)?/.source.replace("WCOD",Gx),Wx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Nd),Xx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Nd),Yx=new RegExp("^"+Vx+Hx+Wx+Xx+"$"),jx=["material","materials","bones","map"],oc=["__proto__","constructor","prototype"],sd=class{constructor(e,t,i){let s=i||on.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},on=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(kx,"")}static parseTrackName(e){let t=Yx.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);jx.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let l=r[a];if(l.name===t||l.uuid===t)return l;let o=i(l.children);if(o)return o}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){vt("PropertyBinding: No target node found for track: "+this.path+".");return}if(oc.includes(i)||oc.includes(t.objectIndex)||oc.includes(s)||oc.includes(r)){xt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){xt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){xt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){xt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){xt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){xt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){xt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){xt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;xt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let l=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?l=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let o=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){xt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){xt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){xt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}o=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(o=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(o=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[o],this.setValue=this.SetterByBindingTypeAndVersioning[o][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};on.Composite=sd;on.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};on.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};on.prototype.GetterByBindingType=[on.prototype._getValue_direct,on.prototype._getValue_array,on.prototype._getValue_arrayElement,on.prototype._getValue_toArray];on.prototype.SetterByBindingTypeAndVersioning=[[on.prototype._setValue_direct,on.prototype._setValue_direct_setNeedsUpdate,on.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[on.prototype._setValue_array,on.prototype._setValue_array_setNeedsUpdate,on.prototype._setValue_array_setMatrixWorldNeedsUpdate],[on.prototype._setValue_arrayElement,on.prototype._setValue_arrayElement_setNeedsUpdate,on.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[on.prototype._setValue_fromArray,on.prototype._setValue_fromArray_setNeedsUpdate,on.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var fS=new Float32Array(1);var Gd=class Gd{constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};Gd.prototype.isMatrix2=!0;var rd=Gd;function Ud(n,e,t,i){let s=qx(i);switch(t){case Ad:return n*e;case Qc:return n*e/s.components*s.byteLength;case eu:return n*e/s.components*s.byteLength;case mr:return n*e*2/s.components*s.byteLength;case tu:return n*e*2/s.components*s.byteLength;case Ed:return n*e*3/s.components*s.byteLength;case es:return n*e*4/s.components*s.byteLength;case nu:return n*e*4/s.components*s.byteLength;case zo:case ko:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Go:case Vo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case su:case au:return Math.max(n,16)*Math.max(e,8)/4;case iu:case ru:return Math.max(n,8)*Math.max(e,8)/2;case ou:case lu:case uu:case hu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case cu:case Ho:case du:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case fu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case pu:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case mu:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case gu:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case xu:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case vu:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case _u:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case yu:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Mu:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case bu:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Su:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Au:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Eu:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Tu:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case wu:case Cu:case Fu:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Ru:case Iu:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Wo:case Pu:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function qx(n){switch(n){case ui:case yd:return{byteLength:1,components:1};case Fa:case Md:case Qi:return{byteLength:2,components:1};case $c:case Kc:return{byteLength:2,components:4};case Ki:case Jc:case ni:return{byteLength:4,components:1};case bd:case Sd:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?vt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function h0(){let n=null,e=!1,t=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function nv(n){let e=new WeakMap;function t(o,c){let u=o.array,h=o.usage,d=u.byteLength,g=n.createBuffer();n.bindBuffer(c,g),n.bufferData(c,u,h),o.onUploadCallback();let p;if(u instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)p=n.HALF_FLOAT;else if(u instanceof Uint16Array)p=n.UNSIGNED_SHORT;else if(u instanceof Int16Array)p=n.SHORT;else if(u instanceof Uint32Array)p=n.UNSIGNED_INT;else if(u instanceof Int32Array)p=n.INT;else if(u instanceof Int8Array)p=n.BYTE;else if(u instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:g,type:p,bytesPerElement:u.BYTES_PER_ELEMENT,version:o.version,size:d}}function i(o,c,u){let h=c.array,d=c.updateRanges;if(n.bindBuffer(u,o),d.length===0)n.bufferSubData(u,0,h);else{d.sort(s);let g=0;for(let p=1;p<d.length;p++){let M=d[g],x=d[p];x.start<=M.start+M.count+1?M.count=Math.max(M.count,x.start+x.count-M.start):(++g,d[g]=x)}d.length=g+1;for(let p=0,M=d.length;p<M;p++){let x=d[p];n.bufferSubData(u,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o,c){return o.start-c.start}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(n.deleteBuffer(c.buffer),e.delete(o))}function l(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let u=e.get(o);if(u===void 0)e.set(o,t(o,c));else if(u.version<o.version){if(u.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,o,c),u.version=o.version}}return{get:r,remove:a,update:l}}var iv=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,sv=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,rv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,av=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ov=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,lv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,cv=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,uv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,hv=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,dv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,fv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,pv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,mv=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,gv=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,xv=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,vv=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,_v=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,yv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Mv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,bv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Sv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Av=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Ev=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,Tv=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,wv=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,Cv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Fv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Rv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Iv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Pv="gl_FragColor = linearToOutputTexel( gl_FragColor );",Lv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Dv=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,Nv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Uv=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Bv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ov=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,zv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,kv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Gv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Vv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Hv=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Wv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Xv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Yv=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,jv=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,qv=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Zv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Jv=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,$v=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Kv=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Qv=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,e1=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,t1=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,n1=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,i1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,s1=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,r1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,a1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,o1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,l1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,c1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,u1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,h1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,d1=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,f1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,p1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,m1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,g1=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,x1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,v1=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,_1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,y1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,M1=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,b1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,S1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,A1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,E1=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,T1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,w1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,C1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,F1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,R1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,I1=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,P1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,L1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,D1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,N1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,U1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,B1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,O1=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,z1=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,k1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,G1=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,V1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,H1=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,W1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,X1=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Y1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,j1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,q1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Z1=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,J1=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,$1=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,K1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Q1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,e_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,t_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,n_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,i_=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,s_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,r_=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,a_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,o_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,l_=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,c_=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,u_=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,h_=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,d_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,f_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,p_=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,m_=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,g_=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,x_=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,v_=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,__=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,y_=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,M_=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,b_=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,S_=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,A_=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,E_=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,T_=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,w_=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,C_=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,F_=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,R_=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,I_=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,P_=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,L_=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,D_=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,N_=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Ct={alphahash_fragment:iv,alphahash_pars_fragment:sv,alphamap_fragment:rv,alphamap_pars_fragment:av,alphatest_fragment:ov,alphatest_pars_fragment:lv,aomap_fragment:cv,aomap_pars_fragment:uv,batching_pars_vertex:hv,batching_vertex:dv,begin_vertex:fv,beginnormal_vertex:pv,bsdfs:mv,iridescence_fragment:gv,bumpmap_pars_fragment:xv,clipping_planes_fragment:vv,clipping_planes_pars_fragment:_v,clipping_planes_pars_vertex:yv,clipping_planes_vertex:Mv,color_fragment:bv,color_pars_fragment:Sv,color_pars_vertex:Av,color_vertex:Ev,common:Tv,defaultnormal_vertex:wv,displacementmap_pars_vertex:Cv,displacementmap_vertex:Fv,emissivemap_fragment:Rv,emissivemap_pars_fragment:Iv,colorspace_fragment:Pv,colorspace_pars_fragment:Lv,envmap_fragment:Dv,envmap_common_pars_fragment:Nv,envmap_pars_fragment:Uv,envmap_pars_vertex:Bv,envmap_physical_pars_fragment:qv,envmap_vertex:Ov,fog_vertex:zv,fog_pars_vertex:kv,fog_fragment:Gv,fog_pars_fragment:Vv,gradientmap_pars_fragment:Hv,lightmap_pars_fragment:Wv,lights_lambert_fragment:Xv,lights_lambert_pars_fragment:Yv,lights_pars_begin:jv,lights_toon_fragment:Zv,lights_toon_pars_fragment:Jv,lights_phong_fragment:$v,lights_phong_pars_fragment:Kv,lights_physical_fragment:Qv,lights_physical_pars_fragment:e1,lights_fragment_begin:t1,lights_fragment_maps:n1,lights_fragment_end:i1,lightprobes_pars_fragment:s1,logdepthbuf_fragment:r1,logdepthbuf_pars_fragment:a1,logdepthbuf_pars_vertex:o1,logdepthbuf_vertex:l1,map_fragment:c1,map_pars_fragment:u1,map_particle_fragment:h1,map_particle_pars_fragment:d1,metalnessmap_fragment:f1,metalnessmap_pars_fragment:p1,morphinstance_vertex:m1,morphcolor_vertex:g1,morphnormal_vertex:x1,morphtarget_pars_vertex:v1,morphtarget_vertex:_1,normal_fragment_begin:y1,normal_fragment_maps:M1,normal_pars_fragment:b1,normal_pars_vertex:S1,normal_vertex:A1,normalmap_pars_fragment:E1,clearcoat_normal_fragment_begin:T1,clearcoat_normal_fragment_maps:w1,clearcoat_pars_fragment:C1,iridescence_pars_fragment:F1,opaque_fragment:R1,packing:I1,premultiplied_alpha_fragment:P1,project_vertex:L1,dithering_fragment:D1,dithering_pars_fragment:N1,roughnessmap_fragment:U1,roughnessmap_pars_fragment:B1,shadowmap_pars_fragment:O1,shadowmap_pars_vertex:z1,shadowmap_vertex:k1,shadowmask_pars_fragment:G1,skinbase_vertex:V1,skinning_pars_vertex:H1,skinning_vertex:W1,skinnormal_vertex:X1,specularmap_fragment:Y1,specularmap_pars_fragment:j1,tonemapping_fragment:q1,tonemapping_pars_fragment:Z1,transmission_fragment:J1,transmission_pars_fragment:$1,uv_pars_fragment:K1,uv_pars_vertex:Q1,uv_vertex:e_,worldpos_vertex:t_,background_vert:n_,background_frag:i_,backgroundCube_vert:s_,backgroundCube_frag:r_,cube_vert:a_,cube_frag:o_,depth_vert:l_,depth_frag:c_,distance_vert:u_,distance_frag:h_,equirect_vert:d_,equirect_frag:f_,linedashed_vert:p_,linedashed_frag:m_,meshbasic_vert:g_,meshbasic_frag:x_,meshlambert_vert:v_,meshlambert_frag:__,meshmatcap_vert:y_,meshmatcap_frag:M_,meshnormal_vert:b_,meshnormal_frag:S_,meshphong_vert:A_,meshphong_frag:E_,meshphysical_vert:T_,meshphysical_frag:w_,meshtoon_vert:C_,meshtoon_frag:F_,points_vert:R_,points_frag:I_,shadow_vert:P_,shadow_frag:L_,sprite_vert:D_,sprite_frag:N_},qo=class extends _i{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Eo(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new Ji(5,5,5),r=new ci({name:"CubemapFromEquirect",uniforms:Yr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:zn,blending:Gr});r.uniforms.tEquirect.value=t;let a=new Bt(s,r),l=t.minFilter;return t.minFilter===Wr&&(t.minFilter=ei),new Ta(1,10,this).update(e,a),t.minFilter=l,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}},Bu=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Ta(1,10,null),this._boxMesh=new Bt(new Ji(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let i;return e.mapping===Vs||e.mapping===pr?(this._cubemapMaterial===null&&(this._cubemapMaterial=Xm(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Wm(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(t,0,i),t}render(e,t,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Xm(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Wm(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Ou(n,e,t){return new qo(n,{minFilter:Wr,generateMipmaps:e,type:Qi,colorSpace:go,depthBuffer:t})}function La(n,e,t){return new ci({name:n,uniforms:e,vertexShader:Ct.cube_vert,fragmentShader:t,side:zn,blending:Gr,depthTest:!1,depthWrite:!1})}function Wm(n){return La(n+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Xm(n){return La(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var U_=256,Ym=256,B_=512,Wd=class{constructor(e){this._cubeMapGenerator=new Bu(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,i=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Du(6/r),16),U_),l=Math.min(2*a,Ym),o=2/l,c=2/a,u=Math.max(Math.sqrt(Math.max(r*r-c*c/3-o*o/6,0)),.25*c);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=Ou(a,!1,!1),i.texture.minFilter=ei);let h=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=O_());let d=this._blurMaterial.uniforms;return d.envMap.value=h.texture,d.falloff.value=-.5/(u*u),d.level.value=Math.log2(h.width/l),d.sourceSize.value=l,d.radius.value=a>16?Math.ceil(4*u/o):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===Vs||e.mapping===pr?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Du(s),Ym),B_);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Ou(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function O_(){return La("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var Oe={common:{diffuse:{value:new et(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new bt},alphaMap:{value:null},alphaMapTransform:{value:new bt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new bt}},envmap:{envMap:{value:null},envMapRotation:{value:new bt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new bt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new bt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new bt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new bt},normalScale:{value:new qe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new bt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new bt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new bt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new bt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new et(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new et(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new bt},alphaTest:{value:0},uvTransform:{value:new bt}},sprite:{diffuse:{value:new et(16777215)},opacity:{value:1},center:{value:new qe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new bt},alphaMap:{value:null},alphaMapTransform:{value:new bt},alphaTest:{value:0}}},Ms={basic:{uniforms:Jn([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.fog]),vertexShader:Ct.meshbasic_vert,fragmentShader:Ct.meshbasic_frag},lambert:{uniforms:Jn([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,Oe.lights,{emissive:{value:new et(0)},envMapIntensity:{value:1}}]),vertexShader:Ct.meshlambert_vert,fragmentShader:Ct.meshlambert_frag},phong:{uniforms:Jn([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,Oe.lights,{emissive:{value:new et(0)},specular:{value:new et(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ct.meshphong_vert,fragmentShader:Ct.meshphong_frag},standard:{uniforms:Jn([Oe.common,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.roughnessmap,Oe.metalnessmap,Oe.fog,Oe.lights,{emissive:{value:new et(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ct.meshphysical_vert,fragmentShader:Ct.meshphysical_frag},toon:{uniforms:Jn([Oe.common,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.gradientmap,Oe.fog,Oe.lights,{emissive:{value:new et(0)}}]),vertexShader:Ct.meshtoon_vert,fragmentShader:Ct.meshtoon_frag},matcap:{uniforms:Jn([Oe.common,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,{matcap:{value:null}}]),vertexShader:Ct.meshmatcap_vert,fragmentShader:Ct.meshmatcap_frag},points:{uniforms:Jn([Oe.points,Oe.fog]),vertexShader:Ct.points_vert,fragmentShader:Ct.points_frag},dashed:{uniforms:Jn([Oe.common,Oe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ct.linedashed_vert,fragmentShader:Ct.linedashed_frag},depth:{uniforms:Jn([Oe.common,Oe.displacementmap]),vertexShader:Ct.depth_vert,fragmentShader:Ct.depth_frag},normal:{uniforms:Jn([Oe.common,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,{opacity:{value:1}}]),vertexShader:Ct.meshnormal_vert,fragmentShader:Ct.meshnormal_frag},sprite:{uniforms:Jn([Oe.sprite,Oe.fog]),vertexShader:Ct.sprite_vert,fragmentShader:Ct.sprite_frag},background:{uniforms:{uvTransform:{value:new bt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ct.background_vert,fragmentShader:Ct.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new bt}},vertexShader:Ct.backgroundCube_vert,fragmentShader:Ct.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ct.cube_vert,fragmentShader:Ct.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ct.equirect_vert,fragmentShader:Ct.equirect_frag},distance:{uniforms:Jn([Oe.common,Oe.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ct.distance_vert,fragmentShader:Ct.distance_frag},shadow:{uniforms:Jn([Oe.lights,Oe.fog,{color:{value:new et(0)},opacity:{value:1}}]),vertexShader:Ct.shadow_vert,fragmentShader:Ct.shadow_frag}};Ms.physical={uniforms:Jn([Ms.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new bt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new bt},clearcoatNormalScale:{value:new qe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new bt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new bt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new bt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new bt},sheen:{value:0},sheenColor:{value:new et(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new bt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new bt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new bt},transmissionSamplerSize:{value:new qe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new bt},attenuationDistance:{value:0},attenuationColor:{value:new et(0)},specularColor:{value:new et(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new bt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new bt},anisotropyVector:{value:new qe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new bt}}]),vertexShader:Ct.meshphysical_vert,fragmentShader:Ct.meshphysical_frag};var Nu={r:0,b:0,g:0},z_=new zt,d0=new bt;d0.set(-1,0,0,0,1,0,0,0,1);function k_(n,e,t,i,s,r){let a=new et(0),l=s===!0?0:1,o,c,u=null,h=0,d=null,g=new WeakMap,p=null;function M(E){let S=E.isScene===!0?E.background:null;if(S&&S.isTexture){let v=S.mapping;(v===Vs||v===pr||v===Bo||v===Oo)&&E.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=x(E):S=e.get(S)}return S}function x(E){let S=E.background,v=g.get(E);v===void 0&&(v={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){v.texture.removeEventListener("dispose",v.onTextureDispose),v.texture=null,v.renderTarget.dispose(),v.renderTarget=null}},g.set(E,v));let C=E.backgroundBlurriness;if(v.texture!==S||v.version!==S.pmremVersion||v.blurriness!==C){let B=S.image;if(!(B&&(S.isCubeTexture===!0?B.length===6&&B.includes(void 0)===!1:B.height>0)))return null;p===null&&(p=new Wd(n)),v.renderTarget=p.fromTexture(S,C,v.renderTarget),v.texture!==S&&(v.texture!==null&&v.texture.removeEventListener("dispose",v.onTextureDispose),S.addEventListener("dispose",v.onTextureDispose),v.texture=S),v.version=S.pmremVersion,v.blurriness=C}return v.renderTarget.texture}function _(E){let S=!1,v=M(E);v===null?I(a,l):v&&v.isColor&&(I(v,1),S=!0);let C=n.xr.getEnvironmentBlendMode();C==="additive"?t.buffers.color.setClear(0,0,0,1,r):C==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||S)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function b(E,S){let v=M(S);v&&v.isCubeTexture?(c===void 0&&(c=new Bt(new Ji(1,1,1),new ci({name:"BackgroundCubeMaterial",uniforms:Yr(Ms.backgroundCube.uniforms),vertexShader:Ms.backgroundCube.vertexShader,fragmentShader:Ms.backgroundCube.fragmentShader,side:zn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(C,B,D){this.matrixWorld.copyPosition(D.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(z_.makeRotationFromEuler(S.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(d0),c.material.toneMapped=Nt.getTransfer(v.colorSpace)!==Yt,(u!==v||h!==v.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,u=v,h=v.version,d=n.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(o===void 0&&(o=new Bt(new zr(2,2),new ci({name:"BackgroundMaterial",uniforms:Yr(Ms.background.uniforms),vertexShader:Ms.background.vertexShader,fragmentShader:Ms.background.fragmentShader,side:fr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),o.geometry.deleteAttribute("normal"),Object.defineProperty(o.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(o)),o.material.uniforms.t2D.value=v,o.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,o.material.toneMapped=Nt.getTransfer(v.colorSpace)!==Yt,v.matrixAutoUpdate===!0&&v.updateMatrix(),o.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||h!==v.version||d!==n.toneMapping)&&(o.material.needsUpdate=!0,u=v,h=v.version,d=n.toneMapping),o.layers.enableAll(),E.unshift(o,o.geometry,o.material,0,0,null))}function I(E,S){E.getRGB(Nu,Ld(n)),t.buffers.color.setClear(Nu.r,Nu.g,Nu.b,S,r)}function F(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),o!==void 0&&(o.geometry.dispose(),o.material.dispose(),o=void 0),g=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(E,S=1){a.set(E),l=S,I(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(E){l=E,I(a,l)},render:_,addToRenderList:b,dispose:F}}function G_(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,a=!1;function l(W,Z,X,K,ne){let le=!1,ie=h(W,K,X,Z);r!==ie&&(r=ie,c(r.object)),le=g(W,K,X,ne),le&&p(W,K,X,ne),ne!==null&&e.update(ne,n.ELEMENT_ARRAY_BUFFER),(le||a)&&(a=!1,F(W,Z,X,K),ne!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(ne).buffer))}function o(){return n.createVertexArray()}function c(W){return n.bindVertexArray(W)}function u(W){return n.deleteVertexArray(W)}function h(W,Z,X,K){let ne=K.wireframe===!0,le=i[Z.id];le===void 0&&(le={},i[Z.id]=le);let ie=W.isInstancedMesh===!0?W.id:0,he=le[ie];he===void 0&&(he={},le[ie]=he);let re=he[X.id];re===void 0&&(re={},he[X.id]=re);let me=re[ne];return me===void 0&&(me=d(o()),re[ne]=me),me}function d(W){let Z=[],X=[],K=[];for(let ne=0;ne<t;ne++)Z[ne]=0,X[ne]=0,K[ne]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:Z,enabledAttributes:X,attributeDivisors:K,object:W,attributes:{},index:null}}function g(W,Z,X,K){let ne=r.attributes,le=Z.attributes,ie=0,he=X.getAttributes();for(let re in he)if(he[re].location>=0){let Ue=ne[re],Be=le[re];if(Be===void 0&&(re==="instanceMatrix"&&W.instanceMatrix&&(Be=W.instanceMatrix),re==="instanceColor"&&W.instanceColor&&(Be=W.instanceColor)),Ue===void 0||Ue.attribute!==Be||Be&&Ue.data!==Be.data)return!0;ie++}return r.attributesNum!==ie||r.index!==K}function p(W,Z,X,K){let ne={},le=Z.attributes,ie=0,he=X.getAttributes();for(let re in he)if(he[re].location>=0){let Ue=le[re];Ue===void 0&&(re==="instanceMatrix"&&W.instanceMatrix&&(Ue=W.instanceMatrix),re==="instanceColor"&&W.instanceColor&&(Ue=W.instanceColor));let Be={};Be.attribute=Ue,Ue&&Ue.data&&(Be.data=Ue.data),ne[re]=Be,ie++}r.attributes=ne,r.attributesNum=ie,r.index=K}function M(){let W=r.newAttributes;for(let Z=0,X=W.length;Z<X;Z++)W[Z]=0}function x(W){_(W,0)}function _(W,Z){let X=r.newAttributes,K=r.enabledAttributes,ne=r.attributeDivisors;X[W]=1,K[W]===0&&(n.enableVertexAttribArray(W),K[W]=1),ne[W]!==Z&&(n.vertexAttribDivisor(W,Z),ne[W]=Z)}function b(){let W=r.newAttributes,Z=r.enabledAttributes;for(let X=0,K=Z.length;X<K;X++)Z[X]!==W[X]&&(n.disableVertexAttribArray(X),Z[X]=0)}function I(W,Z,X,K,ne,le,ie){ie===!0?n.vertexAttribIPointer(W,Z,X,ne,le):n.vertexAttribPointer(W,Z,X,K,ne,le)}function F(W,Z,X,K){M();let ne=K.attributes,le=X.getAttributes(),ie=Z.defaultAttributeValues;for(let he in le){let re=le[he];if(re.location>=0){let me=ne[he];if(me===void 0&&(he==="instanceMatrix"&&W.instanceMatrix&&(me=W.instanceMatrix),he==="instanceColor"&&W.instanceColor&&(me=W.instanceColor)),me!==void 0){let Ue=me.normalized,Be=me.itemSize,pt=e.get(me);if(pt===void 0)continue;let te=pt.buffer,we=pt.type,Xe=pt.bytesPerElement,nt=we===n.INT||we===n.UNSIGNED_INT||me.gpuType===Jc;if(me.isInterleavedBufferAttribute){let De=me.data,_t=De.isInterleavedBuffer===!0?De.stride:De.itemSize,mn=me.offset;if(De.isInstancedInterleavedBuffer||De.isInstancedBufferAttribute){for(let it=0;it<re.locationSize;it++)_(re.location+it,De.meshPerAttribute);W.isInstancedMesh!==!0&&K._maxInstanceCount===void 0&&(K._maxInstanceCount=De.meshPerAttribute*De.count)}else for(let it=0;it<re.locationSize;it++)x(re.location+it);n.bindBuffer(n.ARRAY_BUFFER,te);for(let it=0;it<re.locationSize;it++)I(re.location+it,Be/re.locationSize,we,Ue,_t*Xe,(mn+Be/re.locationSize*it)*Xe,nt)}else{if(me.isInstancedBufferAttribute){for(let De=0;De<re.locationSize;De++)_(re.location+De,me.meshPerAttribute);W.isInstancedMesh!==!0&&K._maxInstanceCount===void 0&&(K._maxInstanceCount=me.meshPerAttribute*me.count)}else for(let De=0;De<re.locationSize;De++)x(re.location+De);n.bindBuffer(n.ARRAY_BUFFER,te);for(let De=0;De<re.locationSize;De++)I(re.location+De,Be/re.locationSize,we,Ue,Be*Xe,Be/re.locationSize*De*Xe,nt)}}else if(ie!==void 0){let Ue=ie[he];if(Ue!==void 0)switch(Ue.length){case 2:n.vertexAttrib2fv(re.location,Ue);break;case 3:n.vertexAttrib3fv(re.location,Ue);break;case 4:n.vertexAttrib4fv(re.location,Ue);break;default:n.vertexAttrib1fv(re.location,Ue)}}}}b()}function E(){B();for(let W in i){let Z=i[W];for(let X in Z){let K=Z[X];for(let ne in K){let le=K[ne];for(let ie in le)u(le[ie].object),delete le[ie];delete K[ne]}}delete i[W]}}function S(W){if(i[W.id]===void 0)return;let Z=i[W.id];for(let X in Z){let K=Z[X];for(let ne in K){let le=K[ne];for(let ie in le)u(le[ie].object),delete le[ie];delete K[ne]}}delete i[W.id]}function v(W){for(let Z in i){let X=i[Z];for(let K in X){let ne=X[K];if(ne[W.id]===void 0)continue;let le=ne[W.id];for(let ie in le)u(le[ie].object),delete le[ie];delete ne[W.id]}}}function C(W){for(let Z in i){let X=i[Z],K=W.isInstancedMesh===!0?W.id:0,ne=X[K];if(ne!==void 0){for(let le in ne){let ie=ne[le];for(let he in ie)u(ie[he].object),delete ie[he];delete ne[le]}delete X[K],Object.keys(X).length===0&&delete i[Z]}}}function B(){D(),a=!0,r!==s&&(r=s,c(r.object))}function D(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:l,reset:B,resetDefaultState:D,dispose:E,releaseStatesOfGeometry:S,releaseStatesOfObject:C,releaseStatesOfProgram:v,initAttributes:M,enableAttribute:x,disableUnusedAttributes:b}}function V_(n,e,t){let i;function s(o){i=o}function r(o,c){n.drawArrays(i,o,c),t.update(c,i,1)}function a(o,c,u){u!==0&&(n.drawArraysInstanced(i,o,c,u),t.update(c,i,u))}function l(o,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,o,0,c,0,u);let d=0;for(let g=0;g<u;g++)d+=c[g];t.update(d,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=l}function H_(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let v=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(v){return!(v!==es&&i.convert(v)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(v){let C=v===Qi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(v!==ui&&v!==ni&&!C&&i.convert(v)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function o(v){if(v==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=o(c);u!==c&&(vt("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&vt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&vt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let g=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=n.getParameter(n.MAX_TEXTURE_SIZE),x=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),_=n.getParameter(n.MAX_VERTEX_ATTRIBS),b=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),I=n.getParameter(n.MAX_VARYING_VECTORS),F=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),E=n.getParameter(n.MAX_SAMPLES),S=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:o,textureFormatReadable:a,textureTypeReadable:l,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:h,maxTextures:g,maxVertexTextures:p,maxTextureSize:M,maxCubemapSize:x,maxAttributes:_,maxVertexUniforms:b,maxVaryings:I,maxFragmentUniforms:F,maxSamples:E,samples:S}}function W_(n){let e=this,t=null,i=0,s=!1,r=!1,a=new Zi,l=new bt,o={value:null,needsUpdate:!1};this.uniform=o,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let g=h.length!==0||d||i!==0||s;return s=d,i=h.length,g},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){t=u(h,d,0)},this.setState=function(h,d,g){let p=h.clippingPlanes,M=h.clipIntersection,x=h.clipShadows,_=n.get(h);if(!s||p===null||p.length===0||r&&!x)r?u(null):c();else{let b=r?0:i,I=b*4,F=_.clippingState||null;o.value=F,F=u(p,d,I,g);for(let E=0;E!==I;++E)F[E]=t[E];_.clippingState=F,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=b}};function c(){o.value!==t&&(o.value=t,o.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(h,d,g,p){let M=h!==null?h.length:0,x=null;if(M!==0){if(x=o.value,p!==!0||x===null){let _=g+M*4,b=d.matrixWorldInverse;l.getNormalMatrix(b),(x===null||x.length<_)&&(x=new Float32Array(_));for(let I=0,F=g;I!==M;++I,F+=4)a.copy(h[I]).applyMatrix4(b,l),a.normal.toArray(x,F),x[F+3]=a.constant}o.value=x,o.needsUpdate=!0}return e.numPlanes=M,e.numIntersection=0,x}}var jm=256,X_=3,Y_=20,f0=256,p0=16,j_=3,q_=new H,Z_=new et,Ia=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Bu(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:a=256,position:l=q_}=r,o=this._renderer;this._setSize(a);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let h=o.autoClear,d=o.autoClearColor,g=o.autoClearDepth,p=o.autoClearStencil,M=e.background;o.autoClear=!0,o.autoClearColor=!0,o.autoClearDepth=!0,o.autoClearStencil=!0,M===null&&(e.background=o.getClearColor(Z_));let x=new Ta(i,s,u);return x.position.copy(l),x.update(o,e),o.autoClear=h,o.autoClearColor=d,o.autoClearDepth=g,o.autoClearStencil=p,e.background=M,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(jm,Du(e))}_fromTexture(e,t){e.mapping===Vs||e.mapping===pr?this._setSize(e.image.length===0?jm:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=Ou(e,!1,!1),i=Math.log2(e)-X_;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Ou(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=J_(),this._integrationMaterial=$_());let t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/p0);for(let a=0;a<=i;a++){let l=n.lodToRoughness(a,i);if(a>i-j_)r.roughness.value=l,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let o=l>0?Math.log2(t)+.5*Math.log2(6/(f0*Math.pow(l,4)))+.5:0;s.roughness.value=l,s.lodBias.value=o,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=K_());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,i),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,i)}};function J_(){return La("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${f0}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function $_(){return La("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:p0}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function K_(){return La("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Y_}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Q_(n){let e=new WeakMap,t=new WeakMap,i=null;function s(d,g=!1){return d==null?null:g?a(d):r(d)}function r(d){if(d&&d.isTexture){let g=d.mapping;if(g===Bo||g===Oo)if(e.has(d)){let p=e.get(d).texture;return l(p,d.mapping)}else{let p=d.image;if(p&&p.height>0){let M=new qo(p.height);return M.fromEquirectangularTexture(n,d),e.set(d,M),d.addEventListener("dispose",c),l(M.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let g=d.mapping,p=g===Bo||g===Oo,M=g===Vs||g===pr;if(p||M){let x=t.get(d),_=x!==void 0?x.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==_)return i===null&&(i=new Ia(n)),x=p?i.fromEquirectangular(d,x):i.fromCubemap(d,x),x.texture.pmremVersion=d.pmremVersion,t.set(d,x),x.texture;if(x!==void 0)return x.texture;{let b=d.image;return p&&b&&b.height>0||M&&b&&o(b)?(i===null&&(i=new Ia(n)),x=p?i.fromEquirectangular(d):i.fromCubemap(d),x.texture.pmremVersion=d.pmremVersion,t.set(d,x),d.addEventListener("dispose",u),x.texture):null}}}return d}function l(d,g){return g===Bo?d.mapping=Vs:g===Oo&&(d.mapping=pr),d}function o(d){let g=0,p=6;for(let M=0;M<p;M++)d[M]!==void 0&&g++;return g===p}function c(d){let g=d.target;g.removeEventListener("dispose",c);let p=e.get(g);p!==void 0&&(e.delete(g),p.dispose())}function u(d){let g=d.target;g.removeEventListener("dispose",u);let p=t.get(g);p!==void 0&&(t.delete(g),p.dispose())}function h(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:h}}function ey(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&hs("WebGLRenderer: "+i+" extension not supported."),s}}}function ty(n,e,t,i){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function l(p){o(p.target)}function o(p){p.index!==null&&e.remove(p.index);for(let x in p.attributes)e.remove(p.attributes[x]);p.removeEventListener("dispose",l),delete s[p.id],a.unregister(p);let M=r.get(p);M&&(e.remove(M),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,M){return s[M.id]!==void 0||(M.addEventListener("dispose",l),s[M.id]=new WeakRef(M),a.register(M,M.id,M),t.memory.geometries++),M}function u(p){let M=p.attributes;for(let x in M)e.update(M[x],n.ARRAY_BUFFER)}function h(p){let M=p.index,x=p.attributes.position,_=0;if(x===void 0)return;let b=M!==null?M.count:x.count-1,I=x.count>=65535?Br:Ur,F=new I(Math.ceil(b/3)*6,1),E=F.array;if(M!==null){let v=M.array;_=M.version;for(let C=0,B=0;C<b;C+=3){let D=v[C+0],W=v[C+1],Z=v[C+2];E[B++]=D,E[B++]=W,E[B++]=W,E[B++]=Z,E[B++]=Z,E[B++]=D}}else{_=x.version;for(let v=0,C=0;v<b;v+=3){let B=v+0,D=v+1,W=v+2;E[C++]=B,E[C++]=D,E[C++]=D,E[C++]=W,E[C++]=W,E[C++]=B}}F.version=_;let S=r.get(p);S&&e.remove(S),r.set(p,F)}function d(p){let M=r.get(p);if(M){let x=p.index;x!==null&&M.version<x.version&&h(p)}else h(p);return r.get(p)}function g(){for(let p in s){let M=s[p].deref();M!==void 0&&o(M)}}return{get:c,update:u,getWireframeAttribute:d,dispose:g}}function ny(n,e,t){let i;function s(h){i=h}let r,a;function l(h){r=h.type,a=h.bytesPerElement}function o(h,d){n.drawElements(i,d,r,h*a),t.update(d,i,1)}function c(h,d,g){g!==0&&(n.drawElementsInstanced(i,d,r,h*a,g),t.update(d,i,g))}function u(h,d,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,h,0,g);let M=0;for(let x=0;x<g;x++)M+=d[x];t.update(M,i,1)}this.setMode=s,this.setIndex=l,this.render=o,this.renderInstances=c,this.renderMultiDraw=u}function iy(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,l){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=l*(r/3);break;case n.LINES:t.lines+=l*(r/2);break;case n.LINE_STRIP:t.lines+=l*(r-1);break;case n.LINE_LOOP:t.lines+=l*r;break;case n.POINTS:t.points+=l*r;break;default:xt("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function sy(n,e,t){let i=new WeakMap,s=new Kt;function r(a,l,o){let c=a.morphTargetInfluences,u=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,h=u!==void 0?u.length:0,d=i.get(l);if(d===void 0||d.count!==h){let B=function(){v.dispose(),i.delete(l),l.removeEventListener("dispose",B)};d!==void 0&&d.texture.dispose();let g=l.morphAttributes.position!==void 0,p=l.morphAttributes.normal!==void 0,M=l.morphAttributes.color!==void 0,x=l.morphAttributes.position||[],_=l.morphAttributes.normal||[],b=l.morphAttributes.color||[],I=0;g===!0&&(I=1),p===!0&&(I=2),M===!0&&(I=3);let F=l.attributes.position.count*I,E=1;F>e.maxTextureSize&&(E=Math.ceil(F/e.maxTextureSize),F=e.maxTextureSize);let S=new Float32Array(F*E*4*h),v=new _o(S,F,E,h);v.type=ni,v.needsUpdate=!0;let C=I*4;for(let D=0;D<h;D++){let W=x[D],Z=_[D],X=b[D],K=F*E*4*D;for(let ne=0;ne<W.count;ne++){let le=ne*C;g===!0&&(s.fromBufferAttribute(W,ne),S[K+le+0]=s.x,S[K+le+1]=s.y,S[K+le+2]=s.z,S[K+le+3]=0),p===!0&&(s.fromBufferAttribute(Z,ne),S[K+le+4]=s.x,S[K+le+5]=s.y,S[K+le+6]=s.z,S[K+le+7]=0),M===!0&&(s.fromBufferAttribute(X,ne),S[K+le+8]=s.x,S[K+le+9]=s.y,S[K+le+10]=s.z,S[K+le+11]=X.itemSize===4?s.w:1)}}d={count:h,texture:v,size:new qe(F,E)},i.set(l,d),l.addEventListener("dispose",B)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)o.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let g=0;for(let M=0;M<c.length;M++)g+=c[M];let p=l.morphTargetsRelative?1:1-g;o.getUniforms().setValue(n,"morphTargetBaseInfluence",p),o.getUniforms().setValue(n,"morphTargetInfluences",c)}o.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),o.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function ry(n,e,t,i,s){let r=new WeakMap;function a(c){let u=s.render.frame,h=c.geometry,d=e.get(c,h);if(r.get(d)!==u&&(e.update(d),r.set(d,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),r.get(c)!==u&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let g=c.skeleton;r.get(g)!==u&&(g.update(),r.set(g,u))}return d}function l(){r=new WeakMap}function o(c){let u=c.target;u.removeEventListener("dispose",o),i.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:l}}var ay={[dd]:"LINEAR_TONE_MAPPING",[fd]:"REINHARD_TONE_MAPPING",[pd]:"CINEON_TONE_MAPPING",[md]:"ACES_FILMIC_TONE_MAPPING",[xd]:"AGX_TONE_MAPPING",[Hr]:"NEUTRAL_TONE_MAPPING",[gd]:"CUSTOM_TONE_MAPPING"};function oy(n,e,t,i,s,r){let a=new _i(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),l=null,o=null,c=null,u=new An;u.setAttribute("position",new Vt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Vt([0,2,0,0,2,0],2));let h=new Lc({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),d=new Bt(u,h),g=new No(-1,1,1,-1,0,1),p=null,M=null,x=!1,_,b=null,I=[],F=!1,E=performance.now();this.setSize=function(S,v){a.setSize(S,v),l!==null&&l.setSize(S,v),o!==null&&o.setSize(S,v);for(let C=0;C<I.length;C++){let B=I[C];B.setSize&&B.setSize(S,v)}},this.setEffects=function(S){I=S,F=I.length>0&&I[0].isRenderPass===!0;let v=a.width,C=a.height;I.length>0&&l===null&&(l=new _i(v,C,{type:Qi,depthBuffer:!1,stencilBuffer:!1}),o=new _i(v,C,{type:Qi,depthBuffer:!1,stencilBuffer:!1}));let B=s===!0&&I.some(D=>D.needsDepthTexture===!0);B!==(a.depthTexture!==null)&&(B===!0&&c===null&&(c=new Os(v,C),r===!0&&(c.format=_s,c.type=Xr)),a.dispose(),a.depthTexture=B?c:null,a.resolveDepthBuffer=B,a.storeMultisampledDepthBuffer=B);for(let D=0;D<I.length;D++){let W=I[D];W.setSize&&W.setSize(v,C),B&&W.needsDepthTexture===!0&&W.setDepthTexture&&W.setDepthTexture(c)}},this.begin=function(S,v){if(x||S.toneMapping===vs&&I.length===0)return!1;if(b=v,v!==null){let C=v.width,B=v.height;(a.width!==C||a.height!==B)&&this.setSize(C,B)}return F===!1&&S.setRenderTarget(a),_=S.toneMapping,S.toneMapping=vs,!0},this.hasRenderPass=function(){return F},this.end=function(S){S.toneMapping=_,x=!0;let v=performance.now(),C=(v-E)/1e3;E=v;let B=a,D=l;for(let W=0;W<I.length;W++){let Z=I[W];Z.enabled!==!1&&(Z.render(S,D,B,C),Z.needsSwap!==!1&&(B=D,D=D===l?o:l))}if(p!==S.outputColorSpace||M!==S.toneMapping){p=S.outputColorSpace,M=S.toneMapping,h.defines={},Nt.getTransfer(p)===Yt&&(h.defines.SRGB_TRANSFER="");let W=ay[M];W&&(h.defines[W]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=B.texture,S.setRenderTarget(b),S.render(d,g),b=null,x=!1},this.isCompositing=function(){return x},this.dispose=function(){a.dispose(),l!==null&&l.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),u.dispose(),h.dispose()}}var m0=new li,g0=new Os(1,1),x0=new To(1),v0=new _o,_0=new Sc,y0=new Eo,qm=[],Zm=[],Jm=new Float32Array(16),$m=new Float32Array(9),Km=new Float32Array(4);function Da(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=qm[s];if(r===void 0&&(r=new Float32Array(s),qm[s]=r),e!==0){i.toArray(r,0);for(let a=1,l=0;a!==e;++a)l+=t,n[a].toArray(r,l)}return r}function Ln(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Dn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function zu(n,e){let t=Zm[e];t===void 0&&(t=new Int32Array(e),Zm[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function ly(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function cy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ln(t,e))return;n.uniform2fv(this.addr,e),Dn(t,e)}}function uy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ln(t,e))return;n.uniform3fv(this.addr,e),Dn(t,e)}}function hy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ln(t,e))return;n.uniform4fv(this.addr,e),Dn(t,e)}}function dy(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ln(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Dn(t,e)}else{if(Ln(t,i))return;Km.set(i),n.uniformMatrix2fv(this.addr,!1,Km),Dn(t,i)}}function fy(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ln(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Dn(t,e)}else{if(Ln(t,i))return;$m.set(i),n.uniformMatrix3fv(this.addr,!1,$m),Dn(t,i)}}function py(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ln(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Dn(t,e)}else{if(Ln(t,i))return;Jm.set(i),n.uniformMatrix4fv(this.addr,!1,Jm),Dn(t,i)}}function my(n,e){let t=this.cache;e=Number(e),t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function gy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ln(t,e))return;n.uniform2iv(this.addr,e),Dn(t,e)}}function xy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ln(t,e))return;n.uniform3iv(this.addr,e),Dn(t,e)}}function vy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ln(t,e))return;n.uniform4iv(this.addr,e),Dn(t,e)}}function _y(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function yy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ln(t,e))return;n.uniform2uiv(this.addr,e),Dn(t,e)}}function My(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ln(t,e))return;n.uniform3uiv(this.addr,e),Dn(t,e)}}function by(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ln(t,e))return;n.uniform4uiv(this.addr,e),Dn(t,e)}}function ku(n){return n.version===0&&(n.compareFunction=Cd,n.needsUpdate=!0),n}function Sy(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=ku(g0):r=m0,t.setTexture2D(e||r,s)}function Ay(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||_0,s)}function Ey(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=ku(x0):r=y0,t.setTextureCube(e||r,s)}function Ty(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||v0,s)}function wy(n){switch(n){case 5126:return ly;case 35664:return cy;case 35665:return uy;case 35666:return hy;case 35674:return dy;case 35675:return fy;case 35676:return py;case 5124:case 35670:return my;case 35667:case 35671:return gy;case 35668:case 35672:return xy;case 35669:case 35673:return vy;case 5125:return _y;case 36294:return yy;case 36295:return My;case 36296:return by;case 35678:case 36198:case 36298:case 36306:case 35682:return Sy;case 35679:case 36299:case 36307:return Ay;case 35680:case 36300:case 36308:case 36293:return Ey;case 36289:case 36303:case 36311:case 36292:return Ty}}function Cy(n,e){n.uniform1fv(this.addr,e)}function Fy(n,e){let t=Da(e,this.size,2);n.uniform2fv(this.addr,t)}function Ry(n,e){let t=Da(e,this.size,3);n.uniform3fv(this.addr,t)}function Iy(n,e){let t=Da(e,this.size,4);n.uniform4fv(this.addr,t)}function Py(n,e){let t=Da(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Ly(n,e){let t=Da(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Dy(n,e){let t=Da(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Ny(n,e){n.uniform1iv(this.addr,e)}function Uy(n,e){n.uniform2iv(this.addr,e)}function By(n,e){n.uniform3iv(this.addr,e)}function Oy(n,e){n.uniform4iv(this.addr,e)}function zy(n,e){n.uniform1uiv(this.addr,e)}function ky(n,e){n.uniform2uiv(this.addr,e)}function Gy(n,e){n.uniform3uiv(this.addr,e)}function Vy(n,e){n.uniform4uiv(this.addr,e)}function Hy(n,e,t){let i=this.cache,s=e.length,r=zu(t,s);Ln(i,r)||(n.uniform1iv(this.addr,r),Dn(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=ku(g0):a=m0;for(let l=0;l!==s;++l)t.setTexture2D(e[l]||a,r[l])}function Wy(n,e,t){let i=this.cache,s=e.length,r=zu(t,s);Ln(i,r)||(n.uniform1iv(this.addr,r),Dn(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||_0,r[a])}function Xy(n,e,t){let i=this.cache,s=e.length,r=zu(t,s);Ln(i,r)||(n.uniform1iv(this.addr,r),Dn(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=ku(x0):a=y0;for(let l=0;l!==s;++l)t.setTextureCube(e[l]||a,r[l])}function Yy(n,e,t){let i=this.cache,s=e.length,r=zu(t,s);Ln(i,r)||(n.uniform1iv(this.addr,r),Dn(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||v0,r[a])}function jy(n){switch(n){case 5126:return Cy;case 35664:return Fy;case 35665:return Ry;case 35666:return Iy;case 35674:return Py;case 35675:return Ly;case 35676:return Dy;case 5124:case 35670:return Ny;case 35667:case 35671:return Uy;case 35668:case 35672:return By;case 35669:case 35673:return Oy;case 5125:return zy;case 36294:return ky;case 36295:return Gy;case 36296:return Vy;case 35678:case 36198:case 36298:case 36306:case 35682:return Hy;case 35679:case 36299:case 36307:return Wy;case 35680:case 36300:case 36308:case 36293:return Xy;case 36289:case 36303:case 36311:case 36292:return Yy}}var Xd=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=wy(t.type)}},Yd=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=jy(t.type)}},jd=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let l=s[r];l.setValue(e,t[l.id],i)}}},Vd=/(\w+)(\])?(\[|\.)?/g;function Qm(n,e){n.seq.push(e),n.map[e.id]=e}function qy(n,e,t){let i=n.name,s=i.length;for(Vd.lastIndex=0;;){let r=Vd.exec(i),a=Vd.lastIndex,l=r[1],o=r[2]==="]",c=r[3];if(o&&(l=l|0),c===void 0||c==="["&&a+2===s){Qm(t,c===void 0?new Xd(l,n,e):new Yd(l,n,e));break}else{let h=t.map[l];h===void 0&&(h=new jd(l),Qm(t,h)),t=h}}}var Ra=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let l=e.getActiveUniform(t,a),o=e.getUniformLocation(t,l.name);qy(l,o,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){let l=t[r],o=i[l.id];o.needsUpdate!==!1&&l.setValue(e,o.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&i.push(a)}return i}};function e0(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var Zy=37297,Jy=0;function $y(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let l=a+1;i.push(`${l===e?">":" "} ${l}: ${t[a]}`)}return i.join(`
`)}var t0=new bt;function Ky(n){Nt._getMatrix(t0,Nt.workingColorSpace,n);let e=`mat3( ${t0.elements.map(t=>t.toFixed(4))} )`;switch(Nt.getTransfer(n)){case xo:return[e,"LinearTransferOETF"];case Yt:return[e,"sRGBTransferOETF"];default:return vt("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function n0(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let l=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+$y(n.getShaderSource(e),l)}else return r}function Qy(n,e){let t=Ky(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var eM={[dd]:"Linear",[fd]:"Reinhard",[pd]:"Cineon",[md]:"ACESFilmic",[xd]:"AgX",[Hr]:"Neutral",[gd]:"Custom"};function tM(n,e){let t=eM[e];return t===void 0?(vt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Uu=new H;function nM(){Nt.getLuminanceCoefficients(Uu);let n=Uu.x.toFixed(4),e=Uu.y.toFixed(4),t=Uu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function iM(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(jo).join(`
`)}function sM(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function rM(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),a=r.name,l=1;r.type===n.FLOAT_MAT2&&(l=2),r.type===n.FLOAT_MAT3&&(l=3),r.type===n.FLOAT_MAT4&&(l=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:l}}return t}function jo(n){return n!==""}function i0(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function s0(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var aM=/^[ \t]*#include +<([\w\d./]+)>/gm;function qd(n){return n.replace(aM,oM)}function oM(n,e){let t=Ct[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return qd(t)}var lM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function r0(n){return n.replace(lM,cM)}function cM(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function a0(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var uM={[kr]:"SHADOWMAP_TYPE_PCF",[wa]:"SHADOWMAP_TYPE_VSM"};function hM(n){return uM[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var dM={[pr]:"ENVMAP_MODE_REFRACTION"};function fM(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":dM[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var pM={[hd]:"ENVMAP_BLENDING_MULTIPLY",[Am]:"ENVMAP_BLENDING_MIX",[Em]:"ENVMAP_BLENDING_ADD"};function mM(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":pM[n.combine]||"ENVMAP_BLENDING_NONE"}function gM(n,e,t,i){let s=n.getContext(),r=t.defines,a=t.vertexShader,l=t.fragmentShader,o=hM(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=fM(t),h=mM(t),d=iM(t),g=sM(r),p=s.createProgram(),M,x,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(M=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(jo).join(`
`),M.length>0&&(M+=`
`),x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(jo).join(`
`),x.length>0&&(x+=`
`)):(M=[a0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+o:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(jo).join(`
`),x=[a0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+o:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==vs?"#define TONE_MAPPING":"",t.toneMapping!==vs?Ct.tonemapping_pars_fragment:"",t.toneMapping!==vs?tM("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ct.colorspace_pars_fragment,Qy("linearToOutputTexel",t.outputColorSpace),nM(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(jo).join(`
`)),a=qd(a),a=i0(a,t),a=s0(a,t),l=qd(l),l=i0(l,t),l=s0(l,t),a=r0(a),l=r0(l),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,M=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,x=["#define varying in",t.glslVersion===Fd?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Fd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);let b=_+M+a,I=_+x+l,F=e0(s,s.VERTEX_SHADER,b),E=e0(s,s.FRAGMENT_SHADER,I);s.attachShader(p,F),s.attachShader(p,E),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function S(D){if(n.debug.checkShaderErrors){let W=s.getProgramInfoLog(p)||"",Z=s.getShaderInfoLog(F)||"",X=s.getShaderInfoLog(E)||"",K=W.trim(),ne=Z.trim(),le=X.trim(),ie=!0,he=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(ie=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,p,F,E);else{let re=n0(s,F,"vertex"),me=n0(s,E,"fragment");xt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+K+`
`+re+`
`+me)}else K!==""?vt("WebGLProgram: Program Info Log:",K):(ne===""||le==="")&&(he=!1);he&&(D.diagnostics={runnable:ie,programLog:K,vertexShader:{log:ne,prefix:M},fragmentShader:{log:le,prefix:x}})}s.deleteShader(F),s.deleteShader(E),v=new Ra(s,p),C=rM(s,p)}let v;this.getUniforms=function(){return v===void 0&&S(this),v};let C;this.getAttributes=function(){return C===void 0&&S(this),C};let B=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return B===!1&&(B=s.getProgramParameter(p,Zy)),B},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Jy++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=F,this.fragmentShader=E,this}var xM=0,Zd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Jd(e),t.set(e,i)),i}},Jd=class{constructor(e){this.id=xM++,this.code=e,this.usedTimes=0}};function vM(n){return n===mr||n===Ho||n===Wo}function _M(n,e,t,i,s,r){let a=new yo,l=new Zd,o=new Set,c=[],u=new Map,h=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(v){return o.add(v),v===0?"uv":`uv${v}`}function p(v,C,B,D,W,Z){let X=D.fog,K=W.geometry,ne=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?D.environment:null,le=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,ie=e.get(v.envMap||ne,le),he=d[v.type],re=i.precision;v.precision!==null&&(re=i.getMaxPrecision(v.precision),re!==v.precision&&vt("WebGLProgram.getParameters:",v.precision,"not supported, using",re,"instead."));let me=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,Ue=me!==void 0?me.length:0,Be=0;K.morphAttributes.position!==void 0&&(Be=1),K.morphAttributes.normal!==void 0&&(Be=2),K.morphAttributes.color!==void 0&&(Be=3);let pt,te,we,Xe;if(he){let T=Ms[he];pt=T.vertexShader,te=T.fragmentShader}else{pt=v.vertexShader,te=v.fragmentShader;let T=l.getVertexShaderStage(v),w=l.getFragmentShaderStage(v);l.update(v,T,w),we=T.id,Xe=w.id}let nt=n.getRenderTarget(),De=n.state.buffers.depth.getReversed(),_t=W.isInstancedMesh===!0,mn=W.isBatchedMesh===!0,it=!!v.map,kt=!!v.matcap,nn=!!ie,Lt=nn&&ie.isPMREMTexture===!0,Rn=!!v.aoMap,sn=!!v.lightMap,Qn=!!v.bumpMap&&v.wireframe===!1,Gt=!!v.normalMap,Yn=!!v.displacementMap,Cn=!!v.emissiveMap,Hn=!!v.metalnessMap,jn=!!v.roughnessMap,Wn=v.anisotropy>0,j=v.clearcoat>0,Xn=v.diffuseRoughness>0,qt=v.dispersion>0,Zt=v.retroreflectivity>0,Ie=v.iridescence>0,Sn=v.sheen>0,rt=v.transmission>0,mt=Wn&&!!v.anisotropyMap,N=j&&!!v.clearcoatMap,R=j&&!!v.clearcoatNormalMap,$=j&&!!v.clearcoatRoughnessMap,ve=Xn&&!!v.diffuseRoughnessMap,ue=Ie&&!!v.iridescenceMap,Te=Ie&&!!v.iridescenceThicknessMap,Ce=Sn&&!!v.sheenColorMap,oe=Sn&&!!v.sheenRoughnessMap,ce=!!v.specularMap,Fe=!!v.specularColorMap,Ye=!!v.specularIntensityMap,G=rt&&!!v.transmissionMap,se=rt&&!!v.thicknessMap,xe=!!v.gradientMap,be=!!v.alphaMap,Pe=v.alphaTest>0,Ne=!!v.alphaHash,ot=!!v.extensions,fe=vs;v.toneMapped&&(nt===null||nt.isXRRenderTarget===!0)&&(fe=n.toneMapping);let Tt=Lt?ie.isCompressedCubeTexture?ie.image[0].mipmaps:ie.mipmaps:null,y={shaderID:he,shaderType:v.type,shaderName:v.name,vertexShader:pt,fragmentShader:te,defines:v.defines,customVertexShaderID:we,customFragmentShaderID:Xe,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:re,batching:mn,batchingColor:mn&&W._colorsTexture!==null,instancing:_t,instancingColor:_t&&W.instanceColor!==null,instancingMorph:_t&&W.morphTexture!==null,outputColorSpace:nt===null?n.outputColorSpace:nt.isXRRenderTarget===!0?nt.texture.colorSpace:Nt.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:it,matcap:kt,envMap:nn,envMapMode:nn&&ie.mapping,envMapPMREM:Lt,envMapMaxLod:Lt?Tt.length-1:null,envMapSize:Lt?Tt[0].width:null,aoMap:Rn,lightMap:sn,bumpMap:Qn,normalMap:Gt,displacementMap:Yn,emissiveMap:Cn,normalMapObjectSpace:Gt&&v.normalMapType===Cm,normalMapTangentSpace:Gt&&v.normalMapType===Lu,packedNormalMap:Gt&&v.normalMapType===Lu&&vM(v.normalMap.format),metalnessMap:Hn,roughnessMap:jn,anisotropy:Wn,anisotropyMap:mt,clearcoat:j,clearcoatMap:N,clearcoatNormalMap:R,clearcoatRoughnessMap:$,diffuseRoughness:Xn,diffuseRoughnessMap:ve,dispersion:qt,retroreflection:Zt,iridescence:Ie,iridescenceMap:ue,iridescenceThicknessMap:Te,sheen:Sn,sheenColorMap:Ce,sheenRoughnessMap:oe,specularMap:ce,specularColorMap:Fe,specularIntensityMap:Ye,transmission:rt,transmissionMap:G,thicknessMap:se,gradientMap:xe,opaque:v.transparent===!1&&v.blending===Ca&&v.alphaToCoverage===!1,alphaMap:be,alphaTest:Pe,alphaHash:Ne,combine:v.combine,mapUv:it&&g(v.map.channel),aoMapUv:Rn&&g(v.aoMap.channel),lightMapUv:sn&&g(v.lightMap.channel),bumpMapUv:Qn&&g(v.bumpMap.channel),normalMapUv:Gt&&g(v.normalMap.channel),displacementMapUv:Yn&&g(v.displacementMap.channel),emissiveMapUv:Cn&&g(v.emissiveMap.channel),metalnessMapUv:Hn&&g(v.metalnessMap.channel),roughnessMapUv:jn&&g(v.roughnessMap.channel),anisotropyMapUv:mt&&g(v.anisotropyMap.channel),clearcoatMapUv:N&&g(v.clearcoatMap.channel),clearcoatNormalMapUv:R&&g(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:$&&g(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ve&&g(v.diffuseRoughnessMap.channel),iridescenceMapUv:ue&&g(v.iridescenceMap.channel),iridescenceThicknessMapUv:Te&&g(v.iridescenceThicknessMap.channel),sheenColorMapUv:Ce&&g(v.sheenColorMap.channel),sheenRoughnessMapUv:oe&&g(v.sheenRoughnessMap.channel),specularMapUv:ce&&g(v.specularMap.channel),specularColorMapUv:Fe&&g(v.specularColorMap.channel),specularIntensityMapUv:Ye&&g(v.specularIntensityMap.channel),transmissionMapUv:G&&g(v.transmissionMap.channel),thicknessMapUv:se&&g(v.thicknessMap.channel),alphaMapUv:be&&g(v.alphaMap.channel),vertexTangents:!!K.attributes.tangent&&(Gt||Wn),vertexNormals:!!K.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,pointsUvs:W.isPoints===!0&&!!K.attributes.uv&&(it||be),fog:!!X,useFog:v.fog===!0,fogExp2:!!X&&X.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||K.attributes.normal===void 0&&Gt===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:De,skinning:W.isSkinnedMesh===!0,hasPositionAttribute:K.attributes.position!==void 0,morphTargets:K.morphAttributes.position!==void 0,morphNormals:K.morphAttributes.normal!==void 0,morphColors:K.morphAttributes.color!==void 0,morphTargetsCount:Ue,morphTextureStride:Be,numSunLights:C.sun.length,numDirLights:C.directional.length,numPointLights:C.point.length,numSpotLights:C.spot.length,numSpotLightMaps:C.spotLightMap.length,numRectAreaLights:C.rectArea.length,numHemiLights:C.hemi.length,numSunLightShadows:C.sunShadowMap.length,numDirLightShadows:C.directionalShadowMap.length,numPointLightShadows:C.pointShadowMap.length,numSpotLightShadows:C.spotShadowMap.length,numSpotLightShadowsWithMaps:C.numSpotLightShadowsWithMaps,numLightProbeGrids:Z.filter(T=>T.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:n.shadowMap.enabled&&B.length>0,shadowMapType:n.shadowMap.type,toneMapping:fe,decodeVideoTexture:it&&v.map.isVideoTexture===!0&&Nt.getTransfer(v.map.colorSpace)===Yt,decodeVideoTextureEmissive:Cn&&v.emissiveMap.isVideoTexture===!0&&Nt.getTransfer(v.emissiveMap.colorSpace)===Yt,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===xs,flipSided:v.side===zn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:ot&&v.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ot&&v.extensions.multiDraw===!0||mn)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return y.vertexUv1s=o.has(1),y.vertexUv2s=o.has(2),y.vertexUv3s=o.has(3),o.clear(),y}function M(v){let C=[];if(v.shaderID?C.push(v.shaderID):(C.push(v.customVertexShaderID),C.push(v.customFragmentShaderID)),v.defines!==void 0)for(let B in v.defines)C.push(B),C.push(v.defines[B]);return v.isRawShaderMaterial===!1&&(x(C,v),_(C,v)),C.push(v.customProgramCacheKey),C.join()}function x(v,C){v.push(C.precision),v.push(C.outputColorSpace),v.push(C.envMapMode),v.push(C.envMapPMREM),v.push(C.envMapMaxLod),v.push(C.envMapSize),v.push(C.mapUv),v.push(C.alphaMapUv),v.push(C.lightMapUv),v.push(C.aoMapUv),v.push(C.bumpMapUv),v.push(C.normalMapUv),v.push(C.displacementMapUv),v.push(C.emissiveMapUv),v.push(C.metalnessMapUv),v.push(C.roughnessMapUv),v.push(C.anisotropyMapUv),v.push(C.clearcoatMapUv),v.push(C.clearcoatNormalMapUv),v.push(C.clearcoatRoughnessMapUv),v.push(C.diffuseRoughnessMapUv),v.push(C.iridescenceMapUv),v.push(C.iridescenceThicknessMapUv),v.push(C.sheenColorMapUv),v.push(C.sheenRoughnessMapUv),v.push(C.specularMapUv),v.push(C.specularColorMapUv),v.push(C.specularIntensityMapUv),v.push(C.transmissionMapUv),v.push(C.thicknessMapUv),v.push(C.combine),v.push(C.fogExp2),v.push(C.sizeAttenuation),v.push(C.morphTargetsCount),v.push(C.numSunLights),v.push(C.numDirLights),v.push(C.numPointLights),v.push(C.numSpotLights),v.push(C.numSpotLightMaps),v.push(C.numHemiLights),v.push(C.numRectAreaLights),v.push(C.numSunLightShadows),v.push(C.numDirLightShadows),v.push(C.numPointLightShadows),v.push(C.numSpotLightShadows),v.push(C.numSpotLightShadowsWithMaps),v.push(C.numLightProbeGrids),v.push(C.shadowMapType),v.push(C.toneMapping),v.push(C.numClippingPlanes),v.push(C.numClipIntersection),v.push(C.depthPacking)}function _(v,C){a.disableAll(),C.instancing&&a.enable(0),C.instancingColor&&a.enable(1),C.instancingMorph&&a.enable(2),C.matcap&&a.enable(3),C.envMap&&a.enable(4),C.normalMapObjectSpace&&a.enable(5),C.normalMapTangentSpace&&a.enable(6),C.clearcoat&&a.enable(7),C.iridescence&&a.enable(8),C.alphaTest&&a.enable(9),C.vertexColors&&a.enable(10),C.vertexAlphas&&a.enable(11),C.vertexUv1s&&a.enable(12),C.vertexUv2s&&a.enable(13),C.vertexUv3s&&a.enable(14),C.vertexTangents&&a.enable(15),C.anisotropy&&a.enable(16),C.alphaHash&&a.enable(17),C.batching&&a.enable(18),C.dispersion&&a.enable(19),C.retroreflection&&a.enable(24),C.diffuseRoughness&&a.enable(25),C.batchingColor&&a.enable(20),C.gradientMap&&a.enable(21),C.packedNormalMap&&a.enable(22),C.vertexNormals&&a.enable(23),v.push(a.mask),a.disableAll(),C.fog&&a.enable(0),C.useFog&&a.enable(1),C.flatShading&&a.enable(2),C.logarithmicDepthBuffer&&a.enable(3),C.reversedDepthBuffer&&a.enable(4),C.skinning&&a.enable(5),C.morphTargets&&a.enable(6),C.morphNormals&&a.enable(7),C.morphColors&&a.enable(8),C.premultipliedAlpha&&a.enable(9),C.shadowMapEnabled&&a.enable(10),C.doubleSided&&a.enable(11),C.flipSided&&a.enable(12),C.useDepthPacking&&a.enable(13),C.dithering&&a.enable(14),C.transmission&&a.enable(15),C.sheen&&a.enable(16),C.opaque&&a.enable(17),C.pointsUvs&&a.enable(18),C.decodeVideoTexture&&a.enable(19),C.decodeVideoTextureEmissive&&a.enable(20),C.alphaToCoverage&&a.enable(21),C.numLightProbeGrids>0&&a.enable(22),C.hasPositionAttribute&&a.enable(23),v.push(a.mask)}function b(v){let C=d[v.type],B;if(C){let D=Ms[C];B=Gm.clone(D.uniforms)}else B=v.uniforms;return B}function I(v,C){let B=u.get(C);return B!==void 0?++B.usedTimes:(B=new gM(n,C,v,s),c.push(B),u.set(C,B)),B}function F(v){if(--v.usedTimes===0){let C=c.indexOf(v);c[C]=c[c.length-1],c.pop(),u.delete(v.cacheKey),v.destroy()}}function E(v){l.remove(v)}function S(){l.dispose()}return{getParameters:p,getProgramCacheKey:M,getUniforms:b,acquireProgram:I,releaseProgram:F,releaseShaderCache:E,programs:c,dispose:S}}function yM(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let l=n.get(a);return l===void 0&&(l={},n.set(a,l)),l}function i(a){n.delete(a)}function s(a,l,o){n.get(a)[l]=o}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function MM(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function o0(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function l0(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(d){let g=0;return d.isInstancedMesh&&(g+=2),d.isSkinnedMesh&&(g+=1),g}function l(d,g,p,M,x,_){let b=n[e];return b===void 0?(b={id:d.id,object:d,geometry:g,material:p,materialVariant:a(d),groupOrder:M,renderOrder:d.renderOrder,z:x,group:_},n[e]=b):(b.id=d.id,b.object=d,b.geometry=g,b.material=p,b.materialVariant=a(d),b.groupOrder=M,b.renderOrder=d.renderOrder,b.z=x,b.group=_),e++,b}function o(d,g,p,M,x,_,b){b.reversedDepth===!0&&(x=-x);let I=l(d,g,p,M,x,_);p.transmission>0?i.push(I):p.transparent===!0?s.push(I):t.push(I)}function c(d,g,p,M,x,_){let b=l(d,g,p,M,x,_);p.transmission>0?i.unshift(b):p.transparent===!0?s.unshift(b):t.unshift(b)}function u(d,g){t.length>1&&t.sort(d||MM),i.length>1&&i.sort(g||o0),s.length>1&&s.sort(g||o0)}function h(){for(let d=e,g=n.length;d<g;d++){let p=n[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:o,unshift:c,finish:h,sort:u}}function bM(){let n=new WeakMap;function e(i,s){let r=n.get(i),a;return r===void 0?(a=new l0,n.set(i,[a])):s>=r.length?(a=new l0,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function SM(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new H,color:new et};break;case"SpotLight":t={position:new H,direction:new H,color:new et,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new H,color:new et,distance:0,decay:0};break;case"HemisphereLight":t={direction:new H,skyColor:new et,groundColor:new et};break;case"RectAreaLight":t={color:new et,position:new H,halfWidth:new H,halfHeight:new H};break}return n[e.id]=t,t}}}function AM(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qe,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var EM=0;function TM(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function wM(n){let e=new SM,t=AM(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new H,r=new zt,a=new zt;function l(c){let u=0,h=0,d=0,g=0,p=0,M=0,x=0,_=0,b=0,I=0,F=0,E=0,S=0,v=0,C=0,B=0;c.sort(TM);for(let W=0,Z=c.length;W<Z;W++){let X=c[W],K=X.color,ne=X.intensity,le=X.distance,ie=null;if(X.shadow&&X.shadow.map&&(X.shadow.map.texture.format===mr?ie=X.shadow.map.texture:ie=X.shadow.map.depthTexture||X.shadow.map.texture),X.isAmbientLight)u+=K.r*ne,h+=K.g*ne,d+=K.b*ne;else if(X.isSunLight){let he=e.get(X);if(he.color.copy(X.color).multiplyScalar(X.intensity),X.castShadow){let re=X.shadow,me=t.get(X);me.shadowIntensity=re.intensity,me.shadowBias=re.bias,me.shadowNormalBias=re.normalBias,me.shadowRadius=re.radius,me.shadowMapSize.copy(re.mapSize).multiply(re.getFrameExtents()),i.sunShadow[p]=me,i.sunShadowMap[p]=ie;let Ue=re.getViewportCount();for(let Be=0;Be<Ue;Be++)i.sunShadowMatrix[M+Be]=re.getMatrix(Be),i.sunShadowCascade[M+Be]=re._cascadeData[Be];M+=Ue,p++}i.sun[g]=he,g++}else if(X.isDirectionalLight){let he=e.get(X);if(he.color.copy(X.color).multiplyScalar(X.intensity),X.castShadow){let re=X.shadow,me=t.get(X);me.shadowIntensity=re.intensity,me.shadowBias=re.bias,me.shadowNormalBias=re.normalBias,me.shadowRadius=re.radius,me.shadowMapSize=re.mapSize,i.directionalShadow[x]=me,i.directionalShadowMap[x]=ie,i.directionalShadowMatrix[x]=X.shadow.matrix,E++}i.directional[x]=he,x++}else if(X.isSpotLight){let he=e.get(X);he.position.setFromMatrixPosition(X.matrixWorld),he.color.copy(K).multiplyScalar(ne),he.distance=le,he.coneCos=Math.cos(X.angle),he.penumbraCos=Math.cos(X.angle*(1-X.penumbra)),he.decay=X.decay,i.spot[b]=he;let re=X.shadow;if(X.map&&(i.spotLightMap[C]=X.map,C++,re.updateMatrices(X),X.castShadow&&B++),i.spotLightMatrix[b]=re.matrix,X.castShadow){let me=t.get(X);me.shadowIntensity=re.intensity,me.shadowBias=re.bias,me.shadowNormalBias=re.normalBias,me.shadowRadius=re.radius,me.shadowMapSize=re.mapSize,i.spotShadow[b]=me,i.spotShadowMap[b]=ie,v++}b++}else if(X.isRectAreaLight){let he=e.get(X);he.color.copy(K).multiplyScalar(ne),he.halfWidth.set(X.width*.5,0,0),he.halfHeight.set(0,X.height*.5,0),i.rectArea[I]=he,I++}else if(X.isPointLight){let he=e.get(X);if(he.color.copy(X.color).multiplyScalar(X.intensity),he.distance=X.distance,he.decay=X.decay,X.castShadow){let re=X.shadow,me=t.get(X);me.shadowIntensity=re.intensity,me.shadowBias=re.bias,me.shadowNormalBias=re.normalBias,me.shadowRadius=re.radius,me.shadowMapSize=re.mapSize,me.shadowCameraNear=re.camera.near,me.shadowCameraFar=re.camera.far,i.pointShadow[_]=me,i.pointShadowMap[_]=ie,i.pointShadowMatrix[_]=X.shadow.matrix,S++}i.point[_]=he,_++}else if(X.isHemisphereLight){let he=e.get(X);he.skyColor.copy(X.color).multiplyScalar(ne),he.groundColor.copy(X.groundColor).multiplyScalar(ne),i.hemi[F]=he,F++}}I>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Oe.LTC_FLOAT_1,i.rectAreaLTC2=Oe.LTC_FLOAT_2):(i.rectAreaLTC1=Oe.LTC_HALF_1,i.rectAreaLTC2=Oe.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=d;let D=i.hash;(D.sunLength!==g||D.directionalLength!==x||D.pointLength!==_||D.spotLength!==b||D.rectAreaLength!==I||D.hemiLength!==F||D.numSunShadows!==p||D.numDirectionalShadows!==E||D.numPointShadows!==S||D.numSpotShadows!==v||D.numSpotMaps!==C)&&(i.sun.length=g,i.directional.length=x,i.spot.length=b,i.rectArea.length=I,i.point.length=_,i.hemi.length=F,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=M,i.sunShadowCascade.length=M,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.directionalShadowMatrix.length=E,i.pointShadow.length=S,i.pointShadowMap.length=S,i.pointShadowMatrix.length=S,i.spotShadow.length=v,i.spotShadowMap.length=v,i.spotLightMatrix.length=v+C-B,i.spotLightMap.length=C,i.numSpotLightShadowsWithMaps=B,D.sunLength=g,D.directionalLength=x,D.pointLength=_,D.spotLength=b,D.rectAreaLength=I,D.hemiLength=F,D.numSunShadows=p,D.numDirectionalShadows=E,D.numPointShadows=S,D.numSpotShadows=v,D.numSpotMaps=C,i.version=EM++)}function o(c,u){let h=0,d=0,g=0,p=0,M=0,x=0,_=u.matrixWorldInverse;for(let b=0,I=c.length;b<I;b++){let F=c[b];if(F.isSunLight){let E=i.sun[h];E.direction.setFromMatrixPosition(F.matrixWorld),E.direction.transformDirection(_),h++}else if(F.isDirectionalLight){let E=i.directional[d];E.direction.setFromMatrixPosition(F.matrixWorld),s.setFromMatrixPosition(F.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(_),d++}else if(F.isSpotLight){let E=i.spot[p];E.position.setFromMatrixPosition(F.matrixWorld),E.position.applyMatrix4(_),E.direction.setFromMatrixPosition(F.matrixWorld),s.setFromMatrixPosition(F.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(_),p++}else if(F.isRectAreaLight){let E=i.rectArea[M];E.position.setFromMatrixPosition(F.matrixWorld),E.position.applyMatrix4(_),a.identity(),r.copy(F.matrixWorld),r.premultiply(_),a.extractRotation(r),E.halfWidth.set(F.width*.5,0,0),E.halfHeight.set(0,F.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),M++}else if(F.isPointLight){let E=i.point[g];E.position.setFromMatrixPosition(F.matrixWorld),E.position.applyMatrix4(_),g++}else if(F.isHemisphereLight){let E=i.hemi[x];E.direction.setFromMatrixPosition(F.matrixWorld),E.direction.transformDirection(_),x++}}}return{setup:l,setupView:o,state:i}}function c0(n){let e=new wM(n),t=[],i=[],s=[];function r(h){u.camera=h,t.length=0,i.length=0,s.length=0}function a(h){h.isLightProbeGrid?s.push(h):t.push(h)}function l(h){i.push(h)}function o(){e.setup(t),s.sort((h,d)=>h.priority-d.priority||h.id-d.id)}function c(h){e.setupView(t,h)}let u={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:o,setupLightsView:c,pushLight:a,pushShadow:l}}function CM(n){let e=new WeakMap;function t(s,r=0){let a=e.get(s),l;return a===void 0?(l=new c0(n),e.set(s,[l])):r>=a.length?(l=new c0(n),a.push(l)):l=a[r],l}function i(){e=new WeakMap}return{get:t,dispose:i}}var FM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,RM=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,IM=[new H(1,0,0),new H(-1,0,0),new H(0,1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1)],PM=[new H(0,-1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1),new H(0,-1,0),new H(0,-1,0)],u0=new zt,Yo=new H,Hd=new H;function LM(n,e,t){let i=new rr,s=new qe,r=new qe,a=new Kt,l=new Dc,o=new Nc,c={},u=t.maxTextureSize,h={[fr]:zn,[zn]:fr,[xs]:xs},d=new ci({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new qe},radius:{value:4}},vertexShader:FM,fragmentShader:RM}),g=d.clone();g.defines.HORIZONTAL_PASS=1;let p=new An;p.setAttribute("position",new gn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let M=new Bt(p,d),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=kr;let _=this.type;this.render=function(S,v,C){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||S.length===0)return;this.type===rm&&(vt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=kr);let B=n.getRenderTarget(),D=n.getActiveCubeFace(),W=n.getActiveMipmapLevel(),Z=n.state;Z.setBlending(Gr),Z.buffers.depth.getReversed()===!0?Z.buffers.color.setClear(0,0,0,0):Z.buffers.color.setClear(1,1,1,1),Z.buffers.depth.setTest(!0),Z.setScissorTest(!1);let X=_!==this.type;X&&v.traverse(function(K){K.material&&(Array.isArray(K.material)?K.material.forEach(ne=>ne.needsUpdate=!0):K.material.needsUpdate=!0)});for(let K=0,ne=S.length;K<ne;K++){let le=S[K],ie=le.shadow;if(ie===void 0){vt("WebGLShadowMap:",le,"has no shadow.");continue}if(ie.autoUpdate===!1&&ie.needsUpdate===!1)continue;s.copy(ie.mapSize);let he=ie.getFrameExtents();s.multiply(he),r.copy(ie.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/he.x),s.x=r.x*he.x,ie.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/he.y),s.y=r.y*he.y,ie.mapSize.y=r.y));let re=n.state.buffers.depth.getReversed();if(ie.camera._reversedDepth=re,ie.map===null||X===!0){if(ie.map!==null&&(ie.map.depthTexture!==null&&(ie.map.depthTexture.dispose(),ie.map.depthTexture=null),ie.map.dispose()),this.type===wa){if(le.isPointLight){vt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}ie.map=new _i(s.x,s.y,{format:mr,type:Qi,minFilter:ei,magFilter:ei,generateMipmaps:!1}),ie.map.texture.name=le.name+".shadowMap",ie.map.depthTexture=new Os(s.x,s.y,ni),ie.map.depthTexture.name=le.name+".shadowMapDepth",ie.map.depthTexture.format=fs,ie.map.depthTexture.compareFunction=null,ie.map.depthTexture.minFilter=xn,ie.map.depthTexture.magFilter=xn}else le.isPointLight?(ie.map=new qo(s.x),ie.map.depthTexture=new To(s.x,Ki)):(ie.map=new _i(s.x,s.y),ie.map.depthTexture=new Os(s.x,s.y,Ki)),ie.map.depthTexture.name=le.name+".shadowMap",ie.map.depthTexture.format=fs,this.type===kr?(ie.map.depthTexture.compareFunction=re?wd:Td,ie.map.depthTexture.minFilter=ei,ie.map.depthTexture.magFilter=ei):(ie.map.depthTexture.compareFunction=null,ie.map.depthTexture.minFilter=xn,ie.map.depthTexture.magFilter=xn);ie.camera.updateProjectionMatrix()}ie.map.isWebGLCubeRenderTarget!==!0&&(ie.map.width!==s.x||ie.map.height!==s.y)&&ie.map.setSize(s.x,s.y);let me=ie.map.isWebGLCubeRenderTarget?6:ie.getViewportCount();le.isPointLight!==!0&&ie.updateMatrices(le,C);let Ue=(ie.camera.layers.mask&4294967294)!==0?ie.camera.layers:C.layers;for(let Be=0;Be<me;Be++){let pt=ie.getCamera(Be);if(le.isPointLight){let te=ie.camera,we=ie.matrix,Xe=le.distance||te.far;Xe!==te.far&&(te.far=Xe,te.updateProjectionMatrix()),Yo.setFromMatrixPosition(le.matrixWorld),te.position.copy(Yo),Hd.copy(te.position),Hd.add(IM[Be]),te.up.copy(PM[Be]),te.lookAt(Hd),te.updateMatrixWorld(),we.makeTranslation(-Yo.x,-Yo.y,-Yo.z),u0.multiplyMatrices(te.projectionMatrix,te.matrixWorldInverse),ie._frustum.setFromProjectionMatrix(u0,te.coordinateSystem,te.reversedDepth)}if(ie.map.isWebGLCubeRenderTarget)n.setRenderTarget(ie.map,Be),n.clear();else{Be===0&&(n.setRenderTarget(ie.map),n.clear());let te=ie.getViewport(Be);a.set(r.x*te.x,r.y*te.y,r.x*te.z,r.y*te.w),Z.viewport(a)}i=ie.getFrustum(Be),F(v,C,pt,le,Ue,this.type)}ie.isPointLightShadow!==!0&&this.type===wa&&b(ie,C),ie.needsUpdate=!1}_=this.type,x.needsUpdate=!1,n.setRenderTarget(B,D,W)};function b(S,v){let C=e.update(M);d.defines.VSM_SAMPLES!==S.blurSamples&&(d.defines.VSM_SAMPLES=S.blurSamples,g.defines.VSM_SAMPLES=S.blurSamples,d.needsUpdate=!0,g.needsUpdate=!0),S.mapPass===null?S.mapPass=new _i(s.x,s.y,{format:mr,type:Qi}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),d.uniforms.shadow_pass.value=S.map.depthTexture,d.uniforms.resolution.value.set(S.map.width,S.map.height),d.uniforms.radius.value=S.radius,n.setRenderTarget(S.mapPass),n.clear(),n.renderBufferDirect(v,null,C,d,M,null),g.uniforms.shadow_pass.value=S.mapPass.texture,g.uniforms.resolution.value.set(S.map.width,S.map.height),g.uniforms.radius.value=S.radius,n.setRenderTarget(S.map),n.clear(),n.renderBufferDirect(v,null,C,g,M,null)}function I(S,v,C,B){let D=null,W=C.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(W!==void 0)D=W;else if(D=C.isPointLight===!0?o:l,n.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let Z=D.uuid,X=v.uuid,K=c[Z];K===void 0&&(K={},c[Z]=K);let ne=K[X];ne===void 0&&(ne=D.clone(),K[X]=ne,v.addEventListener("dispose",E)),D=ne}if(D.visible=v.visible,D.wireframe=v.wireframe,B===wa?D.side=v.shadowSide!==null?v.shadowSide:v.side:D.side=v.shadowSide!==null?v.shadowSide:h[v.side],D.alphaMap=v.alphaMap,D.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,D.map=v.map,D.clipShadows=v.clipShadows,D.clippingPlanes=v.clippingPlanes,D.clipIntersection=v.clipIntersection,D.displacementMap=v.displacementMap,D.displacementScale=v.displacementScale,D.displacementBias=v.displacementBias,D.wireframeLinewidth=v.wireframeLinewidth,D.linewidth=v.linewidth,C.isPointLight===!0&&D.isMeshDistanceMaterial===!0){let Z=n.properties.get(D);Z.light=C}return D}function F(S,v,C,B,D,W){if(S.visible===!1)return;if(S.layers.test(D)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&W===wa)&&(!S.frustumCulled||S.intersectsFrustum(i))){S.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,S.matrixWorld);let K=e.update(S),ne=S.material;if(Array.isArray(ne)){let le=K.groups;for(let ie=0,he=le.length;ie<he;ie++){let re=le[ie],me=ne[re.materialIndex];if(me&&me.visible){let Ue=I(S,me,B,W);S.onBeforeShadow(n,S,v,C,K,Ue,re),n.renderBufferDirect(C,null,K,Ue,S,re),S.onAfterShadow(n,S,v,C,K,Ue,re)}}}else if(ne.visible){let le=I(S,ne,B,W);S.onBeforeShadow(n,S,v,C,K,le,null),n.renderBufferDirect(C,null,K,le,S,null),S.onAfterShadow(n,S,v,C,K,le,null)}}let X=S.children;for(let K=0,ne=X.length;K<ne;K++)F(X[K],v,C,B,D,W)}function E(S){S.target.removeEventListener("dispose",E);for(let C in c){let B=c[C],D=S.target.uuid;D in B&&(B[D].dispose(),delete B[D])}}}function DM(n,e){function t(){let G=!1,se=new Kt,xe=null,be=new Kt(0,0,0,0);return{setMask:function(Pe){xe!==Pe&&!G&&(n.colorMask(Pe,Pe,Pe,Pe),xe=Pe)},setLocked:function(Pe){G=Pe},setClear:function(Pe,Ne,ot,fe,Tt){Tt===!0&&(Pe*=fe,Ne*=fe,ot*=fe),se.set(Pe,Ne,ot,fe),be.equals(se)===!1&&(n.clearColor(Pe,Ne,ot,fe),be.copy(se))},reset:function(){G=!1,xe=null,be.set(-1,0,0,0)}}}function i(){let G=!1,se=!1,xe=null,be=null,Pe=null;return{setReversed:function(Ne){if(se!==Ne){let ot=e.get("EXT_clip_control");Ne?ot.clipControlEXT(ot.LOWER_LEFT_EXT,ot.ZERO_TO_ONE_EXT):ot.clipControlEXT(ot.LOWER_LEFT_EXT,ot.NEGATIVE_ONE_TO_ONE_EXT),se=Ne;let fe=Pe;Pe=null,this.setClear(fe)}},getReversed:function(){return se},setTest:function(Ne){Ne?De(n.DEPTH_TEST):_t(n.DEPTH_TEST)},setMask:function(Ne){xe!==Ne&&!G&&(n.depthMask(Ne),xe=Ne)},setFunc:function(Ne){if(se&&(Ne=zm[Ne]),be!==Ne){switch(Ne){case uc:n.depthFunc(n.NEVER);break;case hc:n.depthFunc(n.ALWAYS);break;case dc:n.depthFunc(n.LESS);break;case _a:n.depthFunc(n.LEQUAL);break;case fc:n.depthFunc(n.EQUAL);break;case pc:n.depthFunc(n.GEQUAL);break;case mc:n.depthFunc(n.GREATER);break;case gc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}be=Ne}},setLocked:function(Ne){G=Ne},setClear:function(Ne){Pe!==Ne&&(Pe=Ne,se&&(Ne=1-Ne),n.clearDepth(Ne))},reset:function(){G=!1,xe=null,be=null,Pe=null,se=!1}}}function s(){let G=!1,se=null,xe=null,be=null,Pe=null,Ne=null,ot=null,fe=null,Tt=null;return{setTest:function(y){G||(y?De(n.STENCIL_TEST):_t(n.STENCIL_TEST))},setMask:function(y){se!==y&&!G&&(n.stencilMask(y),se=y)},setFunc:function(y,T,w){(xe!==y||be!==T||Pe!==w)&&(n.stencilFunc(y,T,w),xe=y,be=T,Pe=w)},setOp:function(y,T,w){(Ne!==y||ot!==T||fe!==w)&&(n.stencilOp(y,T,w),Ne=y,ot=T,fe=w)},setLocked:function(y){G=y},setClear:function(y){Tt!==y&&(n.clearStencil(y),Tt=y)},reset:function(){G=!1,se=null,xe=null,be=null,Pe=null,Ne=null,ot=null,fe=null,Tt=null}}}let r=new t,a=new i,l=new s,o={},c=new WeakMap,u={},h={},d={},g=new WeakMap,p=[],M=null,x=!1,_=null,b=null,I=null,F=null,E=null,S=null,v=null,C=new et(0,0,0),B=0,D=!1,W=null,Z=null,X=null,K=null,ne=null,le=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),ie=!1,he=0,re=n.getParameter(n.VERSION);re.indexOf("WebGL")!==-1?(he=parseFloat(/^WebGL (\d)/.exec(re)[1]),ie=he>=1):re.indexOf("OpenGL ES")!==-1&&(he=parseFloat(/^OpenGL ES (\d)/.exec(re)[1]),ie=he>=2);let me=null,Ue={},Be=n.getParameter(n.SCISSOR_BOX),pt=n.getParameter(n.VIEWPORT),te=new Kt().fromArray(Be),we=new Kt().fromArray(pt);function Xe(G,se,xe,be){let Pe=new Uint8Array(4),Ne=n.createTexture();n.bindTexture(G,Ne),n.texParameteri(G,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(G,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let ot=0;ot<xe;ot++)G===n.TEXTURE_3D||G===n.TEXTURE_2D_ARRAY?n.texImage3D(se,0,n.RGBA,1,1,be,0,n.RGBA,n.UNSIGNED_BYTE,Pe):n.texImage2D(se+ot,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Pe);return Ne}let nt={};nt[n.TEXTURE_2D]=Xe(n.TEXTURE_2D,n.TEXTURE_2D,1),nt[n.TEXTURE_CUBE_MAP]=Xe(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),nt[n.TEXTURE_2D_ARRAY]=Xe(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),nt[n.TEXTURE_3D]=Xe(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),l.setClear(0),De(n.DEPTH_TEST),a.setFunc(_a),Gt(!1),Yn(ad),De(n.CULL_FACE),sn(Gr);function De(G){u[G]!==!0&&(n.enable(G),u[G]=!0)}function _t(G){u[G]!==!1&&(n.disable(G),u[G]=!1)}function mn(G,se){return G===n.FRAMEBUFFER?d[n.DRAW_FRAMEBUFFER]===se&&d[n.READ_FRAMEBUFFER]===se?!1:(n.bindFramebuffer(n.FRAMEBUFFER,se),d[n.DRAW_FRAMEBUFFER]=se,d[n.READ_FRAMEBUFFER]=se,!0):d[G]===se?!1:(n.bindFramebuffer(G,se),d[G]=se,!0)}function it(G){return G===n.FRAMEBUFFER&&(G=n.DRAW_FRAMEBUFFER),d[G]||null}function kt(G,se){let xe=p,be=!1;if(G){xe=g.get(se),xe===void 0&&(xe=[],g.set(se,xe));let Pe=G.textures;if(xe.length!==Pe.length||xe[0]!==n.COLOR_ATTACHMENT0){for(let Ne=0,ot=Pe.length;Ne<ot;Ne++)xe[Ne]=n.COLOR_ATTACHMENT0+Ne;xe.length=Pe.length,be=!0}}else xe[0]!==n.BACK&&(xe[0]=n.BACK,be=!0);be&&n.drawBuffers(xe)}function nn(G){return M!==G?(n.useProgram(G),M=G,!0):!1}let Lt={[Vr]:n.FUNC_ADD,[om]:n.FUNC_SUBTRACT,[lm]:n.FUNC_REVERSE_SUBTRACT};Lt[cm]=n.MIN,Lt[um]=n.MAX;let Rn={[hm]:n.ZERO,[dm]:n.ONE,[fm]:n.SRC_COLOR,[cd]:n.SRC_ALPHA,[_m]:n.SRC_ALPHA_SATURATE,[xm]:n.DST_COLOR,[mm]:n.DST_ALPHA,[pm]:n.ONE_MINUS_SRC_COLOR,[ud]:n.ONE_MINUS_SRC_ALPHA,[vm]:n.ONE_MINUS_DST_COLOR,[gm]:n.ONE_MINUS_DST_ALPHA,[ym]:n.CONSTANT_COLOR,[Mm]:n.ONE_MINUS_CONSTANT_COLOR,[bm]:n.CONSTANT_ALPHA,[Sm]:n.ONE_MINUS_CONSTANT_ALPHA};function sn(G,se,xe,be,Pe,Ne,ot,fe,Tt,y){if(G===Gr){x===!0&&(_t(n.BLEND),x=!1);return}if(x===!1&&(De(n.BLEND),x=!0),G!==am){if(G!==_||y!==D){if((b!==Vr||E!==Vr)&&(n.blendEquation(n.FUNC_ADD),b=Vr,E=Vr),y)switch(G){case Ca:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Uo:n.blendFunc(n.ONE,n.ONE);break;case od:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case ld:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:xt("WebGLState: Invalid blending: ",G);break}else switch(G){case Ca:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Uo:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case od:xt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ld:xt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:xt("WebGLState: Invalid blending: ",G);break}I=null,F=null,S=null,v=null,C.set(0,0,0),B=0,_=G,D=y}return}Pe=Pe||se,Ne=Ne||xe,ot=ot||be,(se!==b||Pe!==E)&&(n.blendEquationSeparate(Lt[se],Lt[Pe]),b=se,E=Pe),(xe!==I||be!==F||Ne!==S||ot!==v)&&(n.blendFuncSeparate(Rn[xe],Rn[be],Rn[Ne],Rn[ot]),I=xe,F=be,S=Ne,v=ot),(fe.equals(C)===!1||Tt!==B)&&(n.blendColor(fe.r,fe.g,fe.b,Tt),C.copy(fe),B=Tt),_=G,D=!1}function Qn(G,se){G.side===xs?_t(n.CULL_FACE):De(n.CULL_FACE);let xe=G.side===zn;se&&(xe=!xe),Gt(xe),G.blending===Ca&&G.transparent===!1?sn(Gr):sn(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),a.setFunc(G.depthFunc),a.setTest(G.depthTest),a.setMask(G.depthWrite),r.setMask(G.colorWrite);let be=G.stencilWrite;l.setTest(be),be&&(l.setMask(G.stencilWriteMask),l.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),l.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),Hn(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?De(n.SAMPLE_ALPHA_TO_COVERAGE):_t(n.SAMPLE_ALPHA_TO_COVERAGE)}function Gt(G){W!==G&&(G?n.frontFace(n.CW):n.frontFace(n.CCW),W=G)}function Yn(G){G!==im?(De(n.CULL_FACE),G!==Z&&(G===ad?n.cullFace(n.BACK):G===sm?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):_t(n.CULL_FACE),Z=G}function Cn(G){G!==X&&(ie&&n.lineWidth(G),X=G)}function Hn(G,se,xe){G?(De(n.POLYGON_OFFSET_FILL),(K!==se||ne!==xe)&&(K=se,ne=xe,a.getReversed()&&(se=-se,xe=-xe),n.polygonOffset(se,xe))):_t(n.POLYGON_OFFSET_FILL)}function jn(G){G?De(n.SCISSOR_TEST):_t(n.SCISSOR_TEST)}function Wn(G){G===void 0&&(G=n.TEXTURE0+le-1),me!==G&&(n.activeTexture(G),me=G)}function j(G,se,xe){xe===void 0&&(me===null?xe=n.TEXTURE0+le-1:xe=me);let be=Ue[xe];be===void 0&&(be={type:void 0,texture:void 0},Ue[xe]=be),(be.type!==G||be.texture!==se)&&(me!==xe&&(n.activeTexture(xe),me=xe),n.bindTexture(G,se||nt[G]),be.type=G,be.texture=se)}function Xn(){let G=Ue[me];G!==void 0&&G.type!==void 0&&(n.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function qt(){try{n.compressedTexImage2D(...arguments)}catch(G){xt("WebGLState:",G)}}function Zt(){try{n.compressedTexImage3D(...arguments)}catch(G){xt("WebGLState:",G)}}function Ie(){try{n.texSubImage2D(...arguments)}catch(G){xt("WebGLState:",G)}}function Sn(){try{n.texSubImage3D(...arguments)}catch(G){xt("WebGLState:",G)}}function rt(){try{n.compressedTexSubImage2D(...arguments)}catch(G){xt("WebGLState:",G)}}function mt(){try{n.compressedTexSubImage3D(...arguments)}catch(G){xt("WebGLState:",G)}}function N(){try{n.texStorage2D(...arguments)}catch(G){xt("WebGLState:",G)}}function R(){try{n.texStorage3D(...arguments)}catch(G){xt("WebGLState:",G)}}function $(){try{n.texImage2D(...arguments)}catch(G){xt("WebGLState:",G)}}function ve(){try{n.texImage3D(...arguments)}catch(G){xt("WebGLState:",G)}}function ue(G){return h[G]!==void 0?h[G]:n.getParameter(G)}function Te(G,se){h[G]!==se&&(n.pixelStorei(G,se),h[G]=se)}function Ce(G){te.equals(G)===!1&&(n.scissor(G.x,G.y,G.z,G.w),te.copy(G))}function oe(G){we.equals(G)===!1&&(n.viewport(G.x,G.y,G.z,G.w),we.copy(G))}function ce(G,se){let xe=c.get(se);xe===void 0&&(xe=new WeakMap,c.set(se,xe));let be=xe.get(G);be===void 0&&(be=n.getUniformBlockIndex(se,G.name),n.uniformBlockBinding(se,be,be),xe.set(G,be))}function Fe(G,se,xe){let Pe=c.get(se).get(G);o[Pe]!==xe&&(n.bindBufferBase(n.UNIFORM_BUFFER,Pe,xe),o[Pe]=xe)}function Ye(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},h={},me=null,Ue={},d={},o={},g=new WeakMap,p=[],M=null,x=!1,_=null,b=null,I=null,F=null,E=null,S=null,v=null,C=new et(0,0,0),B=0,D=!1,W=null,Z=null,X=null,K=null,ne=null,te.set(0,0,n.canvas.width,n.canvas.height),we.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),l.reset()}return{buffers:{color:r,depth:a,stencil:l},enable:De,disable:_t,bindFramebuffer:mn,getBoundFramebuffer:it,drawBuffers:kt,useProgram:nn,setBlending:sn,setMaterial:Qn,setFlipSided:Gt,setCullFace:Yn,setLineWidth:Cn,setPolygonOffset:Hn,setScissorTest:jn,activeTexture:Wn,bindTexture:j,unbindTexture:Xn,compressedTexImage2D:qt,compressedTexImage3D:Zt,texImage2D:$,texImage3D:ve,pixelStorei:Te,getParameter:ue,updateUBOMapping:ce,uniformBlockBinding:Fe,texStorage2D:N,texStorage3D:R,texSubImage2D:Ie,texSubImage3D:Sn,compressedTexSubImage2D:rt,compressedTexSubImage3D:mt,scissor:Ce,viewport:oe,reset:Ye}}function NM(n,e,t,i,s,r,a){let l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,o=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new qe,u=new WeakMap,h=new Set,d,g=new WeakMap,p=new Set,M=new FinalizationRegistry(N=>p.delete(N)),x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(N,R){return x?new OffscreenCanvas(N,R):vo("canvas")}function b(N,R,$){let ve=1,ue=mt(N);if((ue.width>$||ue.height>$)&&(ve=$/Math.max(ue.width,ue.height)),ve<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){let Te=Math.floor(ve*ue.width),Ce=Math.floor(ve*ue.height);d===void 0&&(d=_(Te,Ce));let oe=R?_(Te,Ce):d;return oe.width=Te,oe.height=Ce,oe.getContext("2d").drawImage(N,0,0,Te,Ce),vt("WebGLRenderer: Texture has been resized from ("+ue.width+"x"+ue.height+") to ("+Te+"x"+Ce+")."),oe}else return"data"in N&&vt("WebGLRenderer: Image in DataTexture is too big ("+ue.width+"x"+ue.height+")."),N;return N}function I(N){return N.type===ni&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:N.generateMipmaps}function F(N){n.generateMipmap(N)}function E(N){return N.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?n.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function S(N,R,$,ve,ue,Te=!1){if(N!==null){if(n[N]!==void 0)return n[N];vt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let Ce;ve&&(Ce=e.get("EXT_texture_norm16"),Ce||vt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let oe=R;if(R===n.RED&&($===n.FLOAT&&(oe=n.R32F),$===n.HALF_FLOAT&&(oe=n.R16F),$===n.UNSIGNED_BYTE&&(oe=n.R8),$===n.UNSIGNED_SHORT&&Ce&&(oe=Ce.R16_EXT),$===n.SHORT&&Ce&&(oe=Ce.R16_SNORM_EXT)),R===n.RED_INTEGER&&($===n.UNSIGNED_BYTE&&(oe=n.R8UI),$===n.UNSIGNED_SHORT&&(oe=n.R16UI),$===n.UNSIGNED_INT&&(oe=n.R32UI),$===n.BYTE&&(oe=n.R8I),$===n.SHORT&&(oe=n.R16I),$===n.INT&&(oe=n.R32I)),R===n.RG&&($===n.FLOAT&&(oe=n.RG32F),$===n.HALF_FLOAT&&(oe=n.RG16F),$===n.UNSIGNED_BYTE&&(oe=n.RG8),$===n.UNSIGNED_SHORT&&Ce&&(oe=Ce.RG16_EXT),$===n.SHORT&&Ce&&(oe=Ce.RG16_SNORM_EXT)),R===n.RG_INTEGER&&($===n.UNSIGNED_BYTE&&(oe=n.RG8UI),$===n.UNSIGNED_SHORT&&(oe=n.RG16UI),$===n.UNSIGNED_INT&&(oe=n.RG32UI),$===n.BYTE&&(oe=n.RG8I),$===n.SHORT&&(oe=n.RG16I),$===n.INT&&(oe=n.RG32I)),R===n.RGB_INTEGER&&($===n.UNSIGNED_BYTE&&(oe=n.RGB8UI),$===n.UNSIGNED_SHORT&&(oe=n.RGB16UI),$===n.UNSIGNED_INT&&(oe=n.RGB32UI),$===n.BYTE&&(oe=n.RGB8I),$===n.SHORT&&(oe=n.RGB16I),$===n.INT&&(oe=n.RGB32I)),R===n.RGBA_INTEGER&&($===n.UNSIGNED_BYTE&&(oe=n.RGBA8UI),$===n.UNSIGNED_SHORT&&(oe=n.RGBA16UI),$===n.UNSIGNED_INT&&(oe=n.RGBA32UI),$===n.BYTE&&(oe=n.RGBA8I),$===n.SHORT&&(oe=n.RGBA16I),$===n.INT&&(oe=n.RGBA32I)),R===n.RGB&&($===n.UNSIGNED_SHORT&&Ce&&(oe=Ce.RGB16_EXT),$===n.SHORT&&Ce&&(oe=Ce.RGB16_SNORM_EXT),$===n.UNSIGNED_INT_5_9_9_9_REV&&(oe=n.RGB9_E5),$===n.UNSIGNED_INT_10F_11F_11F_REV&&(oe=n.R11F_G11F_B10F)),R===n.RGBA){let ce=Te?xo:Nt.getTransfer(ue);$===n.FLOAT&&(oe=n.RGBA32F),$===n.HALF_FLOAT&&(oe=n.RGBA16F),$===n.UNSIGNED_BYTE&&(oe=ce===Yt?n.SRGB8_ALPHA8:n.RGBA8),$===n.UNSIGNED_SHORT&&Ce&&(oe=Ce.RGBA16_EXT),$===n.SHORT&&Ce&&(oe=Ce.RGBA16_SNORM_EXT),$===n.UNSIGNED_SHORT_4_4_4_4&&(oe=n.RGBA4),$===n.UNSIGNED_SHORT_5_5_5_1&&(oe=n.RGB5_A1)}return(oe===n.R16F||oe===n.R32F||oe===n.RG16F||oe===n.RG32F||oe===n.RGBA16F||oe===n.RGBA32F)&&e.get("EXT_color_buffer_float"),oe}function v(N,R){let $;return N?R===null||R===Ki||R===Xr?$=n.DEPTH24_STENCIL8:R===ni?$=n.DEPTH32F_STENCIL8:R===Fa&&($=n.DEPTH24_STENCIL8,vt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===Ki||R===Xr?$=n.DEPTH_COMPONENT24:R===ni?$=n.DEPTH_COMPONENT32F:R===Fa&&($=n.DEPTH_COMPONENT16),$}function C(N,R){return I(N)===!0||N.isFramebufferTexture&&N.minFilter!==xn&&N.minFilter!==ei?Math.log2(Math.max(R.width,R.height))+1:N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?R.mipmaps.length:1}function B(N){let R=new WeakRef(N);i.get(N).__ref=R,p.add(R),M.register(N,R,R)}function D(N){let R=i.get(N).__ref;R!==void 0&&(p.delete(R),M.unregister(R))}function W(N){X(N.target)}function Z(N){K(N.target)}function X(N){N.removeEventListener("dispose",W),D(N),le(N),N.isVideoTexture&&u.delete(N),N.isHTMLTexture&&h.delete(N)}function K(N){N.removeEventListener("dispose",Z),D(N),he(N)}function ne(){for(let N of p){let R=N.deref();R!==void 0&&(R.isRenderTarget===!0?K(R):X(R))}p.clear(),h.clear()}function le(N){let R=i.get(N);if(R.__webglInit===void 0)return;let $=N.source,ve=g.get($);if(ve){let ue=ve[R.__cacheKey];ue.usedTimes--,ue.usedTimes===0&&ie(N),Object.keys(ve).length===0&&g.delete($)}i.remove(N)}function ie(N){let R=i.get(N);n.deleteTexture(R.__webglTexture);let $=N.source,ve=g.get($);delete ve[R.__cacheKey],a.memory.textures--}function he(N){let R=i.get(N);R.__depthDisposeCallback&&R.__depthDisposeCallback();let $=N.depthTexture;if($&&$.renderTarget===N&&X($),N.isWebGLCubeRenderTarget)for(let ue=0;ue<6;ue++){if(Array.isArray(R.__webglFramebuffer[ue]))for(let Te=0;Te<R.__webglFramebuffer[ue].length;Te++)n.deleteFramebuffer(R.__webglFramebuffer[ue][Te]);else n.deleteFramebuffer(R.__webglFramebuffer[ue]);R.__webglDepthbuffer&&n.deleteRenderbuffer(R.__webglDepthbuffer[ue])}else{if(Array.isArray(R.__webglFramebuffer))for(let ue=0;ue<R.__webglFramebuffer.length;ue++)n.deleteFramebuffer(R.__webglFramebuffer[ue]);else n.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&n.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&n.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let ue=0;ue<R.__webglColorRenderbuffer.length;ue++)R.__webglColorRenderbuffer[ue]&&n.deleteRenderbuffer(R.__webglColorRenderbuffer[ue]);R.__webglDepthRenderbuffer&&n.deleteRenderbuffer(R.__webglDepthRenderbuffer)}let ve=N.textures;for(let ue=0,Te=ve.length;ue<Te;ue++){let Ce=i.get(ve[ue]);Ce.__webglTexture&&(n.deleteTexture(Ce.__webglTexture),a.memory.textures--),i.remove(ve[ue])}i.remove(N)}let re=0;function me(){re=0}function Ue(){return re}function Be(N){re=N}function pt(){let N=re;return N>=s.maxTextures&&vt("WebGLTextures: Trying to use "+(N+1)+" texture units while this GPU supports only "+s.maxTextures),re+=1,N}function te(N){let R=[];return R.push(N.wrapS),R.push(N.wrapT),R.push(N.wrapR||0),R.push(N.magFilter),R.push(N.minFilter),R.push(N.anisotropy),R.push(N.internalFormat),R.push(N.format),R.push(N.type),R.push(N.generateMipmaps),R.push(N.mipmapsAutoUpdate),R.push(N.premultiplyAlpha),R.push(N.flipY),R.push(N.unpackAlignment),R.push(N.colorSpace),R.join()}function we(N,R){let $=i.get(N);if(N.isVideoTexture&&Sn(N),N.isRenderTargetTexture===!1&&N.isExternalTexture!==!0&&N.version>0&&$.__version!==N.version){let ve=N.image;if(ve===null)vt("WebGLRenderer: Texture marked for update but no image data found.");else if(ve.complete===!1)vt("WebGLRenderer: Texture marked for update but image is incomplete");else{sn($,N,R);return}}else N.isExternalTexture&&($.__webglTexture=N.sourceTexture?N.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,$.__webglTexture,n.TEXTURE0+R)}function Xe(N,R){let $=i.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&$.__version!==N.version){sn($,N,R);return}else N.isExternalTexture&&($.__webglTexture=N.sourceTexture?N.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,$.__webglTexture,n.TEXTURE0+R)}function nt(N,R){let $=i.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&$.__version!==N.version){sn($,N,R);return}t.bindTexture(n.TEXTURE_3D,$.__webglTexture,n.TEXTURE0+R)}function De(N,R){let $=i.get(N);if(N.version>0&&$.__version!==N.version){Qn($,N,R);return}t.bindTexture(n.TEXTURE_CUBE_MAP,$.__webglTexture,n.TEXTURE0+R)}let _t={[xc]:n.REPEAT,[us]:n.CLAMP_TO_EDGE,[vc]:n.MIRRORED_REPEAT},mn={[xn]:n.NEAREST,[Zc]:n.NEAREST_MIPMAP_NEAREST,[_d]:n.NEAREST_MIPMAP_LINEAR,[ei]:n.LINEAR,[Tm]:n.LINEAR_MIPMAP_NEAREST,[Wr]:n.LINEAR_MIPMAP_LINEAR},it={[Rm]:n.NEVER,[Cd]:n.ALWAYS,[Im]:n.LESS,[Td]:n.LEQUAL,[Pm]:n.EQUAL,[wd]:n.GEQUAL,[Lm]:n.GREATER,[Dm]:n.NOTEQUAL};function kt(N,R){let $=R.magFilter,ve=R.minFilter;if(R.type===ni&&R.format!==fs&&R.format!==_s&&e.has("OES_texture_float_linear")===!1&&(($!==xn||ve!==xn&&ve!==Zc)&&hs("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),$=xn,ve=ve!==xn&&ve!==ei&&R.mipmaps.length>0?Zc:xn),n.texParameteri(N,n.TEXTURE_WRAP_S,_t[R.wrapS]),n.texParameteri(N,n.TEXTURE_WRAP_T,_t[R.wrapT]),(N===n.TEXTURE_3D||N===n.TEXTURE_2D_ARRAY)&&n.texParameteri(N,n.TEXTURE_WRAP_R,_t[R.wrapR]),n.texParameteri(N,n.TEXTURE_MAG_FILTER,mn[$]),n.texParameteri(N,n.TEXTURE_MIN_FILTER,mn[ve]),R.compareFunction&&(n.texParameteri(N,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(N,n.TEXTURE_COMPARE_FUNC,it[R.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===xn||R.minFilter!==_d&&R.minFilter!==Wr||R.type===ni&&e.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||i.get(R).__currentAnisotropy){let ue=e.get("EXT_texture_filter_anisotropic");n.texParameterf(N,ue.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,s.getMaxAnisotropy())),i.get(R).__currentAnisotropy=R.anisotropy}}}function nn(N,R){let $=!1;N.__webglInit===void 0&&(N.__webglInit=!0,R.addEventListener("dispose",W),B(R));let ve=R.source,ue=g.get(ve);ue===void 0&&(ue={},g.set(ve,ue));let Te=te(R);if(Te!==N.__cacheKey){ue[Te]===void 0&&(ue[Te]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,$=!0),ue[Te].usedTimes++;let Ce=ue[N.__cacheKey];Ce!==void 0&&(ue[N.__cacheKey].usedTimes--,Ce.usedTimes===0&&ie(R)),N.__cacheKey=Te,N.__webglTexture=ue[Te].texture}return $}function Lt(N,R,$){return Math.floor(Math.floor(N/$)/R)}function Rn(N,R,$,ve){let Te=N.updateRanges;if(Te.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,R.width,R.height,$,ve,R.data);else{Te.sort((Ye,G)=>Ye.start-G.start);let Ce=0;for(let Ye=1;Ye<Te.length;Ye++){let G=Te[Ce],se=Te[Ye],xe=G.start+G.count,be=Lt(se.start,R.width,4),Pe=Lt(G.start,R.width,4);se.start<=xe+1&&be===Pe&&Lt(se.start+se.count-1,R.width,4)===be?G.count=Math.max(G.count,se.start+se.count-G.start):(++Ce,Te[Ce]=se)}Te.length=Ce+1;let oe=t.getParameter(n.UNPACK_ROW_LENGTH),ce=t.getParameter(n.UNPACK_SKIP_PIXELS),Fe=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,R.width);for(let Ye=0,G=Te.length;Ye<G;Ye++){let se=Te[Ye],xe=Math.floor(se.start/4),be=Math.ceil(se.count/4),Pe=xe%R.width,Ne=Math.floor(xe/R.width),ot=be,fe=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,Pe),t.pixelStorei(n.UNPACK_SKIP_ROWS,Ne),t.texSubImage2D(n.TEXTURE_2D,0,Pe,Ne,ot,fe,$,ve,R.data)}N.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,oe),t.pixelStorei(n.UNPACK_SKIP_PIXELS,ce),t.pixelStorei(n.UNPACK_SKIP_ROWS,Fe)}}function sn(N,R,$){let ve=n.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(ve=n.TEXTURE_2D_ARRAY),R.isData3DTexture&&(ve=n.TEXTURE_3D);let ue=nn(N,R),Te=R.source;t.bindTexture(ve,N.__webglTexture,n.TEXTURE0+$);let Ce=i.get(Te);if(Te.version!==Ce.__version||ue===!0){if(t.activeTexture(n.TEXTURE0+$),(typeof ImageBitmap<"u"&&R.image instanceof ImageBitmap)===!1){let fe=Nt.getPrimaries(Nt.workingColorSpace),Tt=R.colorSpace===Hs?null:Nt.getPrimaries(R.colorSpace),y=R.colorSpace===Hs||fe===Tt?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,R.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,y)}t.pixelStorei(n.UNPACK_ALIGNMENT,R.unpackAlignment);let ce=b(R.image,!1,s.maxTextureSize);ce=rt(R,ce);let Fe=r.convert(R.format,R.colorSpace),Ye=r.convert(R.type),G=S(R.internalFormat,Fe,Ye,R.normalized,R.colorSpace,R.isVideoTexture);kt(ve,R);let se,xe=R.mipmaps,be=R.isVideoTexture!==!0,Pe=Ce.__version===void 0||ue===!0,Ne=Te.dataReady,ot=C(R,ce);if(R.isDepthTexture)G=v(R.format===_s,R.type),Pe&&(be?t.texStorage2D(n.TEXTURE_2D,1,G,ce.width,ce.height):t.texImage2D(n.TEXTURE_2D,0,G,ce.width,ce.height,0,Fe,Ye,null));else if(R.isDataTexture)if(xe.length>0){be&&Pe&&t.texStorage2D(n.TEXTURE_2D,ot,G,xe[0].width,xe[0].height);for(let fe=0,Tt=xe.length;fe<Tt;fe++)se=xe[fe],be?Ne&&t.texSubImage2D(n.TEXTURE_2D,fe,0,0,se.width,se.height,Fe,Ye,se.data):t.texImage2D(n.TEXTURE_2D,fe,G,se.width,se.height,0,Fe,Ye,se.data);R.generateMipmaps=!1}else be?(Pe&&t.texStorage2D(n.TEXTURE_2D,ot,G,ce.width,ce.height),Ne&&Rn(R,ce,Fe,Ye)):t.texImage2D(n.TEXTURE_2D,0,G,ce.width,ce.height,0,Fe,Ye,ce.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){be&&Pe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ot,G,xe[0].width,xe[0].height,ce.depth);for(let fe=0,Tt=xe.length;fe<Tt;fe++)if(se=xe[fe],R.format!==es)if(Fe!==null)if(be){if(Ne)if(R.layerUpdates.size>0){let y=Ud(se.width,se.height,R.format,R.type);for(let T of R.layerUpdates){let w=se.data.subarray(T*y/se.data.BYTES_PER_ELEMENT,(T+1)*y/se.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,fe,0,0,T,se.width,se.height,1,Fe,w)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,fe,0,0,0,se.width,se.height,ce.depth,Fe,se.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,fe,G,se.width,se.height,ce.depth,0,se.data,0,0);else vt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else be?Ne&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,fe,0,0,0,se.width,se.height,ce.depth,Fe,Ye,se.data):t.texImage3D(n.TEXTURE_2D_ARRAY,fe,G,se.width,se.height,ce.depth,0,Fe,Ye,se.data);R.layerUpdates.size>0&&R.clearLayerUpdates()}else{be&&Pe&&t.texStorage2D(n.TEXTURE_2D,ot,G,xe[0].width,xe[0].height);for(let fe=0,Tt=xe.length;fe<Tt;fe++)se=xe[fe],R.format!==es?Fe!==null?be?Ne&&t.compressedTexSubImage2D(n.TEXTURE_2D,fe,0,0,se.width,se.height,Fe,se.data):t.compressedTexImage2D(n.TEXTURE_2D,fe,G,se.width,se.height,0,se.data):vt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):be?Ne&&t.texSubImage2D(n.TEXTURE_2D,fe,0,0,se.width,se.height,Fe,Ye,se.data):t.texImage2D(n.TEXTURE_2D,fe,G,se.width,se.height,0,Fe,Ye,se.data)}else if(R.isDataArrayTexture)if(be){if(Pe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ot,G,ce.width,ce.height,ce.depth),Ne)if(R.layerUpdates.size>0){let fe=Ud(ce.width,ce.height,R.format,R.type);for(let Tt of R.layerUpdates){let y=ce.data.subarray(Tt*fe/ce.data.BYTES_PER_ELEMENT,(Tt+1)*fe/ce.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Tt,ce.width,ce.height,1,Fe,Ye,y)}R.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ce.width,ce.height,ce.depth,Fe,Ye,ce.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,G,ce.width,ce.height,ce.depth,0,Fe,Ye,ce.data);else if(R.isData3DTexture)be?(Pe&&t.texStorage3D(n.TEXTURE_3D,ot,G,ce.width,ce.height,ce.depth),Ne&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ce.width,ce.height,ce.depth,Fe,Ye,ce.data)):t.texImage3D(n.TEXTURE_3D,0,G,ce.width,ce.height,ce.depth,0,Fe,Ye,ce.data);else if(R.isFramebufferTexture){if(Pe)if(be)t.texStorage2D(n.TEXTURE_2D,ot,G,ce.width,ce.height);else{let fe=ce.width,Tt=ce.height;for(let y=0;y<ot;y++)t.texImage2D(n.TEXTURE_2D,y,G,fe,Tt,0,Fe,Ye,null),fe>>=1,Tt>>=1}}else if(R.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let fe=n.canvas;if(fe.getAttribute("content")!=="drawable"&&fe.setAttribute("content","drawable"),ce.hasAttribute("drawable")||ce.setAttribute("drawable",""),ce.parentNode!==fe){fe.appendChild(ce),h.add(R),fe.onpaint=w=>{let m=w.changedElements;for(let L of h)m.includes(L.image)&&(L.needsUpdate=!0)},fe.requestPaint();return}let Tt;try{Tt=fe.getElementImageDefaultSize(ce)}catch(w){if(w.name!=="InvalidStateError")throw w;fe.requestPaint();return}let y=Math.ceil(Tt.width),T=Math.ceil(Tt.height);if(y===0||T===0)return;(Pe||N.__width!==y||N.__height!==T)&&(t.texImage2D(n.TEXTURE_2D,0,n.RGBA8,y,T,0,n.RGBA,n.UNSIGNED_BYTE,null),N.__width=y,N.__height=T),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,ce,{width:y,height:T}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(xe.length>0){if(be&&Pe){let fe=mt(xe[0]);t.texStorage2D(n.TEXTURE_2D,ot,G,fe.width,fe.height)}for(let fe=0,Tt=xe.length;fe<Tt;fe++)se=xe[fe],be?Ne&&t.texSubImage2D(n.TEXTURE_2D,fe,0,0,Fe,Ye,se):t.texImage2D(n.TEXTURE_2D,fe,G,Fe,Ye,se);R.generateMipmaps=!1}else if(be){if(Pe){let fe=mt(ce);t.texStorage2D(n.TEXTURE_2D,ot,G,fe.width,fe.height)}Ne&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Fe,Ye,ce)}else t.texImage2D(n.TEXTURE_2D,0,G,Fe,Ye,ce);I(R)&&R.mipmapsAutoUpdate===!0&&F(ve),Ce.__version=Te.version,R.onUpdate&&R.onUpdate(R)}N.__version=R.version}function Qn(N,R,$){if(R.image.length!==6)return;let ve=nn(N,R),ue=R.source;t.bindTexture(n.TEXTURE_CUBE_MAP,N.__webglTexture,n.TEXTURE0+$);let Te=i.get(ue);if(ue.version!==Te.__version||ve===!0){t.activeTexture(n.TEXTURE0+$);let Ce=Nt.getPrimaries(Nt.workingColorSpace),oe=R.colorSpace===Hs?null:Nt.getPrimaries(R.colorSpace),ce=R.colorSpace===Hs||Ce===oe?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,R.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,R.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ce);let Fe=R.isCompressedTexture||R.image[0].isCompressedTexture,Ye=R.image[0]&&R.image[0].isDataTexture,G=[];for(let T=0;T<6;T++)!Fe&&!Ye?G[T]=b(R.image[T],!0,s.maxCubemapSize):G[T]=Ye?R.image[T].image:R.image[T],G[T]=rt(R,G[T]);let se=G[0],xe=r.convert(R.format,R.colorSpace),be=r.convert(R.type),Pe=S(R.internalFormat,xe,be,R.normalized,R.colorSpace),Ne=R.isVideoTexture!==!0,ot=Te.__version===void 0||ve===!0,fe=ue.dataReady,Tt=C(R,se);kt(n.TEXTURE_CUBE_MAP,R);let y;if(R.isDepthTexture){if(Pe=v(R.format===_s,R.type),ot)if(Ne)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,Pe,se.width,se.height);else for(let T=0;T<6;T++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+T,0,Pe,se.width,se.height,0,xe,be,null)}else if(Fe){Ne&&ot&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Tt,Pe,se.width,se.height);for(let T=0;T<6;T++){y=G[T].mipmaps;for(let w=0;w<y.length;w++){let m=y[w];R.format!==es?xe!==null?Ne?fe&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+T,w,0,0,m.width,m.height,xe,m.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+T,w,Pe,m.width,m.height,0,m.data):vt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ne?fe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+T,w,0,0,m.width,m.height,xe,be,m.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+T,w,Pe,m.width,m.height,0,xe,be,m.data)}}}else{if(y=R.mipmaps,Ne&&ot){y.length>0&&Tt++;let T=mt(G[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Tt,Pe,T.width,T.height)}for(let T=0;T<6;T++)if(Ye){Ne?fe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+T,0,0,0,G[T].width,G[T].height,xe,be,G[T].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+T,0,Pe,G[T].width,G[T].height,0,xe,be,G[T].data);for(let w=0;w<y.length;w++){let L=y[w].image[T].image;Ne?fe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+T,w+1,0,0,L.width,L.height,xe,be,L.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+T,w+1,Pe,L.width,L.height,0,xe,be,L.data)}}else{Ne?fe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+T,0,0,0,xe,be,G[T]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+T,0,Pe,xe,be,G[T]);for(let w=0;w<y.length;w++){let m=y[w];Ne?fe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+T,w+1,0,0,xe,be,m.image[T]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+T,w+1,Pe,xe,be,m.image[T])}}}I(R)&&R.mipmapsAutoUpdate===!0&&F(n.TEXTURE_CUBE_MAP),Te.__version=ue.version,R.onUpdate&&R.onUpdate(R)}N.__version=R.version}function Gt(N,R,$,ve,ue,Te){let Ce=r.convert($.format,$.colorSpace),oe=r.convert($.type),ce=S($.internalFormat,Ce,oe,$.normalized,$.colorSpace),Fe=i.get(R),Ye=i.get($);if(Ye.__renderTarget=R,!Fe.__hasExternalTextures){let G=Math.max(1,R.width>>Te),se=Math.max(1,R.height>>Te);ue===n.TEXTURE_3D||ue===n.TEXTURE_2D_ARRAY?t.texImage3D(ue,Te,ce,G,se,R.depth,0,Ce,oe,null):t.texImage2D(ue,Te,ce,G,se,0,Ce,oe,null)}t.bindFramebuffer(n.FRAMEBUFFER,N),Ie(R)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ve,ue,Ye.__webglTexture,0,Zt(R)):(ue===n.TEXTURE_2D||ue>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ue<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ve,ue,Ye.__webglTexture,Te),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Yn(N,R,$){if(n.bindRenderbuffer(n.RENDERBUFFER,N),R.depthBuffer){let ve=R.depthTexture,ue=ve&&ve.isDepthTexture?ve.type:null,Te=v(R.stencilBuffer,ue),Ce=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Ie(R)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Zt(R),Te,R.width,R.height):$?n.renderbufferStorageMultisample(n.RENDERBUFFER,Zt(R),Te,R.width,R.height):n.renderbufferStorage(n.RENDERBUFFER,Te,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ce,n.RENDERBUFFER,N)}else{let ve=R.textures;for(let ue=0;ue<ve.length;ue++){let Te=ve[ue],Ce=r.convert(Te.format,Te.colorSpace),oe=r.convert(Te.type),ce=S(Te.internalFormat,Ce,oe,Te.normalized,Te.colorSpace);Ie(R)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Zt(R),ce,R.width,R.height):$?n.renderbufferStorageMultisample(n.RENDERBUFFER,Zt(R),ce,R.width,R.height):n.renderbufferStorage(n.RENDERBUFFER,ce,R.width,R.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Cn(N,R,$){let ve=R.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,N),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ue=i.get(R.depthTexture);ue.__renderTarget=R;let Te=ve?R.depthTexture.image[0]:R.depthTexture.image;(!ue.__webglTexture||Te.width!==R.width||Te.height!==R.height)&&(Te.width=R.width,Te.height=R.height,R.depthTexture.needsUpdate=!0),ve?De(R.depthTexture,0):we(R.depthTexture,0);let Ce=ue.__webglTexture,oe=Zt(R),ce=ve?n.TEXTURE_CUBE_MAP_POSITIVE_X+$:n.TEXTURE_2D,Fe=R.depthTexture.format===_s?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(R.depthTexture.format===fs)Ie(R)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Fe,ce,Ce,0,oe):n.framebufferTexture2D(n.FRAMEBUFFER,Fe,ce,Ce,0);else if(R.depthTexture.format===_s)Ie(R)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Fe,ce,Ce,0,oe):n.framebufferTexture2D(n.FRAMEBUFFER,Fe,ce,Ce,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Hn(N){let R=i.get(N),$=N.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==N.depthTexture){let ve=N.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),ve){let ue=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,ve.removeEventListener("dispose",ue)};ve.addEventListener("dispose",ue),R.__depthDisposeCallback=ue}R.__boundDepthTexture=ve}if(N.depthTexture&&!R.__autoAllocateDepthBuffer)if($)for(let ve=0;ve<6;ve++)Cn(R.__webglFramebuffer[ve],N,ve);else N.texture.mipmaps.length>0?Cn(R.__webglFramebuffer[0],N,0):Cn(R.__webglFramebuffer,N,0);else if($){R.__webglDepthbuffer=[];for(let ve=0;ve<6;ve++)if(t.bindFramebuffer(n.FRAMEBUFFER,R.__webglFramebuffer[ve]),R.__webglDepthbuffer[ve]===void 0)R.__webglDepthbuffer[ve]=n.createRenderbuffer(),Yn(R.__webglDepthbuffer[ve],N,!1);else{let ue=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Te=R.__webglDepthbuffer[ve];n.bindRenderbuffer(n.RENDERBUFFER,Te),n.framebufferRenderbuffer(n.FRAMEBUFFER,ue,n.RENDERBUFFER,Te)}}else if(N.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,R.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=n.createRenderbuffer(),Yn(R.__webglDepthbuffer,N,!1);else{let ue=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Te=R.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Te),n.framebufferRenderbuffer(n.FRAMEBUFFER,ue,n.RENDERBUFFER,Te)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function jn(N,R,$){let ve=i.get(N);R!==void 0&&Gt(ve.__webglFramebuffer,N,N.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),$!==void 0&&Hn(N)}function Wn(N){let R=N.texture,$=i.get(N),ve=i.get(R);N.addEventListener("dispose",Z),B(N);let ue=N.textures,Te=N.isWebGLCubeRenderTarget===!0,Ce=ue.length>1;if(Ce||(ve.__webglTexture===void 0&&(ve.__webglTexture=n.createTexture()),ve.__version=R.version,a.memory.textures++),Te){$.__webglFramebuffer=[];for(let oe=0;oe<6;oe++)if(R.mipmaps.length>0){$.__webglFramebuffer[oe]=[];for(let ce=0;ce<R.mipmaps.length;ce++)$.__webglFramebuffer[oe][ce]=n.createFramebuffer()}else $.__webglFramebuffer[oe]=n.createFramebuffer()}else{if(R.mipmaps.length>0){$.__webglFramebuffer=[];for(let oe=0;oe<R.mipmaps.length;oe++)$.__webglFramebuffer[oe]=n.createFramebuffer()}else $.__webglFramebuffer=n.createFramebuffer();if(Ce)for(let oe=0,ce=ue.length;oe<ce;oe++){let Fe=i.get(ue[oe]);Fe.__webglTexture===void 0&&(Fe.__webglTexture=n.createTexture(),a.memory.textures++)}if(N.samples>0&&Ie(N)===!1){$.__webglMultisampledFramebuffer=n.createFramebuffer(),$.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let oe=0;oe<ue.length;oe++){let ce=ue[oe];$.__webglColorRenderbuffer[oe]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,$.__webglColorRenderbuffer[oe]);let Fe=r.convert(ce.format,ce.colorSpace),Ye=r.convert(ce.type),G=S(ce.internalFormat,Fe,Ye,ce.normalized,ce.colorSpace,N.isXRRenderTarget===!0),se=Zt(N);n.renderbufferStorageMultisample(n.RENDERBUFFER,se,G,N.width,N.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+oe,n.RENDERBUFFER,$.__webglColorRenderbuffer[oe])}n.bindRenderbuffer(n.RENDERBUFFER,null),N.depthBuffer&&($.__webglDepthRenderbuffer=n.createRenderbuffer(),Yn($.__webglDepthRenderbuffer,N,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Te){t.bindTexture(n.TEXTURE_CUBE_MAP,ve.__webglTexture),kt(n.TEXTURE_CUBE_MAP,R);for(let oe=0;oe<6;oe++)if(R.mipmaps.length>0)for(let ce=0;ce<R.mipmaps.length;ce++)Gt($.__webglFramebuffer[oe][ce],N,R,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,ce);else Gt($.__webglFramebuffer[oe],N,R,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0);I(R)?F(n.TEXTURE_CUBE_MAP):R.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,R.mipmaps.length-1),t.unbindTexture()}else if(Ce){for(let oe=0,ce=ue.length;oe<ce;oe++){let Fe=ue[oe],Ye=i.get(Fe),G=n.TEXTURE_2D;(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(G=N.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(G,Ye.__webglTexture),kt(G,Fe),Gt($.__webglFramebuffer,N,Fe,n.COLOR_ATTACHMENT0+oe,G,0),I(Fe)&&F(G)}t.unbindTexture()}else{let oe=n.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(oe=N.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(oe,ve.__webglTexture),kt(oe,R),R.mipmaps.length>0)for(let ce=0;ce<R.mipmaps.length;ce++)Gt($.__webglFramebuffer[ce],N,R,n.COLOR_ATTACHMENT0,oe,ce);else Gt($.__webglFramebuffer,N,R,n.COLOR_ATTACHMENT0,oe,0);I(R)?F(oe):R.mipmaps.length>0&&n.texParameteri(oe,n.TEXTURE_MAX_LEVEL,R.mipmaps.length-1),t.unbindTexture()}N.depthBuffer&&Hn(N)}function j(N){let R=N.textures;for(let $=0,ve=R.length;$<ve;$++){let ue=R[$];if(I(ue)&&ue.mipmapsAutoUpdate===!0){let Te=E(N),Ce=i.get(ue).__webglTexture;t.bindTexture(Te,Ce),F(Te),t.unbindTexture()}}}let Xn=[];function qt(N){if(N.samples>0){if(Ie(N)===!1){let R=N.textures,$=N.width,ve=N.height,ue=n.COLOR_BUFFER_BIT,Te=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ce=i.get(N),oe=R.length>1;if(oe)for(let Fe=0;Fe<R.length;Fe++)t.bindFramebuffer(n.FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Fe,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Ce.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Fe,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),N.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ce.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ce.__webglFramebuffer);for(let Fe=0;Fe<R.length;Fe++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(ue|=n.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(ue|=n.STENCIL_BUFFER_BIT)),oe){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ce.__webglColorRenderbuffer[Fe]);let Ye=i.get(R[Fe]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Ye,0)}n.blitFramebuffer(0,0,$,ve,0,0,$,ve,ue,n.NEAREST),o===!0&&(Xn.length=0,Xn.push(n.COLOR_ATTACHMENT0+Fe),N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&Xn.push(Te),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Xn))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),oe)for(let Fe=0;Fe<R.length;Fe++){t.bindFramebuffer(n.FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Fe,n.RENDERBUFFER,Ce.__webglColorRenderbuffer[Fe]);let Ye=i.get(R[Fe]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Ce.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Fe,n.TEXTURE_2D,Ye,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ce.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&o){let R=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[R])}}}function Zt(N){return Math.min(s.maxSamples,N.samples)}function Ie(N){let R=i.get(N);return N.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function Sn(N){let R=a.render.frame;u.get(N)!==R&&(u.set(N,R),N.update())}function rt(N,R){let $=N.colorSpace,ve=N.format,ue=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||$!==go&&$!==Hs&&(Nt.getTransfer($)===Yt?(ve!==es||ue!==ui)&&vt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):xt("WebGLTextures: Unsupported texture color space:",$)),R}function mt(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(c.width=N.naturalWidth||N.width,c.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(c.width=N.displayWidth,c.height=N.displayHeight):(c.width=N.width,c.height=N.height),c}this.allocateTextureUnit=pt,this.resetTextureUnits=me,this.getTextureUnits=Ue,this.setTextureUnits=Be,this.setTexture2D=we,this.setTexture2DArray=Xe,this.setTexture3D=nt,this.setTextureCube=De,this.rebindTextures=jn,this.setupRenderTarget=Wn,this.updateRenderTargetMipmap=j,this.updateMultisampleRenderTarget=qt,this.setupDepthRenderbuffer=Hn,this.setupFrameBufferTexture=Gt,this.useMultisampledRTT=Ie,this.dispose=ne}function UM(n,e){function t(i,s=Hs){let r,a=Nt.getTransfer(s);if(i===ui)return n.UNSIGNED_BYTE;if(i===$c)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Kc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===bd)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Sd)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===yd)return n.BYTE;if(i===Md)return n.SHORT;if(i===Fa)return n.UNSIGNED_SHORT;if(i===Jc)return n.INT;if(i===Ki)return n.UNSIGNED_INT;if(i===ni)return n.FLOAT;if(i===Qi)return n.HALF_FLOAT;if(i===Ad)return n.ALPHA;if(i===Ed)return n.RGB;if(i===es)return n.RGBA;if(i===fs)return n.DEPTH_COMPONENT;if(i===_s)return n.DEPTH_STENCIL;if(i===Qc)return n.RED;if(i===eu)return n.RED_INTEGER;if(i===mr)return n.RG;if(i===tu)return n.RG_INTEGER;if(i===nu)return n.RGBA_INTEGER;if(i===zo||i===ko||i===Go||i===Vo)if(a===Yt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===zo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ko)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Go)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Vo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===zo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ko)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Go)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Vo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===iu||i===su||i===ru||i===au)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===iu)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===su)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===ru)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===au)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===ou||i===lu||i===cu||i===uu||i===hu||i===Ho||i===du)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===ou||i===lu)return a===Yt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===cu)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===uu)return r.COMPRESSED_R11_EAC;if(i===hu)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Ho)return r.COMPRESSED_RG11_EAC;if(i===du)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===fu||i===pu||i===mu||i===gu||i===xu||i===vu||i===_u||i===yu||i===Mu||i===bu||i===Su||i===Au||i===Eu||i===Tu)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===fu)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===pu)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===mu)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===gu)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===xu)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===vu)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===_u)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===yu)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Mu)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===bu)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Su)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Au)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Eu)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Tu)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===wu||i===Cu||i===Fu)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===wu)return a===Yt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Cu)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Fu)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Ru||i===Iu||i===Wo||i===Pu)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Ru)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Iu)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Wo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Pu)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Xr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var BM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,OM=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,$d=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new wo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new ci({vertexShader:BM,fragmentShader:OM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Bt(new zr(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Kd=class extends ps{constructor(e,t){super();let i=this,s=null,r=1,a=null,l="local-floor",o=1,c=null,u=null,h=null,d=null,g=null,p=null,M=typeof XRWebGLBinding<"u",x=new $d,_={},b=t.getContextAttributes(),I=null,F=null,E=[],S=[],v=new qe,C=null,B=null,D=new On;D.viewport=new Kt;let W=new On;W.viewport=new Kt;let Z=[D,W],X=new jc,K=null,ne=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(te){let we=E[te];return we===void 0&&(we=new Sa,E[te]=we),we.getTargetRaySpace()},this.getControllerGrip=function(te){let we=E[te];return we===void 0&&(we=new Sa,E[te]=we),we.getGripSpace()},this.getHand=function(te){let we=E[te];return we===void 0&&(we=new Sa,E[te]=we),we.getHandSpace()};function le(te){let we=S.indexOf(te.inputSource);if(we===-1)return;let Xe=E[we];Xe!==void 0&&(Xe.update(te.inputSource,te.frame,c||a),Xe.dispatchEvent({type:te.type,data:te.inputSource}))}function ie(){s.removeEventListener("select",le),s.removeEventListener("selectstart",le),s.removeEventListener("selectend",le),s.removeEventListener("squeeze",le),s.removeEventListener("squeezestart",le),s.removeEventListener("squeezeend",le),s.removeEventListener("end",ie),s.removeEventListener("inputsourceschange",he);for(let te=0;te<E.length;te++){let we=S[te];we!==null&&(S[te]=null,E[te].disconnect(we))}K=null,ne=null,x.reset();for(let te in _)delete _[te];if(e.setRenderTarget(I),g=null,d=null,h=null,s=null,F=null,pt.stop(),i.isPresenting=!1,e.setPixelRatio(C),e.setSize(v.width,v.height,!1),B!==null){let te=B.camera;te.fov=B.fov,te.zoom=B.zoom,te.updateProjectionMatrix(),B=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(te){r=te,i.isPresenting===!0&&vt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(te){l=te,i.isPresenting===!0&&vt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(te){c=te},this.getBaseLayer=function(){return d!==null?d:g},this.getBinding=function(){return h===null&&M&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(te){if(s=te,s!==null){if(I=e.getRenderTarget(),s.addEventListener("select",le),s.addEventListener("selectstart",le),s.addEventListener("selectend",le),s.addEventListener("squeeze",le),s.addEventListener("squeezestart",le),s.addEventListener("squeezeend",le),s.addEventListener("end",ie),s.addEventListener("inputsourceschange",he),b.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(v),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let Xe=null,nt=null,De=null;b.depth&&(De=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Xe=b.stencil?_s:fs,nt=b.stencil?Xr:Ki);let _t={colorFormat:t.RGBA8,depthFormat:De,scaleFactor:r};h=this.getBinding(),d=h.createProjectionLayer(_t),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),F=new _i(d.textureWidth,d.textureHeight,{format:es,type:ui,depthTexture:new Os(d.textureWidth,d.textureHeight,nt,void 0,void 0,void 0,void 0,void 0,void 0,Xe),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Xe={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};g=new XRWebGLLayer(s,t,Xe),s.updateRenderState({baseLayer:g}),e.setPixelRatio(1),e.setSize(g.framebufferWidth,g.framebufferHeight,!1),F=new _i(g.framebufferWidth,g.framebufferHeight,{format:es,type:ui,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1,storeMultisampledDepthBuffer:g.ignoreDepthValues===!1,storeMultisampledStencilBuffer:g.ignoreDepthValues===!1})}F.isXRRenderTarget=!0,this.setFoveation(o),c=null,a=await s.requestReferenceSpace(l),pt.setContext(s),pt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function he(te){for(let we=0;we<te.removed.length;we++){let Xe=te.removed[we],nt=S.indexOf(Xe);nt>=0&&(S[nt]=null,E[nt].disconnect(Xe))}for(let we=0;we<te.added.length;we++){let Xe=te.added[we],nt=S.indexOf(Xe);if(nt===-1){for(let _t=0;_t<E.length;_t++)if(_t>=S.length){S.push(Xe),nt=_t;break}else if(S[_t]===null){S[_t]=Xe,nt=_t;break}if(nt===-1)break}let De=E[nt];De&&De.connect(Xe)}}function re(te,we){we===null?te.matrixWorld.copy(te.matrix):te.matrixWorld.multiplyMatrices(we.matrixWorld,te.matrix),te.matrixWorldInverse.copy(te.matrixWorld).invert()}this.updateCamera=function(te){if(s===null)return;let we=te.near,Xe=te.far;x.texture!==null&&(x.depthNear>0&&(we=x.depthNear),x.depthFar>0&&(Xe=x.depthFar)),X.near=W.near=D.near=we,X.far=W.far=D.far=Xe,(K!==X.near||ne!==X.far)&&(s.updateRenderState({depthNear:X.near,depthFar:X.far}),K=X.near,ne=X.far),X.layers.mask=te.layers.mask|6,D.layers.mask=X.layers.mask&-5,W.layers.mask=X.layers.mask&-3;let nt=te.parent,De=X.cameras;re(X,nt);for(let _t=0;_t<De.length;_t++)re(De[_t],nt);X.projectionMatrix.copy(D.projectionMatrix),X.projectionMatrixInverse.copy(D.projectionMatrixInverse),B===null&&te.isPerspectiveCamera&&(B={camera:te,fov:te.fov,zoom:te.zoom}),me(te,X,nt)};function me(te,we,Xe){Xe===null?te.matrix.copy(we.matrixWorld):(te.matrix.copy(Xe.matrixWorld),te.matrix.invert(),te.matrix.multiply(we.matrixWorld)),te.matrix.decompose(te.position,te.quaternion,te.scale),te.updateMatrixWorld(!0),te.projectionMatrix.copy(we.projectionMatrix),te.projectionMatrixInverse.copy(we.projectionMatrixInverse),te.isPerspectiveCamera&&(te.fov=yc*2*Math.atan(1/te.projectionMatrix.elements[5]),te.zoom=1)}this.getCamera=function(){return X},this.getFoveation=function(){if(!(d===null&&g===null))return o},this.setFoveation=function(te){o=te,d!==null&&(d.fixedFoveation=te),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=te)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(X)},this.getCameraTexture=function(te){return _[te]};let Ue=null;function Be(te,we){if(u=we.getViewerPose(c||a),p=we,u!==null){let Xe=u.views;g!==null&&(e.setRenderTargetFramebuffer(F,g.framebuffer),e.setRenderTarget(F));let nt=!1;Xe.length!==X.cameras.length&&(X.cameras.length=0,nt=!0);for(let it=0;it<Xe.length;it++){let kt=Xe[it],nn=null;if(g!==null)nn=g.getViewport(kt);else{let Rn=h.getViewSubImage(d,kt);nn=Rn.viewport,it===0&&(e.setRenderTargetTextures(F,Rn.colorTexture,Rn.depthStencilTexture),e.setRenderTarget(F))}let Lt=Z[it];Lt===void 0&&(Lt=new On,Lt.layers.enable(it),Lt.viewport=new Kt,Z[it]=Lt),Lt.matrix.fromArray(kt.transform.matrix),Lt.matrix.decompose(Lt.position,Lt.quaternion,Lt.scale),Lt.projectionMatrix.fromArray(kt.projectionMatrix),Lt.projectionMatrixInverse.copy(Lt.projectionMatrix).invert(),Lt.viewport.set(nn.x,nn.y,nn.width,nn.height),it===0&&(X.matrix.copy(Lt.matrix),X.matrix.decompose(X.position,X.quaternion,X.scale)),nt===!0&&X.cameras.push(Lt)}let De=s.enabledFeatures;if(De&&De.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&M){h=i.getBinding();let it=h.getDepthInformation(Xe[0]);it&&it.isValid&&it.texture&&x.init(it,s.renderState)}if(De&&De.includes("camera-access")&&M){e.state.unbindTexture(),h=i.getBinding();for(let it=0;it<Xe.length;it++){let kt=Xe[it].camera;if(kt){let nn=_[kt];nn||(nn=new wo,_[kt]=nn);let Lt=h.getCameraImage(kt);nn.sourceTexture=Lt}}}}for(let Xe=0;Xe<E.length;Xe++){let nt=S[Xe],De=E[Xe];nt!==null&&De!==void 0&&De.update(nt,we,c||a)}Ue&&Ue(te,we),we.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:we}),p=null}let pt=new h0;pt.setAnimationLoop(Be),this.setAnimationLoop=function(te){Ue=te},this.dispose=function(){}}},zM=new zt,M0=new bt;M0.set(-1,0,0,0,1,0,0,0,1);function kM(n,e){function t(x,_){x.matrixAutoUpdate===!0&&x.updateMatrix(),_.value.copy(x.matrix)}function i(x,_){_.color.getRGB(x.fogColor.value,Ld(n)),_.isFog?(x.fogNear.value=_.near,x.fogFar.value=_.far):_.isFogExp2&&(x.fogDensity.value=_.density)}function s(x,_,b,I,F){_.isNodeMaterial?_.uniformsNeedUpdate=!1:_.isMeshBasicMaterial?r(x,_):_.isMeshLambertMaterial?(r(x,_),_.envMap&&(x.envMapIntensity.value=_.envMapIntensity)):_.isMeshToonMaterial?(r(x,_),h(x,_)):_.isMeshPhongMaterial?(r(x,_),u(x,_),_.envMap&&(x.envMapIntensity.value=_.envMapIntensity)):_.isMeshStandardMaterial?(r(x,_),d(x,_),_.isMeshPhysicalMaterial&&g(x,_,F)):_.isMeshMatcapMaterial?(r(x,_),p(x,_)):_.isMeshDepthMaterial?r(x,_):_.isMeshDistanceMaterial?(r(x,_),M(x,_)):_.isMeshNormalMaterial?r(x,_):_.isLineBasicMaterial?(a(x,_),_.isLineDashedMaterial&&l(x,_)):_.isPointsMaterial?o(x,_,b,I):_.isSpriteMaterial?c(x,_):_.isShadowMaterial?(x.color.value.copy(_.color),x.opacity.value=_.opacity):_.isShaderMaterial&&(_.uniformsNeedUpdate=!1)}function r(x,_){x.opacity.value=_.opacity,_.color&&x.diffuse.value.copy(_.color),_.emissive&&x.emissive.value.copy(_.emissive).multiplyScalar(_.emissiveIntensity),_.map&&(x.map.value=_.map,t(_.map,x.mapTransform)),_.alphaMap&&(x.alphaMap.value=_.alphaMap,t(_.alphaMap,x.alphaMapTransform)),_.bumpMap&&(x.bumpMap.value=_.bumpMap,t(_.bumpMap,x.bumpMapTransform),x.bumpScale.value=_.bumpScale,_.side===zn&&(x.bumpScale.value*=-1)),_.normalMap&&(x.normalMap.value=_.normalMap,t(_.normalMap,x.normalMapTransform),x.normalScale.value.copy(_.normalScale),_.side===zn&&x.normalScale.value.negate()),_.displacementMap&&(x.displacementMap.value=_.displacementMap,t(_.displacementMap,x.displacementMapTransform),x.displacementScale.value=_.displacementScale,x.displacementBias.value=_.displacementBias),_.emissiveMap&&(x.emissiveMap.value=_.emissiveMap,t(_.emissiveMap,x.emissiveMapTransform)),_.specularMap&&(x.specularMap.value=_.specularMap,t(_.specularMap,x.specularMapTransform)),_.alphaTest>0&&(x.alphaTest.value=_.alphaTest);let b=e.get(_),I=b.envMap,F=b.envMapRotation;I&&(x.envMap.value=I,x.envMapRotation.value.setFromMatrix4(zM.makeRotationFromEuler(F)).transpose(),I.isCubeTexture&&I.isRenderTargetTexture===!1&&x.envMapRotation.value.premultiply(M0),x.reflectivity.value=_.reflectivity,x.ior.value=_.ior,x.refractionRatio.value=_.refractionRatio),_.lightMap&&(x.lightMap.value=_.lightMap,x.lightMapIntensity.value=_.lightMapIntensity,t(_.lightMap,x.lightMapTransform)),_.aoMap&&(x.aoMap.value=_.aoMap,x.aoMapIntensity.value=_.aoMapIntensity,t(_.aoMap,x.aoMapTransform))}function a(x,_){x.diffuse.value.copy(_.color),x.opacity.value=_.opacity,_.map&&(x.map.value=_.map,t(_.map,x.mapTransform))}function l(x,_){x.dashSize.value=_.dashSize,x.totalSize.value=_.dashSize+_.gapSize,x.scale.value=_.scale}function o(x,_,b,I){x.diffuse.value.copy(_.color),x.opacity.value=_.opacity,x.size.value=_.size*b,x.scale.value=I*.5,_.map&&(x.map.value=_.map,t(_.map,x.uvTransform)),_.alphaMap&&(x.alphaMap.value=_.alphaMap,t(_.alphaMap,x.alphaMapTransform)),_.alphaTest>0&&(x.alphaTest.value=_.alphaTest)}function c(x,_){x.diffuse.value.copy(_.color),x.opacity.value=_.opacity,x.rotation.value=_.rotation,_.map&&(x.map.value=_.map,t(_.map,x.mapTransform)),_.alphaMap&&(x.alphaMap.value=_.alphaMap,t(_.alphaMap,x.alphaMapTransform)),_.alphaTest>0&&(x.alphaTest.value=_.alphaTest)}function u(x,_){x.specular.value.copy(_.specular),x.shininess.value=Math.max(_.shininess,1e-4)}function h(x,_){_.gradientMap&&(x.gradientMap.value=_.gradientMap)}function d(x,_){x.metalness.value=_.metalness,_.metalnessMap&&(x.metalnessMap.value=_.metalnessMap,t(_.metalnessMap,x.metalnessMapTransform)),x.roughness.value=_.roughness,_.roughnessMap&&(x.roughnessMap.value=_.roughnessMap,t(_.roughnessMap,x.roughnessMapTransform)),_.envMap&&(x.envMapIntensity.value=_.envMapIntensity)}function g(x,_,b){x.ior.value=_.ior,_.diffuseRoughness>0&&(x.diffuseRoughness.value=_.diffuseRoughness,_.diffuseRoughnessMap&&(x.diffuseRoughnessMap.value=_.diffuseRoughnessMap,t(_.diffuseRoughnessMap,x.diffuseRoughnessMapTransform))),_.sheen>0&&(x.sheenColor.value.copy(_.sheenColor).multiplyScalar(_.sheen),x.sheenRoughness.value=_.sheenRoughness,_.sheenColorMap&&(x.sheenColorMap.value=_.sheenColorMap,t(_.sheenColorMap,x.sheenColorMapTransform)),_.sheenRoughnessMap&&(x.sheenRoughnessMap.value=_.sheenRoughnessMap,t(_.sheenRoughnessMap,x.sheenRoughnessMapTransform))),_.clearcoat>0&&(x.clearcoat.value=_.clearcoat,x.clearcoatRoughness.value=_.clearcoatRoughness,_.clearcoatMap&&(x.clearcoatMap.value=_.clearcoatMap,t(_.clearcoatMap,x.clearcoatMapTransform)),_.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=_.clearcoatRoughnessMap,t(_.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),_.clearcoatNormalMap&&(x.clearcoatNormalMap.value=_.clearcoatNormalMap,t(_.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(_.clearcoatNormalScale),_.side===zn&&x.clearcoatNormalScale.value.negate())),_.dispersion>0&&(x.dispersion.value=_.dispersion),_.retroreflectivity>0&&(x.retroreflectivity.value=_.retroreflectivity),_.iridescence>0&&(x.iridescence.value=_.iridescence,x.iridescenceIOR.value=_.iridescenceIOR,x.iridescenceThicknessMinimum.value=_.iridescenceThicknessMinimum,x.iridescenceThicknessMaximum.value=_.iridescenceThicknessMaximum,_.iridescenceMap&&(x.iridescenceMap.value=_.iridescenceMap,t(_.iridescenceMap,x.iridescenceMapTransform)),_.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=_.iridescenceThicknessMap,t(_.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),_.transmission>0&&(x.transmission.value=_.transmission,x.transmissionSamplerMap.value=b.texture,x.transmissionSamplerSize.value.set(b.width,b.height),_.transmissionMap&&(x.transmissionMap.value=_.transmissionMap,t(_.transmissionMap,x.transmissionMapTransform)),x.thickness.value=_.thickness,_.thicknessMap&&(x.thicknessMap.value=_.thicknessMap,t(_.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=_.attenuationDistance,x.attenuationColor.value.copy(_.attenuationColor)),_.anisotropy>0&&(x.anisotropyVector.value.set(_.anisotropy*Math.cos(_.anisotropyRotation),_.anisotropy*Math.sin(_.anisotropyRotation)),_.anisotropyMap&&(x.anisotropyMap.value=_.anisotropyMap,t(_.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=_.specularIntensity,x.specularColor.value.copy(_.specularColor),_.specularColorMap&&(x.specularColorMap.value=_.specularColorMap,t(_.specularColorMap,x.specularColorMapTransform)),_.specularIntensityMap&&(x.specularIntensityMap.value=_.specularIntensityMap,t(_.specularIntensityMap,x.specularIntensityMapTransform))}function p(x,_){_.matcap&&(x.matcap.value=_.matcap)}function M(x,_){let b=e.get(_).light;x.referencePosition.value.setFromMatrixPosition(b.matrixWorld),x.nearDistance.value=b.shadow.camera.near,x.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function GM(n,e,t,i){let s={},r={};function a(b,I){let F=I.program;i.uniformBlockBinding(b,F,s[b.id])}function l(b,I){let F=s[b.id];F===void 0&&(p(b),F=o(b),s[b.id]=F,b.addEventListener("dispose",x));let E=I.program;i.updateUBOMapping(b,E);let S=e.render.frame;r[b.id]!==S&&(c(b),r[b.id]=S)}function o(b){let I=n.createBuffer(),F=b.__size,E=b.usage;return n.bindBuffer(n.UNIFORM_BUFFER,I),n.bufferData(n.UNIFORM_BUFFER,F,E),n.bindBuffer(n.UNIFORM_BUFFER,null),I}function c(b){let I=s[b.id],F=b.uniforms,E=b.__cache;n.bindBuffer(n.UNIFORM_BUFFER,I);for(let S=0,v=F.length;S<v;S++){let C=F[S];if(Array.isArray(C))for(let B=0,D=C.length;B<D;B++)u(C[B],S,B,E);else u(C,S,0,E)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(b,I,F,E){if(d(b,I,F,E)===!0){let S=b.__offset,v=b.value;if(Array.isArray(v)){let C=0;for(let B=0;B<v.length;B++){let D=v[B],W=M(D,!0);h(D,b.__data,C),C+=W.storage/Float32Array.BYTES_PER_ELEMENT}}else h(v,b.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,S,b.__data)}}function h(b,I,F){typeof b=="number"||typeof b=="boolean"?I[F]=b:b.isMatrix3?(I[F]=b.elements[0],I[F+1]=b.elements[1],I[F+2]=b.elements[2],I[F+3]=0,I[F+4]=b.elements[3],I[F+5]=b.elements[4],I[F+6]=b.elements[5],I[F+7]=0,I[F+8]=b.elements[6],I[F+9]=b.elements[7],I[F+10]=b.elements[8],I[F+11]=0):ArrayBuffer.isView(b)?I.set(b.subarray(0,I.length-F),F):b.toArray(I,F)}function d(b,I,F,E){let S=b.value,v=I+"_"+F;if(Array.isArray(S)){E[v]===void 0&&(E[v]=[]);let C=E[v],B=!1;for(let D=0;D<S.length;D++)g(S[D],C,D)===!0&&(B=!0);return B}return g(S,E,v)}function g(b,I,F){if(I[F]===void 0)return typeof b=="number"||typeof b=="boolean"?I[F]=b:ArrayBuffer.isView(b)?I[F]=b.slice():I[F]=b.clone(),!0;{let E=I[F];if(typeof b=="number"||typeof b=="boolean"){if(E!==b)return I[F]=b,!0}else{if(ArrayBuffer.isView(b))return!0;if(E.equals(b)===!1)return E.copy(b),!0}}return!1}function p(b){let I=b.uniforms,F=0,E=16;for(let v=0,C=I.length;v<C;v++){let B=Array.isArray(I[v])?I[v]:[I[v]];for(let D=0,W=B.length;D<W;D++){let Z=B[D],X=Array.isArray(Z.value)?Z.value:[Z.value],K=Array.isArray(I[v])||Array.isArray(Z.value),ne=F;for(let ie=0,he=X.length;ie<he;ie++){let re=X[ie],me=M(re,K),Ue=F%E,Be=Ue%me.boundary,pt=Ue+Be;F+=Be,pt!==0&&E-pt<me.storage&&(F+=E-pt),ie===0&&(ne=F),F+=me.storage}let le=Z.type==="int"?Int32Array:Z.type==="uint"?Uint32Array:Float32Array;Z.__data=new le((F-ne)/Float32Array.BYTES_PER_ELEMENT),Z.__offset=ne}}let S=F%E;return S>0&&(F+=E-S),b.__size=F,b.__cache={},this}function M(b,I){let F={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(F.boundary=4,F.storage=4):b.isVector2?(F.boundary=8,F.storage=8):b.isVector3||b.isColor?(F.boundary=16,F.storage=12):b.isVector4?(F.boundary=16,F.storage=16):b.isMatrix3?(F.boundary=16,F.storage=48):b.isMatrix4?(F.boundary=16,F.storage=64):b.isTexture?vt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(b)?(F.boundary=16,F.storage=b.byteLength):vt("WebGLRenderer: Unsupported uniform value type.",b),I===!0&&(F.boundary=16,F.storage=Math.ceil(F.storage/16)*16),F}function x(b){let I=b.target;I.removeEventListener("dispose",x),n.deleteBuffer(s[I.id]),delete s[I.id],delete r[I.id]}function _(){for(let b in s)n.deleteBuffer(s[b]);s={},r={}}return{bind:a,update:l,dispose:_}}var VM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ys=null;function HM(){return ys===null&&(ys=new So(VM,16,16,mr,Qi),ys.name="DFG_LUT",ys.minFilter=ei,ys.magFilter=ei,ys.wrapS=us,ys.wrapT=us,ys.generateMipmaps=!1,ys.needsUpdate=!0),ys}var Pa=class{constructor(e={}){let{canvas:t=Um(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:l=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:d=!1,outputBufferType:g=ui}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;let M=g,x=new Set([nu,tu,eu]),_=new Set([ui,Ki,Fa,Xr,$c,Kc]),b=new Uint32Array(4),I=new Int32Array(4),F={textures:[],min:[],max:[],resolution:[],intensity:[]},E=null,S=null,v=[],C=[],B=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=vs,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let D=this,W=!1,Z=null,X=null,K=null,ne=null;this._outputColorSpace=vi;let le=0,ie=0,he=null,re=-1,me=null,Ue=new Kt,Be=new Kt,pt=null,te=new et(0),we=0,Xe=t.width,nt=t.height,De=1,_t=null,mn=null,it=new Kt(0,0,Xe,nt),kt=new Kt(0,0,Xe,nt),nn=!1,Lt=new rr,Rn=new Ac,sn=!1,Qn=!1,Gt=new zt,Yn=new H,Cn=new Kt,Hn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},jn=!1;function Wn(){return he===null?De:1}let j=i;function Xn(A,P){return t.getContext(A,P)}let qt,Zt,Ie,Sn,rt,mt,N,R,$,ve,ue,Te,Ce,oe,ce,Fe,Ye,G,se,xe,be,Pe,Ne;try{let A={alpha:!0,depth:s,stencil:r,antialias:l,premultipliedAlpha:o,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",Tt,!1),t.addEventListener("webglcontextrestored",y,!1),t.addEventListener("webglcontextcreationerror",T,!1),j===null){let P="webgl2";if(j=Xn(P,A),j===null)throw Xn(P)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ot()}catch(A){throw t.removeEventListener("webglcontextlost",Tt,!1),t.removeEventListener("webglcontextrestored",y,!1),t.removeEventListener("webglcontextcreationerror",T,!1),xt("WebGLRenderer: "+A.message),A}function ot(){qt=new ey(j),qt.init(),be=new UM(j,qt),Zt=new H_(j,qt,e,be),Ie=new DM(j,qt),Zt.reversedDepthBuffer&&d&&Ie.buffers.depth.setReversed(!0),X=j.createFramebuffer(),K=j.createFramebuffer(),ne=j.createFramebuffer(),Sn=new iy(j),rt=new yM,mt=new NM(j,qt,Ie,rt,Zt,be,Sn),N=new Q_(D),R=new nv(j),Pe=new G_(j,R),$=new ty(j,R,Sn,Pe),ve=new ry(j,$,R,Pe,Sn),G=new sy(j,Zt,mt),ce=new W_(rt),ue=new _M(D,N,qt,Zt,Pe,ce),Te=new kM(D,rt),Ce=new bM,oe=new CM(qt),Ye=new k_(D,N,Ie,ve,p,o),Fe=new LM(D,ve,Zt),Ne=new GM(j,Sn,Zt,Ie),se=new V_(j,qt,Sn),xe=new ny(j,qt,Sn),Sn.programs=ue.programs,D.capabilities=Zt,D.extensions=qt,D.properties=rt,D.renderLists=Ce,D.shadowMap=Fe,D.state=Ie,D.info=Sn}M!==ui&&(B=new oy(M,t.width,t.height,l,s,r));let fe=new Kd(D,j);this.xr=fe,this.getContext=function(){return j},this.getContextAttributes=function(){return j.getContextAttributes()},this.forceContextLoss=function(){let A=qt.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=qt.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return De},this.setPixelRatio=function(A){A===void 0||A===De||(De=A,this.setSize(Xe,nt,!1))},this.getSize=function(A){return A.set(Xe,nt)},this.setSize=function(A,P,U=!0){if(fe.isPresenting){vt("WebGLRenderer: Can't change size while VR device is presenting.");return}Xe=A,nt=P,t.width=Math.floor(A*De),t.height=Math.floor(P*De),U===!0&&(t.style.width=A+"px",t.style.height=P+"px"),B!==null&&B.setSize(t.width,t.height),this.setViewport(0,0,A,P)},this.getDrawingBufferSize=function(A){return A.set(Xe*De,nt*De).floor()},this.setDrawingBufferSize=function(A,P,U){Xe=A,nt=P,De=U,t.width=Math.floor(A*U),t.height=Math.floor(P*U),B!==null&&B.setSize(t.width,t.height),this.setViewport(0,0,A,P)},this.setEffects=function(A){if(M===ui){xt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let P=0;P<A.length;P++)if(A[P].isOutputPass===!0){vt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}B.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(Ue)},this.getViewport=function(A){return A.copy(it)},this.setViewport=function(A,P,U,k){A.isVector4?it.set(A.x,A.y,A.z,A.w):it.set(A,P,U,k),Ie.viewport(Ue.copy(it).multiplyScalar(Wn()).round())},this.getScissor=function(A){return A.copy(kt)},this.setScissor=function(A,P,U,k){A.isVector4?kt.set(A.x,A.y,A.z,A.w):kt.set(A,P,U,k),Ie.scissor(Be.copy(kt).multiplyScalar(Wn()).round())},this.getScissorTest=function(){return nn},this.setScissorTest=function(A){Ie.setScissorTest(nn=A)},this.setOpaqueSort=function(A){_t=A},this.setTransparentSort=function(A){mn=A},this.getClearColor=function(A){return A.copy(Ye.getClearColor())},this.setClearColor=function(){Ye.setClearColor(...arguments)},this.getClearAlpha=function(){return Ye.getClearAlpha()},this.setClearAlpha=function(){Ye.setClearAlpha(...arguments)},this.clear=function(A=!0,P=!0,U=!0){let k=0;if(A){let O=!1;if(he!==null){let q=he.texture.format;O=x.has(q)}if(O){let q=he.texture.type,ee=_.has(q),ae=Ye.getClearColor(),pe=Ye.getClearAlpha(),Me=ae.r,Ae=ae.g,z=ae.b;ee?(b[0]=Me,b[1]=Ae,b[2]=z,b[3]=pe,j.clearBufferuiv(j.COLOR,0,b)):(I[0]=Me,I[1]=Ae,I[2]=z,I[3]=pe,j.clearBufferiv(j.COLOR,0,I))}else k|=j.COLOR_BUFFER_BIT}P&&(k|=j.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),U&&(k|=j.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k!==0&&j.clear(k)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),Z=A},this.dispose=function(){t.removeEventListener("webglcontextlost",Tt,!1),t.removeEventListener("webglcontextrestored",y,!1),t.removeEventListener("webglcontextcreationerror",T,!1),B!==null&&B.dispose(),Ye.dispose(),Ce.dispose(),oe.dispose(),mt.dispose(),rt.dispose(),N.dispose(),ve.dispose(),$.dispose(),Pe.dispose(),Ne.dispose(),ue.dispose(),fe.dispose(),fe.removeEventListener("sessionstart",Se),fe.removeEventListener("sessionend",Je),Le.stop()};function Tt(A){A.preventDefault(),Rd("WebGLRenderer: Context Lost."),W=!0}function y(){Rd("WebGLRenderer: Context Restored."),W=!1;let A=Sn.autoReset,P=Fe.enabled,U=Fe.autoUpdate,k=Fe.needsUpdate,O=Fe.type;ot(),Sn.autoReset=A,Fe.enabled=P,Fe.autoUpdate=U,Fe.needsUpdate=k,Fe.type=O}function T(A){xt("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function w(A){let P=A.target;P.removeEventListener("dispose",w),m(P)}function m(A){L(A),rt.remove(A)}function L(A){let P=rt.get(A).programs;P!==void 0&&(P.forEach(function(U){ue.releaseProgram(U)}),(A.isShaderMaterial||A.isNodeMaterial)&&ue.releaseShaderCache(A))}this.renderBufferDirect=function(A,P,U,k,O,q){P===null&&(P=Hn);let ee=O.isMesh&&O.matrixWorld.determinantAffine()<0,ae=Qe(A,P,U,k,O);Ie.setMaterial(k,ee);let pe=U.index,Me=1;if(k.wireframe===!0){if(pe=$.getWireframeAttribute(U),pe===void 0)return;Me=2}let Ae=U.drawRange,z=U.attributes.position,ye=Ae.start*Me,ke=(Ae.start+Ae.count)*Me;q!==null&&(ye=Math.max(ye,q.start*Me),ke=Math.min(ke,(q.start+q.count)*Me)),pe!==null?(ye=Math.max(ye,0),ke=Math.min(ke,pe.count)):z!=null&&(ye=Math.max(ye,0),ke=Math.min(ke,z.count));let tt=ke-ye;if(tt<0||tt===1/0)return;Pe.setup(O,k,ae,U,pe);let We,$e=se;if(pe!==null&&(We=R.get(pe),$e=xe,$e.setIndex(We)),O.isMesh)k.wireframe===!0?(Ie.setLineWidth(k.wireframeLinewidth*Wn()),$e.setMode(j.LINES)):$e.setMode(j.TRIANGLES);else if(O.isLine){let ct=k.linewidth;ct===void 0&&(ct=1),Ie.setLineWidth(ct*Wn()),O.isLineSegments?$e.setMode(j.LINES):O.isLineLoop?$e.setMode(j.LINE_LOOP):$e.setMode(j.LINE_STRIP)}else O.isPoints?$e.setMode(j.POINTS):O.isSprite&&$e.setMode(j.TRIANGLES);if(O.isBatchedMesh)if(qt.get("WEBGL_multi_draw"))$e.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else{let ct=O._multiDrawStarts,Re=O._multiDrawCounts,At=O._multiDrawCount,st=pe?R.get(pe).bytesPerElement:1,Xt=rt.get(k).currentProgram.getUniforms();for(let It=0;It<At;It++)Xt.setValue(j,"_gl_DrawID",It),$e.render(ct[It]/st,Re[It])}else if(O.isInstancedMesh)$e.renderInstances(ye,tt,O.count);else if(U.isInstancedBufferGeometry){let ct=U._maxInstanceCount!==void 0?U._maxInstanceCount:1/0,Re=Math.min(U.instanceCount,ct);$e.renderInstances(ye,tt,Re)}else $e.render(ye,tt)};function J(A,P,U,k){Z!==null&&A.isNodeMaterial&&Z.setObject(k,A),sn===!0&&ce.setState(A,U,!1),A.transparent===!0&&A.side===xs&&A.forceSinglePass===!1?(A.side=zn,A.needsUpdate=!0,at(A,P,k),A.side=fr,A.needsUpdate=!0,at(A,P,k),A.side=xs):at(A,P,k)}this.compile=function(A,P,U=null){U===null&&(U=A),Z!==null&&Z.renderStart(A,P,U),S=oe.get(U),S.init(P),C.push(S),U.traverseVisible(function(O){O.isLight&&O.layers.test(P.layers)&&(S.pushLight(O),O.castShadow&&S.pushShadow(O))}),A!==U&&A.traverseVisible(function(O){O.isLight&&O.layers.test(P.layers)&&(S.pushLight(O),O.castShadow&&S.pushShadow(O))}),S.setupLights(),Z!==null&&Z.updateLights(S.state.lightsArray),Qn=this.localClippingEnabled,sn=ce.init(this.clippingPlanes,Qn),sn===!0&&ce.setGlobalState(this.clippingPlanes,P),Z!==null&&Fe.render(S.state.shadowsArray,U,P);let k=new Set;return A.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;let q=O.material;if(q)if(Array.isArray(q))for(let ee=0;ee<q.length;ee++){let ae=q[ee];J(ae,U,P,O),k.add(ae)}else J(q,U,P,O),k.add(q)}),S=C.pop(),Z!==null&&Z.renderEnd(),k},this.compileAsync=function(A,P,U=null){let k=this.compile(A,P,U);return new Promise(O=>{function q(){if(k.forEach(function(ee){let pe=rt.get(ee).currentProgram;(pe===void 0||pe.isReady())&&k.delete(ee)}),k.size===0){O(A);return}setTimeout(q,10)}qt.get("KHR_parallel_shader_compile")!==null?q():setTimeout(q,10)})};let Q=null;function ge(A){Q&&Q(A)}function Se(){Le.stop()}function Je(){Le.start()}let Le=new h0;Le.setAnimationLoop(ge),typeof self<"u"&&Le.setContext(self),this.setAnimationLoop=function(A){Q=A,fe.setAnimationLoop(A),A===null?Le.stop():Le.start()},fe.addEventListener("sessionstart",Se),fe.addEventListener("sessionend",Je),this.render=function(A,P){if(P!==void 0&&P.isCamera!==!0){xt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(W===!0)return;Z!==null&&Z.renderStart(A,P);let U=fe.enabled===!0&&fe.isPresenting===!0,k=B!==null&&(he===null||U)&&B.begin(D,he);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),P.parent===null&&P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),fe.enabled===!0&&fe.isPresenting===!0&&(B===null||B.isCompositing()===!1)&&(fe.cameraAutoUpdate===!0&&fe.updateCamera(P),P=fe.getCamera()),A.isScene===!0&&A.onBeforeRender(D,A,P,he),S=oe.get(A,C.length),S.init(P),S.state.textureUnits=mt.getTextureUnits(),C.push(S),Gt.multiplyMatrices(P.projectionMatrix,P.matrixWorldInverse),P.isArrayCamera?Rn.setFromArrayCamera(P):Lt.setFromProjectionMatrix(Gt,Ii,P.reversedDepth),Qn=this.localClippingEnabled,sn=ce.init(this.clippingPlanes,Qn),E=Ce.get(A,v.length),E.init(),v.push(E),this.info.render.frame++,fe.enabled===!0&&fe.isPresenting===!0){let ee=D.xr.getDepthSensingMesh();ee!==null&&Dt(ee,P,-1/0,D.sortObjects)}Dt(A,P,0,D.sortObjects),E.finish(),Z!==null&&Z.updateLights(S.state.lightsArray),D.sortObjects===!0&&E.sort(_t,mn),jn=fe.enabled===!1||fe.isPresenting===!1||fe.hasDepthSensing()===!1,jn&&Ye.addToRenderList(E,A),this.info.autoReset===!0&&this.info.reset(),sn===!0&&ce.beginShadows();let O=S.state.shadowsArray;if(Fe.render(O,A,P),sn===!0&&ce.endShadows(),(k&&B.hasRenderPass())===!1){let ee=E.opaque,ae=E.transmissive;if(S.setupLights(),P.isArrayCamera){let pe=P.cameras;if(ae.length>0)for(let Me=0,Ae=pe.length;Me<Ae;Me++){let z=pe[Me];dt(ee,ae,A,z)}jn&&Ye.render(A);for(let Me=0,Ae=pe.length;Me<Ae;Me++){let z=pe[Me];Ve(E,A,z,z.viewport)}}else ae.length>0&&dt(ee,ae,A,P),jn&&Ye.render(A),Ve(E,A,P)}he!==null&&ie===0&&(mt.updateMultisampleRenderTarget(he),mt.updateRenderTargetMipmap(he)),k&&B.end(D),A.isScene===!0&&A.onAfterRender(D,A,P),Pe.resetDefaultState(),re=-1,me=null,C.pop(),C.length>0?(S=C[C.length-1],mt.setTextureUnits(S.state.textureUnits),sn===!0&&ce.setGlobalState(D.clippingPlanes,S.state.camera)):S=null,v.pop(),v.length>0?E=v[v.length-1]:E=null,Z!==null&&Z.renderEnd()};function Dt(A,P,U,k){if(A.visible===!1)return;if(A.layers.test(P.layers)){if(A.isGroup)U=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(P);else if(A.isLight)S.pushLight(A),A.castShadow&&S.pushShadow(A);else if(A.isSprite){let ee=P.isArrayCamera?Rn:Lt;if(!A.frustumCulled||A.intersectsFrustum(ee)){k&&Cn.setFromMatrixPosition(A.matrixWorld).applyMatrix4(Gt);let ae=ve.update(A),pe=A.material;pe.visible&&E.push(A,ae,pe,U,Cn.z,null,P)}}else if(A.isMesh||A.isLine||A.isPoints){let ee=P.isArrayCamera?Rn:Lt;if(!A.frustumCulled||A.intersectsFrustum(ee)){let ae=ve.update(A),pe=A.material;if(k&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Cn.copy(A.boundingSphere.center)):(ae.boundingSphere===null&&ae.computeBoundingSphere(),Cn.copy(ae.boundingSphere.center)),Cn.applyMatrix4(A.matrixWorld).applyMatrix4(Gt)),Array.isArray(pe)){let Me=ae.groups;for(let Ae=0,z=Me.length;Ae<z;Ae++){let ye=Me[Ae],ke=pe[ye.materialIndex];ke&&ke.visible&&E.push(A,ae,ke,U,Cn.z,ye,P)}}else pe.visible&&E.push(A,ae,pe,U,Cn.z,null,P)}}}let q=A.children;for(let ee=0,ae=q.length;ee<ae;ee++)Dt(q[ee],P,U,k)}function Ve(A,P,U,k){let{opaque:O,transmissive:q,transparent:ee}=A;S.setupLightsView(U),sn===!0&&ce.setGlobalState(D.clippingPlanes,U),k&&Ie.viewport(Ue.copy(k)),O.length>0&&lt(O,P,U),q.length>0&&lt(q,P,U),ee.length>0&&lt(ee,P,U),Ie.buffers.depth.setTest(!0),Ie.buffers.depth.setMask(!0),Ie.buffers.color.setMask(!0),Ie.setPolygonOffset(!1)}function dt(A,P,U,k){if((U.isScene===!0?U.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[k.id]===void 0){let ye=qt.has("EXT_color_buffer_half_float")||qt.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[k.id]=new _i(1,1,{generateMipmaps:!0,type:ye?Qi:ui,minFilter:Wr,samples:Math.max(4,Zt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Nt.workingColorSpace})}let q=S.state.transmissionRenderTarget[k.id],ee=k.viewport||Ue;q.setSize(ee.z*D.transmissionResolutionScale,ee.w*D.transmissionResolutionScale);let ae=D.getRenderTarget(),pe=D.getActiveCubeFace(),Me=D.getActiveMipmapLevel();D.setRenderTarget(q),D.getClearColor(te),we=D.getClearAlpha(),we<1&&D.setClearColor(16777215,.5),D.clear(),jn&&Ye.render(U);let Ae=D.toneMapping;D.toneMapping=vs;let z=k.viewport;if(k.viewport!==void 0&&(k.viewport=void 0),S.setupLightsView(k),sn===!0&&ce.setGlobalState(D.clippingPlanes,k),lt(A,U,k),mt.updateMultisampleRenderTarget(q),mt.updateRenderTargetMipmap(q),qt.has("WEBGL_multisampled_render_to_texture")===!1){let ye=!1;for(let ke=0,tt=P.length;ke<tt;ke++){let We=P[ke],{object:$e,geometry:ct,material:Re,group:At}=We;if(Re.side===xs&&$e.layers.test(k.layers)){let st=Re.side;Re.side=zn,Re.needsUpdate=!0,St($e,U,k,ct,Re,At),Re.side=st,Re.needsUpdate=!0,ye=!0}}ye===!0&&(mt.updateMultisampleRenderTarget(q),mt.updateRenderTargetMipmap(q))}D.setRenderTarget(ae,pe,Me),D.setClearColor(te,we),z!==void 0&&(k.viewport=z),D.toneMapping=Ae}function lt(A,P,U){let k=P.isScene===!0?P.overrideMaterial:null;for(let O=0,q=A.length;O<q;O++){let ee=A[O],{object:ae,geometry:pe,group:Me}=ee,Ae=ee.material;Ae.allowOverride===!0&&k!==null&&(Ae=k),ae.layers.test(U.layers)&&St(ae,P,U,pe,Ae,Me)}}function St(A,P,U,k,O,q){Z!==null&&O.isNodeMaterial&&Z.setObject(A,O),A.onBeforeRender(D,P,U,k,O,q),A.modelViewMatrix.multiplyMatrices(U.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),O.onBeforeRender(D,P,U,k,A,q),O.transparent===!0&&O.side===xs&&O.forceSinglePass===!1?(O.side=zn,O.needsUpdate=!0,D.renderBufferDirect(U,P,k,O,A,q),O.side=fr,O.needsUpdate=!0,D.renderBufferDirect(U,P,k,O,A,q),O.side=xs):D.renderBufferDirect(U,P,k,O,A,q),A.onAfterRender(D,P,U,k,O,q)}function Mt(A){let P=0;for(let U of A)U.texture!==null&&P++;return P}function at(A,P,U){P.isScene!==!0&&(P=Hn);let k=rt.get(A),O=S.state.lights,q=S.state.shadowsArray,ee=O.state.version,ae=ue.getParameters(A,O.state,q,P,U,S.state.lightProbeGridArray),pe=ue.getProgramCacheKey(ae),Me=k.programs;k.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?P.environment:null,k.fog=P.fog;let Ae=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;k.envMap=N.get(A.envMap||k.environment,Ae),k.envMapRotation=k.environment!==null&&A.envMap===null?P.environmentRotation:A.envMapRotation,Me===void 0&&(A.addEventListener("dispose",w),Me=new Map,k.programs=Me,k.programVariants=new Map);let z=Me.get(pe);if(z!==void 0){if(k.currentProgram===z&&k.lightsStateVersion===ee)return He(A,ae),z}else ae.uniforms=ue.getUniforms(A),Z!==null&&A.isNodeMaterial&&Z.build(A,U,ae),A.onBeforeCompile(ae,D),z=ue.acquireProgram(ae,pe),Me.set(pe,z),k.uniforms=ae.uniforms;let ye=k.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(ye.clippingPlanes=ce.uniform),He(A,ae),k.needsLights=je(A),k.lightsStateVersion=ee,k.needsLights&&(ye.ambientLightColor.value=O.state.ambient,ye.sunLights.value=O.state.sun,ye.sunLightShadows.value=O.state.sunShadow,ye.directionalLights.value=O.state.directional,ye.directionalLightShadows.value=O.state.directionalShadow,ye.spotLights.value=O.state.spot,ye.spotLightShadows.value=O.state.spotShadow,ye.rectAreaLights.value=O.state.rectArea,ye.ltc_1.value=O.state.rectAreaLTC1,ye.ltc_2.value=O.state.rectAreaLTC2,ye.pointLights.value=O.state.point,ye.pointLightShadows.value=O.state.pointShadow,ye.hemisphereLights.value=O.state.hemi,ye.sunShadowMatrix.value=O.state.sunShadowMatrix,ye.sunShadowCascade.value=O.state.sunShadowCascade,ye.directionalShadowMatrix.value=O.state.directionalShadowMatrix,ye.spotLightMatrix.value=O.state.spotLightMatrix,ye.spotLightMap.value=O.state.spotLightMap,ye.pointShadowMatrix.value=O.state.pointShadowMatrix),k.numLightProbeGrids=Mt(S.state.lightProbeGridArray),k.currentProgram=z,k.uniformsList=null,z}function yt(A,P,U,k,O){let q=rt.get(A),ee=q.currentProgram.id+","+k+","+O,ae=q.programVariants.get(ee);return ae===void 0?(ae=at(A,P,U),q.programVariants.set(ee,ae)):(q.currentProgram=ae,q.uniformsList=null,q.outputColorSpace=k,q.toneMapping=O),ae}function gt(A){if(A.uniformsList===null){let P=A.currentProgram.getUniforms();A.uniformsList=Ra.seqWithValue(P.seq,A.uniforms)}return A.uniformsList}function He(A,P){let U=rt.get(A);U.outputColorSpace=P.outputColorSpace,U.batching=P.batching,U.batchingColor=P.batchingColor,U.instancing=P.instancing,U.instancingColor=P.instancingColor,U.instancingMorph=P.instancingMorph,U.skinning=P.skinning,U.morphTargets=P.morphTargets,U.morphNormals=P.morphNormals,U.morphColors=P.morphColors,U.morphTargetsCount=P.morphTargetsCount,U.numClippingPlanes=P.numClippingPlanes,U.numIntersection=P.numClipIntersection,U.vertexAlphas=P.vertexAlphas,U.vertexTangents=P.vertexTangents,U.toneMapping=P.toneMapping}function Qe(A,P,U,k,O){P.isScene!==!0&&(P=Hn),mt.resetTextureUnits();let q=P.fog,ee=k.isMeshStandardMaterial||k.isMeshLambertMaterial||k.isMeshPhongMaterial?P.environment:null,ae=he===null?D.outputColorSpace:he.isXRRenderTarget===!0?he.texture.colorSpace:Nt.workingColorSpace,pe=k.isMeshStandardMaterial||k.isMeshLambertMaterial&&!k.envMap||k.isMeshPhongMaterial&&!k.envMap,Me=N.get(k.envMap||ee,pe),Ae=k.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,z=!!U.attributes.tangent&&(!!k.normalMap||k.anisotropy>0),ye=!!U.morphAttributes.position,ke=!!U.morphAttributes.normal,tt=!!U.morphAttributes.color,We=vs;k.toneMapped&&(he===null||he.isXRRenderTarget===!0)&&(We=D.toneMapping);let $e=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,ct=$e!==void 0?$e.length:0,Re=rt.get(k),At=S.state.lights;if(sn===!0&&(Qn===!0||A!==me)){let an=A===me&&k.id===re;ce.setState(k,A,an)}let st=!1,Xt=!1;k.version===Re.__version?Re.needsLights&&Re.lightsStateVersion!==At.state.version||O.isBatchedMesh&&Re.batching===!1||!O.isBatchedMesh&&Re.batching===!0||O.isBatchedMesh&&Re.batchingColor===!0&&O._colorsTexture===null||O.isBatchedMesh&&Re.batchingColor===!1&&O._colorsTexture!==null||O.isInstancedMesh&&Re.instancing===!1||!O.isInstancedMesh&&Re.instancing===!0||O.isSkinnedMesh&&Re.skinning===!1||!O.isSkinnedMesh&&Re.skinning===!0||O.isInstancedMesh&&Re.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&Re.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&Re.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&Re.instancingMorph===!1&&O.morphTexture!==null||Re.envMap!==Me||k.fog===!0&&Re.fog!==q||Re.numClippingPlanes!==void 0&&(Re.numClippingPlanes!==ce.numPlanes||Re.numIntersection!==ce.numIntersection)||Re.vertexAlphas!==Ae||Re.vertexTangents!==z||Re.morphTargets!==ye||Re.morphNormals!==ke||Re.morphColors!==tt||Re.morphTargetsCount!==ct||Re.numLightProbeGrids!==Mt(S.state.lightProbeGridArray)?st=!0:(Re.outputColorSpace!==ae||Re.toneMapping!==We)&&(Xt=!0):(st=!0,Re.__version=k.version);let It=Re.currentProgram;(st===!0||Xt===!0)&&(It=Xt===!0?yt(k,P,O,ae,We):at(k,P,O),Z&&k.isNodeMaterial&&Z.onUpdateProgram(k,It,Re));let un=!1,rn=!1,hn=!1,ft=It.getUniforms(),Bn=Re.uniforms;if(Ie.useProgram(It.program)&&(un=!0,rn=!0,hn=!0),k.id!==re&&(re=k.id,rn=!0),un||me!==A){Ie.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),ft.setValue(j,"projectionMatrix",A.projectionMatrix),ft.setValue(j,"viewMatrix",A.matrixWorldInverse);let In=ft.map.cameraPosition;In!==void 0&&In.setValue(j,Yn.setFromMatrixPosition(A.matrixWorld)),Zt.logarithmicDepthBuffer&&ft.setValue(j,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(k.isMeshPhongMaterial||k.isMeshToonMaterial||k.isMeshLambertMaterial||k.isMeshBasicMaterial||k.isMeshStandardMaterial||k.isShaderMaterial)&&ft.setValue(j,"isOrthographic",A.isOrthographicCamera===!0),me!==A&&(me=A,rn=!0,hn=!0)}if(Re.needsLights&&(At.state.sunShadowMap.length>0&&ft.setValue(j,"sunShadowMap",At.state.sunShadowMap,mt),At.state.directionalShadowMap.length>0&&ft.setValue(j,"directionalShadowMap",At.state.directionalShadowMap,mt),At.state.spotShadowMap.length>0&&ft.setValue(j,"spotShadowMap",At.state.spotShadowMap,mt),At.state.pointShadowMap.length>0&&ft.setValue(j,"pointShadowMap",At.state.pointShadowMap,mt)),O.isSkinnedMesh){ft.setOptional(j,O,"bindMatrix"),ft.setOptional(j,O,"bindMatrixInverse");let an=O.skeleton;an&&(an.boneTexture===null&&an.computeBoneTexture(),ft.setValue(j,"boneTexture",an.boneTexture,mt))}O.isBatchedMesh&&(ft.setOptional(j,O,"batchingTexture"),ft.setValue(j,"batchingTexture",O._matricesTexture,mt),ft.setOptional(j,O,"batchingIdTexture"),ft.setValue(j,"batchingIdTexture",O._indirectTexture,mt),ft.setOptional(j,O,"batchingColorTexture"),O._colorsTexture!==null&&ft.setValue(j,"batchingColorTexture",O._colorsTexture,mt));let Wi=U.morphAttributes;if((Wi.position!==void 0||Wi.normal!==void 0||Wi.color!==void 0)&&G.update(O,U,It),(rn||Re.receiveShadow!==O.receiveShadow)&&(Re.receiveShadow=O.receiveShadow,ft.setValue(j,"receiveShadow",O.receiveShadow)),(k.isMeshStandardMaterial||k.isMeshLambertMaterial||k.isMeshPhongMaterial)&&k.envMap===null&&P.environment!==null&&(Bn.envMapIntensity.value=P.environmentIntensity),Bn.dfgLUT!==void 0&&(Bn.dfgLUT.value=HM()),rn){if(ft.setValue(j,"toneMappingExposure",D.toneMappingExposure),Re.needsLights&&ze(Bn,hn),q&&k.fog===!0&&Te.refreshFogUniforms(Bn,q),Te.refreshMaterialUniforms(Bn,k,De,nt,S.state.transmissionRenderTarget[A.id]),Re.needsLights&&Re.numLightProbeGrids>0){let an=F,In=0;for(let os of S.state.lightProbeGridArray)os.texture!==null&&(an.textures[In]=os.texture,an.min[In]=os.boundingBox.min,an.max[In]=os.boundingBox.max,an.resolution[In]=os.resolution,an.intensity[In]=os.intensity,In++);for(let os in an)an[os].length=In;Bn.probesSH.value=an.textures,Bn.probesMin.value=an.min,Bn.probesMax.value=an.max,Bn.probesResolution.value=an.resolution,Bn.probesIntensity.value=an.intensity}Ra.upload(j,gt(Re),Bn,mt)}if(k.isShaderMaterial&&k.uniformsNeedUpdate===!0&&(Ra.upload(j,gt(Re),Bn,mt),k.uniformsNeedUpdate=!1),k.isSpriteMaterial&&ft.setValue(j,"center",O.center),ft.setValue(j,"modelViewMatrix",O.modelViewMatrix),ft.setValue(j,"normalMatrix",O.normalMatrix),ft.setValue(j,"modelMatrix",O.matrixWorld),k.uniformsGroups!==void 0){let an=k.uniformsGroups;for(let In=0,os=an.length;In<os;In++){let xp=an[In];Ne.update(xp,It),Ne.bind(xp,It)}}return It}function ze(A,P){A.ambientLightColor.needsUpdate=P,A.sunLights.needsUpdate=P,A.sunLightShadows.needsUpdate=P,A.directionalLights.needsUpdate=P,A.directionalLightShadows.needsUpdate=P,A.pointLights.needsUpdate=P,A.pointLightShadows.needsUpdate=P,A.spotLights.needsUpdate=P,A.spotLightShadows.needsUpdate=P,A.rectAreaLights.needsUpdate=P,A.hemisphereLights.needsUpdate=P}function je(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return le},this.getActiveMipmapLevel=function(){return ie},this.getRenderTarget=function(){return he},this.setRenderTargetTextures=function(A,P,U){let k=rt.get(A);k.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,k.__autoAllocateDepthBuffer===!1&&(k.__useRenderToTexture=!1),rt.get(A.texture).__webglTexture=P,rt.get(A.depthTexture).__webglTexture=k.__autoAllocateDepthBuffer?void 0:U,k.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,P){let U=rt.get(A);U.__webglFramebuffer=P,U.__useDefaultFramebuffer=P===void 0},this.setRenderTarget=function(A,P=0,U=0){he=A,le=P,ie=U;let k=null,O=!1,q=!1;if(A){let ae=rt.get(A);if(ae.__useDefaultFramebuffer!==void 0){Ie.bindFramebuffer(j.FRAMEBUFFER,ae.__webglFramebuffer),Ue.copy(A.viewport),Be.copy(A.scissor),pt=A.scissorTest,Ie.viewport(Ue),Ie.scissor(Be),Ie.setScissorTest(pt),re=-1;return}else if(ae.__webglFramebuffer===void 0)mt.setupRenderTarget(A);else if(ae.__hasExternalTextures)mt.rebindTextures(A,rt.get(A.texture).__webglTexture,rt.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let Ae=A.depthTexture;if(ae.__boundDepthTexture!==Ae){if(Ae!==null&&rt.has(Ae)&&(A.width!==Ae.image.width||A.height!==Ae.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");mt.setupDepthRenderbuffer(A)}}let pe=A.texture;(pe.isData3DTexture||pe.isDataArrayTexture||pe.isCompressedArrayTexture)&&(q=!0);let Me=rt.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Me[P])?k=Me[P][U]:k=Me[P],O=!0):A.samples>0&&mt.useMultisampledRTT(A)===!1?k=rt.get(A).__webglMultisampledFramebuffer:Array.isArray(Me)?k=Me[U]:k=Me,Ue.copy(A.viewport),Be.copy(A.scissor),pt=A.scissorTest}else Ue.copy(it).multiplyScalar(De).round(),Be.copy(kt).multiplyScalar(De).round(),pt=nn;if(U!==0&&(k=X),Ie.bindFramebuffer(j.FRAMEBUFFER,k)&&Ie.drawBuffers(A,k),Ie.viewport(Ue),Ie.scissor(Be),Ie.setScissorTest(pt),O){let ae=rt.get(A.texture);j.framebufferTexture2D(j.FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_CUBE_MAP_POSITIVE_X+P,ae.__webglTexture,U)}else if(q){let ae=P;for(let pe=0;pe<A.textures.length;pe++){let Me=rt.get(A.textures[pe]);j.framebufferTextureLayer(j.FRAMEBUFFER,j.COLOR_ATTACHMENT0+pe,Me.__webglTexture,U,ae)}}else if(A!==null&&U!==0){let ae=rt.get(A.texture);j.framebufferTexture2D(j.FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_2D,ae.__webglTexture,U)}re=-1};function Ze(A){let P=rt.get(A);return(P.__readFormat!==A.format||P.__readType!==A.type)&&(P.__readFormat=A.format,P.__readType=A.type,P.__formatReadable=Zt.textureFormatReadable(A.format),P.__typeReadable=Zt.textureTypeReadable(A.type)),P}this.readRenderTargetPixels=function(A,P,U,k,O,q,ee,ae=0){if(!(A&&A.isWebGLRenderTarget)){xt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let pe=rt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&ee!==void 0&&(pe=pe[ee]),Array.isArray(pe)&&(pe=pe[0]),pe){let Me=Ie.getBoundFramebuffer(j.READ_FRAMEBUFFER);Ie.bindFramebuffer(j.READ_FRAMEBUFFER,pe);try{let Ae=A.textures[ae],z=Ae.format,ye=Ae.type;A.textures.length>1&&j.readBuffer(j.COLOR_ATTACHMENT0+ae);let ke=Ze(Ae);if(ke.__formatReadable===!1){xt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ke.__typeReadable===!1){xt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}P>=0&&P<=A.width-k&&U>=0&&U<=A.height-O&&j.readPixels(P,U,k,O,be.convert(z),be.convert(ye),q)}finally{Ie.bindFramebuffer(j.READ_FRAMEBUFFER,Me)}}},this.readRenderTargetPixelsAsync=async function(A,P,U,k,O,q,ee,ae=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let pe=rt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&ee!==void 0&&(pe=pe[ee]),Array.isArray(pe)&&(pe=pe[0]),pe)if(P>=0&&P<=A.width-k&&U>=0&&U<=A.height-O){let Me=Ie.getBoundFramebuffer(j.READ_FRAMEBUFFER);Ie.bindFramebuffer(j.READ_FRAMEBUFFER,pe);let Ae=A.textures[ae],z=Ae.format,ye=Ae.type;A.textures.length>1&&j.readBuffer(j.COLOR_ATTACHMENT0+ae);let ke=Ze(Ae);if(ke.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ke.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let tt=j.createBuffer();j.bindBuffer(j.PIXEL_PACK_BUFFER,tt),j.bufferData(j.PIXEL_PACK_BUFFER,q.byteLength,j.STREAM_READ),j.readPixels(P,U,k,O,be.convert(z),be.convert(ye),0),j.bindBuffer(j.PIXEL_PACK_BUFFER,null),Ie.bindFramebuffer(j.READ_FRAMEBUFFER,Me);let We=j.fenceSync(j.SYNC_GPU_COMMANDS_COMPLETE,0);return j.flush(),await Om(j,We,4),j.bindBuffer(j.PIXEL_PACK_BUFFER,tt),j.getBufferSubData(j.PIXEL_PACK_BUFFER,0,q),j.bindBuffer(j.PIXEL_PACK_BUFFER,null),j.deleteBuffer(tt),j.deleteSync(We),q}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,P=null,U=0){let k=Math.pow(2,-U),O=Math.floor(A.image.width*k),q=Math.floor(A.image.height*k),ee=P!==null?P.x:0,ae=P!==null?P.y:0;mt.setTexture2D(A,0),Ie.activeTexture(j.TEXTURE0),j.copyTexSubImage2D(j.TEXTURE_2D,U,0,0,ee,ae,O,q),Ie.unbindTexture()},this.copyTextureToTexture=function(A,P,U=null,k=null,O=0,q=0){let ee,ae,pe,Me,Ae,z,ye,ke,tt,We=A.isCompressedTexture?A.mipmaps[q]:A.image;if(U!==null)ee=U.max.x-U.min.x,ae=U.max.y-U.min.y,pe=U.isBox3?U.max.z-U.min.z:1,Me=U.min.x,Ae=U.min.y,z=U.isBox3?U.min.z:0;else{let ft=Math.pow(2,-O);ee=Math.floor(A.width*ft),ae=Math.floor(A.height*ft),A.isDataArrayTexture?pe=We.depth:A.isData3DTexture?pe=Math.floor(We.depth*ft):pe=1,Me=0,Ae=0,z=0}k!==null?(ye=k.x,ke=k.y,tt=k.z):(ye=0,ke=0,tt=0);let $e=be.convert(P.format),ct=be.convert(P.type),Re;P.isData3DTexture?(mt.setTexture3D(P,0),Re=j.TEXTURE_3D):P.isDataArrayTexture||P.isCompressedArrayTexture?(mt.setTexture2DArray(P,0),Re=j.TEXTURE_2D_ARRAY):(mt.setTexture2D(P,0),Re=j.TEXTURE_2D),Ie.activeTexture(j.TEXTURE0),Ie.pixelStorei(j.UNPACK_FLIP_Y_WEBGL,P.flipY),Ie.pixelStorei(j.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),Ie.pixelStorei(j.UNPACK_ALIGNMENT,P.unpackAlignment);let At=Ie.getParameter(j.UNPACK_ROW_LENGTH),st=Ie.getParameter(j.UNPACK_IMAGE_HEIGHT),Xt=Ie.getParameter(j.UNPACK_SKIP_PIXELS),It=Ie.getParameter(j.UNPACK_SKIP_ROWS),un=Ie.getParameter(j.UNPACK_SKIP_IMAGES);Ie.pixelStorei(j.UNPACK_ROW_LENGTH,We.width),Ie.pixelStorei(j.UNPACK_IMAGE_HEIGHT,We.height),Ie.pixelStorei(j.UNPACK_SKIP_PIXELS,Me),Ie.pixelStorei(j.UNPACK_SKIP_ROWS,Ae),Ie.pixelStorei(j.UNPACK_SKIP_IMAGES,z);let rn=A.isDataArrayTexture||A.isData3DTexture,hn=P.isDataArrayTexture||P.isData3DTexture;if(A.isDepthTexture){let ft=rt.get(A),Bn=rt.get(P),Wi=rt.get(ft.__renderTarget),an=rt.get(Bn.__renderTarget);Ie.bindFramebuffer(j.READ_FRAMEBUFFER,Wi.__webglFramebuffer),Ie.bindFramebuffer(j.DRAW_FRAMEBUFFER,an.__webglFramebuffer);for(let In=0;In<pe;In++)rn&&(j.framebufferTextureLayer(j.READ_FRAMEBUFFER,j.COLOR_ATTACHMENT0,rt.get(A).__webglTexture,O,z+In),j.framebufferTextureLayer(j.DRAW_FRAMEBUFFER,j.COLOR_ATTACHMENT0,rt.get(P).__webglTexture,q,tt+In)),j.blitFramebuffer(Me,Ae,Me+ee,Ae+ae,ye,ke,ye+ee,ke+ae,j.DEPTH_BUFFER_BIT,j.NEAREST);Ie.bindFramebuffer(j.READ_FRAMEBUFFER,null),Ie.bindFramebuffer(j.DRAW_FRAMEBUFFER,null)}else if(O!==0||A.isRenderTargetTexture||rt.has(A)){let ft=rt.get(A),Bn=rt.get(P);Ie.bindFramebuffer(j.READ_FRAMEBUFFER,K),Ie.bindFramebuffer(j.DRAW_FRAMEBUFFER,ne);for(let Wi=0;Wi<pe;Wi++)rn?j.framebufferTextureLayer(j.READ_FRAMEBUFFER,j.COLOR_ATTACHMENT0,ft.__webglTexture,O,z+Wi):j.framebufferTexture2D(j.READ_FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_2D,ft.__webglTexture,O),hn?j.framebufferTextureLayer(j.DRAW_FRAMEBUFFER,j.COLOR_ATTACHMENT0,Bn.__webglTexture,q,tt+Wi):j.framebufferTexture2D(j.DRAW_FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_2D,Bn.__webglTexture,q),O!==0?j.blitFramebuffer(Me,Ae,Me+ee,Ae+ae,ye,ke,ye+ee,ke+ae,j.COLOR_BUFFER_BIT,j.NEAREST):hn?j.copyTexSubImage3D(Re,q,ye,ke,tt+Wi,Me,Ae,ee,ae):j.copyTexSubImage2D(Re,q,ye,ke,Me,Ae,ee,ae);Ie.bindFramebuffer(j.READ_FRAMEBUFFER,null),Ie.bindFramebuffer(j.DRAW_FRAMEBUFFER,null)}else hn?A.isDataTexture||A.isData3DTexture?j.texSubImage3D(Re,q,ye,ke,tt,ee,ae,pe,$e,ct,We.data):P.isCompressedArrayTexture?j.compressedTexSubImage3D(Re,q,ye,ke,tt,We.width,We.height,pe,$e,We.data):j.texSubImage3D(Re,q,ye,ke,tt,ee,ae,pe,$e,ct,We):A.isDataTexture?j.texSubImage2D(j.TEXTURE_2D,q,ye,ke,ee,ae,$e,ct,We.data):A.isCompressedTexture?j.compressedTexSubImage2D(j.TEXTURE_2D,q,ye,ke,We.width,We.height,$e,We.data):j.texSubImage2D(j.TEXTURE_2D,q,ye,ke,ee,ae,$e,ct,We);Ie.pixelStorei(j.UNPACK_ROW_LENGTH,At),Ie.pixelStorei(j.UNPACK_IMAGE_HEIGHT,st),Ie.pixelStorei(j.UNPACK_SKIP_PIXELS,Xt),Ie.pixelStorei(j.UNPACK_SKIP_ROWS,It),Ie.pixelStorei(j.UNPACK_SKIP_IMAGES,un),q===0&&P.generateMipmaps===!0&&P.mipmapsAutoUpdate===!0&&j.generateMipmap(Re),Ie.unbindTexture()},this.initRenderTarget=function(A){rt.get(A).__webglFramebuffer===void 0&&mt.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?mt.setTextureCube(A,0):A.isData3DTexture?mt.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?mt.setTexture2DArray(A,0):mt.setTexture2D(A,0),Ie.unbindTexture()},this.resetState=function(){le=0,ie=0,he=null,Ie.reset(),Pe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ii}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Nt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Nt._getUnpackColorSpace()}};var Ef={};Ah(Ef,{AMBIENTES:()=>dn,BASICAS:()=>Jr,BICHOS:()=>Ti,CLASES:()=>Vu,COSTO_CLASE:()=>Ba,COSTO_MEJORA:()=>Jo,DIFICULTAD:()=>tl,ESPECIALES:()=>Ui,EVOLUCION:()=>As,GOLPES:()=>Zo,JEFES:()=>Bi,LLEVA:()=>ns,MEJORAS:()=>Yu,METAS:()=>nf,MURO:()=>qr,MUTACIONES:()=>Ga,MUTS:()=>of,NB:()=>Oa,NIVELES:()=>Oi,PLANTAS:()=>Qt,PURO:()=>Ai,REGLAS:()=>el,TIPOS:()=>Si,TORRE:()=>Ys,TUTORIAL:()=>Af,VERSION:()=>Xu,alcance:()=>T0,aliados:()=>yn,amurallar:()=>df,angulo:()=>Ei,aplicarFoto:()=>yf,armar:()=>ff,atacar:()=>gf,ataque:()=>bs,automatica:()=>mf,chance:()=>ol,clase:()=>hf,completar:()=>Sf,construir:()=>cf,costoNivel:()=>Zu,costoSubir:()=>nl,crear:()=>Es,cria:()=>w0,criaBichos:()=>vr,cuentas:()=>lf,desdeInvitacion:()=>bf,diario:()=>qu,disponibles:()=>al,enviar:()=>za,estrellas:()=>rf,evolucionar:()=>pf,foto:()=>_f,ganadas:()=>Qo,gastadas:()=>tf,guardia:()=>af,invitacion:()=>Mf,jefeEn:()=>_r,libre:()=>ka,libres:()=>$r,media:()=>Nn,mezcla:()=>I0,muroMax:()=>Zr,nivelDe:()=>Ss,nivelMax:()=>il,orden:()=>Ku,paso:()=>xf,pensar:()=>D0,posicion:()=>Qu,premios:()=>sf,protegido:()=>Wa,puede:()=>gr,rapidez:()=>E0,rasgos:()=>hi,renta:()=>rl,reunir:()=>P0,ruta:()=>Ha,sinNidos:()=>Ju,subir:()=>uf,tierra:()=>ju,todosA:()=>R0,tope:()=>sl,valorVenta:()=>Ko,vecinosDe:()=>yr,vender:()=>F0,vida:()=>Ni,vidaMax:()=>ii});var Ei=(n,e)=>Math.acos(Math.max(-1,Math.min(1,n[0]*e[0]+n[1]*e[1]+n[2]*e[2]))),Xu=6,ts=(n,e=2)=>Math.round(n*10**e)/10**e,Na=n=>String(ts(n,1)).replace(".",Rr),Qt={flor:{nombre:f("Flor solar"),corto:f("da savia"),costo:30,v:14,a:0,f:0,c:2,lado:"fondo",dato:n=>Na(1.2*n)+f(" de savia por segundo")},nido:{nombre:f("Nido"),corto:f("cría bichos"),costo:40,v:20,a:1,f:1,c:1,lado:"fondo",dato:n=>f("un bicho cada ")+Na(5/n)+f(" s, hasta ")+(10+8*n)},espino:{nombre:f("Espino"),corto:f("dispara"),costo:35,v:18,a:3,f:1,c:0,lado:"frente",dato:n=>f("saca ")+Na(.42*n)+f(" bichos por segundo al que pasa cerca")},roble:{nombre:f("Roble escudo"),corto:f("aguanta"),costo:45,v:46,a:1,f:5,c:1,lado:"frente",dato:n=>f("da +")+12*n+f("% de defensa a los claros vecinos")},hongo:{nombre:f("Hongo nodriza"),corto:f("cría al lado"),costo:50,v:18,a:0,f:1,c:5,lado:"fondo",dato:n=>f("cría acá y en cada claro vecino, hasta ")+(4+4*n)+f(" bichos")},helecho:{nombre:f("Helecho escarcha"),corto:f("frena"),costo:45,v:20,a:2,f:2,c:1,lado:"frente",dato:n=>f("los enemigos cercanos van ")+(25+12*n)+f("% más lento")},catapulta:{nombre:f("Lanzasemillas"),corto:f("bombardea"),costo:70,v:20,a:3,f:0,c:0,lado:"frente",dato:n=>f("cada 6 s saca ")+2*n+f(" bichos de un claro enemigo a distancia")},liana:{nombre:f("Liana veloz"),corto:f("acelera"),costo:35,v:16,a:1,f:1,c:3,lado:"fondo",dato:n=>f("la tropa que sale de acá va ")+(35+25*n)+f("% más rápido")},magma:{nombre:f("Flor de magma"),corto:f("quema"),costo:55,v:24,a:5,f:2,c:0,lado:"frente",dato:n=>f("quema ")+Na(.8*n)+f(" por segundo a quien ataque acá o al lado")},loto:{nombre:f("Loto dorado"),corto:f("mucha savia"),costo:65,v:12,a:0,f:0,c:3,lado:"fondo",dato:n=>Na(2.4*n)+f(" de savia por segundo, pero se defiende mal")},carnivora:{nombre:f("Carnívora"),corto:f("devora"),costo:60,v:26,a:4,f:2,c:1,lado:"frente",dato:n=>f("cada 7 s se come ")+(2+2*n)+f(" enemigos de un bocado")},bomba:{nombre:f("Cactus bomba"),corto:f("explota"),costo:40,v:10,a:2,f:0,c:0,lado:"frente",dato:n=>f("si la toman, explota y mata ")+(6+6*n)},diente:{nombre:f("Diente de león"),corto:f("toma claros"),costo:60,v:14,a:2,f:0,c:2,lado:"frente",dato:n=>f("cada ")+(15-3*n)+f(" s saca ")+2*n+f(" de un claro vecino, y si queda vacío es tuyo")},prisma:{nombre:f("Prisma"),corto:f("potencia"),costo:55,v:30,a:1,f:3,c:2,lado:"fondo",dato:n=>f("las plantas vecinas rinden ")+20*n+f("% más")},madre:{nombre:f("Árbol madre"),corto:f("savia y bichos"),costo:120,v:40,a:1,f:3,c:4,lado:"fondo",dato:n=>Na(1*n)+f(" de savia y cría, hasta ")+(14+8*n)+f(" bichos")}},WM={a:4,f:3,c:4};function hi(n,e){let t=n==="corazon"?WM:Qt[n];return{vida:n==="corazon"?60+25*e:Math.round(t.v*(1+.5*(e-1))),ataque:ts(t.a*.1*(.6+.4*e)),defensa:ts(t.f*.1*(.7+.3*e)),cura:ts(t.c*.12*(.6+.4*e))}}var Ss=(n,e)=>e.k==="corazon"?n.era[e.d]:e.n,ii=(n,e)=>e.k?Math.round(hi(e.k,Ss(n,e)).vida*(1+.1*$o(n,e.d,3))*(xr(n,"fragil")?.5:1)):0,Yu=[{id:"raices",nombre:f("Raíces hondas"),dato:n=>f("Empezás cada batalla con ")+15*n+f(" de savia extra")},{id:"savia",nombre:f("Savia espesa"),dato:n=>f("Entra ")+5*n+f("% más de savia")},{id:"crias",nombre:f("Crías sanas"),dato:n=>f("Tus bichos nacen ")+5*n+f("% más rápido")},{id:"corteza",nombre:f("Corteza dura"),dato:n=>f("Tus plantas tienen ")+10*n+f("% más de vida")},{id:"colmillos",nombre:f("Colmillos"),dato:n=>f("Tus bichos pegan ")+3*n+f("% más fuerte")}],Jo=[4,8,14],tf=n=>n.reduce((e,t)=>e+Jo.slice(0,t).reduce((i,s)=>i+s,0),0),$o=(n,e,t)=>e===1&&n.mej&&n.mej[t]||0,xr=(n,e)=>n.pl.regla===e,Ti=[{id:"comun",nombre:f("Común"),corto:f("parejo en todo"),atq:1,vid:1,vel:1,rom:1,cur:0,cri:1,era:1},{id:"blindado",nombre:f("Blindado"),corto:f("aguanta mucho, camina lento"),atq:.9,vid:1.85,vel:.75,rom:.85,cur:0,cri:.84,era:1},{id:"veloz",nombre:f("Veloz"),corto:f("llega antes, aguanta menos"),atq:1,vid:.82,vel:1.7,rom:.8,cur:0,cri:1.05,era:1},{id:"escupidor",nombre:f("Escupidor"),corto:f("pega fuerte, es frágil"),atq:1.85,vid:.76,vel:.95,rom:1.1,cur:0,cri:.92,era:2},{id:"taladro",nombre:f("Taladro"),corto:f("rompe plantas y muros"),atq:.98,vid:1.08,vel:.92,rom:3,cur:0,cri:.93,era:2},{id:"sanador",nombre:f("Sanador"),corto:f("cura a su grupo en la pelea"),atq:.7,vid:1,vel:1,rom:.7,cur:1,cri:.8,era:3}],Ba=15,Oa=Ti.length,Ai=n=>Ti.map((e,t)=>t===n?1:0),Nn=(n,e)=>{let t=0;for(let i=0;i<Oa;i++)t+=n[i]*Ti[i][e];return t},Gu=(n,e,t)=>{let i=n.tr+e;if(i<=1e-6){n.mx=t.slice();return}n.mx=n.mx.map((s,r)=>(s*Math.max(0,n.tr)+t[r]*e)/i),n.tr=i},vr=n=>n==="corazon"||n==="nido"||n==="madre"||n==="hongo",qr={costo:[50,90,140],vida:[35,70,115]},Ys={costo:[60,100,150],pega:[.45,.9,1.4]},Zr=n=>n.mu?qr.vida[n.mu-1]:0,Ko=n=>{let e=0;for(let t=1;t<=n.n;t++)e+=Zu(n.k,t);return Math.floor(e/2)},Jr=["flor","nido","espino"],Ui=Object.keys(Qt).filter(n=>!Jr.includes(n)),Vu=[null,"corazon",...Object.keys(Qt)],ns=3,Qo=n=>Ui.slice(0,Math.min(Ui.length,Math.floor(n/4))),dn=[{id:"tierra",nombre:f("Tierra"),regla:f("Sin sorpresas: ideal para aprender."),mundos:[f("Musgo"),f("Pradera"),f("Arcilla"),f("Raíz")]},{id:"lluvia",nombre:f("Lluvia"),regla:f("Cuando llueve, la savia rinde 40% más y todos caminan más lento."),general:"lluvia",mundos:[f("Llovizna"),f("Charco"),f("Aguacero"),f("Diluvio")]},{id:"fuego",nombre:f("Fuego"),regla:f("Se prenden claros. Sacá la tropa cuando veas el aviso."),golpe:["fuego"],cada:11,mundos:[f("Chispa"),f("Brasa"),f("Hoguera"),f("Incendio")]},{id:"hielo",nombre:f("Hielo"),regla:f("Algunos claros se congelan: ni crían ni dejan salir tropa."),golpe:["hielo"],cada:9,mundos:[f("Escarcha"),f("Nevada"),f("Glaciar"),f("Ventisca")]},{id:"rayo",nombre:f("Rayo"),regla:f("Caen rayos que matan media tropa. El aviso dura poco."),golpe:["rayo"],cada:8,mundos:[f("Nubarrón"),f("Relámpago"),f("Trueno"),f("Tormenta")]},{id:"arena",nombre:f("Arena"),regla:f("La tormenta de arena frena la tropa y ciega a los espinos."),general:"arena",mundos:[f("Duna"),f("Espejismo"),f("Oasis"),f("Simún")]},{id:"lava",nombre:f("Lava"),regla:f("La lava brota en los claros y quema a quien esté ahí."),golpe:["lava"],cada:9,mundos:[f("Fumarola"),f("Basalto"),f("Cráter"),f("Erupción")]},{id:"esporas",nombre:f("Esporas"),regla:f("Nubes tóxicas frenan las crías y enferman la tropa."),golpe:["veneno"],cada:9,mundos:[f("Ciénaga"),f("Moho"),f("Bruma"),f("Pantano")]},{id:"meteoritos",nombre:f("Meteoritos"),regla:f("Un meteorito mata casi toda la tropa y baja un nivel la planta."),golpe:["meteorito"],cada:11,mundos:[f("Cometa"),f("Impacto"),f("Enjambre"),f("Cinturón")]},{id:"viento",nombre:f("Viento"),regla:f("Con las ráfagas todos corren 70% más: atacá y defendé rápido."),general:"viento",mundos:[f("Brisa"),f("Ráfaga"),f("Vendaval"),f("Ciclón")]},{id:"cristal",nombre:f("Cristal"),regla:f("La luz rebota: todo lo que dispara llega 40% más lejos."),general:"cristal",fijo:!0,mundos:[f("Cuarzo"),f("Amatista"),f("Geoda"),f("Espectro")]},{id:"eclipse",nombre:f("Eclipse"),regla:f("Durante el eclipse casi no hay savia, pero se cría 70% más."),general:"eclipse",mundos:[f("Penumbra"),f("Ocaso"),f("Umbra"),f("Medianoche")]},{id:"origen",nombre:f("Origen del Óxido"),regla:f("Rayos, meteoritos y eclipses, todo junto."),general:"eclipse",golpe:["rayo","meteorito"],cada:9,mundos:[f("Ceniza"),f("Núcleo")]}],Zo={fuego:{aviso:4,dura:6,quema:.07},hielo:{aviso:2.5,dura:9},rayo:{aviso:2.5,dura:0,mata:.5},lava:{aviso:4,dura:8,quema:.09},veneno:{aviso:3,dura:10,quema:.035},meteorito:{aviso:5,dura:0,mata:.7}},Si=[null,...Object.keys(Zo)],nf={corazon:{nombre:f("Tomá el Corazón de Óxido")},conquista:{nombre:f("Llegá a tener {v} claros")},rescate:{nombre:f("Tomá el claro dorado y aguantalo {v} segundos")},aguante:{nombre:f("Aguantá {m} sin perder tu Corazón")},sinnido:{nombre:f("Tomá el Corazón de Óxido sin plantar Nidos")},jefe:{nombre:f("Derrotá al jefe: {j}")}},Bi=[{id:"escarabajo",nombre:f("Escarabajo Herrumbre"),corto:f("Pisa fuerte: los claros vecinos pierden parte de la tropa."),n:130,pega:1.3,cada:13},{id:"reina",nombre:f("Reina Colmena"),corto:f("Pare bichos y los manda a tus claros."),n:160,pega:1.5,cada:15},{id:"gusano",nombre:f("Gusano Taladro"),corto:f("Se entierra y aparece en tu frontera."),n:190,pega:1.7,cada:21},{id:"arana",nombre:f("Araña de Cristal"),corto:f("Teje telarañas que congelan tus claros."),n:320,pega:2.4,cada:14},{id:"coloso",nombre:f("Coloso del Núcleo"),corto:f("Usa los golpes de todos los demás jefes."),n:230,pega:1.6,cada:16}],el={abundancia:{nombre:f("Lluvia de savia"),dato:f("Entra 80% más de savia para los dos.")},sequia:{nombre:f("Sequía"),dato:f("Entra 40% menos de savia, pero los dos arrancan con 140.")},veloces:{nombre:f("Todos corren"),dato:f("La tropa camina 60% más rápido.")},adultos:{nombre:f("Sin infancia"),dato:f("Los dos arrancan en la etapa 2.")},fragil:{nombre:f("Plantas de papel"),dato:f("Todas las plantas tienen la mitad de vida.")},bombardeo:{nombre:f("Cielo enojado"),dato:f("Caen rayos, lava, hielo y meteoritos sin parar.")},criadero:{nombre:f("Superpoblación"),dato:f("Los bichos nacen 60% más rápido.")},jefe:{nombre:f("Visita del jefe"),dato:f("Un jefe camina por el planeta. Derrotalo para ganar.")}},XM=30,b0=13,Oi=dn.flatMap((n,e)=>n.mundos.map(t=>({nombre:t,amb:e}))).map((n,e)=>{let t=e/49;return{...n,num:e+1,n:Math.round(18+24*t),ia:ts(.42+.72*t),cada:ts(5.8-4*Math.pow(t,.9)),espera:Math.round(85-73*Math.pow(t,.7)),salvaje:Math.round(4+9*t),base:Math.round(60+50*t),semilla:11+e*37,mazo:Ui.slice(0,Math.floor(e/4)).filter((i,s,r)=>s>=r.length-4)}}).map(n=>YM(n));function YM(n){let e=(n.num-1)/49,t=n.num%10,i=t===0?"jefe":t===3?"conquista":t===5?"rescate":t===7?"aguante":t===9?"sinnido":"corazon";return n.meta={t:i,v:i==="conquista"?Math.ceil(n.n*.65):i==="rescate"?25:i==="aguante"?210+Math.round(e*6)*15:0},i==="jefe"&&(n.jefe=n.num/10-1,n.ia=ts(n.ia*(n.num===50?.74:.85)),n.espera=Math.max(40,n.espera)),i==="aguante"&&(n.ia=ts(n.ia*1.15),n.espera=Math.round(n.espera*.4)),n.par=Math.round((4+5*e)*2)*30,n.pierde=(1+Math.round(4*e))*(i==="jefe"?3:1),n}var sf=n=>[n.meta&&n.meta.t==="jefe"?"jefe":"ganar",n.meta&&n.meta.t==="aguante"?"tierra":"rapido","cuida"],ju=n=>Math.ceil(n.n*.3),rf=n=>n.fin!==1?0:1|((n.pl.meta&&n.pl.meta.t==="aguante"?n.nodos.filter(e=>e.d===1).length>=ju(n.pl):n.t<=n.pl.par)?2:0)|((n.cta?n.cta.pe:99)<=n.pl.pierde?4:0);function qu(n){let e=2166136261;for(let c of"brotal"+n)e=Math.imul(e^c.charCodeAt(0),16777619)>>>0;let t=c=>(e=Math.imul(e^e>>>15,2246822519)>>>0,e=(e^e>>>13)>>>0,e%c),i=Object.keys(el),s=i[t(i.length)],r=Ui.slice(),a=c=>Array.from({length:c},()=>r.splice(t(r.length),1)[0]),l=a(3);return{nombre:"",amb:t(dn.length),num:0,diario:n,regla:s,presta:l,n:28,ia:s==="sequia"?.8:.72,cada:3.4,espera:45,salvaje:7,base:s==="sequia"?140:60,semilla:1+t(1e6),mazo:a(2),meta:{t:s==="jefe"?"jefe":"corazon",v:0},...s==="jefe"?{jefe:t(4)}:{},par:420,pierde:s==="jefe"?9:3}}var tl=[[f("Fácil"),.55,4.8,60],[f("Normal"),.9,2.9,30],[f("Difícil"),1.25,1.8,14]],ka=(n,e,t="solo")=>{let[,i,s,r]=tl[e];return{nombre:dn[n].nombre,amb:n,num:0,n:t==="coop"?37:30,ia:t==="coop"?ts(i*1.36):i,cada:t==="coop"?ts(s*.8,1):s,espera:r,salvaje:7,base:60,semilla:1,mazo:e?["roble","catapulta","loto"].slice(0,e+1):[]}},af=(n,e)=>e.k==="corazon"?10+5*n.era[e.d]:0,$r=(n,e,t=1)=>e.fx==="hielo"?0:Math.max(0,Math.floor((e.tr-af(n,e))*t+1e-6)),As=[0,110,260,460],Ga={2:[["caparazon",f("Caparazón"),f("+30% de vida para tus bichos")],["alas",f("Alas"),f("Tus bichos se mueven 50% más rápido")]],3:[["cosecha",f("Cosecha"),f("+35% de savia en todo el planeta")],["espinas",f("Espinas vivas"),f("Tus espinos pegan el doble")]],4:[["marea",f("Marea"),f("Tus nidos crían 50% más rápido")],["titanes",f("Titanes"),f("+40% de ataque: bichos gigantes")]]},of=[2,3,4].flatMap(n=>Ga[n].map(e=>e[0])),En=n=>(n.sem=n.sem*1664525+1013904223>>>0,n.sem/4294967296),Va=(n,e,t)=>n.mut[e].includes(t),yn=(n,e,t)=>!!e&&!!t&&n.eq[e]===n.eq[t],jr=(n,e)=>n.cl.on===e,bs=(n,e)=>e?(1+.3*(n.era[e]-1))*(1+.03*$o(n,e,4))*(Va(n,e,"titanes")?1.4:1):.7,Ni=(n,e)=>e?(1+.3*(n.era[e]-1))*(Va(n,e,"caparazon")?1.3:1):1,E0=(n,e)=>.15*(xr(n,"veloces")?1.6:1)*(Va(n,e,"alas")?1.5:1)*(jr(n,"lluvia")?.7:jr(n,"arena")?.65:jr(n,"viento")?1.7:1),T0=n=>jr(n,"cristal")?1.4:1,nl=n=>Math.round(Qt[n.k].costo*(1+n.n*.9)),Zu=(n,e)=>e<2?Qt[n].costo:nl({k:n,n:e-1}),il=(n,e)=>Math.min(3,n.era[e]),Ju=(n,e)=>e===1&&!!n.pl.meta&&n.pl.meta.t==="sinnido",gr=(n,e,t)=>!(t==="nido"&&Ju(n,e))&&(Jr.includes(t)||n.mazo[e].includes(t)),$u=(n,e,t)=>{let i=0;for(let s of e.v){let r=n.nodos[s];r.k===t&&yn(n,r.d,e.d)&&(i+=r.n)}return i},Ua=(n,e)=>1+.2*$u(n,e,"prisma"),sl=(n,e)=>{let t=$u(n,e,"hongo");return Math.max(e.k==="corazon"?(Ju(n,e.d)?44:30)+14*n.era[e.d]:e.k==="nido"?10+8*e.n:e.k==="madre"?14+8*e.n:e.k==="hongo"?4+4*e.n:0,t?4+4*t:0)};function w0(n,e){if(e.fx==="hielo"||e.fx==="veneno")return 0;let t=Ua(n,e),i=(Va(n,e.d,"marea")?1.5:1)*(jr(n,"eclipse")?1.7:1);return((e.k==="corazon"?Ju(n,e.d)?.8:.32:0)+(e.k==="nido"?.2*e.n*t*i:e.k==="madre"?.22*e.n*t*i:e.k==="hongo"?.08*e.n*t*i:0)+.07*$u(n,e,"hongo")*i)*n.fac[e.d]*(1+.05*$o(n,e.d,2))*(xr(n,"criadero")?1.6:1)}function rl(n,e){let t=0;for(let i of n.nodos)i.d===e&&i.fx!=="hielo"&&(t+=i.k==="corazon"?2:i.k==="flor"?1.2*i.n*Ua(n,i):i.k==="loto"?2.4*i.n*Ua(n,i):i.k==="madre"?i.n*Ua(n,i):0);return t*(Va(n,e,"cosecha")?1.35:1)*(jr(n,"lluvia")?1.4:jr(n,"eclipse")?.35:1)*n.fac[e]*(1+.05*$o(n,e,1))*(xr(n,"abundancia")?1.8:xr(n,"sequia")?.6:1)}var lf=()=>({cr:0,to:0,pe:0,sa:0,ma:0,pl:{},his:[]}),Ws=(n,e,t,i)=>{if(!n.cta||!(i>0))return;let s=n.cta.pl[e]||(n.cta.pl[e]={s:0,b:0,m:0});s[t]+=i};function Es(n,e={}){typeof n=="number"&&(n=Oi[n]);let t=e.modo||"solo",i={v:2,modo:t,pl:n,sem:(e.semilla||n.semilla)>>>0,t:0,nodos:[],esc:[],savia:[0,60,t==="duelo"?60:n.base,60],era:[0,1,1,1],mut:[[],[],[],[]],eq:[0,1,2,1],fac:[1,1,t==="duelo"?1:n.ia,1],mazo:[[],e.mazo||[],t==="duelo"?e.mazo2||[]:n.mazo||[],e.mazo2||[]],cpu:t==="duelo"?[]:[2],mej:t==="solo"?(e.mej||[0,0,0,0,0]).slice(0,5):null,cta:lf(),tc:0,mt:0,fin:0,tIA:0,id:1,cl:{on:dn[n.amb].fijo?dn[n.amb].general:null,t:14,g:12}};for(let u=0;u<5;u++)En(i);let s=n.n,r=Math.PI*(3-Math.sqrt(5));for(let u=0;u<s;u++){let h=1-2*(u+.5)/s,d=Math.sqrt(1-h*h),g=u*r,p=.22/Math.sqrt(s/12),M=[Math.cos(g)*d+(En(i)-.5)*p,h+(En(i)-.5)*p,Math.sin(g)*d+(En(i)-.5)*p],x=Math.hypot(...M);i.nodos.push({p:M.map(_=>ts(_/x,5)),v:[],d:0,k:null,n:0,tr:n.salvaje+Math.floor(En(i)*4),rel:0,vida:0,mx:Ai(0),cr:0,mu:0,mv:0,to:0,fx:null,ft:0,ax:null,av:0,auto:-1,ao:0})}let a=1.22*Math.sqrt(4*Math.PI/s),l=(u,h)=>Ei(i.nodos[u].p,i.nodos[h].p);i.nodos.forEach((u,h)=>i.nodos.forEach((d,g)=>{g>h&&l(h,g)<a&&(u.v.push(g),d.v.push(h))}));let o=[0,0,0];i.nodos.forEach((u,h)=>i.nodos.forEach((d,g)=>{let p=l(h,g);g>h&&p>o[2]&&(o=[h,g,p])}));let c=[[1,o[0]],[2,o[1]]];if(t==="coop"){let u=[-9,0];i.nodos.forEach((h,d)=>{if(d===o[0]||d===o[1])return;let g=l(d,o[0]),p=Math.min(g,1.15)*2+l(d,o[1]);g>a*1.5&&p>u[0]&&(u=[p,d])}),c.push([3,u[1]])}for(let[u,h]of c)Object.assign(i.nodos[h],{d:u,k:"corazon",n:1,tr:24,vida:hi("corazon",1).vida});for(let[u,h]of c)i.nodos[h].v.filter(d=>!i.nodos[d].d).sort((d,g)=>l(d,h)-l(g,h)).slice(0,2).forEach(d=>Object.assign(i.nodos[d],{d:u,tr:0}));xr(i,"adultos")&&(i.era=[0,2,2,2]),xr(i,"sequia")&&(i.savia=[0,140,140,140]),i.savia[1]+=15*$o(i,1,0);for(let[,u]of c)i.nodos[u].vida=ii(i,i.nodos[u]);if(n.meta&&n.meta.t==="rescate"){let u=[9,-1];i.nodos.forEach((h,d)=>{if(h.d)return;let g=Math.abs(l(d,o[0])-l(d,o[1]))+.15*Math.max(l(d,o[0]),l(d,o[1]));g<u[0]&&(u=[g,d])}),i.oro=u[1],i.nodos[i.oro].tr=n.salvaje+8}if(Number.isInteger(n.jefe)){let u=Bi[n.jefe];i.jefe={c:n.jefe,d:2,n:u.n,max:u.n,mx:Ai(0),i:o[1],a:-1,t:0,esp:6,hab:u.cada,pos:i.nodos[o[1]].p}}return i}function cf(n,e,t,i){let s=n.nodos[t];return!s||s.d!==e||s.k||!Qt[i]||!gr(n,e,i)||n.savia[e]<Qt[i].costo?!1:(n.savia[e]-=Qt[i].costo,s.k=i,s.n=1,s.rel=0,s.vida=ii(n,s),!0)}function uf(n,e,t){let i=n.nodos[t];if(!i||i.d!==e||!i.k||i.k==="corazon"||i.n>=il(n,e))return!1;let s=nl(i);return n.savia[e]<s?!1:(n.savia[e]-=s,i.n++,i.vida=ii(n,i),!0)}var C0=(n,e,t)=>{let i=n.nodos[t];return i&&i.d===e&&i.k==="corazon"?i:null};function F0(n,e,t){let i=n.nodos[t];if(!i||i.d!==e||!i.k||i.k==="corazon")return!1;let s=Ko(i);return n.savia[e]=Math.min(999,n.savia[e]+s),i.k=null,i.n=0,i.vida=0,i.cr=0,s||!0}function hf(n,e,t,i){let s=n.nodos[t];return!s||s.d!==e||!vr(s.k)||!Ti[i]||s.cr===i||Ti[i].era>n.era[e]||n.savia[e]<Ba?!1:(n.savia[e]-=Ba,s.cr=i,!0)}function df(n,e,t){let i=C0(n,e,t);return!i||i.mu>=3||n.savia[e]<qr.costo[i.mu]?!1:(n.savia[e]-=qr.costo[i.mu],i.mu++,i.mv=Zr(i),!0)}function ff(n,e,t){let i=C0(n,e,t);return!i||i.to>=3||n.savia[e]<Ys.costo[i.to]?!1:(n.savia[e]-=Ys.costo[i.to],i.to++,!0)}function pf(n,e,t){let i=n.era[e];if(i>=4||n.savia[e]<As[i]||!Ga[i+1].some(s=>s[0]===t))return!1;n.savia[e]-=As[i],n.era[e]++,n.mut[e].push(t);for(let s of n.nodos)s.d===e&&s.k==="corazon"&&(s.vida=Math.min(ii(n,s),s.vida+40));return!0}function Ha(n,e,t,i){if(t===i)return null;let s={[t]:-1},r=[t];for(;r.length;){let a=r.shift();for(let l of n.nodos[a].v)if(!(l in s)){if(s[l]=a,l===i){let o=[i],c=a;for(;c!==-1;)o.unshift(c),c=s[c];return o}yn(n,n.nodos[l].d,e)&&r.push(l)}}return null}var Wa=(n,e,t)=>!!n.jefe&&n.jefe.n>0&&n.nodos[t].k==="corazon"&&!yn(n,n.nodos[t].d,e),_r=(n,e)=>!!n.jefe&&n.jefe.n>0&&n.jefe.a<0&&n.jefe.i===e;function mf(n,e,t,i){let s=n.nodos[t];return!s||s.d!==e||i===t||i>=0&&(!n.nodos[i]||!yn(n,n.nodos[i].d,e))?!1:(s.auto=i,s.ao=e,!0)}function R0(n,e,t){let i=0;return n.nodos.forEach((s,r)=>{s.d===e&&r!==t&&(vr(s.k)||sl(n,s)>0)&&(i+=mf(n,e,r,t)?1:0)}),n.nodos[t]&&(n.nodos[t].auto=-1),i}function jM(n,e){n.nodos.forEach((t,i)=>{if(!(t.auto>=0))return;let s=n.nodos[t.auto];if(t.d!==t.ao||!s){t.auto=-1;return}if(!yn(n,s.d,t.d)){e.push({e:"sinauto",i,d:t.d}),t.auto=-1;return}if(t.ax||_r(n,i))return;let r=$r(n,t);r>=5&&za(n,t.d,i,t.auto,(r-1)/Math.max(1,t.tr-af(n,t)))})}function za(n,e,t,i,s=1){let r=n.nodos[t];if(!r||!n.nodos[i]||r.d!==e||Wa(n,e,i)||n.esc.some(o=>o.sitio&&o.ruta[o.i]===t))return 0;let a=$r(n,r,s);if(a<1)return 0;let l=Ha(n,e,t,i);return l?(r.tr-=a,n.esc.push({id:n.id++,d:e,n:a,ruta:l,i:0,t:0,v:r.k==="liana"?1.35+.25*r.n:1,mx:r.mx.slice(),sitio:!1,pelea:!1}),a):0}var yr=(n,e,t)=>n.nodos[t].v.filter(i=>n.nodos[i].d===e),al=(n,e,t,i=1)=>yr(n,e,t).reduce((s,r)=>s+$r(n,n.nodos[r],i),0),I0=(n,e,t)=>{let i={tr:0,mx:Ai(0)};for(let s of yr(n,e,t))Gu(i,$r(n,n.nodos[s]),n.nodos[s].mx);return i.mx};function gf(n,e,t,i=1){return yr(n,e,t).reduce((s,r)=>s+za(n,e,r,t,i),0)}function P0(n,e,t,i=1){return n.nodos.reduce((s,r,a)=>s+(r.d===e&&a!==t?za(n,e,a,t,i):0),0)}function Ku(n,e,t){if(!Array.isArray(t)||n.fin)return!1;let[i,s,r]=t,a=Number.isInteger(s)&&s>=0&&s<n.nodos.length;if(i==="evolucionar")return typeof s=="string"&&pf(n,e,s);if(!a)return!1;if(i==="construir")return typeof r=="string"&&Object.hasOwn(Qt,r)&&cf(n,e,s,r);if(i==="subir")return uf(n,e,s);if(i==="vender")return F0(n,e,s);if(i==="muro")return df(n,e,s);if(i==="torre")return ff(n,e,s);if(i==="auto")return Number.isInteger(r)&&r<n.nodos.length&&mf(n,e,s,Math.max(-1,r));if(i==="todos")return n.nodos[s].d===e&&R0(n,e,s);if(i==="clase")return Number.isInteger(r)&&hf(n,e,s,r);let l=r===.5?.5:1;return i==="atacar"?yn(n,e,n.nodos[s].d)?!1:gf(n,e,s,l):i==="reunir"&&yn(n,e,n.nodos[s].d)?P0(n,e,s,l):!1}var L0=(n,e)=>Math.max(.6,1.1+(e.k==="corazon"?1.4:e.k?hi(e.k,e.n).defensa:0)+(e.k==="roble"?.2*e.n:e.k==="loto"?-.35:0)+(e.d?.12*$u(n,e,"roble"):0)),Hu=.42;function ol(n,e,t,i,s=I0(n,e,t)){let r=n.nodos[t],a=bs(n,e)*Nn(s,"atq"),l=Ni(n,e)*Nn(s,"vid"),o=bs(n,e)*Nn(s,"rom"),c=bs(n,r.d)*Nn(r.mx,"atq")*L0(n,r);if(_r(n,t)){let u=n.jefe;return i*i*a*Xs*l/(2*Bi[u.c].pega*u.n)}if(Wa(n,e,t))return 0;if(r.k==="bomba"&&(i-=Math.min(i,(6+6*r.n)*.5)),r.k&&r.d&&i>0){let u=hi(r.k,Ss(n,r));r.mv>0&&(i=Math.max(0,i-(r.tr*c*Xs*.6+u.ataque)/l*r.mv/(i*o*Hu))),i>0&&(i=Math.max(0,i-u.ataque*r.vida*(1+u.defensa)/(i*o*Hu))),r.to&&(i=Math.max(0,i-Ys.pega[r.to-1]*9))}return r.tr<.5?i>0?9:0:i*i*a*l/(r.tr*r.tr*c*Ni(n,r.d)*Nn(r.mx,"vid"))}function Qu(n,e){let t=n.nodos[e.ruta[e.i]].p;if(e.sitio||e.i>=e.ruta.length-1)return t;let i=n.nodos[e.ruta[e.i+1]].p,s=Ei(t,i),r=Math.sin(s),a=Math.sin((1-e.t)*s)/r,l=Math.sin(e.t*s)/r;return[t[0]*a+i[0]*l,t[1]*a+i[1]*l,t[2]*a+i[2]*l]}function qM(n,e,t){let i=xr(n,"bombardeo")?{...dn[n.pl.amb],golpe:["rayo","lava","hielo","meteorito","fuego"],cada:4.5}:dn[n.pl.amb],s=n.cl;if(i.general&&!i.fijo&&(s.g-=e,s.g<=0&&(s.on=s.on?null:i.general,s.g=s.on?b0:XM-b0,t.push({e:"clima",on:s.on?1:0}))),i.golpe&&(s.t-=e,s.t<=0)){let r=n.nodos.map((o,c)=>c).filter(o=>n.nodos[o].k!=="corazon"&&!n.nodos[o].ax&&!n.nodos[o].fx),a=r.filter(o=>n.nodos[o].d),l=a.length&&En(n)<.7?a:r;if(s.t=i.cada*(.75+En(n)*.5),l.length){let o=l[Math.floor(En(n)*l.length)],c=n.nodos[o];c.ax=i.golpe[Math.floor(En(n)*i.golpe.length)],c.av=Zo[c.ax].aviso,t.push({e:"aviso",i:o,x:Si.indexOf(c.ax),d:c.d})}}n.nodos.forEach((r,a)=>{if(!r.ax||(r.av-=e,r.av>0))return;let l=Zo[r.ax];if(t.push({e:"golpe",i:a,x:Si.indexOf(r.ax),d:r.d}),l.dura&&(r.fx=r.ax,r.ft=l.dura),l.mata){r.tr*=1-l.mata;for(let o of n.esc)o.sitio&&o.ruta[o.i]===a&&(o.n*=1-l.mata)}r.ax==="meteorito"&&r.k&&(--r.n<1&&(r.k=null,r.n=0),r.vida=Math.min(r.vida,ii(n,r))),r.ax=null,r.av=0})}var Xs=.34;function xf(n,e){let t=KM(n,e);if(n.espejo||!n.cta)return t;for(let i of t)i.e==="captura"&&(i.d===1?n.cta.to++:i.antes===1&&n.cta.pe++);return t}function ZM(n,e){n.cta&&(n.nodos.forEach(s=>{if(s.d!==1||s.fx==="hielo")return;let r=Ua(n,s),a=s.k==="flor"?1.2*s.n*r:s.k==="loto"?2.4*s.n*r:s.k==="madre"?s.n*r:0;Ws(n,s.k,"s",a)}),n.cta.sa+=rl(n,1),Math.round(n.t)%5===0&&n.cta.his.length<720&&n.cta.his.push([n.nodos.filter(s=>s.d===1).length,n.nodos.filter(s=>s.d===2).length])),jM(n,e);let t=n.pl.meta;if(!t||n.fin)return;let i=!1;t.t==="conquista"?i=n.nodos.filter(s=>s.d===1).length>=t.v:t.t==="aguante"?i=n.t>=t.v:t.t==="rescate"&&(n.mt=n.nodos[n.oro].d===1?n.mt+1:0,i=n.mt>=t.v),i&&(n.fin=1,e.push({e:"fin",d:1}))}function JM(n,e,t){let i=n.jefe,s=n.nodos,r=Bi[i.c];if(i.n<=0)return;let a=c=>s[c].d&&!yn(n,s[c].d,2),l=n.t<75;if(i.a>=0){let c=s[i.i].p,u=s[i.a].p,h=Ei(c,u);if(i.t+=.06*e/h,i.t>=1)i.i=i.a,i.a=-1,i.t=0,i.esp=11,i.pos=s[i.i].p,t.push({e:"pisa",i:i.i,d:s[i.i].d}),s[i.i].d||(Object.assign(s[i.i],{d:2,tr:5,mx:Ai(0),cr:0}),t.push({e:"captura",i:i.i,d:2,antes:0}));else{let d=Math.sin(h),g=Math.sin((1-i.t)*h)/d,p=Math.sin(i.t*h)/d;i.pos=[0,1,2].map(M=>c[M]*g+u[M]*p)}return}let o=s[i.i];if(i.pos=o.p,a(i.i)){let c=o.tr*bs(n,o.d)*Nn(o.mx,"atq")*Xs*e+(o.k?hi(o.k,Ss(n,o)).ataque*2*e:0);if(i.n-=c,o.d===1&&n.cta&&(n.cta.ma+=c),o.mv>0)o.mv=Math.max(0,o.mv-r.pega*2.5*e);else if(o.tr=Math.max(0,o.tr-r.pega*e/(Ni(n,o.d)*Nn(o.mx,"vid"))),o.tr<=.4&&o.k&&(o.vida-=r.pega*2*e),o.tr<=.4&&(!o.k||o.vida<=0)){let u=o.d,h=o.k==="corazon";if(Object.assign(o,{d:2,tr:5,mx:Ai(0),cr:0,mu:0,mv:0,to:0}),(h||o.k&&--o.n<1)&&(o.k=null,o.n=0),o.vida=ii(n,o)*.4,t.push({e:"captura",i:i.i,d:2,antes:u}),h){n.fin=2,t.push({e:"fin",d:2});return}}}else if(!l&&(i.esp-=e,i.esp<=0&&!n.esc.some(c=>c.sitio&&c.ruta[c.i]===i.i))){let c=$M(n,i.i,a);c&&c.length>1?(i.a=c[1],i.t=0):i.esp=4}if(!l&&(i.hab-=e)<=0){i.hab=r.cada;let c=i.c===4?Math.floor(En(n)*4):i.c,u=s.map((h,d)=>d).filter(h=>s[h].d===1&&s[h].k!=="corazon").sort((h,d)=>Ei(s[h].p,i.pos)-Ei(s[d].p,i.pos));if(c===0){for(let h of[i.i,...o.v])a(h)&&(s[h].tr*=.7);t.push({e:"jefe",i:i.i,x:0})}else if(c===1&&o.d===2){let h=0;for(let d of u){if(h>1)break;let g=Ha(n,2,i.i,d);g&&(h++,n.esc.push({id:n.id++,d:2,n:5+2*n.era[2]+i.c,ruta:g,i:0,t:0,v:1,mx:Ai(0),sitio:!1,pelea:!1}))}t.push({e:"jefe",i:i.i,x:1})}else if(c===2&&!a(i.i)){let h=s.map((d,g)=>g).filter(d=>d!==i.i&&!a(d)&&s[d].k!=="corazon"&&s[d].v.some(a));if(h.length){let d=i.i;i.i=h[Math.floor(En(n)*h.length)],i.pos=s[i.i].p,i.esp=5,s[i.i].d||(Object.assign(s[i.i],{d:2,tr:5,mx:Ai(0),cr:0}),t.push({e:"captura",i:i.i,d:2,antes:0})),t.push({e:"jefe",i:i.i,x:2,de:d})}}else if(c===3){let h=u.slice(0,2).filter(d=>!s[d].fx);for(let d of h)s[d].fx="hielo",s[d].ft=7;h.length&&t.push({e:"jefe",i:h[0],x:3})}}}function $M(n,e,t){let i={[e]:-1},s=[e];for(;s.length;){let r=s.shift();if(r!==e&&t(r)){let a=[],l=r;for(;l!==-1;)a.unshift(l),l=i[l];return a}for(let a of n.nodos[r].v)a in i||(i[a]=r,s.push(a))}return null}function KM(n,e){let t=[];if(n.fin)return t;n.t+=e;let i=n.nodos;n.espejo||qM(n,e,t);for(let a of[1,2,3])n.savia[a]=Math.min(999,n.savia[a]+rl(n,a)*e);let s=new Set(n.esc.filter(a=>a.sitio).map(a=>a.ruta[a.i]));n.jefe&&n.jefe.n>0&&n.jefe.a<0&&s.add(n.jefe.i),i.forEach((a,l)=>{if(a.fx){let u=Zo[a.fx];if(u.quema){a.tr*=1-u.quema*e;for(let h of n.esc)h.ruta[h.i]===l&&(h.sitio||h.t<.2)&&(h.n*=1-u.quema*e)}a.ft-=e,a.ft<=0&&!n.espejo&&(a.fx=null,a.ft=0)}if(!a.d)return;let o=s.has(l);if(a.k&&a.fx!=="hielo"){let u=hi(a.k,Ss(n,a)).cura;for(let h of a.v){let d=i[h];d.k&&yn(n,d.d,a.d)&&(u+=hi(d.k,Ss(n,d)).cura*.3)}a.vida=Math.min(ii(n,a),a.vida+u*(o?.4:1)*e)}if(o)return;let c=sl(n,a);if(a.mu&&a.mv<Zr(a)&&(a.mv=Math.min(Zr(a),a.mv+.5*e)),a.tr<c){let u=w0(n,a);if(u>0){let h=Math.min(c-a.tr,u*Ti[a.cr].cri*e);Gu(a,h,Ai(a.cr)),a.d===1&&n.cta&&(n.cta.cr+=h,a.k&&Ws(n,a.k,"b",h))}}});for(let a of n.esc)a.pelea=a.sitio,a.pos=Qu(n,a);for(let a=0;a<n.esc.length;a++)for(let l=a+1;l<n.esc.length;l++){let o=n.esc[a],c=n.esc[l];if(yn(n,o.d,c.d)||Ei(o.pos,c.pos)>.11)continue;o.pelea=c.pelea=!0;let u=o.n*bs(n,o.d)*Nn(o.mx,"atq")*Xs*e/(Ni(n,c.d)*Nn(c.mx,"vid")),h=c.n*bs(n,c.d)*Nn(c.mx,"atq")*Xs*e/(Ni(n,o.d)*Nn(o.mx,"vid"));c.n-=u,o.n-=h}let r=i.filter(a=>a.k==="helecho"&&a.fx!=="hielo");for(let a of n.esc)if(!(a.n<=.4)){if(a.max=Math.max(a.max||0,a.n),a.pelea&&a.mx[5]>0&&(a.n=Math.min(a.max,a.n+a.n*a.mx[5]*.07*e)),a.sitio){let l=a.ruta[a.i],o=i[l];if(yn(n,o.d,a.d)){Gu(o,a.n,a.mx),a.n=0;continue}let c=Ni(n,a.d)*Nn(a.mx,"vid"),u=bs(n,a.d)*Nn(a.mx,"atq"),h=bs(n,a.d)*Nn(a.mx,"rom"),d=o.k&&o.d?hi(o.k,Ss(n,o)):null,g=o.mv>0;if(_r(n,l)&&!yn(n,a.d,2)){let x=n.jefe,_=n.esc.filter(b=>b.sitio&&b.ruta[b.i]===l).length;x.n-=a.n*u*Xs*e,a.d===1&&n.cta&&(n.cta.ma+=a.n*u*Xs*e),a.n-=Bi[x.c].pega*e/c/_;continue}let p=a.n*u*Xs*e/(Ni(n,o.d)*Nn(o.mx,"vid")),M=o.tr*bs(n,o.d)*Nn(o.mx,"atq")*L0(n,o)*Xs*(g?.6:1)*e/c;if(g?(o.mv=Math.max(0,o.mv-a.n*h*Hu*e),o.mv||t.push({e:"muro",i:l,d:o.d})):(o.tr-=p,a.d===1&&n.cta&&(n.cta.ma+=p)),a.n-=M,o.d===1&&n.cta&&(n.cta.ma+=M),o.mx[5]>0&&o.tr>.4&&(o.tr+=o.tr*o.mx[5]*.05*e),d&&(a.n-=d.ataque*e/c,o.d===1&&Ws(n,o.k,"m",d.ataque*e/c),!g&&o.tr<=.4&&a.n>.4&&(o.tr=Math.max(0,o.tr),o.vida-=a.n*h*Hu*e/(1+d.defensa))),n.espejo){o.vida=Math.max(o.vida,.5),d||(o.tr=Math.max(o.tr,.5)),a.n=Math.max(a.n,.5);continue}if(o.tr<=.4&&a.n>.4&&!g&&(!d||o.vida<=0)){let x=o.d,_=o.k,b=_==="bomba"?6+6*o.n:0;if(o.d=a.d,o.tr=a.n,o.mx=a.mx.slice(),o.cr=0,o.mu=o.mv=o.to=0,a.n=0,b&&(o.tr=Math.max(1,o.tr-b),o.k=null,o.n=0,t.push({e:"bum",i:l,d:x})),_==="corazon"?(n.fin=n.eq[a.d],o.k=null,o.n=0):o.k&&--o.n<1&&(o.k=null,o.n=0),o.vida=ii(n,o)*.4,t.push({e:"captura",i:l,d:o.d,antes:x}),n.fin)return t.push({e:"fin",d:n.fin}),t}}else if(!a.pelea){let l=i[a.ruta[a.i]].p,o=i[a.ruta[a.i+1]].p,c=E0(n,a.d)*a.v*Nn(a.mx,"vel"),u=1;for(let h of r)h.d&&!yn(n,h.d,a.d)&&Ei(h.p,a.pos)<.8&&(u=Math.min(u,.75-.12*h.n));if(a.t+=c*u*e/Ei(l,o),a.t>=1){a.t=0,a.i++;let h=i[a.ruta[a.i]];yn(n,h.d,a.d)?a.i===a.ruta.length-1&&(Gu(h,a.n,a.mx),a.n=0):(a.sitio=!0,t.push({e:"sitio",i:a.ruta[a.i],d:a.d,contra:h.d}))}}}if(i.forEach((a,l)=>QM(n,a,l,e,t)),!n.espejo&&(n.jefe&&(JM(n,e,t),n.jefe.n<=0&&!n.fin&&(n.jefe.n=0,n.fin=1,t.push({e:"cae",p:n.jefe.pos,d:1},{e:"fin",d:1}))),!n.fin&&(n.tc+=e)>=1&&(n.tc-=1,ZM(n,t)),n.fin))return t;for(let a of n.esc)a.n<=.4&&a.n!==0&&t.push({e:"baja",p:a.pos,d:a.d});if(n.esc=n.esc.filter(a=>a.n>.4),!n.espejo&&n.cpu.length&&(n.tIA+=e,n.tIA>=n.pl.cada)){n.tIA=0;for(let a of n.cpu)D0(n,a,t)}return t}var ef=(n,e,t)=>{let i=null;for(let s of n.jefe&&n.jefe.n>0?[...n.esc,n.jefe]:n.esc)if(!yn(n,s.d,e.d)&&s.n>.4){let r=Ei(e.p,s.pos||Qu(n,s));r<t&&(t=r,i=s)}return i};function QM(n,e,t,i,s){if(!e.k||!e.d||e.fx==="hielo")return;let r=Ua(n,e),a=T0(n),l=o=>(e.rel+=i,e.rel<o?!1:(e.rel=0,!0));if(e.to){let o=ef(n,e,.75*a);if(o){let c=Ys.pega[e.to-1]*i/(Ni(n,o.d)*Nn(o.mx,"vid"));o.n-=c,e.d===1&&Ws(n,"corazon","m",c),l(.5)&&s.push({e:"tiro",i:t,a:o.pos,d:e.d})}}if(e.k==="espino"){if(n.cl.on==="arena")return;let o=ef(n,e,.72*a);if(o){let c=.42*e.n*r*(Va(n,e.d,"espinas")?2:1)*i/Ni(n,o.d);o.n-=c,e.d===1&&Ws(n,e.k,"m",c),l(.55)&&s.push({e:"tiro",i:t,a:o.pos,d:e.d})}}else if(e.k==="magma"){let o=!1;for(let c of n.esc)c.sitio&&!yn(n,c.d,e.d)&&(c.ruta[c.i]===t||e.v.includes(c.ruta[c.i]))&&(c.n-=.8*e.n*r*i/Ni(n,c.d),o=c,e.d===1&&Ws(n,e.k,"m",.8*e.n*r*i/Ni(n,c.d)));o&&l(.4)&&s.push({e:"tiro",i:t,a:o.pos,d:e.d})}else if(e.k==="carnivora"){if(e.rel=Math.min(7,e.rel+i),e.rel>=7){let o=ef(n,e,.55*a);o&&(e.rel=0,e.d===1&&Ws(n,e.k,"m",Math.min(o.n,(2+2*e.n)*r)),o.n-=(2+2*e.n)*r,s.push({e:"mordida",i:t,a:o.pos,d:e.d}))}}else{if(n.espejo)return;if(e.k==="catapulta"){if(l(6)){let o=null,c=1.2*a;for(let u of n.nodos)if(u.d&&!yn(n,u.d,e.d)&&(u.tr>=1||u.k)){let h=Ei(u.p,e.p);h<c&&(c=h,o=u)}o&&(o.tr<1&&(o.vida=Math.max(1,o.vida-4*e.n*r)),e.d===1&&Ws(n,e.k,"m",Math.min(o.tr,2*e.n*r)),o.tr=Math.max(0,o.tr-2*e.n*r),s.push({e:"lanza",i:t,a:o.p,d:e.d}))}}else if(e.k==="diente"&&l(15-3*e.n)){let o=e.v.filter(c=>!yn(n,n.nodos[c].d,e.d)&&n.nodos[c].k!=="corazon").sort((c,u)=>n.nodos[c].tr-n.nodos[u].tr);if(o.length&&n.nodos[o[0]].k&&n.nodos[o[0]].tr<1&&n.nodos[o[0]].vida>8){let c=n.nodos[o[0]];s.push({e:"lanza",i:t,a:c.p,d:e.d}),c.vida-=5*e.n*r}else if(o.length){let c=n.nodos[o[0]];if(s.push({e:"lanza",i:t,a:c.p,d:e.d}),e.d===1&&Ws(n,e.k,"m",Math.min(c.tr,2*e.n*r)),c.tr-=2*e.n*r,c.tr<=.4){let u=c.d;c.d=e.d,c.tr=2,c.mx=Ai(0),c.cr=0,c.k&&--c.n<1&&(c.k=null,c.n=0),c.vida=ii(n,c)*.4,s.push({e:"captura",i:o[0],d:e.d,antes:u})}}}}}function D0(n,e,t=[]){let i=n.nodos,s=i.map((x,_)=>_).filter(x=>i[x].d===e),r=x=>i[x].v.some(_=>!yn(n,i[_].d,e)),a=x=>s.filter(_=>i[_].k===x).length,l=x=>x&&!yn(n,x,e);for(let x of n.esc){if(!l(x.d))continue;let _=x.ruta[x.ruta.length-1];if(i[_].d===e&&x.n>i[_].tr*.9&&(i[_].k||En(n)<.4)){let b=x.n*1.2-i[_].tr;for(let I of yr(n,e,_))b>0&&(b-=za(n,e,I,_,1))}}let o=n.era[e],c=a("flor")+a("loto"),u=a("nido")+a("hongo")+a("madre");if(o<4&&c>=o&&(u>=1||!gr(n,e,"nido"))&&n.savia[e]>=As[o]){let x=Ga[o+1];pf(n,e,x[En(n)<.5?0:1][0])&&t.push({e:"evoluciona",d:e})}let h=n.pl.num===0?!n.pl.tuto:n.pl.num>8,d=s.find(x=>i[x].k==="corazon");if(h&&d!==void 0&&c>2&&En(n)<.12){let x=i[d];x.mu<=x.to&&x.mu<o?df(n,e,d):x.to<o-1&&ff(n,e,d)}if(n.pl.num!==0?n.pl.num>4:!n.pl.tuto){let x=s.filter(_=>vr(i[_].k)&&!i[_].cr);x.length&&n.savia[e]>70&&En(n)<.2&&hf(n,e,x[Math.floor(En(n)*x.length)],1+Math.floor(En(n)*(o<2?2:o<3?4:5)))}if(!(o<4&&c>=o+1&&u>=2&&En(n)<.6))for(let x=0;x<2;x++){let _=s.filter(b=>!i[b].k);if(_.length){let b=_.find(E=>r(E)),I=_.find(E=>!r(E)),F=c<=u||!gr(n,e,"nido")?gr(n,e,"nido")||c<s.length/2.5?"flor":"espino":"nido";if(a("espino")<s.length/6&&c>1&&b!==void 0&&(F="espino"),c>1&&(u>0||!gr(n,e,"nido"))&&En(n)<.4){let E=n.mazo[e].filter(S=>n.savia[e]>=Qt[S].costo&&a(S)<=s.length/7&&(Qt[S].lado==="frente"?b:I)!==void 0);E.length&&(F=E[Math.floor(En(n)*E.length)])}cf(n,e,Qt[F].lado==="frente"&&b!==void 0?b:I!==void 0?I:_[0],F)}else{let b=s.filter(I=>i[I].k!=="corazon"&&i[I].n<il(n,e)).sort((I,F)=>i[I].n-i[F].n||(i[I].k==="nido"?-1:1))[0];b!==void 0&&uf(n,e,b)}}let p=n.cpu.includes(e)&&n.t<n.pl.espera,M=null;i.forEach((x,_)=>{if(yn(n,x.d,e)||p&&x.d||Wa(n,e,_))return;let b=al(n,e,_);if(b<3)return;let I=n.esc.some(S=>S.d===e&&S.ruta[S.ruta.length-1]===_),F=ol(n,e,_,b);if(F<1.5||I)return;let E=(_r(n,_)||n.oro===_&&e===1?10:x.k==="corazon"?9:x.k?3:1.5)+(x.d?1:0)+Math.min(3,F)*.4+En(n)-x.tr*.06;(!M||E>M[0])&&(M=[E,_])}),M&&gf(n,e,M[1]);for(let x of s)if(!r(x)&&i[x].tr>=5){let _=null;for(let b of s)if(r(b)&&b!==x){let I=Ha(n,e,x,b);I&&(!_||I.length<_.length)&&(_=I)}_&&za(n,e,x,_[_.length-1])}}var vf={duelo:[0,2,1,3],coop:[0,3,2,1]},Wu=["captura","sitio","evoluciona","fin","clima","aviso","golpe","bum","lanza","mordida","muro","sinauto"];function _f(n,e=[],t=0){let i=vf[n.modo],s=a=>Math.round(a*10),r=a=>a.map(l=>Math.round(l*1e4));return{a:t,t:s(n.t),s:i.map(a=>s(n.savia[a])),e:i.map(a=>n.era[a]),m:i.map(a=>n.mut[a].map(l=>of.indexOf(l))),f:n.fin?n.modo==="duelo"?3-n.fin:n.fin:0,c:[n.cl.on?1:0,s(n.cl.g)],n:n.nodos.map(a=>[i[a.d],Vu.indexOf(a.k),a.n,s(a.tr),Si.indexOf(a.fx),s(a.ft),Si.indexOf(a.ax),s(a.av),s(a.rel),s(a.vida),S0(a.mx),a.cr,a.mu,s(a.mv),a.to,a.auto??-1]),x:n.esc.map(a=>[a.id,i[a.d],s(a.n),a.i,Math.round(a.t*1e3),a.sitio?1:0,s(a.v),S0(a.mx),...a.ruta]),v:e.filter(a=>Wu.includes(a.e)).map(a=>[Wu.indexOf(a.e),a.i??0,a.e==="fin"?n.modo==="duelo"?3-a.d:a.d:a.e==="clima"?a.on:i[a.d]??0,a.x??i[a.antes??a.contra??0],...a.a?r(a.a):[]])}}var S0=n=>n.reduce((e,t)=>e*10+Math.min(9,Math.round(t*9)),0),A0=n=>{let e=[];n=Ft(n,0,999999);for(let i=0;i<Oa;i++)e.unshift(n%10),n=Math.floor(n/10);let t=e.reduce((i,s)=>i+s,0);return t?e.map(i=>i/t):Ai(0)},Ft=(n,e,t)=>Number.isFinite(n)?Math.max(e,Math.min(t,Math.round(n))):e;function yf(n,e){let t=n.nodos.length;if(!e||!Array.isArray(e.n)||e.n.length!==t||!Array.isArray(e.x)||!Array.isArray(e.s)||!Array.isArray(e.e)||!Array.isArray(e.m)||!Array.isArray(e.c))return null;n.t=Ft(e.t,0,1e6)/10;for(let s=1;s<4;s++)n.savia[s]=Ft(e.s[s],0,9990)/10,n.era[s]=Ft(e.e[s],1,4),n.mut[s]=(Array.isArray(e.m[s])?e.m[s]:[]).slice(0,3).map(r=>of[Ft(r,0,5)]);n.cl.on=e.c[0]&&dn[n.pl.amb].general||null,n.cl.g=Ft(e.c[1],0,999)/10,e.n.forEach((s,r)=>{if(!Array.isArray(s))return;let a=n.nodos[r];a.d=Ft(s[0],0,3),a.k=Vu[Ft(s[1],0,Vu.length-1)],a.d||(a.k=null),a.n=a.k?Ft(s[2],1,3):0,a.tr=Ft(s[3],0,9999)/10,a.fx=Si[Ft(s[4],0,Si.length-1)],a.ft=Ft(s[5],0,999)/10,a.ax=Si[Ft(s[6],0,Si.length-1)],a.av=Ft(s[7],0,999)/10,a.rel=Ft(s[8],0,999)/10,a.vida=a.k?Ft(s[9],0,9999)/10:0,a.mx=A0(s[10]),a.cr=Ft(s[11],0,Oa-1),a.mu=Ft(s[12],0,3),a.mv=a.mu?Ft(s[13],0,9999)/10:0,a.to=Ft(s[14],0,3),a.auto=Ft(s[15],-1,t-1),a.ao=a.d}),n.esc=e.x.slice(0,200).filter(s=>Array.isArray(s)&&s.length>=10).map(s=>{let r=s.slice(8,8+t).map(o=>Ft(o,0,t-1)),a=Ft(s[3],0,r.length-1),l={id:Ft(s[0],0,1e9),d:Ft(s[1],1,3),n:Ft(s[2],1,9999)/10,ruta:r,i:a,t:Ft(s[4],0,1e3)/1e3,sitio:!!s[5]||a===r.length-1,v:Ft(s[6],5,30)/10,mx:A0(s[7])};return l.pelea=l.sitio,l.pos=Qu(n,l),l});let i=(Array.isArray(e.v)?e.v.slice(0,60):[]).filter(Array.isArray).map(s=>{let r=Wu[Ft(s[0],0,Wu.length-1)],a=Ft(s[3],0,9),l={e:r,i:Ft(s[1],0,t-1),d:Ft(s[2],0,3),on:s[2]?1:0,antes:Ft(s[3],0,3),contra:Ft(s[3],0,3),x:Math.min(a,Si.length-1)};return s.length>=7&&(l.a=s.slice(4,7).map(o=>Ft(o,-1e4,1e4)/1e4)),l});return n.fin=Ft(e.f,0,2),i}var Mf=(n,e,t)=>({modo:n.modo,amb:e,dif:t,sem:n.semIni,mazo:n.mazo[vf[n.modo][1]],mazo2:n.mazo[1],p:n.nodos.flatMap(i=>i.p.map(s=>Math.round(s*1e4))),v:n.nodos.map(i=>i.v)});function bf(n){if(!n||!vf[n.modo]||!Array.isArray(n.p)||!Array.isArray(n.v))return null;let e=Ft(n.amb,0,dn.length-1),t=Ft(n.dif,0,2),i=a=>(Array.isArray(a)?a:[]).filter(l=>Ui.includes(l)).slice(0,ns),s=Es(ka(e,t,n.modo),{modo:n.modo,mazo:i(n.mazo),mazo2:i(n.mazo2)}),r=s.nodos.length;return n.p.length!==r*3||n.v.length!==r?null:(s.nodos.forEach((a,l)=>{let o=[0,1,2].map(u=>Ft(n.p[l*3+u],-1e4,1e4)/1e4),c=Math.hypot(...o)||1;a.p=o.map(u=>u/c),a.v=(Array.isArray(n.v[l])?n.v[l]:[]).slice(0,r).map(u=>Ft(u,0,r-1))}),s.espejo=!0,s.cpu=[],s)}var Sf=n=>{if(n.cta||(n.cta=lf()),n.mej||(n.mej=[0,0,0,0,0]),Number.isFinite(n.tc)||(n.tc=n.mt=0),!n.pl.par){let e=Oi[n.pl.num-1];e&&(n.pl.par=e.par,n.pl.pierde=e.pierde),n.pl.meta={t:"corazon",v:0}}for(let e of n.nodos){(!Array.isArray(e.mx)||e.mx.length!==Oa)&&(e.mx=Ai(0));for(let t of["cr","mu","mv","to"])Number.isFinite(e[t])||(e[t]=0);Number.isInteger(e.auto)||(e.auto=-1,e.ao=0),Number.isFinite(e.vida)||(e.vida=e.d?ii(n,e):0)}for(let e of n.esc)(!Array.isArray(e.mx)||e.mx.length!==Oa)&&(e.mx=Ai(0));return n},Af={nombre:f("Tutorial"),amb:0,num:0,tuto:!0,n:12,ia:.35,cada:6,espera:1e6,salvaje:3,base:40,semilla:21,mazo:[]};var Ya={};Ah(Ya,{DECO:()=>Lf,ESTRUCTURA:()=>is,arbolito:()=>fb,aro:()=>Rf,asteroide:()=>rh,azular:()=>sh,bicho:()=>hl,bichoG:()=>Xa,canto:()=>gb,detalle:()=>wf,estructura:()=>If,florcita:()=>pb,jefe:()=>Df,mata:()=>Cf,muro:()=>Fb,nube:()=>ih,oxidar:()=>fl,oxido:()=>X0,piedra:()=>Ff,pincho:()=>mb,torres:()=>Rb,tropa:()=>Pf});function O0(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},a={},l=n[0].morphTargetsRelative,o=new An;o.morphTargetsRelative=l;let c=0;for(let u=0;u<n.length;++u){let h=n[u],d=0,g=0;if(t!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in h.attributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(h.attributes[p]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(l!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in h.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(h.morphAttributes[p].length!==n[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(h.morphAttributes[p]),g++}if(g!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(e){let p;if(t)p=h.index.count;else if(h.attributes.position!==void 0)p=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;o.addGroup(c,p,u),c+=p}}if(t){let u=0,h=[];for(let d=0;d<n.length;++d){let g=n[d].index;for(let p=0;p<g.count;++p)h.push(g.getX(p)+u);u+=n[d].attributes.position.count}o.setIndex(h)}for(let u in r){let h=N0(r[u]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;o.setAttribute(u,h)}for(let u in a){let h=a[u][0].length;if(h!==0){o.morphAttributes=o.morphAttributes||{},o.morphAttributes[u]=[];for(let d=0;d<h;++d){let g=[];for(let M=0;M<a[u].length;++M)g.push(a[u][M][d]);let p=N0(g);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;o.morphAttributes[u].push(p)}}}return o}function N0(n){let e,t,i,s=-1,r=0;for(let c=0;c<n.length;++c){let u=n[c];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=u.normalized),i!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let h=u.isInterleavedBufferAttribute?ni:u.gpuType;if(s===-1&&(s=h),s!==h)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}let a=new e(r),l=new gn(a,t,i),o=0;for(let c=0;c<n.length;++c){let u=n[c];if(u.isInterleavedBufferAttribute){let h=o/t;for(let d=0,g=u.count;d<g;d++)for(let p=0;p<t;p++){let M=u.getComponent(d,p);l.setComponent(d+h,p,M)}}else a.set(u.array,o);o+=u.count*t}return s!==void 0&&(l.gpuType=s),l}var z0=new Float64Array(1),U0=new Int32Array(z0.buffer);function ll(n,e=1e-4){e=Math.max(e,Number.EPSILON);let t=n.getIndex(),i=Object.values(n.attributes),s=0;for(let S of i)s+=S.itemSize;let r=i.length>0?i[0].count:0,a=t?t.count:r,l=e*.5,o=Math.pow(10,Math.log10(1/e)),c=l*o,u=new Float64Array(r*s),h=0;for(let S of i){let v=S.itemSize;for(let C=0;C<r;C++)for(let B=0;B<v;B++){let D=Math.trunc(S.getComponent(C,B)*o+c)+0;u[C*s+h+B]=D===D?D:.5}h+=v}let d=1;for(;d<r*2;)d<<=1;let g=d-1,p=new Uint32Array(d).fill(4294967295),M=new Uint32Array(r).fill(4294967295),x=new Uint32Array(r),_=new Uint32Array(a),b=0;for(let S=0;S<a;S++){let v=t?t.getX(S):S,C=M[v];if(C===4294967295){let B=v*s,D=-2128831035;for(let Z=0;Z<s;Z++)z0[0]=u[B+Z],D^=U0[0]^U0[1],D=Math.imul(D,2654435761),D^=D>>>16;D=Math.imul(D,2246822507),D^=D>>>13,D=Math.imul(D,3266489909),D^=D>>>16;let W=D&g;for(;;){let Z=p[W];if(Z===4294967295){x[b]=v,C=b++,p[W]=v;break}let X=Z*s,K=!0;for(let ne=0;ne<s;ne++)if(u[X+ne]!==u[B+ne]){K=!1;break}if(K){C=M[Z];break}W=W+1&g}M[v]=C}_[S]=C}let I=x.subarray(0,b),F=new Map,E=n.clone();for(let S in n.attributes)E.setAttribute(S,B0(n.attributes[S],I,F));for(let S in n.morphAttributes)E.morphAttributes[S]=n.morphAttributes[S].map(v=>B0(v,I,F));return E.setIndex(b>65535?new Br(_.buffer,1):new Ur(_,1)),E}function B0(n,e,t=new Map){let i=n.isInterleavedBufferAttribute,s=i?n.data:n,r=i?s.stride:n.itemSize,a=i?t.get(s):void 0;if(a===void 0){let o=new s.array.constructor(e.length*r);for(let c=0;c<e.length;c++)for(let u=0;u<r;u++)o[c*r+u]=s.array[e[c]*r+u];a=i?new s.constructor(o,r,s.meshPerAttribute):new n.constructor(o,n.itemSize,n.normalized,n.meshPerAttribute),a.setUsage(s.usage),i&&t.set(s,a)}let l=i?new n.constructor(a,n.itemSize,n.offset,n.normalized):a;return l.name=n.name,i||(l.gpuType=n.gpuType),l}var cl=(n,e,t)=>new H(n,e,t),eb=new Pn,tb=new zt,ul=0,si=(n,e)=>{let t=ul;ul=n;try{return e()}finally{ul=t}},nb=["#FFFFFF","#1B2540","#3A0D12","#4A1740"];function vn(n,e,t,i=3){if(n.attributes.uv){let h=n.attributes.uv,d=new Float32Array(h.count*3),g=i===7;nb.includes(e)&&i===3?i=0:ul===6?i=6:ul===4&&i===3&&(i=4),i===7&&(i=2);for(let p=0;p<h.count;p++)d[p*3]=i,d[p*3+1]=g?h.getY(p):h.getX(p),d[p*3+2]=g?h.getX(p):h.getY(p);n.setAttribute("aT",new gn(d,3))}n=n.index?n:ll(n),n.attributes.uv&&n.deleteAttribute("uv"),n.computeBoundingBox();let s=n.attributes.position,r=new Float32Array(s.count*3),a=new et(e),l=new et(t||e),o=new et,c=n.boundingBox.min.y,u=n.boundingBox.max.y-c||1;for(let h=0;h<s.count;h++)o.copy(a).lerp(l,(s.getY(h)-c)/u),r.set([o.r,o.g,o.b],h*3);return n.setAttribute("color",new gn(r,3)),n}var Y=(n,e=0,t=0,i=0,s=1,r=0,a=0,l=0)=>{let o=Array.isArray(s)?cl(...s):cl(s,s,s);return n.applyMatrix4(tb.compose(cl(e,t,i),eb.setFromEuler(new yi(r,a,l)),o))},Tf=1.6,W0=.8,wi=Tf,wf=(n,e)=>{Tf=wi=n,W0=e},dl=n=>{wi=W0;try{return n()}finally{wi=Tf}},de=(n,e,t,i=16)=>(i=Math.max(5,Math.round(i*wi)),vn(new Di(n,i,Math.max(4,Math.ceil(i*.7))),e,t)),ln=(n,e,t,i,s=8)=>vn(new zs(n,e,s,3).translate(0,e/2,0),t,i,5),fn=(n,e,t,i=14)=>(i=wi>1.2&&i>12?Math.round(i*1.7):i,vn(new Io(n.map(s=>new qe(...s)),i),e,t,2)),Rt=(n,e,t,i,s=!0)=>{let r=new ks(n.map(u=>cl(...u))),a=wi<.85?6:wi<1.2?11:18,l=wi<.85?5:wi<1.2?7:10,o=new or(r,a,e,l,!1),c=o.attributes.position;if(s)for(let u=0;u<=a;u++){let h=r.getPointAt(u/a),d=1-u/a*.82;for(let g=0;g<=l;g++){let p=u*(l+1)+g;c.setXYZ(p,h.x+(c.getX(p)-h.x)*d,h.y+(c.getY(p)-h.y)*d,h.z+(c.getZ(p)-h.z)*d)}}return o.computeVertexNormals(),vn(o,t,i,7)},Jt=(n,e,t,i)=>vn(new Di(1,wi<.85?6:wi<1.2?8:12,wi<.85?4:wi<1.2?6:9).scale(e,n/2,e*.28).translate(0,n/2,0),t,i,1),Et=n=>O0(n),nh=Math.PI*2,ut=(n,e)=>Array.from({length:n},(t,i)=>e(i/n*nh,i)).flat();function ib(n){let e=[fn([[1.15,0],[.62,.22],[.42,.7],[.36,1.2],[.5,1.7],[0,1.8]],"#8A4B6B","#E08A7A")];e.push(...ut(5,s=>[Rt([[Math.cos(s)*.3,.3,Math.sin(s)*.3],[Math.cos(s)*.9,.2,Math.sin(s)*.9],[Math.cos(s)*1.45,.02,Math.sin(s)*1.45]],.16,"#8A4B6B")]));let t=4+n*2,i=.75+n*.13;e.push(Y(de(.95+n*.07,"#1F9E7A","#7BE39A",16),0,2.2,0,[1,.85,1])),e.push(...ut(t,(s,r)=>[Y(de(.52+n*.03,r%2?"#2BB389":"#1B8F86",r%2?"#B6F27C":"#6FE0B0"),Math.cos(s)*i,1.95+r%3*.22,Math.sin(s)*i)])),e.push(...ut(3+n*2,s=>[Y(de(.17,"#FF4D7E","#FFC2A8",8),Math.cos(s+.4)*(i+.5),2+Math.sin(s*3)*.35,Math.sin(s+.4)*(i+.5))]));for(let s=0;s<30+n*10;s++){let r=.95-1.5*(s+.5)/(30+n*10),a=Math.sqrt(1-r*r),l=s*2.4,o=i+.47+n*.02;e.push(Y(Jt(.26+s%3*.05,.12,["#17876F","#2BB389","#5FCB7A"][s%3],"#D8F77A"),Math.cos(l)*a*o,2.12+r*.92,Math.sin(l)*a*o,1,0,-l,-1.1-r*.4))}return e.push(...ut(10,s=>[Rt([[Math.cos(s)*.62,.24,Math.sin(s)*.62],[Math.cos(s+.15)*.44,.8,Math.sin(s+.15)*.44],[Math.cos(s+.1)*.42,1.45,Math.sin(s+.1)*.42]],.045,"#5E2F4A","#C9786E",!1)]),...ut(5,(s,r)=>[Y(fn([[.05,0],[.06,.16],[.17,.17],[.13,.27],[0,.31]],"#FFE9C9",r%2?"#FFB45C":"#FF7A9C",10),Math.cos(s+.6)*1.18,.02,Math.sin(s+.6)*1.18,1+r%2*.4)])),n>1&&e.push(...ut(6,s=>[Y(Jt(1,.3,"#FF7A9C","#FFE1C4"),Math.cos(s)*.25,2.95,Math.sin(s)*.25,1,0,-s,-.95)]),Y(de(.32,"#FFC83D","#FFF2A8"),0,3.08,0)),n>2&&e.push(...ut(4,s=>[Rt([[Math.cos(s)*.7,2.3,Math.sin(s)*.7],[Math.cos(s)*1.7,2.9,Math.sin(s)*1.7],[Math.cos(s)*1.75,3.6,Math.sin(s)*1.75]],.13,"#1B8F86","#B6F27C"),Y(de(.24,"#FFC83D","#FFF6C9"),Math.cos(s)*1.75,3.65,Math.sin(s)*1.75)])),n>3&&e.push(...ut(8,s=>[Y(Jt(1.35,.34,"#7C4DE0","#FF9BD2"),Math.cos(s)*.3,3.05,Math.sin(s)*.3,1,0,-s,-.5)]),Y(de(.42,"#FFF2A8","#FFFFFF"),0,3.7,0)),Et(e)}function eh(n,e,t,i,s,r){n.push(Rt([[e*.3,0,t*.3],[e*.8,i*.5,t*.8],[e,i,t]],.1*s,"#1B8F6A","#7BE05A",!1)),n.push(Y(Jt(.7*s,.22*s,"#2BB36B","#B6F27C"),e*.55,i*.35,t*.55,1,0,r,1),Y(Jt(.7*s,.22*s,"#2BB36B","#B6F27C"),e*.55,i*.42,t*.55,1,0,r+2.6,1)),[...ut(9,l=>[Y(Jt(.78,.24,"#FF9F1C","#FFE45C"),Math.cos(l)*.22,0,Math.sin(l)*.22,1,0,-l,-1.25)]),Y(de(.34,"#B5462E","#FF8A4C"),0,.08,0,[1,.55,1])].forEach(l=>n.push(Y(l,e,i,t,s,.35,r,0)))}function sb(n){let e=[];return eh(e,0,0,1.5,1.05,0),n>1&&eh(e,.85,.35,1.05,.74,1.6),n>2&&(eh(e,-.75,.55,1.2,.78,4),eh(e,-.1,-.95,.85,.66,5.4)),Et(e)}function rb(n){let e=[],t=(i,s,r)=>{[fn([[.35,0],[.78,.25],[.92,.75],[.72,1.3],[.36,1.62],[.42,1.78],[.3,1.74],[.2,1.5]],"#E0487C","#FFB59E",16),Y(de(.27,"#4A1740"),0,.72,.78,[1,1.15,.45]),Y(fn([[.27,-.05],[.36,0],[.27,.06]],"#FFE3C2"),0,.72,.83,[1,1,1.15],Math.PI/2),...ut(6,a=>[Y(Jt(.75,.28,"#159179","#8FEA8B"),Math.cos(a)*.55,.02,Math.sin(a)*.55,1,0,-a,-1.05)]),...ut(5,(a,l)=>[Y(de(.1,"#FFE3C2","#FFF",6),Math.cos(a+.9)*.85,.8+l%2*.3,Math.sin(a+.9)*.85)])].forEach(a=>e.push(Y(a,i,0,s,r)))};return t(0,0,n>1?.95:1.05),n>1&&t(1,.5,.62),n>2&&t(-.95,.55,.68),Et(e)}function ab(n){let e=[],t=1.7+n*.35;e.push(Rt([[0,0,0],[.22,t*.33,.1],[-.16,t*.66,-.08],[0,t,0]],.4,"#126E72","#4FD0A5"));for(let i=0;i<7+n*3;i++){let s=i*2.4,r=.25+i/(7+n*3)*(t-.6);e.push(Y(ln(.09,.5,"#F6E7B8","#FFFFFF",6),Math.cos(s)*.2,r,Math.sin(s)*.2,1,0,-s,-1.1))}return e.push(...ut(5,i=>[Y(Jt(.62,.17,"#7C4DE0","#E59BFF"),Math.cos(i)*.12,t-.05,Math.sin(i)*.12,1,0,-i,-.65)]),Y(de(.27+n*.04,"#C56BFF","#FFE3FF"),0,t+.25,0)),Et(e)}var en="#4A1E1C",Ht="#A8412A",ki="#FF8A2B",Un="#FFD45E",k0=(n,e,t,i)=>Rt([[Math.cos(n)*e,0,Math.sin(n)*e],[Math.cos(n)*e*1.5,t*.5,Math.sin(n)*e*1.5],[Math.cos(n)*e*.55,t,Math.sin(n)*e*.55]],i,en,Ht);function ob(n){let e=[fn([[1.5,0],[1.2,.35],[.6,.55],[.75,1],[.4,1.3]],en,Ht,9),Y(de(.8+n*.06,"#FF5A1F",Un,14),0,1.75,0),...ut(5+n,t=>[k0(t,.95,2.5+n*.35,.27)])];return e.push(...ut(9,(t,i)=>[Y(de(.34,en,Ht,8),Math.cos(t)*1.02,.3+i%2*.16,Math.sin(t)*1.02,[.5,.9,1],0,-t,.5),Y(de(.065,Un,"#FFFFFF",6),Math.cos(t)*1.2,.42+i%2*.16,Math.sin(t)*1.2)]),...ut(7,t=>[Rt([[Math.cos(t)*.84,1.45,Math.sin(t)*.84],[Math.cos(t+.25)*.9,1.8,Math.sin(t+.25)*.9],[Math.cos(t)*.6,2.35,Math.sin(t)*.6]],.05,Un,"#FFFFFF",!1)])),n>1&&e.push(...ut(7,t=>[Y(ln(.16,.9,Ht,ki,6),Math.cos(t)*1.25,.2,Math.sin(t)*1.25,1,0,-t,-.9)])),n>2&&e.push(...ut(4,t=>[k0(t+.4,1.4,2+n*.4,.2)])),Et(e)}function lb(n){let e=[],t=(i,s,r)=>{[fn([[.85,0],[.5,.35],[.34,1.1],[.62,1.7],[.5,1.72],[.25,1.3]],en,Ht,9),Y(de(.42,"#FF6A1F",Un,9),0,1.6,0,[1,.4,1]),...ut(3,a=>[Rt([[Math.cos(a)*.45,1,Math.sin(a)*.45],[Math.cos(a)*1.05,.8,Math.sin(a)*1.05],[Math.cos(a)*1.05,0,Math.sin(a)*1.05]],.12,Ht,en,!1)])].forEach(a=>e.push(Y(a,i,0,s,r)))};return t(0,0,1),n>1&&t(1.05,.4,.65),n>2&&t(-.9,.65,.7),Et(e)}function cb(n){return Et([fn([[.6,0],[1,.5],[.85,1.1],[.4,1.35],[0,1.4]],en,Ht,9),...ut(3,e=>[Y(de(.24,"#FF6A1F",Un,8),Math.cos(e)*.82,.65,Math.sin(e)*.82,1)]),...ut(5+n*2,(e,t)=>[Y(ln(.17,.75+t%2*.35,Ht,ki,6),Math.cos(e)*.55,1,Math.sin(e)*.55,1,0,-e,-.55)])])}function ub(n){let e=1.9+n*.3;return Et([fn([[.65,0],[.3,.4],[.2,1]],en,Ht,8),Rt([[0,.4,0],[.1,e*.7,0],[.55,e,0],[.95,e*.82,0]],.24,en,Ht),Y(de(.23,"#FF5A1F",Un,9),.55,e*.74,0),...ut(4,t=>[Y(ln(.12,.7,Ht,ki,6),Math.cos(t)*.4,.1,Math.sin(t)*.4,1,0,-t,-.8)])])}var is={1:{corazon:ib,flor:sb,nido:rb,espino:ab},2:{corazon:ob,flor:lb,nido:cb,espino:ub}},hl=(n,e,t)=>dl(()=>si(4,()=>Xa(n,e,t))),X0=n=>dl(()=>si(6,()=>db(n)));function hb(n){let e=[],t=i=>si(0,i);if(n===1&&e.push(...si(3,()=>[Y(de(.47,"#6B4A3A","#D9A066",18),0,.5,-.08,[1.04,.88,.98]),...ut(8,(i,s)=>[Y(ln(.07,.2,"#FFE9B0","#FFFFFF",6),Math.cos(i)*.38,.66,Math.sin(i)*.36-.08,1,0,-i,-.9)]),Y(de(.17,"#C98A4A","#FFE0A0",12),0,.93,-.08,[1,.5,1])])),n===2){for(let i of[-1,1])e.push(Y(Jt(.85,.16,"#1F9E7A","#F4FF9A"),i*.14,.72,-.12,1,-.95,0,-i*.3),Y(Jt(.5,.14,"#FFC83D","#FFF6C9"),i*.36,.35,-.2,1,-1.5,i*.5,-i*.7),Y(de(.13,"#FFC83D","#FFE98A",8),i*.22,.06,.16,[.9,.55,1.9]));e.push(Y(Jt(.6,.13,"#FFC83D","#FFF6C9"),0,.5,-.38,1,-1.75))}if(n===3&&e.push(Rt([[0,.4,.36],[0,.42,.56],[0,.47,.72]],.13,"#7C4DE0","#E59BFF",!1),Y(vn(new $i(.13,.045,8,14),"#C56BFF","#FFE3FF"),0,.475,.73,1,-.2),Y(de(.2,"#7C4DE0","#E59BFF",12),.33,.3,.16),Y(de(.2,"#7C4DE0","#E59BFF",12),-.33,.3,.16),...t(()=>[Y(de(.075,"#B8FF5A","#F4FFD0",8),0,.48,.76)])),n===4&&si(0,()=>{e.push(Y(ln(.2,.62,"#8A93A8","#F4F8FF",14),0,.42,.36,1,Math.PI/2));for(let i=0;i<3;i++)e.push(Y(vn(new $i(.17-i*.05,.028,6,14),"#5A6478","#C9D4E8"),0,.42,.46+i*.16,1,0,0,i));for(let i of[-1,1])e.push(Y(de(.15,"#FFB03A","#FFE45C",10),i*.4,.28,.22));e.push(Y(de(.3,"#FFB03A","#FFE98A",14),0,.72,-.02,[1.1,.5,1.1]))}),n===5){e.push(...ut(8,i=>[Y(Jt(.36,.12,"#FFFFFF","#FFD0E0"),Math.cos(i)*.1,.84,Math.sin(i)*.1-.02,1,0,-i,-1.05)]),Y(de(.12,"#FFC83D","#FFF2A8",9),0,.9,-.02),Y(vn(new Ji(.24,.08,.05),"#FF5E8E","#FF9BB8"),0,.3,.5),Y(vn(new Ji(.08,.24,.05),"#FF5E8E","#FF9BB8"),0,.3,.5));for(let i of[-1,1])e.push(Y(Jt(.4,.16,"#8FEAC0","#F4FFF0"),i*.36,.42,-.05,1,0,0,-i*1.1))}return e}function Xa(n,e,t=0){let i=[Y(de(.42,"#17A088","#9CF08A",26),0,.42,0,[1,.92,1.08]),Y(de(.3,"#FFE7C7","#FFF6E0",18),0,.3,.235,[.95,.78,.85])];for(let s of[-1,1])i.push(Y(de(.135,"#FFFFFF","#FFFFFF",15),s*.16,.56,.33),Y(de(.082,"#1B2540","#1B2540",14),s*.165,.57,.43),Y(de(.03,"#FFFFFF","#FFFFFF",5),s*.165+.025,.605,.5),Y(de(.06,"#FF8FA8","#FFB9B0",6),s*.27,.43,.36,[1,.7,.5]),Y(de(.085,"#17A088","#7BE39A",6),s*.4,.33,.12,[.8,1.1,.8]),Y(de(.05,"#0F8F7C","#2BB389",5),s*.22,.74,-.2,[1,.5,1]),Y(de(.12,"#0F7F74","#0F7F74",7),s*.2,.07,.1,[1,.6,1.4]),Y(Jt(.5,.15,"#2BB36B","#D8F77A"),s*.1,.76,0,1,-.25,0,-s*.55));if(i.push(Y(de(.055,"#7A2440","#B5405E",8),0,.44,.455,[1.4,.6,.5]),Y(de(.05,"#0F8F7C","#2BB389",5),0,.8,-.12,[1,.5,1])),e.includes("caparazon")&&i.push(Y(de(.42,"#7A3FA8","#E07AD0",12),0,.5,-.14,[1.08,.92,.95]),...ut(5,s=>[Y(de(.075,"#FFD9F2","#FFF",6),Math.cos(s)*.28,.72+Math.sin(s)*.1,-.42+Math.abs(Math.cos(s))*.13)])),e.includes("alas"))for(let s of[-1,1])i.push(Y(Jt(.95,.3,"#5CD6FF","#EAFBFF"),s*.22,.55,-.2,1,-.5,s*.5,-s*1),Y(Jt(.6,.2,"#9B8CFF","#EAFBFF"),s*.22,.45,-.25,1,-.7,s*.5,-s*1.7));if(n>2&&i.push(...ut(6,s=>[Y(Jt(.3,.1,"#FF5E8E","#FFD0B0"),Math.cos(s)*.07,.82,Math.sin(s)*.07,1,0,-s,-1)]),Y(de(.09,"#FFC83D","#FFF2A8",7),0,.87,0)),n>3)for(let s of[-1,1])i.push(Y(ln(.09,.5,"#FFF2C9","#FFFFFF",6),s*.3,.62,.1,1,.2,0,-s*.8),Y(de(.16,"#FF8A5C","#FFC2A8",8),s*.42,.3,.2));return i.push(...hb(t)),Et(i)}function db(n){let e=[Y(de(.36,en,Ht,16),0,.45,0,[1,.85,1.1]),si(0,()=>Y(de(.2,"#FFFFFF","#FFFFFF",15),0,.5,.3)),Y(de(.085,"#3A0D12","#3A0D12",12),0,.5,.47),Y(de(.03,"#FFFFFF","#FFFFFF",5),.03,.54,.54),...[-.12,0,.12].map(t=>Y(ln(.03,.1,"#FFF0D0","#FFFFFF",4),t,.3,.36,1,Math.PI)),...[-1,1].map(t=>Y(de(.05,ki,Un,5),t*.28,.52,-.12))];e.push(...ut(5+n,(t,i)=>[Y(ln(.1,.38+n*.05,Ht,ki,5),Math.cos(t)*.2,.62,Math.sin(t)*.2-.08,1,0,-t,-.75)]));for(let t of[-1,1])for(let i of[-.2,.18])e.push(Rt([[t*.2,.4,i],[t*.58,.5,i*1.4],[t*.62,0,i*1.7]],.07,Ht,en));if(n>2)for(let t of[-1,1])e.push(Rt([[t*.15,.5,.3],[t*.5,.6,.62],[t*.16,.55,.85]],.09,Ht,Un));return Et(e)}var fb=()=>dl(()=>Et([Rt([[0,0,0],[.05,.3,0],[0,.6,0]],.08,"#8A4B6B","#C97B6E",!1),Y(de(.32,"#1B9A7C","#A6F07C",14),0,.82,0,[1,1.1,1]),Y(de(.21,"#25B08A","#C9F77F",10),.25,.62,.08),Y(de(.2,"#1F9E7A","#B6F27C",10),-.22,.72,.1),Y(de(.17,"#25B08A","#D8F77A",9),.05,.98,-.2),...[[.2,.92,.2],[-.12,.7,.3],[.33,.6,.2]].map(([n,e,t])=>Y(de(.05,"#FF5E7E","#FFC2A8",5),n,e,t))])),pb=()=>Et([Rt([[0,0,0],[.02,.2,0],[0,.42,0]],.035,"#2BB36B","#7BE05A",!1),...ut(5,n=>[Y(Jt(.25,.1,"#FFFFFF","#FFFFFF"),0,.42,0,1,0,-n,-1.2)]),Y(de(.08,"#FFC83D","#FFF2A8",6),0,.45,0)]),mb=()=>si(6,()=>Et([Y(ln(.16,.95,en,ki,6),0,0,0,1,.1,0,.12),Y(ln(.11,.6,en,Ht,6),.2,0,.1,1,.1,0,-.4),Y(ln(.09,.45,en,Ht,6),-.15,0,-.1,1,-.4,0,.4)])),gb=()=>Et([Y(de(.28,"#8E86B8","#D6CFF0",8),0,.1,0,[1.2,.7,1]),Y(de(.17,"#7C74A8","#C9C1E8",7),.3,.06,.1,[1,.8,1.1])]),ih=()=>Et([[0,0,0,.8],[.85,-.1,.1,.6],[-.8,-.12,-.05,.55],[.25,-.05,.6,.42],[.35,.4,-.1,.52],[-.4,.32,.12,.5],[1.35,-.2,-.05,.36],[-1.3,-.22,.05,.34],[-.35,-.1,.5,.4]].map(([n,e,t,i])=>Y(de(i,"#D3E4FA","#FFFFFF",11),n,e,t))),Cf=()=>{let n=[],e=[];for(let i=0;i<5;i++){let s=i*1.26,r=Math.cos(s)*.05,a=Math.sin(s)*.05,l=.2+i%3*.05,o=Math.cos(s)*.1,c=Math.sin(s)*.1,u=.042,h=[r-u*Math.sin(s),0,a+u*Math.cos(s)],d=[r+u*Math.sin(s),0,a-u*Math.cos(s)],g=[r+o,l,a+c],p=[.74,.78,.7],M=[1.12,1.12,1];n.push(...h,...d,...g,...d,...h,...g),e.push(...p,...p,...M,...p,...p,...M)}let t=new An;return t.setAttribute("position",new gn(new Float32Array(n),3)),t.setAttribute("color",new gn(new Float32Array(e),3)),t.setAttribute("normal",new gn(new Float32Array(n.map((i,s)=>s%3===1?1:0)),3)),t},Ff=()=>vn(new Co(.13,1).scale(1,.5,1),"#D9BE98","#FFF8E6"),Rf=()=>{let n=t=>Array.from({length:73},(i,s)=>{let r=s/72*nh,a=1.32+Math.cos(r*18+t)*.055;return cl(Math.cos(r)*a,Math.sin(r*18+t)*.055,Math.sin(r)*a)}),e=(t,i)=>vn(new or(new ks(n(t),!0),150,.062,6,!0),i,"#FFFFFF");return Et([e(0,"#D8D8D8"),e(Math.PI,"#A8A8A8"),...ut(9,(t,i)=>[Y(Jt(.24,.08,"#B0B0B0","#FFFFFF"),Math.cos(t)*1.36,.02,Math.sin(t)*1.36,1,0,-t+(i%2?.6:-.6),-1.05)])])},Y0=(n,e)=>[[0,0,1],[1,.45,.62],[-.92,.55,.66]].slice(0,n).flatMap(([t,i,s])=>e().map(r=>Y(r,t,0,i,s))),js=(n,e,t,i,s,r,a,l=0,o=0)=>ut(n,c=>[Y(Jt(t,i,s,r),Math.cos(c+o)*e,l,Math.sin(c+o)*e,1,0,-(c+o),-a)]);function xb(n){let e=1.35+n*.2,t=[fn([[.95,0],[.5,.25],[.4,e*.6],[.52,e],[0,e+.1]],"#6B4A3A","#B98A5E"),...ut(5,i=>[Rt([[Math.cos(i)*.3,.25,Math.sin(i)*.3],[Math.cos(i)*1.05,.02,Math.sin(i)*1.05]],.15,"#6B4A3A")]),Y(de(.8+n*.08,"#2F7D3C","#9ED45A"),0,e+.5,0,[1.15,.72,1.15])];return t.push(...ut(3+n*2,(i,s)=>[Y(de(.42+n*.03,s%2?"#3E9A45":"#2A7A4A","#B4E06A"),Math.cos(i)*.72,e+.42+s%2*.22,Math.sin(i)*.72)])),t.push(...ut(2+n,i=>[Y(de(.42,"#C98A4A","#FFE0A0",12),Math.cos(i+.4)*1.02,.62,Math.sin(i+.4)*1.02,[.26,1.15,.9],0,-(i+.4),0),Y(de(.13,"#FFF2C9","#FFFFFF",7),Math.cos(i+.4)*1.13,.68,Math.sin(i+.4)*1.13)])),Et(t)}function vb(n){return Et(Y0(n,()=>[fn([[.34,0],[.24,.4],[.2,1],[.26,1.25],[0,1.3]],"#FFE9C9","#FFF9EA"),fn([[.02,1.95],[.55,1.78],[.95,1.38],[1.02,1.12],[.8,1.16],[.22,1.24],[0,1.24]].reverse(),"#FFD9B0","#E5486B",20),...ut(7,(e,t)=>[Y(de(.13+t%3*.03,"#FFF6E0","#FFFFFF",8),Math.cos(e)*(.5+t%2*.25),1.76-t%2*.24,Math.sin(e)*(.5+t%2*.25),[1,.55,1])]),...ut(4,e=>[Y(de(.15,"#9CF08A","#EFFFD0",8),Math.cos(e)*.62,.16,Math.sin(e)*.62)])]))}function _b(n){let e=[];for(let t=0;t<4+n*2;t++){let i=t*2.4,s=1.1+t%3*.18+n*.08,r=1+t%2*.5+n*.08,a=[[0,.1,0],[Math.cos(i)*s*.45,r,Math.sin(i)*s*.45],[Math.cos(i)*s,r*.72,Math.sin(i)*s]];e.push(Rt(a,.07,"#3C8FB8","#BFF4FF"));for(let l of[-1,1])for(let o of[.35,.55,.75,.92]){let c=Math.cos(i)*s*o,u=Math.sin(i)*s*o,h=r*(o<.5?o*1.9:1.02-(o-.5)*.5);e.push(Y(Jt(.42*(1.2-o*.75),.085,"#3FA6D0","#EFFFFF"),c,h,u,1,0,-i+l*1.1,-1.5))}}return e.push(...ut(4+n,t=>[Y(vn(new Or(.2),"#8FE3FF","#FFFFFF"),Math.cos(t)*.45,.55+n*.08,Math.sin(t)*.45,[.7,1.8,.7])]),Y(vn(new Or(.3+n*.04),"#A8EFFF","#FFFFFF"),0,1.55+n*.1,0,[.8,1.7,.8])),Et(e)}function yb(n){let e=[Y(de(.72,"#4C8F3B","#A9D95B"),0,.5,0,[1.1,.72,1.1]),...js(6,.55,.85,.3,"#2E7A43","#9EE06A",1.15),Rt([[0,.6,-.1],[-.25,1.4,-.35],[.05,2.15,-.1],[.62,2.35,.25]],.24,"#4C8F3B","#C2EC6B",!1)];e.push(Y(fn([[.1,0],[.42,.15],[.55,.55],[.48,.62],[.3,.3],[0,.22]],"#B4532E","#FFB45C",14),.62,2.2,.25,1,.2,0,-.5),Y(de(.36+n*.03,"#7A3FA8","#F08AD8",12),.85,2.62,.32));for(let t=0;t<n*2;t++){let i=.6+t*.95;e.push(Y(de(.22+n*.02,"#7A3FA8","#F08AD8",10),Math.cos(i)*1.05,.24,Math.sin(i)*1.05))}return Et(e)}function Mb(n){let e=[fn([[.7,0],[.38,.2],[.28,.5],[0,.55]],"#2E7A43","#6BC45A")];for(let t=0;t<2+n;t++){let i=t/(2+n)*nh,s=[];for(let a=0;a<=8;a++){let l=i+a*.75,o=.62-a*.045;s.push([Math.cos(l)*o,.1+a*(.22+n*.03),Math.sin(l)*o])}e.push(Rt(s,.13,"#1E8F5E","#D8F77A"));for(let a of[2,4,6])e.push(Y(Jt(.6,.22,"#22A06B","#E6FF8F"),...s[a],1,0,-(i+a*.75),-.9));let r=s[8];e.push(Y(de(.15,"#FF8A2B","#FFE45C",8),...r))}return e.push(Y(Jt(.95,.3,"#5CD6FF","#EAFBFF"),.1,2+n*.25,0,1,0,0,-.8),Y(Jt(.95,.3,"#5CD6FF","#EAFBFF"),-.1,2+n*.25,0,1,0,0,.8)),Et(e)}function bb(n){let e=[fn([[1.05,0],[.85,.3],[.5,.85],[.42,1.05],[.3,.9]],"#4B3A45","#8A6470",12),Y(de(.36,"#FF6A1F","#FFE45C",10),0,.95,0,[1,.5,1]),...ut(4,t=>[Rt([[Math.cos(t)*.4,.95,Math.sin(t)*.4],[Math.cos(t)*.72,.55,Math.sin(t)*.72],[Math.cos(t)*1.02,.06,Math.sin(t)*1.02]],.09,"#FF7A1F","#FFD45E",!1)])];return e.push(Rt([[0,.9,0],[.08,1.35,0],[0,1.75,0]],.13,"#B5342E","#FF8A4C",!1),...js(7+n,.1,.75+n*.08,.24,"#E2402B","#FFD45E",.85,1.72),...js(6,.06,.55+n*.06,.18,"#FF8A2B","#FFF2A8",.35,1.8),Y(de(.2,"#FFE45C","#FFFFFF",10),0,1.95+n*.05,0)),n>1&&e.push(...ut(n+1,t=>[Y(de(.24,"#3A2B35","#7A5560",8),Math.cos(t+1)*1.1,.14,Math.sin(t+1)*1.1),Y(de(.1,"#FF8A2B","#FFE45C",6),Math.cos(t+1)*1.1,.36,Math.sin(t+1)*1.1)])),Et(e)}function Sb(n){let e=[...js(8,.5,.95,.42,"#148F7C","#8FEAC0",1.42,.06),Rt([[0,0,0],[0,.5,0],[0,.85,0]],.16,"#148F7C","#7BE05A",!1)];for(let t=0;t<2+n;t++)e.push(...js(9-t,.16,1.05-t*.13,.27,["#F08A0C","#FFA51E","#FFC02E","#FFD648","#FFE98A"][t],["#FFC93E","#FFD85A","#FFE680","#FFF0A8","#FFFBE0"][t],1.12-t*.24,.85+t*.05,t*.35));return e.push(Y(de(.24+n*.03,"#FF8A4C","#FFF2A8",12),0,1.15+n*.06,0)),e.push(...ut(n*2,t=>[Y(de(.13,"#FFC83D","#FFF6C9",8),Math.cos(t+.3)*1.15,.55+Math.sin(t*2)*.15,Math.sin(t+.3)*1.15)])),Et(e)}function Ab(n){let e=[...js(7,.35,.85,.3,"#1F7F4C","#8FE06A",1.2)],t=(i,s,r,a,l)=>{let o=[Y(fn([[0,-.5],[.4,-.42],[.62,-.12],[.6,.02],[.45,-.08],[0,-.3]],"#2BA05A","#B4EC6A",16),0,0,0),Y(fn([[0,.55],[.4,.46],[.62,.2],[.6,.06],[.45,.16],[0,.36]].reverse(),"#D8325E","#FF8AA8",16),-.12,.16,0,1,0,0,.5),...ut(9,c=>Math.cos(c)>-.6?[Y(ln(.07,.26,"#FFFFFF","#FFF6E0",6),Math.cos(c)*.55,-.02,Math.sin(c)*.55)]:[]),Y(Jt(.75,.16,"#FF5E8E","#FFC2D8"),.1,-.05,0,1,0,0,-1.35)];e.push(Rt([[0,0,0],[i*.3-.3,r*.5,s*.5],[i,r-.35*a,s]],.16*a,"#1F7F4C","#8FE06A",!1)),o.forEach(c=>e.push(Y(c,i,r,s,a,0,l,0)))};return t(0,0,1.7+n*.1,.95+n*.05,-.9),n>1&&t(.8,.5,1.05,.6,-.3),n>2&&t(-.8,.5,1.15,.62,-2.4),Et(e)}function Eb(n){return Et(Y0(n,()=>[Y(de(.8,"#1E7F55","#8FE07A",20),0,.82,0,[1,1.08,1]),...Array.from({length:26},(e,t)=>{let i=1-2*(t+.5)/26,s=Math.sqrt(1-i*i),r=t*2.4;return i<-.65?null:Y(ln(.05,.3,"#FFF2C9","#FF7A33",5),Math.cos(r)*s*.78,.82+i*.84,Math.sin(r)*s*.78,1,0,-r,-Math.acos(i))}).filter(Boolean),Rt([[0,1.6,0],[.1,1.85,0],[.3,1.98,0]],.06,"#7A5236","#C99A5E",!1),Y(de(.15,"#FF6A1F","#FFF2A8",8),.33,2.02,0),...js(6,.06,.32,.12,"#FF5E8E","#FFD0B0",.95,1.62)]))}function Tb(n){let e=t=>{let i=[Rt([[0,0,0],[.08,.8,.04],[0,1.65,0]],.08,"#3E9A45","#B4E06A",!1),...js(6,.12,.85,.2,"#2E8F4A","#A5E86A",1.2),Y(de(.2,"#C99A5E","#FFE9B0",10),0,1.7,0)];for(let s=0;s<34;s++){let r=1-2*(s+.5)/34,a=Math.sqrt(1-r*r),l=s*2.4;i.push(Y(ln(.02,t*.9,"#FFFFFF","#FFFFFF",4),0,1.7,0,1,0,-l,-Math.acos(r)),Y(de(.085,"#E8F6FF","#FFFFFF",6),Math.cos(l)*a*t,1.7+r*t,Math.sin(l)*a*t))}return i};return Et([...e(.72),...n>1?e(.6).map(t=>Y(t,1,0,.4,.62)):[],...n>2?e(.6).map(t=>Y(t,-.9,0,.5,.68)):[]])}function wb(n){let e=(r,a,l,o)=>vn(ll(new ar(a,a*.8,r,6).translate(0,r/2,0)).toNonIndexed(),l,o),t=(r,a,l,o)=>vn(new zs(a,r,6).translate(0,r/2,0),l,o),i=(r,a,l,o,c,u)=>[Y(e(l,o,"#7A4DE0","#8FD8FF"),r,0,a,1,c,0,u),Y(t(o*1.5,o,"#8FD8FF","#FFFFFF").translate(0,l,0),r,0,a,1,c,0,u)],s=[...i(0,0,1.6+n*.15,.36,0,0),...ut(4+n,(r,a)=>i(Math.cos(r)*.45,Math.sin(r)*.45,.75+a%3*.28,.2,Math.sin(r)*.42,-Math.cos(r)*.42)),...js(7,.6,.7,.24,"#159179","#B6F27C",1.2)];return Et(s)}function Cb(n){let e=[fn([[1.2,0],[.6,.3],[.46,1],[.62,1.6],[0,1.7]],"#7A4A2E","#D9A066"),Y(de(.2,"#4A1740"),.16,.85,.48,[.8,1.2,.4]),Y(de(.2,"#4A1740"),-.2,.85,.47,[.8,1.2,.4]),...ut(5,t=>[Rt([[Math.cos(t)*.35,1.2,Math.sin(t)*.35],[Math.cos(t)*1.05,1.6,Math.sin(t)*1.05],[Math.cos(t)*1.3,2.2,Math.sin(t)*1.3]],.15,"#7A4A2E","#C99A5E")])];return e.push(Y(de(1,"#D85A8E","#FFD0E0"),0,2.4,0,[1.05,.8,1.05]),...ut(6+n*2,(t,i)=>[Y(de(.46,i%2?"#F07AA8":"#E0608F","#FFE3EC"),Math.cos(t)*(.95+n*.05),2.2+i%3*.24,Math.sin(t)*(.95+n*.05))]),...ut(3+n*2,t=>[Y(de(.17,"#FFC83D","#FFF6C9",8),Math.cos(t)*1.35,1.75+Math.sin(t*3)*.2,Math.sin(t)*1.35)])),Et(e)}Object.assign(is[1],{roble:xb,hongo:vb,helecho:_b,catapulta:yb,liana:Mb,magma:bb,loto:Sb,carnivora:Ab,bomba:Eb,diente:Tb,prisma:wb,madre:Cb});var j0=(n,e)=>{let t=n.attributes.color,i=new et;for(let s=0;s<t.count;s++)i.setRGB(t.getX(s),t.getY(s),t.getZ(s)),e(i),t.setXYZ(s,i.r,i.g,i.b);return n},G0=[en,"#8A3422",Ht,ki,Un].map(n=>new et(n)),fl=n=>j0(n,e=>{let t=Math.min(.999,Math.sqrt(.3*e.r+.55*e.g+.15*e.b))*4,i=Math.floor(t);e.copy(G0[i]).lerp(G0[Math.min(4,i+1)],t-i)}),V0=[new et("#1746B8"),new et("#A6E6FF")],sh=n=>j0(n,e=>{e.g>e.r*1.05&&e.g>e.b*.7&&e.copy(V0[0]).lerp(V0[1],Math.min(1,Math.pow(.25*e.r+.65*e.g+.1*e.b,.55)*1.1))}),If=(n,e,t)=>n===3?sh(is[1][e](t)):is[n][e]?n===2?si(6,()=>is[2][e](t)):is[n][e](t):fl(si(6,()=>is[1][e](t))),Pf=(n,e,t,i,s=0)=>n===1?hl(e,t,s):n===3?sh(hl(e,t,s)):i||s?fl(dl(()=>si(6,()=>Xa(e,t,s)))):X0(e);function Fb(n,e){let t=[],r=()=>{for(let l=0;l<26;l++){let o=l/26*nh,c=.55+n*.16+l%2*.08;n===1?t.push(Y(fn([[.17,0],[.15,c*.8],[0,c+.16]],"#7A4A2E","#E0B070",8),Math.cos(o)*1.62,0,Math.sin(o)*1.62,1,0,l)):(t.push(...[0,1,2].slice(0,n).map(u=>Y(vn(new Ji(.4,.27,.28,2,2,2),["#7F8AA0","#949FB5","#6E7890"][(l+u)%3],"#E4EAF5"),Math.cos(o+u%2*.12)*1.62,.14+u*.27,Math.sin(o+u%2*.12)*1.62,1,0,-o-u%2*.12+Math.PI/2))),l%2&&t.push(Y(vn(new Ji(.22,.2,.28),"#A9B4C9","#F4F8FF"),Math.cos(o)*1.62,.1+n*.27,Math.sin(o)*1.62,1,0,-o+Math.PI/2)),n===3&&t.push(Y(ln(.075,.42,"#C2480F","#FFD45E",6),Math.cos(o)*1.7600000000000002,.34,Math.sin(o)*1.7600000000000002,1,0,-o,-1.2)))}if(n===1)for(let l of[.24,.5])t.push(Y(vn(new $i(1.62,.045,6,48).rotateX(Math.PI/2),"#C99A5E","#FFE0A0"),0,l,0))};e===2?si(6,r):r();let a=Et(t);return e===2?fl(a):a}function Rb(n,e){let t=[],i=()=>ut(n,r=>{let a=r+.9,l=Math.cos(a)*1.68,o=Math.sin(a)*1.68;return t.push(Y(fn([[.34,0],[.24,.2],[.2,.95],[.32,1.15],[.34,1.32],[.24,1.28],[0,1.2]],"#7F8AA0","#EEF3FB",14),l,0,o),...ut(6,c=>[Y(Jt(.42,.15,"#7C4DE0","#E59BFF"),l+Math.cos(c)*.07,1.3,o+Math.sin(c)*.07,1,0,-c,-.7)]),Y(si(0,()=>de(.16,"#FFE45C","#FFFFFF",10)),l,1.52,o)),[]});e===2?si(6,i):i();let s=Et(t);return e===2?fl(s):e===3?sh(s):s}var di=n=>()=>dl(n),th=(n,e,t)=>Rt([[0,0,0],[.04,n*.5,0],[0,n,0]],.08,e,t,!1),Lf={pino:di(()=>Et([th(.4,"#7A4A3A","#A56B4E"),...[0,1,2].map(n=>Y(ln(.42-n*.1,.5,"#2E7A5E","#F4FCFF",7),0,.28+n*.27,0))])),hielo:di(()=>Et([[0,0,.9,0],[.2,.1,.6,-.35],[-.18,-.08,.5,.4]].map(([n,e,t,i])=>Y(vn(new zs(.15,t,5).translate(0,t/2,0),"#6FC6EE","#FFFFFF"),n,0,e,1,0,0,i)))),seco:di(()=>Et([th(.85,"#3A2430","#6B4450"),...[[.3,.75,.5],[-.3,.95,-.4],[.1,1.1,.1]].map(([n,e,t])=>Rt([[0,.45,0],[n*.6,e*.75,t*.4],[n,e,t*.6]],.05,"#4A2E3A","#8A5A5E")),Y(de(.07,"#FF8A2B","#FFE45C",6),.3,.77,.3)])),brasa:di(()=>Et([Y(de(.28,"#2E1E28","#6B4450",7),0,.1,0,[1.2,.7,1]),Y(de(.13,"#FF6A1F","#FFD45E",6),.06,.26,.06),Y(de(.16,"#3A2430","#7A5058",7),.3,.06,.1)])),cactus:di(()=>Et([Y(de(.2,"#2E8F5E","#A5E07A",9),0,.45,0,[1,2.3,1]),Rt([[.12,.4,0],[.42,.42,0],[.44,.8,0]],.1,"#2E8F5E","#A5E07A",!1),Rt([[-.12,.55,0],[-.36,.58,0],[-.38,.86,0]],.09,"#2E8F5E","#A5E07A",!1),Y(de(.09,"#FF5E8E","#FFD0B0",6),0,.92,0)])),arenisca:di(()=>Et([Y(de(.32,"#B5743E","#FFD79A",7),0,.1,0,[1.3,.55,.9]),Y(de(.2,"#C98A4E","#FFE3B0",7),.02,.32,0,[1.2,.55,.9])])),volcan:di(()=>Et([fn([[.55,0],[.36,.3],[.18,.66],[.12,.56]],"#33202A","#7A4A4E",9),Y(de(.13,"#FF6A1F","#FFE45C",7),0,.6,0,[1,.6,1]),Rt([[.13,.6,0],[.3,.34,.04],[.5,.03,.05]],.05,"#FF7A1F","#FFD45E",!1)])),seta:di(()=>Et([th(.6,"#E8DCC0","#FFF9EA"),Y(de(.36,"#6B3FA8","#D88AF0",12),0,.62,0,[1,.6,1]),Y(de(.07,"#C9FF7A","#F4FFD0",6),.16,.8,.12),Y(de(.06,"#C9FF7A","#F4FFD0",6),-.14,.8,.14),Y(de(.18,"#8A5AC0","#E8A0FF",8),.34,.22,0,[1,.6,1])])),bulbo:di(()=>Et([Y(de(.2,"#5E9A2E","#D8F77A",9),0,.16,0),Y(de(.13,"#7AB53E","#E8FF9A",8),.25,.1,.08),Y(de(.09,"#5E9A2E","#D8F77A",7),-.2,.08,.1)])),crater:di(()=>Et([vn(new $i(.34,.12,6,12).rotateX(Math.PI/2),"#5E5470","#B8AECB"),Y(de(.2,"#8A5AC0","#FFB0E0",7),0,.02,0,[1.2,.5,1.2])])),meteoro:di(()=>Et([Y(de(.3,"#4E4458","#A89AB8",6),0,.2,0,[1.1,.9,1]),Y(de(.12,"#FF8A2B","#FFE45C",6),.14,.32,.14)])),pluma:di(()=>Et([th(.75,"#A5743E","#E0B070"),...[0,1,2,3,4].map(n=>Y(Jt(.6,.13,"#4FC08A","#F0FFB0"),0,.7,0,1,0,n*.25-.5,-.9-n*.12))])),cristal:di(()=>Et([[0,0,.95,0,"#B06AF0"],[.2,.08,.6,-.45,"#5EC8FF"],[-.2,-.05,.55,.5,"#FF8AD8"]].map(([n,e,t,i,s])=>Y(vn(new Or(.18).scale(1,t*2.6,1).translate(0,t*.42,0),s,"#FFFFFF"),n,0,e,1,0,0,i)))),farol:di(()=>Et([Rt([[0,0,0],[.05,.6,0],[.3,.85,0],[.4,.7,0]],.05,"#2E3A6B","#6B7AC0",!1),Y(de(.15,"#8FF0FF","#FFFFFF",9),.41,.58,0,[1,1.2,1])]))},rh=()=>{let n=vn(new Gs(1,1),"#5E5068","#C9B8D0"),e=n.attributes.position;for(let t=0;t<e.count;t++){let i=.82+.3*Math.abs(Math.sin(e.getX(t)*5+e.getY(t)*7+e.getZ(t)*3));e.setXYZ(t,e.getX(t)*i,e.getY(t)*i,e.getZ(t)*i)}return n.computeVertexNormals(),n},zi=(n,e,t,i,s="#FFD45E")=>[si(0,()=>Y(de(i,"#FFFFFF","#FFFFFF",14),n,e,t)),Y(de(i*.55,s,"#FFFFFF",10),n,e,t+i*.62),Y(de(i*.3,"#2A0A0E","#2A0A0E",8),n,e,t+i*.98)],H0=(n,e,t,i,s=.13)=>Rt([[n*.6,i,e],[n*t*.75,i*1.5,e*1.35],[n*t,0,e*1.6]],s,Ht,en),Ib=[()=>{let n=[Y(de(1.15,"#7A2E22","#D9622F",22),0,1.25,-.15,[1.05,.82,1.2]),Y(Rt([[0,0,-1.35],[0,.98,-.2],[0,.35,1.05]],.05,"#2A0F12","#2A0F12",!1),0,1.25,0),Y(de(.62,en,Ht,16),0,1.05,1.15,[1.1,.85,.9]),Rt([[0,1.3,1.45],[0,2,2.05],[0,2.75,1.85]],.26,en,ki),...zi(-.36,1.25,1.55,.17),...zi(.36,1.25,1.55,.17)];for(let e of[-1,1]){for(let t of[-.75,.05,.8])n.push(H0(e,t,1.75,.85,.17));n.push(Rt([[e*.3,.85,1.6],[e*.7,.75,2],[e*.2,.7,2.25]],.1,Ht,Un));for(let t=0;t<4;t++)n.push(Y(de(.17,"#FF8A2B",Un,9),e*(.35+t%2*.4),2.05-t%2*.22,-.95+t*.42,[1,.5,1]))}return n},()=>{let n=[Y(de(1.05,en,"#C2480F",20),0,1.15,-.95,[1,.92,1.35]),Y(de(.6,en,Ht,16),0,1.5,.35),Y(de(.5,"#5E2320",ki,16),0,2.15,.75,[1,.9,.95]),...zi(-.24,2.25,1.12,.16),...zi(.24,2.25,1.12,.16),...ut(7,(e,t)=>[Y(ln(.1,.55+t%2*.2,Un,"#FFFFFF",6),Math.cos(e)*.3,2.5,.7+Math.sin(e)*.3,1,0,-e,-.3)])];for(let e=0;e<3;e++)n.push(...ut(9,(t,i)=>[Y(de(.17,"#FF6A1F",Un,9),Math.cos(t)*(.98-e*.16),1.15+Math.sin(t)*(.9-e*.16),-.75-e*.45)]));for(let e of[-1,1]){for(let t of[0,.35,.7])n.push(H0(e,t,1.4,1.15,.1));n.push(Y(Jt(2.1,.5,"#FFB45C","#FFF2C9"),e*.3,1.85,.1,1,-1.1,0,-e*.85),Rt([[e*.15,2.5,.95],[e*.45,3.1,1.3],[e*.75,3,1.7]],.06,Ht,Un,!1))}return n},()=>{let n=[],e=r=>{let a=r/9;return[Math.sin(a*5)*.45,.3+Math.sin(a*Math.PI*.62)*2.7,-1.5+a*2.6]};for(let r=0;r<10;r++){let[a,l,o]=e(r),c=.5+Math.sin(r/9*2.6)*.28;n.push(Y(de(c,r%2?"#7A2E22":en,r%2?ki:Ht,14),a,l,o,[1,.85,1]),...ut(6,u=>[Y(ln(.07,.28,Un,"#FFF",5),a+Math.cos(u)*c*.9,l+Math.sin(u)*c*.75,o,1,0,0,u-Math.PI/2)]))}let[t,i,s]=e(9);return n.push(Y(ln(.62,1.5,"#8A93A8","#F2F6FF",9),t,i-.1,s+.3,1,1.35),...[0,1,2,3].map(r=>Y(fn([[.56-r*.13,0],[.66-r*.13,.06],[.54-r*.13,.12]],"#5E667A","#D6DEEE",12),t,i-.08+r*.06,s+.42+r*.27,1,1.35)),...zi(t-.42,i+.42,s+.15,.18),...zi(t+.42,i+.42,s+.15,.18),...ut(9,(r,a)=>[Y(de(.3,"#6B4A3A","#C98A5E",7),Math.cos(r)*1.1,.08,-1.4+Math.sin(r)*.8,[1,.7,1])])),n},()=>{let n="#3E6FB8",e="#CFF4FF",t=[Y(vn(new Gs(1,1),"#5A3FA8","#9AE4FF"),0,1.55,-.75,[1.05,.9,1.2]),Y(de(.58,en,Ht,14),0,1.3,.55),...zi(-.22,1.5,1,.17,"#7CF0FF"),...zi(.22,1.5,1,.17,"#7CF0FF"),...zi(-.45,1.72,.82,.1,"#7CF0FF"),...zi(.45,1.72,.82,.1,"#7CF0FF")];t.push(...ut(7,(i,s)=>[Y(ln(.2,.95+s%3*.3,n,e,5),Math.cos(i)*.55,2.1,-.75+Math.sin(i)*.55,1,0,-i,-.5)]),Y(ln(.26,1.5,n,"#FFFFFF",5),0,2.2,-.75));for(let i of[-1,1]){for(let[s,r]of[[-.9,2],[-.25,2.25],[.35,2.25],[.9,1.9]])t.push(Rt([[i*.4,1.3,s*.4],[i*r*.55,2.35,s],[i*r*.85,1.2,s*1.45],[i*r,0,s*1.7]],.11,"#5A3FA8",e));t.push(Y(ln(.09,.42,Un,"#FFFFFF",6),i*.17,1.05,1.02,1,Math.PI))}return t},()=>{let n=[fn([[.95,.7],[1.25,1.5],[1.35,2.3],[.95,2.95],[0,3.05]],en,Ht,11),Y(de(.52,"#FF5A1F","#FFF2A8",16),0,2,1.05,[1,1,.6]),Y(fn([[.5,-.06],[.66,0],[.5,.1]],"#8A93A8","#E4EAF5",14),0,2,1.12,1,Math.PI/2),Y(de(.55,en,Ht,14),0,3.25,.35,[1.15,.8,1]),...zi(-.25,3.35,.78,.15),...zi(.25,3.35,.78,.15),...ut(6,(e,t)=>[Rt([[Math.cos(e)*1.05,1.15,Math.sin(e)*1.05],[Math.cos(e+.2)*1.38,1.8,Math.sin(e+.2)*1.38],[Math.cos(e)*1.1,2.7,Math.sin(e)*1.1]],.07,"#FF6A1F",Un,!1)])];for(let e of[-1,1])n.push(Y(de(.62,Ht,ki,12),e*1.5,2.65,0,[1,.85,1]),Rt([[e*1.5,2.5,0],[e*2.05,1.7,.35],[e*1.8,.75,.9]],.4,en,Ht,!1),Y(de(.52,en,"#C2480F",12),e*1.8,.7,.95),...[-.25,0,.25].map(t=>Y(ln(.1,.4,Un,"#FFF",5),e*1.8+t,.75,1.35,1,1.4)),Y(fn([[.62,0],[.55,.3],[.42,.9]],en,Ht,9),e*.55,0,0),...[0,1,2].map(t=>Y(ln(.2,.8-t*.12,Ht,ki,6),e*(1.25+t*.28),3-t*.12,-.15,1,-.2,0,-e*(.25+t*.25))),Rt([[e*.3,3.6,.3],[e*.8,4.1,.2],[e*.65,4.6,.45]],.15,en,Un));return n}],Df=n=>si(6,()=>Et(Ib[n]()));var cn=8,ja=Math.PI*2,ml=[{cielo:["#8FE9D2","#1D7F97"],suelo:"#C9B6E4",vivo:["#4CC97A","#B9EE6B"],agua:"#36B6D9",luz:"#FFF1D0",deco:["canto","arbolito"]},{cielo:["#9FC6DC","#2E4F73"],suelo:"#9FB0C9",vivo:["#2FB58A","#A5EE8E"],agua:"#3F86D8",luz:"#DCEBFF",deco:["canto","arbolito"],aire:["lluvia","#DFF3FF",1.5,5]},{cielo:["#FFB46B","#A62A2E"],suelo:"#B87A66",vivo:["#4CBF6E","#D2EE62"],agua:"#F0672E",luz:"#FFD9A8",deco:["brasa","seco"],aire:["sube","#FFC24A",.35,7]},{cielo:["#EAF9FF","#5E9FD6"],suelo:"#E9F3FB",vivo:["#36B79A","#B4F0B0"],agua:"#7FD0F2",luz:"#F4FBFF",deco:["hielo","pino"],aire:["nieve","#FFFFFF",.22,8]},{cielo:["#6F68BE","#17133C"],suelo:"#8583B5",vivo:["#2FC4A0","#92F0A0"],agua:"#4668D8",luz:"#E3E0FF",deco:["canto","arbolito"],aire:["lluvia","#B9B4F5",1.9,4]},{cielo:["#FFE3A3","#D0863A"],suelo:"#EFC487",vivo:["#57B96A","#D2EE62"],agua:"#2FB5B0",luz:"#FFF0C0",deco:["arenisca","cactus"],aire:["arena","#FFE0A0",.8,5]},{cielo:["#FF8A5E","#4A1420"],suelo:"#5E4650",vivo:["#3FB56E","#C2F070"],agua:"#FF5A1F",brilla:"#C23A0A",luz:"#FFC9A0",deco:["brasa","volcan"],aire:["sube","#FF9A3A",.5,8]},{cielo:["#C9E88A","#3F6B3A"],suelo:"#9C8FB0",vivo:["#2FA98A","#A5EE8E"],agua:"#8FBF2E",luz:"#F4FFD0",deco:["bulbo","seta"],aire:["flota","#E4FF9A",.1,11]},{cielo:["#B08AD0","#1E1436"],suelo:"#8C7FA0",vivo:["#45C980","#C2F070"],agua:"#5A48A8",luz:"#FFE0D0",deco:["crater","meteoro"],anillo:!0,aire:["flota","#FFFFFF",.05,4]},{cielo:["#D8F4FF","#4FA8C9"],suelo:"#DCC9A8",vivo:["#4CC07A","#D8F56B"],agua:"#5FD0E0",luz:"#FFFBE8",deco:["arenisca","pluma"],aire:["viento","#FFFFFF",1.1,5]},{cielo:["#F7C9FF","#6B4FC0"],suelo:"#C9B0F0",vivo:["#2FC4A8","#B0F5C0"],agua:"#B07AF0",luz:"#FFF0FF",deco:["cristal","cristal"],aire:["flota","#FFFFFF",.07,9]},{cielo:["#5E6BC0","#0E1030"],suelo:"#6F78B0",vivo:["#28B59A","#7FE8B0"],agua:"#2E3F9E",luz:"#C9D4FF",deco:["canto","farol"],eclipse:!0,aire:["flota","#9FF0FF",.08,9]},{cielo:["#F0604E","#2A0A1E"],suelo:"#7A5560",vivo:["#45C980","#C2F070"],agua:"#A82E3A",brilla:"#5E0E14",luz:"#FFC9B0",deco:["brasa","seco"],anillo:!0,eclipse:!0,aire:["sube","#FF7A4A",.4,7]}],br=[["#F4EFFF"],["#B9F27C","#FFF2A8"],["#FF8A2B","#FFD45E"],["#8FD8FF","#E0F4FF"]],kn=n=>new H(n[0],n[1],n[2]),qs=new H(0,1,0),ri=new Pn,Gi=new zt,pn=new H,Mr=new H,qa=new et,Nf={value:1},Z0={value:0},Pb=`
float rP=.5;if(uD>.5){float px=length(fwidth(vO)),fd=smoothstep(.07,.018,px),k=vT.x,u=vT.y,v=vT.z;vec3 C=diffuseColor.rgb;vec2 q=vec2(cos(u*6.2832),sin(u*6.2832));
if(k<.5){rP=.08;dN=.5;}
else if(k<1.5){float x=abs(q.x)*sin(v*3.1416),me=smoothstep(.13,.02,x),f=abs(fract(v*6.5-x*1.5)-.5),ve=smoothstep(.13,.02,f)*smoothstep(.95,.3,x)*smoothstep(.04,.16,v);C*=1.+fd*(.3*me+.2*ve-.16*smoothstep(.45,.95,x))+(v-.4)*.22;dN=mix(.5,dN*.3+me*.4+ve*.28,fd);rP=.36+.2*ve;}
else if(k<2.5){float a=n3(vec3(q*4.5,v*3.)),b=n3(vec3(q*10.,v*7.+3.)),s=1.-abs(2.*a-1.),g=smoothstep(.72,1.,s);C*=1.+fd*((b-.5)*.34-g*.36);dN=mix(.5,b*.5-g*.8,fd);rP=.72;}
else if(k<3.5){float a=n3(vO*13.),p=smoothstep(.64,.76,a),g=.5+.5*sin(u*62.8);C*=1.+fd*(p*.2-(1.-g)*.07);C=mix(C,C*C*1.25,fd*.3*smoothstep(.55,.2,n3(vO*3.+4.)));dN=mix(.5,dN*.45+p*.14+g*.1,fd);rP=.38;}
else if(k<4.5){float l=v*4.+n3(vec3(q*3.,v*4.))*1.6,a=n3(vec3(q*13.,l)),b=n3(vec3(q*24.,l*1.7+9.)),h=a*.6+b*.4,m=smoothstep(.56,.68,n3(vO*5.5+2.));C*=1.+fd*(h-.48)*1.05;C=mix(C,C*vec3(.62,.82,.72),m*.5);C+=fd*smoothstep(.62,.85,h)*.07;dN=mix(.5,h*1.3,fd);rP=.8;}
else if(k<5.5){float a=.5+.5*sin(v*46.+n3(vO*9.)*3.);C*=1.+fd*(a-.5)*.3;dN=mix(.5,a,fd);rP=.4;}
else{float a=n3(vO*4.2),b=n3(vO*15.),g=smoothstep(.05,.0,abs(a-.5));C*=1.+fd*((b-.5)*.8-.12);C=mix(C,vec3(.95,.36,.06),fd*smoothstep(.62,.8,n3(vO*7.+5.))*.35);C=mix(C,vec3(.05,.015,.012),g*fd*.8);dN=mix(.5,b*.6-g*.7,fd);rP=mix(.42,.85,b);}
diffuseColor.rgb=C;}`,pl=(n,{esc:e=6,mancha:t=.3,relieve:i=.05,borde:s=.35,fibra:r=1,onda:a=0,piel:l=!1})=>(n.onBeforeCompile=o=>{o.uniforms.uD=Nf,o.uniforms.uT=Z0,o.vertexShader=(l?`attribute vec3 aT;varying vec3 vT;
`:"")+`varying vec3 vO;
`+o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vO=position;`+(l?"vT=aT;":"")),o.fragmentShader=`${l?"varying vec3 vT;":""}varying vec3 vO;uniform float uD,uT;float h3(vec3 p){p=fract(p*.3183+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float n3(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}
`+o.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
float dN=.5;if(uD>.5){vec3 pp=vO*${e.toFixed(2)}*vec3(1.,${(1/r).toFixed(3)},1.)${a?"+vec3(uT*.35,uT*.2,-uT*.28)":""};dN=n3(pp)*.62+n3(pp*2.7+7.)*.38;diffuseColor.rgb*=1.+(dN-.5)*${t.toFixed(2)}*2.;}${l?Pb:""}`).replace("#include <roughnessmap_fragment>","#include <roughnessmap_fragment>"+(l?`
if(uD>.5)roughnessFactor=rP;`:"")).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
if(uD>.5){vec3 dx=dFdx(-vViewPosition),dy=dFdy(-vViewPosition);float hx=dFdx(dN),hy=dFdy(dN);vec3 r1=cross(dy,normal),r2=cross(normal,dx);float dt=dot(dx,r1);normal=normalize(abs(dt)*normal-${i.toFixed(3)}*sign(dt)*(hx*r1+hy*r2));}`).replace("#include <opaque_fragment>",`outgoingLight+=(diffuseColor.rgb*.75+.12)*pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),3.)*${s.toFixed(2)};
#include <opaque_fragment>`)},n.customProgramCacheKey=()=>[e,t,i,s,r,a,l].join(),n),q0=(n,e,t)=>Math.sin(n*1.7+e*2.3)+Math.sin(e*3.1-t*1.9+1.3)*.8+Math.sin(t*2.7+n*3.7+.6)*.6+Math.sin((n+e+t)*6.1)*.25,ah=class{constructor(e){this.r=new Pa({canvas:e,antialias:!0,powerPreference:"high-performance"}),this.r.toneMapping=Hr,this.r.toneMappingExposure=1.02,this.r.shadowMap.enabled=!0,this.r.shadowMap.type=kr,this.esc=new Ns,this.cam=new On(32,1,1,200),this.dist=41,this.distMeta=41,this.g=new ds,this.esc.add(this.g),this.hem=new hr("#FFFFFF","#6A4FB0",1.35),this.sol=new dr("#FFF1D0",3.1),this.sol.position.set(-9,15,17),this.sol.castShadow=!0;let t=this.sol.shadow;t.mapSize.set(1024,1024),t.camera.left=t.camera.bottom=-11.4,t.camera.right=t.camera.top=11.4,t.camera.near=5,t.camera.far=42,t.bias=-.002,t.normalBias=.05,this.esc.add(this.hem,this.sol),this.giro=new Pn,this.vel=[0,0],this.metaGiro=null,this.t=0,this.temblor=0,this.alza=3.1,this.pr=Math.min(2,devicePixelRatio||1),this.nivel=2,this.ojo=new H(0,0,1),this.seVe=[],this.mat=pl(new Mi({vertexColors:!0,roughness:.5,metalness:0,envMapIntensity:.55}),{esc:7,mancha:.17,relieve:.028,borde:.55,fibra:2.2,piel:!0});{let i=new Ns,s=new Di(5,24,16),r=s.attributes.position,a=new Float32Array(r.count*3),l=new et("#FFFFFF"),o=new et("#3E5E7A"),c=new et;for(let h=0;h<r.count;h++){let d=r.getY(h)/5;c.copy(o).lerp(l,Math.max(0,Math.min(1,d*.7+.4))),d>.75&&c.multiplyScalar(2.2),a.set([c.r,c.g,c.b],h*3)}s.setAttribute("color",new gn(a,3)),i.add(new Bt(s,new Pi({vertexColors:!0,side:zn})));let u=new Ia(this.r);this.esc.environment=u.fromScene(i,.02).texture,this.esc.environmentIntensity=.55,u.dispose(),s.dispose()}this.cache={},this.vc=new H,this.fondo(),this.particulas()}fondo(){this.fondoM=new ci({depthWrite:!1,depthTest:!1,uniforms:{a:{value:new et},b:{value:new et},t:{value:0},asp:{value:1},o:{value:0},l:{value:0},e:{value:0}},vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,1.,1.);}",fragmentShader:`varying vec2 u;uniform vec3 a,b;uniform float t,asp,o,l,e;float h(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5);}void main(){vec2 p=(u-vec2(.5,.55))*vec2(asp,1.);float d=length(p);vec3 c=mix(a,b,smoothstep(.12,.72,d));c+=(a-b)*.10*sin(p.x*7.+sin(p.y*5.+t*.1)*2.)*smoothstep(.2,.6,d);vec2 g=u*vec2(asp,1.)*26.;vec2 i=floor(g);float r=h(i);vec2 q=fract(g)-.5-(vec2(h(i+3.),h(i+7.))-.5)*.6;float s=step(.9,r)*smoothstep(.09*r,.0,length(q))*(.55+.45*sin(t*1.5+r*60.));c+=s*.8*smoothstep(.25,.5,d);c*=1.-o;c+=l;vec2 k=p-vec2(-.15,.2);float dk=length(k);c=mix(c,vec3(1.,.72,.35),e*smoothstep(.12,.05,dk)*.9);c=mix(c,vec3(.02,.02,.06),e*smoothstep(.053,.049,dk));gl_FragColor=vec4(c,1.);
#include <colorspace_fragment>
}`});let e=new Bt(new zr(2,2),this.fondoM);e.frustumCulled=!1,e.renderOrder=-10,this.esc.add(e),this.atmM=new ci({transparent:!0,depthWrite:!1,side:zn,blending:Uo,uniforms:{c:{value:new et("#fff")}},vertexShader:"varying vec3 n,v;void main(){n=normalize(normalMatrix*normal);vec4 p=modelViewMatrix*vec4(position,1.);v=normalize(-p.xyz);gl_Position=projectionMatrix*p;}",fragmentShader:"varying vec3 n,v;uniform vec3 c;void main(){float f=pow(clamp(-dot(n,v)*1.9,0.,1.),2.2);gl_FragColor=vec4(c*f*.42,f);}"}),this.esc.add(new Bt(new Di(cn*1.23,48,32),this.atmM))}particulas(){this.maxP=260,this.pm=new gs(new Di(.12,6,5),new Pi({toneMapped:!1}),this.maxP),this.pm.frustumCulled=!1,this.ps=[],this.pm.count=0,this.pm.setColorAt(0,qa.set("#fff")),this.g.add(this.pm),this.ondas=[]}altura(e){return this.hAt(e[0],e[1],e[2])}hAt(e,t,i){let s=this.fase,r=q0(e*1.5+s,t*1.5-s,i*1.5+s*.5)*.17,a=9;for(let o of this.N){let c=(e-o[0])**2+(t-o[1])**2+(i-o[2])**2;c<a&&(a=c)}let l=Math.min(1,Math.sqrt(a)*cn/2.52);return cn+r*l*l+.08}cargar(e){if(this.sucio){this.sucio=!1;for(let p in this.cache)this.cache[p].dispose();this.cache={},this.gAro=null}if(this.marcas=[],this.aire=null,this.planeta){this.aire=null,this.marcas=[];for(let p of this.propios)this.g.remove(p),p.geometry&&!p.userData.comp&&p.geometry.dispose(),p.isInstancedMesh&&p.dispose()}this.propios=[];let t=this.pal=ml[e.pl.amb],i=p=>(this.g.add(p),this.propios.push(p),p);this.fondoM.uniforms.a.value.set(t.cielo[0]),this.fondoM.uniforms.b.value.set(t.cielo[1]),this.atmM.uniforms.c.value.set(t.cielo[0]),this.sol.color.set(t.luz),this.N=e.nodos.map(p=>p.p),this.fase=(e.pl.num||e.pl.amb)*2.7+1,this.S=e,this.vis=e.nodos.map(()=>({})),this.ondas.forEach(p=>this.g.remove(p.m)),this.ondas=[],this.ps=[];let s=new Gs(1,38);s.deleteAttribute("uv"),s.deleteAttribute("normal"),s=ll(s,1e-5);let r=s.attributes.position,a=r.count;this.dir=new Float32Array(r.array),this.pes=new Float32Array(a*3),this.idx=new Uint8Array(a*3),this.tono=new Float32Array(a),this.orilla=new Float32Array(a);for(let p=0;p<a;p++){let M=r.getX(p),x=r.getY(p),_=r.getZ(p),b=this.hAt(M,x,_),I=this.N.map((S,v)=>[M*S[0]+x*S[1]+_*S[2],v]).sort((S,v)=>v[0]-S[0]).slice(0,3),F=0,E=I.map(S=>{let v=Math.exp((S[0]-I[0][0])*38);return F+=v,v});for(let S=0;S<3;S++)this.pes[p*3+S]=E[S]/F,this.idx[p*3+S]=I[S][1];this.tono[p]=Math.max(0,Math.min(1,.5+(b-cn-.08)*1.6+q0(M*5,x*5,_*5)*.1)),this.orilla[p]=Math.max(0,1-Math.abs(b-(cn-.07))/.075),r.setXYZ(p,M*b,x*b,_*b)}s.setAttribute("color",new gn(new Float32Array(a*3),3)),s.computeVertexNormals(),this.planeta=i(new Bt(s,this.mSuelo||(this.mSuelo=pl(new Mi({vertexColors:!0,roughness:.88,envMapIntensity:.4}),{esc:5.5,mancha:.26,relieve:.05,borde:.18})))),this.planeta.receiveShadow=!0,i(new Bt(new Di(cn-.1,64,44),this.mAgua||(this.mAgua=pl(new Mi({roughness:.1,metalness:.1,transparent:!0,opacity:.9}),{esc:3.2,mancha:.14,relieve:.05,borde:.6,onda:1})))),this.mAgua.color.set(t.agua),this.mAgua.emissive.set(t.brilla||"#000000"),this.dueno=e.nodos.map(p=>[0,1,2,3].map(M=>p.d===M?1:0)),this.pintar();let l=[];e.nodos.forEach((p,M)=>p.v.forEach(x=>{if(x<M)return;let _=kn(p.p),b=kn(e.nodos[x].p),I=Math.max(3,Math.round(Ei(p.p,e.nodos[x].p)*12));for(let F=2;F<I-1;F++){let E=_.clone().lerp(b,F/I).normalize();l.push(E)}}));let o=i(new gs(Ff(),this.mat,l.length));l.forEach((p,M)=>o.setMatrixAt(M,Gi.compose(pn.copy(p).multiplyScalar(this.altura([p.x,p.y,p.z])),ri.setFromUnitVectors(qs,p).multiply(new Pn().setFromAxisAngle(qs,M*2.1)),Mr.set(.8+M*7%5*.11,1,.8+M*3%4*.12)))),o.receiveShadow=!0,this.nodo=e.nodos.map((p,M)=>{let x=new ds,_=kn(p.p);x.position.copy(_).multiplyScalar(cn+.06),x.quaternion.setFromUnitVectors(qs,_),x.rotateY(M*1.3),i(x);let b=new Bt(this.gAro||(this.gAro=Rf()),pl(new Mi({vertexColors:!0,roughness:.5}),{esc:9,mancha:.2,relieve:.02,borde:.4})),I=new Bt(this.gDis||(this.gDis=new ar(1.3,1.42,.1,36)),pl(new Mi({roughness:.85}),{esc:8,mancha:.3,relieve:.045,borde:.1}));return b.position.y=.08,I.receiveShadow=!0,x.add(b,I),{o:x,aro:b,dis:I,e:null,clave:"",esc:1,dir:_}});let c=[],u=a,h=7,d=()=>(h=h*16807%2147483647)/2147483647;for(let p=0;p<520;p++){let M=1-2*d(),x=d()*ja,_=Math.sqrt(1-M*M),b=[Math.cos(x)*_,M,Math.sin(x)*_],I=this.altura(b),F=0,E=-2;this.N.forEach((S,v)=>{let C=S[0]*b[0]+S[1]*b[1]+S[2]*b[2];C>E&&(E=C,F=v)}),!(Math.acos(E)<1.68/cn||I<cn+.02||l.some(S=>S.x*b[0]+S.y*b[1]+S.z*b[2]>.9988))&&c.push({o:kn(b),h:I,n:F,s:.55+d()*.75,g:d()*ja,tipo:d(),c:Math.floor(d()*4),e:[0,0,0]})}this.deco=c;let g=p=>{let M=i(new gs(this.cache[p]||(this.cache[p]=(Ya[p]||Lf[p])()),this.mat,c.length));return M.userData.comp=!0,M.castShadow=!0,M.frustumCulled=!1,M};this.dm=[g(t.deco[0]),g(t.deco[1]),g("pincho")],this.df=g("florcita"),this.cf=["#FF7AA8","#FFFFFF","#FFD23F","#B08CFF"],c.forEach((p,M)=>this.df.setColorAt(M,qa.set(this.cf[p.c]))),this.decoViva=!0;{let p=[];for(let x=0;x<5200;x++){let _=1-2*d(),b=d()*ja,I=Math.sqrt(1-_*_),F=[Math.cos(b)*I,_,Math.sin(b)*I],E=this.altura(F);if(E<cn+.03)continue;let S=0,v=-2;this.N.forEach((C,B)=>{let D=C[0]*F[0]+C[1]*F[1]+C[2]*F[2];D>v&&(v=D,S=B)}),!(Math.acos(v)<1.365/cn)&&p.push({o:kn(F),h:E,n:S,s:.6+d()*.8,g:d()*ja})}this.pasto=p;let M=this.mp=i(new gs(this.cache.mata||(this.cache.mata=Cf()),this.mPasto||(this.mPasto=new Mi({vertexColors:!0,roughness:.8})),p.length));M.userData.comp=!0,M.frustumCulled=!1,M.receiveShadow=!0,M.count=0,M.setColorAt(0,qa.set("#fff")),this.pastoCol=[t.vivo[0],t.vivo[1],"#5FA8FF"].map(x=>new et(x))}this.nubes=Array.from({length:5},(p,M)=>{let x=i(new Bt(this.cache.nube||(this.cache.nube=ih()),this.mNube||(this.mNube=new Mi({vertexColors:!0,transparent:!0,opacity:.82,roughness:1}))));return x.userData.comp=!0,x.castShadow=!0,{m:x,a:M*1.26,inc:-.9+M*.45,v:.018+M*.004}}),this.ambiente(t,i),this.tropa={},this.muros={},this.mirar(e.nodos.findIndex(p=>p.d===1&&p.k==="corazon"),!0)}pintar(){let e=this.pal,t=this.planeta.geometry.attributes.color,i=this.C||(this.C=[0,1,2,3,4,5,6,7].map(()=>new et));i[0].set(e.suelo).multiplyScalar(.72),i[1].set(e.suelo),i[2].set(e.vivo[0]),i[3].set(e.vivo[1]),i[4].set("#5A2622"),i[5].set("#D9622F"),i[6].set("#2F6FD8"),i[7].set("#8FD8FF");let s=t.array;for(let r=0;r<this.tono.length;r++){let a=0,l=0,o=0,c=this.tono[r];for(let u=0;u<3;u++){let h=this.pes[r*3+u];if(h<.01)continue;let d=this.dueno[this.idx[r*3+u]];for(let g=0;g<4;g++){let p=h*d[g];if(!p)continue;let M=i[g*2],x=i[g*2+1],_=g===2?c*c:c;a+=(M.r+(x.r-M.r)*_)*p,l+=(M.g+(x.g-M.g)*_)*p,o+=(M.b+(x.b-M.b)*_)*p}}{let u=this.orilla[r]*.8;a+=(1-a)*u*.92,l+=(.86-l)*u*.92,o+=(.62-o)*u*.92}s[r*3]=a,s[r*3+1]=l,s[r*3+2]=o}t.needsUpdate=!0}mirar(e,t){if(e<0)return;let i=new Pn().setFromUnitVectors(kn(this.N[e]),new H(0,.62,1).normalize());t?(this.giro.copy(i),this.metaGiro=null):this.metaGiro=i,this.vel=[0,0]}arrastrar(e,t){this.metaGiro=null;let i=this.dist/41*.0054;this.vel=[e*i,t*i],this.rotar(this.vel[0],this.vel[1])}rotar(e,t){ri.setFromAxisAngle(pn.set(0,1,0),e),this.giro.premultiply(ri),ri.setFromAxisAngle(pn.set(1,0,0),t),this.giro.premultiply(ri).normalize()}proyectar(e,t=0){pn.set(e[0],e[1],e[2]).multiplyScalar(cn+t).applyQuaternion(this.g.quaternion).add(this.g.position);let i=Mr.set(e[0],e[1],e[2]).applyQuaternion(this.g.quaternion),s=i.dot(this.vc.copy(this.cam.position).sub(pn).normalize());return s<.12?null:(pn.project(this.cam),{x:(pn.x+1)/2*this.w,y:(1-pn.y)/2*this.h,v:s})}medir(e,t,i=0,s=0){this.w=e,this.h=t,this.r.setPixelRatio(this.pr),this.r.setSize(e,t,!1),this.cam.aspect=e/t,this.corre=(s-i)/2,this.cam.setViewOffset(e,t,0,this.corre,e,t),this.cam.updateProjectionMatrix(),this.fondoM.uniforms.asp.value=e/t}chispas(e,t,i,s=1,r=.6){let a=kn(e),l=cn+r;for(let o=0;o<i&&this.ps.length<this.maxP;o++){let c=new H(Math.random()-.5,Math.random()-.5,Math.random()-.5).multiplyScalar(5*s).addScaledVector(a,2.6*s*Math.random()+1);this.ps.push({p:a.clone().multiplyScalar(l),v:c,o:a,t:.5+Math.random()*.7,s:.6+Math.random()*1.2,c:new et(Array.isArray(t)?t[o%t.length]:t)})}}onda(e,t,i=3){let s=kn(e),r=new Bt(this.gO||(this.gO=new $i(1,.07,6,44).rotateX(Math.PI/2)),new Pi({color:t,transparent:!0,toneMapped:!1}));r.position.copy(s).multiplyScalar(cn+.35),r.quaternion.setFromUnitVectors(qs,s),this.g.add(r),this.ondas.push({m:r,t:0,tam:i})}tiro(e,t,i){let s=kn(e).multiplyScalar(cn+2.2),r=kn(t).multiplyScalar(cn+.5);for(let a=0;a<5&&this.ps.length<this.maxP;a++)this.ps.push({p:s.clone(),a:s,b:r,k:-a*.07,t:1,s:1.25-a*.18,c:new et(i),o:kn(t)})}rebote(e){this.nodo[e]&&(this.nodo[e].esc=.35)}tropas(e){let t=this.S,i=[0,0,0,0],s=t.modo==="coop"?[1,2,3]:[1,2],r=(c,u)=>{let h=c+"-"+u,d=this.nivel+t.era[c]+t.mut[c].join(),g=this.tropa[h];if(g&&g.k!==d&&(this.g.remove(g.m),g.m.geometry.dispose(),g.m.dispose(),this.propios.splice(this.propios.indexOf(g.m),1),g=null),!g){let p=new gs(Pf(c,t.era[c],t.mut[c],t.modo==="duelo",u),this.mat,u?260:420);p.castShadow=this.nivel===2,p.frustumCulled=!1,p.count=0,this.g.add(p),this.propios.push(p),g=this.tropa[h]={m:p,k:d,n:0}}return g};for(let c in this.tropa)this.tropa[c].n=0;for(let c of s)r(c,0);let a=(c,u,h)=>{let d=0,g=(u+.5)/h;for(let p=0;p<c.length;p++)if(d+=c[p],g<d)return p;return 0},l=(c,u,h,d,g,p=0)=>{let M=r(c,p),x=M.m;if(++i[c]>420||M.n>=x.instanceMatrix.count)return;let _=h.clone().addScaledVector(u,-h.dot(u));_.lengthSq()<1e-6&&_.set(u.y,-u.x,.01),_.normalize();let b=new H().crossVectors(u,_);Gi.makeBasis(b,u,_),ri.setFromRotationMatrix(Gi),Gi.compose(pn.copy(u).multiplyScalar(this.hAt(u.x,u.y,u.z)+d),ri,Mr.set(g*(1+d*.25),g*(1-d*.2),g)),x.setMatrixAt(M.n++,Gi)},o=c=>(c!==2&&t.mut[c].includes("titanes")?1.16:1)*(.72+t.era[c]*.05);t.nodos.forEach((c,u)=>{if(!c.d||!this.seVe[u])return;let h=Math.min(this.nivel?12:8,Math.ceil(c.tr/2)),d=this.nodo[u],g=c.mu?.32:0,p=new H(1,0,0).applyQuaternion(d.o.quaternion),M=new H(0,0,1).applyQuaternion(d.o.quaternion);for(let x=0;x<h;x++){let _=x/h*ja+this.t*.12,b=(1.78+g+(h>7?x%2*.5:0))/cn,I=d.dir.clone().addScaledVector(p,Math.cos(_)*b).addScaledVector(M,Math.sin(_)*b).normalize(),F=I.clone().sub(d.dir);l(c.d,I,F,Math.abs(Math.sin(this.t*2.5+x*1.9))*.1,o(c.d)*.82,a(c.mx,x,h))}});for(let c of t.esc){if(!c.pos)continue;let u=kn(c.pos);if(u.dot(this.ojo)<-.12)continue;let h=o(c.d),d=Math.min(h>1?14:20,Math.ceil(c.n/1.5)),g=c.sitio?kn(this.N[c.ruta[c.i]]):kn(this.N[c.ruta[Math.min(c.i+1,c.ruta.length-1)]]),p=c.sitio?kn(this.N[c.ruta[Math.max(0,c.i-1)]]).sub(u).negate():g.clone().sub(u);p.addScaledVector(u,-p.dot(u)).normalize();let M=new H().crossVectors(u,p);for(let x=0;x<d;x++){let _,b=p,I;if(c.sitio){let F=x*2.4+c.id,E=(1.45+x%3*.42*h+Math.sin(this.t*9+x*2)*.16)/cn;_=u.clone().addScaledVector(p,Math.cos(F)*E).addScaledVector(M,Math.sin(F)*E).normalize(),b=u.clone().sub(_),I=Math.abs(Math.sin(this.t*10+x*1.3))*.45}else{let F=Math.floor(x/3),E=x%3-1;_=u.clone().addScaledVector(p,(-F*.8*h+Math.sin(x*7)*.12)/cn).addScaledVector(M,(E*.74*h+Math.sin(x*3.3)*.1)/cn).normalize(),I=Math.abs(Math.sin(this.t*(c.pelea?12:8)+x*1.1))*(c.pelea?.4:.3)}l(c.d,_,b,I,o(c.d),a(c.mx,x*7%d,d))}c.pelea&&Math.random()<e*7&&this.chispas(c.pos,br[c.d],3,.8,.5)}for(let c in this.tropa){let u=this.tropa[c];u.m.count=u.n,u.m.instanceMatrix.needsUpdate=!0}}cuadro(e,t,i){let s=this.S;if(this.t+=e,this.fondoM.uniforms.t.value=this.t,Z0.value=this.t%500,this.metaGiro)this.giro.slerp(this.metaGiro,1-Math.exp(-e*6)),this.giro.angleTo(this.metaGiro)<.01&&(this.metaGiro=null);else if(i)this.rotar(e*.16,0);else if(!this.dedo){this.rotar(this.vel[0],this.vel[1]);let o=Math.exp(-e*4.5);this.vel[0]*=o,this.vel[1]*=o}this.g.quaternion.copy(this.giro),this.dist+=(this.distMeta-this.dist)*(1-Math.exp(-e*5)),this.temblor*=Math.exp(-e*4),this.cam.position.set(Math.sin(this.t*41)*this.temblor*.35,Math.cos(this.t*37)*this.temblor*.35+this.alza,this.dist),this.ojo.copy(this.cam.position).normalize().applyQuaternion(ri.copy(this.giro).invert()),this.nodo.forEach((o,c)=>{this.seVe[c]=o.o.visible=o.dir.dot(this.ojo)>-.12});let r=!1;if(s.nodos.forEach((o,c)=>{let u=this.dueno[c];for(let h=0;h<4;h++){let d=o.d===h?1:0;u[h]!==d&&(r=!0,u[h]=Math.abs(d-u[h])<.02?d:u[h]+(d-u[h])*(1-Math.exp(-e*3.2)))}}),r&&(this.pintar(),this.decoViva=!0),this.decoViva){this.decoViva=!1;let o=[0,0,0,0];this.deco.forEach(c=>{let u=this.dueno[c.n];ri.setFromUnitVectors(qs,c.o).multiply(new Pn().setFromAxisAngle(qs,c.g)),pn.copy(c.o).multiplyScalar(c.h-.04);for(let d=0;d<3;d++){let g=(d===1?u[1]+u[3]:u[d])*c.s*(d===0&&c.tipo>.45?0:1)*(d===1&&c.tipo>.6?0:1)*(d===2&&c.tipo>.7?0:1);g>.02&&this.dm[d].setMatrixAt(o[d]++,Gi.compose(pn,ri,Mr.setScalar(g)))}let h=c.tipo>.6?(u[1]+u[3])*c.s*1.1:0;h>.02&&(this.df.setColorAt(o[3],qa.set(this.cf[c.c])),this.df.setMatrixAt(o[3]++,Gi.compose(pn,ri,Mr.setScalar(h))))});{let c=0;Nf.value&&this.pasto.forEach((u,h)=>{let d=this.dueno[u.n],g=Math.max(d[1],d[3])*u.s;g<.05||(ri.setFromUnitVectors(qs,u.o).multiply(new Pn().setFromAxisAngle(qs,u.g)),this.mp.setMatrixAt(c,Gi.compose(pn.copy(u.o).multiplyScalar(u.h-.02),ri,Mr.setScalar(g))),this.mp.setColorAt(c++,d[3]>d[1]?qa.copy(this.pastoCol[2]):qa.copy(this.pastoCol[0]).lerp(this.pastoCol[1],h*37%100/100)))}),this.mp.count=c,this.mp.instanceMatrix.needsUpdate=!0,this.mp.instanceColor&&(this.mp.instanceColor.needsUpdate=!0)}[...this.dm,this.df].forEach((c,u)=>{c.count=o[u],c.instanceMatrix.needsUpdate=!0}),this.df.instanceColor.needsUpdate=!0}let a=["#F4EFFF","#7BF08A","#FF7A33","#6FC0FF"],l=["#C6BCE6","#9BE070","#8A3422","#7FB8F0"];this.nodo.forEach((o,c)=>{let u=s.nodos[c],h=u.k==="corazon"?s.era[u.d]:u.n,d=u.k?u.d+u.k+h:"";if(o.clave!==d&&(o.e&&(o.o.remove(o.e),o.e=null),d&&(o.e=new Bt(this.cache[d]||(this.cache[d]=If(u.d,u.k,h)),this.mat),o.e.castShadow=o.e.receiveShadow=!0,o.o.add(o.e),o.esc=.1),o.clave=d),o.vr=(o.vr||0)+(1-o.esc)*e*130,o.vr*=Math.exp(-e*8),o.esc+=o.vr*e,o.e){let M=u.k==="corazon"?Math.sin(this.t*3)*.025:Math.sin(this.t*2+c)*.015,x=u.k==="corazon"?1.02:1;o.e.scale.set(x*o.esc*(1-M),x*o.esc*(1+M),x*o.esc*(1-M)),o.e.rotation.z=Math.sin(this.t*1.3+c)*.03}let g=t===c||this.apunta===c;o.aro.material.color.set(s.oro===c?"#FFC83D":a[u.d]),o.aro.material.emissive.set(g?"#FFFFFF":"#000000"),o.aro.material.emissiveIntensity=g?.28+.16*Math.sin(this.t*7):0;let p=g?1.12+Math.sin(this.t*7)*.04:1;o.aro.scale.set(p,g?1.8:1,p),o.dis.material.color.set(l[u.d])}),this.nubes.forEach(o=>{let c=o.a+this.t*o.v*3,u=Math.cos(o.inc);pn.set(Math.cos(c)*u,Math.sin(o.inc),Math.sin(c)*u),o.m.position.copy(pn).multiplyScalar(cn+3.7),o.m.quaternion.setFromUnitVectors(qs,pn),o.m.scale.set(.95,.5,.8)}),this.tropas(e),this.vivoAmbiente(e),this.ps=this.ps.filter(o=>{if(o.a){if(o.k+=e*3.4,o.k>=1)return!1;let c=Math.max(0,o.k);return o.p.lerpVectors(o.a,o.b,c).addScaledVector(o.o,Math.sin(c*Math.PI)*1.4),o.z=o.k<0?0:o.s,!0}return o.t-=e,o.t<=0?!1:(o.v.addScaledVector(o.o,-9*e),o.p.addScaledVector(o.v,e),o.z=o.s*Math.min(1,o.t*2.5),!0)}),this.ps.forEach((o,c)=>{this.pm.setMatrixAt(c,Gi.compose(o.p,ri.identity(),Mr.setScalar(o.z))),this.pm.setColorAt(c,o.c)}),this.pm.count=this.ps.length,this.pm.instanceMatrix.needsUpdate=!0,this.pm.instanceColor.needsUpdate=!0,this.ondas=this.ondas.filter(o=>{if(o.t+=e*1.5,o.t>=1)return this.g.remove(o.m),o.m.material.dispose(),o.rayo&&o.m.geometry.dispose(),!1;if(o.rayo)return o.t+=e*1.6,o.m.material.opacity=Math.max(0,o.rayo*(1-o.t))*(Math.random()>.25?1:.3),!0;let c=.8+o.t*o.tam;return o.m.scale.set(c,1,c),o.m.material.opacity=1-o.t,!0}),this.r.render(this.esc,this.cam)}ambiente(e,t){if(this.oscuro=0,this.fuerza=.35,e.aire){let[i,s,r,a]=e.aire,l=260,o=new Float32Array(l*3);for(let g=0;g<o.length;g++)o[g]=Math.random();let c=new An;c.setAttribute("position",new gn(o,3));let u={lluvia:0,sube:1,nieve:2,arena:3,viento:3,flota:4}[i],h=new ci({transparent:!0,depthWrite:!1,depthTest:!1,uniforms:{t:{value:0},c:{value:new et(s)},f:{value:.35},z:{value:a*this.pr}},vertexShader:`uniform float t,f,z;varying float o;varying float s;void main(){vec3 p=position;s=p.z;float v=${r.toFixed(2)}*(.6+.8*p.z);${["p.y=fract(p.y-t*v);p.x=fract(p.x+t*v*.12);","p.y=fract(p.y+t*v);p.x=fract(p.x+sin(t*.7+p.z*30.)*.03);","p.y=fract(p.y-t*v);p.x=fract(p.x+sin(t*.6+p.z*40.)*.05);","p.x=fract(p.x+t*v);p.y=fract(p.y+sin(t+p.z*30.)*.02);","p.x=fract(p.x+sin(t*.2+p.z*30.)*.06);p.y=fract(p.y+t*v*(p.z-.4));"][u]}gl_Position=vec4(p.x*2.2-1.1,p.y*2.2-1.1,0.,1.);o=step(position.x,f)*(.35+.65*s);gl_PointSize=z*(.6+s)*${u===0||u===3?"3.":"1."};}`,fragmentShader:`uniform vec3 c;varying float o,s;void main(){vec2 q=gl_PointCoord-.5;${u===0?"float a=smoothstep(.07,.0,abs(q.x-q.y*-.12))*smoothstep(.5,.1,abs(q.y));":u===3?"float a=smoothstep(.07,.0,abs(q.y))*smoothstep(.5,.1,abs(q.x));":"float a=smoothstep(.5,.12,length(q));"}gl_FragColor=vec4(c,a*o*.85);
#include <colorspace_fragment>
}`}),d=new Ao(c,h);d.frustumCulled=!1,d.renderOrder=20,d.userData.esc=!0,t(d),this.aire=h}if(e.anillo){let s=t(new gs(this.cache.ast||(this.cache.ast=rh()),this.mat,70));s.userData.comp=!0,s.frustumCulled=!1;for(let r=0;r<70;r++){let a=r/70*ja+Math.random()*.1,l=cn+4.6+Math.random()*1.7;s.setMatrixAt(r,Gi.compose(pn.set(Math.cos(a)*l,(Math.random()-.5)*.8,Math.sin(a)*l),ri.setFromEuler(new yi(r,r*2,0)),Mr.setScalar(.1+Math.random()*.22)))}s.rotation.set(.5,0,.35),this.anillo=s}else this.anillo=null}marca(e,t){let i=this.marcas[e]||(this.marcas[e]={});if(i[t])return i[t];let s=this.nodo[e].o,r;return t==="aviso"?(r=new Bt(this.gO||(this.gO=new $i(1,.07,6,44).rotateX(Math.PI/2)),new Pi({color:"#FF2E4A",transparent:!0,toneMapped:!1})),r.position.y=.5):t==="hielo"?(r=new Bt(this.gHielo||(this.gHielo=new Gs(1.45,1)),new Mi({color:"#BFEFFF",roughness:.08,transparent:!0,opacity:.5,flatShading:!0,emissive:"#3FA8E0",emissiveIntensity:.25})),r.position.y=.85,r.scale.y=1.15):t==="lava"?(r=new Bt(this.gLava||(this.gLava=new Di(1.45,24,8).scale(1,.16,1)),new Pi({color:"#FF7A1F",toneMapped:!1})),r.position.y=.12):t==="veneno"?(r=new Bt(this.gNube||(this.gNube=ih()),new Mi({color:"#A8E03A",transparent:!0,opacity:.55,roughness:1})),r.position.y=1.5):r=new Bt(this.gRoca||(this.gRoca=rh()),this.mat),s.add(r),i[t]=r}rayo(e){let t=kn(e),i=t.clone().multiplyScalar(cn+.2),s=t.clone().multiplyScalar(cn+9),r=[];for(let a=0;a<=9;a++){let l=i.clone().lerp(s,a/9);a&&a<9&&l.add(new H(Math.random()-.5,Math.random()-.5,Math.random()-.5).multiplyScalar(1.1)),r.push(l)}for(let[a,l,o]of[[.13,"#FFFFFF",1],[.36,"#C9B8FF",.5]]){let c=new Bt(new or(new ks(r,!1,"catmullrom",.05),40,a,5),new Pi({color:l,transparent:!0,opacity:o,toneMapped:!1}));this.g.add(c),this.ondas.push({m:c,t:0,tam:0,rayo:o})}this.destello=1}golpe(e,t){e==="rayo"?(this.rayo(t),this.chispas(t,["#FFFFFF","#B9A8FF","#FFF2A8"],26,1.4)):e==="meteorito"?(this.temblor=Math.max(this.temblor,1),this.onda(t,"#FFB03A",5),this.chispas(t,["#FF8A2B","#FFE45C","#6B5868"],60,1.7)):this.onda(t,{fuego:"#FF8A2B",hielo:"#DFF8FF",lava:"#FF6A1F",veneno:"#B8F03A"}[e],3)}obras(){this.S.nodos.forEach((t,i)=>{let s=t.mu||t.to?t.d+"-"+t.mu+"-"+t.to:"",r=this.muros[i];if(r?r.k!==s:s){if(r)for(let o of[r.m,r.t])o&&this.nodo[i].o.remove(o);if(!s){delete this.muros[i];return}let l=(o,c,u)=>{if(!c)return null;let h=u+t.d+c,d=new Bt(this.cache[h]||(this.cache[h]=Ya[o](c,t.d)),this.mat);return d.castShadow=d.receiveShadow=!0,this.nodo[i].o.add(d),d};this.muros[i]={k:s,m:l("muro",t.mu,"mu"),t:l("torres",t.to,"to")}}let a=this.muros[i];if(a&&a.m){let l=t.mv/[35,70,115][t.mu-1];a.m.visible=l>.01,a.m.scale.y=.35+.65*l}})}guia(e){this.gG===void 0&&(this.gG=new Bt(new zs(.42,.85,5).rotateX(Math.PI),new Pi({color:"#FFC83D",toneMapped:!1})));let t=this.gG;if(e<0||!this.nodo[e]){t.parent&&t.parent.remove(t);return}t.parent!==this.nodo[e].o&&this.nodo[e].o.add(t),t.position.y=3.6+Math.sin(this.t*5)*.35,t.rotation.y=this.t*2}elJefe(e){let t=this.S.jefe;if(!t)return;let i="jefe"+t.c;(!this.gj||this.gj.userData.S!==this.S)&&(this.gj=new Bt(this.cache[i]||(this.cache[i]=Df(t.c)),this.mat),this.gj.userData={S:this.S,comp:!0,salto:0,mira:new H(0,0,1)},this.gj.castShadow=!0,this.g.add(this.gj),this.propios.push(this.gj));let s=this.gj,r=s.userData,a=kn(t.pos).normalize();if(s.visible=t.n>0&&a.dot(this.ojo)>-.2,r.salto=Math.max(0,r.salto-e*1.6),!s.visible)return;let l=t.a>=0?kn(this.N[t.a]).sub(a):this.ojo.clone().sub(a);l.addScaledVector(a,-l.dot(a)),l.lengthSq()>1e-5&&r.mira.lerp(l.normalize(),1-Math.exp(-e*3)),r.mira.addScaledVector(a,-r.mira.dot(a)),r.mira.lengthSq()<1e-5&&r.mira.set(a.y,-a.x,.01),r.mira.normalize();let o=new H().crossVectors(a,r.mira);Gi.makeBasis(o,a,r.mira),s.quaternion.setFromRotationMatrix(Gi);let c=t.a>=0,u=Math.sin(this.t*(c?9:2.6))*(c?.05:.03),h=Math.sin(r.salto*Math.PI)*1.6;c&&s.rotateZ(Math.sin(this.t*6)*.07),s.position.copy(a).multiplyScalar(this.hAt(a.x,a.y,a.z)+(t.a<0&&this.S.nodos[t.i].k?.35:0)+h);let d=.95+t.c*.035;s.scale.set(d*(1-u),d*(1+u),d*(1-u)),c&&Math.random()<e*8&&this.chispas(t.pos,["#C2480F","#6B4A3A","#FF8A2B"],2,.5,.2)}saltaJefe(){this.gj&&(this.gj.userData.salto=1)}vivoAmbiente(e){this.obras(),this.elJefe(e);let t=this.S,i=this.pal,s=t.cl&&t.cl.on;if(this.aire){this.aire.uniforms.z.value=i.aire[3]*this.pr,this.aire.uniforms.t.value=(this.aire.uniforms.t.value+e)%1e3;let a=s&&s!=="cristal"&&s!=="eclipse"?1:i.aire[0]==="nieve"||i.aire[0]==="sube"||i.aire[0]==="flota"?.55:.1;this.fuerza+=(a-this.fuerza)*(1-Math.exp(-e*1.5)),this.aire.uniforms.f.value=this.fuerza}this.anillo&&(this.anillo.rotation.y+=e*.05);let r=s==="eclipse"?1:s==="arena"||s==="lluvia"?.35:0;this.oscuro+=(r-this.oscuro)*(1-Math.exp(-e*1.5)),this.destello=Math.max(0,(this.destello||0)-e*3.5),this.sol.intensity=3.1*(1-this.oscuro*.62)+this.destello*4,this.hem.intensity=1.35*(1-this.oscuro*.35)+this.destello*1.5,this.fondoM.uniforms.o.value=this.oscuro*.55,this.fondoM.uniforms.l.value=this.destello*.5,this.fondoM.uniforms.e.value=i.eclipse?this.oscuro:0,t.nodos.forEach((a,l)=>{let o=this.marcas[l];if(!a.ax&&!a.fx){if(o)for(let c in o)o[c].visible=!1;return}if(o)for(let c in o)o[c].visible=!1;if(a.ax){let c=this.marca(l,"aviso"),u=1.3+Math.abs(Math.sin(this.t*7))*.55;if(c.visible=!0,c.scale.set(u,2.2,u),a.ax==="meteorito"){let h=this.marca(l,"roca"),d=Math.min(1,Math.max(0,a.av/5));if(h.visible=!0,h.position.set(d*9,.6+d*13,d*4),h.rotation.set(this.t*3,this.t*2,0),h.scale.setScalar(.75),Math.random()<e*40){pn.copy(h.position),this.nodo[l].o.localToWorld(pn),this.g.worldToLocal(pn);let g=pn.length();this.chispas([pn.x/g,pn.y/g,pn.z/g],["#FF8A2B","#FFE45C"],2,.25,g-cn)}}}if(a.fx&&a.fx!=="fuego"){let c=this.marca(l,a.fx),u=Math.min(1,a.ft);c.visible=!0,a.fx==="lava"?(c.scale.set(u*(1+Math.sin(this.t*4)*.04),1,u),c.material.color.setHSL(.05+Math.sin(this.t*5+l)*.015,1,.55)):a.fx==="veneno"?(c.rotation.y=this.t*.4,c.scale.setScalar(u*(1.15+Math.sin(this.t*2)*.06))):c.scale.set(u,1.15*u,u)}(a.fx==="fuego"||a.fx==="lava")&&Math.random()<e*16&&this.chispas(t.nodos[l].p,["#FF6A1F","#FFC83D","#FFE9A0"],2,.6,.5)})}calidad(e){this.nivel=e;let t=devicePixelRatio||1;this.pr=Math.min([1.1,1.5,2][e],t),Nf.value=e?1:0,this.sombras=e>0,this.sol.castShadow=this.sombras,this.r.shadowMap.enabled=this.sombras,wf([.8,1,1.5][e],[.5,.6,.8][e]),this.sucio=!0,this.decoViva=!0,this.r.setPixelRatio(this.pr),this.w&&this.r.setSize(this.w,this.h,!1)}aliviar(){return this.nivel>0?(this.calidad(this.nivel-1),!0):this.pr>.85?(this.pr=.85,this.r.setPixelRatio(this.pr),this.r.setSize(this.w,this.h,!1),!0):!1}};var kf={};Ah(kf,{SERVIDORES:()=>K0,Sala:()=>gl,leerCodigo:()=>zf,nuevoCodigo:()=>lh});var Zs=Kg($0(),1),K0=["wss://broker.emqx.io:8084/mqtt","wss://broker.hivemq.com:8884/mqtt"],Lb=[{urls:["stun:stun.l.google.com:19302","stun:stun.cloudflare.com:3478"]}],Db="ABCDEFGHJKMNPQRSTUVWXYZ23456789",Uf=new TextEncoder,Nb=new TextDecoder,Bf=n=>Array.from(n,e=>e.toString(16).padStart(2,"0")).join(""),lh=()=>{let n="";for(;n.length<7;){let e=Zs.default.randomBytes(1)[0];e<248&&(n+=Db[e%31])}return/[0-9]/.test(n)?n:lh()},zf=n=>{let e=String(n).toUpperCase(),t=e.match(/(?:^|[^A-Z0-9])([A-HJKMNP-Z2-9]{7})(?![A-Z0-9])/g);if(t){let s=t.map(r=>r.slice(-7));return s.find(r=>/[0-9]/.test(r))||s[s.length-1]}let i=e.replace(/[^A-Z0-9]/g,"");return/^[A-HJKMNP-Z2-9]{7}$/.test(i)?i:null},Of=class{constructor(e,t,i,s){Object.assign(this,{url:e,tema:t,alRecibir:i,alCambiar:s,lista:!1,espera:800,vivo:!0,buf:new Uint8Array(0)}),this.abrir()}abrir(){if(!this.vivo)return;let e;try{e=new WebSocket(this.url,"mqtt")}catch{return this.reintentar()}this.w=e,e.binaryType="arraybuffer",this.buf=new Uint8Array(0);let t=setTimeout(()=>{try{e.close()}catch{}},9e3);e.onopen=()=>{let i="br"+Bf(Zs.default.randomBytes(9));this.paquete(16,[...this.cad("MQTT"),4,2,0,45,...this.cad(i)])},e.onmessage=i=>{let s=new Uint8Array(i.data),r=new Uint8Array(this.buf.length+s.length);if(r.set(this.buf),r.set(s,this.buf.length),this.buf=r,r.length>4e5)return e.close();this.leer()},e.onclose=()=>{if(clearTimeout(t),clearInterval(this.latido),this.w!==e)return;let i=this.lista;this.lista=!1,i&&this.alCambiar(),this.reintentar()},e.onerror=()=>{},this.lim=t}reintentar(){this.vivo&&(setTimeout(()=>this.abrir(),this.espera),this.espera=Math.min(8e3,this.espera*1.7))}cad(e){let t=Uf.encode(e);return[t.length>>8,t.length&255,...t]}paquete(e,t){let i=[],s=t.length;do{let a=s%128;s=Math.floor(s/128),s&&(a|=128),i.push(a)}while(s);let r=new Uint8Array(1+i.length+t.length);r[0]=e,r.set(i,1),r.set(t,1+i.length);try{this.w.send(r)}catch{}}leer(){for(;;){let e=this.buf;if(e.length<2)return;let t=0,i=1,s=1,r;do{if(s>=e.length)return;r=e[s++],t+=(r&127)*i,i*=128}while(r&128&&s<5);if(e.length<s+t)return;let a=e.subarray(s,s+t),l=e[0]>>4;if(this.buf=e.slice(s+t),l===2){if(a[1]!==0){this.w.close();return}this.paquete(130,[0,1,...this.cad(this.tema),0])}else if(l===9){if(a[2]>2){this.w.close();return}clearTimeout(this.lim),this.lista=!0,this.espera=800,this.latido=setInterval(()=>this.paquete(192,[]),2e4),this.alCambiar()}else if(l===3){let o=a[0]*256+a[1];this.alRecibir(a.slice(2+o+(e[0]>>1&3?2:0)))}}}publicar(e,t){if(!this.lista||this.w.bufferedAmount>2e5)return;let i=this.cad(e),s=new Uint8Array(i.length+t.length);s.set(i),s.set(t,i.length),this.paquete(48,s)}cerrar(){this.vivo=!1,clearInterval(this.latido),clearTimeout(this.lim);try{this.w.close()}catch{}}},gl=class{constructor(e,t,i,s={}){Object.assign(this,{codigo:e,anfitrion:t,al:i,op:s,u:Bf(Zs.default.randomBytes(6)),otro:null,q:0,uq:0,rn:0,rv:0,pend:[],fuera:new Map,vivo:!0,visto:performance.now(),dc:null});let r=Zs.default.hash(Uf.encode("brotal-sala-1:"+e));for(let l=0;l<400;l++)r=Zs.default.hash(r);this.clave=r.slice(0,32);let a="brotal/1/"+Bf(r.slice(32,48))+"/";this.para=a+(t?"b":"a"),this.mq=(s.servidores||K0).map(l=>new Of(l,a+(t?"a":"b"),o=>this.cifrado(o),()=>this.cambio())),this.reloj=setInterval(()=>this.tic(),700),this.inicio=performance.now()}get directo(){return!!this.dc&&this.dc.readyState==="open"}get silencio(){return(performance.now()-this.visto)/1e3}cambio(){this.al.estado(this.mq.some(e=>e.lista)?"lista":"conectando")}tic(){if(!this.vivo)return;let e=document.hidden;if(!this.otro){!this.anfitrion&&this.mq.some(t=>t.lista)&&this.crudo({k:"hola"}),!this.mq.some(t=>t.lista)&&performance.now()-this.inicio>14e3&&(this.inicio=performance.now(),this.al.error("sin-red"));return}e||this.crudo({k:"vivo"});for(let t of this.pend)this.crudo(t)}crudo(e){let t=JSON.stringify({u:this.u,q:++this.q,...e});if(this.directo&&this.dc.bufferedAmount<2e5)try{this.dc.send(t);return}catch{}let i=Zs.default.randomBytes(24),s=Zs.default.secretbox(Uf.encode(t),i,this.clave),r=new Uint8Array(24+s.length);r.set(i),r.set(s,24);for(let a of this.mq)a.publicar(this.para,r)}enviar(e){this.otro&&this.crudo({k:"m",m:e})}seguro(e){if(!this.otro)return;let t={k:"s",r:++this.rn,m:e};this.pend.push(t),this.crudo(t)}cifrado(e){if(e.length<41||e.length>6e4)return;let t=Zs.default.secretbox.open(e.subarray(24),e.subarray(0,24),this.clave);t&&this.texto(Nb.decode(t))}texto(e){let t;try{t=JSON.parse(e)}catch{return}if(!(!t||typeof t.u!="string"||t.u===this.u||!this.vivo)){if(!this.otro){if(this.anfitrion?t.k!=="hola":t.k!=="pasa"||t.a!==this.u)return;this.otro=t.u,this.visto=performance.now(),this.anfitrion&&this.crudo({k:"pasa",a:t.u}),this.al.junto(),this.anfitrion&&this.directoAbrir();return}if(t.u!==this.otro){this.anfitrion&&t.k==="hola"&&this.crudo({k:"llena",a:t.u});return}if(this.visto=performance.now(),t.k==="hola"&&this.anfitrion)return this.crudo({k:"pasa",a:t.u});if(t.k==="c"){this.pend=this.pend.filter(i=>i.r>t.r);return}if(t.k==="s"){if(!Number.isInteger(t.r))return;for(t.r>this.rv&&this.fuera.size<200&&this.fuera.set(t.r,t.m);this.fuera.has(this.rv+1);){let i=this.fuera.get(++this.rv);this.fuera.delete(this.rv),this.recibido(i)}this.vivo&&this.crudo({k:"c",r:this.rv});return}if(t.k==="m"){if(!(t.q>this.uq))return;this.uq=t.q,this.al.mensaje(t.m)}}}recibido(e){e&&e.$==="sdp"?this.senal(e):this.al.mensaje(e)}par(){if(this.op.sinDirecto||typeof RTCPeerConnection>"u")return null;if(this.pc)return this.pc;let e;try{e=new RTCPeerConnection({iceServers:this.op.stun||Lb})}catch{return null}return this.pc=e,e.onicecandidate=t=>{t.candidate&&this.seguro({$:"sdp",c:t.candidate.toJSON()})},e.ondatachannel=t=>this.canal(t.channel),e}canal(e){this.dc=e,e.onmessage=t=>{typeof t.data=="string"&&t.data.length<6e4&&this.texto(t.data)},e.onopen=e.onclose=()=>this.al.estado(this.directo?"directo":"lista")}async directoAbrir(){let e=this.par();if(e)try{this.canal(e.createDataChannel("b")),await e.setLocalDescription(await e.createOffer()),this.seguro({$:"sdp",d:e.localDescription.toJSON()})}catch{}}async senal(e){let t=this.par();if(t){this.cola=this.cola||[];try{if(e.d){await t.setRemoteDescription(e.d),e.d.type==="offer"&&(await t.setLocalDescription(await t.createAnswer()),this.seguro({$:"sdp",d:t.localDescription.toJSON()}));for(let i of this.cola.splice(0))await t.addIceCandidate(i)}else e.c&&(t.remoteDescription?await t.addIceCandidate(e.c):this.cola.push(e.c))}catch{}}}cerrar(e=!0){if(this.vivo){if(e&&this.otro)for(let t=0;t<2;t++)this.crudo({k:"m",m:{k:"chau"}});this.vivo=!1,clearInterval(this.reloj),setTimeout(()=>{for(let t of this.mq)t.cerrar();try{this.pc&&this.pc.close()}catch{}},250)}}};var ss=Math.PI*2,sg=n=>()=>{n=n+1831565813|0;let e=Math.imul(n^n>>>15,1|n);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296};function Q0(n){let e=sg(77),t=()=>e()*2-1,i=(E,S)=>{let v=Math.floor(E*n),C=new Float32Array(v);for(let B=0;B<v;B++)C[B]=S(B/n,B);return C},s=(E,S=.9)=>{let v=0;for(let B of E)v=Math.max(v,Math.abs(B));if(v)for(let B=0;B<E.length;B++)E[B]*=S/v;let C=Math.min(E.length,Math.floor(n*.012));for(let B=0;B<C;B++)E[E.length-1-B]*=B/C;return E},r=(E,S,v=S)=>{let C=0,B=0;for(let D=0;D<E.length;D++){let W=S*Math.pow(v/S,D/E.length),Z=1-Math.exp(-ss*W/n);C+=Z*(E[D]-C),B+=Z*(C-B),E[D]=B}return E},a=(E,S)=>{let v=0,C=1-Math.exp(-ss*S/n);for(let B=0;B<E.length;B++)v+=C*(E[B]-v),E[B]-=v;return E},l=(E,S)=>i(E,v=>t()*S(v)),o=(...E)=>{let S=new Float32Array(Math.max(...E.map(([v,,C=0])=>v.length+Math.floor(C*n))));for(let[v,C,B=0]of E){let D=Math.floor(B*n);for(let W=0;W<v.length;W++)S[W+D]+=v[W]*C}return S},c=(E,S,v,C,B=.002)=>i(Math.max(...S)*5,D=>{let W=0;for(let Z=0;Z<C.length;Z++)W+=v[Z]*Math.exp(-D/S[Z])*Math.sin(ss*E*C[Z]*D);return W*Math.min(1,D/B)}),u=(E,S,v,C,B=Math.sin)=>{let D=0;return i(E,W=>(D+=ss*S*Math.pow(v/S,W/E)/n,B(D)*C(W)))},h=E=>S=>Math.min(1,S/.004)*Math.exp(-S/E),d=E=>S=>Math.sin(Math.PI*Math.min(1,S/E))**1.5,g=(E,S)=>u(S,E,E*1.9,v=>Math.min(1,v/.004)*Math.exp(-v/(S*.3))),p=(E,S,v=.5)=>{let C=Math.round(n/E),B=Float32Array.from({length:C},t);r(B,3400);let D=0;return i(S,()=>{let W=(D+1)%C,Z=B[D];return B[D]=(B[D]*v+B[W]*(1-v))*.9965,D=W,Z})},M=(E,S)=>{let v=Math.floor(.5*n),C=Math.floor(E*n),B=new Float32Array(C);for(let D=0;D<C;D++){let W=D<v?D/v:1;B[D]=S[D]*Math.sqrt(W)+(D<v?S[D+C]*Math.sqrt(1-W):0)}return B},x={marimba:()=>o([c(261.63,[.34,.07,.028],[1,.32,.16],[1,3.93,9.4]),1],[r(l(.03,h(.006)),2600),.25]),kalimba:()=>o([c(261.63,[.85,.3,.1,.05],[1,.22,.2,.1],[1,2.01,5.43,8.9],.0015),1],[a(l(.02,h(.004)),1800),.12]),arpa:()=>p(261.63,1.9),bajo:()=>r(o([p(65.41,1.5,.5),1],[c(65.41,[.6],[.8],[1],.006),1]),900),flauta:()=>{let E=0,S=r(l(1.5,v=>1),2200);return i(1.5,(v,C)=>(E+=ss*261.63*(1+.0045*Math.sin(ss*5.2*v)*Math.min(1,v*2.4))/n,Math.min(1,v/.05)*Math.min(1,(1.5-v)/.5)*(.85+.15*Math.exp(-v*5))*(Math.sin(E)+.28*Math.sin(2*E)+.1*Math.sin(3*E)+S[C]*.5)))},bombo:()=>o([u(.55,130,44,h(.16)),1],[r(l(.05,h(.01)),900),.5]),madera:()=>c(820,[.035,.02],[1,.5],[1,1.52]),maraca:()=>a(l(.09,E=>Math.min(1,E/.012)*Math.exp(-E/.022)),4200),parche:()=>o([u(.4,230,125,h(.1)),1],[r(l(.12,h(.03)),1900),.45]),gota:()=>o([g(560,.11),1],[_(1250),.16]),no:()=>o([c(150,[.07,.03],[1,.5],[1,2.4]),1],[c(112,[.08],[.8],[1]),1,.09]),brote:()=>o([g(240,.2),.9],[g(380,.16),.7,.09],[g(610,.14),.55,.17],[b(.42,.5),.55,.04]),marcha:()=>o(...[0,.085,.17,.25].map((E,S)=>[o([c(135+S*14,[.045],[1],[1]),.8],[b(.07,1),.6]),.7+S*.1,E])),semilla:()=>o([u(.13,880,250,h(.04)),.8],[a(l(.06,h(.014)),1500),.5]),soplo:()=>{let E=l(.42,d(.42));return r(a(E,350),700,3800)},mordisco:()=>o([u(.1,420,130,h(.03)),.9],[r(l(.05,h(.012)),3e3),.7],[u(.1,340,110,h(.03)),.8,.085],[r(l(.06,h(.014)),2400),.7,.085]),chispa:()=>o(...[0,3,7,12,15,19].map((E,S)=>[c(1046*Math.pow(2,E/12),[.22,.06],[1,.25],[1,2.76]),.5-S*.05,S*.045])),trueno:()=>o([a(l(.25,E=>Math.exp(-E/.03)+.5*Math.exp(-((E-.07)**2)/2e-4)),900),.7],[r(l(1.9,E=>Math.min(1,E/.02)*Math.exp(-E/.5)*(.7+.3*Math.sin(E*31)*Math.sin(E*13))),420,90),3.4]),explosion:()=>o([u(.8,120,30,h(.22)),1],[r(l(1.1,h(.22)),2600,160),1.9]),piedra:()=>o(...[0,.05,.09,.16,.22,.31,.42].map((E,S)=>[o([c(210-S*14,[.03,.02],[1,.6],[1,1.73]),.8],[r(l(.12,h(.028)),1700),1.1]),1-S*.1,E])),hielo:()=>o(...[1900,2540,3170,2210,3900].map((E,S)=>[c(E,[.25,.1],[1,.4],[1,1.41]),.4,S*.035]),[a(l(.2,h(.04)),4e3),.4]),fuego:()=>{let E=r(l(1,v=>d(1)(v)*.8),900,1500),S=i(1,()=>e()<.0016?t()*3:0);return o([E,1.6],[r(S,3800),1.1])},lava:()=>o(...[0,.09,.17,.3,.38,.52].map((E,S)=>[g(90+S*53%110,.2),.9,E]),[r(l(.8,d(.8)),300),1.8]),gas:()=>r(a(l(.9,E=>d(.9)(E)*(.8+.2*Math.sin(E*60))),1100),3200,1300),meteorito:()=>o([u(.45,1500,260,E=>(E/.45)**2*.5),.5],[u(.9,110,28,h(.26)),1.1,.42],[r(l(1.2,h(.25)),2400,130),2,.42]),alerta:()=>{let E=S=>i(.26,v=>{let C=0;for(let B=1;B<7;B++)C+=Math.sin(ss*S*B*v)/B**1.4;return C*Math.min(1,v/.02)*Math.min(1,(.26-v)/.08)});return r(o([E(392),.8],[E(523.25),.8,.17]),2100)},mal:()=>r(o(...[330,294,247].map((E,S)=>[i(.42,v=>{let C=0;for(let B=1;B<6;B++)C+=Math.sin(ss*E*B*v*(1-v*.05))/B**1.5;return C*Math.min(1,v/.02)*Math.exp(-v/.2)}),.8,S*.16])),1500),pajaro:()=>o(...[0,.13,.24].map((E,S)=>[u(.09,2500+S*260,3300-S*150,d(.09)),.6,E])),grillo:()=>i(.5,E=>Math.sin(ss*4300*E)*Math.max(0,Math.sin(ss*26*E))**3*d(.5)(E)),ave:()=>u(.7,520,390,E=>d(.7)(E)*(.7+.3*Math.sin(E*40))),aire:()=>{let E=r(l(8.5,S=>.55+.45*Math.sin(S*.74)*Math.sin(S*1.9)),420);return M(8,E)},lluvia:()=>{let E=a(l(6.5,()=>.22),1600),S=r(i(6.5,()=>e()<.003?t():0),2600);return M(6,o([E,1],[S,5]))},brasa:()=>{let E=r(l(6.5,()=>.5),260),S=r(i(6.5,()=>e()<5e-4?t()*2:0),3600);return M(6,o([E,1.2],[S,2]))}},_=E=>c(E,[.02],[1],[1]),b=(E,S)=>a(r(l(E,v=>d(E)(v)*(.55+.45*Math.sin(v*90*S)*Math.sin(v*37))),5200),1700);return{I:x,colchon:()=>{let S=Math.floor(4*n),v=[1,.55,.38,.22,.15,.1,.06];return[0,1].map(C=>{let B=new Float32Array(S),D=[-1.25,-.5,.25,1].map((W,Z)=>Math.round((261.63+W+(C?.25*(Z%2?1:-1):0))*4)/4);for(let W of D){let Z=e()*7;for(let X=0;X<v.length;X++){let K=ss*W*(X+1)/n,ne=v[X]*.25,le=Math.sin(Z*(X+1)),ie=Math.cos(Z*(X+1)),he=Math.sin(K),re=Math.cos(K);for(let me=0;me<S;me++){B[me]+=le*ne;let Ue=le*re+ie*he;ie=ie*re-le*he,le=Ue}}}return B})},sala:()=>[0,1].map(()=>r(i(1.5,E=>t()*Math.exp(-E/.34)*Math.min(1,E/.006)),5200,1300)),parejo:s}}var Gf=[0,2,4,5,7,9,11],xl=[0,2,3,5,7,8,10],eg=[0,2,3,5,7,9,10],tg=[0,2,4,6,7,9,11],ng=[0,1,3,5,7,8,10],Za={menu:[5,Gf,[0,4,5,3],92,"flauta","aire","pajaro"],tierra:[0,Gf,[0,4,5,3],104,"marimba","aire","pajaro"],lluvia:[-3,eg,[0,3,5,4],96,"kalimba","lluvia"],fuego:[2,xl,[0,5,6,4],116,"marimba","brasa"],hielo:[4,tg,[0,1,5,4],88,"kalimba","aire"],rayo:[-1,xl,[0,5,2,6],118,"arpa","lluvia"],arena:[2,ng,[0,1,6,0],108,"flauta","aire"],lava:[-2,ng,[0,5,1,0],112,"marimba","brasa"],esporas:[1,eg,[0,3,0,6],98,"kalimba","aire","grillo"],meteoritos:[-4,xl,[0,6,5,4],114,"arpa","aire"],viento:[7,Gf,[0,3,1,4],120,"flauta","aire","ave"],cristal:[6,tg,[0,1,0,4],94,"kalimba","aire"],eclipse:[-5,xl,[0,3,5,4],90,"flauta","aire","grillo"],origen:[-3,xl,[0,5,6,4],120,"arpa","brasa"]},ig=[[0,1.5,2,3],[0,1,1.5,2.5,3],[0,.5,1,2,3],[0,1,2,2.5,3.5],[0,2,3]];function Ub(n){let[e,t,i]=Za[n],s=sg([...n].reduce((u,h)=>u*31+h.charCodeAt(0)|0,7)),r=u=>e+t[(u%7+7)%7]+12*Math.floor(u/7),a=(u,h)=>{let d=[],g=[4,2,7][Math.floor(s()*3)];for(let p=0;p<2;p++){let M=ig[Math.floor(s()*ig.length)],x=i[(u+p)%4];M.forEach((_,b)=>{if(b===0||_===2){let I=null;for(let F=-7;F<14;F++)[0,2,4].includes(((F-x)%7+7)%7)&&(I===null||Math.abs(F-g)<Math.abs(I-g))&&(I=F);g=I}else g+=[-2,-1,-1,1,1,2][Math.floor(s()*6)];g=Math.max(-1,Math.min(10,g)),d.push([p*4+_,g,(M[b+1]??4)-_])})}if(h){d.pop();let p=d[d.length-1][1],M=i[3];d.push([7,[M-7,M,M+2,M+4,M-3,M-5].filter(x=>x>-2&&x<9).sort((x,_)=>Math.abs(x-p)-Math.abs(_-p)||(x%7?1:-1))[0],1])}return d},l=a(0),o=a(2),c=a(2,!0);return{nota:r,ac:i,mel:[l,o,l,c].flatMap((u,h)=>u.map(([d,g,p])=>[d+h*8,r(g)+12,p]))}}var ch=class{constructor(e){this.c=e,this.b={},this.ult={},this.vm=this.ve=1,this.id="menu",this.tension=0,this.compas=0,this.sig=0,this.calla=0,this.T=Q0(Math.min(e.sampleRate,32e3)),this.sr=Math.min(e.sampleRate,32e3),this.par={};let t=r=>{let a=e.createGain();return a.gain.value=r,a},i=e.createDynamicsCompressor();i.threshold.value=-14,i.knee.value=12,i.ratio.value=5,i.attack.value=.004,i.release.value=.18,this.fin=t(.85),this.mus=t(1),this.efe=t(1),this.amb=t(0),this.eco=t(.5),this.mus.connect(i),this.efe.connect(i),this.amb.connect(this.mus),i.connect(this.fin),this.fin.connect(e.destination),this.lim=i;let s=Object.keys(this.T.I);this.falta=["sala","colchon",...s],this.uno("gota")}armar(){return this.falta.length?(this.uno(this.falta[0]),!0):!1}uno(e){if(this.falta=this.falta.filter(s=>s!==e),this.b[e])return this.b[e];let t=e==="sala"?Q0(this.c.sampleRate).sala():e==="colchon"?this.T.colchon():[this.T.parejo(this.T.I[e]())],i=this.c.createBuffer(t.length,t[0].length,e==="sala"?this.c.sampleRate:this.sr);if(t.forEach((s,r)=>i.getChannelData(r).set(s)),this.b[e]=i,e==="sala"){let s=this.c.createConvolver();s.buffer=i,this.eco.connect(s),s.connect(this.lim)}return i}toca(e,t,i={}){let s=this.c,r=s.createBufferSource(),a=s.createGain();r.buffer=this.uno(e),r.playbackRate.value=Math.pow(2,(i.semi||0)/12);let l=i.v??.5,o=a;if(a.gain.setValueAtTime(l,t),i.dur&&(a.gain.setValueAtTime(l,t+i.dur),a.gain.exponentialRampToValueAtTime(5e-4,t+i.dur+.18)),r.connect(a),i.pan&&s.createStereoPanner){let c=s.createStereoPanner();c.pan.value=Math.max(-.85,Math.min(.85,i.pan)),a.connect(c),o=c}if(o.connect(i.dest||this.efe),i.eco){let c=s.createGain();c.gain.value=i.eco*(i.dest===this.mus?this.vm:this.ve),o.connect(c),c.connect(this.eco)}return r.start(t),i.dur&&r.stop(t+i.dur+.2),r}volumen(e,t){this.vm=e,this.ve=t;let i=this.c.currentTime;this.mus.gain.setTargetAtTime(e,i,.08),this.efe.gain.setTargetAtTime(t,i,.03)}son(e,t=0){let i=this.c.currentTime+.005,s=this.c.currentTime,r={semilla:.07,soplo:.12,marcha:.12}[e]||.09;if(!this.ve||s-(this.ult[e]??-9)<r)return;this.ult[e]=s;let a=()=>(Math.random()-.5)*2.4,l=(c,u,h=0)=>this.toca(c,i+h,{pan:t,...u}),o=Za[this.id][0]%12;({toque:()=>l("gota",{v:.6,semi:a()*.5}),no:()=>l("no",{v:.4}),planta:()=>l("brote",{v:.55,semi:a(),eco:.25}),marcha:()=>l("marcha",{v:.42,semi:a()}),tiro:()=>l("semilla",{v:.3,semi:a()*1.6}),lanza:()=>l("soplo",{v:.34,semi:a(),eco:.15}),mordida:()=>l("mordisco",{v:.45,semi:a()}),alerta:()=>l("alerta",{v:.3,eco:.3}),mal:()=>l("mal",{v:.5,eco:.35}),trueno:()=>l("trueno",{v:.7,semi:a(),eco:.4}),bum:()=>l("explosion",{v:.7,semi:a(),eco:.35}),muro:()=>l("piedra",{v:.65,semi:a(),eco:.25}),pisa:()=>l("explosion",{v:.5,semi:-5,eco:.2}),clima:()=>l("soplo",{v:.4,semi:-7,eco:.5}),hielo:()=>l("hielo",{v:.4,eco:.5}),fuego:()=>l("fuego",{v:.6}),lava:()=>l("lava",{v:.6}),veneno:()=>l("gas",{v:.35}),meteorito:()=>l("meteorito",{v:.75,eco:.4}),rayo:()=>l("trueno",{v:.75,semi:2+a(),eco:.4}),toma:()=>{[0,4,7,12].forEach((c,u)=>{l("marimba",{v:.5,semi:o+c,eco:.3},u*.07),l("kalimba",{v:.25,semi:o+c+12,eco:.4},u*.07+.02)}),l("brote",{v:.3})},evo:()=>{[0,4,7,12,16,19,24].forEach((c,u)=>l("kalimba",{v:.42,semi:o+c,eco:.5,pan:u%2?.4:-.4},u*.075)),l("chispa",{v:.3,eco:.5},.5),l("parche",{v:.5,semi:-5,eco:.3}),l("bombo",{v:.6},.5)},gana:()=>{this.calla=s+4.5,this.apagar();let c=[[0,0],[.18,4],[.36,7],[.54,12],[.9,9],[1.08,11],[1.26,12],[1.8,16]];for(let[u,h]of c)l("marimba",{v:.5,semi:o+h,eco:.35,pan:-.2},u),l("flauta",{v:.34,semi:o+h,eco:.35,pan:.2,dur:u>1.7?1.2:.2},u),l("arpa",{v:.3,semi:o+h-12,eco:.3},u);for(let u of[0,.54,.9,1.26,1.8])l("bombo",{v:.6},u);for(let u of[1.26,1.4,1.53,1.66])l("parche",{v:.4},u);for(let u of[0,4,7])this.toca("colchon",i+1.8,{semi:o+u,v:.16,dur:1.4,eco:.5});l("chispa",{v:.35,eco:.6},1.85)},pierde:()=>{this.calla=s+4.5,this.apagar(),[[0,7],[.35,5],[.7,3],[1.15,0]].forEach(([c,u])=>{l("flauta",{v:.4,semi:o+u,eco:.5,dur:c>1?1:.28},c),l("arpa",{v:.35,semi:o+u-12,eco:.4},c)}),l("bombo",{v:.6,eco:.3},1.15);for(let c of[-12,-9,-5])this.toca("colchon",i+1.15,{semi:o+c,v:.16,dur:1.3,eco:.5})}}[e]||(()=>{}))()}apagar(){let e=this.c.currentTime;this.mus.gain.cancelScheduledValues(e),this.mus.gain.setTargetAtTime(1e-4,e,.12),this.bajada=!0}musica(e,t){let i=this.c,s=i.currentTime;if(Za[e]||(e="menu"),s<this.calla||["sala","colchon","marimba","arpa","bajo","bombo","madera","maraca","parche","kalimba","flauta"].some(a=>!this.b[a]))return;if(this.bajada&&(this.bajada=!1,this.mus.gain.cancelScheduledValues(s),this.mus.gain.setTargetAtTime(this.vm,s,.3),this.compas=0,this.sig=0),(e!==this.id||!this.par.nota)&&(this.id=e,this.par=Ub(e),this.compas=0,this.sig<s&&(this.sig=s+.1),this.fondo(Za[e][5])),!this.vm){this.sig=0;return}if(this.sig<s&&(this.sig=s+.08),this.sig-s>.45)return;this.tension=t,this.sig=this.anotar(this.sig,this.compas++,t);let r=Za[e][6];r&&Math.random()<.3&&this.toca(r,this.sig+Math.random(),{v:.035+Math.random()*.04,semi:Math.random()*4-2,pan:Math.random()*1.6-.8,eco:.5,dest:this.mus})}fondo(e){let t=this.c.currentTime;if(this.lz){let[r,a]=this.lz;a.gain.setTargetAtTime(0,t,.5),r.stop(t+3)}let i=this.c.createBufferSource(),s=this.c.createGain();i.buffer=this.uno(e),i.loop=!0,s.gain.value=0,s.gain.setTargetAtTime({aire:.1,lluvia:.09,brasa:.1}[e],t,1.2),i.connect(s),s.connect(this.mus),i.start(t),this.lz=[i,s]}anotar(e,t,i){let[,,,s,r]=Za[this.id],a=60/(s*(this.id==="menu",1)),{nota:l,ac:o,mel:c}=this.par,u=t%8,h=Math.floor(t/8),d=o[u%4],g=(b,I,F)=>this.toca(b,e+I*a,{dest:this.mus,...F}),p=this.id==="menu",M=()=>1+(Math.random()-.5)*.18;if([d,d+2,d+4].forEach((b,I)=>g("colchon",0,{semi:l(b)-(l(b)>7?12:0),v:i?.05:.065,dur:4*a-.12,eco:.35,pan:(I-1)*.3})),(i?[0,.5,1.5,2,2.5,3.5]:p?[0,2.5]:[0,1.5,2.5]).forEach((b,I)=>g("bajo",b,{semi:(l(b===2.5||b===3.5?d+4:d)%12+12)%12-((l(d)%12+12)%12>7?12:0),v:(i?.34:.3)*M(),dur:a*(i?.45:1.1)})),(p?[0,2,4,7,4,2,4,2]:[0,4,2,4,7,4,2,4]).forEach((b,I)=>{!p&&!i&&h%2===0&&I%2||g(p||r==="marimba"?"arpa":"marimba",I/2+(I%2?.03:0),{semi:l(d+b),v:(p?.15:.13)*M(),eco:.25,pan:I%2?.35:-.35})}),h%3!==2&&(h>0||p||i))for(let[b,I,F]of c)b>=u*4&&b<u*4+4&&(g(r,b-u*4,{semi:I,v:{flauta:.17,marimba:.3,kalimba:.26,arpa:.3}[r]*M(),eco:.4,pan:.08,...r==="flauta"?{dur:Math.max(.12,F*a*.85)}:{}}),i>1&&g("flauta",b-u*4,{semi:I-12,v:.09,eco:.3,dur:Math.max(.12,F*a*.8)}));for(let b=0;b<8;b++)(!p||h)&&g("maraca",b/2+(b%2?.04:0),{v:(b%2?.085:.045)*(i?1.5:1)*M(),pan:.4});return p||[0,1.5,2.5].forEach(b=>g("madera",b,{v:.07*M(),pan:-.45,semi:b?0:3})),i?([0,1.5,2,...i>1?[.5,3.5]:[]].forEach(b=>g("bombo",b,{v:.42*M()})),[1,3,...i>1?[2.75,3.75]:[]].forEach(b=>g("parche",b,{v:.3*M(),eco:.2,pan:.15})),u===7&&[2,2.5,3,3.25,3.5,3.75].forEach((b,I)=>g("parche",b,{v:.16+I*.04,semi:5-I,pan:-.3+I*.12}))):p||g("bombo",0,{v:.2}),e+4*a}};Sp();var _e=n=>document.getElementById(n),Kn=window.Telefono,Gn=(n,e)=>{try{let t=Kn&&Kn.leer?Kn.leer(n):null;return t==null&&(t=localStorage.getItem("brotal."+n)),t===null?e:JSON.parse(t)}catch{return e}},$t=(n,e)=>{let t=e===null?null:JSON.stringify(e);try{Kn&&Kn.guardar&&Kn.guardar(n,t)}catch{}try{t===null?localStorage.removeItem("brotal."+n):localStorage.setItem("brotal."+n,t)}catch{}},Cs=!0;function np(){if(!Kn||!Kn.leer)return location.reload();Cs=!1,cancelAnimationFrame(Fl);try{mi&&mi.close()}catch{}try{Ee.r.dispose(),Ee.r.forceContextLoss()}catch{}setTimeout(()=>{document.body.innerHTML=bp;let n=document.createElement("script");n.src="juego.js",document.body.append(n)},60)}var dh="3.3";_e("ver").textContent=f("Versión ")+dh;var Fr=Oi.length;var V=null,Ee=null,ht="carga",wt=-1,Ml=1,Ja=!1,Ka=0,Al=0,bl=-1,pi="",tn=0,_n=0,jt=[],Ar=0,Tr=1,ea="coop",Mn=null,Wt=null,to=[],no=0,ip=0,xh=0,Ci=null,hg=0,rs=Gn("sonido",!0),Yf=[0,1,2,3].includes(Gn("volM",2))?Gn("volM",2):2,qf=[0,1,2,3].includes(Gn("volE",3))?Gn("volE",3):3,Vf={};{let n=Gn("mundo",null),e=Gn("abierto",0);tn=Math.max(0,Math.min(Fr,Number.isInteger(n)?n:e*4+(Gn("campeon",!1)?4:0))),$t("mundo",tn);for(let t of["partida","equipo","sonido"]){let i=Gn(t,null);i!==null&&$t(t,i)}}var Vn=Gn("estrellas",null),bn=Gn("mejoras",null),Ut=Gn("desafio",null);{let n=Array.isArray(Vn)?Vn:[];Vn=Array.from({length:Fr},(t,i)=>(Number.isInteger(n[i])?n[i]&7:0)|(i<tn?1:0)),bn=Array.from({length:Yu.length},(t,i)=>Array.isArray(bn)&&Number.isInteger(bn[i])?Math.max(0,Math.min(3,bn[i])):0);let e=t=>Number.isInteger(t)&&t>0?t:0;Ut={n:e(Ut&&Ut.n),racha:e(Ut&&Ut.racha),mejor:e(Ut&&Ut.mejor),ultimo:Ut&&/^\d{4}-\d\d-\d\d$/.test(Ut.ultimo)?Ut.ultimo:""}}var El=n=>(n&1)+(n>>1&1)+(n>>2&1),rg=()=>Vn.reduce((n,e)=>n+El(e),0)+Ut.n,Zf=()=>{let n=rg()-tf(bn);return n<0?(bn=bn.map(()=>0),$t("mejoras",bn),rg()):n},Tl=(n=0)=>{let e=new Date;return e.setDate(e.getDate()+n),e.getFullYear()+"-"+String(e.getMonth()+1).padStart(2,"0")+"-"+String(e.getDate()).padStart(2,"0")},Bb=()=>Ut.ultimo>=Tl(-1)?Ut.racha:0,vh=(n,e="")=>'<svg viewBox="0 0 24 24" class="'+(n?"si ":"")+e+'"><path d="M12 1.800l3.100 6.500 7.100.900-5.200 4.900 1.300 7.100L12 17.700l-6.300 3.500 1.300-7.100L1.800 9.200l7.100-.900z" fill="'+(n?"#FFC83D":"rgba(140,165,150,.45)")+'"/></svg>',sp=n=>[1,2,4].map(e=>vh(n&e)).join(""),dg=n=>n.tuto?f("Tutorial"):n.diario?f("Desafío del día"):n.num?Oi[n.num-1].nombre:dn[n.amb].nombre,Mh=n=>{let e=n.meta||{t:"corazon"};return nf[e.t].nombre.replace("{v}",e.v).replace("{m}",fi(e.v)).replace("{j}",e.t==="jefe"?Bi[n.jefe].nombre:"")},Ob=n=>sf(n).map(e=>({ganar:f("Ganar"),jefe:f("Derrotar al jefe"),rapido:f("Ganar en menos de ")+fi(n.par),tierra:f("Terminar con ")+ju(n)+f(" claros o más"),cuida:n.pierde===1?f("Perder 1 claro como mucho"):f("Perder ")+n.pierde+f(" claros como mucho")})[e]),rp=(n,e)=>'<div class="metas">'+Ob(n).map((t,i)=>"<div>"+vh(e&1<<i)+"<span>"+t+"</span></div>").join("")+"</div>",wr=()=>Qo(tn);jt=Gn("equipo",null);jt=(Array.isArray(jt)?jt:wr()).filter(n=>wr().includes(n)).slice(0,ns);_n=Math.min(Fr-1,tn);var Vi=n=>n==="corazon"?f("Corazón"):Qt[n].nombre,ag={corazon:f("Corazón de Óxido"),flor:f("Pozo de Óxido"),nido:f("Criadero de Óxido"),espino:f("Garfio de Óxido")},zb={fuego:f("Se prende fuego un claro tuyo"),hielo:f("Se te va a congelar un claro"),rayo:f("Va a caer un rayo en un claro tuyo"),lava:f("Va a brotar lava en un claro tuyo"),veneno:f("Una nube tóxica va a un claro tuyo"),meteorito:f("Cae un meteorito en un claro tuyo")},og={lluvia:f("Llueve: 40% más savia, tropa más lenta"),arena:f("Tormenta de arena: tropa lenta, espinos ciegos"),viento:f("Ráfagas: todos corren 70% más"),eclipse:f("Eclipse: poca savia, 70% más crías")},kb={fuego:f("En llamas"),hielo:f("Congelado"),lava:f("Lava"),veneno:f("Nube tóxica")},Gb='<svg viewBox="0 0 24 28"><path d="M12 1c5 8 10 12 10 17a10 10 0 0 1-20 0C2 13 7 9 12 1z" fill="#E8A200"/></svg>',$s=n=>'<span class="precio">'+Gb+n+"</span>",uh={vida:[f("Vida"),'<path d="M12 21C5 15 2 12 2 8a5 5 0 0 1 10-2 5 5 0 0 1 10 2c0 4-3 7-10 13z" fill="#E0355F"/>'],ataque:[f("Ataque"),'<path d="M20 2l2 2-9 11-4-4zM7 12l5 5-2 1-2-2-4 5-2-2 5-4-2-2z" fill="#C2480F"/>'],defensa:[f("Defensa"),'<path d="M12 2l9 3v7c0 5-4 8-9 10-5-2-9-5-9-10V5z" fill="#2C6FB5"/>'],cura:[f("Curación"),'<path d="M9 3h6v6h6v6h-6v6H9v-6H3V9h6z" fill="#1F8A4C"/>']},_l=(n,e,t,i)=>{let s={...hi(n,e)},r=i?hi(n,e+1):null,a=o=>String(o).replace(".",Rr);t&&(s.vida=ii(V,t));let l={vida:s.vida,ataque:s.ataque,defensa:Math.round(s.defensa*100),cura:s.cura};return'<div class="rasgos">'+Object.keys(uh).map(o=>{let c=o==="defensa"?l[o]+"%":a(l[o]),u=r?o==="defensa"?Math.round(r[o]*100)+"%":a(r[o]):"";return"<span"+(l[o]?"":' class="cero"')+' aria-label="'+uh[o][0]+" "+c+'"><svg viewBox="0 0 24 24">'+uh[o][1]+"</svg><b>"+(t&&o==="vida"?Math.ceil(Math.max(0,t.vida))+"/"+c:c)+"</b><small>"+uh[o][0]+"</small></span>"}).join("")+"</div>"},ro=(n,e=1)=>wl(n+e,()=>is[1][n](e),({espino:6.4,roble:6.8,catapulta:7.4,madre:8.2,diente:6.6,liana:7,carnivora:6.4,magma:6.4,helecho:6.4}[n]||5.6)*(1+(e-1)*.09),{catapulta:1.45,madre:1.6,espino:1.15,roble:1.15,diente:1.2,liana:1.2,carnivora:1.1,magma:1.05}[n]||.95);function wl(n,e,t=6.2,i=1.1){if(Vf[n])return Vf[n];typeof e=="function"&&(e=e());let s=Ee.r,r=new Ns,a=new On(32,1,.1,50),l=new Bt(e,Ee.mat),o=192,c=document.createElement("canvas"),u=s.getPixelRatio();r.add(l,new hr("#fff","#8A78C0",2.1));let h=new dr("#FFF1D0",3);return h.position.set(-3,5,5),r.add(h),l.rotation.y=.5,a.position.set(0,i+1.4,t),a.lookAt(0,i,0),s.setPixelRatio(1),s.setSize(o,o,!1),s.setClearColor("#E4F3D4",1),s.render(r,a),c.width=c.height=o,c.getContext("2d").drawImage(s.domElement,0,0),s.setPixelRatio(u),s.setSize(Ee.w,Ee.h,!1),Vf[n]=c.toDataURL()}var Js=n=>V.nodos.findIndex(e=>e.d===1&&n(e)),hh=n=>V.nodos.findIndex(e=>e.d===n&&e.k==="corazon"),Vb=()=>{let n=-1,e=-1;return V.nodos.forEach((t,i)=>{if(t.d||!yr(V,1,i).length)return;let s=ol(V,1,i,al(V,1,i));s>e&&(e=s,n=i)}),n},io=[{t:f("Claro"),d:f("Cada círculo del planeta es un claro. Los verdes son tuyos, los grises son salvajes y los naranjas son del Óxido."),h:f("Tocá el claro verde vacío que señala la flecha."),donde:()=>Js(n=>!n.k),listo:()=>wt>=0&&V.nodos[wt].d===1&&!V.nodos[wt].k},{t:f("Savia"),d:f("La savia es tu moneda: con ella plantás y mejorás. Está arriba a la izquierda. La Flor solar te da más."),h:f("Plantá una Flor solar en un claro vacío."),da:40,donde:()=>Js(n=>!n.k),listo:()=>Js(n=>n.k==="flor")>=0},{t:f("Bichos"),d:f("Los bichos son tu tropa: defienden y atacan. El número de cada claro es cuántos hay. Nacen en los Nidos."),h:f("Plantá un Nido en el otro claro vacío."),da:60,donde:()=>Js(n=>!n.k),listo:()=>Js(n=>n.k==="nido")>=0},{t:f("Clases"),d:f("Hay seis clases de bichos: el blindado aguanta, el veloz llega antes, el taladro rompe muros. Cada Nido cría una."),h:f('Tocá el Nido, después "Cría bichos", y elegí otra clase.'),da:40,donde:()=>Js(n=>n.k==="nido"),listo:()=>Js(n=>n.cr>0)>=0},{t:f("Atacar"),d:f("Para crecer, tomá claros vecinos. El panel te dice antes si ganás, si está parejo o si perdés."),h:f("Tocá el claro gris que señala la flecha y atacalo."),da:0,donde:Vb,listo:()=>V.nodos.filter(n=>n.d===1).length>3},{t:f("Rasgos"),d:f("Cada planta tiene vida, ataque, defensa y curación. Al mejorarla suben. Si no te sirve más, vendela por la mitad."),h:f("Tocá la Flor solar para ver sus rasgos."),donde:()=>Js(n=>n.k==="flor"),listo:()=>wt>=0&&V.nodos[wt].d===1&&V.nodos[wt].k==="flor"},{t:f("Etapa"),d:f("Evolucionar te pasa de etapa: tus bichos pegan y aguantan más, y se abren mejoras. Además elegís una mutación."),h:f('Tocá el botón amarillo "Evolucionar" de arriba.'),da:130,donde:()=>-1,listo:()=>V.era[1]>1},{t:f("Corazón"),d:f("Es tu planta principal: si cae, perdés. Podés rodearlo con un muro y sumarle torres que disparan."),h:f("Tocá tu Corazón y hacé un muro."),da:90,donde:()=>hh(1),listo:()=>V.nodos[hh(1)]&&V.nodos[hh(1)].mu>0},{t:f("Reunir"),d:f("Reunir junta en un claro los bichos libres de todos los demás. También podés mandar solo la mitad."),h:f('Tocá un claro tuyo de la frontera y usá "Reunir".'),donde:()=>Js(n=>n.k!=="corazon"&&n.k),listo:()=>ap},{t:f("Ganar"),d:f("Ganás cuando tomás el Corazón de Óxido. Avanzá claro por claro y llegá con mucha tropa."),h:f("Tomá el Corazón de Óxido. Ya podés jugar solo."),da:150,donde:()=>hh(2),listo:()=>!1}],Ks=-1,ap=!1;function Rl(){ap=!1,Ks=-1,Qs(Es(Af)),V.savia[1]=40,fg()}function fg(){Ks++;let n=io[Ks];n.da&&(V.savia[1]=Math.max(V.savia[1],n.da)),ht="evo",n.listo()&&(wt=-1),pi="",oi(),ai(f('<p class="nota2">Tutorial, ')+(Ks+1)+f(" de ")+io.length+"</p><h2>"+n.t+"</h2><p>"+n.d+"</p><p><b>"+n.h+"</b></p>",[[f("Entendido"),()=>{$n();let e=n.donde();e>=0&&Ee.mirar(e)},"v"],[f("Salir del tutorial"),Tn,"c"]])}function Hb(){if(!V||!V.pl.tuto||ht!=="jugar")return;let n=io[Ks];if(n.listo()){Ke("toma"),fg();return}n.da&&(V.savia[1]=Math.max(V.savia[1],n.da*.999))}var Wb=[[f("Claro"),f("Cada círculo del planeta. Verde es tuyo, azul de tu aliado, gris salvaje y naranja del Óxido o de tu rival. En cada claro entra una planta.")],[f("Corazón"),f("La planta principal de cada bando. Quien pierde el suyo pierde la batalla. Siempre guarda una parte de su tropa.")],[f("Óxido"),f("Tu enemigo: oxida el planeta y maneja sus claros con la inteligencia del juego.")],[f("Savia"),f("La moneda. Sirve para plantar, mejorar, evolucionar y construir. El número verde es cuánta entra por segundo.")],[f("Bichos"),f("La tropa. El número de cada claro dice cuántos hay ahí. Defienden donde están y atacan los claros vecinos.")],[f("Clase de bicho"),()=>Ti.map(n=>n.nombre+": "+n.corto+".").join(" ")+f(" La elegís en cada Nido, Corazón, Hongo nodriza y Árbol madre.")],[f("Vida"),f("Lo que resiste una planta cuando se quedó sin bichos que la defiendan.")],[f("Ataque"),f("Cuántos bichos por segundo le saca una planta a quien la sitia.")],[f("Defensa"),f("Cuánto menos daño recibe la planta y su tropa.")],[f("Curación"),f("Cuánta vida recupera por segundo. También ayuda a las plantas vecinas.")],[f("Nivel"),f("Lo que mejora una planta: de 1 a 3. Para subirlo hace falta savia y una etapa igual o mayor.")],[f("Etapa"),f("Lo que evoluciona tu bando: de 1 a 4. Mejora a todos tus bichos y abre niveles y clases nuevas.")],[f("Mutación"),f("La ventaja que elegís al evolucionar. Dura toda la batalla.")],[f("Muro"),f("Protege al Corazón: hay que romperlo antes de tocar a la tropa o a la planta. Se repara solo cuando nadie ataca.")],[f("Torres"),f("Le disparan a los enemigos que se acercan al Corazón.")],[f("Reunir"),f("Junta en un claro los bichos libres de los demás: todos o la mitad.")],[f("Vender"),f("Saca una planta y devuelve la mitad de lo que costó, con mejoras incluidas. El claro queda libre.")],[f("Plantas especiales"),f("Ganás una cada 4 mundos y llevás hasta 3 a cada batalla.")],[f("Objetivo"),f("Casi siempre es tomar el Corazón de Óxido. En algunos mundos es otro: tener cierta cantidad de claros, aguantar un tiempo, cuidar el claro dorado o ganar sin Nidos.")],[f("Estrellas"),f("Hay tres por mundo: ganar, hacerlo rápido y perder pocos claros. Podés juntarlas en intentos distintos.")],[f("Mejoras"),f("Lo que comprás con estrellas. Quedan para siempre, menos en las partidas de a dos.")],[f("Jefe"),f("Un gigante cada 10 mundos. Camina hacia tus claros y protege el Corazón de Óxido: se gana derrotándolo a él. La vida que pierde no la recupera.")],[f("Orden automática"),f("Un claro manda solo su tropa a otro, o todos los que crían mandan al que elijas. Los puntos claros muestran el camino.")],[f("Desafío del día"),f("Un mundo nuevo por día con una regla rara y tres plantas prestadas. Si ganás días seguidos, sube tu racha.")],[f("Ambiente"),f("Cambia cada 4 mundos y trae su peligro: rayos, lava, hielo, eclipses. El círculo rojo avisa dónde va a golpear.")]];function pg(){as(f("Cómo se juega"),n=>{n.append(Ge("p","nota",f("Una batalla corta que explica cada concepto a medida que lo usás. Es opcional y no cambia tu avance.")),Ot(f("Empezar el tutorial"),"bot f grande",Rl),Ge("h3","",f("Conceptos")));let e=Ge("dl","conceptos");Wb.forEach(([t,i])=>e.append(Ge("dt","",t),Ge("dd","",typeof i=="function"?i():i))),n.append(e)})}function Tn(){Mn&&eo(),ht="menu",wt=-1,_e("modal").hidden=_e("hoja").hidden=!0,_e("juego").hidden=!0,_e("menu").hidden=!1;let n=_n<tn;V=Es(_n),V.nodos.forEach((e,t)=>{if(!e.d&&t%3===0&&(e.d=n?1:2),n&&e.d===2&&(e.d=1,e.k&&(e.k="flor",e.n=1)),n&&e.d===1&&!e.k&&t%2){let i=[...Jr,...wr()];e.k=i[t%i.length],e.n=1+t%2}}),Ee.distMeta=51,Ee.alza=.6,Ee.cargar(V),Pl(),mg(),op()}var fh=null;window.alVersion=n=>{fh=n,ht==="menu"&&op()};function op(){fh==="nueva"&&_e("hoja").hidden&&(fh=null,_e("carga").textContent=f("Actualizando Zarvia…"),_e("carga").hidden=!1,setTimeout(()=>Kn.aplicar(),500)),_e("bNueva").hidden=fh!=="instalar"}function mg(){let n=Oi[_n],e=dn[n.amb],t=_n<=tn;_e("pNom").textContent=n.num+". "+n.nombre,_e("pEst").innerHTML=t?sp(Vn[_n]):"",_e("pFra").textContent=t?n.meta.t==="corazon"?e.regla:Mh(n)+".":f("Se abre al ganar el mundo ")+(n.num-1)+".",_e("jugar").textContent=t?_n<tn?f("Volver a jugar"):f("A brotar"):f("Cerrado"),_e("jugar").classList.toggle("no",!t),_e("ant").classList.toggle("no",!_n),_e("sig").classList.toggle("no",_n===Fr-1),_e("seguir").hidden=!xg(),_e("bMejoras").innerHTML=f("Mejoras")+(Xb()?'<span class="punto"></span>':""),_e("bDia").innerHTML=f("Desafío del día")+(Ut.ultimo===Tl()?"":'<span class="punto"></span>')}var Xb=()=>{let n=Zf();return bn.some(e=>e<3&&Jo[e]<=n)};function gg(){if(_n>tn)return Ke("no");let n=Oi[_n],e=dn[n.amb];Ke("toque"),ai("<h2>"+n.num+". "+n.nombre+"</h2><p><b>"+Mh(n)+".</b> "+(n.jefe>=0?Bi[n.jefe].corto+" ":"")+e.nombre+": "+e.regla.charAt(0).toLowerCase()+e.regla.slice(1)+"</p>"+rp(n,Vn[_n])+f('<p class="nota2">Podés juntar las estrellas en intentos distintos.</p>'),[[f("Jugar"),()=>Il(null),"v"],[f("Cerrar"),()=>{_e("modal").hidden=!0},"c"]])}function xg(){let n=Gn("partida",null);return n&&n.v===2&&!n.fin&&n.modo==="solo"&&n.pl&&Array.isArray(n.nodos)&&n.nodos.length===n.pl.n&&Array.isArray(n.esc)&&Array.isArray(n.mut)&&n.mut.length===4&&dn[n.pl.amb]?n:null}var bh=()=>Date.now()%1e6+7;function Il(n){Qs(n||Es(_n,{semilla:bh(),mazo:jt,mej:bn}))}function lp(n){let e=qu(n||Tl());Qs(Es(e,{mazo:e.presta,mej:bn}))}function ph(){if(V.pl.tuto)return Rl();if(V.pl.diario)return lp(V.pl.diario);V.pl.num?(_n=V.pl.num-1,Il(null)):Qs(Es(ka(V.pl.amb,Tr),{semilla:bh(),mazo:jt,mej:bn}))}function Qs(n){V=n,na=-1,so=[],V.pl.num&&(_n=V.pl.num-1),wt=-1,Ka=0,Ml=1,to=[],no=0,_e("vel").textContent="x1",_e("vel").hidden=!!Wt,Al=0,_e("aviso").className="",_e("hoja").hidden=!0,Ee.cargar(V),Ee.alza=3.1,Ee.dist=64,Ee.distMeta=39,ht="jugar",_e("menu").hidden=!0,_e("modal").hidden=!0,_e("juego").hidden=!1,_e("panel").hidden=_e("aviso").hidden=!1,pi="",oi(),Pl()}function Pl(){Ee.medir(innerWidth,innerHeight,100,ht==="menu"?_e("abajo").offsetHeight-20:_e("panel").offsetHeight+10);let n=_e("rotulos"),e=Math.min(2,devicePixelRatio||1);n.width=innerWidth*e,n.height=innerHeight*e}function ai(n,e){_e("caja").innerHTML=n;let t=document.createElement("div");t.style.cssText="display:flex;flex-direction:column;gap:8px",e.forEach(([i,s,r])=>{let a=document.createElement("button");a.className="bot "+(r||""),a.textContent=i,a.onclick=s,t.appendChild(a)}),_e("caja").appendChild(t),_e("modal").hidden=!1}function cp(){if(ht!=="jugar")return;ht="pausa";let n=[rs?f("Sonido: sí"):f("Sonido: no"),t=>{Mg(),t.target.textContent=rs?f("Sonido: sí"):f("Sonido: no")},"c"],e=[f("Gráficos ")+vg[Hi],Yb,"c"];if(Wt)return ai(f("<h2>Partida de a dos</h2><p>La batalla sigue mientras mirás esto.</p>"),[[f("Seguir"),$n,"v"],n,e,[f("Abandonar la partida"),Tn,"c"]]);V.pl.tuto||$t("partida",V),ai(f("<h2>Pausa</h2><p>")+(V.pl.num?f("Mundo ")+V.pl.num+", ":"")+dg(V.pl)+". "+fi(V.t)+f(" de batalla.</p>")+(V.pl.par?"<p><b>"+Mh(V.pl)+".</b></p>"+(V.pl.num?rp(V.pl,Vn[V.pl.num-1]):""):""),[[f("Seguir"),$n,"v"],n,e,[f("Empezar de nuevo"),ph,"c"],[f("Salir al menú"),Tn,"c"]])}var $n=()=>{_e("modal").hidden=!0,ht="jugar"},fi=n=>Math.floor(n/60)+":"+String(Math.floor(n%60)).padStart(2,"0"),Qa=["auto",2,1,0],vg={auto:f("automáticos"),2:f("altos"),1:f("medios"),0:f("bajos")},Hi=Gn("graf","auto");Qa.includes(Hi)||(Hi="auto");var _g=()=>{if(Hi!=="auto")return Hi;let n=Gn("grafAuto",null);return[0,1,2].includes(n)?n:/iPhone|iPad|iPod/.test(navigator.userAgent)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1?1:2};function Yb(n){yg(Qa[(Qa.indexOf(Hi)+1)%Qa.length]),Ke("toque"),n.currentTarget.textContent=f("Gráficos ")+vg[Hi]}function yg(n){Hi=n,$t("graf",Hi),Hi==="auto"&&$t("grafAuto",null),Ee.calidad(_g()),gh=mh=0,ht==="menu"&&Ee.cargar(V)}function Mg(){rs=!rs,$t("sonido",rs),!rs&&mi?mi.suspend():Ke("toque")}function bg(n){ht="fin",wt=-1,Ee.temblor=1.4,Ke(n===1?"gana":"pierde"),ws(250);let e=V.pl.num,t=tn,i=V.modo==="solo",s=i?rf(V):0,r=i?Lg():null;i&&$t("partida",null);let a=null,l=0;n===1&&e&&(l=El(s&~Vn[e-1]),Vn[e-1]|=s,$t("estrellas",Vn));let o=!1;if(n===1&&V.pl.diario&&V.pl.diario>Ut.ultimo){let u=new Date(V.pl.diario+"T12:00:00");u.setDate(u.getDate()-1);let h=u.getFullYear()+"-"+String(u.getMonth()+1).padStart(2,"0")+"-"+String(u.getDate()).padStart(2,"0");o=!0,Ut={n:Ut.n+1,racha:Ut.ultimo===h?Ut.racha+1:1,mejor:0,ultimo:V.pl.diario,m0:Ut.mejor},Ut.mejor=Math.max(Ut.m0,Ut.racha),delete Ut.m0,$t("desafio",Ut)}n===1&&(V.nodos.forEach((u,h)=>{u.d!==1&&u.d!==3&&(u.d=V.modo==="coop"&&h%2?3:1,u.k=null,u.n=0),u.fx=u.ax=null}),e&&e>tn&&(tn=e,$t("mundo",tn),a=wr().find(u=>!Qo(t).includes(u)),a&&jt.length<ns&&(jt.push(a),$t("equipo",jt)))),V.esc=[],V.cl.on=null,_e("panel").hidden=_e("aviso").hidden=_e("modal").hidden=!0,_e("panel").hidden=_e("aviso").hidden=!0;let c=V;setTimeout(()=>{if(V!==c||ht!=="fin")return;if(!i)return lS(n);if(V.pl.tuto)return ai(n===1?f('<h2>Ya sabés jugar</h2><p>Terminaste el tutorial. Los conceptos quedan en "Cómo se juega".</p>'):f("<h2>Tu Corazón se oxidó</h2><p>Pasa. Probá de nuevo o andá directo al primer mundo.</p>"),[...n===1?[]:[[f("Repetir el tutorial"),Rl,"v"]],[f("Ir a los mundos"),Tn,n===1?"v":"c"]]);let u=[f("Ver el resumen"),()=>Ng(r),"c"],h=n===1?"":Dg(r);if(V.pl.diario)return ai(n===1?f("<h2>Desafío ganado</h2><p>")+fi(V.t)+f(" de batalla.")+(o?f(" Sumaste una estrella. Racha: ")+(Ut.racha===1?f("1 día"):Ut.racha+f(" días"))+".":"")+f(" Mañana hay otro.</p>"):f("<h2>Tu Corazón se oxidó</h2><p>Aguantaste ")+fi(V.t)+". "+h+f(" Podés probar de nuevo las veces que quieras.</p>"),[...n===1?[[f("Salir al menú"),Tn,"v"],u]:[[f("Otra vez"),ph,"v"],u,[f("Salir al menú"),Tn,"c"]]]);if(!e)return ai(n===1?f("<h2>Ganaste</h2><p>")+fi(V.t)+f(" de batalla.</p>"):f("<h2>Tu Corazón se oxidó</h2><p>Aguantaste ")+fi(V.t)+". "+h+"</p>",[[f("Otra vez"),ph,"v"],u,[f("Salir al menú"),Tn,"c"]]);if(n!==1)return ai(f("<h2>Tu Corazón se oxidó</h2><p>Aguantaste ")+fi(V.t)+". "+h+"</p>",[[f("Otra vez"),ph,"v"],u,...wr().length?[[f("Cambiar mis plantas"),()=>{Tn(),yh()},"c"]]:[],[f("Salir al menú"),Tn,"c"]]);let d=e===Fr,g=!d&&Oi[e].amb!==V.pl.amb?dn[Oi[e].amb]:null,p=[d?f("Volver al menú"):f("Mundo ")+(e+1),()=>{d?Tn():(_n=e,Il(null))},"v"];ai("<h2>"+(d?f("El Óxido se terminó"):dg(V.pl)+f(" volvió a brotar"))+'</h2><div class="grandes">'+sp(s)+f("</div><p>Ganaste en ")+fi(V.t)+"."+(l?l===1?f(" Una estrella nueva."):" "+l+f(" estrellas nuevas."):"")+(d?f(" Completaste los 50 mundos."):"")+(g?f(" Ahora viene ")+g.nombre+": "+g.regla.charAt(0).toLowerCase()+g.regla.slice(1):"")+"</p>"+(s<7?rp(V.pl,Vn[e-1]):"")+(a?'<div class="premio"><img alt="" src="'+ro(a,2)+f('"><div><b>Planta nueva: ')+Vi(a)+"</b><span>"+_h(Qt[a].dato(1))+f(".</span><span>Plantarla cuesta ")+$s(Qt[a].costo)+"</span></div></div>":""),[p,u,...a&&!jt.includes(a)?[[f("Elegir qué plantas llevo"),()=>{Tn(),yh()},"c"]]:[],...d?[]:[[f("Salir al menú"),Tn,"c"]]])},3400)}var _h=n=>n.charAt(0).toUpperCase()+n.slice(1),jb=()=>({fuego:f("Cuando un claro titila en rojo, sacá la tropa: se está por prender."),hielo:f("No dejes toda la tropa en un solo claro: si se congela, no sale."),rayo:f("Repartí la tropa: un rayo mata la mitad de la que encuentre."),arena:f("Atacá entre una tormenta de arena y la siguiente."),lava:f("Corré la tropa apenas veas el aviso de lava."),esporas:f("Repartí los nidos: la nube tóxica frena las crías."),meteoritos:f("Tenés 5 segundos para vaciar el claro donde va a caer."),viento:f("Aprovechá la ráfaga para atacar lejos y volver."),cristal:f("Los espinos llegan más lejos: poné uno cerca de cada frontera."),eclipse:f("Juntá savia antes del eclipse y criá tropa mientras dura."),origen:f("Repartí la tropa y guardá savia para el eclipse.")})[dn[V.pl.amb].id]||f("Plantá espinos en la frontera y no dejes claros sin tropa.");function Sg(){let n=V.era[1];if(ht!=="jugar")return;if(n>=4)return wn(f("Ya estás en la última etapa."));if(V.savia[1]<As[n])return wn(f("Te faltan ")+Math.ceil(As[n]-V.savia[1])+f(" de savia para evolucionar."));ht="evo";let e=Ga[n+1];_e("caja").innerHTML=f("<h2>Etapa ")+(n+1)+f("</h2><p>Todos tus bichos pegan y aguantan más")+(n<3?f(", y tus plantas pueden subir a nivel ")+(n+1):"")+f(". Cuesta ")+$s(As[n])+f('. Elegí una mutación:</p><div class="fila"></div><button class="bot c">Ahora no</button>');let t=_e("caja").querySelector(".fila");e.forEach(([i,s,r])=>{let a=document.createElement("button"),l=[...V.mut[1],i],o=i==="espinas"?wl("espino3",is[1].espino(3),7.4,1.4):wl("b"+(n+1)+l.join(),hl(n+1,l),i==="titanes"?2.5:3,.42);a.className="carta",a.innerHTML='<img alt="" src="'+o+'">'+s+"<small>"+r+"</small>",a.onclick=()=>{Fi("evolucionar",i)&&(Wt==="anfitrion"&&to.push({e:"evoluciona",d:1}),$n(),up(1),pi="",oi())},t.appendChild(a)}),_e("caja").querySelector(".bot").onclick=$n,_e("modal").hidden=!1,Ke("toque")}function up(n){V.nodos.forEach((e,t)=>{e.d===n&&e.k&&(Ee.rebote(t),Ee.chispas(e.p,n===1?["#FFF2A8","#B9F27C","#FF9BD2"]:br[n],e.k==="corazon"?50:9,1.3,2),e.k==="corazon"&&(Ee.onda(e.p,n===1?"#FFF2A8":br[n][0],6),n===1&&Ee.mirar(t)))}),n===1?(Ee.temblor=.7,Ke("evo"),ws(80)):(wn(qb(n)+f(" evolucionó a la etapa ")+V.era[n]+".",n===2),Ke(n===2?"mal":"toma"))}var qb=n=>n===3?f("Tu aliado"):V.modo==="duelo"?f("Tu rival"):f("El Óxido");function Fi(n,e,t){let i=Ku(V,1,[n,e,t]);return i&&n==="reunir"&&(ap=!0),i&&Wt==="invitado"&&(hg=performance.now(),Mn.seguro({k:"o",n:++ip,o:[n,e,t??null]})),i}function wn(n,e,t=-1){_e("aviso").textContent=n,_e("aviso").className=e?"mal":"",Al=3.6,bl=t}function Zb(){if(V.pl.tuto)return Ks>=0?io[Ks].h:"";let n=e=>V.nodos.some(t=>t.d===1&&t.k===e);return V.cl.on&&og[V.cl.on]?og[V.cl.on]:V.modo==="coop"&&V.t<12?f("Los azules son de tu aliado. Si cae cualquiera de los dos Corazones, pierden."):V.modo==="duelo"&&V.t<12?f("Tomá el Corazón de tu rival antes de que tome el tuyo."):V.t<10&&V.pl.meta&&V.pl.meta.t!=="corazon"?Mh(V.pl)+".":V.pl.diario&&V.t<18?el[V.pl.regla].dato:V.pl.num!==1?V.t<(V.pl.meta&&V.pl.meta.t!=="corazon"?18:9)?dn[V.pl.amb].regla:"":n("flor")?n("nido")?V.nodos.filter(e=>e.d===1).length<4?f("Tocá un claro vecino y atacalo cuando diga que ganás."):V.era[1]<2?f("Juntá ")+As[1]+f(" de savia y tocá Evolucionar."):V.t<200?f("Buscá el Corazón de Óxido y tomalo."):"":f("Bien. Ahora un Nido, que cría bichos."):f("Tocá un claro verde vacío y plantá una Flor solar.")}var lg=0;function oi(){if(!V||ht==="fin"||_e("juego").hidden)return;let n=V.era[1],e=As[n];_e("sav").textContent=Math.floor(V.savia[1]),_e("ren").textContent="+"+rl(V,1).toFixed(1).replace(".",Rr),_e("evo").style.setProperty("--p",n<4?Math.min(1,V.savia[1]/e):1),_e("evo").classList.toggle("lista",n<4&&V.savia[1]>=e),_e("evoT").textContent=n<4?V.savia[1]>=e?f("Evolucionar"):f("Etapa ")+n+": "+Math.floor(V.savia[1])+"/"+e:f("Etapa 4");let t=_e("estadoRed");if(Wt){let i=Mn.silencio>4?"corte":Mn.directo?"directo":"servidor";t.hidden=i!=="corte",i==="corte"&&(t.textContent=f("Se cortó con ")+(V.modo==="coop"?f("tu aliado"):f("tu rival"))+f(". Esperando ")+Math.max(0,Math.ceil(25-Mn.silencio))+" s…")}else t.hidden=!0;{let i=V.nodos.find(s=>s.d===1&&s.k==="corazon");if(i){let s=i.vida/ii(V,i);s<.5&&lg>=.5&&(wn(f("¡Tu Corazón va por la mitad de vida!"),!0,V.nodos.indexOf(i)),Ke("alerta")),lg=s}}if(Jb(),Al<=0){let i=Zb();_e("aviso").textContent=i,_e("aviso").className="",_e("aviso").hidden=!i,bl=-1}else _e("aviso").hidden=!1;Kb()}function Jb(){let n=_e("metaHud"),e=V.pl.meta,t=V.jefe,i=e&&e.t;if(n.hidden=!i||i==="corazon"||i==="sinnido",n.hidden)return;let s="",r=0,a=V.nodos.filter(l=>l.d===1).length;n.className=i==="rescate"?"oro":"",i==="jefe"?(s=Bi[t.c].nombre+" "+Math.ceil(t.n)+"/"+t.max,r=t.n/t.max):i==="conquista"?(s=f("Tus claros: ")+a+f(" de ")+e.v,r=a/e.v):i==="aguante"?(s=f("Aguantá ")+fi(Math.max(0,e.v-V.t)),r=V.t/e.v):(s=V.mt?f("Aguantá el claro dorado: ")+Math.floor(V.mt)+f(" de ")+e.v+" s":f("Tomá el claro dorado"),r=V.mt/e.v),(i==="conquista"||i==="aguante")&&(n.className="oro"),n.lastChild.textContent=s,n.firstChild.style.setProperty("--p",Math.max(0,Math.min(1,r)))}var na=-1,so=[],$b=n=>n.auto>=0?f("manda a otro claro"):f("ninguna");function Jf(){if(ht!=="jugar"||wt<0)return;let n=wt,e=V.nodos[n],t=vr(e.k)||sl(V,e)>0,i=V.nodos.filter(s=>s.d===1&&s.auto===n).length;ht="evo",Ke("toque"),ai(f("<h2>Orden automática</h2><p>La tropa que se junta en un claro sale sola hacia otro, sin que la toques. Dura hasta que la quites o pierdas el destino.")+(i?f(" Ahora ")+(i===1?f("1 claro manda"):i+f(" claros mandan"))+f(" acá."):"")+"</p>",[...t?[[e.auto>=0?f("Cambiar adónde manda este claro"):f("Que este claro mande a otro"),()=>{$n(),na=n,oi()},"v"]]:[],[f("Que todos los que crían manden acá"),()=>{$n();let s=Fi("todos",n);wn(s?(s===1?f("1 claro va a mandar"):s+f(" claros van a mandar"))+f(" su tropa acá."):f("Todavía no tenés otros claros que críen.")),Ke(s?"marcha":"no"),ia(),pi="",oi()},t?"c":"v"],...e.auto>=0?[[f("Quitar la orden de este claro"),()=>{$n(),Fi("auto",n,-1),ia(),pi="",oi()},"c"]]:[],...V.nodos.some(s=>s.d===1&&s.auto>=0)?[[f("Quitar todas las órdenes"),()=>{$n(),V.nodos.forEach((s,r)=>{s.d===1&&s.auto>=0&&Fi("auto",r,-1)}),ia(),pi="",oi()},"c"]]:[],[f("Cerrar"),$n,"c"]])}function ia(){so=[],!(!V||ht==="menu")&&V.nodos.forEach((n,e)=>{if(n.d!==1||!(n.auto>=0))return;let t=Ha(V,1,e,n.auto);t&&so.push(t)})}function Ot(n,e,t,i){let s=document.createElement("button");return s.className=e+(i?" no":""),s.innerHTML=n,s.onclick=t,s}var $f=n=>er?{comun:"basic",blindado:"armored",veloz:"fast",escupidor:"spitters",taladro:"drillers",sanador:"healers"}[n.id]:{comun:"comunes",veloz:"veloces"}[n.id]||n.nombre.toLowerCase()+(/[rn]$/.test(n.nombre)?"es":"s"),$a=n=>{let e=n.map((t,i)=>[t,i]).filter(t=>t[0]>.05).sort((t,i)=>i[0]-t[0]);return e.length===1?e[0][1]?$f(Ti[e[0][1]]):"":e.slice(0,3).map(([t,i])=>Math.round(t*100)+"% "+$f(Ti[i])).join(", ")},Qr=-1;function Kb(){let n=_e("panel"),e=wt>=0?V.nodos[wt]:null,t=V.savia[1],i,s,r=e?V.nodos.reduce((p,M,x)=>p+(M.d===1&&x!==wt?$r(V,M):0),0):0,a=e&&(e.ax?f("Aviso: ")+{fuego:f("Fuego"),hielo:f("Hielo"),rayo:f("Rayo"),lava:f("Lava"),veneno:f("Nube tóxica"),meteorito:f("Meteorito")}[e.ax]:kb[e.fx]),l=p=>p+(p===1?f(" bicho"):f(" bichos")),o=()=>Ot(Qr===wt?f("¿Seguro? <b>+")+Ko(e)+"</b>":f("Vender ")+$s("+"+Ko(e)),"bot "+(Qr===wt?"f":"c"),()=>{if(Qr!==wt){Qr=wt,pi="",oi();return}Qr=-1;let p=Fi("vender",wt);p&&(wn(f("Vendida por ")+p+f(" de savia. El claro quedó libre.")),Ee.chispas(e.p,["#FFC83D","#FFF2A8"],20,1),Ke("planta"),pi="",oi())}),c=()=>{let p=Ti[e.cr];return Ot(f("Cría bichos<b>")+$f(p)+"</b>","",Ag)},u=(p,M)=>Ot(p,"bot c",()=>{let x=Fi("reunir",wt,M);wn(x?f("Marchan ")+x+f(" bichos."):f("No hay bichos libres para mover.")),Ke(x?"marcha":"no")},!r),h=()=>[u(e.d===3?f("Mandar todos"):f("Reunir todos"),1),u(e.d===3?f("Mandar la mitad"):f("Reunir mitad"),.5)],d=()=>Ot(f("Orden automática<b>")+$b(e)+"</b>","",Jf),g=(...p)=>{let M=document.createElement("div");return M.className="duo",M.append(...p),M};if(na>=0)i="eligiendo",s=()=>n.append(Sr(f("¿Adónde manda?"),""),vl(f("Tocá en el planeta uno de tus claros.")),Kr(Ot(f("Cancelar"),"bot c",()=>{na=-1,pi="",oi()})));else if(!e)i="nada"+V.modo+(V.jefe?"j":""),s=()=>{n.append(Sr(f("Tocá un claro del planeta"),""),Kr(Ot(f("Mi Corazón"),"bot c",()=>Hf(1)),...V.modo==="coop"?[Ot(f("Aliado"),"bot c",()=>Hf(3))]:[],V.jefe?Ot(f("Ver al jefe"),"bot c",()=>{let p=V.jefe.i;Ll(p),Ee.mirar(p)}):Ot(V.modo==="coop"?f("Enemigo"):f("Corazón enemigo"),"bot c",()=>Hf(2))))};else if(e.d===1){let p=e.k==="corazon"?V.era[1]:e.n,M=il(V,1),x=e.k&&e.k!=="corazon"&&e.n<3?nl(e):0,_=[...Jr,...V.mazo[1]].filter(I=>gr(V,1,I)),b=_r(V,wt);i=["mio",wt,e.auto,b,Qr,e.cr,e.mu,e.to,Math.ceil(e.mv),V.era[1],t>=Ba,t>=(qr.costo[e.mu]||0),t>=(Ys.costo[e.to]||0),$a(e.mx),e.k,p,M,Math.floor(e.tr),Math.ceil(e.vida),r>0,t>=x,a,_.map(I=>t>=Qt[I].costo).join()].join(),s=()=>{let I=(b?f("¡Está el jefe! "):"")+(a?a+" · ":"")+l(Math.floor(e.tr))+(e.tr>=1&&$a(e.mx)?": "+$a(e.mx):"");if(e.k)if(e.k==="corazon")n.append(Sr(f("Corazón, etapa ")+p,I),yl(_l("corazon",p,e)),g(c(),d()),Qb(e),Kr(...h()));else{let F=Qt[e.k].dato;if(n.append(Sr(Vi(e.k)+f(", nivel ")+e.n,I),yl(_l(e.k,e.n,e)),vr(e.k)?g(c(),d()):vl(_h(F(e.n))+"."),...vr(e.k)?[]:[g(d())]),e.n<3){let E=document.createElement("p"),S=hi(e.k,e.n+1);E.className="prox",E.innerHTML=f("<b>Nivel ")+(e.n+1)+"</b> "+$s(x)+" "+F(e.n+1)+f(". Vida ")+S.vida+".",n.append(E)}n.append(Kr(...e.n>=3?[]:[e.n>=M?Ot(f("Falta evolucionar"),"bot c",Sg):Ot(f("Subir ")+$s(x),"bot v",()=>{Fi("subir",wt)?(Ee.rebote(wt),Ee.chispas(e.p,["#FFF2A8","#B9F27C"],24,1.1,1.5),Ke("planta")):(wn(f("Te falta savia.")),Ke("no"))},t<x)],...h(),o()))}else{let F=document.createElement("div");F.className="plantar"+(_.length>3?" seis":""),F.append(..._.map(E=>Ot('<img alt="" src="'+ro(E)+'"><span>'+Vi(E)+"<small>"+Qt[E].corto+"</small>"+$s(Qt[E].costo)+"</span>","carta",()=>{Fi("construir",wt,E)?(Ee.chispas(e.p,["#B9F27C","#FFF2A8"],18,1),Ke("planta"),ws(15)):(wn(f("Te falta savia: ")+Vi(E)+f(" cuesta ")+Qt[E].costo+"."),Ke("no"))},t<Qt[E].costo))),n.append(Sr(f("Claro libre"),I),F,Kr(...h(),Ot(f("Que vengan solos"),"bot c",Jf)))}}}else if(e.d===3)i=["ali",wt,e.k,e.n,Math.floor(e.tr),Math.ceil(e.vida),r>0,a].join(),s=()=>n.append(Sr(e.k?Vi(e.k)+f(" de tu aliado"):f("Claro de tu aliado"),(a?a+" · ":"")+l(Math.floor(e.tr))),...e.k?[yl(_l(e.k,Ss(V,e),e))]:[],vl(f("Podés cruzar por acá y mandarle bichos para defender.")),Kr(...h()));else{let p=al(V,1,wt,Ja?.5:1),M=yr(V,1,wt).length,x=M?ol(V,1,wt,p):0,_=M?p<1?1:x>1.35?4:x>.8?3:2:0,b=V.modo==="duelo"||!ag[e.k];jf=_r(V,wt),pro=Wa(V,1,wt),i=["otro",wt,jf?Math.ceil(V.jefe.n):0,pro,e.d,e.k,e.n,Math.ceil(e.tr),p,_,Ja,a,Math.ceil(e.vida),Math.ceil(e.mv),e.to,$a(e.mx)].join(),s=()=>{var I;if(jf){let F=V.jefe,E=Bi[F.c];n.append(Sr(E.nombre,Math.ceil(F.n)+f(" de vida")),vl(E.corto+" "+[f("Está lejos: acercate tomando claros."),f("No tenés bichos libres al lado."),f("Con ")+p+f(" bichos no alcanza, pero la vida que le saques no la recupera."),f("Con ")+p+f(" bichos está parejo."),f("Con ")+p+f(" bichos lo derrotás.")][_]))}else n.append(Sr(e.d===2?e.k?b?Vi(e.k)+(V.modo==="duelo"?f(" rival"):f(" de Óxido")):ag[e.k]:V.modo==="duelo"?f("Claro rival"):f("Claro oxidado"):f("Claro salvaje"),(a?a+" · ":"")+Math.ceil(e.tr)+f(" defienden")+($a(e.mx)?": "+$a(e.mx):"")),...e.d===2&&e.k?[yl(_l(e.k,Ss(V,e),e))]:[],vl(pro?f("El jefe protege este Corazón. Derrotalo a él para ganar."):[f("Está lejos: primero tomá un claro vecino."),f("No tenés bichos libres al lado."),f("Con ")+p+f(" bichos perdés."),f("Con ")+p+f(" bichos está parejo."),f("Con ")+p+f(" bichos ganás.")][_]+(e.mu?f(" Tiene un muro de ")+Math.ceil(e.mv)+f(": los taladros lo rompen el triple de rápido."):"")+(e.d===2&&e.k&&b?" "+_h(((I=Qt[e.k])==null?void 0:I.dato(e.n))||"")+".":"")));M&&!pro&&n.append(Kr(Ot(f("Atacar con ")+p,"bot f",()=>{Fi("atacar",wt,Ja?.5:1)?(wn(f("¡Al ataque!")),Ke("marcha"),ws(20)):Ke("no")},p<1),Ot(Ja?f("Va la mitad"):f("Van todos"),"bot c",()=>{Ja=!Ja,Ke("toque")})))}}if(i!==pi){let p=n.offsetHeight;pi=i,n.textContent="",s(),Math.abs(n.offsetHeight-p)>4&&Pl()}}function Qb(n){let e=V.savia[1],t=document.createElement("div");t.className="obras";let i=(s,r,a,l,o,c)=>{let u=a.costo[r],h=Ot("<b>"+s+(r?" "+r:"")+"</b><small>"+(r?c:l)+"</small>"+(r<3?"<span>"+(r?f("Mejorar "):f("Hacer "))+$s(u)+"</span>":f("<span>Al máximo</span>")),"obra",()=>{r>=3||(Fi(o,wt)?(Ee.rebote(wt),Ee.onda(n.p,"#FFF2A8",3),Ke("planta"),ws(30),pi="",oi()):(wn(f("Te falta savia: cuesta ")+u+"."),Ke("no")))},r<3&&e<u);t.append(h)};return i(f("Muro"),n.mu,qr,f("Protege al Corazón y su tropa"),"muro",f("Resiste ")+Math.ceil(n.mv)+"/"+Zr(n)),i(f("Torres"),n.to,Ys,f("Disparan al que se acerca"),"torre",f("Sacan ")+String(Ys.pega[n.to-1]).replace(".",Rr)+f(" por segundo")),t}var eS=n=>wl("cl"+n+V.era[1]+V.mut[1].join(),()=>Xa(V.era[1],V.mut[1],n),2.5,.5);function Ag(){if(ht!=="jugar")return;ht="evo";let n=wt,e=V.nodos[n];_e("caja").innerHTML=f("<h2>¿Qué bichos cría?</h2><p>Cambiar cuesta ")+$s(Ba)+f('. Los que ya nacieron no cambian.</p><div class="clases"></div><button class="bot c">Cerrar</button>');let t=_e("caja").querySelector(".clases");Ti.forEach((i,s)=>{let r=i.era>V.era[1],a=Ot('<img alt="" src="'+eS(s)+'"><b>'+i.nombre+"</b><small>"+(r?f("Se abre en la etapa ")+i.era:i.corto)+"</small>","carta"+(e.cr===s?" puesta":""),()=>{if(r){Ke("no");return}if(e.cr===s)return $n();Fi("clase",n,s)?(Ke("planta"),$n(),pi="",oi()):(Ke("no"),a.querySelector("small").textContent=f("Te falta savia"))},r);t.append(a)}),_e("caja").querySelector(".bot").onclick=$n,_e("modal").hidden=!1,Ke("toque")}var Sr=(n,e)=>{let t=document.createElement("div");t.className="cab";let i=document.createElement("h2"),s=document.createElement("p");return i.textContent=n,s.textContent=e,t.append(i,s),t},vl=n=>{let e=document.createElement("p");return e.textContent=n,e},yl=n=>{let e=document.createElement("div");return e.innerHTML=n,e.firstChild},Kr=(...n)=>{let e=document.createElement("div");return e.className="fila",e.append(...n),e},Hf=n=>{let e=V.nodos.findIndex(t=>t.d===n&&t.k==="corazon");Ll(e),Ee.mirar(e)};function Ll(n){if(na>=0){let e=na;if(n===e||n>=0&&V.nodos[n].d!==1&&V.nodos[n].d!==3){wn(f("Elegí otro de tus claros.")),Ke("no");return}na=-1,pi="",n>=0&&Fi("auto",e,n)&&(wn(f("Listo: ese claro manda solo su tropa.")),Ke("marcha"),ia(),n=e)}if(wt=n,Qr=-1,n>=0&&Ke("toque"),oi(),n>=0){let e=Ee.proyectar(V.nodos[n].p,.5);(!e||e.x<innerWidth*.14||e.x>innerWidth*.86||e.y>_e("panel").getBoundingClientRect().top-40||e.y<130)&&Ee.mirar(n)}}function Sl(n){for(let e of n){if(e.e==="captura"){let t=V.nodos[e.i].p,i=e.d===1;Ee.onda(t,br[e.d][0],3.4),Ee.chispas(t,i?["#B9F27C","#FF9BD2","#FFF2A8"]:br[e.d],34,1.3),i?(Ke("toma",e.i),ws(35),Ee.temblor=Math.max(Ee.temblor,.3)):e.antes===1&&(wn(f("Perdiste un claro. Tocá para verlo."),!0,e.i),Ke("mal",e.i),ws(90))}if(e.e==="sitio"&&e.d===2&&e.contra===1&&(wn(V.nodos[e.i].k?f("¡Atacan tu ")+Vi(V.nodos[e.i].k)+f("! Tocá para verlo."):f("¡Te atacan! Tocá para verlo."),!0,e.i),Ke("alerta")),e.e==="sitio"&&e.d===2&&e.contra===3&&V.nodos[e.i].k==="corazon"&&(wn(f("¡Atacan el Corazón de tu aliado!"),!0,e.i),Ke("alerta")),(e.e==="tiro"||e.e==="mordida"||e.e==="lanza")&&(Ee.tiro(V.nodos[e.i].p,e.a,e.e==="mordida"?"#FF5E8E":e.d===1?e.e==="lanza"?"#FFF2A8":"#E9A6FF":br[e.d][0]),Ke(e.e,e.i),e.e==="mordida"&&Ee.rebote(e.i)),e.e==="bum"&&(Ee.chispas(V.nodos[e.i].p,["#FFE45C","#FF7A33","#FFFFFF"],50,1.7),Ee.onda(V.nodos[e.i].p,"#FFC83D",5),Ee.temblor=Math.max(Ee.temblor,.7),Ke("bum",e.i)),e.e==="aviso"&&e.d===1&&(wn(zb[Si[e.x]]+f(". Tocá para verlo."),!0,e.i),Ke("alerta")),e.e==="golpe"){let t=Si[e.x];Ee.golpe(t,V.nodos[e.i].p),Ke(t,e.i),e.d===1&&ws(60)}if(e.e==="muro"){let t=V.nodos[e.i].p;Ee.chispas(t,["#C9D4E8","#8A93A8","#FFE0A0"],40,1.4),Ee.temblor=Math.max(Ee.temblor,.6),Ke("muro",e.i),e.d===1&&wn(f("¡Rompieron tu muro!"),!0,e.i)}if(e.e==="sinauto"&&e.d===1&&(wn(f("Se cortó una orden automática: perdiste el destino."),!0,e.i),ia()),e.e==="jefe"){Ee.saltaJefe();let t=V.nodos[e.i].p;Ee.onda(t,["#FF8A2B","#FFD45E","#C98A5E","#9AE4FF"][e.x],6),Ee.chispas(t,["#FF8A2B","#FFD45E","#FFFFFF"],40,1.5),Ee.temblor=Math.max(Ee.temblor,.6),Ke("pisa",e.i),wn([f("¡El jefe pisó fuerte!"),f("¡El jefe mandó bichos nuevos!"),f("¡El jefe salió de abajo de la tierra! Tocá para verlo."),f("¡El jefe congeló claros tuyos! Tocá para verlos.")][e.x],!0,e.i)}e.e==="pisa"&&(Ee.temblor=Math.max(Ee.temblor,.35),Ee.chispas(V.nodos[e.i].p,["#C2480F","#6B4A3A"],18,1),Ke("pisa",e.i),e.d===1&&(wn(f("¡El jefe llegó a un claro tuyo! Tocá para verlo."),!0,e.i),Ke("alerta"),ws(80))),e.e==="cae"&&(Ee.chispas(e.p,["#FFE45C","#FF7A33","#FFFFFF","#B9F27C"],120,2.4),Ee.onda(e.p,"#FFF2A8",8),Ee.temblor=1.4,Ke("bum")),e.e==="clima"&&Ke("clima"),e.e==="baja"&&e.p&&Ee.chispas(e.p,br[e.d],8,.9),e.e==="evoluciona"&&up(e.d),e.e==="fin"&&bg(e.d)}}function tS(){let n=_e("rotulos"),e=Math.min(2,devicePixelRatio||1),t=n.getContext("2d");if(t.setTransform(e,0,0,e,0,0),t.clearRect(0,0,innerWidth,innerHeight),ht==="menu"||ht==="fin")return;let i=["#FFFFFF","#C9F77F","#FF8A4A","#9ADBFF"],s=(r,a,l,o,c)=>{t.font="800 "+c+"px Baloo,sans-serif";let u=Math.max(c*1.55,t.measureText(l).width+c*.9),h=c*1.4;t.fillStyle="rgba(18,59,58,.9)",t.beginPath(),t.arc(r-u/2+h/2,a,h/2,Math.PI/2,Math.PI*1.5),t.arc(r+u/2-h/2,a,h/2,-Math.PI/2,Math.PI/2),t.fill(),t.fillStyle=o,t.textAlign="center",t.textBaseline="middle",t.fillText(l,r,a+c*.08)};V.nodos.forEach((r,a)=>{let l=Ee.proyectar(r.p,.3);if(!l)return;let o=r.d?Math.floor(r.tr):Math.ceil(r.tr);if(V.cl.on==="arena"&&r.d!==1&&r.d!==3)return t.globalAlpha=Math.min(1,(l.v-.12)*5),s(l.x,l.y+1230/Ee.dist*innerWidth/412,"?",i[r.d],16);let c=r.d===1&&!r.k;o<1&&r.d&&!c||(t.globalAlpha=Math.min(1,(l.v-.12)*5),s(l.x,l.y+1230/Ee.dist*innerWidth/412,o<1?"+":String(o),o<1?"#FFC83D":i[r.d],wt===a||o<1?20:16))}),V.nodos.forEach((r,a)=>{if(!r.k||!r.d)return;let l=ii(V,r),o=r.k==="corazon";if(!o&&r.vida>l-.6)return;let c=Ee.proyectar(r.p,.3);if(!c)return;let u=41/Ee.dist*innerWidth/412,h=(o?62:40)*u,d=c.y+(o?48:46)*u,g=Math.max(0,Math.min(1,r.vida/l));t.globalAlpha=Math.min(1,(c.v-.12)*5);let p=(M,x,_)=>{t.fillStyle=_,t.beginPath(),t.arc(c.x-h/2,d,x,Math.PI/2,Math.PI*1.5),t.arc(c.x-h/2+M,d,x,-Math.PI/2,Math.PI/2),t.fill()};p(h,5,"rgba(18,59,58,.92)"),r.mu&&r.mv>0&&(t.fillStyle="#E4EAF5",t.fillRect(c.x-h/2,d+7,h*r.mv/Zr(r),3.5)),g>0&&p(h*g,3,g<.35?"#FF4D5E":["","#8BF07A","#FFA04A","#7CC8FF"][r.d])});for(let r of so){let a=r.length-1;for(let l=0;l<a;l++){let o=V.nodos[r[l]].p,c=V.nodos[r[l+1]].p;for(let u=0;u<6;u++){let h=(u+Ee.t*1.2%1)/6,d=[0,1,2].map(M=>o[M]*(1-h)+c[M]*h),g=Math.hypot(...d),p=Ee.proyectar(d.map(M=>M/g),.5);p&&(t.globalAlpha=Math.min(.95,(p.v-.12)*5),t.fillStyle="#FFF2A8",t.strokeStyle="rgba(18,59,58,.8)",t.lineWidth=1.5,t.beginPath(),t.arc(p.x,p.y,3.4*41/Ee.dist*innerWidth/412,0,7),t.fill(),t.stroke())}}}if(V.oro>=0){let r=Ee.proyectar(V.nodos[V.oro].p,1.7);r&&(t.globalAlpha=Math.min(1,(r.v-.12)*5),s(r.x,r.y,"★","#FFC83D",22))}if(V.jefe&&V.jefe.n>0){let r=Ee.proyectar(V.jefe.pos,4.6);if(r){let a=V.jefe.n/V.jefe.max,l=84;t.globalAlpha=Math.min(1,(r.v-.12)*5);let o=(c,u,h)=>{t.lineCap="round",t.lineWidth=u,t.strokeStyle=h,t.beginPath(),t.moveTo(r.x-l/2,r.y),t.lineTo(r.x-l/2+c,r.y),t.stroke()};o(l,16,"rgba(18,59,58,.92)"),o(Math.max(.1,l*a),9,a<.35?"#FFC83D":"#FF5A2B")}}for(let r of V.esc){if(!r.pos)continue;let a=Ee.proyectar(r.pos,1.5);a&&(t.globalAlpha=Math.min(1,(a.v-.12)*5),s(a.x,a.y-(r.sitio?34:6),String(Math.ceil(r.n)),i[r.d],15))}t.globalAlpha=1}var Ts=new Map,Cl=0,Kf=0,Cr=_e("lienzo");Cr.addEventListener("pointerdown",n=>{Ts.set(n.pointerId,[n.clientX,n.clientY]);try{Cr.setPointerCapture(n.pointerId)}catch{}if(Ts.size===1)Cl=0,Ee.dedo=!0,Ee.vel=[0,0];else{Cl=99;let[e,t]=[...Ts.values()];Kf=Math.hypot(e[0]-t[0],e[1]-t[1])}});Cr.addEventListener("pointermove",n=>{let e=Ts.get(n.pointerId);if(!e)return;let t=n.clientX-e[0],i=n.clientY-e[1];if(Ts.set(n.pointerId,[n.clientX,n.clientY]),Ts.size===1)Cl+=Math.hypot(t,i),Cl>8&&Ee.arrastrar(t,i);else if(Ts.size===2){let[s,r]=[...Ts.values()],a=Math.hypot(s[0]-r[0],s[1]-r[1]);a>10&&(Ee.distMeta=Math.max(28,Math.min(64,Ee.distMeta*Kf/a))),Kf=a}});var Eg=n=>{if(Ts.delete(n.pointerId)&&(Ts.size||(Ee.dedo=!1),n.type==="pointerup"&&Cl<=8&&ht==="jugar")){let e=-1,t=52;V.nodos.forEach((i,s)=>{let r=Ee.proyectar(i.p,.8);if(r){let a=Math.hypot(r.x-n.clientX,r.y-n.clientY);a<t&&(t=a,e=s)}}),Ll(e)}};Cr.addEventListener("pointerup",Eg);Cr.addEventListener("pointercancel",Eg);var mi=null,Er=null,cg=0,nS=[0,.4,.7,1],Tg=()=>[Yf,qf].map(n=>nS[n]);function wg(){mi||(mi=new(window.AudioContext||window.webkitAudioContext),Er=new ch(mi),Er.volumen(...Tg()),clearTimeout(cg),(function n(){if(!(!Cs||!Er))try{Er.armar()&&(cg=setTimeout(n,40))}catch{}})()),mi.state!=="running"&&mi.resume()}function Ke(n,e=-1){if(!(!rs||!Cs))try{wg();let t=0;if(e>=0&&V&&V.nodos[e]&&Ee){let i=Ee.proyectar(V.nodos[e].p,.5);t=i?(i.x/innerWidth-.5)*1.3:0}Er.son(n,t)}catch{}}(function n(){if(Cs){try{if(rs&&mi&&mi.state==="running"&&!document.hidden&&ht!=="fin"){let e=V&&ht!=="menu",t=e&&V.esc.some(s=>s.pelea),i=e&&V.esc.some(s=>{let r=s.pelea&&s.d===2&&V.nodos[s.ruta[s.i]];return r&&r.d===1&&r.k==="corazon"});Er.musica(e?dn[V.pl.amb].id:"menu",e?V.jefe&&t||i?2:t||V.jefe?1:0:0)}}catch{}setTimeout(n,120)}})();var ws=n=>{if(navigator.vibrate)try{navigator.vibrate(n)}catch{}},Qf=0,Fl=0,mh=0,gh=0,Wf=0;function Cg(n){let e=ht==="jugar"||Wt&&(ht==="evo"||ht==="pausa"),t=Wt&&Mn.silencio>4;if(Wt&&e){if(Mn.silencio>25)return Xg();if(Wt==="invitado"&&Ci&&(Ci.a>=ip||performance.now()-hg>1500)){let i=Ci;Ci=null;let s=V.fin,r=yf(V,i);if(r&&(Sl(r.filter(a=>a.e!=="fin"&&!(a.e==="evoluciona"&&a.d===1))),V.fin&&!s)){Sl([{e:"fin",d:V.fin}]);return}}}if(e&&!t){Ka+=n*Ml;let i=0;for(;Ka>=.05&&i++<12;){Ka-=.05;let s=xf(V,.05);if(Wt==="anfitrion"&&to.push(...s),Sl(Wt==="invitado"?s.filter(r=>r.e==="tiro"||r.e==="baja"):s),ht==="fin")break}Ka>.5&&(Ka=0)}Wt==="anfitrion"&&(e||ht==="fin")&&!t&&(no-=n,no<=0&&!(ht==="fin"&&hp)&&Fg()),Al>0&&(Al-=n),Wf+=n,Wf>.15&&(Wf=0,ht==="jugar"&&((V.nodos.some(i=>i.auto>=0)||so.length)&&ia(),Ee.apunta=-1,oi(),Hb()),Ee.guia(V&&V.pl.tuto&&ht==="jugar"?io[Ks].donde():-1))}var hp=!1;function Fg(){let n=_f(V,to,xh);to=[],no=Mn.directo?.13:.3,V.fin?(hp=!0,Mn.seguro({k:"f",f:n})):Mn.enviar({k:"f",f:n})}function dp(n){if(!Cs)return;Fl=requestAnimationFrame(dp);let e=n-Qf;if(e<14)return;Qf=n;let t=Math.min(.06,e/1e3);Cg(t),Ee.cuadro(!Wt&&(ht==="pausa"||ht==="evo")?t*.25:t,wt,ht==="menu"||ht==="fin"),tS(),e<400&&(gh++,e>36&&mh++,gh>=60&&(mh>32&&!window.sinAlivio&&Hi==="auto"&&Ee.aliviar()&&$t("grafAuto",Ee.nivel),gh=mh=0))}window.atras=()=>_e("hoja").hidden?ht==="menu"&&!_e("modal").hidden?(_e("modal").hidden=!0,!0):ht==="menu"||ht==="carga"?!1:(ht==="jugar"?cp():ht==="pausa"||ht==="evo"?$n():Tn(),!0):(pp(),!0);window.pausarApp=()=>{Wt||(ht==="evo"&&$n(),cp()),mi&&mi.state==="running"&&mi.suspend()};document.addEventListener("visibilitychange",()=>{Cs&&(cancelAnimationFrame(Fl),document.hidden?window.pausarApp():(Qf=performance.now(),Fl=requestAnimationFrame(dp)))});document.addEventListener("contextmenu",n=>n.preventDefault());window.addEventListener("resize",()=>{Ee&&Cs&&Pl()});document.addEventListener("pointerdown",()=>{if(rs&&Cs)try{wg()}catch{}},!0);_e("ant").onclick=()=>{_n&&(_n--,Ke("toque"),Tn())};_e("sig").onclick=()=>{_n<Fr-1&&(_n++,Ke("toque"),Tn())};_e("jugar").onclick=()=>{_n<=tn?Il(null):Ke("no")};_e("seguir").onclick=()=>{let n=xg();n&&Qs(Sf(n))};_e("bAyuda").onclick=pg;_e("bNueva").onclick=()=>Kn.instalar();_e("bMapa").onclick=Rg;_e("bPlantas").onclick=()=>yh();_e("bIA").onclick=Pg;_e("bDos").onclick=gp;_e("tarjeta").onclick=gg;_e("bMejoras").onclick=Ug;_e("bDia").onclick=Bg;_e("bAjustes").onclick=mp;_e("evo").onclick=Sg;_e("pau").onclick=cp;_e("vel").onclick=()=>{Ml=Ml===1?2:1,_e("vel").textContent="x"+Ml,Ke("toque")};_e("aviso").onclick=()=>{bl>=0&&(Ee.mirar(bl),Ll(bl))};Cr.addEventListener("webglcontextlost",n=>{Cs&&(n.preventDefault(),ht==="jugar"&&!Wt&&$t("partida",V),_e("carga").hidden=!1)});Cr.addEventListener("webglcontextrestored",()=>{Cs&&np()});function iS(){let n=new Pa({alpha:!0,antialias:!0,preserveDrawingBuffer:!0}),e=new Ns,t=new On(28,1,.1,50),i=new Bt(Xa(2,["alas"]),Ee.mat),s=new dr("#FFF1D0",3);return n.toneMapping=Hr,n.setSize(512,512,!1),s.position.set(-3,5,5),i.rotation.y=.35,e.add(i,s,new hr("#fff","#8A78C0",2)),t.position.set(0,1.1,3.4),t.lookAt(0,.56,0),n.render(e,t),n.domElement.toDataURL()}var ep=null,fp="linear-gradient(rgba(18,40,58,.38),rgba(18,40,58,.38)),";function as(n,e,t){ep=t||null,_e("hTit").textContent=n;let i=_e("hCuerpo");i.textContent="",_e("hoja").hidden=!1,i.scrollTop=0,e(i),Ke("toque")}function pp(){let n=ep;ep=null,_e("hoja").hidden=!0,n&&n(),ht==="menu"&&(mg(),op())}_e("hCerrar").onclick=pp;var Ge=(n,e,t)=>{let i=document.createElement(n);return e&&(i.className=e),t!==void 0&&(i.innerHTML=t),i};function Rg(){as(f("50 mundos"),n=>{let e=null;n.append(Ge("p","nota",f("Juntaste ")+Vn.reduce((t,i)=>t+El(i),0)+f(" de 150 estrellas. En los mundos 10, 20, 30, 40 y 50 hay un jefe."))),dn.forEach((t,i)=>{let s=ml[i],r=Oi.filter(c=>c.amb===i),a=Ge("section","zona");a.style.background=fp+s.cielo[1],a.append(Ge("h3","",t.nombre),Ge("p","",t.regla));let l=Ge("div","mundos");r.forEach(c=>{let u=c.num-1,h=Ot("<b>"+c.num+"</b>"+c.nombre+(u<=tn?'<span class="est">'+sp(Vn[u])+"</span>":c.meta.t==="jefe"?f("<br>Jefe"):""),u<tn?"hecho":u===tn?"actual":"cerrado",()=>{if(u>tn){Ke("no");return}_n=u,_e("hoja").hidden=!0,Tn(),Ke("toque")});h.disabled=u>tn,u===tn&&(e=a),l.append(h)}),a.append(l);let o=Ui[i];o&&r.length===4&&a.append(Ge("p","gana",(tn>=r[3].num?f("Ganaste: "):f("Premio: "))+Vi(o))),n.append(a)}),e&&setTimeout(()=>e.scrollIntoView({block:"center"}),0)})}function yh(n){as(f("Mis plantas"),e=>{let t=Ge("p","nota"),i=()=>{t.textContent=wr().length?f("Llevás ")+jt.length+f(" de ")+ns+f(" especiales a la batalla, además de las 3 básicas."):f("Ganás una planta nueva cada 4 mundos. Podés llevar hasta 3 a cada batalla.")};i(),e.append(t),Object.keys(Qt).forEach(s=>{let r=Qt[s],a=Jr.includes(s),l=Ui.indexOf(s),o=a||wr().includes(s),c=Ge("article","planta"+(o?"":" falta")),u=Ge("img");u.alt="",u.src=ro(s,o?2:1);let h=Ge("div");if(h.append(Ge("h3","",r.nombre),yl(_l(s,1)),Ge("table","",[1,2,3].map(d=>"<tr><th>"+(d===1?f("Plantar"):f("Nivel ")+d)+'</th><td class="pr">'+$s(Zu(s,d))+"</td><td>"+_h(r.dato(d))+f(". Vida ")+hi(s,d).vida+"</td></tr>").join(""))),!o)h.append(Ge("p","gana",f("Se gana en el mundo ")+(l+1)*4));else if(!a){let d=Ot("","bot",()=>{if(jt.includes(s))jt=jt.filter(p=>p!==s);else if(jt.length>=ns){t.textContent=f("Ya llevás ")+ns+f(". Sacá una para sumar ")+r.nombre+".",_e("hCuerpo").scrollTop=0,Ke("no");return}else jt=[...jt,s];$t("equipo",jt),Ke("toque"),i(),g()}),g=()=>{let p=jt.includes(s);d.textContent=p?f("La llevás. Tocá para sacarla"):f("Llevar a la batalla"),d.className="bot "+(p?"v":"c")};g(),h.append(d)}c.append(u,h),e.append(c)})},n)}function Ig(n){let e=Ge("div","ambs"),t=Oi[Math.min(Fr-1,tn)].amb;Ar>t&&(Ar=0);let i=Ge("p","nota");dn.forEach((r,a)=>{let l=Ot(r.nombre,"",()=>{Ar=a,s(),Ke("toque")});l.style.background=fp+ml[a].cielo[1],l.disabled=a>t,e.append(l)});let s=()=>{[...e.children].forEach((r,a)=>r.setAttribute("aria-pressed",a===Ar)),i.textContent=dn[Ar].regla};s(),n.append(Ge("h3","",f("Ambiente")),e,i),t<dn.length-1&&i.after(Ge("p","nota",f("Los demás se abren al avanzar en los mundos.")))}function ta(n,e,t,i,s){let r=Ge("div","fila");t.length>3&&(r.style.cssText="grid-auto-flow:row;grid-template-columns:1fr 1fr"),t.forEach((l,o)=>r.append(Ot(l,"bot c",()=>{s(o),a(o),Ke("toque")})));let a=l=>[...r.children].forEach((o,c)=>{o.className="bot "+(c===l?"v":"c"),o.setAttribute("aria-pressed",c===l)});a(i),n.append(Ge("h3","",e),r)}var sS=n=>{wr().length&&n.append(Ge("p","nota",f("Plantas especiales que llevás: ")+(jt.map(Vi).join(", ")||f("ninguna"))+"."))};function Pg(){as(f("Contra la IA"),n=>{n.append(Ge("p","nota",f("Una batalla suelta, sin internet. No cambia tu avance en los mundos."))),Ig(n),ta(n,f("Dificultad"),tl.map(e=>e[0]),Tr,e=>{Tr=e}),sS(n),n.append(Ot(f("Jugar"),"bot f grande",()=>Qs(Es(ka(Ar,Tr),{semilla:bh(),mazo:jt,mej:bn}))))})}var Xf=n=>n.s/3+n.b+n.m*1.5;function Lg(){let n=V.cta,e=Object.entries(n.pl).filter(([t,i])=>Xf(i)>=1).sort((t,i)=>Xf(i[1])-Xf(t[1]));return{t:V.t,c:n,pl:e,e1:V.era[1],e2:V.era[2],gano:V.fin===1}}function Dg(n){let e=n.c,t=Math.max(1,n.t),i=e.sa/t,s=e.cr/t;if(n.t>60){if(n.e2>n.e1)return f("El Óxido llegó a la etapa ")+n.e2+f(" y vos a la ")+n.e1+f(": evolucioná antes.");if(i<4.5)return f("Te entró poca savia, ")+rS(i)+f(" por segundo: plantá más Flores solares al principio.");if(s<.5)return f("Criaste pocos bichos, ")+Math.round(e.cr)+f(" en toda la batalla: sumá Nidos y subilos de nivel.");if(e.pe>6)return f("Perdiste ")+e.pe+f(" claros: poné Espinos o Robles en la frontera.")}return jb()}var rS=n=>String(Math.round(n*10)/10).replace(".",Rr);function Ng(n){_e("modal").hidden=!0,as(f("Resumen"),e=>{let t=n.c,i=Ge("div","datos");[[fi(n.t),f("duró la batalla")],[Math.round(t.cr),f("bichos criaste")],[Math.round(t.ma),f("enemigos sacaste")],[t.to,f("claros tomaste")],[t.pe,f("claros perdiste")],[Math.round(t.sa),f("de savia juntaste")]].forEach(([r,a])=>i.append(Ge("div","","<b>"+r+"</b>"+a))),e.append(i);let s=t.his;if(s.length>3){let l=Math.max(6,...s.flat()),o=p=>24+p/(s.length-1)*230,c=p=>10+(1-p/l)*90,u=p=>s.map((M,x)=>(x?"L":"M")+o(x).toFixed(1)+" "+c(M[p]).toFixed(1)).join(""),h=s[s.length-1],d=c(h[0]),g=c(h[1]);if(Math.abs(d-g)<15){let p=(d+g)/2;[d,g]=d<=g?[p-8,p+8]:[p+8,p-8]}e.append(Ge("h3","",f("Claros de cada uno")),Ge("div","grafico",'<svg viewBox="0 0 320 120'+f('" role="img" aria-label="Vos terminaste con ')+h[0]+f(" claros y el Óxido con ")+h[1]+'"><path d="M24 '+c(0)+"H254M24 "+c(l)+'H254" stroke="#3F726B" fill="none"/><text x="18" y="'+(c(l)+4)+'" text-anchor="end">'+l+'</text><text x="18" y="'+(c(0)+4)+'" text-anchor="end">0</text><text x="24" y="117">0:00</text><text x="254" y="117" text-anchor="end">'+fi(n.t)+'</text><path d="'+u(1)+'" stroke="#FF8A4A" stroke-width="2.500" fill="none" stroke-linejoin="round"/><path d="'+u(0)+'" stroke="#8BF07A" stroke-width="2.500" fill="none" stroke-linejoin="round"/><text x="260" y="'+(d+4)+f('" style="fill:#8BF07A">Vos ')+h[0]+'</text><text x="260" y="'+(g+4)+f('" style="fill:#FF9A62">Óxido ')+h[1]+"</text></svg>"))}n.pl.length&&(e.append(Ge("h3","",f("Lo que más rindió"))),n.pl.slice(0,5).forEach(([r,a])=>{let l=[a.s>=1?Math.round(a.s)+f(" de savia"):"",a.b>=1?Math.round(a.b)+f(" bichos criados"):"",a.m>=1?f("sacó ")+Math.round(a.m)+f(" enemigos"):""].filter(Boolean);e.append(Ge("div","rinde",'<img alt="" src="'+(r==="corazon"?wl("cor",is[1].corazon(1),9.4,1.8):ro(r,2))+'"><div><b>'+Vi(r)+"</b>"+l.join(", ")+"</div>"))})),n.gano||e.append(Ge("h3","",f("Para la próxima")),Ge("p","nota",Dg(n))),e.append(Ot(f("Volver"),"bot v grande",pp))},()=>{_e("modal").hidden=!1})}function Ug(){as(f("Mejoras"),n=>{let e=()=>{n.textContent="";let t=Zf();n.append(Ge("div","monedas",vh(1)+"<b>"+t+f("</b><span>para gastar. Se ganan 3 en cada mundo y 1 en cada desafío del día.</span>")),Ge("p","nota",f("Quedan para siempre en los mundos, en el desafío y contra la IA. De a dos no se usan, para que sea parejo."))),Yu.forEach((i,s)=>{let r=bn[s],a=Ge("article","mejora"),l=Jo[r];a.append(Ge("h3","","<span>"+i.nombre+'</span><i aria-label="'+r+'/3">'+[0,1,2].map(o=>"<u"+(o<r?' class="si"':"")+"></u>").join("")+"</i>")),r&&a.append(Ge("div","",f("<b>Ahora:</b> ")+i.dato(r)+".")),r<3?a.append(Ge("div","",(r?f("<b>Después:</b> "):"")+i.dato(r+1)+"."),Ot(f("Mejorar por ")+vh(1)+" "+l,"bot "+(t>=l?"v":"c"),()=>{if(Zf()<l){Ke("no");return}bn[s]++,$t("mejoras",bn),Ke("evo"),ws(30);let o=n.scrollTop;e(),n.scrollTop=o},t<l)):a.append(Ge("div","",f("<b>Al máximo.</b>"))),n.append(a)}),bn.some(i=>i)&&n.append(Ot(f("Recuperar todas las estrellas gastadas"),"bot c",()=>{bn=bn.map(()=>0),$t("mejoras",bn),Ke("planta"),e()}))};e()})}function Bg(){as(f("Desafío del día"),n=>{let e=qu(Tl()),t=el[e.regla],i=dn[e.amb],s=Ut.ultimo===Tl(),r=Bb(),a=Ge("section","dia");a.style.background=fp+ml[e.amb].cielo[1],a.append(Ge("h3","",t.nombre),Ge("div","",t.dato),...e.jefe>=0?[Ge("div","",Bi[e.jefe].nombre+". "+Bi[e.jefe].corto)]:[],Ge("div","",i.nombre+": "+i.regla.charAt(0).toLowerCase()+i.regla.slice(1)));let l=Ge("div","prest");e.presta.forEach(c=>l.append(Ge("div","",'<img alt="" src="'+ro(c,1)+'">'+Vi(c)+"<br><small>"+Qt[c].corto+"</small>"))),n.append(a,Ge("h3","",f("Hoy te prestan estas plantas")),l,Ge("p","nota",s?f("Ya lo ganaste. Mañana hay uno nuevo."):f("Es el mismo mundo para todos y cambia cada día. Ganarlo da una estrella.")));let o=Ge("div","datos");[[r,r===1?f("día seguido"):f("días seguidos")],[Ut.mejor,f("mejor racha")],[Ut.n,Ut.n===1?f("desafío ganado"):f("desafíos ganados")]].forEach(([c,u])=>o.append(Ge("div","","<b>"+c+"</b>"+u))),n.append(o,Ot(s?f("Jugarlo otra vez"):f("Jugar"),"bot f grande",()=>lp()))})}function mp(){as(f("Ajustes"),n=>{ta(n,er?"Language":"Idioma (language)",["Español","English"],er?1:0,e=>{!!e!==er&&($t("idioma",e?"en":"es"),np())}),ta(n,f("Sonido"),[f("Sí"),f("No")],rs?0:1,e=>{rs===!!e&&Mg()}),[f("Música"),f("Efectos")].forEach((e,t)=>ta(n,e,[f("No"),f("Baja"),f("Media"),f("Alta")],t?qf:Yf,i=>{t?$t("volE",qf=i):$t("volM",Yf=i),Er&&Er.volumen(...Tg()),Ke("toque")})),ta(n,f("Gráficos"),[f("Automáticos"),f("Altos"),f("Medios"),f("Bajos")],Qa.indexOf(Hi),e=>{yg(Qa[e])}),n.append(Ge("p","nota",f("En automático el juego los baja solo si el teléfono no llega.")),Ge("h3","",f("Tu avance")),Ge("p","nota",f("Se guarda en este teléfono. Si lo cambiás o borrás la app, lo recuperás con un código.")),Ot(f("Guardar o recuperar mi avance"),"bot c grande",Vg))})}var tp="0123456789ABCDEFGHJKMNPQRSTVWXYZ",Og=Date.UTC(2020,0,1),aS=n=>n?Math.round((Date.parse(n+"T00:00:00Z")-Og)/864e5):0,zg=n=>{let e=65535;for(let t of n){e^=t<<8;for(let i=0;i<8;i++)e=e&32768?(e<<1^4129)&65535:e<<1&65535}return e};function kg(){let n="",e=(r,a)=>{n+=Math.min(2**a-1,Math.max(0,r)).toString(2).padStart(a,"0")};e(1,4),e(tn,6),Vn.forEach(r=>e(r,3)),bn.forEach(r=>e(r,2)),e(Ut.n,12),e(Ut.racha,12),e(Ut.mejor,12),e(aS(Ut.ultimo),14);for(let r=0;r<ns;r++)e(jt[r]?Ui.indexOf(jt[r])+1:0,4);for(;n.length%8;)n+="0";let t=n.match(/.{8}/g).map(r=>parseInt(r,2)),i=zg(t);t.push(i>>8,i&255);let s=t.map(r=>r.toString(2).padStart(8,"0")).join("");for(;s.length%5;)s+="0";return s.match(/.{5}/g).map(r=>tp[parseInt(r,2)]).join("").replace(/(.{4})(?=.)/g,"$1-")}function Gg(n){n=String(n).toUpperCase();let e=n.match(/(?:[0-9A-Z]{4}[\s-]+){6,}[0-9A-Z]{1,4}/);if(n=(e?e[0]:n).replace(/O/g,"0").replace(/[IL]/g,"1").replace(/[^0-9A-Z]/g,""),[...n].some(u=>!tp.includes(u)))return null;let t=[...n].map(u=>tp.indexOf(u).toString(2).padStart(5,"0")).join(""),i=(t.match(/.{8}/g)||[]).map(u=>parseInt(u,2));if(i.length!==31)return null;let s=i.splice(-2);if(zg(i)!==(s[0]<<8|s[1]))return null;let r=i.map(u=>u.toString(2).padStart(8,"0")).join(""),a=0,l=u=>{let h=parseInt(r.slice(a,a+u),2);return a+=u,h};if(l(4)!==1)return null;let o={abierto:Math.min(Fr,l(6))};o.ests=Vn.map((u,h)=>{let d=l(3);return h<o.abierto?d|1:0}),o.mej=bn.map(()=>l(2)),o.dias={n:l(12),racha:l(12),mejor:l(12)};let c=l(14);return o.dias.ultimo=c?new Date(Og+c*864e5).toISOString().slice(0,10):"",o.equipo=Array.from({length:ns},()=>Ui[l(4)-1]).filter((u,h,d)=>u&&d.indexOf(u)===h&&Qo(o.abierto).includes(u)),o}function Vg(){as(f("Copia del avance"),n=>{let e=kg(),t=f("Mi avance en Zarvia: ")+e,i=Ge("div","clave",e);n.append(Ge("h3","",f("Guardar")),Ge("p","nota",f("Este código tiene tus mundos, estrellas, mejoras y plantas. Mandátelo por WhatsApp o sacale una foto. Cambia a medida que avanzás.")),i,Ot(f("Mandarme el código"),"bot v grande",()=>{try{Kn&&Kn.compartir?Kn.compartir(t):navigator.share&&navigator.share({text:t})}catch{}}));let s=Ge("textarea"),r=Ge("p","nota mal");s.placeholder=f("Pegá o escribí el código"),s.setAttribute("aria-label",f("Código del avance")),s.autocomplete="off",s.maxLength=400,r.hidden=!0,n.append(Ge("h3","corte",f("Recuperar")),s,r,Ot(f("Recuperar"),"bot f grande",()=>{let a=Gg(s.value);if(!a){r.textContent=f("Ese código no es válido. Fijate que esté completo."),r.hidden=!1,Ke("no");return}s.blur();let l=a.ests.reduce((o,c)=>o+El(c),0);ai(f("<h2>¿Reemplazar tu avance?</h2><p>El código tiene ")+a.abierto+f(" mundos ganados y ")+l+f(" estrellas. En este teléfono hay ")+tn+f(" mundos y ")+Vn.reduce((o,c)=>o+El(c),0)+f(" estrellas, que se van a perder.</p>"),[[f("Reemplazar"),()=>{$t("mundo",a.abierto),$t("estrellas",a.ests),$t("mejoras",a.mej),$t("desafio",a.dias),$t("equipo",a.equipo),$t("partida",null),np()},"f"],[f("Cancelar"),()=>{_e("modal").hidden=!0},"c"]])}))},()=>{ht==="menu"&&setTimeout(mp,0)})}function gp(){as(f("Dos jugadores"),n=>{n.append(Ge("p","nota",f("Cada uno en su teléfono, con internet y la misma versión de Zarvia.")));let e=Ge("input");e.placeholder=f("Código de tu amigo"),e.maxLength=200,e.autocomplete="off",e.setAttribute("autocapitalize","characters"),e.setAttribute("aria-label",f("Código de tu amigo"));let t=Ge("p","nota mal");t.hidden=!0;let i=()=>{let a=zf(e.value);if(!a){t.textContent=f("Ese código no está completo. Son 7 letras y números."),t.hidden=!1,Ke("no");return}e.blur(),ug(a,!1)};e.onkeydown=a=>{a.key==="Enter"&&i()},n.append(Ge("h3","",f("Tengo un código")),e,t,Ot(f("Entrar a la partida"),"bot v grande",i),Ge("h3","corte",f("Quiero invitar")));let s=Ge("div","bloque");ta(n,f("Cómo juegan"),[f("Juntos contra la IA"),f("Uno contra uno")],ea==="coop"?0:1,a=>{ea=a?"duelo":"coop",r()}),n.append(s);let r=()=>{s.textContent="",Ig(s),ea==="coop"&&ta(s,f("Dificultad"),tl.map(a=>a[0]),Tr,a=>{Tr=a}),s.append(Ge("p","nota",ea==="coop"?f("Cada uno tiene su Corazón y usa sus propias plantas especiales. Si cae uno de los dos, pierden."):f("Para que sea parejo, los dos juegan con tus plantas especiales")+(jt.length?": "+jt.map(Vi).join(", "):f(": por ahora ninguna"))+"."))};r(),n.append(Ot(f("Crear partida"),"bot f grande",()=>ug(lh(),!0)))})}function eo(){let n=Mn;Mn=null,Wt=null,Ci=null,n&&n.cerrar()}function ug(n,e){Mn&&eo();let t,i,s=f('Jugá conmigo a Zarvia. Abrí "Dos jugadores" y poné este código: ')+n;as(e?f("Tu partida"):f("Entrando"),a=>{i=Ge("p","nota",e?f("Pasale este código a tu amigo. No cierres Zarvia por mucho rato mientras lo esperás."):f("Buscando la partida ")+n+f(". Tu amigo tiene que tener Zarvia abierto.")),a.append(i),e&&(a.append(Ge("div","codigo",n)),a.append(Ot(f("Mandar por WhatsApp u otra app"),"bot v grande",()=>{try{window.Telefono?window.Telefono.compartir(s):navigator.share&&navigator.share({text:s})}catch{}}))),t=Ge("p","nota"),t.setAttribute("aria-live","polite"),t.textContent=f("Conectando…"),a.append(t,Ot(f("Cancelar"),"bot c",()=>{eo(),gp()}))},()=>{Mn&&!Wt&&eo()});let r=Mn=new gl(n,e,{estado:a=>{Mn===r&&!Wt&&(t.textContent=a==="conectando"?f("Conectando…"):r.otro?f("Conectados. Preparando la batalla…"):e?f("Listo. Esperando a tu amigo…"):f("Buscando a tu amigo…"))},error:()=>{Mn===r&&!Wt&&(t.textContent=f("No se puede conectar. Fijate si tenés internet; sigo intentando."))},junto:()=>{Mn===r&&(t.textContent=f("Conectados. Preparando la batalla…"),Ke("toma"),e||r.seguro({k:"mazo",v:Xu,mazo:jt}))},mensaje:a=>{Mn===r&&oS(a,e,t)}},window.SALA||{})}var Hg=[];function oS(n,e,t){if(!(!n||typeof n!="object")){if(n.k==="chau"){if(Wt&&ht!=="fin")return Xg(!0);if(Wt){let i=_e("caja");return eo(),_e("modal").hidden||ai(f("<h2>Tu amigo salió</h2><p>La partida de a dos terminó.</p>"),[[f("Salir al menú"),Tn,"v"]]),i}return}if(n.k==="version"){t.textContent=f("Tienen versiones distintas de Zarvia. Instalen la misma en los dos teléfonos.");return}if(e){if(n.k==="mazo"&&!Wt){if(n.v!==Xu){Mn.seguro({k:"version"}),t.textContent=f("Tienen versiones distintas de Zarvia. Instalen la misma en los dos teléfonos.");return}Hg=(Array.isArray(n.mazo)?n.mazo:[]).filter(i=>Ui.includes(i)).slice(0,ns),Wg()}if(n.k==="o"&&Wt&&Number.isInteger(n.n)&&n.n>xh&&(xh=n.n,ht!=="fin")){let i=V.modo==="duelo"?2:3,s=V.era[i];if(Ku(V,i,n.o),V.era[i]>s){let r={e:"evoluciona",d:i};to.push(r),Sl([r])}no=Math.min(no,.05)}}else{if(n.k==="ini"){let i=bf(n.g);if(!i)return;Wt="invitado",ip=0,Ci=null,Qs(i)}n.k==="f"&&Wt&&(Ci=Ci&&Array.isArray(Ci.v)&&n.f&&Array.isArray(n.f.v)?{...n.f,v:[...Ci.v,...n.f.v].slice(-60)}:n.f,(!Ci||!Number.isInteger(Ci.a))&&(Ci=null))}}}function Wg(){let n=Es(ka(Ar,Tr,ea),{modo:ea,semilla:bh(),mazo:jt,mazo2:ea==="duelo"?jt:Hg});Wt="anfitrion",xh=0,hp=!1,Mn.seguro({k:"ini",g:Mf(n,Ar,Tr)}),Qs(n)}function lS(n){let e=V.modo==="coop";ai(n===1?"<h2>"+(e?f("Ganaron juntos"):f("Le ganaste"))+"</h2><p>"+fi(V.t)+f(" de batalla.</p>"):"<h2>"+(e?f("Cayó un Corazón"):f("Ganó tu rival"))+"</h2><p>"+fi(V.t)+f(" de batalla.")+(e?f(" Mándense bichos cuando ataquen al otro."):"")+"</p>",[...Wt==="anfitrion"?[[f("Jugar otra"),Wg,"v"]]:[],[f("Salir al menú"),Tn,Wt==="anfitrion"?"c":"v"]]),Wt==="invitado"&&_e("caja").querySelector("p").append(f(' Si tu amigo toca "Jugar otra", arranca sola.'))}function Xg(n){let e=Wt==="anfitrion",t=V.modo==="coop";eo(),ht="corte",_e("estadoRed").hidden=!0;let i=n?f("Tu amigo salió de la partida."):f("Se perdió la conexión con tu amigo.");ai(f("<h2>Quedaste solo</h2><p>")+i+(e?f(" Podés terminarla: la IA maneja ")+(t?f("a tu aliado."):f("a tu rival.")):"")+"</p>",[...e?[[f("Seguir contra la IA"),()=>{t?V.cpu=[2,3]:(V.cpu=[2],V.fac[2]=.9),$n()},"v"]]:[],[f("Salir al menú"),Tn,e?"c":"v"]])}window.B={desafio:Bg,mejoras:Ug,ajustes:mp,copia:Vg,hacerCodigo:kg,leerAvance:Gg,resumen:Lg,verResumen:Ng,jugarDia:lp,detalle:gg,abreAuto:Jf,trazar:ia,get lineas(){return so},get ests(){return Vn},set ests(n){Vn=n},get dias(){return Ut},tutorial:Rl,ayuda:pg,eligeClase:Ag,get paso(){return Ks},PASOS:io,M:Ef,Red:kf,X:Ya,plantita:ro,mandar:Fi,menu:Tn,arrancar:Qs,empezar:Il,final:bg,vivero:yh,mapa:Rg,contraIA:Pg,dosJugadores:gp,get sala(){return Mn},get rol(){return Wt},get abierto(){return tn},set abierto(n){tn=n},set equipo(n){jt=n},set cual(n){_n=n},mandarFoto:Fg,icono:iS,get S(){return V},set S(n){V=n},get w(){return Ee},get modo(){return ht},elegir:Ll,avanzar:Cg,eventos:Sl,hud:oi,evolucion:up,get sel(){return wt}};setTimeout(()=>{try{Ee=new ah(Cr),Ee.calidad(_g())}catch(e){console.error(e),_e("carga").textContent=/Android/.test(navigator.userAgent)?f('Este teléfono no puede mostrar gráficos 3D. Probá actualizar "Android System WebView" en Play Store.'):f("Este teléfono no puede mostrar gráficos 3D. Probá actualizar el sistema.");return}Ee.medir(innerWidth,innerHeight),Tn(),Pl(),_e("carga").hidden=!0,Fl=requestAnimationFrame(dp);let n=Gn("version",null);n!==dh&&($t("version",dh),n&&(_e("ver").textContent=f("Actualizado a la ")+dh)),Kn&&Kn.listo&&Kn.listo(),!tn&&!Gn("visto",!1)&&($t("visto",!0),ai(f('<h2>Bienvenido a Zarvia</h2><p>¿Querés un tutorial corto? Explica cada concepto mientras jugás. Lo podés hacer cuando quieras desde "Cómo se juega".</p>'),[[f("Hacer el tutorial"),Rl,"v"],[f("Ahora no"),()=>{_e("modal").hidden=!0},"c"]]))},40);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
