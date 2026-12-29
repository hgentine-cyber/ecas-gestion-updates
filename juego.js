(()=>{var T0=Object.create;var Vh=Object.defineProperty;var w0=Object.getOwnPropertyDescriptor;var C0=Object.getOwnPropertyNames;var R0=Object.getPrototypeOf,F0=Object.prototype.hasOwnProperty;var Md=(n=>typeof require<"u"?require:typeof Proxy<"u"?new Proxy(n,{get:(t,e)=>(typeof require<"u"?require:t)[e]}):n)(function(n){if(typeof require<"u")return require.apply(this,arguments);throw Error('Dynamic require of "'+n+'" is not supported')});var bd=(n,t)=>()=>{try{return t||n((t={exports:{}}).exports,t),t.exports}catch(e){throw t=0,e}},Gh=(n,t)=>{for(var e in t)Vh(n,e,{get:t[e],enumerable:!0})},I0=(n,t,e,i)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of C0(t))!F0.call(n,s)&&s!==e&&Vh(n,s,{get:()=>t[s],enumerable:!(i=w0(t,s))||i.enumerable});return n};var P0=(n,t,e)=>(e=n!=null?T0(R0(n)):{},I0(t||!n||!n.__esModule?Vh(e,"default",{value:n,enumerable:!0}):e,n));var $m=bd(()=>{});var Km=bd((GA,bh)=>{(function(n){"use strict";var t=function(_){var b,A=new Float64Array(16);if(_)for(b=0;b<_.length;b++)A[b]=_[b];return A},e=function(){throw new Error("no PRNG")},i=new Uint8Array(16),s=new Uint8Array(32);s[0]=9;var r=t(),a=t([1]),l=t([56129,1]),o=t([30883,4953,19914,30187,55467,16705,2637,112,59544,30585,16505,36039,65139,11119,27886,20995]),c=t([61785,9906,39828,60374,45398,33411,5274,224,53552,61171,33010,6542,64743,22239,55772,9222]),h=t([54554,36645,11616,51542,42930,38181,51040,26924,56412,64982,57905,49316,21502,52590,14035,8553]),d=t([26200,26214,26214,26214,26214,26214,26214,26214,26214,26214,26214,26214,26214,26214,26214,26214]),u=t([41136,18958,6951,50414,58488,44335,6150,12099,55207,15867,153,11085,57099,20417,9344,11139]);function m(_,b,A,f){_[b]=A>>24&255,_[b+1]=A>>16&255,_[b+2]=A>>8&255,_[b+3]=A&255,_[b+4]=f>>24&255,_[b+5]=f>>16&255,_[b+6]=f>>8&255,_[b+7]=f&255}function p(_,b,A,f,I){var q,K=0;for(q=0;q<I;q++)K|=_[b+q]^A[f+q];return(1&K-1>>>8)-1}function S(_,b,A,f){return p(_,b,A,f,16)}function g(_,b,A,f){return p(_,b,A,f,32)}function x(_,b,A,f){for(var I=f[0]&255|(f[1]&255)<<8|(f[2]&255)<<16|(f[3]&255)<<24,q=A[0]&255|(A[1]&255)<<8|(A[2]&255)<<16|(A[3]&255)<<24,K=A[4]&255|(A[5]&255)<<8|(A[6]&255)<<16|(A[7]&255)<<24,dt=A[8]&255|(A[9]&255)<<8|(A[10]&255)<<16|(A[11]&255)<<24,bt=A[12]&255|(A[13]&255)<<8|(A[14]&255)<<16|(A[15]&255)<<24,Zt=f[4]&255|(f[5]&255)<<8|(f[6]&255)<<16|(f[7]&255)<<24,It=b[0]&255|(b[1]&255)<<8|(b[2]&255)<<16|(b[3]&255)<<24,Fe=b[4]&255|(b[5]&255)<<8|(b[6]&255)<<16|(b[7]&255)<<24,zt=b[8]&255|(b[9]&255)<<8|(b[10]&255)<<16|(b[11]&255)<<24,oe=b[12]&255|(b[13]&255)<<8|(b[14]&255)<<16|(b[15]&255)<<24,re=f[8]&255|(f[9]&255)<<8|(f[10]&255)<<16|(f[11]&255)<<24,ve=A[16]&255|(A[17]&255)<<8|(A[18]&255)<<16|(A[19]&255)<<24,xe=A[20]&255|(A[21]&255)<<8|(A[22]&255)<<16|(A[23]&255)<<24,ie=A[24]&255|(A[25]&255)<<8|(A[26]&255)<<16|(A[27]&255)<<24,me=A[28]&255|(A[29]&255)<<8|(A[30]&255)<<16|(A[31]&255)<<24,ue=f[12]&255|(f[13]&255)<<8|(f[14]&255)<<16|(f[15]&255)<<24,kt=I,$t=q,Bt=K,Xt=dt,qt=bt,y=Zt,R=It,D=Fe,O=zt,N=oe,W=re,j=ve,rt=xe,ft=ie,yt=me,St=ue,B,xt=0;xt<20;xt+=2)B=kt+rt|0,qt^=B<<7|B>>>25,B=qt+kt|0,O^=B<<9|B>>>23,B=O+qt|0,rt^=B<<13|B>>>19,B=rt+O|0,kt^=B<<18|B>>>14,B=y+$t|0,N^=B<<7|B>>>25,B=N+y|0,ft^=B<<9|B>>>23,B=ft+N|0,$t^=B<<13|B>>>19,B=$t+ft|0,y^=B<<18|B>>>14,B=W+R|0,yt^=B<<7|B>>>25,B=yt+W|0,Bt^=B<<9|B>>>23,B=Bt+yt|0,R^=B<<13|B>>>19,B=R+Bt|0,W^=B<<18|B>>>14,B=St+j|0,Xt^=B<<7|B>>>25,B=Xt+St|0,D^=B<<9|B>>>23,B=D+Xt|0,j^=B<<13|B>>>19,B=j+D|0,St^=B<<18|B>>>14,B=kt+Xt|0,$t^=B<<7|B>>>25,B=$t+kt|0,Bt^=B<<9|B>>>23,B=Bt+$t|0,Xt^=B<<13|B>>>19,B=Xt+Bt|0,kt^=B<<18|B>>>14,B=y+qt|0,R^=B<<7|B>>>25,B=R+y|0,D^=B<<9|B>>>23,B=D+R|0,qt^=B<<13|B>>>19,B=qt+D|0,y^=B<<18|B>>>14,B=W+N|0,j^=B<<7|B>>>25,B=j+W|0,O^=B<<9|B>>>23,B=O+j|0,N^=B<<13|B>>>19,B=N+O|0,W^=B<<18|B>>>14,B=St+yt|0,rt^=B<<7|B>>>25,B=rt+St|0,ft^=B<<9|B>>>23,B=ft+rt|0,yt^=B<<13|B>>>19,B=yt+ft|0,St^=B<<18|B>>>14;kt=kt+I|0,$t=$t+q|0,Bt=Bt+K|0,Xt=Xt+dt|0,qt=qt+bt|0,y=y+Zt|0,R=R+It|0,D=D+Fe|0,O=O+zt|0,N=N+oe|0,W=W+re|0,j=j+ve|0,rt=rt+xe|0,ft=ft+ie|0,yt=yt+me|0,St=St+ue|0,_[0]=kt>>>0&255,_[1]=kt>>>8&255,_[2]=kt>>>16&255,_[3]=kt>>>24&255,_[4]=$t>>>0&255,_[5]=$t>>>8&255,_[6]=$t>>>16&255,_[7]=$t>>>24&255,_[8]=Bt>>>0&255,_[9]=Bt>>>8&255,_[10]=Bt>>>16&255,_[11]=Bt>>>24&255,_[12]=Xt>>>0&255,_[13]=Xt>>>8&255,_[14]=Xt>>>16&255,_[15]=Xt>>>24&255,_[16]=qt>>>0&255,_[17]=qt>>>8&255,_[18]=qt>>>16&255,_[19]=qt>>>24&255,_[20]=y>>>0&255,_[21]=y>>>8&255,_[22]=y>>>16&255,_[23]=y>>>24&255,_[24]=R>>>0&255,_[25]=R>>>8&255,_[26]=R>>>16&255,_[27]=R>>>24&255,_[28]=D>>>0&255,_[29]=D>>>8&255,_[30]=D>>>16&255,_[31]=D>>>24&255,_[32]=O>>>0&255,_[33]=O>>>8&255,_[34]=O>>>16&255,_[35]=O>>>24&255,_[36]=N>>>0&255,_[37]=N>>>8&255,_[38]=N>>>16&255,_[39]=N>>>24&255,_[40]=W>>>0&255,_[41]=W>>>8&255,_[42]=W>>>16&255,_[43]=W>>>24&255,_[44]=j>>>0&255,_[45]=j>>>8&255,_[46]=j>>>16&255,_[47]=j>>>24&255,_[48]=rt>>>0&255,_[49]=rt>>>8&255,_[50]=rt>>>16&255,_[51]=rt>>>24&255,_[52]=ft>>>0&255,_[53]=ft>>>8&255,_[54]=ft>>>16&255,_[55]=ft>>>24&255,_[56]=yt>>>0&255,_[57]=yt>>>8&255,_[58]=yt>>>16&255,_[59]=yt>>>24&255,_[60]=St>>>0&255,_[61]=St>>>8&255,_[62]=St>>>16&255,_[63]=St>>>24&255}function M(_,b,A,f){for(var I=f[0]&255|(f[1]&255)<<8|(f[2]&255)<<16|(f[3]&255)<<24,q=A[0]&255|(A[1]&255)<<8|(A[2]&255)<<16|(A[3]&255)<<24,K=A[4]&255|(A[5]&255)<<8|(A[6]&255)<<16|(A[7]&255)<<24,dt=A[8]&255|(A[9]&255)<<8|(A[10]&255)<<16|(A[11]&255)<<24,bt=A[12]&255|(A[13]&255)<<8|(A[14]&255)<<16|(A[15]&255)<<24,Zt=f[4]&255|(f[5]&255)<<8|(f[6]&255)<<16|(f[7]&255)<<24,It=b[0]&255|(b[1]&255)<<8|(b[2]&255)<<16|(b[3]&255)<<24,Fe=b[4]&255|(b[5]&255)<<8|(b[6]&255)<<16|(b[7]&255)<<24,zt=b[8]&255|(b[9]&255)<<8|(b[10]&255)<<16|(b[11]&255)<<24,oe=b[12]&255|(b[13]&255)<<8|(b[14]&255)<<16|(b[15]&255)<<24,re=f[8]&255|(f[9]&255)<<8|(f[10]&255)<<16|(f[11]&255)<<24,ve=A[16]&255|(A[17]&255)<<8|(A[18]&255)<<16|(A[19]&255)<<24,xe=A[20]&255|(A[21]&255)<<8|(A[22]&255)<<16|(A[23]&255)<<24,ie=A[24]&255|(A[25]&255)<<8|(A[26]&255)<<16|(A[27]&255)<<24,me=A[28]&255|(A[29]&255)<<8|(A[30]&255)<<16|(A[31]&255)<<24,ue=f[12]&255|(f[13]&255)<<8|(f[14]&255)<<16|(f[15]&255)<<24,kt=I,$t=q,Bt=K,Xt=dt,qt=bt,y=Zt,R=It,D=Fe,O=zt,N=oe,W=re,j=ve,rt=xe,ft=ie,yt=me,St=ue,B,xt=0;xt<20;xt+=2)B=kt+rt|0,qt^=B<<7|B>>>25,B=qt+kt|0,O^=B<<9|B>>>23,B=O+qt|0,rt^=B<<13|B>>>19,B=rt+O|0,kt^=B<<18|B>>>14,B=y+$t|0,N^=B<<7|B>>>25,B=N+y|0,ft^=B<<9|B>>>23,B=ft+N|0,$t^=B<<13|B>>>19,B=$t+ft|0,y^=B<<18|B>>>14,B=W+R|0,yt^=B<<7|B>>>25,B=yt+W|0,Bt^=B<<9|B>>>23,B=Bt+yt|0,R^=B<<13|B>>>19,B=R+Bt|0,W^=B<<18|B>>>14,B=St+j|0,Xt^=B<<7|B>>>25,B=Xt+St|0,D^=B<<9|B>>>23,B=D+Xt|0,j^=B<<13|B>>>19,B=j+D|0,St^=B<<18|B>>>14,B=kt+Xt|0,$t^=B<<7|B>>>25,B=$t+kt|0,Bt^=B<<9|B>>>23,B=Bt+$t|0,Xt^=B<<13|B>>>19,B=Xt+Bt|0,kt^=B<<18|B>>>14,B=y+qt|0,R^=B<<7|B>>>25,B=R+y|0,D^=B<<9|B>>>23,B=D+R|0,qt^=B<<13|B>>>19,B=qt+D|0,y^=B<<18|B>>>14,B=W+N|0,j^=B<<7|B>>>25,B=j+W|0,O^=B<<9|B>>>23,B=O+j|0,N^=B<<13|B>>>19,B=N+O|0,W^=B<<18|B>>>14,B=St+yt|0,rt^=B<<7|B>>>25,B=rt+St|0,ft^=B<<9|B>>>23,B=ft+rt|0,yt^=B<<13|B>>>19,B=yt+ft|0,St^=B<<18|B>>>14;_[0]=kt>>>0&255,_[1]=kt>>>8&255,_[2]=kt>>>16&255,_[3]=kt>>>24&255,_[4]=y>>>0&255,_[5]=y>>>8&255,_[6]=y>>>16&255,_[7]=y>>>24&255,_[8]=W>>>0&255,_[9]=W>>>8&255,_[10]=W>>>16&255,_[11]=W>>>24&255,_[12]=St>>>0&255,_[13]=St>>>8&255,_[14]=St>>>16&255,_[15]=St>>>24&255,_[16]=R>>>0&255,_[17]=R>>>8&255,_[18]=R>>>16&255,_[19]=R>>>24&255,_[20]=D>>>0&255,_[21]=D>>>8&255,_[22]=D>>>16&255,_[23]=D>>>24&255,_[24]=O>>>0&255,_[25]=O>>>8&255,_[26]=O>>>16&255,_[27]=O>>>24&255,_[28]=N>>>0&255,_[29]=N>>>8&255,_[30]=N>>>16&255,_[31]=N>>>24&255}function F(_,b,A,f){x(_,b,A,f)}function w(_,b,A,f){M(_,b,A,f)}var P=new Uint8Array([101,120,112,97,110,100,32,51,50,45,98,121,116,101,32,107]);function E(_,b,A,f,I,q,K){var dt=new Uint8Array(16),bt=new Uint8Array(64),Zt,It;for(It=0;It<16;It++)dt[It]=0;for(It=0;It<8;It++)dt[It]=q[It];for(;I>=64;){for(F(bt,dt,K,P),It=0;It<64;It++)_[b+It]=A[f+It]^bt[It];for(Zt=1,It=8;It<16;It++)Zt=Zt+(dt[It]&255)|0,dt[It]=Zt&255,Zt>>>=8;I-=64,b+=64,f+=64}if(I>0)for(F(bt,dt,K,P),It=0;It<I;It++)_[b+It]=A[f+It]^bt[It];return 0}function v(_,b,A,f,I){var q=new Uint8Array(16),K=new Uint8Array(64),dt,bt;for(bt=0;bt<16;bt++)q[bt]=0;for(bt=0;bt<8;bt++)q[bt]=f[bt];for(;A>=64;){for(F(K,q,I,P),bt=0;bt<64;bt++)_[b+bt]=K[bt];for(dt=1,bt=8;bt<16;bt++)dt=dt+(q[bt]&255)|0,q[bt]=dt&255,dt>>>=8;A-=64,b+=64}if(A>0)for(F(K,q,I,P),bt=0;bt<A;bt++)_[b+bt]=K[bt];return 0}function C(_,b,A,f,I){var q=new Uint8Array(32);w(q,f,I,P);for(var K=new Uint8Array(8),dt=0;dt<8;dt++)K[dt]=f[dt+16];return v(_,b,A,K,q)}function k(_,b,A,f,I,q,K){var dt=new Uint8Array(32);w(dt,q,K,P);for(var bt=new Uint8Array(8),Zt=0;Zt<8;Zt++)bt[Zt]=q[Zt+16];return E(_,b,A,f,I,bt,dt)}var U=function(_){this.buffer=new Uint8Array(16),this.r=new Uint16Array(10),this.h=new Uint16Array(10),this.pad=new Uint16Array(8),this.leftover=0,this.fin=0;var b,A,f,I,q,K,dt,bt;b=_[0]&255|(_[1]&255)<<8,this.r[0]=b&8191,A=_[2]&255|(_[3]&255)<<8,this.r[1]=(b>>>13|A<<3)&8191,f=_[4]&255|(_[5]&255)<<8,this.r[2]=(A>>>10|f<<6)&7939,I=_[6]&255|(_[7]&255)<<8,this.r[3]=(f>>>7|I<<9)&8191,q=_[8]&255|(_[9]&255)<<8,this.r[4]=(I>>>4|q<<12)&255,this.r[5]=q>>>1&8190,K=_[10]&255|(_[11]&255)<<8,this.r[6]=(q>>>14|K<<2)&8191,dt=_[12]&255|(_[13]&255)<<8,this.r[7]=(K>>>11|dt<<5)&8065,bt=_[14]&255|(_[15]&255)<<8,this.r[8]=(dt>>>8|bt<<8)&8191,this.r[9]=bt>>>5&127,this.pad[0]=_[16]&255|(_[17]&255)<<8,this.pad[1]=_[18]&255|(_[19]&255)<<8,this.pad[2]=_[20]&255|(_[21]&255)<<8,this.pad[3]=_[22]&255|(_[23]&255)<<8,this.pad[4]=_[24]&255|(_[25]&255)<<8,this.pad[5]=_[26]&255|(_[27]&255)<<8,this.pad[6]=_[28]&255|(_[29]&255)<<8,this.pad[7]=_[30]&255|(_[31]&255)<<8};U.prototype.blocks=function(_,b,A){for(var f=this.fin?0:2048,I,q,K,dt,bt,Zt,It,Fe,zt,oe,re,ve,xe,ie,me,ue,kt,$t,Bt,Xt=this.h[0],qt=this.h[1],y=this.h[2],R=this.h[3],D=this.h[4],O=this.h[5],N=this.h[6],W=this.h[7],j=this.h[8],rt=this.h[9],ft=this.r[0],yt=this.r[1],St=this.r[2],B=this.r[3],xt=this.r[4],Ot=this.r[5],jt=this.r[6],Gt=this.r[7],Jt=this.r[8],ae=this.r[9];A>=16;)I=_[b+0]&255|(_[b+1]&255)<<8,Xt+=I&8191,q=_[b+2]&255|(_[b+3]&255)<<8,qt+=(I>>>13|q<<3)&8191,K=_[b+4]&255|(_[b+5]&255)<<8,y+=(q>>>10|K<<6)&8191,dt=_[b+6]&255|(_[b+7]&255)<<8,R+=(K>>>7|dt<<9)&8191,bt=_[b+8]&255|(_[b+9]&255)<<8,D+=(dt>>>4|bt<<12)&8191,O+=bt>>>1&8191,Zt=_[b+10]&255|(_[b+11]&255)<<8,N+=(bt>>>14|Zt<<2)&8191,It=_[b+12]&255|(_[b+13]&255)<<8,W+=(Zt>>>11|It<<5)&8191,Fe=_[b+14]&255|(_[b+15]&255)<<8,j+=(It>>>8|Fe<<8)&8191,rt+=Fe>>>5|f,zt=0,oe=zt,oe+=Xt*ft,oe+=qt*(5*ae),oe+=y*(5*Jt),oe+=R*(5*Gt),oe+=D*(5*jt),zt=oe>>>13,oe&=8191,oe+=O*(5*Ot),oe+=N*(5*xt),oe+=W*(5*B),oe+=j*(5*St),oe+=rt*(5*yt),zt+=oe>>>13,oe&=8191,re=zt,re+=Xt*yt,re+=qt*ft,re+=y*(5*ae),re+=R*(5*Jt),re+=D*(5*Gt),zt=re>>>13,re&=8191,re+=O*(5*jt),re+=N*(5*Ot),re+=W*(5*xt),re+=j*(5*B),re+=rt*(5*St),zt+=re>>>13,re&=8191,ve=zt,ve+=Xt*St,ve+=qt*yt,ve+=y*ft,ve+=R*(5*ae),ve+=D*(5*Jt),zt=ve>>>13,ve&=8191,ve+=O*(5*Gt),ve+=N*(5*jt),ve+=W*(5*Ot),ve+=j*(5*xt),ve+=rt*(5*B),zt+=ve>>>13,ve&=8191,xe=zt,xe+=Xt*B,xe+=qt*St,xe+=y*yt,xe+=R*ft,xe+=D*(5*ae),zt=xe>>>13,xe&=8191,xe+=O*(5*Jt),xe+=N*(5*Gt),xe+=W*(5*jt),xe+=j*(5*Ot),xe+=rt*(5*xt),zt+=xe>>>13,xe&=8191,ie=zt,ie+=Xt*xt,ie+=qt*B,ie+=y*St,ie+=R*yt,ie+=D*ft,zt=ie>>>13,ie&=8191,ie+=O*(5*ae),ie+=N*(5*Jt),ie+=W*(5*Gt),ie+=j*(5*jt),ie+=rt*(5*Ot),zt+=ie>>>13,ie&=8191,me=zt,me+=Xt*Ot,me+=qt*xt,me+=y*B,me+=R*St,me+=D*yt,zt=me>>>13,me&=8191,me+=O*ft,me+=N*(5*ae),me+=W*(5*Jt),me+=j*(5*Gt),me+=rt*(5*jt),zt+=me>>>13,me&=8191,ue=zt,ue+=Xt*jt,ue+=qt*Ot,ue+=y*xt,ue+=R*B,ue+=D*St,zt=ue>>>13,ue&=8191,ue+=O*yt,ue+=N*ft,ue+=W*(5*ae),ue+=j*(5*Jt),ue+=rt*(5*Gt),zt+=ue>>>13,ue&=8191,kt=zt,kt+=Xt*Gt,kt+=qt*jt,kt+=y*Ot,kt+=R*xt,kt+=D*B,zt=kt>>>13,kt&=8191,kt+=O*St,kt+=N*yt,kt+=W*ft,kt+=j*(5*ae),kt+=rt*(5*Jt),zt+=kt>>>13,kt&=8191,$t=zt,$t+=Xt*Jt,$t+=qt*Gt,$t+=y*jt,$t+=R*Ot,$t+=D*xt,zt=$t>>>13,$t&=8191,$t+=O*B,$t+=N*St,$t+=W*yt,$t+=j*ft,$t+=rt*(5*ae),zt+=$t>>>13,$t&=8191,Bt=zt,Bt+=Xt*ae,Bt+=qt*Jt,Bt+=y*Gt,Bt+=R*jt,Bt+=D*Ot,zt=Bt>>>13,Bt&=8191,Bt+=O*xt,Bt+=N*B,Bt+=W*St,Bt+=j*yt,Bt+=rt*ft,zt+=Bt>>>13,Bt&=8191,zt=(zt<<2)+zt|0,zt=zt+oe|0,oe=zt&8191,zt=zt>>>13,re+=zt,Xt=oe,qt=re,y=ve,R=xe,D=ie,O=me,N=ue,W=kt,j=$t,rt=Bt,b+=16,A-=16;this.h[0]=Xt,this.h[1]=qt,this.h[2]=y,this.h[3]=R,this.h[4]=D,this.h[5]=O,this.h[6]=N,this.h[7]=W,this.h[8]=j,this.h[9]=rt},U.prototype.finish=function(_,b){var A=new Uint16Array(10),f,I,q,K;if(this.leftover){for(K=this.leftover,this.buffer[K++]=1;K<16;K++)this.buffer[K]=0;this.fin=1,this.blocks(this.buffer,0,16)}for(f=this.h[1]>>>13,this.h[1]&=8191,K=2;K<10;K++)this.h[K]+=f,f=this.h[K]>>>13,this.h[K]&=8191;for(this.h[0]+=f*5,f=this.h[0]>>>13,this.h[0]&=8191,this.h[1]+=f,f=this.h[1]>>>13,this.h[1]&=8191,this.h[2]+=f,A[0]=this.h[0]+5,f=A[0]>>>13,A[0]&=8191,K=1;K<10;K++)A[K]=this.h[K]+f,f=A[K]>>>13,A[K]&=8191;for(A[9]-=8192,I=(f^1)-1,K=0;K<10;K++)A[K]&=I;for(I=~I,K=0;K<10;K++)this.h[K]=this.h[K]&I|A[K];for(this.h[0]=(this.h[0]|this.h[1]<<13)&65535,this.h[1]=(this.h[1]>>>3|this.h[2]<<10)&65535,this.h[2]=(this.h[2]>>>6|this.h[3]<<7)&65535,this.h[3]=(this.h[3]>>>9|this.h[4]<<4)&65535,this.h[4]=(this.h[4]>>>12|this.h[5]<<1|this.h[6]<<14)&65535,this.h[5]=(this.h[6]>>>2|this.h[7]<<11)&65535,this.h[6]=(this.h[7]>>>5|this.h[8]<<8)&65535,this.h[7]=(this.h[8]>>>8|this.h[9]<<5)&65535,q=this.h[0]+this.pad[0],this.h[0]=q&65535,K=1;K<8;K++)q=(this.h[K]+this.pad[K]|0)+(q>>>16)|0,this.h[K]=q&65535;_[b+0]=this.h[0]>>>0&255,_[b+1]=this.h[0]>>>8&255,_[b+2]=this.h[1]>>>0&255,_[b+3]=this.h[1]>>>8&255,_[b+4]=this.h[2]>>>0&255,_[b+5]=this.h[2]>>>8&255,_[b+6]=this.h[3]>>>0&255,_[b+7]=this.h[3]>>>8&255,_[b+8]=this.h[4]>>>0&255,_[b+9]=this.h[4]>>>8&255,_[b+10]=this.h[5]>>>0&255,_[b+11]=this.h[5]>>>8&255,_[b+12]=this.h[6]>>>0&255,_[b+13]=this.h[6]>>>8&255,_[b+14]=this.h[7]>>>0&255,_[b+15]=this.h[7]>>>8&255},U.prototype.update=function(_,b,A){var f,I;if(this.leftover){for(I=16-this.leftover,I>A&&(I=A),f=0;f<I;f++)this.buffer[this.leftover+f]=_[b+f];if(A-=I,b+=I,this.leftover+=I,this.leftover<16)return;this.blocks(this.buffer,0,16),this.leftover=0}if(A>=16&&(I=A-A%16,this.blocks(_,b,I),b+=I,A-=I),A){for(f=0;f<A;f++)this.buffer[this.leftover+f]=_[b+f];this.leftover+=A}};function X(_,b,A,f,I,q){var K=new U(q);return K.update(A,f,I),K.finish(_,b),0}function Y(_,b,A,f,I,q){var K=new Uint8Array(16);return X(K,0,A,f,I,q),S(_,b,K,0)}function G(_,b,A,f,I){var q;if(A<32)return-1;for(k(_,0,b,0,A,f,I),X(_,16,_,32,A-32,_),q=0;q<16;q++)_[q]=0;return 0}function $(_,b,A,f,I){var q,K=new Uint8Array(32);if(A<32||(C(K,0,32,f,I),Y(b,16,b,32,A-32,K)!==0))return-1;for(k(_,0,b,0,A,f,I),q=0;q<32;q++)_[q]=0;return 0}function et(_,b){var A;for(A=0;A<16;A++)_[A]=b[A]|0}function lt(_){var b,A,f=1;for(b=0;b<16;b++)A=_[b]+f+65535,f=Math.floor(A/65536),_[b]=A-f*65536;_[0]+=f-1+37*(f-1)}function nt(_,b,A){for(var f,I=~(A-1),q=0;q<16;q++)f=I&(_[q]^b[q]),_[q]^=f,b[q]^=f}function ht(_,b){var A,f,I,q=t(),K=t();for(A=0;A<16;A++)K[A]=b[A];for(lt(K),lt(K),lt(K),f=0;f<2;f++){for(q[0]=K[0]-65517,A=1;A<15;A++)q[A]=K[A]-65535-(q[A-1]>>16&1),q[A-1]&=65535;q[15]=K[15]-32767-(q[14]>>16&1),I=q[15]>>16&1,q[14]&=65535,nt(K,q,1-I)}for(A=0;A<16;A++)_[2*A]=K[A]&255,_[2*A+1]=K[A]>>8}function st(_,b){var A=new Uint8Array(32),f=new Uint8Array(32);return ht(A,_),ht(f,b),g(A,0,f,0)}function pt(_){var b=new Uint8Array(32);return ht(b,_),b[0]&1}function Dt(_,b){var A;for(A=0;A<16;A++)_[A]=b[2*A]+(b[2*A+1]<<8);_[15]&=32767}function Nt(_,b,A){for(var f=0;f<16;f++)_[f]=b[f]+A[f]}function ce(_,b,A){for(var f=0;f<16;f++)_[f]=b[f]-A[f]}function Q(_,b,A){var f,I,q=0,K=0,dt=0,bt=0,Zt=0,It=0,Fe=0,zt=0,oe=0,re=0,ve=0,xe=0,ie=0,me=0,ue=0,kt=0,$t=0,Bt=0,Xt=0,qt=0,y=0,R=0,D=0,O=0,N=0,W=0,j=0,rt=0,ft=0,yt=0,St=0,B=A[0],xt=A[1],Ot=A[2],jt=A[3],Gt=A[4],Jt=A[5],ae=A[6],Ct=A[7],ye=A[8],ee=A[9],Ve=A[10],Te=A[11],en=A[12],Ke=A[13],nn=A[14],le=A[15];f=b[0],q+=f*B,K+=f*xt,dt+=f*Ot,bt+=f*jt,Zt+=f*Gt,It+=f*Jt,Fe+=f*ae,zt+=f*Ct,oe+=f*ye,re+=f*ee,ve+=f*Ve,xe+=f*Te,ie+=f*en,me+=f*Ke,ue+=f*nn,kt+=f*le,f=b[1],K+=f*B,dt+=f*xt,bt+=f*Ot,Zt+=f*jt,It+=f*Gt,Fe+=f*Jt,zt+=f*ae,oe+=f*Ct,re+=f*ye,ve+=f*ee,xe+=f*Ve,ie+=f*Te,me+=f*en,ue+=f*Ke,kt+=f*nn,$t+=f*le,f=b[2],dt+=f*B,bt+=f*xt,Zt+=f*Ot,It+=f*jt,Fe+=f*Gt,zt+=f*Jt,oe+=f*ae,re+=f*Ct,ve+=f*ye,xe+=f*ee,ie+=f*Ve,me+=f*Te,ue+=f*en,kt+=f*Ke,$t+=f*nn,Bt+=f*le,f=b[3],bt+=f*B,Zt+=f*xt,It+=f*Ot,Fe+=f*jt,zt+=f*Gt,oe+=f*Jt,re+=f*ae,ve+=f*Ct,xe+=f*ye,ie+=f*ee,me+=f*Ve,ue+=f*Te,kt+=f*en,$t+=f*Ke,Bt+=f*nn,Xt+=f*le,f=b[4],Zt+=f*B,It+=f*xt,Fe+=f*Ot,zt+=f*jt,oe+=f*Gt,re+=f*Jt,ve+=f*ae,xe+=f*Ct,ie+=f*ye,me+=f*ee,ue+=f*Ve,kt+=f*Te,$t+=f*en,Bt+=f*Ke,Xt+=f*nn,qt+=f*le,f=b[5],It+=f*B,Fe+=f*xt,zt+=f*Ot,oe+=f*jt,re+=f*Gt,ve+=f*Jt,xe+=f*ae,ie+=f*Ct,me+=f*ye,ue+=f*ee,kt+=f*Ve,$t+=f*Te,Bt+=f*en,Xt+=f*Ke,qt+=f*nn,y+=f*le,f=b[6],Fe+=f*B,zt+=f*xt,oe+=f*Ot,re+=f*jt,ve+=f*Gt,xe+=f*Jt,ie+=f*ae,me+=f*Ct,ue+=f*ye,kt+=f*ee,$t+=f*Ve,Bt+=f*Te,Xt+=f*en,qt+=f*Ke,y+=f*nn,R+=f*le,f=b[7],zt+=f*B,oe+=f*xt,re+=f*Ot,ve+=f*jt,xe+=f*Gt,ie+=f*Jt,me+=f*ae,ue+=f*Ct,kt+=f*ye,$t+=f*ee,Bt+=f*Ve,Xt+=f*Te,qt+=f*en,y+=f*Ke,R+=f*nn,D+=f*le,f=b[8],oe+=f*B,re+=f*xt,ve+=f*Ot,xe+=f*jt,ie+=f*Gt,me+=f*Jt,ue+=f*ae,kt+=f*Ct,$t+=f*ye,Bt+=f*ee,Xt+=f*Ve,qt+=f*Te,y+=f*en,R+=f*Ke,D+=f*nn,O+=f*le,f=b[9],re+=f*B,ve+=f*xt,xe+=f*Ot,ie+=f*jt,me+=f*Gt,ue+=f*Jt,kt+=f*ae,$t+=f*Ct,Bt+=f*ye,Xt+=f*ee,qt+=f*Ve,y+=f*Te,R+=f*en,D+=f*Ke,O+=f*nn,N+=f*le,f=b[10],ve+=f*B,xe+=f*xt,ie+=f*Ot,me+=f*jt,ue+=f*Gt,kt+=f*Jt,$t+=f*ae,Bt+=f*Ct,Xt+=f*ye,qt+=f*ee,y+=f*Ve,R+=f*Te,D+=f*en,O+=f*Ke,N+=f*nn,W+=f*le,f=b[11],xe+=f*B,ie+=f*xt,me+=f*Ot,ue+=f*jt,kt+=f*Gt,$t+=f*Jt,Bt+=f*ae,Xt+=f*Ct,qt+=f*ye,y+=f*ee,R+=f*Ve,D+=f*Te,O+=f*en,N+=f*Ke,W+=f*nn,j+=f*le,f=b[12],ie+=f*B,me+=f*xt,ue+=f*Ot,kt+=f*jt,$t+=f*Gt,Bt+=f*Jt,Xt+=f*ae,qt+=f*Ct,y+=f*ye,R+=f*ee,D+=f*Ve,O+=f*Te,N+=f*en,W+=f*Ke,j+=f*nn,rt+=f*le,f=b[13],me+=f*B,ue+=f*xt,kt+=f*Ot,$t+=f*jt,Bt+=f*Gt,Xt+=f*Jt,qt+=f*ae,y+=f*Ct,R+=f*ye,D+=f*ee,O+=f*Ve,N+=f*Te,W+=f*en,j+=f*Ke,rt+=f*nn,ft+=f*le,f=b[14],ue+=f*B,kt+=f*xt,$t+=f*Ot,Bt+=f*jt,Xt+=f*Gt,qt+=f*Jt,y+=f*ae,R+=f*Ct,D+=f*ye,O+=f*ee,N+=f*Ve,W+=f*Te,j+=f*en,rt+=f*Ke,ft+=f*nn,yt+=f*le,f=b[15],kt+=f*B,$t+=f*xt,Bt+=f*Ot,Xt+=f*jt,qt+=f*Gt,y+=f*Jt,R+=f*ae,D+=f*Ct,O+=f*ye,N+=f*ee,W+=f*Ve,j+=f*Te,rt+=f*en,ft+=f*Ke,yt+=f*nn,St+=f*le,q+=38*$t,K+=38*Bt,dt+=38*Xt,bt+=38*qt,Zt+=38*y,It+=38*R,Fe+=38*D,zt+=38*O,oe+=38*N,re+=38*W,ve+=38*j,xe+=38*rt,ie+=38*ft,me+=38*yt,ue+=38*St,I=1,f=q+I+65535,I=Math.floor(f/65536),q=f-I*65536,f=K+I+65535,I=Math.floor(f/65536),K=f-I*65536,f=dt+I+65535,I=Math.floor(f/65536),dt=f-I*65536,f=bt+I+65535,I=Math.floor(f/65536),bt=f-I*65536,f=Zt+I+65535,I=Math.floor(f/65536),Zt=f-I*65536,f=It+I+65535,I=Math.floor(f/65536),It=f-I*65536,f=Fe+I+65535,I=Math.floor(f/65536),Fe=f-I*65536,f=zt+I+65535,I=Math.floor(f/65536),zt=f-I*65536,f=oe+I+65535,I=Math.floor(f/65536),oe=f-I*65536,f=re+I+65535,I=Math.floor(f/65536),re=f-I*65536,f=ve+I+65535,I=Math.floor(f/65536),ve=f-I*65536,f=xe+I+65535,I=Math.floor(f/65536),xe=f-I*65536,f=ie+I+65535,I=Math.floor(f/65536),ie=f-I*65536,f=me+I+65535,I=Math.floor(f/65536),me=f-I*65536,f=ue+I+65535,I=Math.floor(f/65536),ue=f-I*65536,f=kt+I+65535,I=Math.floor(f/65536),kt=f-I*65536,q+=I-1+37*(I-1),I=1,f=q+I+65535,I=Math.floor(f/65536),q=f-I*65536,f=K+I+65535,I=Math.floor(f/65536),K=f-I*65536,f=dt+I+65535,I=Math.floor(f/65536),dt=f-I*65536,f=bt+I+65535,I=Math.floor(f/65536),bt=f-I*65536,f=Zt+I+65535,I=Math.floor(f/65536),Zt=f-I*65536,f=It+I+65535,I=Math.floor(f/65536),It=f-I*65536,f=Fe+I+65535,I=Math.floor(f/65536),Fe=f-I*65536,f=zt+I+65535,I=Math.floor(f/65536),zt=f-I*65536,f=oe+I+65535,I=Math.floor(f/65536),oe=f-I*65536,f=re+I+65535,I=Math.floor(f/65536),re=f-I*65536,f=ve+I+65535,I=Math.floor(f/65536),ve=f-I*65536,f=xe+I+65535,I=Math.floor(f/65536),xe=f-I*65536,f=ie+I+65535,I=Math.floor(f/65536),ie=f-I*65536,f=me+I+65535,I=Math.floor(f/65536),me=f-I*65536,f=ue+I+65535,I=Math.floor(f/65536),ue=f-I*65536,f=kt+I+65535,I=Math.floor(f/65536),kt=f-I*65536,q+=I-1+37*(I-1),_[0]=q,_[1]=K,_[2]=dt,_[3]=bt,_[4]=Zt,_[5]=It,_[6]=Fe,_[7]=zt,_[8]=oe,_[9]=re,_[10]=ve,_[11]=xe,_[12]=ie,_[13]=me,_[14]=ue,_[15]=kt}function Et(_,b){Q(_,b,b)}function Ht(_,b){var A=t(),f;for(f=0;f<16;f++)A[f]=b[f];for(f=253;f>=0;f--)Et(A,A),f!==2&&f!==4&&Q(A,A,b);for(f=0;f<16;f++)_[f]=A[f]}function Qt(_,b){var A=t(),f;for(f=0;f<16;f++)A[f]=b[f];for(f=250;f>=0;f--)Et(A,A),f!==1&&Q(A,A,b);for(f=0;f<16;f++)_[f]=A[f]}function Pt(_,b,A){var f=new Uint8Array(32),I=new Float64Array(80),q,K,dt=t(),bt=t(),Zt=t(),It=t(),Fe=t(),zt=t();for(K=0;K<31;K++)f[K]=b[K];for(f[31]=b[31]&127|64,f[0]&=248,Dt(I,A),K=0;K<16;K++)bt[K]=I[K],It[K]=dt[K]=Zt[K]=0;for(dt[0]=It[0]=1,K=254;K>=0;--K)q=f[K>>>3]>>>(K&7)&1,nt(dt,bt,q),nt(Zt,It,q),Nt(Fe,dt,Zt),ce(dt,dt,Zt),Nt(Zt,bt,It),ce(bt,bt,It),Et(It,Fe),Et(zt,dt),Q(dt,Zt,dt),Q(Zt,bt,Fe),Nt(Fe,dt,Zt),ce(dt,dt,Zt),Et(bt,dt),ce(Zt,It,zt),Q(dt,Zt,l),Nt(dt,dt,It),Q(Zt,Zt,dt),Q(dt,It,zt),Q(It,bt,I),Et(bt,Fe),nt(dt,bt,q),nt(Zt,It,q);for(K=0;K<16;K++)I[K+16]=dt[K],I[K+32]=Zt[K],I[K+48]=bt[K],I[K+64]=It[K];var oe=I.subarray(32),re=I.subarray(16);return Ht(oe,oe),Q(re,re,oe),ht(_,re),0}function pe(_,b){return Pt(_,b,s)}function rn(_,b){return e(b,32),pe(_,b)}function te(_,b,A){var f=new Uint8Array(32);return Pt(f,A,b),w(_,i,f,P)}var Ue=G,Ze=$;function Re(_,b,A,f,I,q){var K=new Uint8Array(32);return te(K,I,q),Ue(_,b,A,f,K)}function vn(_,b,A,f,I,q){var K=new Uint8Array(32);return te(K,I,q),Ze(_,b,A,f,K)}var $e=[1116352408,3609767458,1899447441,602891725,3049323471,3964484399,3921009573,2173295548,961987163,4081628472,1508970993,3053834265,2453635748,2937671579,2870763221,3664609560,3624381080,2734883394,310598401,1164996542,607225278,1323610764,1426881987,3590304994,1925078388,4068182383,2162078206,991336113,2614888103,633803317,3248222580,3479774868,3835390401,2666613458,4022224774,944711139,264347078,2341262773,604807628,2007800933,770255983,1495990901,1249150122,1856431235,1555081692,3175218132,1996064986,2198950837,2554220882,3999719339,2821834349,766784016,2952996808,2566594879,3210313671,3203337956,3336571891,1034457026,3584528711,2466948901,113926993,3758326383,338241895,168717936,666307205,1188179964,773529912,1546045734,1294757372,1522805485,1396182291,2643833823,1695183700,2343527390,1986661051,1014477480,2177026350,1206759142,2456956037,344077627,2730485921,1290863460,2820302411,3158454273,3259730800,3505952657,3345764771,106217008,3516065817,3606008344,3600352804,1432725776,4094571909,1467031594,275423344,851169720,430227734,3100823752,506948616,1363258195,659060556,3750685593,883997877,3785050280,958139571,3318307427,1322822218,3812723403,1537002063,2003034995,1747873779,3602036899,1955562222,1575990012,2024104815,1125592928,2227730452,2716904306,2361852424,442776044,2428436474,593698344,2756734187,3733110249,3204031479,2999351573,3329325298,3815920427,3391569614,3928383900,3515267271,566280711,3940187606,3454069534,4118630271,4000239992,116418474,1914138554,174292421,2731055270,289380356,3203993006,460393269,320620315,685471733,587496836,852142971,1086792851,1017036298,365543100,1126000580,2618297676,1288033470,3409855158,1501505948,4234509866,1607167915,987167468,1816402316,1246189591];function Wn(_,b,A,f){for(var I=new Int32Array(16),q=new Int32Array(16),K,dt,bt,Zt,It,Fe,zt,oe,re,ve,xe,ie,me,ue,kt,$t,Bt,Xt,qt,y,R,D,O,N,W,j,rt=_[0],ft=_[1],yt=_[2],St=_[3],B=_[4],xt=_[5],Ot=_[6],jt=_[7],Gt=b[0],Jt=b[1],ae=b[2],Ct=b[3],ye=b[4],ee=b[5],Ve=b[6],Te=b[7],en=0;f>=128;){for(qt=0;qt<16;qt++)y=8*qt+en,I[qt]=A[y+0]<<24|A[y+1]<<16|A[y+2]<<8|A[y+3],q[qt]=A[y+4]<<24|A[y+5]<<16|A[y+6]<<8|A[y+7];for(qt=0;qt<80;qt++)if(K=rt,dt=ft,bt=yt,Zt=St,It=B,Fe=xt,zt=Ot,oe=jt,re=Gt,ve=Jt,xe=ae,ie=Ct,me=ye,ue=ee,kt=Ve,$t=Te,R=jt,D=Te,O=D&65535,N=D>>>16,W=R&65535,j=R>>>16,R=(B>>>14|ye<<18)^(B>>>18|ye<<14)^(ye>>>9|B<<23),D=(ye>>>14|B<<18)^(ye>>>18|B<<14)^(B>>>9|ye<<23),O+=D&65535,N+=D>>>16,W+=R&65535,j+=R>>>16,R=B&xt^~B&Ot,D=ye&ee^~ye&Ve,O+=D&65535,N+=D>>>16,W+=R&65535,j+=R>>>16,R=$e[qt*2],D=$e[qt*2+1],O+=D&65535,N+=D>>>16,W+=R&65535,j+=R>>>16,R=I[qt%16],D=q[qt%16],O+=D&65535,N+=D>>>16,W+=R&65535,j+=R>>>16,N+=O>>>16,W+=N>>>16,j+=W>>>16,Bt=W&65535|j<<16,Xt=O&65535|N<<16,R=Bt,D=Xt,O=D&65535,N=D>>>16,W=R&65535,j=R>>>16,R=(rt>>>28|Gt<<4)^(Gt>>>2|rt<<30)^(Gt>>>7|rt<<25),D=(Gt>>>28|rt<<4)^(rt>>>2|Gt<<30)^(rt>>>7|Gt<<25),O+=D&65535,N+=D>>>16,W+=R&65535,j+=R>>>16,R=rt&ft^rt&yt^ft&yt,D=Gt&Jt^Gt&ae^Jt&ae,O+=D&65535,N+=D>>>16,W+=R&65535,j+=R>>>16,N+=O>>>16,W+=N>>>16,j+=W>>>16,oe=W&65535|j<<16,$t=O&65535|N<<16,R=Zt,D=ie,O=D&65535,N=D>>>16,W=R&65535,j=R>>>16,R=Bt,D=Xt,O+=D&65535,N+=D>>>16,W+=R&65535,j+=R>>>16,N+=O>>>16,W+=N>>>16,j+=W>>>16,Zt=W&65535|j<<16,ie=O&65535|N<<16,ft=K,yt=dt,St=bt,B=Zt,xt=It,Ot=Fe,jt=zt,rt=oe,Jt=re,ae=ve,Ct=xe,ye=ie,ee=me,Ve=ue,Te=kt,Gt=$t,qt%16===15)for(y=0;y<16;y++)R=I[y],D=q[y],O=D&65535,N=D>>>16,W=R&65535,j=R>>>16,R=I[(y+9)%16],D=q[(y+9)%16],O+=D&65535,N+=D>>>16,W+=R&65535,j+=R>>>16,Bt=I[(y+1)%16],Xt=q[(y+1)%16],R=(Bt>>>1|Xt<<31)^(Bt>>>8|Xt<<24)^Bt>>>7,D=(Xt>>>1|Bt<<31)^(Xt>>>8|Bt<<24)^(Xt>>>7|Bt<<25),O+=D&65535,N+=D>>>16,W+=R&65535,j+=R>>>16,Bt=I[(y+14)%16],Xt=q[(y+14)%16],R=(Bt>>>19|Xt<<13)^(Xt>>>29|Bt<<3)^Bt>>>6,D=(Xt>>>19|Bt<<13)^(Bt>>>29|Xt<<3)^(Xt>>>6|Bt<<26),O+=D&65535,N+=D>>>16,W+=R&65535,j+=R>>>16,N+=O>>>16,W+=N>>>16,j+=W>>>16,I[y]=W&65535|j<<16,q[y]=O&65535|N<<16;R=rt,D=Gt,O=D&65535,N=D>>>16,W=R&65535,j=R>>>16,R=_[0],D=b[0],O+=D&65535,N+=D>>>16,W+=R&65535,j+=R>>>16,N+=O>>>16,W+=N>>>16,j+=W>>>16,_[0]=rt=W&65535|j<<16,b[0]=Gt=O&65535|N<<16,R=ft,D=Jt,O=D&65535,N=D>>>16,W=R&65535,j=R>>>16,R=_[1],D=b[1],O+=D&65535,N+=D>>>16,W+=R&65535,j+=R>>>16,N+=O>>>16,W+=N>>>16,j+=W>>>16,_[1]=ft=W&65535|j<<16,b[1]=Jt=O&65535|N<<16,R=yt,D=ae,O=D&65535,N=D>>>16,W=R&65535,j=R>>>16,R=_[2],D=b[2],O+=D&65535,N+=D>>>16,W+=R&65535,j+=R>>>16,N+=O>>>16,W+=N>>>16,j+=W>>>16,_[2]=yt=W&65535|j<<16,b[2]=ae=O&65535|N<<16,R=St,D=Ct,O=D&65535,N=D>>>16,W=R&65535,j=R>>>16,R=_[3],D=b[3],O+=D&65535,N+=D>>>16,W+=R&65535,j+=R>>>16,N+=O>>>16,W+=N>>>16,j+=W>>>16,_[3]=St=W&65535|j<<16,b[3]=Ct=O&65535|N<<16,R=B,D=ye,O=D&65535,N=D>>>16,W=R&65535,j=R>>>16,R=_[4],D=b[4],O+=D&65535,N+=D>>>16,W+=R&65535,j+=R>>>16,N+=O>>>16,W+=N>>>16,j+=W>>>16,_[4]=B=W&65535|j<<16,b[4]=ye=O&65535|N<<16,R=xt,D=ee,O=D&65535,N=D>>>16,W=R&65535,j=R>>>16,R=_[5],D=b[5],O+=D&65535,N+=D>>>16,W+=R&65535,j+=R>>>16,N+=O>>>16,W+=N>>>16,j+=W>>>16,_[5]=xt=W&65535|j<<16,b[5]=ee=O&65535|N<<16,R=Ot,D=Ve,O=D&65535,N=D>>>16,W=R&65535,j=R>>>16,R=_[6],D=b[6],O+=D&65535,N+=D>>>16,W+=R&65535,j+=R>>>16,N+=O>>>16,W+=N>>>16,j+=W>>>16,_[6]=Ot=W&65535|j<<16,b[6]=Ve=O&65535|N<<16,R=jt,D=Te,O=D&65535,N=D>>>16,W=R&65535,j=R>>>16,R=_[7],D=b[7],O+=D&65535,N+=D>>>16,W+=R&65535,j+=R>>>16,N+=O>>>16,W+=N>>>16,j+=W>>>16,_[7]=jt=W&65535|j<<16,b[7]=Te=O&65535|N<<16,en+=128,f-=128}return f}function Be(_,b,A){var f=new Int32Array(8),I=new Int32Array(8),q=new Uint8Array(256),K,dt=A;for(f[0]=1779033703,f[1]=3144134277,f[2]=1013904242,f[3]=2773480762,f[4]=1359893119,f[5]=2600822924,f[6]=528734635,f[7]=1541459225,I[0]=4089235720,I[1]=2227873595,I[2]=4271175723,I[3]=1595750129,I[4]=2917565137,I[5]=725511199,I[6]=4215389547,I[7]=327033209,Wn(f,I,b,A),A%=128,K=0;K<A;K++)q[K]=b[dt-A+K];for(q[A]=128,A=256-128*(A<112?1:0),q[A-9]=0,m(q,A-8,dt/536870912|0,dt<<3),Wn(f,I,q,A),K=0;K<8;K++)m(_,8*K,f[K],I[K]);return 0}function Bn(_,b){var A=t(),f=t(),I=t(),q=t(),K=t(),dt=t(),bt=t(),Zt=t(),It=t();ce(A,_[1],_[0]),ce(It,b[1],b[0]),Q(A,A,It),Nt(f,_[0],_[1]),Nt(It,b[0],b[1]),Q(f,f,It),Q(I,_[3],b[3]),Q(I,I,c),Q(q,_[2],b[2]),Nt(q,q,q),ce(K,f,A),ce(dt,q,I),Nt(bt,q,I),Nt(Zt,f,A),Q(_[0],K,dt),Q(_[1],Zt,bt),Q(_[2],bt,dt),Q(_[3],K,Zt)}function mn(_,b,A){var f;for(f=0;f<4;f++)nt(_[f],b[f],A)}function In(_,b){var A=t(),f=t(),I=t();Ht(I,b[2]),Q(A,b[0],I),Q(f,b[1],I),ht(_,f),_[31]^=pt(A)<<7}function On(_,b,A){var f,I;for(et(_[0],r),et(_[1],a),et(_[2],a),et(_[3],r),I=255;I>=0;--I)f=A[I/8|0]>>(I&7)&1,mn(_,b,f),Bn(b,_),Bn(_,_),mn(_,b,f)}function Pn(_,b){var A=[t(),t(),t(),t()];et(A[0],h),et(A[1],d),et(A[2],a),Q(A[3],h,d),On(_,A,b)}function H(_,b,A){var f=new Uint8Array(64),I=[t(),t(),t(),t()],q;for(A||e(b,32),Be(f,b,32),f[0]&=248,f[31]&=127,f[31]|=64,Pn(I,f),In(_,I),q=0;q<32;q++)b[q+32]=_[q];return 0}var Ln=new Float64Array([237,211,245,92,26,99,18,88,214,156,247,162,222,249,222,20,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,16]);function He(_,b){var A,f,I,q;for(f=63;f>=32;--f){for(A=0,I=f-32,q=f-12;I<q;++I)b[I]+=A-16*b[f]*Ln[I-(f-32)],A=Math.floor((b[I]+128)/256),b[I]-=A*256;b[I]+=A,b[f]=0}for(A=0,I=0;I<32;I++)b[I]+=A-(b[31]>>4)*Ln[I],A=b[I]>>8,b[I]&=255;for(I=0;I<32;I++)b[I]-=A*Ln[I];for(f=0;f<32;f++)b[f+1]+=b[f]>>8,_[f]=b[f]&255}function We(_){var b=new Float64Array(64),A;for(A=0;A<64;A++)b[A]=_[A];for(A=0;A<64;A++)_[A]=0;He(_,b)}function Rt(_,b,A,f){var I=new Uint8Array(64),q=new Uint8Array(64),K=new Uint8Array(64),dt,bt,Zt=new Float64Array(64),It=[t(),t(),t(),t()];Be(I,f,32),I[0]&=248,I[31]&=127,I[31]|=64;var Fe=A+64;for(dt=0;dt<A;dt++)_[64+dt]=b[dt];for(dt=0;dt<32;dt++)_[32+dt]=I[32+dt];for(Be(K,_.subarray(32),A+32),We(K),Pn(It,K),In(_,It),dt=32;dt<64;dt++)_[dt]=f[dt];for(Be(q,_,A+64),We(q),dt=0;dt<64;dt++)Zt[dt]=0;for(dt=0;dt<32;dt++)Zt[dt]=K[dt];for(dt=0;dt<32;dt++)for(bt=0;bt<32;bt++)Zt[dt+bt]+=q[dt]*I[bt];return He(_.subarray(32),Zt),Fe}function fn(_,b){var A=t(),f=t(),I=t(),q=t(),K=t(),dt=t(),bt=t();return et(_[2],a),Dt(_[1],b),Et(I,_[1]),Q(q,I,o),ce(I,I,_[2]),Nt(q,_[2],q),Et(K,q),Et(dt,K),Q(bt,dt,K),Q(A,bt,I),Q(A,A,q),Qt(A,A),Q(A,A,I),Q(A,A,q),Q(A,A,q),Q(_[0],A,q),Et(f,_[0]),Q(f,f,q),st(f,I)&&Q(_[0],_[0],u),Et(f,_[0]),Q(f,f,q),st(f,I)?-1:(pt(_[0])===b[31]>>7&&ce(_[0],r,_[0]),Q(_[3],_[0],_[1]),0)}function ne(_,b,A,f){var I,q=new Uint8Array(32),K=new Uint8Array(64),dt=[t(),t(),t(),t()],bt=[t(),t(),t(),t()];if(A<64||fn(bt,f))return-1;for(I=0;I<A;I++)_[I]=b[I];for(I=0;I<32;I++)_[I+32]=f[I];if(Be(K,_,A),We(K),On(dt,bt,K),Pn(bt,b.subarray(32)),Bn(dt,bt),In(q,dt),A-=64,g(b,0,q,0)){for(I=0;I<A;I++)_[I]=0;return-1}for(I=0;I<A;I++)_[I]=b[I+64];return A}var he=32,L=24,T=32,J=16,gt=32,ct=32,At=32,Tt=32,at=32,ot=L,wt=T,Wt=J,z=64,it=32,mt=64,Mt=32,Ft=64;n.lowlevel={crypto_core_hsalsa20:w,crypto_stream_xor:k,crypto_stream:C,crypto_stream_salsa20_xor:E,crypto_stream_salsa20:v,crypto_onetimeauth:X,crypto_onetimeauth_verify:Y,crypto_verify_16:S,crypto_verify_32:g,crypto_secretbox:G,crypto_secretbox_open:$,crypto_scalarmult:Pt,crypto_scalarmult_base:pe,crypto_box_beforenm:te,crypto_box_afternm:Ue,crypto_box:Re,crypto_box_open:vn,crypto_box_keypair:rn,crypto_hash:Be,crypto_sign:Rt,crypto_sign_keypair:H,crypto_sign_open:ne,crypto_secretbox_KEYBYTES:he,crypto_secretbox_NONCEBYTES:L,crypto_secretbox_ZEROBYTES:T,crypto_secretbox_BOXZEROBYTES:J,crypto_scalarmult_BYTES:gt,crypto_scalarmult_SCALARBYTES:ct,crypto_box_PUBLICKEYBYTES:At,crypto_box_SECRETKEYBYTES:Tt,crypto_box_BEFORENMBYTES:at,crypto_box_NONCEBYTES:ot,crypto_box_ZEROBYTES:wt,crypto_box_BOXZEROBYTES:Wt,crypto_sign_BYTES:z,crypto_sign_PUBLICKEYBYTES:it,crypto_sign_SECRETKEYBYTES:mt,crypto_sign_SEEDBYTES:Mt,crypto_hash_BYTES:Ft,gf:t,D:o,L:Ln,pack25519:ht,unpack25519:Dt,M:Q,A:Nt,S:Et,Z:ce,pow2523:Qt,add:Bn,set25519:et,modL:He,scalarmult:On,scalarbase:Pn};function Lt(_,b){if(_.length!==he)throw new Error("bad key size");if(b.length!==L)throw new Error("bad nonce size")}function se(_,b){if(_.length!==At)throw new Error("bad public key size");if(b.length!==Tt)throw new Error("bad secret key size")}function ut(){for(var _=0;_<arguments.length;_++)if(!(arguments[_]instanceof Uint8Array))throw new TypeError("unexpected type, use Uint8Array")}function Se(_){for(var b=0;b<_.length;b++)_[b]=0}n.randomBytes=function(_){var b=new Uint8Array(_);return e(b,_),b},n.secretbox=function(_,b,A){ut(_,b,A),Lt(A,b);for(var f=new Uint8Array(T+_.length),I=new Uint8Array(f.length),q=0;q<_.length;q++)f[q+T]=_[q];return G(I,f,f.length,b,A),I.subarray(J)},n.secretbox.open=function(_,b,A){ut(_,b,A),Lt(A,b);for(var f=new Uint8Array(J+_.length),I=new Uint8Array(f.length),q=0;q<_.length;q++)f[q+J]=_[q];return f.length<32||$(I,f,f.length,b,A)!==0?null:I.subarray(T)},n.secretbox.keyLength=he,n.secretbox.nonceLength=L,n.secretbox.overheadLength=J,n.scalarMult=function(_,b){if(ut(_,b),_.length!==ct)throw new Error("bad n size");if(b.length!==gt)throw new Error("bad p size");var A=new Uint8Array(gt);return Pt(A,_,b),A},n.scalarMult.base=function(_){if(ut(_),_.length!==ct)throw new Error("bad n size");var b=new Uint8Array(gt);return pe(b,_),b},n.scalarMult.scalarLength=ct,n.scalarMult.groupElementLength=gt,n.box=function(_,b,A,f){var I=n.box.before(A,f);return n.secretbox(_,b,I)},n.box.before=function(_,b){ut(_,b),se(_,b);var A=new Uint8Array(at);return te(A,_,b),A},n.box.after=n.secretbox,n.box.open=function(_,b,A,f){var I=n.box.before(A,f);return n.secretbox.open(_,b,I)},n.box.open.after=n.secretbox.open,n.box.keyPair=function(){var _=new Uint8Array(At),b=new Uint8Array(Tt);return rn(_,b),{publicKey:_,secretKey:b}},n.box.keyPair.fromSecretKey=function(_){if(ut(_),_.length!==Tt)throw new Error("bad secret key size");var b=new Uint8Array(At);return pe(b,_),{publicKey:b,secretKey:new Uint8Array(_)}},n.box.publicKeyLength=At,n.box.secretKeyLength=Tt,n.box.sharedKeyLength=at,n.box.nonceLength=ot,n.box.overheadLength=n.secretbox.overheadLength,n.sign=function(_,b){if(ut(_,b),b.length!==mt)throw new Error("bad secret key size");var A=new Uint8Array(z+_.length);return Rt(A,_,_.length,b),A},n.sign.open=function(_,b){if(ut(_,b),b.length!==it)throw new Error("bad public key size");var A=new Uint8Array(_.length),f=ne(A,_,_.length,b);if(f<0)return null;for(var I=new Uint8Array(f),q=0;q<I.length;q++)I[q]=A[q];return I},n.sign.detached=function(_,b){for(var A=n.sign(_,b),f=new Uint8Array(z),I=0;I<f.length;I++)f[I]=A[I];return f},n.sign.detached.verify=function(_,b,A){if(ut(_,b,A),b.length!==z)throw new Error("bad signature size");if(A.length!==it)throw new Error("bad public key size");var f=new Uint8Array(z+_.length),I=new Uint8Array(z+_.length),q;for(q=0;q<z;q++)f[q]=b[q];for(q=0;q<_.length;q++)f[q+z]=_[q];return ne(I,f,f.length,A)>=0},n.sign.keyPair=function(){var _=new Uint8Array(it),b=new Uint8Array(mt);return H(_,b),{publicKey:_,secretKey:b}},n.sign.keyPair.fromSecretKey=function(_){if(ut(_),_.length!==mt)throw new Error("bad secret key size");for(var b=new Uint8Array(it),A=0;A<b.length;A++)b[A]=_[32+A];return{publicKey:b,secretKey:new Uint8Array(_)}},n.sign.keyPair.fromSeed=function(_){if(ut(_),_.length!==Mt)throw new Error("bad seed size");for(var b=new Uint8Array(it),A=new Uint8Array(mt),f=0;f<32;f++)A[f]=_[f];return H(b,A,!0),{publicKey:b,secretKey:A}},n.sign.publicKeyLength=it,n.sign.secretKeyLength=mt,n.sign.seedLength=Mt,n.sign.signatureLength=z,n.hash=function(_){ut(_);var b=new Uint8Array(Ft);return Be(b,_,_.length),b},n.hash.hashLength=Ft,n.verify=function(_,b){return ut(_,b),_.length===0||b.length===0||_.length!==b.length?!1:p(_,0,b,0,_.length)===0},n.setPRNG=function(_){e=_},(function(){var _=typeof self<"u"?self.crypto||self.msCrypto:null;if(_&&_.getRandomValues){var b=65536;n.setPRNG(function(A,f){var I,q=new Uint8Array(f);for(I=0;I<f;I+=b)_.getRandomValues(q.subarray(I,I+Math.min(f-I,b)));for(I=0;I<f;I++)A[I]=q[I];Se(q)})}else typeof Md<"u"&&(_=$m(),_&&_.randomBytes&&n.setPRNG(function(A,f){var I,q=_.randomBytes(f);for(I=0;I<f;I++)A[I]=q[I];Se(q)}))})()})(typeof bh<"u"&&bh.exports?bh.exports:self.nacl=self.nacl||{})});var np=0,Au=1,ip=2;var vr=1,sp=2,ia=3,Ks=0,Cn=1,qi=2,yr=0,sa=1,lo=2,Eu=3,Tu=4,rp=5;var Mr=100,ap=101,op=102,lp=103,cp=104,hp=200,up=201,fp=202,dp=203,wu=204,Cu=205,pp=206,mp=207,gp=208,xp=209,_p=210,vp=211,yp=212,Mp=213,bp=214,Tl=0,wl=1,Cl=2,Jr=3,Rl=4,Fl=5,Il=6,Pl=7,Ru=0,Sp=1,Ap=2,Zi=0,Fu=1,Iu=2,Pu=3,Lu=4,Du=5,Nu=6,br=7;var Uu=300,vs=301,js=302,co=303,ho=304,Ll=1e3,ki=1001,Dl=1002,on=1003,uc=1004;var Bu=1005;var Xn=1006,Ep=1007;var Sr=1008;var jn=1009,Ou=1010,zu=1011,ra=1012,fc=1013,Fi=1014,qn=1015,Ii=1016,dc=1017,pc=1018,Ar=1020,ku=35902,Vu=35899,Gu=1021,Hu=1022,Pi=1023,Hi=1026,Ji=1027,mc=1028,gc=1029,Qs=1030,xc=1031;var _c=1033,uo=33776,fo=33777,po=33778,mo=33779,vc=35840,yc=35841,Mc=35842,bc=35843,Sc=36196,Ac=37492,Ec=37496,Tc=37488,wc=37489,go=37490,Cc=37491,Rc=37808,Fc=37809,Ic=37810,Pc=37811,Lc=37812,Dc=37813,Nc=37814,Uc=37815,Bc=37816,Oc=37817,zc=37818,kc=37819,Vc=37820,Gc=37821,Hc=36492,Wc=36494,Xc=36495,Yc=36283,qc=36284,xo=36285,Zc=36286;var Va=2300,Nl=2301,Al=2302,gu=2303,xu=2400,_u=2401,vu=2402;var Tp=3200;var Jc=0,wp=1,ys="",si="srgb",Ga="srgb-linear",Ha="linear",Ge="srgb";var El=7680;var Cp=519,Rp=512,Fp=513,Ip=514,Wu=515,Pp=516,Lp=517,Xu=518,Yu=519,Dp=35044;var qu="300 es",gi=2e3,$r=2001;function L0(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}var D0={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(D0.Float16Array=Float16Array);function N0(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Wa(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Np(){let n=Wa("canvas");return n.style.display="block",n}var Sd={},Kr=null;function Zu(...n){let t="THREE."+n.shift();Kr?Kr("log",t,...n):console.log(t,...n)}function Up(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function de(...n){n=Up(n);let t="THREE."+n.shift();if(Kr)Kr("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function fe(...n){n=Up(n);let t="THREE."+n.shift();if(Kr)Kr("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function Vi(...n){let t=n.join(" ");t in Sd||(Sd[t]=!0,de(...n))}function Bp(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var Op={[Tl]:Tl,[Cl]:Il,[Rl]:Rl,[Jr]:Fl,[wl]:wl,[Il]:Cl,[Pl]:Pl,[Fl]:Jr},Wi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},zn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Hh=Math.PI/180,Ul=180/Math.PI;function _o(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(zn[n&255]+zn[n>>8&255]+zn[n>>16&255]+zn[n>>24&255]+"-"+zn[t&255]+zn[t>>8&255]+"-"+zn[t>>16&15|64]+zn[t>>24&255]+"-"+zn[e&63|128]+zn[e>>8&255]+"-"+zn[e>>16&255]+zn[e>>24&255]+zn[i&255]+zn[i>>8&255]+zn[i>>16&255]+zn[i>>24&255]).toLowerCase()}function we(n,t,e){return Math.max(t,Math.min(e,n))}function U0(n,t){return(n%t+t)%t}function Wh(n,t,e){return(1-e)*n+e*t}function $c(n){return Math.pow(2,Math.floor(Math.log2(n)))}function Ju(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function B0(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=Ju(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function O0(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=Ju(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var ef=class ef{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=we(this.x,t.x,e.x),this.y=we(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=we(this.x,t,e),this.y=we(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(we(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(we(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};ef.prototype.isVector2=!0;var Yt=ef,Mn=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,l){let o=i[s+0],c=i[s+1],h=i[s+2],d=i[s+3],u=r[a+0],m=r[a+1],p=r[a+2],S=r[a+3];if(d!==S||o!==u||c!==m||h!==p){let g=o*u+c*m+h*p+d*S;g<0&&(u=-u,m=-m,p=-p,S=-S,g=-g);let x=1-l;if(g<.9995){let M=Math.acos(g),F=Math.sin(M);x=Math.sin(x*M)/F,l=Math.sin(l*M)/F,o=o*x+u*l,c=c*x+m*l,h=h*x+p*l,d=d*x+S*l}else{o=o*x+u*l,c=c*x+m*l,h=h*x+p*l,d=d*x+S*l;let M=1/Math.sqrt(o*o+c*c+h*h+d*d);o*=M,c*=M,h*=M,d*=M}}t[e]=o,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,i,s,r,a){let l=i[s],o=i[s+1],c=i[s+2],h=i[s+3],d=r[a],u=r[a+1],m=r[a+2],p=r[a+3];return t[e]=l*p+h*d+o*m-c*u,t[e+1]=o*p+h*u+c*d-l*m,t[e+2]=c*p+h*m+l*u-o*d,t[e+3]=h*p-l*d-o*u-c*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,l=Math.cos,o=Math.sin,c=l(i/2),h=l(s/2),d=l(r/2),u=o(i/2),m=o(s/2),p=o(r/2);switch(a){case"XYZ":this._x=u*h*d+c*m*p,this._y=c*m*d-u*h*p,this._z=c*h*p+u*m*d,this._w=c*h*d-u*m*p;break;case"YXZ":this._x=u*h*d+c*m*p,this._y=c*m*d-u*h*p,this._z=c*h*p-u*m*d,this._w=c*h*d+u*m*p;break;case"ZXY":this._x=u*h*d-c*m*p,this._y=c*m*d+u*h*p,this._z=c*h*p+u*m*d,this._w=c*h*d-u*m*p;break;case"ZYX":this._x=u*h*d-c*m*p,this._y=c*m*d+u*h*p,this._z=c*h*p-u*m*d,this._w=c*h*d+u*m*p;break;case"YZX":this._x=u*h*d+c*m*p,this._y=c*m*d+u*h*p,this._z=c*h*p-u*m*d,this._w=c*h*d-u*m*p;break;case"XZY":this._x=u*h*d-c*m*p,this._y=c*m*d-u*h*p,this._z=c*h*p+u*m*d,this._w=c*h*d+u*m*p;break;default:de("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],l=e[5],o=e[9],c=e[2],h=e[6],d=e[10],u=i+l+d;if(u>0){let m=.5/Math.sqrt(u+1);this._w=.25/m,this._x=(h-o)*m,this._y=(r-c)*m,this._z=(a-s)*m}else if(i>l&&i>d){let m=2*Math.sqrt(1+i-l-d);this._w=(h-o)/m,this._x=.25*m,this._y=(s+a)/m,this._z=(r+c)/m}else if(l>d){let m=2*Math.sqrt(1+l-i-d);this._w=(r-c)/m,this._x=(s+a)/m,this._y=.25*m,this._z=(o+h)/m}else{let m=2*Math.sqrt(1+d-i-l);this._w=(a-s)/m,this._x=(r+c)/m,this._y=(o+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(we(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,l=e._x,o=e._y,c=e._z,h=e._w;return this._x=i*h+a*l+s*c-r*o,this._y=s*h+a*o+r*l-i*c,this._z=r*h+a*c+i*o-s*l,this._w=a*h-i*l-s*o-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,l=this.dot(t);l<0&&(i=-i,s=-s,r=-r,a=-a,l=-l);let o=1-e;if(l<.9995){let c=Math.acos(l),h=Math.sin(c);o=Math.sin(o*c)/h,e=Math.sin(e*c)/h,this._x=this._x*o+i*e,this._y=this._y*o+s*e,this._z=this._z*o+r*e,this._w=this._w*o+a*e,this._onChangeCallback()}else this._x=this._x*o+i*e,this._y=this._y*o+s*e,this._z=this._z*o+r*e,this._w=this._w*o+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},nf=class nf{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ad.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ad.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,l=t.z,o=t.w,c=2*(a*s-l*i),h=2*(l*e-r*s),d=2*(r*i-a*e);return this.x=e+o*c+a*d-l*h,this.y=i+o*h+l*c-r*d,this.z=s+o*d+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=we(this.x,t.x,e.x),this.y=we(this.y,t.y,e.y),this.z=we(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=we(this.x,t,e),this.y=we(this.y,t,e),this.z=we(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(we(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,l=e.y,o=e.z;return this.x=s*o-r*l,this.y=r*a-i*o,this.z=i*l-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Xh.copy(this).projectOnVector(t),this.sub(Xh)}reflect(t){return this.sub(Xh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(we(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};nf.prototype.isVector3=!0;var V=nf,Xh=new V,Ad=new Mn,sf=class sf{constructor(t,e,i,s,r,a,l,o,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,l,o,c)}set(t,e,i,s,r,a,l,o,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=l,h[3]=e,h[4]=r,h[5]=o,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],l=i[3],o=i[6],c=i[1],h=i[4],d=i[7],u=i[2],m=i[5],p=i[8],S=s[0],g=s[3],x=s[6],M=s[1],F=s[4],w=s[7],P=s[2],E=s[5],v=s[8];return r[0]=a*S+l*M+o*P,r[3]=a*g+l*F+o*E,r[6]=a*x+l*w+o*v,r[1]=c*S+h*M+d*P,r[4]=c*g+h*F+d*E,r[7]=c*x+h*w+d*v,r[2]=u*S+m*M+p*P,r[5]=u*g+m*F+p*E,r[8]=u*x+m*w+p*v,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],l=t[5],o=t[6],c=t[7],h=t[8];return e*a*h-e*l*c-i*r*h+i*l*o+s*r*c-s*a*o}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],l=t[5],o=t[6],c=t[7],h=t[8],d=h*a-l*c,u=l*o-h*r,m=c*r-a*o,p=e*d+i*u+s*m;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let S=1/p;return t[0]=d*S,t[1]=(s*c-h*i)*S,t[2]=(l*i-s*a)*S,t[3]=u*S,t[4]=(h*e-s*o)*S,t[5]=(s*r-l*e)*S,t[6]=m*S,t[7]=(i*o-c*e)*S,t[8]=(a*e-i*r)*S,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,l){let o=Math.cos(r),c=Math.sin(r);return this.set(i*o,i*c,-i*(o*a+c*l)+a+t,-s*c,s*o,-s*(-c*a+o*l)+l+e,0,0,1),this}scale(t,e){return Vi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Yh.makeScale(t,e)),this}rotate(t){return Vi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Yh.makeRotation(-t)),this}translate(t,e){return Vi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Yh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};sf.prototype.isMatrix3=!0;var _e=sf,Yh=new _e,Ed=new _e().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Td=new _e().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function z0(){let n={enabled:!0,workingColorSpace:Ga,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Ge&&(s.r=fs(s.r),s.g=fs(s.g),s.b=fs(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ge&&(s.r=Zr(s.r),s.g=Zr(s.g),s.b=Zr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ys?Ha:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Ga]:{primaries:t,whitePoint:i,transfer:Ha,toXYZ:Ed,fromXYZ:Td,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:si},outputColorSpaceConfig:{drawingBufferColorSpace:si}},[si]:{primaries:t,whitePoint:i,transfer:Ge,toXYZ:Ed,fromXYZ:Td,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:si}}}),n}var Ie=z0();function fs(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Zr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Dr,Bl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Dr===void 0&&(Dr=Wa("canvas")),Dr.width=t.width,Dr.height=t.height;let s=Dr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Dr}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Wa("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=fs(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(fs(e[i]/255)*255):e[i]=fs(e[i]);return{data:e,width:t.width,height:t.height}}else return de("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},k0=0,jr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:k0++}),this.uuid=_o(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,l=s.length;a<l;a++)s[a].isDataTexture?r.push(qh(s[a].image)):r.push(qh(s[a]))}else r=qh(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function qh(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Bl.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(de("Texture: Unable to serialize Texture."),{})}var V0=0,Zh=new V,$n=class n extends Wi{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=ki,s=ki,r=Xn,a=Sr,l=Pi,o=jn,c=n.DEFAULT_ANISOTROPY,h=ys){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:V0++}),this.uuid=_o(),this.name="",this.source=new jr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=l,this.internalFormat=null,this.type=o,this.offset=new Yt(0,0),this.repeat=new Yt(1,1),this.center=new Yt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new _e,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Zh).x}get height(){return this.source.getSize(Zh).y}get depth(){return this.source.getSize(Zh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){de(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){de(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Uu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ll:t.x=t.x-Math.floor(t.x);break;case ki:t.x=t.x<0?0:1;break;case Dl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ll:t.y=t.y-Math.floor(t.y);break;case ki:t.y=t.y<0?0:1;break;case Dl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};$n.DEFAULT_IMAGE=null;$n.DEFAULT_MAPPING=Uu;$n.DEFAULT_ANISOTROPY=1;var rf=class rf{constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=we(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,o=t.elements,c=o[0],h=o[4],d=o[8],u=o[1],m=o[5],p=o[9],S=o[2],g=o[6],x=o[10];if(Math.abs(h-u)<.01&&Math.abs(d-S)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+S)<.1&&Math.abs(p+g)<.1&&Math.abs(c+m+x-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let F=(c+1)/2,w=(m+1)/2,P=(x+1)/2,E=(h+u)/4,v=(d+S)/4,C=(p+g)/4;return F>w&&F>P?F<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(F),s=E/i,r=v/i):w>P?w<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(w),i=E/s,r=C/s):P<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(P),i=v/r,s=C/r),this.set(i,s,r,e),this}let M=Math.sqrt((g-p)*(g-p)+(d-S)*(d-S)+(u-h)*(u-h));return Math.abs(M)<.001&&(M=1),this.x=(g-p)/M,this.y=(d-S)/M,this.z=(u-h)/M,this.w=Math.acos((c+m+x-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=we(this.x,t.x,e.x),this.y=we(this.y,t.y,e.y),this.z=we(this.z,t.z,e.z),this.w=we(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=we(this.x,t,e),this.y=we(this.y,t,e),this.z=we(this.z,t,e),this.w=we(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(we(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};rf.prototype.isVector4=!0;var Xe=rf,Ol=class extends Wi{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Xn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Xe(0,0,t,e),this.scissorTest=!1,this.viewport=new Xe(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new $n({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Xn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){let l=this.textures[r],o=l.images?l.images[0]:l.image;o.width=t,o.height=e,o.depth=i,l.isData3DTexture!==!0&&(l.isArrayTexture=o.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new jr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},ri=class extends Ol{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Xa=class extends $n{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=on,this.minFilter=on,this.wrapR=ki,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var zl=class extends $n{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=on,this.minFilter=on,this.wrapR=ki,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var hc=class hc{constructor(t,e,i,s,r,a,l,o,c,h,d,u,m,p,S,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,l,o,c,h,d,u,m,p,S,g)}set(t,e,i,s,r,a,l,o,c,h,d,u,m,p,S,g){let x=this.elements;return x[0]=t,x[4]=e,x[8]=i,x[12]=s,x[1]=r,x[5]=a,x[9]=l,x[13]=o,x[2]=c,x[6]=h,x[10]=d,x[14]=u,x[3]=m,x[7]=p,x[11]=S,x[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new hc().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/Nr.setFromMatrixColumn(t,0).length(),r=1/Nr.setFromMatrixColumn(t,1).length(),a=1/Nr.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),l=Math.sin(i),o=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let u=a*h,m=a*d,p=l*h,S=l*d;e[0]=o*h,e[4]=-o*d,e[8]=c,e[1]=m+p*c,e[5]=u-S*c,e[9]=-l*o,e[2]=S-u*c,e[6]=p+m*c,e[10]=a*o}else if(t.order==="YXZ"){let u=o*h,m=o*d,p=c*h,S=c*d;e[0]=u+S*l,e[4]=p*l-m,e[8]=a*c,e[1]=a*d,e[5]=a*h,e[9]=-l,e[2]=m*l-p,e[6]=S+u*l,e[10]=a*o}else if(t.order==="ZXY"){let u=o*h,m=o*d,p=c*h,S=c*d;e[0]=u-S*l,e[4]=-a*d,e[8]=p+m*l,e[1]=m+p*l,e[5]=a*h,e[9]=S-u*l,e[2]=-a*c,e[6]=l,e[10]=a*o}else if(t.order==="ZYX"){let u=a*h,m=a*d,p=l*h,S=l*d;e[0]=o*h,e[4]=p*c-m,e[8]=u*c+S,e[1]=o*d,e[5]=S*c+u,e[9]=m*c-p,e[2]=-c,e[6]=l*o,e[10]=a*o}else if(t.order==="YZX"){let u=a*o,m=a*c,p=l*o,S=l*c;e[0]=o*h,e[4]=S-u*d,e[8]=p*d+m,e[1]=d,e[5]=a*h,e[9]=-l*h,e[2]=-c*h,e[6]=m*d+p,e[10]=u-S*d}else if(t.order==="XZY"){let u=a*o,m=a*c,p=l*o,S=l*c;e[0]=o*h,e[4]=-d,e[8]=c*h,e[1]=u*d+S,e[5]=a*h,e[9]=m*d-p,e[2]=p*d-m,e[6]=l*h,e[10]=S*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(G0,t,H0)}lookAt(t,e,i){let s=this.elements;return ni.subVectors(t,e),ni.lengthSq()===0&&(ni.z=1),ni.normalize(),Os.crossVectors(i,ni),Os.lengthSq()===0&&(Math.abs(i.z)===1?ni.x+=1e-4:ni.z+=1e-4,ni.normalize(),Os.crossVectors(i,ni)),Os.normalize(),$o.crossVectors(ni,Os),s[0]=Os.x,s[4]=$o.x,s[8]=ni.x,s[1]=Os.y,s[5]=$o.y,s[9]=ni.y,s[2]=Os.z,s[6]=$o.z,s[10]=ni.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],l=i[4],o=i[8],c=i[12],h=i[1],d=i[5],u=i[9],m=i[13],p=i[2],S=i[6],g=i[10],x=i[14],M=i[3],F=i[7],w=i[11],P=i[15],E=s[0],v=s[4],C=s[8],k=s[12],U=s[1],X=s[5],Y=s[9],G=s[13],$=s[2],et=s[6],lt=s[10],nt=s[14],ht=s[3],st=s[7],pt=s[11],Dt=s[15];return r[0]=a*E+l*U+o*$+c*ht,r[4]=a*v+l*X+o*et+c*st,r[8]=a*C+l*Y+o*lt+c*pt,r[12]=a*k+l*G+o*nt+c*Dt,r[1]=h*E+d*U+u*$+m*ht,r[5]=h*v+d*X+u*et+m*st,r[9]=h*C+d*Y+u*lt+m*pt,r[13]=h*k+d*G+u*nt+m*Dt,r[2]=p*E+S*U+g*$+x*ht,r[6]=p*v+S*X+g*et+x*st,r[10]=p*C+S*Y+g*lt+x*pt,r[14]=p*k+S*G+g*nt+x*Dt,r[3]=M*E+F*U+w*$+P*ht,r[7]=M*v+F*X+w*et+P*st,r[11]=M*C+F*Y+w*lt+P*pt,r[15]=M*k+F*G+w*nt+P*Dt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],l=t[5],o=t[9],c=t[13],h=t[2],d=t[6],u=t[10],m=t[14],p=t[3],S=t[7],g=t[11],x=t[15],M=o*m-c*u,F=l*m-c*d,w=l*u-o*d,P=a*m-c*h,E=a*u-o*h,v=a*d-l*h;return e*(S*M-g*F+x*w)-i*(p*M-g*P+x*E)+s*(p*F-S*P+x*v)-r*(p*w-S*E+g*v)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],a=t[5],l=t[9],o=t[2],c=t[6],h=t[10];return e*(a*h-l*c)-i*(r*h-l*o)+s*(r*c-a*o)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],l=t[5],o=t[6],c=t[7],h=t[8],d=t[9],u=t[10],m=t[11],p=t[12],S=t[13],g=t[14],x=t[15],M=e*l-i*a,F=e*o-s*a,w=e*c-r*a,P=i*o-s*l,E=i*c-r*l,v=s*c-r*o,C=h*S-d*p,k=h*g-u*p,U=h*x-m*p,X=d*g-u*S,Y=d*x-m*S,G=u*x-m*g,$=M*G-F*Y+w*X+P*U-E*k+v*C;if($===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let et=1/$;return t[0]=(l*G-o*Y+c*X)*et,t[1]=(s*Y-i*G-r*X)*et,t[2]=(S*v-g*E+x*P)*et,t[3]=(u*E-d*v-m*P)*et,t[4]=(o*U-a*G-c*k)*et,t[5]=(e*G-s*U+r*k)*et,t[6]=(g*w-p*v-x*F)*et,t[7]=(h*v-u*w+m*F)*et,t[8]=(a*Y-l*U+c*C)*et,t[9]=(i*U-e*Y-r*C)*et,t[10]=(p*E-S*w+x*M)*et,t[11]=(d*w-h*E-m*M)*et,t[12]=(l*k-a*X-o*C)*et,t[13]=(e*X-i*k+s*C)*et,t[14]=(S*F-p*P-g*M)*et,t[15]=(h*P-d*F+u*M)*et,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,l=t.y,o=t.z,c=r*a,h=r*l;return this.set(c*a+i,c*l-s*o,c*o+s*l,0,c*l+s*o,h*l+i,h*o-s*a,0,c*o-s*l,h*o+s*a,r*o*o+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,l=e._z,o=e._w,c=r+r,h=a+a,d=l+l,u=r*c,m=r*h,p=r*d,S=a*h,g=a*d,x=l*d,M=o*c,F=o*h,w=o*d,P=i.x,E=i.y,v=i.z;return s[0]=(1-(S+x))*P,s[1]=(m+w)*P,s[2]=(p-F)*P,s[3]=0,s[4]=(m-w)*E,s[5]=(1-(u+x))*E,s[6]=(g+M)*E,s[7]=0,s[8]=(p+F)*v,s[9]=(g-M)*v,s[10]=(1-(u+S))*v,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let a=Nr.set(s[0],s[1],s[2]).length(),l=Nr.set(s[4],s[5],s[6]).length(),o=Nr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Si.copy(this);let c=1/a,h=1/l,d=1/o;return Si.elements[0]*=c,Si.elements[1]*=c,Si.elements[2]*=c,Si.elements[4]*=h,Si.elements[5]*=h,Si.elements[6]*=h,Si.elements[8]*=d,Si.elements[9]*=d,Si.elements[10]*=d,e.setFromRotationMatrix(Si),i.x=a,i.y=l,i.z=o,this}makePerspective(t,e,i,s,r,a,l=gi,o=!1){let c=this.elements,h=2*r/(e-t),d=2*r/(i-s),u=(e+t)/(e-t),m=(i+s)/(i-s),p,S;if(o)p=r/(a-r),S=a*r/(a-r);else if(l===gi)p=-(a+r)/(a-r),S=-2*a*r/(a-r);else if(l===$r)p=-a/(a-r),S=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=m,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=S,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,a,l=gi,o=!1){let c=this.elements,h=2/(e-t),d=2/(i-s),u=-(e+t)/(e-t),m=-(i+s)/(i-s),p,S;if(o)p=1/(a-r),S=a/(a-r);else if(l===gi)p=-2/(a-r),S=-(a+r)/(a-r);else if(l===$r)p=-1/(a-r),S=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=m,c[2]=0,c[6]=0,c[10]=p,c[14]=S,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};hc.prototype.isMatrix4=!0;var Ne=hc,Nr=new V,Si=new Ne,G0=new V(0,0,0),H0=new V(1,1,1),Os=new V,$o=new V,ni=new V,wd=new Ne,Cd=new Mn,ai=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],l=s[8],o=s[1],c=s[5],h=s[9],d=s[2],u=s[6],m=s[10];switch(e){case"XYZ":this._y=Math.asin(we(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-we(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(l,m),this._z=Math.atan2(o,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(we(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,m),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(o,r));break;case"ZYX":this._y=Math.asin(-we(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,m),this._z=Math.atan2(o,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(we(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(l,m));break;case"XZY":this._z=Math.asin(-we(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(l,r)):(this._x=Math.atan2(-h,m),this._y=0);break;default:de("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return wd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(wd,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Cd.setFromEuler(this),this.setFromQuaternion(Cd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ai.DEFAULT_ORDER="XYZ";var Ya=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},W0=0,Rd=new V,Ur=new Mn,os=new Ne,Ko=new V,La=new V,X0=new V,Y0=new Mn,Fd=new V(1,0,0),Id=new V(0,1,0),Pd=new V(0,0,1),Ld={type:"added"},q0={type:"removed"},Br={type:"childadded",child:null},Jh={type:"childremoved",child:null},$h=!0,Kh=!0,Yn=class n extends Wi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:W0++}),this.uuid=_o(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new V,e=new ai,i=new Mn,s=new V(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ne},normalMatrix:{value:new _e}}),this.matrix=new Ne,this.matrixWorld=new Ne,this.matrixAutoUpdate=$h,this.matrixWorldAutoUpdate=Kh,this.matrixWorldNeedsUpdate=!1,this.layers=new Ya,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ur.setFromAxisAngle(t,e),this.quaternion.multiply(Ur),this}rotateOnWorldAxis(t,e){return Ur.setFromAxisAngle(t,e),this.quaternion.premultiply(Ur),this}rotateX(t){return this.rotateOnAxis(Fd,t)}rotateY(t){return this.rotateOnAxis(Id,t)}rotateZ(t){return this.rotateOnAxis(Pd,t)}translateOnAxis(t,e){return Rd.copy(t).applyQuaternion(this.quaternion),this.position.add(Rd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Fd,t)}translateY(t){return this.translateOnAxis(Id,t)}translateZ(t){return this.translateOnAxis(Pd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(os.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Ko.copy(t):Ko.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),La.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?os.lookAt(La,Ko,this.up):os.lookAt(Ko,La,this.up),this.quaternion.setFromRotationMatrix(os),s&&(os.extractRotation(s.matrixWorld),Ur.setFromRotationMatrix(os),this.quaternion.premultiply(Ur.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(fe("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Ld),Br.child=t,this.dispatchEvent(Br),Br.child=null):fe("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(q0),Jh.child=t,this.dispatchEvent(Jh),Jh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),os.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),os.multiply(t.parent.matrixWorld)),t.applyMatrix4(os),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Ld),Br.child=t,this.dispatchEvent(Br),Br.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(La,t,X0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(La,Y0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let a=0,l=r.length;a<l;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(l=>({...l})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(l,o){return l[o.uuid]===void 0&&(l[o.uuid]=o.toJSON(t)),o.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let o=l.shapes;if(Array.isArray(o))for(let c=0,h=o.length;c<h;c++){let d=o[c];r(t.shapes,d)}else r(t.shapes,o)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let o=0,c=this.material.length;o<c;o++)l.push(r(t.materials,this.material[o]));s.material=l}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let l=0;l<this.children.length;l++)s.children.push(this.children[l].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let l=0;l<this.animations.length;l++){let o=this.animations[l];s.animations.push(r(t.animations,o))}}if(e){let l=a(t.geometries),o=a(t.materials),c=a(t.textures),h=a(t.images),d=a(t.shapes),u=a(t.skeletons),m=a(t.animations),p=a(t.nodes);l.length>0&&(i.geometries=l),o.length>0&&(i.materials=o),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),u.length>0&&(i.skeletons=u),m.length>0&&(i.animations=m),p.length>0&&(i.nodes=p)}return i.object=s,i;function a(l){let o=[];for(let c in l){let h=l[c];delete h.metadata,o.push(h)}return o}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Vi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),$h}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Vi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),$h=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Vi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Kh}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Vi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Kh=t}};Yn.DEFAULT_UP=new V(0,1,0);var Gi=class extends Yn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Z0={type:"move"},Qr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Gi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Gi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Gi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null,l=this._targetRay,o=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let S of t.hand.values()){let g=e.getJointPose(S,i),x=this._getHandJoint(c,S);g!==null&&(x.matrix.fromArray(g.transform.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=g.radius),x.visible=g!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),m=.02,p=.005;c.inputState.pinching&&u>m+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=m-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else o!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,o.eventsEnabled&&o.dispatchEvent({type:"gripUpdated",data:t,target:this})));l!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(Z0)))}return l!==null&&(l.visible=s!==null),o!==null&&(o.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Gi;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},zp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ai={h:0,s:0,l:0},hr={h:0,s:0,l:0};function jh(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Kt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=si){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ie.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=Ie.workingColorSpace){return this.r=t,this.g=e,this.b=i,Ie.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=Ie.workingColorSpace){if(t=U0(t,1),e=we(e,0,1),i=we(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=jh(a,r,t+1/3),this.g=jh(a,r,t),this.b=jh(a,r,t-1/3)}return Ie.colorSpaceToWorking(this,s),this}setStyle(t,e=si){function i(r){r!==void 0&&parseFloat(r)<1&&de("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],l=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:de("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);de("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=si){let i=zp[t.toLowerCase()];return i!==void 0?this.setHex(i,e):de("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=fs(t.r),this.g=fs(t.g),this.b=fs(t.b),this}copyLinearToSRGB(t){return this.r=Zr(t.r),this.g=Zr(t.g),this.b=Zr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=si){return Ie.workingToColorSpace(kn.copy(this),t),Math.round(we(kn.r*255,0,255))*65536+Math.round(we(kn.g*255,0,255))*256+Math.round(we(kn.b*255,0,255))}getHexString(t=si){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ie.workingColorSpace){Ie.workingToColorSpace(kn.copy(this),e);let i=kn.r,s=kn.g,r=kn.b,a=Math.max(i,s,r),l=Math.min(i,s,r),o,c,h=(l+a)/2;if(l===a)o=0,c=0;else{let d=a-l;switch(c=h<=.5?d/(a+l):d/(2-a-l),a){case i:o=(s-r)/d+(s<r?6:0);break;case s:o=(r-i)/d+2;break;case r:o=(i-s)/d+4;break}o/=6}return t.h=o,t.s=c,t.l=h,t}getRGB(t,e=Ie.workingColorSpace){return Ie.workingToColorSpace(kn.copy(this),e),t.r=kn.r,t.g=kn.g,t.b=kn.b,t}getStyle(t=si){Ie.workingToColorSpace(kn.copy(this),t);let e=kn.r,i=kn.g,s=kn.b;return t!==si?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Ai),this.setHSL(Ai.h+t,Ai.s+e,Ai.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Ai),t.getHSL(hr),Ai.s===0&&(Ai.h=hr.h),hr.s===0&&(hr.h=Ai.h);let i=Wh(Ai.h,hr.h,e),s=Wh(Ai.s,hr.s,e),r=Wh(Ai.l,hr.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},kn=new Kt;Kt.NAMES=zp;var ds=class extends Yn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ai,this.environmentIntensity=1,this.environmentRotation=new ai,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Ei=new V,ls=new V,Qh=new V,cs=new V,Or=new V,zr=new V,Dd=new V,tu=new V,eu=new V,nu=new V,iu=new Xe,su=new Xe,ru=new Xe,qa=class n{constructor(t=new V,e=new V,i=new V){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Ei.subVectors(t,e),s.cross(Ei);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Ei.subVectors(s,e),ls.subVectors(i,e),Qh.subVectors(t,e);let a=Ei.dot(Ei),l=Ei.dot(ls),o=Ei.dot(Qh),c=ls.dot(ls),h=ls.dot(Qh),d=a*c-l*l;if(d===0)return r.set(0,0,0),null;let u=1/d,m=(c*o-l*h)*u,p=(a*h-l*o)*u;return r.set(1-m-p,p,m)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,cs)===null?!1:cs.x>=0&&cs.y>=0&&cs.x+cs.y<=1}static getInterpolation(t,e,i,s,r,a,l,o){return this.getBarycoord(t,e,i,s,cs)===null?(o.x=0,o.y=0,"z"in o&&(o.z=0),"w"in o&&(o.w=0),null):(o.setScalar(0),o.addScaledVector(r,cs.x),o.addScaledVector(a,cs.y),o.addScaledVector(l,cs.z),o)}static getInterpolatedAttribute(t,e,i,s,r,a){return iu.setScalar(0),su.setScalar(0),ru.setScalar(0),iu.fromBufferAttribute(t,e),su.fromBufferAttribute(t,i),ru.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(iu,r.x),a.addScaledVector(su,r.y),a.addScaledVector(ru,r.z),a}static isFrontFacing(t,e,i,s){return Ei.subVectors(i,e),ls.subVectors(t,e),Ei.cross(ls).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ei.subVectors(this.c,this.b),ls.subVectors(this.a,this.b),Ei.cross(ls).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,a,l;Or.subVectors(s,i),zr.subVectors(r,i),tu.subVectors(t,i);let o=Or.dot(tu),c=zr.dot(tu);if(o<=0&&c<=0)return e.copy(i);eu.subVectors(t,s);let h=Or.dot(eu),d=zr.dot(eu);if(h>=0&&d<=h)return e.copy(s);let u=o*d-h*c;if(u<=0&&o>=0&&h<=0&&o-h>0)return a=o/(o-h),e.copy(i).addScaledVector(Or,a);nu.subVectors(t,r);let m=Or.dot(nu),p=zr.dot(nu);if(p>=0&&m<=p)return e.copy(r);let S=m*c-o*p;if(S<=0&&c>=0&&p<=0)return l=c/(c-p),e.copy(i).addScaledVector(zr,l);let g=h*p-m*d;if(g<=0&&d-h>=0&&m-p>=0)return Dd.subVectors(r,s),l=(d-h)/(d-h+(m-p)),e.copy(s).addScaledVector(Dd,l);let x=1/(g+S+u);return a=S*x,l=u*x,e.copy(i).addScaledVector(Or,a).addScaledVector(zr,l)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Xi=class{constructor(t=new V(1/0,1/0,1/0),e=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Ti.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Ti.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Ti.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,l=r.count;a<l;a++)t.isMesh===!0?t.getVertexPosition(a,Ti):Ti.fromBufferAttribute(r,a),Ti.applyMatrix4(t.matrixWorld),this.expandByPoint(Ti);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),jo.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),jo.copy(i.boundingBox)),jo.applyMatrix4(t.matrixWorld),this.union(jo)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Ti),Ti.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Da),Qo.subVectors(this.max,Da),kr.subVectors(t.a,Da),Vr.subVectors(t.b,Da),Gr.subVectors(t.c,Da),!au(J0,kr,Vr,Gr,Qo)))return!1;zs.subVectors(Vr,kr),ks.subVectors(Gr,Vr),ur.subVectors(kr,Gr);let e=[0,-zs.z,zs.y,0,-ks.z,ks.y,0,-ur.z,ur.y,zs.z,0,-zs.x,ks.z,0,-ks.x,ur.z,0,-ur.x,-zs.y,zs.x,0,-ks.y,ks.x,0,-ur.y,ur.x,0];return au(e,kr,Vr,Gr,Qo)?(tl.crossVectors(zs,ks),e=[tl.x,tl.y,tl.z],au(e,kr,Vr,Gr,Qo)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ti).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ti).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(hs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),hs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),hs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),hs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),hs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),hs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),hs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),hs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(hs),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},hs=[new V,new V,new V,new V,new V,new V,new V,new V],Ti=new V,jo=new Xi,kr=new V,Vr=new V,Gr=new V,zs=new V,ks=new V,ur=new V,Da=new V,Qo=new V,tl=new V,fr=new V,J0=[1,0,0,0,1,0,0,0,1];function au(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){fr.fromArray(n,r);let l=s.x*Math.abs(fr.x)+s.y*Math.abs(fr.y)+s.z*Math.abs(fr.z),o=t.dot(fr),c=e.dot(fr),h=i.dot(fr);if(Math.max(-Math.max(o,c,h),Math.min(o,c,h))>l)return!1}return!0}var gn=new V,el=new Yt,$0=0,an=class extends Wi{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:$0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Dp,this.updateRanges=[],this.gpuType=qn,this.version=0,this._normalizationScale=t!==void 0?Ju(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)el.fromBufferAttribute(this,e),el.applyMatrix3(t),this.setXY(e,el.x,el.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)gn.fromBufferAttribute(this,e),gn.applyMatrix3(t),this.setXYZ(e,gn.x,gn.y,gn.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)gn.fromBufferAttribute(this,e),gn.applyMatrix4(t),this.setXYZ(e,gn.x,gn.y,gn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)gn.fromBufferAttribute(this,e),gn.applyNormalMatrix(t),this.setXYZ(e,gn.x,gn.y,gn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)gn.fromBufferAttribute(this,e),gn.transformDirection(t),this.setXYZ(e,gn.x,gn.y,gn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):B0(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):O0(t,this.array)}};var mr=class extends an{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var gr=class extends an{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Oe=class extends an{constructor(t,e,i){super(new Float32Array(t),e,i)}},K0=new Xi,Na=new V,ou=new V,ps=class{constructor(t=new V,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):K0.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Na.subVectors(t,this.center);let e=Na.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Na,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ou.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Na.copy(t.center).add(ou)),this.expandByPoint(Na.copy(t.center).sub(ou))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},j0=0,mi=new Ne,lu=new Yn,Hr=new V,ii=new Xi,Ua=new Xi,Oi=new V,nl=new V,il=new V,dn=class n extends Wi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:j0++}),this.uuid=_o(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(L0(t)?gr:mr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new _e().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return mi.makeRotationFromQuaternion(t),this.applyMatrix4(mi),this}rotateX(t){return mi.makeRotationX(t),this.applyMatrix4(mi),this}rotateY(t){return mi.makeRotationY(t),this.applyMatrix4(mi),this}rotateZ(t){return mi.makeRotationZ(t),this.applyMatrix4(mi),this}translate(t,e,i){return mi.makeTranslation(t,e,i),this.applyMatrix4(mi),this}scale(t,e,i){return mi.makeScale(t,e,i),this.applyMatrix4(mi),this}lookAt(t){return lu.lookAt(t),lu.updateMatrix(),this.applyMatrix4(lu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Hr).negate(),this.translate(Hr.x,Hr.y,Hr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Oe(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&de("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Xi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){fe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];ii.setFromBufferAttribute(r),this.morphTargetsRelative?(nl.addVectors(this.boundingBox.min,ii.min),il.addVectors(this.boundingBox.max,ii.max),this.boundingBox.expandByPoint(nl),this.boundingBox.expandByPoint(il)):(this.boundingBox.expandByPoint(ii.min),this.boundingBox.expandByPoint(ii.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&fe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ps);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){fe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(t){let i=this.boundingSphere.center;if(ii.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let l=e[r];Ua.setFromBufferAttribute(l),this.morphTargetsRelative?(nl.addVectors(ii.min,Ua.min),il.addVectors(ii.max,Ua.max),ii.expandByPoint(nl),ii.expandByPoint(il)):(ii.expandByPoint(Ua.min),ii.expandByPoint(Ua.max))}ii.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)Oi.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Oi));if(e)for(let r=0,a=e.length;r<a;r++){let l=e[r],o=this.morphTargetsRelative;for(let c=0,h=l.count;c<h;c++)Oi.fromBufferAttribute(l,c),o&&(Hr.fromBufferAttribute(t,c),Oi.add(Hr)),s=Math.max(s,i.distanceToSquared(Oi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&fe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){fe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new an(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let l=[],o=[],c=new Uint8Array(i.count);for(let k=0;k<i.count;k++)l[k]=new V,o[k]=new V;let h=new V,d=new V,u=new V,m=new Yt,p=new Yt,S=new Yt,g=new V,x=new V;function M(k,U,X){c[k]=c[U]=c[X]=1,h.fromBufferAttribute(i,k),d.fromBufferAttribute(i,U),u.fromBufferAttribute(i,X),m.fromBufferAttribute(r,k),p.fromBufferAttribute(r,U),S.fromBufferAttribute(r,X),d.sub(h),u.sub(h),p.sub(m),S.sub(m);let Y=1/(p.x*S.y-S.x*p.y);isFinite(Y)&&(g.copy(d).multiplyScalar(S.y).addScaledVector(u,-p.y).multiplyScalar(Y),x.copy(u).multiplyScalar(p.x).addScaledVector(d,-S.x).multiplyScalar(Y),l[k].add(g),l[U].add(g),l[X].add(g),o[k].add(x),o[U].add(x),o[X].add(x))}let F=this.groups;F.length===0&&(F=[{start:0,count:t.count}]);for(let k=0,U=F.length;k<U;++k){let X=F[k],Y=X.start,G=X.count;for(let $=Y,et=Math.min(t.count,Y+G);$<et;$+=3)M(t.getX($+0),t.getX($+1),t.getX($+2))}let w=new V,P=new V,E=new V,v=new V;function C(k){E.fromBufferAttribute(s,k),v.copy(E);let U=l[k];w.copy(U),w.sub(E.multiplyScalar(E.dot(U))).normalize(),w.lengthSq()===0&&(Math.abs(v.x)<.9?w.set(1,0,0):w.set(0,1,0),w.crossVectors(v,w).normalize()),P.crossVectors(v,U);let Y=P.dot(o[k])<0?-1:1;a.setXYZW(k,w.x,w.y,w.z,Y)}for(let k=0,U=i.count;k<U;++k)c[k]&&C(k);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new an(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let u=0,m=i.count;u<m;u++)i.setXYZ(u,0,0,0);let s=new V,r=new V,a=new V,l=new V,o=new V,c=new V,h=new V,d=new V;if(t)for(let u=0,m=t.count;u<m;u+=3){let p=t.getX(u+0),S=t.getX(u+1),g=t.getX(u+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,S),a.fromBufferAttribute(e,g),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),l.fromBufferAttribute(i,p),o.fromBufferAttribute(i,S),c.fromBufferAttribute(i,g),l.add(h),o.add(h),c.add(h),i.setXYZ(p,l.x,l.y,l.z),i.setXYZ(S,o.x,o.y,o.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let u=0,m=e.count;u<m;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Oi.fromBufferAttribute(t,e),Oi.normalize(),t.setXYZ(e,Oi.x,Oi.y,Oi.z)}toNonIndexed(){function t(l,o){let c=l.array,h=l.itemSize,d=l.normalized,u=new c.constructor(o.length*h),m=0,p=0;for(let S=0,g=o.length;S<g;S++){l.isInterleavedBufferAttribute?m=o[S]*l.data.stride+l.offset:m=o[S]*h;for(let x=0;x<h;x++)u[p++]=c[m++]}return new an(u,h,d)}if(this.index===null)return de("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let l in s){let o=s[l],c=t(o,i);e.setAttribute(l,c)}let r=this.morphAttributes;for(let l in r){let o=[],c=r[l];for(let h=0,d=c.length;h<d;h++){let u=c[h],m=t(u,i);o.push(m)}e.morphAttributes[l]=o}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let l=0,o=a.length;l<o;l++){let c=a[l];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let o=this.parameters;for(let c in o)o[c]!==void 0&&(t[c]=o[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let o in i){let c=i[o];t.data.attributes[o]=c.toJSON(t.data)}let s={},r=!1;for(let o in this.morphAttributes){let c=this.morphAttributes[o],h=[];for(let d=0,u=c.length;d<u;d++){let m=c[d];h.push(m.toJSON(t.data))}h.length>0&&(s[o]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let l=this.boundingSphere;return l!==null&&(t.data.boundingSphere=l.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,m=d.length;u<m;u++)h.push(d[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let l=t.boundingBox;l!==null&&(this.boundingBox=l.clone());let o=t.boundingSphere;return o!==null&&(this.boundingSphere=o.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var cu=new V,Q0=new V,tg=new _e,wi=class{constructor(t=new V(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=cu.subVectors(i,e).cross(Q0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(cu),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||tg.getNormalMatrix(t),s=this.coplanarPoint(cu).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},eg=0,ms=class extends Wi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:eg++}),this.uuid=_o(),this.name="",this.type="Material",this.blending=sa,this.side=Ks,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=wu,this.blendDst=Cu,this.blendEquation=Mr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Kt(0,0,0),this.blendAlpha=0,this.depthFunc=Jr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Cp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=El,this.stencilZFail=El,this.stencilZPass=El,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){de(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){de(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let l in r){let o=r[l];delete o.metadata,a.push(o)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Kt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new wi().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Yt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Yt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var us=new V,hu=new V,sl=new V,rl=new V,Za=class{constructor(t=new V,e=new V(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,us)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=us.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(us.copy(this.origin).addScaledVector(this.direction,e),us.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){hu.copy(t).add(e).multiplyScalar(.5),sl.copy(e).sub(t).normalize(),rl.copy(this.origin).sub(hu);let r=t.distanceTo(e)*.5,a=-this.direction.dot(sl),l=rl.dot(this.direction),o=-rl.dot(sl),c=rl.lengthSq(),h=Math.abs(1-a*a),d,u,m,p;if(h>0)if(d=a*o-l,u=a*l-o,p=r*h,d>=0)if(u>=-p)if(u<=p){let S=1/h;d*=S,u*=S,m=d*(d+a*u+2*l)+u*(a*d+u+2*o)+c}else u=r,d=Math.max(0,-(a*u+l)),m=-d*d+u*(u+2*o)+c;else u=-r,d=Math.max(0,-(a*u+l)),m=-d*d+u*(u+2*o)+c;else u<=-p?(d=Math.max(0,-(-a*r+l)),u=d>0?-r:Math.min(Math.max(-r,-o),r),m=-d*d+u*(u+2*o)+c):u<=p?(d=0,u=Math.min(Math.max(-r,-o),r),m=u*(u+2*o)+c):(d=Math.max(0,-(a*r+l)),u=d>0?r:Math.min(Math.max(-r,-o),r),m=-d*d+u*(u+2*o)+c);else u=a>0?-r:r,d=Math.max(0,-(a*u+l)),m=-d*d+u*(u+2*o)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(hu).addScaledVector(sl,u),m}intersectSphere(t,e){if(t.radius<0)return null;us.subVectors(t.center,this.origin);let i=us.dot(this.direction),s=us.dot(us)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),l=i-a,o=i+a;return o<0?null:l<0?this.at(o,e):this.at(l,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,l,o,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(i=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(i=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),d>=0?(l=(t.min.z-u.z)*d,o=(t.max.z-u.z)*d):(l=(t.max.z-u.z)*d,o=(t.min.z-u.z)*d),i>o||l>s)||((l>i||i!==i)&&(i=l),(o<s||s!==s)&&(s=o),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,us)!==null}intersectTriangle(t,e,i,s,r){let a=this.origin,l=this.direction,o=l.x,c=l.y,h=l.z,d=t.x-a.x,u=t.y-a.y,m=t.z-a.z,p=e.x-a.x,S=e.y-a.y,g=e.z-a.z,x=i.x-a.x,M=i.y-a.y,F=i.z-a.z,w=Math.abs(o),P=Math.abs(c),E=Math.abs(h),v,C,k,U,X,Y,G,$,et,lt,nt,ht;if(w>=P&&w>=E?(k=o,Y=d,et=p,ht=x,o>=0?(v=c,C=h,U=u,X=m,G=S,$=g,lt=M,nt=F):(v=h,C=c,U=m,X=u,G=g,$=S,lt=F,nt=M)):P>=E?(k=c,Y=u,et=S,ht=M,c>=0?(v=h,C=o,U=m,X=d,G=g,$=p,lt=F,nt=x):(v=o,C=h,U=d,X=m,G=p,$=g,lt=x,nt=F)):(k=h,Y=m,et=g,ht=F,h>=0?(v=o,C=c,U=d,X=u,G=p,$=S,lt=x,nt=M):(v=c,C=o,U=u,X=d,G=S,$=p,lt=M,nt=x)),k===0)return null;let st=v/k,pt=C/k,Dt=1/k,Nt=U-st*Y,ce=X-pt*Y,Q=G-st*et,Et=$-pt*et,Ht=lt-st*ht,Qt=nt-pt*ht,Pt=Ht*Et-Qt*Q,pe=Nt*Qt-ce*Ht,rn=Q*ce-Et*Nt;if(s){if(Pt<0||pe<0||rn<0)return null}else if((Pt<0||pe<0||rn<0)&&(Pt>0||pe>0||rn>0))return null;let te=Pt+pe+rn;if(te===0)return null;let Ue=Dt*(Pt*Y+pe*et+rn*ht);return(te>0?Ue<0:Ue>0)?null:this.at(Ue/te,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},xi=class extends ms{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Kt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ai,this.combine=Ru,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Nd=new Ne,dr=new Za,al=new ps,Ud=new V,ol=new V,ll=new V,cl=new V,Bd=new V,Od=new V,zd=new V,hl=new Yt,ul=new Yt,fl=new Yt,uu=new Xe,dl=new Xe,kd=new V,pl=new V,De=class extends Yn{constructor(t=new dn,e=new xi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],l=s.morphTargetsRelative;i.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(a&&o){dl.setScalar(0);for(let c=0,h=a.length;c<h;c++){let d=o[c];d!==0&&(uu.fromBufferAttribute(a[c],e),l?dl.addScaledVector(uu,d):dl.addScaledVector(uu.sub(i),d))}i.add(dl)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),al.copy(i.boundingSphere),al.applyMatrix4(r),dr.copy(t.ray).recast(t.near),!(al.containsPoint(dr.origin)===!1&&(dr.intersectSphere(al,Ud)===null||dr.origin.distanceToSquared(Ud)>(t.far-t.near)**2))&&(Nd.copy(r).invert(),dr.copy(t.ray).applyMatrix4(Nd),!(i.boundingBox!==null&&dr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,dr)))}_computeIntersections(t,e,i){let s,r=this.geometry,a=this.material,l=r.index,o=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,m=r.drawRange;if(l!==null)if(Array.isArray(a))for(let p=0,S=u.length;p<S;p++){let g=u[p],x=a[g.materialIndex],M=Math.max(g.start,m.start),F=Math.min(l.count,Math.min(g.start+g.count,m.start+m.count));for(let w=M,P=F;w<P;w+=3){let E=l.getX(w),v=l.getX(w+1),C=l.getX(w+2);s=ml(this,x,t,i,c,h,d,E,v,C),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,m.start),S=Math.min(l.count,m.start+m.count);for(let g=p,x=S;g<x;g+=3){let M=l.getX(g),F=l.getX(g+1),w=l.getX(g+2);s=ml(this,a,t,i,c,h,d,M,F,w),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(o!==void 0)if(Array.isArray(a))for(let p=0,S=u.length;p<S;p++){let g=u[p],x=a[g.materialIndex],M=Math.max(g.start,m.start),F=Math.min(o.count,Math.min(g.start+g.count,m.start+m.count));for(let w=M,P=F;w<P;w+=3){let E=w,v=w+1,C=w+2;s=ml(this,x,t,i,c,h,d,E,v,C),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,m.start),S=Math.min(o.count,m.start+m.count);for(let g=p,x=S;g<x;g+=3){let M=g,F=g+1,w=g+2;s=ml(this,a,t,i,c,h,d,M,F,w),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function ng(n,t,e,i,s,r,a,l){let o;if(t.side===Cn?o=i.intersectTriangle(a,r,s,!0,l):o=i.intersectTriangle(s,r,a,t.side===Ks,l),o===null)return null;pl.copy(l),pl.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(pl);return c<e.near||c>e.far?null:{distance:c,point:pl.clone(),object:n}}function ml(n,t,e,i,s,r,a,l,o,c){n.getVertexAttribute("position",l,ol),n.getVertexAttribute("position",o,ll),n.getVertexAttribute("position",c,cl);let h=ng(n,t,e,i,ol,ll,cl,kd);if(h){let d=new V;qa.getBarycoord(kd,ol,ll,cl,d),s&&(n.getVertexAttribute("uv",l,hl),n.getVertexAttribute("uv",o,ul),n.getVertexAttribute("uv",c,fl),h.uv=new Yt().addScaledVector(hl,d.x).addScaledVector(ul,d.y).addScaledVector(fl,d.z)),r&&(n.getVertexAttribute("uv1",l,hl),n.getVertexAttribute("uv1",o,ul),n.getVertexAttribute("uv1",c,fl),h.uv1=new Yt().addScaledVector(hl,d.x).addScaledVector(ul,d.y).addScaledVector(fl,d.z)),a&&(n.getVertexAttribute("normal",l,Bd),n.getVertexAttribute("normal",o,Od),n.getVertexAttribute("normal",c,zd),h.normal=new V().addScaledVector(Bd,d.x).addScaledVector(Od,d.y).addScaledVector(zd,d.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a:l,b:o,c,normal:new V,materialIndex:0};qa.getNormal(ol,ll,cl,u.normal),h.face=u,h.barycoord=d}return h}var Ja=class extends $n{constructor(t=null,e=1,i=1,s,r,a,l,o,c=on,h=on,d,u){super(null,a,l,o,c,h,s,r,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ta=class extends an{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Wr=new Ne,Vd=new Ne,gl=[],Gd=new Xi,ig=new Ne,Ba=new De,Oa=new ps,Yi=class extends De{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ta(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,ig)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Xi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Wr),Gd.copy(t.boundingBox).applyMatrix4(Wr),this.boundingBox.union(Gd)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ps),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Wr),Oa.copy(t.boundingSphere).applyMatrix4(Wr),this.boundingSphere.union(Oa)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=t*r+1;for(let l=0;l<i.length;l++)i[l]=s[a+l]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(Ba.geometry=this.geometry,Ba.material=this.material,Ba.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Oa.copy(this.boundingSphere),Oa.applyMatrix4(i),t.ray.intersectsSphere(Oa)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Wr),Vd.multiplyMatrices(i,Wr),Ba.matrixWorld=Vd,Ba.raycast(t,gl);for(let a=0,l=gl.length;a<l;a++){let o=gl[a];o.instanceId=r,o.object=this,e.push(o)}gl.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new ta(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Ja(new Float32Array(s*this.count),s,this.count,mc,qn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let l=this.geometry.morphTargetsRelative?1:1-a,o=s*t;return r[o]=l,r.set(i,o+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},pr=new ps,sg=new Yt(.5,.5),xl=new V,Gs=class{constructor(t=new wi,e=new wi,i=new wi,s=new wi,r=new wi,a=new wi){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){let l=this.planes;return l[0].copy(t),l[1].copy(e),l[2].copy(i),l[3].copy(s),l[4].copy(r),l[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=gi,i=!1){let s=this.planes,r=t.elements,a=r[0],l=r[1],o=r[2],c=r[3],h=r[4],d=r[5],u=r[6],m=r[7],p=r[8],S=r[9],g=r[10],x=r[11],M=r[12],F=r[13],w=r[14],P=r[15];if(s[0].setComponents(c-a,m-h,x-p,P-M).normalize(),s[1].setComponents(c+a,m+h,x+p,P+M).normalize(),s[2].setComponents(c+l,m+d,x+S,P+F).normalize(),s[3].setComponents(c-l,m-d,x-S,P-F).normalize(),i)s[4].setComponents(o,u,g,w).normalize(),s[5].setComponents(c-o,m-u,x-g,P-w).normalize();else if(s[4].setComponents(c-o,m-u,x-g,P-w).normalize(),e===gi)s[5].setComponents(c+o,m+u,x+g,P+w).normalize();else if(e===$r)s[5].setComponents(o,u,g,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),pr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),pr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(pr)}intersectsSprite(t){pr.center.set(0,0,0);let e=sg.distanceTo(t.center);return pr.radius=.7071067811865476+e,pr.applyMatrix4(t.matrixWorld),this.intersectsSphere(pr)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(xl.x=s.normal.x>0?t.max.x:t.min.x,xl.y=s.normal.y>0?t.max.y:t.min.y,xl.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(xl)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Hd=new Ne,kl=class n{constructor(){this.coordinateSystem=gi,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Hd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Gs),i[s].setFromProjectionMatrix(Hd,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Gs),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var Vl=class extends ms{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Kt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Wd=new Ne,yu=new Za,_l=new ps,vl=new V,$a=class extends Yn{constructor(t=new dn,e=new Vl){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),_l.copy(i.boundingSphere),_l.applyMatrix4(s),_l.radius+=r,t.ray.intersectsSphere(_l)===!1)return;Wd.copy(s).invert(),yu.copy(t.ray).applyMatrix4(Wd);let l=r/s.getMaxScaleOnAxis(),o=l*l,c=i.index,d=i.attributes.position;if(c!==null){let u=Math.max(0,a.start),m=Math.min(c.count,a.start+a.count);for(let p=u,S=m;p<S;p++){let g=c.getX(p);vl.fromBufferAttribute(d,g),Xd(vl,g,o,s,t,e,this)}}else{let u=Math.max(0,a.start),m=Math.min(d.count,a.start+a.count);for(let p=u,S=m;p<S;p++)vl.fromBufferAttribute(d,p),Xd(vl,p,o,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}};function Xd(n,t,e,i,s,r,a){let l=yu.distanceSqToPoint(n);if(l<e){let o=new V;yu.closestPointToPoint(n,o),o.applyMatrix4(i);let c=s.ray.origin.distanceTo(o);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(l),point:o,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var Ka=class extends $n{constructor(t=[],e=vs,i,s,r,a,l,o,c,h){super(t,e,i,s,r,a,l,o,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}};var gs=class extends $n{constructor(t,e,i=Fi,s,r,a,l=on,o=on,c,h=Hi,d=1){if(h!==Hi&&h!==Ji)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:d};super(u,s,r,a,l,o,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new jr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},ja=class extends gs{constructor(t,e=Fi,i=vs,s,r,a=on,l=on,o,c=Hi){let h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,e,i,s,r,a,l,o,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Qa=class extends $n{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Ci=class n extends dn{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let l=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let o=[],c=[],h=[],d=[],u=0,m=0;p("z","y","x",-1,-1,i,e,t,a,r,0),p("z","y","x",1,-1,i,e,-t,a,r,1),p("x","z","y",1,1,t,i,e,s,a,2),p("x","z","y",1,-1,t,i,-e,s,a,3),p("x","y","z",1,-1,t,e,i,s,r,4),p("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(o),this.setAttribute("position",new Oe(c,3)),this.setAttribute("normal",new Oe(h,3)),this.setAttribute("uv",new Oe(d,2));function p(S,g,x,M,F,w,P,E,v,C,k){let U=w/v,X=P/C,Y=w/2,G=P/2,$=E/2,et=v+1,lt=C+1,nt=0,ht=0,st=new V;for(let pt=0;pt<lt;pt++){let Dt=pt*X-G;for(let Nt=0;Nt<et;Nt++){let ce=Nt*U-Y;st[S]=ce*M,st[g]=Dt*F,st[x]=$,c.push(st.x,st.y,st.z),st[S]=0,st[g]=0,st[x]=E>0?1:-1,h.push(st.x,st.y,st.z),d.push(Nt/v),d.push(1-pt/C),nt+=1}}for(let pt=0;pt<C;pt++)for(let Dt=0;Dt<v;Dt++){let Nt=u+Dt+et*pt,ce=u+Dt+et*(pt+1),Q=u+(Dt+1)+et*(pt+1),Et=u+(Dt+1)+et*pt;o.push(Nt,ce,Et),o.push(ce,Q,Et),ht+=6}l.addGroup(m,ht,k),m+=ht,u+=nt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Hs=class n extends dn{constructor(t=1,e=1,i=1,s=32,r=1,a=!1,l=0,o=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:l,thetaLength:o};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],u=[],m=[],p=0,S=[],g=i/2,x=0;M(),a===!1&&(t>0&&F(!0),e>0&&F(!1)),this.setIndex(h),this.setAttribute("position",new Oe(d,3)),this.setAttribute("normal",new Oe(u,3)),this.setAttribute("uv",new Oe(m,2));function M(){let w=new V,P=new V,E=0,v=(e-t)/i;for(let C=0;C<=r;C++){let k=[],U=C/r,X=U*(e-t)+t;for(let Y=0;Y<=s;Y++){let G=Y/s,$=G*o+l,et=Math.sin($),lt=Math.cos($);P.x=X*et,P.y=-U*i+g,P.z=X*lt,d.push(P.x,P.y,P.z),w.set(et,v,lt).normalize(),u.push(w.x,w.y,w.z),m.push(G,1-U),k.push(p++)}S.push(k)}for(let C=0;C<s;C++)for(let k=0;k<r;k++){let U=S[k][C],X=S[k+1][C],Y=S[k+1][C+1],G=S[k][C+1];(t>0||k!==0)&&(h.push(U,X,G),E+=3),(e>0||k!==r-1)&&(h.push(X,Y,G),E+=3)}c.addGroup(x,E,0),x+=E}function F(w){let P=p,E=new Yt,v=new V,C=0,k=w===!0?t:e,U=w===!0?1:-1;for(let Y=1;Y<=s;Y++)d.push(0,g*U,0),u.push(0,U,0),m.push(.5,.5),p++;let X=p;for(let Y=0;Y<=s;Y++){let $=Y/s*o+l,et=Math.cos($),lt=Math.sin($);v.x=k*lt,v.y=g*U,v.z=k*et,d.push(v.x,v.y,v.z),u.push(0,U,0),E.x=et*.5+.5,E.y=lt*.5*U+.5,m.push(E.x,E.y),p++}for(let Y=0;Y<s;Y++){let G=P+Y,$=X+Y;w===!0?h.push($,$+1,G):h.push($+1,$,G),C+=3}c.addGroup(x,C,w===!0?1:2),x+=C}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},xs=class n extends Hs{constructor(t=1,e=1,i=32,s=1,r=!1,a=0,l=Math.PI*2){super(0,t,e,i,s,r,a,l),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:l}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ea=class n extends dn{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],a=[];l(s),c(i),h(),this.setAttribute("position",new Oe(r,3)),this.setAttribute("normal",new Oe(r.slice(),3)),this.setAttribute("uv",new Oe(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function l(M){let F=new V,w=new V,P=new V;for(let E=0;E<e.length;E+=3)m(e[E+0],F),m(e[E+1],w),m(e[E+2],P),o(F,w,P,M)}function o(M,F,w,P){let E=P+1,v=[];for(let C=0;C<=E;C++){v[C]=[];let k=M.clone().lerp(w,C/E),U=F.clone().lerp(w,C/E),X=E-C;for(let Y=0;Y<=X;Y++)Y===0&&C===E?v[C][Y]=k:v[C][Y]=k.clone().lerp(U,Y/X)}for(let C=0;C<E;C++)for(let k=0;k<2*(E-C)-1;k++){let U=Math.floor(k/2);k%2===0?(u(v[C][U+1]),u(v[C+1][U]),u(v[C][U])):(u(v[C][U+1]),u(v[C+1][U+1]),u(v[C+1][U]))}}function c(M){let F=new V;for(let w=0;w<r.length;w+=3)F.x=r[w+0],F.y=r[w+1],F.z=r[w+2],F.normalize().multiplyScalar(M),r[w+0]=F.x,r[w+1]=F.y,r[w+2]=F.z}function h(){let M=new V;for(let F=0;F<r.length;F+=3){M.x=r[F+0],M.y=r[F+1],M.z=r[F+2];let w=g(M)/2/Math.PI+.5,P=x(M)/Math.PI+.5;a.push(w,1-P)}p(),d()}function d(){for(let M=0;M<a.length;M+=6){let F=a[M+0],w=a[M+2],P=a[M+4],E=Math.max(F,w,P),v=Math.min(F,w,P);E>.9&&v<.1&&(F<.2&&(a[M+0]+=1),w<.2&&(a[M+2]+=1),P<.2&&(a[M+4]+=1))}}function u(M){r.push(M.x,M.y,M.z)}function m(M,F){let w=M*3;F.x=t[w+0],F.y=t[w+1],F.z=t[w+2]}function p(){let M=new V,F=new V,w=new V,P=new V,E=new Yt,v=new Yt,C=new Yt;for(let k=0,U=0;k<r.length;k+=9,U+=6){M.set(r[k+0],r[k+1],r[k+2]),F.set(r[k+3],r[k+4],r[k+5]),w.set(r[k+6],r[k+7],r[k+8]),E.set(a[U+0],a[U+1]),v.set(a[U+2],a[U+3]),C.set(a[U+4],a[U+5]),P.copy(M).add(F).add(w).divideScalar(3);let X=g(P);S(E,U+0,M,X),S(v,U+2,F,X),S(C,U+4,w,X)}}function S(M,F,w,P){P<0&&M.x===1&&(a[F]=M.x-1),w.x===0&&w.z===0&&(a[F]=P/2/Math.PI+.5)}function g(M){return Math.atan2(M.z,-M.x)}function x(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.detail)}},to=class n extends ea{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=1/i,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-i,0,-s,i,0,s,-i,0,s,i,-s,-i,0,-s,i,0,s,-i,0,s,i,0,-i,0,-s,i,0,-s,-i,0,s,i,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var _i=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){de("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,r=i.length,a;e?a=e:a=t*i[r-1];let l=0,o=r-1,c;for(;l<=o;)if(s=Math.floor(l+(o-l)/2),c=i[s]-a,c<0)l=s+1;else if(c>0)o=s-1;else{o=s;break}if(s=o,i[s]===a)return s/(r-1);let h=i[s],u=i[s+1]-h,m=(a-h)/u;return(s+m)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),l=this.getPoint(r),o=e||(a.isVector2?new Yt:new V);return o.copy(l).sub(a).normalize(),o}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new V,s=[],r=[],a=[],l=new V,o=new Ne;for(let m=0;m<=t;m++){let p=m/t;s[m]=this.getTangentAt(p,new V)}r[0]=new V,a[0]=new V;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),d<=c&&(c=d,i.set(0,1,0)),u<=c&&i.set(0,0,1),l.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],l),a[0].crossVectors(s[0],r[0]);for(let m=1;m<=t;m++){if(r[m]=r[m-1].clone(),a[m]=a[m-1].clone(),l.crossVectors(s[m-1],s[m]),l.length()>Number.EPSILON){l.normalize();let p=Math.acos(we(s[m-1].dot(s[m]),-1,1));r[m].applyMatrix4(o.makeRotationAxis(l,p))}a[m].crossVectors(s[m],r[m])}if(e===!0){let m=Math.acos(we(r[0].dot(r[t]),-1,1));m/=t,s[0].dot(l.crossVectors(r[0],r[t]))>0&&(m=-m);for(let p=1;p<=t;p++)r[p].applyMatrix4(o.makeRotationAxis(s[p],m*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},eo=class extends _i{constructor(t=0,e=0,i=1,s=1,r=0,a=Math.PI*2,l=!1,o=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=l,this.aRotation=o}getPoint(t,e=new Yt){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let l=this.aStartAngle+t*r,o=this.aX+this.xRadius*Math.cos(l),c=this.aY+this.yRadius*Math.sin(l);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=o-this.aX,m=c-this.aY;o=u*h-m*d+this.aX,c=u*d+m*h+this.aY}return i.set(o,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Gl=class extends eo{constructor(t,e,i,s,r,a){super(t,e,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function $u(){let n=0,t=0,e=0,i=0;function s(r,a,l,o){n=r,t=l,e=-3*r+3*a-2*l-o,i=2*r-2*a+l+o}return{initCatmullRom:function(r,a,l,o,c){s(a,l,c*(l-r),c*(o-a))},initNonuniformCatmullRom:function(r,a,l,o,c,h,d){let u=(a-r)/c-(l-r)/(c+h)+(l-a)/h,m=(l-a)/h-(o-a)/(h+d)+(o-l)/d;u*=h,m*=h,s(a,l,u,m)},calc:function(r){let a=r*r,l=a*r;return n+t*r+e*a+i*l}}}var Yd=new V,qd=new V,fu=new $u,du=new $u,pu=new $u,_s=class extends _i{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new V){let i=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,l=Math.floor(a),o=a-l;this.closed?l+=l>0?0:(Math.floor(Math.abs(l)/r)+1)*r:o===0&&l===r-1&&(l=r-2,o=1);let c,h;this.closed||l>0?c=s[(l-1)%r]:(qd.subVectors(s[0],s[1]).add(s[0]),c=qd);let d=s[l%r],u=s[(l+1)%r];if(this.closed||l+2<r?h=s[(l+2)%r]:(Yd.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Yd),this.curveType==="centripetal"||this.curveType==="chordal"){let m=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(d),m),S=Math.pow(d.distanceToSquared(u),m),g=Math.pow(u.distanceToSquared(h),m);S<1e-4&&(S=1),p<1e-4&&(p=S),g<1e-4&&(g=S),fu.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,p,S,g),du.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,p,S,g),pu.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,p,S,g)}else this.curveType==="catmullrom"&&(fu.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),du.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),pu.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return i.set(fu.calc(o),du.calc(o),pu.calc(o)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new V().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Zd(n,t,e,i,s){let r=(i-t)*.5,a=(s-e)*.5,l=n*n,o=n*l;return(2*e-2*i+r+a)*o+(-3*e+3*i-2*r-a)*l+r*n+e}function rg(n,t){let e=1-n;return e*e*t}function ag(n,t){return 2*(1-n)*n*t}function og(n,t){return n*n*t}function za(n,t,e,i){return rg(n,t)+ag(n,e)+og(n,i)}function lg(n,t){let e=1-n;return e*e*e*t}function cg(n,t){let e=1-n;return 3*e*e*n*t}function hg(n,t){return 3*(1-n)*n*n*t}function ug(n,t){return n*n*n*t}function ka(n,t,e,i,s){return lg(n,t)+cg(n,e)+hg(n,i)+ug(n,s)}var Hl=class extends _i{constructor(t=new Yt,e=new Yt,i=new Yt,s=new Yt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new Yt){let i=e,s=this.v0,r=this.v1,a=this.v2,l=this.v3;return i.set(ka(t,s.x,r.x,a.x,l.x),ka(t,s.y,r.y,a.y,l.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Wl=class extends _i{constructor(t=new V,e=new V,i=new V,s=new V){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new V){let i=e,s=this.v0,r=this.v1,a=this.v2,l=this.v3;return i.set(ka(t,s.x,r.x,a.x,l.x),ka(t,s.y,r.y,a.y,l.y),ka(t,s.z,r.z,a.z,l.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Xl=class extends _i{constructor(t=new Yt,e=new Yt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Yt){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Yt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Yl=class extends _i{constructor(t=new V,e=new V){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new V){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new V){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ql=class extends _i{constructor(t=new Yt,e=new Yt,i=new Yt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new Yt){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(za(t,s.x,r.x,a.x),za(t,s.y,r.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},no=class extends _i{constructor(t=new V,e=new V,i=new V){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new V){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(za(t,s.x,r.x,a.x),za(t,s.y,r.y,a.y),za(t,s.z,r.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Zl=class extends _i{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Yt){let i=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),l=r-a,o=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return i.set(Zd(l,o.x,c.x,h.x,d.x),Zd(l,o.y,c.y,h.y,d.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new Yt().fromArray(s))}return this}},fg=Object.freeze({__proto__:null,ArcCurve:Gl,CatmullRomCurve3:_s,CubicBezierCurve:Hl,CubicBezierCurve3:Wl,EllipseCurve:eo,LineCurve:Xl,LineCurve3:Yl,QuadraticBezierCurve:ql,QuadraticBezierCurve3:no,SplineCurve:Zl});var Ws=class n extends ea{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},io=class n extends dn{constructor(t=[new Yt(0,-.5),new Yt(.5,0),new Yt(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=we(s,0,Math.PI*2);let r=[],a=[],l=[],o=[],c=[],h=1/e,d=new V,u=new Yt,m=new V,p=new V,S=new V,g=0,x=0;for(let M=0;M<=t.length-1;M++)switch(M){case 0:g=t[M+1].x-t[M].x,x=t[M+1].y-t[M].y,m.x=x*1,m.y=-g,m.z=x*0,S.copy(m),m.normalize(),o.push(m.x,m.y,m.z);break;case t.length-1:S.normalize(),o.push(S.x,S.y,S.z);break;default:g=t[M+1].x-t[M].x,x=t[M+1].y-t[M].y,m.x=x*1,m.y=-g,m.z=x*0,p.copy(m),m.x+=S.x,m.y+=S.y,m.z+=S.z,m.normalize(),o.push(m.x,m.y,m.z),S.copy(p)}for(let M=0;M<=e;M++){let F=i+M*h*s,w=Math.sin(F),P=Math.cos(F);for(let E=0;E<=t.length-1;E++){d.x=t[E].x*w,d.y=t[E].y,d.z=t[E].x*P,a.push(d.x,d.y,d.z),u.x=M/e,u.y=E/(t.length-1),l.push(u.x,u.y);let v=o[3*E+0]*w,C=o[3*E+1],k=o[3*E+0]*P;c.push(v,C,k)}}for(let M=0;M<e;M++)for(let F=0;F<t.length-1;F++){let w=F+M*t.length,P=w,E=w+t.length,v=w+t.length+1,C=w+1;r.push(P,E,C),r.push(v,C,E)}this.setIndex(r),this.setAttribute("position",new Oe(a,3)),this.setAttribute("uv",new Oe(l,2)),this.setAttribute("normal",new Oe(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}},xr=class n extends ea{constructor(t=1,e=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},_r=class n extends dn{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,a=e/2,l=Math.floor(i),o=Math.floor(s),c=l+1,h=o+1,d=t/l,u=e/o,m=[],p=[],S=[],g=[];for(let x=0;x<h;x++){let M=x*u-a;for(let F=0;F<c;F++){let w=F*d-r;p.push(w,-M,0),S.push(0,0,1),g.push(F/l),g.push(1-x/o)}}for(let x=0;x<o;x++)for(let M=0;M<l;M++){let F=M+c*x,w=M+c*(x+1),P=M+1+c*(x+1),E=M+1+c*x;m.push(F,w,E),m.push(w,P,E)}this.setIndex(m),this.setAttribute("position",new Oe(p,3)),this.setAttribute("normal",new Oe(S,3)),this.setAttribute("uv",new Oe(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}};var vi=class n extends dn{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,a=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:l},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let o=Math.min(a+l,Math.PI),c=0,h=[],d=new V,u=new V,m=[],p=[],S=[],g=[];for(let x=0;x<=i;x++){let M=[],F=x/i,w=a+F*l,P=t*Math.cos(w),E=Math.sqrt(t*t-P*P),v=0;x===0&&a===0?v=.5/e:x===i&&o===Math.PI&&(v=-.5/e);for(let C=0;C<=e;C++){let k=C/e,U=s+k*r;d.x=-E*Math.cos(U),d.y=P,d.z=E*Math.sin(U),p.push(d.x,d.y,d.z),u.copy(d).normalize(),S.push(u.x,u.y,u.z),g.push(k+v,1-F),M.push(c++)}h.push(M)}for(let x=0;x<i;x++)for(let M=0;M<e;M++){let F=h[x][M+1],w=h[x][M],P=h[x+1][M],E=h[x+1][M+1];(x!==0||a>0)&&m.push(F,w,E),(x!==i-1||o<Math.PI)&&m.push(w,P,E)}this.setIndex(m),this.setAttribute("position",new Oe(p,3)),this.setAttribute("normal",new Oe(S,3)),this.setAttribute("uv",new Oe(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Ri=class n extends dn{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2,a=0,l=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r,thetaStart:a,thetaLength:l},i=Math.floor(i),s=Math.floor(s);let o=[],c=[],h=[],d=[],u=new V,m=new V,p=new V;for(let S=0;S<=i;S++){let g=a+S/i*l;for(let x=0;x<=s;x++){let M=x/s*r;m.x=(t+e*Math.cos(g))*Math.cos(M),m.y=(t+e*Math.cos(g))*Math.sin(M),m.z=e*Math.sin(g),c.push(m.x,m.y,m.z),u.x=t*Math.cos(M),u.y=t*Math.sin(M),p.subVectors(m,u).normalize(),h.push(p.x,p.y,p.z),d.push(x/s),d.push(S/i)}}for(let S=1;S<=i;S++)for(let g=1;g<=s;g++){let x=(s+1)*S+g-1,M=(s+1)*(S-1)+g-1,F=(s+1)*(S-1)+g,w=(s+1)*S+g;o.push(x,M,w),o.push(M,F,w)}this.setIndex(o),this.setAttribute("position",new Oe(c,3)),this.setAttribute("normal",new Oe(h,3)),this.setAttribute("uv",new Oe(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var Xs=class n extends dn{constructor(t=new no(new V(-1,-1,0),new V(-1,1,0),new V(1,1,0)),e=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:s,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let l=new V,o=new V,c=new Yt,h=new V,d=[],u=[],m=[],p=[];S(),this.setIndex(p),this.setAttribute("position",new Oe(d,3)),this.setAttribute("normal",new Oe(u,3)),this.setAttribute("uv",new Oe(m,2));function S(){for(let F=0;F<e;F++)g(F);g(r===!1?e:0),M(),x()}function g(F){h=t.getPointAt(F/e,h);let w=a.normals[F],P=a.binormals[F];for(let E=0;E<=s;E++){let v=E/s*Math.PI*2,C=Math.sin(v),k=-Math.cos(v);o.x=k*w.x+C*P.x,o.y=k*w.y+C*P.y,o.z=k*w.z+C*P.z,o.normalize(),u.push(o.x,o.y,o.z),l.x=h.x+i*o.x,l.y=h.y+i*o.y,l.z=h.z+i*o.z,d.push(l.x,l.y,l.z)}}function x(){for(let F=1;F<=e;F++)for(let w=1;w<=s;w++){let P=(s+1)*(F-1)+(w-1),E=(s+1)*F+(w-1),v=(s+1)*F+w,C=(s+1)*(F-1)+w;p.push(P,E,C),p.push(E,v,C)}}function M(){for(let F=0;F<=e;F++)for(let w=0;w<=s;w++)c.x=F/e,c.y=w/s,m.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new n(new fg[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function Er(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(Jd(s))s.isRenderTargetTexture?(de("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(Jd(s[0])){let r=[];for(let a=0,l=s.length;a<l;a++)r[a]=s[a].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function Vn(n){let t={};for(let e=0;e<n.length;e++){let i=Er(n[e]);for(let s in i)t[s]=i[s]}return t}function Jd(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function dg(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Ku(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ie.workingColorSpace}var kp={clone:Er,merge:Vn},pg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,mg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Kn=class extends ms{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=pg,this.fragmentShader=mg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Er(t.uniforms),this.uniformsGroups=dg(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new Kt().setHex(s.value);break;case"v2":this.uniforms[i].value=new Yt().fromArray(s.value);break;case"v3":this.uniforms[i].value=new V().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Xe().fromArray(s.value);break;case"m3":this.uniforms[i].value=new _e().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Ne().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Jl=class extends Kn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},oi=class extends ms{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Kt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Kt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Jc,this.normalScale=new Yt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ai,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var $l=class extends ms{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Tp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Kl=class extends ms{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Xr(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function yl(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Ys=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let a;e:{i:if(!(t<s)){for(let l=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===l)break;if(r=s,s=e[++i],t<s)break t}a=e.length;break e}if(!(t>=r)){let l=e[1];t<l&&(i=2,r=l);for(let o=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===o)break;if(s=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break n}for(;i<a;){let l=i+a>>>1;t<e[l]?a=l:i=l+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},jl=class extends Ys{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:xu,endingEnd:xu}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,a=t+1,l=s[r],o=s[a];if(l===void 0)switch(this.getSettings_().endingStart){case _u:r=t,l=2*e-i;break;case vu:r=s.length-2,l=e+s[r]-s[r+1];break;default:r=t,l=i}if(o===void 0)switch(this.getSettings_().endingEnd){case _u:a=t,o=2*i-e;break;case vu:a=1,o=i+s[1]-s[0];break;default:a=t-1,o=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-l),this._weightNext=c/(o-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=t*l,c=o-l,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,m=this._weightNext,p=(i-e)/(s-e),S=p*p,g=S*p,x=-u*g+2*u*S-u*p,M=(1+u)*g+(-1.5-2*u)*S+(-.5+u)*p+1,F=(-1-m)*g+(1.5+m)*S+.5*p,w=m*g-m*S;for(let P=0;P!==l;++P)r[P]=x*a[h+P]+M*a[c+P]+F*a[o+P]+w*a[d+P];return r}},Ql=class extends Ys{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=t*l,c=o-l,h=(i-e)/(s-e),d=1-h;for(let u=0;u!==l;++u)r[u]=a[c+u]*d+a[o+u]*h;return r}},tc=class extends Ys{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},ec=class extends Ys{interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=t*l,c=o-l,h=this.inTangents,d=this.outTangents;if(!h||!d){let p=(i-e)/(s-e),S=1-p;for(let g=0;g!==l;++g)r[g]=a[c+g]*S+a[o+g]*p;return r}let u=l*2,m=t-1;for(let p=0;p!==l;++p){let S=a[c+p],g=a[o+p],x=m*u+p*2,M=d[x],F=d[x+1],w=t*u+p*2,P=h[w],E=h[w+1],v=xg(i,e,M,P,s);r[p]=Vp(v,S,F,E,g)}return r}};function Vp(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function gg(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function xg(n,t,e,i,s){let r=(n-t)/(s-t);for(let a=0;a<8;a++){let l=Vp(r,t,e,i,s)-n;if(Math.abs(l)<1e-10)break;let o=gg(r,t,e,i,s);if(Math.abs(o)<1e-10)break;r=Math.max(0,Math.min(1,r-l/o))}return r}var li=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Xr(e,this.TimeBufferType),this.values=Xr(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Xr(t.times,Array),values:Xr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),yl(t.settings)&&(i.settings={inTangents:Xr(t.settings.inTangents,Array),outTangents:Xr(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new tc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ql(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new jl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new ec(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Va:e=this.InterpolantFactoryMethodDiscrete;break;case Nl:e=this.InterpolantFactoryMethodLinear;break;case Al:e=this.InterpolantFactoryMethodSmooth;break;case gu:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return de("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Va;case this.InterpolantFactoryMethodLinear:return Nl;case this.InterpolantFactoryMethodSmooth:return Al;case this.InterpolantFactoryMethodBezier:return gu}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;yl(this.settings)&&($d(this.settings.inTangents,t),$d(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;yl(this.settings)&&(Kd(this.settings.inTangents,t),Kd(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let l=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*l,a*l)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(fe("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(fe("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let l=0;l!==r;l++){let o=i[l];if(typeof o=="number"&&isNaN(o)){fe("KeyframeTrack: Time is not a valid number.",this,l,o),t=!1;break}if(a!==null&&a>o){fe("KeyframeTrack: Out of order keys.",this,l,o,a),t=!1;break}a=o}if(s!==void 0&&N0(s))for(let l=0,o=s.length;l!==o;++l){let c=s[l];if(isNaN(c)){fe("KeyframeTrack: Value is not a valid number.",this,l,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Al,r=t.length-1,a=1;for(let l=1;l<r;++l){let o=!1,c=t[l],h=t[l+1];if(c!==h&&(l!==1||c!==t[0]))if(s)o=!0;else{let d=l*i,u=d-i,m=d+i;for(let p=0;p!==i;++p){let S=e[d+p];if(S!==e[u+p]||S!==e[m+p]){o=!0;break}}}if(o){if(l!==a){t[a]=t[l];let d=l*i,u=a*i;for(let m=0;m!==i;++m)e[u+m]=e[d+m]}++a}}if(r>0){t[a]=t[r];for(let l=r*i,o=a*i,c=0;c!==i;++c)e[o+c]=e[l+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,yl(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function $d(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function Kd(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}li.prototype.ValueTypeName="";li.prototype.TimeBufferType=Float32Array;li.prototype.ValueBufferType=Float32Array;li.prototype.DefaultInterpolation=Nl;var qs=class extends li{constructor(t,e,i){super(t,e,i)}};qs.prototype.ValueTypeName="bool";qs.prototype.ValueBufferType=Array;qs.prototype.DefaultInterpolation=Va;qs.prototype.InterpolantFactoryMethodLinear=void 0;qs.prototype.InterpolantFactoryMethodSmooth=void 0;var nc=class extends li{constructor(t,e,i,s){super(t,e,i,s)}};nc.prototype.ValueTypeName="color";var ic=class extends li{constructor(t,e,i,s){super(t,e,i,s)}};ic.prototype.ValueTypeName="number";var sc=class extends Ys{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=(i-e)/(s-e),c=t*l;for(let h=c+l;c!==h;c+=4)Mn.slerpFlat(r,0,a,c-l,a,c,o);return r}},so=class extends li{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new sc(this.times,this.values,this.getValueSize(),t)}};so.prototype.ValueTypeName="quaternion";so.prototype.InterpolantFactoryMethodSmooth=void 0;var Zs=class extends li{constructor(t,e,i){super(t,e,i)}};Zs.prototype.ValueTypeName="string";Zs.prototype.ValueBufferType=Array;Zs.prototype.DefaultInterpolation=Va;Zs.prototype.InterpolantFactoryMethodLinear=void 0;Zs.prototype.InterpolantFactoryMethodSmooth=void 0;var rc=class extends li{constructor(t,e,i,s){super(t,e,i,s)}};rc.prototype.ValueTypeName="vector";var ac=class{constructor(t,e,i){let s=this,r=!1,a=0,l=0,o,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){l++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,l),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,l),a===l&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),o?o(h):h},this.setURLModifier=function(h){return o=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let m=c[d],p=c[d+1];if(m.global&&(m.lastIndex=0),m.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Gp=new ac,oc=class{constructor(t){this.manager=t!==void 0?t:Gp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};oc.DEFAULT_MATERIAL_NAME="__DEFAULT";var ro=class extends Yn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Kt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Js=class extends ro{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Yn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Kt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},mu=new Ne,jd=new V,Qd=new V,lc=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Yt(512,512),this.mapType=jn,this.map=null,this.mapPass=null,this.matrix=new Ne,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Gs,this._frameExtents=new Yt(1,1),this._viewportCount=1,this._viewports=[new Xe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;jd.setFromMatrixPosition(t.matrixWorld),e.position.copy(jd),Qd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Qd),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){mu.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(mu,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,l=s?s.w/r.y:1,o=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===$r||t.reversedDepth?e.set(.5*a,0,0,.5*a+o,0,.5*l,0,.5*l+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+o,0,.5*l,0,.5*l+c,0,0,.5,.5,0,0,0,1),e.multiply(mu)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Ml=new V,bl=new Mn,zi=new V,ao=class extends Yn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ne,this.projectionMatrix=new Ne,this.projectionMatrixInverse=new Ne,this.coordinateSystem=gi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Ml,bl,zi),zi.x===1&&zi.y===1&&zi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ml,bl,zi.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let s=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(Ml,bl,zi),zi.x===1&&zi.y===1&&zi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ml,bl,zi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Vs=new V,tp=new Yt,ep=new Yt,wn=class extends ao{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ul*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Hh*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ul*2*Math.atan(Math.tan(Hh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Vs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Vs.x,Vs.y).multiplyScalar(-t/Vs.z),Vs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Vs.x,Vs.y).multiplyScalar(-t/Vs.z)}getViewSize(t,e){return this.getViewBounds(t,tp,ep),e.subVectors(ep,tp)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Hh*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let o=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/o,e-=a.offsetY*i/c,s*=a.width/o,i*=a.height/c}let l=this.filmOffset;l!==0&&(r+=t*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var oo=class extends ao{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,l=s+e,o=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,l-=h*this.view.offsetY,o=l-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,l,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Mu=class extends lc{constructor(){super(new oo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},$s=class extends ro{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Yn.DEFAULT_UP),this.updateMatrix(),this.target=new Yn,this.shadow=new Mu}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Yr=-90,qr=1,na=class extends Yn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new wn(Yr,qr,t,e);s.layers=this.layers,this.add(s);let r=new wn(Yr,qr,t,e);r.layers=this.layers,this.add(r);let a=new wn(Yr,qr,t,e);a.layers=this.layers,this.add(a);let l=new wn(Yr,qr,t,e);l.layers=this.layers,this.add(l);let o=new wn(Yr,qr,t,e);o.layers=this.layers,this.add(o);let c=new wn(Yr,qr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,l,o]=e;for(let c of e)this.remove(c);if(t===gi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(t===$r)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,l,o,c,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let S=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=S,t.setRenderTarget(i,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(d,u,m),t.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},cc=class extends wn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var ju="\\[\\]\\.:\\/",_g=new RegExp("["+ju+"]","g"),Qu="[^"+ju+"]",vg="[^"+ju.replace("\\.","")+"]",yg=/((?:WC+[\/:])*)/.source.replace("WC",Qu),Mg=/(WCOD+)?/.source.replace("WCOD",vg),bg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Qu),Sg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Qu),Ag=new RegExp("^"+yg+Mg+bg+Sg+"$"),Eg=["material","materials","bones","map"],Sl=["__proto__","constructor","prototype"],bu=class{constructor(t,e,i){let s=i||Qe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Qe=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(_g,"")}static parseTrackName(t){let e=Ag.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Eg.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let l=r[a];if(l.name===e||l.uuid===e)return l;let o=i(l.children);if(o)return o}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){de("PropertyBinding: No target node found for track: "+this.path+".");return}if(Sl.includes(i)||Sl.includes(e.objectIndex)||Sl.includes(s)||Sl.includes(r)){fe("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){fe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){fe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){fe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){fe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){fe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){fe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){fe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;fe("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let l=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?l=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let o=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){fe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){fe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){fe("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}o=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(o=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(o=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[o],this.setValue=this.SetterByBindingTypeAndVersioning[o][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Qe.Composite=bu;Qe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Qe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Qe.prototype.GetterByBindingType=[Qe.prototype._getValue_direct,Qe.prototype._getValue_array,Qe.prototype._getValue_arrayElement,Qe.prototype._getValue_toArray];Qe.prototype.SetterByBindingTypeAndVersioning=[[Qe.prototype._setValue_direct,Qe.prototype._setValue_direct_setNeedsUpdate,Qe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Qe.prototype._setValue_array,Qe.prototype._setValue_array_setNeedsUpdate,Qe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Qe.prototype._setValue_arrayElement,Qe.prototype._setValue_arrayElement_setNeedsUpdate,Qe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Qe.prototype._setValue_fromArray,Qe.prototype._setValue_fromArray_setNeedsUpdate,Qe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var TM=new Float32Array(1);var af=class af{constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};af.prototype.isMatrix2=!0;var Su=af;function tf(n,t,e,i){let s=Tg(i);switch(e){case Gu:return n*t;case mc:return n*t/s.components*s.byteLength;case gc:return n*t/s.components*s.byteLength;case Qs:return n*t*2/s.components*s.byteLength;case xc:return n*t*2/s.components*s.byteLength;case Hu:return n*t*3/s.components*s.byteLength;case Pi:return n*t*4/s.components*s.byteLength;case _c:return n*t*4/s.components*s.byteLength;case uo:case fo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case po:case mo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case yc:case bc:return Math.max(n,16)*Math.max(t,8)/4;case vc:case Mc:return Math.max(n,8)*Math.max(t,8)/2;case Sc:case Ac:case Tc:case wc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Ec:case go:case Cc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Rc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Fc:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Ic:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Pc:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Lc:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Dc:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Nc:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Uc:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Bc:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Oc:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case zc:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case kc:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Vc:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Gc:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Hc:case Wc:case Xc:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Yc:case qc:return Math.ceil(n/4)*Math.ceil(t/4)*8;case xo:case Zc:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Tg(n){switch(n){case jn:case Ou:return{byteLength:1,components:1};case ra:case zu:case Ii:return{byteLength:2,components:1};case dc:case pc:return{byteLength:2,components:4};case Fi:case fc:case qn:return{byteLength:4,components:1};case ku:case Vu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?de("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function hm(){let n=null,t=!1,e=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function Dg(n){let t=new WeakMap;function e(o,c){let h=o.array,d=o.usage,u=h.byteLength,m=n.createBuffer();n.bindBuffer(c,m),n.bufferData(c,h,d),o.onUploadCallback();let p;if(h instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=n.HALF_FLOAT;else if(h instanceof Uint16Array)p=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=n.SHORT;else if(h instanceof Uint32Array)p=n.UNSIGNED_INT;else if(h instanceof Int32Array)p=n.INT;else if(h instanceof Int8Array)p=n.BYTE;else if(h instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:m,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:o.version,size:u}}function i(o,c,h){let d=c.array,u=c.updateRanges;if(n.bindBuffer(h,o),u.length===0)n.bufferSubData(h,0,d);else{u.sort(s);let m=0;for(let p=1;p<u.length;p++){let S=u[m],g=u[p];g.start<=S.start+S.count+1?S.count=Math.max(S.count,g.start+g.count-S.start):(++m,u[m]=g)}u.length=m+1;for(let p=0,S=u.length;p<S;p++){let g=u[p];n.bufferSubData(h,g.start*d.BYTES_PER_ELEMENT,d,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o,c){return o.start-c.start}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=t.get(o);c&&(n.deleteBuffer(c.buffer),t.delete(o))}function l(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let d=t.get(o);(!d||d.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let h=t.get(o);if(h===void 0)t.set(o,e(o,c));else if(h.version<o.version){if(h.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,o,c),h.version=o.version}}return{get:r,remove:a,update:l}}var Ng=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ug=`#ifdef USE_ALPHAHASH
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
#endif`,Bg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Og=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,zg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,kg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Vg=`#ifdef USE_AOMAP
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
#endif`,Gg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Hg=`#ifdef USE_BATCHING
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
#endif`,Wg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Xg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Yg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,qg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Zg=`#ifdef USE_IRIDESCENCE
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
#endif`,Jg=`#ifdef USE_BUMPMAP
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
#endif`,$g=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Kg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,jg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Qg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,tx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,ex=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,nx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,ix=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,sx=`#define PI 3.141592653589793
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
} // validated`,rx=`vec3 transformedNormal = objectNormal;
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
#endif`,ax=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ox=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,lx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,cx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,hx="gl_FragColor = linearToOutputTexel( gl_FragColor );",ux=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,fx=`#ifdef USE_ENVMAP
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
#endif`,dx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,px=`#ifdef USE_ENVMAP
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
#endif`,mx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,gx=`#ifdef USE_ENVMAP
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
#endif`,xx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,_x=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,vx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,yx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Mx=`#ifdef USE_GRADIENTMAP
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
}`,bx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Sx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ax=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ex=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Tx=`#ifdef USE_ANISOTROPY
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
#endif`,wx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Cx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Rx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Fx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ix=`PhysicalMaterial material;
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
#endif`,Px=`uniform sampler2D dfgLUT;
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
}`,Lx=`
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
#endif`,Dx=`#if defined( RE_IndirectDiffuse )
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
#endif`,Nx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ux=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Bx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ox=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,zx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,kx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Vx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Gx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Hx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Wx=`#if defined( USE_POINTS_UV )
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
#endif`,Xx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Yx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,qx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Zx=`#if defined( USE_MORPHCOLORS )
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
#endif`,Jx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$x=`#ifdef USE_MORPHTARGETS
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
#endif`,Kx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,jx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Qx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,t_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,e_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,n_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,i_=`#ifdef USE_NORMALMAP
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
#endif`,s_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,r_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,a_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,o_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,l_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,c_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,h_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,u_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,f_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,d_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,p_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,m_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,g_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,x_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,__=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,v_=`float getShadowMask() {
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
}`,y_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,M_=`#ifdef USE_SKINNING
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
#endif`,b_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,S_=`#ifdef USE_SKINNING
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
#endif`,A_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,E_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,T_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,w_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,C_=`#ifdef USE_TRANSMISSION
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
#endif`,R_=`#ifdef USE_TRANSMISSION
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
#endif`,F_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,I_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,P_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,L_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,D_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,N_=`uniform sampler2D t2D;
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
}`,U_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,B_=`uniform float backgroundBlurriness;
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
}`,O_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,z_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,k_=`#include <common>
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
}`,V_=`#if DEPTH_PACKING == 3200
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
}`,G_=`#define DISTANCE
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
}`,H_=`#define DISTANCE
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
}`,W_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,X_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Y_=`uniform float scale;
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
}`,q_=`uniform vec3 diffuse;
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
}`,Z_=`#include <common>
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
}`,J_=`uniform vec3 diffuse;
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
}`,$_=`#define LAMBERT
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
}`,K_=`#define LAMBERT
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
}`,j_=`#define MATCAP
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
}`,Q_=`#define MATCAP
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
}`,tv=`#define NORMAL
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
}`,ev=`#define NORMAL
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
}`,nv=`#define PHONG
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
}`,iv=`#define PHONG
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
}`,sv=`#define STANDARD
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
}`,rv=`#define STANDARD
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
}`,av=`#define TOON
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
}`,ov=`#define TOON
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
}`,lv=`uniform float size;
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
}`,cv=`uniform vec3 diffuse;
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
}`,hv=`#include <common>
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
}`,uv=`uniform vec3 color;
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
}`,fv=`uniform float rotation;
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
}`,dv=`uniform vec3 diffuse;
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
}`,Ee={alphahash_fragment:Ng,alphahash_pars_fragment:Ug,alphamap_fragment:Bg,alphamap_pars_fragment:Og,alphatest_fragment:zg,alphatest_pars_fragment:kg,aomap_fragment:Vg,aomap_pars_fragment:Gg,batching_pars_vertex:Hg,batching_vertex:Wg,begin_vertex:Xg,beginnormal_vertex:Yg,bsdfs:qg,iridescence_fragment:Zg,bumpmap_pars_fragment:Jg,clipping_planes_fragment:$g,clipping_planes_pars_fragment:Kg,clipping_planes_pars_vertex:jg,clipping_planes_vertex:Qg,color_fragment:tx,color_pars_fragment:ex,color_pars_vertex:nx,color_vertex:ix,common:sx,defaultnormal_vertex:rx,displacementmap_pars_vertex:ax,displacementmap_vertex:ox,emissivemap_fragment:lx,emissivemap_pars_fragment:cx,colorspace_fragment:hx,colorspace_pars_fragment:ux,envmap_fragment:fx,envmap_common_pars_fragment:dx,envmap_pars_fragment:px,envmap_pars_vertex:mx,envmap_physical_pars_fragment:Tx,envmap_vertex:gx,fog_vertex:xx,fog_pars_vertex:_x,fog_fragment:vx,fog_pars_fragment:yx,gradientmap_pars_fragment:Mx,lightmap_pars_fragment:bx,lights_lambert_fragment:Sx,lights_lambert_pars_fragment:Ax,lights_pars_begin:Ex,lights_toon_fragment:wx,lights_toon_pars_fragment:Cx,lights_phong_fragment:Rx,lights_phong_pars_fragment:Fx,lights_physical_fragment:Ix,lights_physical_pars_fragment:Px,lights_fragment_begin:Lx,lights_fragment_maps:Dx,lights_fragment_end:Nx,lightprobes_pars_fragment:Ux,logdepthbuf_fragment:Bx,logdepthbuf_pars_fragment:Ox,logdepthbuf_pars_vertex:zx,logdepthbuf_vertex:kx,map_fragment:Vx,map_pars_fragment:Gx,map_particle_fragment:Hx,map_particle_pars_fragment:Wx,metalnessmap_fragment:Xx,metalnessmap_pars_fragment:Yx,morphinstance_vertex:qx,morphcolor_vertex:Zx,morphnormal_vertex:Jx,morphtarget_pars_vertex:$x,morphtarget_vertex:Kx,normal_fragment_begin:jx,normal_fragment_maps:Qx,normal_pars_fragment:t_,normal_pars_vertex:e_,normal_vertex:n_,normalmap_pars_fragment:i_,clearcoat_normal_fragment_begin:s_,clearcoat_normal_fragment_maps:r_,clearcoat_pars_fragment:a_,iridescence_pars_fragment:o_,opaque_fragment:l_,packing:c_,premultiplied_alpha_fragment:h_,project_vertex:u_,dithering_fragment:f_,dithering_pars_fragment:d_,roughnessmap_fragment:p_,roughnessmap_pars_fragment:m_,shadowmap_pars_fragment:g_,shadowmap_pars_vertex:x_,shadowmap_vertex:__,shadowmask_pars_fragment:v_,skinbase_vertex:y_,skinning_pars_vertex:M_,skinning_vertex:b_,skinnormal_vertex:S_,specularmap_fragment:A_,specularmap_pars_fragment:E_,tonemapping_fragment:T_,tonemapping_pars_fragment:w_,transmission_fragment:C_,transmission_pars_fragment:R_,uv_pars_fragment:F_,uv_pars_vertex:I_,uv_vertex:P_,worldpos_vertex:L_,background_vert:D_,background_frag:N_,backgroundCube_vert:U_,backgroundCube_frag:B_,cube_vert:O_,cube_frag:z_,depth_vert:k_,depth_frag:V_,distance_vert:G_,distance_frag:H_,equirect_vert:W_,equirect_frag:X_,linedashed_vert:Y_,linedashed_frag:q_,meshbasic_vert:Z_,meshbasic_frag:J_,meshlambert_vert:$_,meshlambert_frag:K_,meshmatcap_vert:j_,meshmatcap_frag:Q_,meshnormal_vert:tv,meshnormal_frag:ev,meshphong_vert:nv,meshphong_frag:iv,meshphysical_vert:sv,meshphysical_frag:rv,meshtoon_vert:av,meshtoon_frag:ov,points_vert:lv,points_frag:cv,shadow_vert:hv,shadow_frag:uv,sprite_vert:fv,sprite_frag:dv},Mo=class extends ri{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Ka(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ci(5,5,5),r=new Kn({name:"CubemapFromEquirect",uniforms:Er(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Cn,blending:yr});r.uniforms.tEquirect.value=e;let a=new De(s,r),l=e.minFilter;return e.minFilter===Sr&&(e.minFilter=Xn),new na(1,10,this).update(t,a),e.minFilter=l,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}},Qc=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new na(1,10,null),this._boxMesh=new De(new Ci(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===vs||t.mapping===js?(this._cubemapMaterial===null&&(this._cubemapMaterial=Wp(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Hp(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Wp(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Hp(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function th(n,t,e){return new Mo(n,{minFilter:Sr,generateMipmaps:t,type:Ii,colorSpace:Ga,depthBuffer:e})}function ca(n,t,e){return new Kn({name:n,uniforms:t,vertexShader:Ee.cube_vert,fragmentShader:e,side:Cn,blending:yr,depthTest:!1,depthWrite:!1})}function Hp(n){return ca(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Wp(n){return ca(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var pv=256,Xp=256,mv=512,cf=class{constructor(t){this._cubeMapGenerator=new Qc(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max($c(6/r),16),pv),l=Math.min(2*a,Xp),o=2/l,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-o*o/6,0)),.25*c);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=th(a,!1,!1),i.texture.minFilter=Xn);let d=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=gv());let u=this._blurMaterial.uniforms;return u.envMap.value=d.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(d.width/l),u.sourceSize.value=l,u.radius.value=a>16?Math.ceil(4*h/o):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===vs||t.mapping===js?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max($c(s),Xp),mv);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=th(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function gv(){return ca("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Ut={common:{diffuse:{value:new Kt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new _e},alphaMap:{value:null},alphaMapTransform:{value:new _e},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new _e}},envmap:{envMap:{value:null},envMapRotation:{value:new _e},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new _e}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new _e}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new _e},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new _e},normalScale:{value:new Yt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new _e},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new _e}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new _e}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new _e}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Kt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Kt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new _e},alphaTest:{value:0},uvTransform:{value:new _e}},sprite:{diffuse:{value:new Kt(16777215)},opacity:{value:1},center:{value:new Yt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new _e},alphaMap:{value:null},alphaMapTransform:{value:new _e},alphaTest:{value:0}}},Ki={basic:{uniforms:Vn([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.fog]),vertexShader:Ee.meshbasic_vert,fragmentShader:Ee.meshbasic_frag},lambert:{uniforms:Vn([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,Ut.lights,{emissive:{value:new Kt(0)},envMapIntensity:{value:1}}]),vertexShader:Ee.meshlambert_vert,fragmentShader:Ee.meshlambert_frag},phong:{uniforms:Vn([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,Ut.lights,{emissive:{value:new Kt(0)},specular:{value:new Kt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ee.meshphong_vert,fragmentShader:Ee.meshphong_frag},standard:{uniforms:Vn([Ut.common,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.roughnessmap,Ut.metalnessmap,Ut.fog,Ut.lights,{emissive:{value:new Kt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ee.meshphysical_vert,fragmentShader:Ee.meshphysical_frag},toon:{uniforms:Vn([Ut.common,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.gradientmap,Ut.fog,Ut.lights,{emissive:{value:new Kt(0)}}]),vertexShader:Ee.meshtoon_vert,fragmentShader:Ee.meshtoon_frag},matcap:{uniforms:Vn([Ut.common,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,{matcap:{value:null}}]),vertexShader:Ee.meshmatcap_vert,fragmentShader:Ee.meshmatcap_frag},points:{uniforms:Vn([Ut.points,Ut.fog]),vertexShader:Ee.points_vert,fragmentShader:Ee.points_frag},dashed:{uniforms:Vn([Ut.common,Ut.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ee.linedashed_vert,fragmentShader:Ee.linedashed_frag},depth:{uniforms:Vn([Ut.common,Ut.displacementmap]),vertexShader:Ee.depth_vert,fragmentShader:Ee.depth_frag},normal:{uniforms:Vn([Ut.common,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,{opacity:{value:1}}]),vertexShader:Ee.meshnormal_vert,fragmentShader:Ee.meshnormal_frag},sprite:{uniforms:Vn([Ut.sprite,Ut.fog]),vertexShader:Ee.sprite_vert,fragmentShader:Ee.sprite_frag},background:{uniforms:{uvTransform:{value:new _e},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ee.background_vert,fragmentShader:Ee.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new _e}},vertexShader:Ee.backgroundCube_vert,fragmentShader:Ee.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ee.cube_vert,fragmentShader:Ee.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ee.equirect_vert,fragmentShader:Ee.equirect_frag},distance:{uniforms:Vn([Ut.common,Ut.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ee.distance_vert,fragmentShader:Ee.distance_frag},shadow:{uniforms:Vn([Ut.lights,Ut.fog,{color:{value:new Kt(0)},opacity:{value:1}}]),vertexShader:Ee.shadow_vert,fragmentShader:Ee.shadow_frag}};Ki.physical={uniforms:Vn([Ki.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new _e},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new _e},clearcoatNormalScale:{value:new Yt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new _e},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new _e},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new _e},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new _e},sheen:{value:0},sheenColor:{value:new Kt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new _e},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new _e},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new _e},transmissionSamplerSize:{value:new Yt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new _e},attenuationDistance:{value:0},attenuationColor:{value:new Kt(0)},specularColor:{value:new Kt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new _e},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new _e},anisotropyVector:{value:new Yt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new _e}}]),vertexShader:Ee.meshphysical_vert,fragmentShader:Ee.meshphysical_frag};var Kc={r:0,b:0,g:0},xv=new Ne,um=new _e;um.set(-1,0,0,0,1,0,0,0,1);function _v(n,t,e,i,s,r){let a=new Kt(0),l=s===!0?0:1,o,c,h=null,d=0,u=null,m=new WeakMap,p=null;function S(P){let E=P.isScene===!0?P.background:null;if(E&&E.isTexture){let v=E.mapping;(v===vs||v===js||v===co||v===ho)&&P.backgroundBlurriness>0&&E.isPMREMTexture===!1?E=g(P):E=t.get(E)}return E}function g(P){let E=P.background,v=m.get(P);v===void 0&&(v={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){v.texture.removeEventListener("dispose",v.onTextureDispose),v.texture=null,v.renderTarget.dispose(),v.renderTarget=null}},m.set(P,v));let C=P.backgroundBlurriness;if(v.texture!==E||v.version!==E.pmremVersion||v.blurriness!==C){let k=E.image;if(!(k&&(E.isCubeTexture===!0?k.length===6&&k.includes(void 0)===!1:k.height>0)))return null;p===null&&(p=new cf(n)),v.renderTarget=p.fromTexture(E,C,v.renderTarget),v.texture!==E&&(v.texture!==null&&v.texture.removeEventListener("dispose",v.onTextureDispose),E.addEventListener("dispose",v.onTextureDispose),v.texture=E),v.version=E.pmremVersion,v.blurriness=C}return v.renderTarget.texture}function x(P){let E=!1,v=S(P);v===null?F(a,l):v&&v.isColor&&(F(v,1),E=!0);let C=n.xr.getEnvironmentBlendMode();C==="additive"?e.buffers.color.setClear(0,0,0,1,r):C==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||E)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function M(P,E){let v=S(E);v&&v.isCubeTexture?(c===void 0&&(c=new De(new Ci(1,1,1),new Kn({name:"BackgroundCubeMaterial",uniforms:Er(Ki.backgroundCube.uniforms),vertexShader:Ki.backgroundCube.vertexShader,fragmentShader:Ki.backgroundCube.fragmentShader,side:Cn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(C,k,U){this.matrixWorld.copyPosition(U.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(xv.makeRotationFromEuler(E.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(um),c.material.toneMapped=Ie.getTransfer(v.colorSpace)!==Ge,(h!==v||d!==v.version||u!==n.toneMapping)&&(c.material.needsUpdate=!0,h=v,d=v.version,u=n.toneMapping),c.layers.enableAll(),P.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(o===void 0&&(o=new De(new _r(2,2),new Kn({name:"BackgroundMaterial",uniforms:Er(Ki.background.uniforms),vertexShader:Ki.background.vertexShader,fragmentShader:Ki.background.fragmentShader,side:Ks,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),o.geometry.deleteAttribute("normal"),Object.defineProperty(o.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(o)),o.material.uniforms.t2D.value=v,o.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,o.material.toneMapped=Ie.getTransfer(v.colorSpace)!==Ge,v.matrixAutoUpdate===!0&&v.updateMatrix(),o.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||d!==v.version||u!==n.toneMapping)&&(o.material.needsUpdate=!0,h=v,d=v.version,u=n.toneMapping),o.layers.enableAll(),P.unshift(o,o.geometry,o.material,0,0,null))}function F(P,E){P.getRGB(Kc,Ku(n)),e.buffers.color.setClear(Kc.r,Kc.g,Kc.b,E,r)}function w(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),o!==void 0&&(o.geometry.dispose(),o.material.dispose(),o=void 0),m=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(P,E=1){a.set(P),l=E,F(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(P){l=P,F(a,l)},render:x,addToRenderList:M,dispose:w}}function vv(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,a=!1;function l(X,Y,G,$,et){let lt=!1,nt=d(X,$,G,Y);r!==nt&&(r=nt,c(r.object)),lt=m(X,$,G,et),lt&&p(X,$,G,et),et!==null&&t.update(et,n.ELEMENT_ARRAY_BUFFER),(lt||a)&&(a=!1,w(X,Y,G,$),et!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(et).buffer))}function o(){return n.createVertexArray()}function c(X){return n.bindVertexArray(X)}function h(X){return n.deleteVertexArray(X)}function d(X,Y,G,$){let et=$.wireframe===!0,lt=i[Y.id];lt===void 0&&(lt={},i[Y.id]=lt);let nt=X.isInstancedMesh===!0?X.id:0,ht=lt[nt];ht===void 0&&(ht={},lt[nt]=ht);let st=ht[G.id];st===void 0&&(st={},ht[G.id]=st);let pt=st[et];return pt===void 0&&(pt=u(o()),st[et]=pt),pt}function u(X){let Y=[],G=[],$=[];for(let et=0;et<e;et++)Y[et]=0,G[et]=0,$[et]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:Y,enabledAttributes:G,attributeDivisors:$,object:X,attributes:{},index:null}}function m(X,Y,G,$){let et=r.attributes,lt=Y.attributes,nt=0,ht=G.getAttributes();for(let st in ht)if(ht[st].location>=0){let Dt=et[st],Nt=lt[st];if(Nt===void 0&&(st==="instanceMatrix"&&X.instanceMatrix&&(Nt=X.instanceMatrix),st==="instanceColor"&&X.instanceColor&&(Nt=X.instanceColor)),Dt===void 0||Dt.attribute!==Nt||Nt&&Dt.data!==Nt.data)return!0;nt++}return r.attributesNum!==nt||r.index!==$}function p(X,Y,G,$){let et={},lt=Y.attributes,nt=0,ht=G.getAttributes();for(let st in ht)if(ht[st].location>=0){let Dt=lt[st];Dt===void 0&&(st==="instanceMatrix"&&X.instanceMatrix&&(Dt=X.instanceMatrix),st==="instanceColor"&&X.instanceColor&&(Dt=X.instanceColor));let Nt={};Nt.attribute=Dt,Dt&&Dt.data&&(Nt.data=Dt.data),et[st]=Nt,nt++}r.attributes=et,r.attributesNum=nt,r.index=$}function S(){let X=r.newAttributes;for(let Y=0,G=X.length;Y<G;Y++)X[Y]=0}function g(X){x(X,0)}function x(X,Y){let G=r.newAttributes,$=r.enabledAttributes,et=r.attributeDivisors;G[X]=1,$[X]===0&&(n.enableVertexAttribArray(X),$[X]=1),et[X]!==Y&&(n.vertexAttribDivisor(X,Y),et[X]=Y)}function M(){let X=r.newAttributes,Y=r.enabledAttributes;for(let G=0,$=Y.length;G<$;G++)Y[G]!==X[G]&&(n.disableVertexAttribArray(G),Y[G]=0)}function F(X,Y,G,$,et,lt,nt){nt===!0?n.vertexAttribIPointer(X,Y,G,et,lt):n.vertexAttribPointer(X,Y,G,$,et,lt)}function w(X,Y,G,$){S();let et=$.attributes,lt=G.getAttributes(),nt=Y.defaultAttributeValues;for(let ht in lt){let st=lt[ht];if(st.location>=0){let pt=et[ht];if(pt===void 0&&(ht==="instanceMatrix"&&X.instanceMatrix&&(pt=X.instanceMatrix),ht==="instanceColor"&&X.instanceColor&&(pt=X.instanceColor)),pt!==void 0){let Dt=pt.normalized,Nt=pt.itemSize,ce=t.get(pt);if(ce===void 0)continue;let Q=ce.buffer,Et=ce.type,Ht=ce.bytesPerElement,Qt=Et===n.INT||Et===n.UNSIGNED_INT||pt.gpuType===fc;if(pt.isInterleavedBufferAttribute){let Pt=pt.data,pe=Pt.isInterleavedBuffer===!0?Pt.stride:Pt.itemSize,rn=pt.offset;if(Pt.isInstancedInterleavedBuffer||Pt.isInstancedBufferAttribute){for(let te=0;te<st.locationSize;te++)x(st.location+te,Pt.meshPerAttribute);X.isInstancedMesh!==!0&&$._maxInstanceCount===void 0&&($._maxInstanceCount=Pt.meshPerAttribute*Pt.count)}else for(let te=0;te<st.locationSize;te++)g(st.location+te);n.bindBuffer(n.ARRAY_BUFFER,Q);for(let te=0;te<st.locationSize;te++)F(st.location+te,Nt/st.locationSize,Et,Dt,pe*Ht,(rn+Nt/st.locationSize*te)*Ht,Qt)}else{if(pt.isInstancedBufferAttribute){for(let Pt=0;Pt<st.locationSize;Pt++)x(st.location+Pt,pt.meshPerAttribute);X.isInstancedMesh!==!0&&$._maxInstanceCount===void 0&&($._maxInstanceCount=pt.meshPerAttribute*pt.count)}else for(let Pt=0;Pt<st.locationSize;Pt++)g(st.location+Pt);n.bindBuffer(n.ARRAY_BUFFER,Q);for(let Pt=0;Pt<st.locationSize;Pt++)F(st.location+Pt,Nt/st.locationSize,Et,Dt,Nt*Ht,Nt/st.locationSize*Pt*Ht,Qt)}}else if(nt!==void 0){let Dt=nt[ht];if(Dt!==void 0)switch(Dt.length){case 2:n.vertexAttrib2fv(st.location,Dt);break;case 3:n.vertexAttrib3fv(st.location,Dt);break;case 4:n.vertexAttrib4fv(st.location,Dt);break;default:n.vertexAttrib1fv(st.location,Dt)}}}}M()}function P(){k();for(let X in i){let Y=i[X];for(let G in Y){let $=Y[G];for(let et in $){let lt=$[et];for(let nt in lt)h(lt[nt].object),delete lt[nt];delete $[et]}}delete i[X]}}function E(X){if(i[X.id]===void 0)return;let Y=i[X.id];for(let G in Y){let $=Y[G];for(let et in $){let lt=$[et];for(let nt in lt)h(lt[nt].object),delete lt[nt];delete $[et]}}delete i[X.id]}function v(X){for(let Y in i){let G=i[Y];for(let $ in G){let et=G[$];if(et[X.id]===void 0)continue;let lt=et[X.id];for(let nt in lt)h(lt[nt].object),delete lt[nt];delete et[X.id]}}}function C(X){for(let Y in i){let G=i[Y],$=X.isInstancedMesh===!0?X.id:0,et=G[$];if(et!==void 0){for(let lt in et){let nt=et[lt];for(let ht in nt)h(nt[ht].object),delete nt[ht];delete et[lt]}delete G[$],Object.keys(G).length===0&&delete i[Y]}}}function k(){U(),a=!0,r!==s&&(r=s,c(r.object))}function U(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:l,reset:k,resetDefaultState:U,dispose:P,releaseStatesOfGeometry:E,releaseStatesOfObject:C,releaseStatesOfProgram:v,initAttributes:S,enableAttribute:g,disableUnusedAttributes:M}}function yv(n,t,e){let i;function s(o){i=o}function r(o,c){n.drawArrays(i,o,c),e.update(c,i,1)}function a(o,c,h){h!==0&&(n.drawArraysInstanced(i,o,c,h),e.update(c,i,h))}function l(o,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,o,0,c,0,h);let u=0;for(let m=0;m<h;m++)u+=c[m];e.update(u,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=l}function Mv(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let v=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(v){return!(v!==Pi&&i.convert(v)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(v){let C=v===Ii&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(v!==jn&&v!==qn&&!C&&i.convert(v)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function o(v){if(v==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=o(c);h!==c&&(de("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&de("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&de("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let m=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),S=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),x=n.getParameter(n.MAX_VERTEX_ATTRIBS),M=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),F=n.getParameter(n.MAX_VARYING_VECTORS),w=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),P=n.getParameter(n.MAX_SAMPLES),E=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:o,textureFormatReadable:a,textureTypeReadable:l,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:m,maxVertexTextures:p,maxTextureSize:S,maxCubemapSize:g,maxAttributes:x,maxVertexUniforms:M,maxVaryings:F,maxFragmentUniforms:w,maxSamples:P,samples:E}}function bv(n){let t=this,e=null,i=0,s=!1,r=!1,a=new wi,l=new _e,o={value:null,needsUpdate:!1};this.uniform=o,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let m=d.length!==0||u||i!==0||s;return s=u,i=d.length,m},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,m){let p=d.clippingPlanes,S=d.clipIntersection,g=d.clipShadows,x=n.get(d);if(!s||p===null||p.length===0||r&&!g)r?h(null):c();else{let M=r?0:i,F=M*4,w=x.clippingState||null;o.value=w,w=h(p,u,F,m);for(let P=0;P!==F;++P)w[P]=e[P];x.clippingState=w,this.numIntersection=S?this.numPlanes:0,this.numPlanes+=M}};function c(){o.value!==e&&(o.value=e,o.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(d,u,m,p){let S=d!==null?d.length:0,g=null;if(S!==0){if(g=o.value,p!==!0||g===null){let x=m+S*4,M=u.matrixWorldInverse;l.getNormalMatrix(M),(g===null||g.length<x)&&(g=new Float32Array(x));for(let F=0,w=m;F!==S;++F,w+=4)a.copy(d[F]).applyMatrix4(M,l),a.normal.toArray(g,w),g[w+3]=a.constant}o.value=g,o.needsUpdate=!0}return t.numPlanes=S,t.numIntersection=0,g}}var Yp=256,Sv=3,Av=20,fm=256,dm=16,Ev=3,Tv=new V,wv=new Kt,oa=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Qc(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:a=256,position:l=Tv}=r,o=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let d=o.autoClear,u=o.autoClearColor,m=o.autoClearDepth,p=o.autoClearStencil,S=t.background;o.autoClear=!0,o.autoClearColor=!0,o.autoClearDepth=!0,o.autoClearStencil=!0,S===null&&(t.background=o.getClearColor(wv));let g=new na(i,s,h);return g.position.copy(l),g.update(o,t),o.autoClear=d,o.autoClearColor=u,o.autoClearDepth=m,o.autoClearStencil=p,t.background=S,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Yp,$c(t))}_fromTexture(t,e){t.mapping===vs||t.mapping===js?this._setSize(t.image.length===0?Yp:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=th(t,!1,!1),i=Math.log2(t)-Sv;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=th(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Cv(),this._integrationMaterial=Rv());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/dm);for(let a=0;a<=i;a++){let l=n.lodToRoughness(a,i);if(a>i-Ev)r.roughness.value=l,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let o=l>0?Math.log2(e)+.5*Math.log2(6/(fm*Math.pow(l,4)))+.5:0;s.roughness.value=l,s.lodBias.value=o,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Fv());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,i),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,i)}};function Cv(){return ca("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${fm}u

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
	`)}function Rv(){return ca("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:dm}},`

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
	`)}function Fv(){return ca("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Av}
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
	`)}function Iv(n){let t=new WeakMap,e=new WeakMap,i=null;function s(u,m=!1){return u==null?null:m?a(u):r(u)}function r(u){if(u&&u.isTexture){let m=u.mapping;if(m===co||m===ho)if(t.has(u)){let p=t.get(u).texture;return l(p,u.mapping)}else{let p=u.image;if(p&&p.height>0){let S=new Mo(p.height);return S.fromEquirectangularTexture(n,u),t.set(u,S),u.addEventListener("dispose",c),l(S.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let m=u.mapping,p=m===co||m===ho,S=m===vs||m===js;if(p||S){let g=e.get(u),x=g!==void 0?g.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==x)return i===null&&(i=new oa(n)),g=p?i.fromEquirectangular(u,g):i.fromCubemap(u,g),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),g.texture;if(g!==void 0)return g.texture;{let M=u.image;return p&&M&&M.height>0||S&&M&&o(M)?(i===null&&(i=new oa(n)),g=p?i.fromEquirectangular(u):i.fromCubemap(u),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),u.addEventListener("dispose",h),g.texture):null}}}return u}function l(u,m){return m===co?u.mapping=vs:m===ho&&(u.mapping=js),u}function o(u){let m=0,p=6;for(let S=0;S<p;S++)u[S]!==void 0&&m++;return m===p}function c(u){let m=u.target;m.removeEventListener("dispose",c);let p=t.get(m);p!==void 0&&(t.delete(m),p.dispose())}function h(u){let m=u.target;m.removeEventListener("dispose",h);let p=e.get(m);p!==void 0&&(e.delete(m),p.dispose())}function d(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:d}}function Pv(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Vi("WebGLRenderer: "+i+" extension not supported."),s}}}function Lv(n,t,e,i){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function l(p){o(p.target)}function o(p){p.index!==null&&t.remove(p.index);for(let g in p.attributes)t.remove(p.attributes[g]);p.removeEventListener("dispose",l),delete s[p.id],a.unregister(p);let S=r.get(p);S&&(t.remove(S),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,S){return s[S.id]!==void 0||(S.addEventListener("dispose",l),s[S.id]=new WeakRef(S),a.register(S,S.id,S),e.memory.geometries++),S}function h(p){let S=p.attributes;for(let g in S)t.update(S[g],n.ARRAY_BUFFER)}function d(p){let S=p.index,g=p.attributes.position,x=0;if(g===void 0)return;let M=S!==null?S.count:g.count-1,F=g.count>=65535?gr:mr,w=new F(Math.ceil(M/3)*6,1),P=w.array;if(S!==null){let v=S.array;x=S.version;for(let C=0,k=0;C<M;C+=3){let U=v[C+0],X=v[C+1],Y=v[C+2];P[k++]=U,P[k++]=X,P[k++]=X,P[k++]=Y,P[k++]=Y,P[k++]=U}}else{x=g.version;for(let v=0,C=0;v<M;v+=3){let k=v+0,U=v+1,X=v+2;P[C++]=k,P[C++]=U,P[C++]=U,P[C++]=X,P[C++]=X,P[C++]=k}}w.version=x;let E=r.get(p);E&&t.remove(E),r.set(p,w)}function u(p){let S=r.get(p);if(S){let g=p.index;g!==null&&S.version<g.version&&d(p)}else d(p);return r.get(p)}function m(){for(let p in s){let S=s[p].deref();S!==void 0&&o(S)}}return{get:c,update:h,getWireframeAttribute:u,dispose:m}}function Dv(n,t,e){let i;function s(d){i=d}let r,a;function l(d){r=d.type,a=d.bytesPerElement}function o(d,u){n.drawElements(i,u,r,d*a),e.update(u,i,1)}function c(d,u,m){m!==0&&(n.drawElementsInstanced(i,u,r,d*a,m),e.update(u,i,m))}function h(d,u,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,d,0,m);let S=0;for(let g=0;g<m;g++)S+=u[g];e.update(S,i,1)}this.setMode=s,this.setIndex=l,this.render=o,this.renderInstances=c,this.renderMultiDraw=h}function Nv(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,l){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=l*(r/3);break;case n.LINES:e.lines+=l*(r/2);break;case n.LINE_STRIP:e.lines+=l*(r-1);break;case n.LINE_LOOP:e.lines+=l*r;break;case n.POINTS:e.points+=l*r;break;default:fe("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function Uv(n,t,e){let i=new WeakMap,s=new Xe;function r(a,l,o){let c=a.morphTargetInfluences,h=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,d=h!==void 0?h.length:0,u=i.get(l);if(u===void 0||u.count!==d){let k=function(){v.dispose(),i.delete(l),l.removeEventListener("dispose",k)};u!==void 0&&u.texture.dispose();let m=l.morphAttributes.position!==void 0,p=l.morphAttributes.normal!==void 0,S=l.morphAttributes.color!==void 0,g=l.morphAttributes.position||[],x=l.morphAttributes.normal||[],M=l.morphAttributes.color||[],F=0;m===!0&&(F=1),p===!0&&(F=2),S===!0&&(F=3);let w=l.attributes.position.count*F,P=1;w>t.maxTextureSize&&(P=Math.ceil(w/t.maxTextureSize),w=t.maxTextureSize);let E=new Float32Array(w*P*4*d),v=new Xa(E,w,P,d);v.type=qn,v.needsUpdate=!0;let C=F*4;for(let U=0;U<d;U++){let X=g[U],Y=x[U],G=M[U],$=w*P*4*U;for(let et=0;et<X.count;et++){let lt=et*C;m===!0&&(s.fromBufferAttribute(X,et),E[$+lt+0]=s.x,E[$+lt+1]=s.y,E[$+lt+2]=s.z,E[$+lt+3]=0),p===!0&&(s.fromBufferAttribute(Y,et),E[$+lt+4]=s.x,E[$+lt+5]=s.y,E[$+lt+6]=s.z,E[$+lt+7]=0),S===!0&&(s.fromBufferAttribute(G,et),E[$+lt+8]=s.x,E[$+lt+9]=s.y,E[$+lt+10]=s.z,E[$+lt+11]=G.itemSize===4?s.w:1)}}u={count:d,texture:v,size:new Yt(w,P)},i.set(l,u),l.addEventListener("dispose",k)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)o.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let m=0;for(let S=0;S<c.length;S++)m+=c[S];let p=l.morphTargetsRelative?1:1-m;o.getUniforms().setValue(n,"morphTargetBaseInfluence",p),o.getUniforms().setValue(n,"morphTargetInfluences",c)}o.getUniforms().setValue(n,"morphTargetsTexture",u.texture,e),o.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:r}}function Bv(n,t,e,i,s){let r=new WeakMap;function a(c){let h=s.render.frame,d=c.geometry,u=t.get(c,d);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),r.get(c)!==h&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let m=c.skeleton;r.get(m)!==h&&(m.update(),r.set(m,h))}return u}function l(){r=new WeakMap}function o(c){let h=c.target;h.removeEventListener("dispose",o),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:l}}var Ov={[Fu]:"LINEAR_TONE_MAPPING",[Iu]:"REINHARD_TONE_MAPPING",[Pu]:"CINEON_TONE_MAPPING",[Lu]:"ACES_FILMIC_TONE_MAPPING",[Nu]:"AGX_TONE_MAPPING",[br]:"NEUTRAL_TONE_MAPPING",[Du]:"CUSTOM_TONE_MAPPING"};function zv(n,t,e,i,s,r){let a=new ri(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),l=null,o=null,c=null,h=new dn;h.setAttribute("position",new Oe([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Oe([0,2,0,0,2,0],2));let d=new Jl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new De(h,d),m=new oo(-1,1,1,-1,0,1),p=null,S=null,g=!1,x,M=null,F=[],w=!1,P=performance.now();this.setSize=function(E,v){a.setSize(E,v),l!==null&&l.setSize(E,v),o!==null&&o.setSize(E,v);for(let C=0;C<F.length;C++){let k=F[C];k.setSize&&k.setSize(E,v)}},this.setEffects=function(E){F=E,w=F.length>0&&F[0].isRenderPass===!0;let v=a.width,C=a.height;F.length>0&&l===null&&(l=new ri(v,C,{type:Ii,depthBuffer:!1,stencilBuffer:!1}),o=new ri(v,C,{type:Ii,depthBuffer:!1,stencilBuffer:!1}));let k=s===!0&&F.some(U=>U.needsDepthTexture===!0);k!==(a.depthTexture!==null)&&(k===!0&&c===null&&(c=new gs(v,C),r===!0&&(c.format=Ji,c.type=Ar)),a.dispose(),a.depthTexture=k?c:null,a.resolveDepthBuffer=k,a.storeMultisampledDepthBuffer=k);for(let U=0;U<F.length;U++){let X=F[U];X.setSize&&X.setSize(v,C),k&&X.needsDepthTexture===!0&&X.setDepthTexture&&X.setDepthTexture(c)}},this.begin=function(E,v){if(g||E.toneMapping===Zi&&F.length===0)return!1;if(M=v,v!==null){let C=v.width,k=v.height;(a.width!==C||a.height!==k)&&this.setSize(C,k)}return w===!1&&E.setRenderTarget(a),x=E.toneMapping,E.toneMapping=Zi,!0},this.hasRenderPass=function(){return w},this.end=function(E){E.toneMapping=x,g=!0;let v=performance.now(),C=(v-P)/1e3;P=v;let k=a,U=l;for(let X=0;X<F.length;X++){let Y=F[X];Y.enabled!==!1&&(Y.render(E,U,k,C),Y.needsSwap!==!1&&(k=U,U=U===l?o:l))}if(p!==E.outputColorSpace||S!==E.toneMapping){p=E.outputColorSpace,S=E.toneMapping,d.defines={},Ie.getTransfer(p)===Ge&&(d.defines.SRGB_TRANSFER="");let X=Ov[S];X&&(d.defines[X]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=k.texture,E.setRenderTarget(M),E.render(u,m),M=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),l!==null&&l.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),h.dispose(),d.dispose()}}var pm=new $n,mm=new gs(1,1),gm=new ja(1),xm=new Xa,_m=new zl,vm=new Ka,qp=[],Zp=[],Jp=new Float32Array(16),$p=new Float32Array(9),Kp=new Float32Array(4);function ha(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=qp[s];if(r===void 0&&(r=new Float32Array(s),qp[s]=r),t!==0){i.toArray(r,0);for(let a=1,l=0;a!==t;++a)l+=e,n[a].toArray(r,l)}return r}function bn(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Sn(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function eh(n,t){let e=Zp[t];e===void 0&&(e=new Int32Array(t),Zp[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function kv(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function Vv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(bn(e,t))return;n.uniform2fv(this.addr,t),Sn(e,t)}}function Gv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(bn(e,t))return;n.uniform3fv(this.addr,t),Sn(e,t)}}function Hv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(bn(e,t))return;n.uniform4fv(this.addr,t),Sn(e,t)}}function Wv(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(bn(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Sn(e,t)}else{if(bn(e,i))return;Kp.set(i),n.uniformMatrix2fv(this.addr,!1,Kp),Sn(e,i)}}function Xv(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(bn(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Sn(e,t)}else{if(bn(e,i))return;$p.set(i),n.uniformMatrix3fv(this.addr,!1,$p),Sn(e,i)}}function Yv(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(bn(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Sn(e,t)}else{if(bn(e,i))return;Jp.set(i),n.uniformMatrix4fv(this.addr,!1,Jp),Sn(e,i)}}function qv(n,t){let e=this.cache;t=Number(t),e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function Zv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(bn(e,t))return;n.uniform2iv(this.addr,t),Sn(e,t)}}function Jv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(bn(e,t))return;n.uniform3iv(this.addr,t),Sn(e,t)}}function $v(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(bn(e,t))return;n.uniform4iv(this.addr,t),Sn(e,t)}}function Kv(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function jv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(bn(e,t))return;n.uniform2uiv(this.addr,t),Sn(e,t)}}function Qv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(bn(e,t))return;n.uniform3uiv(this.addr,t),Sn(e,t)}}function t1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(bn(e,t))return;n.uniform4uiv(this.addr,t),Sn(e,t)}}function nh(n){return n.version===0&&(n.compareFunction=Yu,n.needsUpdate=!0),n}function e1(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=nh(mm):r=pm,e.setTexture2D(t||r,s)}function n1(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||_m,s)}function i1(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=nh(gm):r=vm,e.setTextureCube(t||r,s)}function s1(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||xm,s)}function r1(n){switch(n){case 5126:return kv;case 35664:return Vv;case 35665:return Gv;case 35666:return Hv;case 35674:return Wv;case 35675:return Xv;case 35676:return Yv;case 5124:case 35670:return qv;case 35667:case 35671:return Zv;case 35668:case 35672:return Jv;case 35669:case 35673:return $v;case 5125:return Kv;case 36294:return jv;case 36295:return Qv;case 36296:return t1;case 35678:case 36198:case 36298:case 36306:case 35682:return e1;case 35679:case 36299:case 36307:return n1;case 35680:case 36300:case 36308:case 36293:return i1;case 36289:case 36303:case 36311:case 36292:return s1}}function a1(n,t){n.uniform1fv(this.addr,t)}function o1(n,t){let e=ha(t,this.size,2);n.uniform2fv(this.addr,e)}function l1(n,t){let e=ha(t,this.size,3);n.uniform3fv(this.addr,e)}function c1(n,t){let e=ha(t,this.size,4);n.uniform4fv(this.addr,e)}function h1(n,t){let e=ha(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function u1(n,t){let e=ha(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function f1(n,t){let e=ha(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function d1(n,t){n.uniform1iv(this.addr,t)}function p1(n,t){n.uniform2iv(this.addr,t)}function m1(n,t){n.uniform3iv(this.addr,t)}function g1(n,t){n.uniform4iv(this.addr,t)}function x1(n,t){n.uniform1uiv(this.addr,t)}function _1(n,t){n.uniform2uiv(this.addr,t)}function v1(n,t){n.uniform3uiv(this.addr,t)}function y1(n,t){n.uniform4uiv(this.addr,t)}function M1(n,t,e){let i=this.cache,s=t.length,r=eh(e,s);bn(i,r)||(n.uniform1iv(this.addr,r),Sn(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=nh(mm):a=pm;for(let l=0;l!==s;++l)e.setTexture2D(t[l]||a,r[l])}function b1(n,t,e){let i=this.cache,s=t.length,r=eh(e,s);bn(i,r)||(n.uniform1iv(this.addr,r),Sn(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||_m,r[a])}function S1(n,t,e){let i=this.cache,s=t.length,r=eh(e,s);bn(i,r)||(n.uniform1iv(this.addr,r),Sn(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=nh(gm):a=vm;for(let l=0;l!==s;++l)e.setTextureCube(t[l]||a,r[l])}function A1(n,t,e){let i=this.cache,s=t.length,r=eh(e,s);bn(i,r)||(n.uniform1iv(this.addr,r),Sn(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||xm,r[a])}function E1(n){switch(n){case 5126:return a1;case 35664:return o1;case 35665:return l1;case 35666:return c1;case 35674:return h1;case 35675:return u1;case 35676:return f1;case 5124:case 35670:return d1;case 35667:case 35671:return p1;case 35668:case 35672:return m1;case 35669:case 35673:return g1;case 5125:return x1;case 36294:return _1;case 36295:return v1;case 36296:return y1;case 35678:case 36198:case 36298:case 36306:case 35682:return M1;case 35679:case 36299:case 36307:return b1;case 35680:case 36300:case 36308:case 36293:return S1;case 36289:case 36303:case 36311:case 36292:return A1}}var hf=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=r1(e.type)}},uf=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=E1(e.type)}},ff=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let l=s[r];l.setValue(t,e[l.id],i)}}},of=/(\w+)(\])?(\[|\.)?/g;function jp(n,t){n.seq.push(t),n.map[t.id]=t}function T1(n,t,e){let i=n.name,s=i.length;for(of.lastIndex=0;;){let r=of.exec(i),a=of.lastIndex,l=r[1],o=r[2]==="]",c=r[3];if(o&&(l=l|0),c===void 0||c==="["&&a+2===s){jp(e,c===void 0?new hf(l,n,t):new uf(l,n,t));break}else{let d=e.map[l];d===void 0&&(d=new ff(l),jp(e,d)),e=d}}}var aa=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let l=t.getActiveUniform(e,a),o=t.getUniformLocation(e,l.name);T1(l,o,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){let l=e[r],o=i[l.id];o.needsUpdate!==!1&&l.setValue(t,o.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&i.push(a)}return i}};function Qp(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var w1=37297,C1=0;function R1(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let l=a+1;i.push(`${l===t?">":" "} ${l}: ${e[a]}`)}return i.join(`
`)}var tm=new _e;function F1(n){Ie._getMatrix(tm,Ie.workingColorSpace,n);let t=`mat3( ${tm.elements.map(e=>e.toFixed(4))} )`;switch(Ie.getTransfer(n)){case Ha:return[t,"LinearTransferOETF"];case Ge:return[t,"sRGBTransferOETF"];default:return de("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function em(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let l=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+R1(n.getShaderSource(t),l)}else return r}function I1(n,t){let e=F1(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var P1={[Fu]:"Linear",[Iu]:"Reinhard",[Pu]:"Cineon",[Lu]:"ACESFilmic",[Nu]:"AgX",[br]:"Neutral",[Du]:"Custom"};function L1(n,t){let e=P1[t];return e===void 0?(de("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var jc=new V;function D1(){Ie.getLuminanceCoefficients(jc);let n=jc.x.toFixed(4),t=jc.y.toFixed(4),e=jc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function N1(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(yo).join(`
`)}function U1(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function B1(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),a=r.name,l=1;r.type===n.FLOAT_MAT2&&(l=2),r.type===n.FLOAT_MAT3&&(l=3),r.type===n.FLOAT_MAT4&&(l=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:l}}return e}function yo(n){return n!==""}function nm(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function im(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var O1=/^[ \t]*#include +<([\w\d./]+)>/gm;function df(n){return n.replace(O1,z1)}function z1(n,t){let e=Ee[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return df(e)}var k1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function sm(n){return n.replace(k1,V1)}function V1(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function rm(n){let t=`precision ${n.precision} float;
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
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var G1={[vr]:"SHADOWMAP_TYPE_PCF",[ia]:"SHADOWMAP_TYPE_VSM"};function H1(n){return G1[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var W1={[js]:"ENVMAP_MODE_REFRACTION"};function X1(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":W1[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Y1={[Ru]:"ENVMAP_BLENDING_MULTIPLY",[Sp]:"ENVMAP_BLENDING_MIX",[Ap]:"ENVMAP_BLENDING_ADD"};function q1(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":Y1[n.combine]||"ENVMAP_BLENDING_NONE"}function Z1(n,t,e,i){let s=n.getContext(),r=e.defines,a=e.vertexShader,l=e.fragmentShader,o=H1(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=X1(e),d=q1(e),u=N1(e),m=U1(r),p=s.createProgram(),S,g,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(S=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(yo).join(`
`),S.length>0&&(S+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(yo).join(`
`),g.length>0&&(g+=`
`)):(S=[rm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+o:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(yo).join(`
`),g=[rm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+o:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Zi?"#define TONE_MAPPING":"",e.toneMapping!==Zi?Ee.tonemapping_pars_fragment:"",e.toneMapping!==Zi?L1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ee.colorspace_pars_fragment,I1("linearToOutputTexel",e.outputColorSpace),D1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(yo).join(`
`)),a=df(a),a=nm(a,e),a=im(a,e),l=df(l),l=nm(l,e),l=im(l,e),a=sm(a),l=sm(l),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,S=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,g=["#define varying in",e.glslVersion===qu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===qu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let M=x+S+a,F=x+g+l,w=Qp(s,s.VERTEX_SHADER,M),P=Qp(s,s.FRAGMENT_SHADER,F);s.attachShader(p,w),s.attachShader(p,P),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function E(U){if(n.debug.checkShaderErrors){let X=s.getProgramInfoLog(p)||"",Y=s.getShaderInfoLog(w)||"",G=s.getShaderInfoLog(P)||"",$=X.trim(),et=Y.trim(),lt=G.trim(),nt=!0,ht=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(nt=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,p,w,P);else{let st=em(s,w,"vertex"),pt=em(s,P,"fragment");fe("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+U.name+`
Material Type: `+U.type+`

Program Info Log: `+$+`
`+st+`
`+pt)}else $!==""?de("WebGLProgram: Program Info Log:",$):(et===""||lt==="")&&(ht=!1);ht&&(U.diagnostics={runnable:nt,programLog:$,vertexShader:{log:et,prefix:S},fragmentShader:{log:lt,prefix:g}})}s.deleteShader(w),s.deleteShader(P),v=new aa(s,p),C=B1(s,p)}let v;this.getUniforms=function(){return v===void 0&&E(this),v};let C;this.getAttributes=function(){return C===void 0&&E(this),C};let k=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return k===!1&&(k=s.getProgramParameter(p,w1)),k},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=C1++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=w,this.fragmentShader=P,this}var J1=0,pf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new mf(t),e.set(t,i)),i}},mf=class{constructor(t){this.id=J1++,this.code=t,this.usedTimes=0}};function $1(n){return n===Qs||n===go||n===xo}function K1(n,t,e,i,s,r){let a=new Ya,l=new pf,o=new Set,c=[],h=new Map,d=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(v){return o.add(v),v===0?"uv":`uv${v}`}function p(v,C,k,U,X,Y){let G=U.fog,$=X.geometry,et=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?U.environment:null,lt=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,nt=t.get(v.envMap||et,lt),ht=u[v.type],st=i.precision;v.precision!==null&&(st=i.getMaxPrecision(v.precision),st!==v.precision&&de("WebGLProgram.getParameters:",v.precision,"not supported, using",st,"instead."));let pt=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,Dt=pt!==void 0?pt.length:0,Nt=0;$.morphAttributes.position!==void 0&&(Nt=1),$.morphAttributes.normal!==void 0&&(Nt=2),$.morphAttributes.color!==void 0&&(Nt=3);let ce,Q,Et,Ht;if(ht){let b=Ki[ht];ce=b.vertexShader,Q=b.fragmentShader}else{ce=v.vertexShader,Q=v.fragmentShader;let b=l.getVertexShaderStage(v),A=l.getFragmentShaderStage(v);l.update(v,b,A),Et=b.id,Ht=A.id}let Qt=n.getRenderTarget(),Pt=n.state.buffers.depth.getReversed(),pe=X.isInstancedMesh===!0,rn=X.isBatchedMesh===!0,te=!!v.map,Ue=!!v.matcap,Ze=!!nt,Re=Ze&&nt.isPMREMTexture===!0,vn=!!v.aoMap,$e=!!v.lightMap,Wn=!!v.bumpMap&&v.wireframe===!1,Be=!!v.normalMap,Bn=!!v.displacementMap,mn=!!v.emissiveMap,In=!!v.metalnessMap,On=!!v.roughnessMap,Pn=v.anisotropy>0,H=v.clearcoat>0,Ln=v.diffuseRoughness>0,He=v.dispersion>0,We=v.retroreflectivity>0,Rt=v.iridescence>0,fn=v.sheen>0,ne=v.transmission>0,he=Pn&&!!v.anisotropyMap,L=H&&!!v.clearcoatMap,T=H&&!!v.clearcoatNormalMap,J=H&&!!v.clearcoatRoughnessMap,gt=Ln&&!!v.diffuseRoughnessMap,ct=Rt&&!!v.iridescenceMap,At=Rt&&!!v.iridescenceThicknessMap,Tt=fn&&!!v.sheenColorMap,at=fn&&!!v.sheenRoughnessMap,ot=!!v.specularMap,wt=!!v.specularColorMap,Wt=!!v.specularIntensityMap,z=ne&&!!v.transmissionMap,it=ne&&!!v.thicknessMap,mt=!!v.gradientMap,Mt=!!v.alphaMap,Ft=v.alphaTest>0,Lt=!!v.alphaHash,se=!!v.extensions,ut=Zi;v.toneMapped&&(Qt===null||Qt.isXRRenderTarget===!0)&&(ut=n.toneMapping);let Se=Re?nt.isCompressedCubeTexture?nt.image[0].mipmaps:nt.mipmaps:null,_={shaderID:ht,shaderType:v.type,shaderName:v.name,vertexShader:ce,fragmentShader:Q,defines:v.defines,customVertexShaderID:Et,customFragmentShaderID:Ht,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:st,batching:rn,batchingColor:rn&&X._colorsTexture!==null,instancing:pe,instancingColor:pe&&X.instanceColor!==null,instancingMorph:pe&&X.morphTexture!==null,outputColorSpace:Qt===null?n.outputColorSpace:Qt.isXRRenderTarget===!0?Qt.texture.colorSpace:Ie.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:te,matcap:Ue,envMap:Ze,envMapMode:Ze&&nt.mapping,envMapPMREM:Re,envMapMaxLod:Re?Se.length-1:null,envMapSize:Re?Se[0].width:null,aoMap:vn,lightMap:$e,bumpMap:Wn,normalMap:Be,displacementMap:Bn,emissiveMap:mn,normalMapObjectSpace:Be&&v.normalMapType===wp,normalMapTangentSpace:Be&&v.normalMapType===Jc,packedNormalMap:Be&&v.normalMapType===Jc&&$1(v.normalMap.format),metalnessMap:In,roughnessMap:On,anisotropy:Pn,anisotropyMap:he,clearcoat:H,clearcoatMap:L,clearcoatNormalMap:T,clearcoatRoughnessMap:J,diffuseRoughness:Ln,diffuseRoughnessMap:gt,dispersion:He,retroreflection:We,iridescence:Rt,iridescenceMap:ct,iridescenceThicknessMap:At,sheen:fn,sheenColorMap:Tt,sheenRoughnessMap:at,specularMap:ot,specularColorMap:wt,specularIntensityMap:Wt,transmission:ne,transmissionMap:z,thicknessMap:it,gradientMap:mt,opaque:v.transparent===!1&&v.blending===sa&&v.alphaToCoverage===!1,alphaMap:Mt,alphaTest:Ft,alphaHash:Lt,combine:v.combine,mapUv:te&&m(v.map.channel),aoMapUv:vn&&m(v.aoMap.channel),lightMapUv:$e&&m(v.lightMap.channel),bumpMapUv:Wn&&m(v.bumpMap.channel),normalMapUv:Be&&m(v.normalMap.channel),displacementMapUv:Bn&&m(v.displacementMap.channel),emissiveMapUv:mn&&m(v.emissiveMap.channel),metalnessMapUv:In&&m(v.metalnessMap.channel),roughnessMapUv:On&&m(v.roughnessMap.channel),anisotropyMapUv:he&&m(v.anisotropyMap.channel),clearcoatMapUv:L&&m(v.clearcoatMap.channel),clearcoatNormalMapUv:T&&m(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:J&&m(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:gt&&m(v.diffuseRoughnessMap.channel),iridescenceMapUv:ct&&m(v.iridescenceMap.channel),iridescenceThicknessMapUv:At&&m(v.iridescenceThicknessMap.channel),sheenColorMapUv:Tt&&m(v.sheenColorMap.channel),sheenRoughnessMapUv:at&&m(v.sheenRoughnessMap.channel),specularMapUv:ot&&m(v.specularMap.channel),specularColorMapUv:wt&&m(v.specularColorMap.channel),specularIntensityMapUv:Wt&&m(v.specularIntensityMap.channel),transmissionMapUv:z&&m(v.transmissionMap.channel),thicknessMapUv:it&&m(v.thicknessMap.channel),alphaMapUv:Mt&&m(v.alphaMap.channel),vertexTangents:!!$.attributes.tangent&&(Be||Pn),vertexNormals:!!$.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,pointsUvs:X.isPoints===!0&&!!$.attributes.uv&&(te||Mt),fog:!!G,useFog:v.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||$.attributes.normal===void 0&&Be===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:Pt,skinning:X.isSkinnedMesh===!0,hasPositionAttribute:$.attributes.position!==void 0,morphTargets:$.morphAttributes.position!==void 0,morphNormals:$.morphAttributes.normal!==void 0,morphColors:$.morphAttributes.color!==void 0,morphTargetsCount:Dt,morphTextureStride:Nt,numSunLights:C.sun.length,numDirLights:C.directional.length,numPointLights:C.point.length,numSpotLights:C.spot.length,numSpotLightMaps:C.spotLightMap.length,numRectAreaLights:C.rectArea.length,numHemiLights:C.hemi.length,numSunLightShadows:C.sunShadowMap.length,numDirLightShadows:C.directionalShadowMap.length,numPointLightShadows:C.pointShadowMap.length,numSpotLightShadows:C.spotShadowMap.length,numSpotLightShadowsWithMaps:C.numSpotLightShadowsWithMaps,numLightProbeGrids:Y.filter(b=>b.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:n.shadowMap.enabled&&k.length>0,shadowMapType:n.shadowMap.type,toneMapping:ut,decodeVideoTexture:te&&v.map.isVideoTexture===!0&&Ie.getTransfer(v.map.colorSpace)===Ge,decodeVideoTextureEmissive:mn&&v.emissiveMap.isVideoTexture===!0&&Ie.getTransfer(v.emissiveMap.colorSpace)===Ge,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===qi,flipSided:v.side===Cn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:se&&v.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(se&&v.extensions.multiDraw===!0||rn)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return _.vertexUv1s=o.has(1),_.vertexUv2s=o.has(2),_.vertexUv3s=o.has(3),o.clear(),_}function S(v){let C=[];if(v.shaderID?C.push(v.shaderID):(C.push(v.customVertexShaderID),C.push(v.customFragmentShaderID)),v.defines!==void 0)for(let k in v.defines)C.push(k),C.push(v.defines[k]);return v.isRawShaderMaterial===!1&&(g(C,v),x(C,v)),C.push(v.customProgramCacheKey),C.join()}function g(v,C){v.push(C.precision),v.push(C.outputColorSpace),v.push(C.envMapMode),v.push(C.envMapPMREM),v.push(C.envMapMaxLod),v.push(C.envMapSize),v.push(C.mapUv),v.push(C.alphaMapUv),v.push(C.lightMapUv),v.push(C.aoMapUv),v.push(C.bumpMapUv),v.push(C.normalMapUv),v.push(C.displacementMapUv),v.push(C.emissiveMapUv),v.push(C.metalnessMapUv),v.push(C.roughnessMapUv),v.push(C.anisotropyMapUv),v.push(C.clearcoatMapUv),v.push(C.clearcoatNormalMapUv),v.push(C.clearcoatRoughnessMapUv),v.push(C.diffuseRoughnessMapUv),v.push(C.iridescenceMapUv),v.push(C.iridescenceThicknessMapUv),v.push(C.sheenColorMapUv),v.push(C.sheenRoughnessMapUv),v.push(C.specularMapUv),v.push(C.specularColorMapUv),v.push(C.specularIntensityMapUv),v.push(C.transmissionMapUv),v.push(C.thicknessMapUv),v.push(C.combine),v.push(C.fogExp2),v.push(C.sizeAttenuation),v.push(C.morphTargetsCount),v.push(C.numSunLights),v.push(C.numDirLights),v.push(C.numPointLights),v.push(C.numSpotLights),v.push(C.numSpotLightMaps),v.push(C.numHemiLights),v.push(C.numRectAreaLights),v.push(C.numSunLightShadows),v.push(C.numDirLightShadows),v.push(C.numPointLightShadows),v.push(C.numSpotLightShadows),v.push(C.numSpotLightShadowsWithMaps),v.push(C.numLightProbeGrids),v.push(C.shadowMapType),v.push(C.toneMapping),v.push(C.numClippingPlanes),v.push(C.numClipIntersection),v.push(C.depthPacking)}function x(v,C){a.disableAll(),C.instancing&&a.enable(0),C.instancingColor&&a.enable(1),C.instancingMorph&&a.enable(2),C.matcap&&a.enable(3),C.envMap&&a.enable(4),C.normalMapObjectSpace&&a.enable(5),C.normalMapTangentSpace&&a.enable(6),C.clearcoat&&a.enable(7),C.iridescence&&a.enable(8),C.alphaTest&&a.enable(9),C.vertexColors&&a.enable(10),C.vertexAlphas&&a.enable(11),C.vertexUv1s&&a.enable(12),C.vertexUv2s&&a.enable(13),C.vertexUv3s&&a.enable(14),C.vertexTangents&&a.enable(15),C.anisotropy&&a.enable(16),C.alphaHash&&a.enable(17),C.batching&&a.enable(18),C.dispersion&&a.enable(19),C.retroreflection&&a.enable(24),C.diffuseRoughness&&a.enable(25),C.batchingColor&&a.enable(20),C.gradientMap&&a.enable(21),C.packedNormalMap&&a.enable(22),C.vertexNormals&&a.enable(23),v.push(a.mask),a.disableAll(),C.fog&&a.enable(0),C.useFog&&a.enable(1),C.flatShading&&a.enable(2),C.logarithmicDepthBuffer&&a.enable(3),C.reversedDepthBuffer&&a.enable(4),C.skinning&&a.enable(5),C.morphTargets&&a.enable(6),C.morphNormals&&a.enable(7),C.morphColors&&a.enable(8),C.premultipliedAlpha&&a.enable(9),C.shadowMapEnabled&&a.enable(10),C.doubleSided&&a.enable(11),C.flipSided&&a.enable(12),C.useDepthPacking&&a.enable(13),C.dithering&&a.enable(14),C.transmission&&a.enable(15),C.sheen&&a.enable(16),C.opaque&&a.enable(17),C.pointsUvs&&a.enable(18),C.decodeVideoTexture&&a.enable(19),C.decodeVideoTextureEmissive&&a.enable(20),C.alphaToCoverage&&a.enable(21),C.numLightProbeGrids>0&&a.enable(22),C.hasPositionAttribute&&a.enable(23),v.push(a.mask)}function M(v){let C=u[v.type],k;if(C){let U=Ki[C];k=kp.clone(U.uniforms)}else k=v.uniforms;return k}function F(v,C){let k=h.get(C);return k!==void 0?++k.usedTimes:(k=new Z1(n,C,v,s),c.push(k),h.set(C,k)),k}function w(v){if(--v.usedTimes===0){let C=c.indexOf(v);c[C]=c[c.length-1],c.pop(),h.delete(v.cacheKey),v.destroy()}}function P(v){l.remove(v)}function E(){l.dispose()}return{getParameters:p,getProgramCacheKey:S,getUniforms:M,acquireProgram:F,releaseProgram:w,releaseShaderCache:P,programs:c,dispose:E}}function j1(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let l=n.get(a);return l===void 0&&(l={},n.set(a,l)),l}function i(a){n.delete(a)}function s(a,l,o){n.get(a)[l]=o}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function Q1(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function am(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function om(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(u){let m=0;return u.isInstancedMesh&&(m+=2),u.isSkinnedMesh&&(m+=1),m}function l(u,m,p,S,g,x){let M=n[t];return M===void 0?(M={id:u.id,object:u,geometry:m,material:p,materialVariant:a(u),groupOrder:S,renderOrder:u.renderOrder,z:g,group:x},n[t]=M):(M.id=u.id,M.object=u,M.geometry=m,M.material=p,M.materialVariant=a(u),M.groupOrder=S,M.renderOrder=u.renderOrder,M.z=g,M.group=x),t++,M}function o(u,m,p,S,g,x,M){M.reversedDepth===!0&&(g=-g);let F=l(u,m,p,S,g,x);p.transmission>0?i.push(F):p.transparent===!0?s.push(F):e.push(F)}function c(u,m,p,S,g,x){let M=l(u,m,p,S,g,x);p.transmission>0?i.unshift(M):p.transparent===!0?s.unshift(M):e.unshift(M)}function h(u,m){e.length>1&&e.sort(u||Q1),i.length>1&&i.sort(m||am),s.length>1&&s.sort(m||am)}function d(){for(let u=t,m=n.length;u<m;u++){let p=n[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:o,unshift:c,finish:d,sort:h}}function ty(){let n=new WeakMap;function t(i,s){let r=n.get(i),a;return r===void 0?(a=new om,n.set(i,[a])):s>=r.length?(a=new om,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function ey(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new V,color:new Kt};break;case"SpotLight":e={position:new V,direction:new V,color:new Kt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new V,color:new Kt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new V,skyColor:new Kt,groundColor:new Kt};break;case"RectAreaLight":e={color:new Kt,position:new V,halfWidth:new V,halfHeight:new V};break}return n[t.id]=e,e}}}function ny(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Yt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Yt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Yt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var iy=0;function sy(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function ry(n){let t=new ey,e=ny(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new V,r=new Ne,a=new Ne;function l(c){let h=0,d=0,u=0,m=0,p=0,S=0,g=0,x=0,M=0,F=0,w=0,P=0,E=0,v=0,C=0,k=0;c.sort(sy);for(let X=0,Y=c.length;X<Y;X++){let G=c[X],$=G.color,et=G.intensity,lt=G.distance,nt=null;if(G.shadow&&G.shadow.map&&(G.shadow.map.texture.format===Qs?nt=G.shadow.map.texture:nt=G.shadow.map.depthTexture||G.shadow.map.texture),G.isAmbientLight)h+=$.r*et,d+=$.g*et,u+=$.b*et;else if(G.isSunLight){let ht=t.get(G);if(ht.color.copy(G.color).multiplyScalar(G.intensity),G.castShadow){let st=G.shadow,pt=e.get(G);pt.shadowIntensity=st.intensity,pt.shadowBias=st.bias,pt.shadowNormalBias=st.normalBias,pt.shadowRadius=st.radius,pt.shadowMapSize.copy(st.mapSize).multiply(st.getFrameExtents()),i.sunShadow[p]=pt,i.sunShadowMap[p]=nt;let Dt=st.getViewportCount();for(let Nt=0;Nt<Dt;Nt++)i.sunShadowMatrix[S+Nt]=st.getMatrix(Nt),i.sunShadowCascade[S+Nt]=st._cascadeData[Nt];S+=Dt,p++}i.sun[m]=ht,m++}else if(G.isDirectionalLight){let ht=t.get(G);if(ht.color.copy(G.color).multiplyScalar(G.intensity),G.castShadow){let st=G.shadow,pt=e.get(G);pt.shadowIntensity=st.intensity,pt.shadowBias=st.bias,pt.shadowNormalBias=st.normalBias,pt.shadowRadius=st.radius,pt.shadowMapSize=st.mapSize,i.directionalShadow[g]=pt,i.directionalShadowMap[g]=nt,i.directionalShadowMatrix[g]=G.shadow.matrix,P++}i.directional[g]=ht,g++}else if(G.isSpotLight){let ht=t.get(G);ht.position.setFromMatrixPosition(G.matrixWorld),ht.color.copy($).multiplyScalar(et),ht.distance=lt,ht.coneCos=Math.cos(G.angle),ht.penumbraCos=Math.cos(G.angle*(1-G.penumbra)),ht.decay=G.decay,i.spot[M]=ht;let st=G.shadow;if(G.map&&(i.spotLightMap[C]=G.map,C++,st.updateMatrices(G),G.castShadow&&k++),i.spotLightMatrix[M]=st.matrix,G.castShadow){let pt=e.get(G);pt.shadowIntensity=st.intensity,pt.shadowBias=st.bias,pt.shadowNormalBias=st.normalBias,pt.shadowRadius=st.radius,pt.shadowMapSize=st.mapSize,i.spotShadow[M]=pt,i.spotShadowMap[M]=nt,v++}M++}else if(G.isRectAreaLight){let ht=t.get(G);ht.color.copy($).multiplyScalar(et),ht.halfWidth.set(G.width*.5,0,0),ht.halfHeight.set(0,G.height*.5,0),i.rectArea[F]=ht,F++}else if(G.isPointLight){let ht=t.get(G);if(ht.color.copy(G.color).multiplyScalar(G.intensity),ht.distance=G.distance,ht.decay=G.decay,G.castShadow){let st=G.shadow,pt=e.get(G);pt.shadowIntensity=st.intensity,pt.shadowBias=st.bias,pt.shadowNormalBias=st.normalBias,pt.shadowRadius=st.radius,pt.shadowMapSize=st.mapSize,pt.shadowCameraNear=st.camera.near,pt.shadowCameraFar=st.camera.far,i.pointShadow[x]=pt,i.pointShadowMap[x]=nt,i.pointShadowMatrix[x]=G.shadow.matrix,E++}i.point[x]=ht,x++}else if(G.isHemisphereLight){let ht=t.get(G);ht.skyColor.copy(G.color).multiplyScalar(et),ht.groundColor.copy(G.groundColor).multiplyScalar(et),i.hemi[w]=ht,w++}}F>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ut.LTC_FLOAT_1,i.rectAreaLTC2=Ut.LTC_FLOAT_2):(i.rectAreaLTC1=Ut.LTC_HALF_1,i.rectAreaLTC2=Ut.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=u;let U=i.hash;(U.sunLength!==m||U.directionalLength!==g||U.pointLength!==x||U.spotLength!==M||U.rectAreaLength!==F||U.hemiLength!==w||U.numSunShadows!==p||U.numDirectionalShadows!==P||U.numPointShadows!==E||U.numSpotShadows!==v||U.numSpotMaps!==C)&&(i.sun.length=m,i.directional.length=g,i.spot.length=M,i.rectArea.length=F,i.point.length=x,i.hemi.length=w,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=S,i.sunShadowCascade.length=S,i.directionalShadow.length=P,i.directionalShadowMap.length=P,i.directionalShadowMatrix.length=P,i.pointShadow.length=E,i.pointShadowMap.length=E,i.pointShadowMatrix.length=E,i.spotShadow.length=v,i.spotShadowMap.length=v,i.spotLightMatrix.length=v+C-k,i.spotLightMap.length=C,i.numSpotLightShadowsWithMaps=k,U.sunLength=m,U.directionalLength=g,U.pointLength=x,U.spotLength=M,U.rectAreaLength=F,U.hemiLength=w,U.numSunShadows=p,U.numDirectionalShadows=P,U.numPointShadows=E,U.numSpotShadows=v,U.numSpotMaps=C,i.version=iy++)}function o(c,h){let d=0,u=0,m=0,p=0,S=0,g=0,x=h.matrixWorldInverse;for(let M=0,F=c.length;M<F;M++){let w=c[M];if(w.isSunLight){let P=i.sun[d];P.direction.setFromMatrixPosition(w.matrixWorld),P.direction.transformDirection(x),d++}else if(w.isDirectionalLight){let P=i.directional[u];P.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),P.direction.sub(s),P.direction.transformDirection(x),u++}else if(w.isSpotLight){let P=i.spot[p];P.position.setFromMatrixPosition(w.matrixWorld),P.position.applyMatrix4(x),P.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),P.direction.sub(s),P.direction.transformDirection(x),p++}else if(w.isRectAreaLight){let P=i.rectArea[S];P.position.setFromMatrixPosition(w.matrixWorld),P.position.applyMatrix4(x),a.identity(),r.copy(w.matrixWorld),r.premultiply(x),a.extractRotation(r),P.halfWidth.set(w.width*.5,0,0),P.halfHeight.set(0,w.height*.5,0),P.halfWidth.applyMatrix4(a),P.halfHeight.applyMatrix4(a),S++}else if(w.isPointLight){let P=i.point[m];P.position.setFromMatrixPosition(w.matrixWorld),P.position.applyMatrix4(x),m++}else if(w.isHemisphereLight){let P=i.hemi[g];P.direction.setFromMatrixPosition(w.matrixWorld),P.direction.transformDirection(x),g++}}}return{setup:l,setupView:o,state:i}}function lm(n){let t=new ry(n),e=[],i=[],s=[];function r(d){h.camera=d,e.length=0,i.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):e.push(d)}function l(d){i.push(d)}function o(){t.setup(e),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){t.setupView(e,d)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:o,setupLightsView:c,pushLight:a,pushShadow:l}}function ay(n){let t=new WeakMap;function e(s,r=0){let a=t.get(s),l;return a===void 0?(l=new lm(n),t.set(s,[l])):r>=a.length?(l=new lm(n),a.push(l)):l=a[r],l}function i(){t=new WeakMap}return{get:e,dispose:i}}var oy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ly=`uniform sampler2D shadow_pass;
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
}`,cy=[new V(1,0,0),new V(-1,0,0),new V(0,1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1)],hy=[new V(0,-1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1),new V(0,-1,0),new V(0,-1,0)],cm=new Ne,vo=new V,lf=new V;function uy(n,t,e){let i=new Gs,s=new Yt,r=new Yt,a=new Xe,l=new $l,o=new Kl,c={},h=e.maxTextureSize,d={[Ks]:Cn,[Cn]:Ks,[qi]:qi},u=new Kn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Yt},radius:{value:4}},vertexShader:oy,fragmentShader:ly}),m=u.clone();m.defines.HORIZONTAL_PASS=1;let p=new dn;p.setAttribute("position",new an(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let S=new De(p,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=vr;let x=this.type;this.render=function(E,v,C){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||E.length===0)return;this.type===sp&&(de("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=vr);let k=n.getRenderTarget(),U=n.getActiveCubeFace(),X=n.getActiveMipmapLevel(),Y=n.state;Y.setBlending(yr),Y.buffers.depth.getReversed()===!0?Y.buffers.color.setClear(0,0,0,0):Y.buffers.color.setClear(1,1,1,1),Y.buffers.depth.setTest(!0),Y.setScissorTest(!1);let G=x!==this.type;G&&v.traverse(function($){$.material&&(Array.isArray($.material)?$.material.forEach(et=>et.needsUpdate=!0):$.material.needsUpdate=!0)});for(let $=0,et=E.length;$<et;$++){let lt=E[$],nt=lt.shadow;if(nt===void 0){de("WebGLShadowMap:",lt,"has no shadow.");continue}if(nt.autoUpdate===!1&&nt.needsUpdate===!1)continue;s.copy(nt.mapSize);let ht=nt.getFrameExtents();s.multiply(ht),r.copy(nt.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ht.x),s.x=r.x*ht.x,nt.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ht.y),s.y=r.y*ht.y,nt.mapSize.y=r.y));let st=n.state.buffers.depth.getReversed();if(nt.camera._reversedDepth=st,nt.map===null||G===!0){if(nt.map!==null&&(nt.map.depthTexture!==null&&(nt.map.depthTexture.dispose(),nt.map.depthTexture=null),nt.map.dispose()),this.type===ia){if(lt.isPointLight){de("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}nt.map=new ri(s.x,s.y,{format:Qs,type:Ii,minFilter:Xn,magFilter:Xn,generateMipmaps:!1}),nt.map.texture.name=lt.name+".shadowMap",nt.map.depthTexture=new gs(s.x,s.y,qn),nt.map.depthTexture.name=lt.name+".shadowMapDepth",nt.map.depthTexture.format=Hi,nt.map.depthTexture.compareFunction=null,nt.map.depthTexture.minFilter=on,nt.map.depthTexture.magFilter=on}else lt.isPointLight?(nt.map=new Mo(s.x),nt.map.depthTexture=new ja(s.x,Fi)):(nt.map=new ri(s.x,s.y),nt.map.depthTexture=new gs(s.x,s.y,Fi)),nt.map.depthTexture.name=lt.name+".shadowMap",nt.map.depthTexture.format=Hi,this.type===vr?(nt.map.depthTexture.compareFunction=st?Xu:Wu,nt.map.depthTexture.minFilter=Xn,nt.map.depthTexture.magFilter=Xn):(nt.map.depthTexture.compareFunction=null,nt.map.depthTexture.minFilter=on,nt.map.depthTexture.magFilter=on);nt.camera.updateProjectionMatrix()}nt.map.isWebGLCubeRenderTarget!==!0&&(nt.map.width!==s.x||nt.map.height!==s.y)&&nt.map.setSize(s.x,s.y);let pt=nt.map.isWebGLCubeRenderTarget?6:nt.getViewportCount();lt.isPointLight!==!0&&nt.updateMatrices(lt,C);let Dt=(nt.camera.layers.mask&4294967294)!==0?nt.camera.layers:C.layers;for(let Nt=0;Nt<pt;Nt++){let ce=nt.getCamera(Nt);if(lt.isPointLight){let Q=nt.camera,Et=nt.matrix,Ht=lt.distance||Q.far;Ht!==Q.far&&(Q.far=Ht,Q.updateProjectionMatrix()),vo.setFromMatrixPosition(lt.matrixWorld),Q.position.copy(vo),lf.copy(Q.position),lf.add(cy[Nt]),Q.up.copy(hy[Nt]),Q.lookAt(lf),Q.updateMatrixWorld(),Et.makeTranslation(-vo.x,-vo.y,-vo.z),cm.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),nt._frustum.setFromProjectionMatrix(cm,Q.coordinateSystem,Q.reversedDepth)}if(nt.map.isWebGLCubeRenderTarget)n.setRenderTarget(nt.map,Nt),n.clear();else{Nt===0&&(n.setRenderTarget(nt.map),n.clear());let Q=nt.getViewport(Nt);a.set(r.x*Q.x,r.y*Q.y,r.x*Q.z,r.y*Q.w),Y.viewport(a)}i=nt.getFrustum(Nt),w(v,C,ce,lt,Dt,this.type)}nt.isPointLightShadow!==!0&&this.type===ia&&M(nt,C),nt.needsUpdate=!1}x=this.type,g.needsUpdate=!1,n.setRenderTarget(k,U,X)};function M(E,v){let C=t.update(S);u.defines.VSM_SAMPLES!==E.blurSamples&&(u.defines.VSM_SAMPLES=E.blurSamples,m.defines.VSM_SAMPLES=E.blurSamples,u.needsUpdate=!0,m.needsUpdate=!0),E.mapPass===null?E.mapPass=new ri(s.x,s.y,{format:Qs,type:Ii}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),u.uniforms.shadow_pass.value=E.map.depthTexture,u.uniforms.resolution.value.set(E.map.width,E.map.height),u.uniforms.radius.value=E.radius,n.setRenderTarget(E.mapPass),n.clear(),n.renderBufferDirect(v,null,C,u,S,null),m.uniforms.shadow_pass.value=E.mapPass.texture,m.uniforms.resolution.value.set(E.map.width,E.map.height),m.uniforms.radius.value=E.radius,n.setRenderTarget(E.map),n.clear(),n.renderBufferDirect(v,null,C,m,S,null)}function F(E,v,C,k){let U=null,X=C.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(X!==void 0)U=X;else if(U=C.isPointLight===!0?o:l,n.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let Y=U.uuid,G=v.uuid,$=c[Y];$===void 0&&($={},c[Y]=$);let et=$[G];et===void 0&&(et=U.clone(),$[G]=et,v.addEventListener("dispose",P)),U=et}if(U.visible=v.visible,U.wireframe=v.wireframe,k===ia?U.side=v.shadowSide!==null?v.shadowSide:v.side:U.side=v.shadowSide!==null?v.shadowSide:d[v.side],U.alphaMap=v.alphaMap,U.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,U.map=v.map,U.clipShadows=v.clipShadows,U.clippingPlanes=v.clippingPlanes,U.clipIntersection=v.clipIntersection,U.displacementMap=v.displacementMap,U.displacementScale=v.displacementScale,U.displacementBias=v.displacementBias,U.wireframeLinewidth=v.wireframeLinewidth,U.linewidth=v.linewidth,C.isPointLight===!0&&U.isMeshDistanceMaterial===!0){let Y=n.properties.get(U);Y.light=C}return U}function w(E,v,C,k,U,X){if(E.visible===!1)return;if(E.layers.test(U)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&X===ia)&&(!E.frustumCulled||E.intersectsFrustum(i))){E.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,E.matrixWorld);let $=t.update(E),et=E.material;if(Array.isArray(et)){let lt=$.groups;for(let nt=0,ht=lt.length;nt<ht;nt++){let st=lt[nt],pt=et[st.materialIndex];if(pt&&pt.visible){let Dt=F(E,pt,k,X);E.onBeforeShadow(n,E,v,C,$,Dt,st),n.renderBufferDirect(C,null,$,Dt,E,st),E.onAfterShadow(n,E,v,C,$,Dt,st)}}}else if(et.visible){let lt=F(E,et,k,X);E.onBeforeShadow(n,E,v,C,$,lt,null),n.renderBufferDirect(C,null,$,lt,E,null),E.onAfterShadow(n,E,v,C,$,lt,null)}}let G=E.children;for(let $=0,et=G.length;$<et;$++)w(G[$],v,C,k,U,X)}function P(E){E.target.removeEventListener("dispose",P);for(let C in c){let k=c[C],U=E.target.uuid;U in k&&(k[U].dispose(),delete k[U])}}}function fy(n,t){function e(){let z=!1,it=new Xe,mt=null,Mt=new Xe(0,0,0,0);return{setMask:function(Ft){mt!==Ft&&!z&&(n.colorMask(Ft,Ft,Ft,Ft),mt=Ft)},setLocked:function(Ft){z=Ft},setClear:function(Ft,Lt,se,ut,Se){Se===!0&&(Ft*=ut,Lt*=ut,se*=ut),it.set(Ft,Lt,se,ut),Mt.equals(it)===!1&&(n.clearColor(Ft,Lt,se,ut),Mt.copy(it))},reset:function(){z=!1,mt=null,Mt.set(-1,0,0,0)}}}function i(){let z=!1,it=!1,mt=null,Mt=null,Ft=null;return{setReversed:function(Lt){if(it!==Lt){let se=t.get("EXT_clip_control");Lt?se.clipControlEXT(se.LOWER_LEFT_EXT,se.ZERO_TO_ONE_EXT):se.clipControlEXT(se.LOWER_LEFT_EXT,se.NEGATIVE_ONE_TO_ONE_EXT),it=Lt;let ut=Ft;Ft=null,this.setClear(ut)}},getReversed:function(){return it},setTest:function(Lt){Lt?Pt(n.DEPTH_TEST):pe(n.DEPTH_TEST)},setMask:function(Lt){mt!==Lt&&!z&&(n.depthMask(Lt),mt=Lt)},setFunc:function(Lt){if(it&&(Lt=Op[Lt]),Mt!==Lt){switch(Lt){case Tl:n.depthFunc(n.NEVER);break;case wl:n.depthFunc(n.ALWAYS);break;case Cl:n.depthFunc(n.LESS);break;case Jr:n.depthFunc(n.LEQUAL);break;case Rl:n.depthFunc(n.EQUAL);break;case Fl:n.depthFunc(n.GEQUAL);break;case Il:n.depthFunc(n.GREATER);break;case Pl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Mt=Lt}},setLocked:function(Lt){z=Lt},setClear:function(Lt){Ft!==Lt&&(Ft=Lt,it&&(Lt=1-Lt),n.clearDepth(Lt))},reset:function(){z=!1,mt=null,Mt=null,Ft=null,it=!1}}}function s(){let z=!1,it=null,mt=null,Mt=null,Ft=null,Lt=null,se=null,ut=null,Se=null;return{setTest:function(_){z||(_?Pt(n.STENCIL_TEST):pe(n.STENCIL_TEST))},setMask:function(_){it!==_&&!z&&(n.stencilMask(_),it=_)},setFunc:function(_,b,A){(mt!==_||Mt!==b||Ft!==A)&&(n.stencilFunc(_,b,A),mt=_,Mt=b,Ft=A)},setOp:function(_,b,A){(Lt!==_||se!==b||ut!==A)&&(n.stencilOp(_,b,A),Lt=_,se=b,ut=A)},setLocked:function(_){z=_},setClear:function(_){Se!==_&&(n.clearStencil(_),Se=_)},reset:function(){z=!1,it=null,mt=null,Mt=null,Ft=null,Lt=null,se=null,ut=null,Se=null}}}let r=new e,a=new i,l=new s,o={},c=new WeakMap,h={},d={},u={},m=new WeakMap,p=[],S=null,g=!1,x=null,M=null,F=null,w=null,P=null,E=null,v=null,C=new Kt(0,0,0),k=0,U=!1,X=null,Y=null,G=null,$=null,et=null,lt=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),nt=!1,ht=0,st=n.getParameter(n.VERSION);st.indexOf("WebGL")!==-1?(ht=parseFloat(/^WebGL (\d)/.exec(st)[1]),nt=ht>=1):st.indexOf("OpenGL ES")!==-1&&(ht=parseFloat(/^OpenGL ES (\d)/.exec(st)[1]),nt=ht>=2);let pt=null,Dt={},Nt=n.getParameter(n.SCISSOR_BOX),ce=n.getParameter(n.VIEWPORT),Q=new Xe().fromArray(Nt),Et=new Xe().fromArray(ce);function Ht(z,it,mt,Mt){let Ft=new Uint8Array(4),Lt=n.createTexture();n.bindTexture(z,Lt),n.texParameteri(z,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(z,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let se=0;se<mt;se++)z===n.TEXTURE_3D||z===n.TEXTURE_2D_ARRAY?n.texImage3D(it,0,n.RGBA,1,1,Mt,0,n.RGBA,n.UNSIGNED_BYTE,Ft):n.texImage2D(it+se,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Ft);return Lt}let Qt={};Qt[n.TEXTURE_2D]=Ht(n.TEXTURE_2D,n.TEXTURE_2D,1),Qt[n.TEXTURE_CUBE_MAP]=Ht(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Qt[n.TEXTURE_2D_ARRAY]=Ht(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Qt[n.TEXTURE_3D]=Ht(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),l.setClear(0),Pt(n.DEPTH_TEST),a.setFunc(Jr),Be(!1),Bn(Au),Pt(n.CULL_FACE),$e(yr);function Pt(z){h[z]!==!0&&(n.enable(z),h[z]=!0)}function pe(z){h[z]!==!1&&(n.disable(z),h[z]=!1)}function rn(z,it){return z===n.FRAMEBUFFER?u[n.DRAW_FRAMEBUFFER]===it&&u[n.READ_FRAMEBUFFER]===it?!1:(n.bindFramebuffer(n.FRAMEBUFFER,it),u[n.DRAW_FRAMEBUFFER]=it,u[n.READ_FRAMEBUFFER]=it,!0):u[z]===it?!1:(n.bindFramebuffer(z,it),u[z]=it,!0)}function te(z){return z===n.FRAMEBUFFER&&(z=n.DRAW_FRAMEBUFFER),u[z]||null}function Ue(z,it){let mt=p,Mt=!1;if(z){mt=m.get(it),mt===void 0&&(mt=[],m.set(it,mt));let Ft=z.textures;if(mt.length!==Ft.length||mt[0]!==n.COLOR_ATTACHMENT0){for(let Lt=0,se=Ft.length;Lt<se;Lt++)mt[Lt]=n.COLOR_ATTACHMENT0+Lt;mt.length=Ft.length,Mt=!0}}else mt[0]!==n.BACK&&(mt[0]=n.BACK,Mt=!0);Mt&&n.drawBuffers(mt)}function Ze(z){return S!==z?(n.useProgram(z),S=z,!0):!1}let Re={[Mr]:n.FUNC_ADD,[ap]:n.FUNC_SUBTRACT,[op]:n.FUNC_REVERSE_SUBTRACT};Re[lp]=n.MIN,Re[cp]=n.MAX;let vn={[hp]:n.ZERO,[up]:n.ONE,[fp]:n.SRC_COLOR,[wu]:n.SRC_ALPHA,[_p]:n.SRC_ALPHA_SATURATE,[gp]:n.DST_COLOR,[pp]:n.DST_ALPHA,[dp]:n.ONE_MINUS_SRC_COLOR,[Cu]:n.ONE_MINUS_SRC_ALPHA,[xp]:n.ONE_MINUS_DST_COLOR,[mp]:n.ONE_MINUS_DST_ALPHA,[vp]:n.CONSTANT_COLOR,[yp]:n.ONE_MINUS_CONSTANT_COLOR,[Mp]:n.CONSTANT_ALPHA,[bp]:n.ONE_MINUS_CONSTANT_ALPHA};function $e(z,it,mt,Mt,Ft,Lt,se,ut,Se,_){if(z===yr){g===!0&&(pe(n.BLEND),g=!1);return}if(g===!1&&(Pt(n.BLEND),g=!0),z!==rp){if(z!==x||_!==U){if((M!==Mr||P!==Mr)&&(n.blendEquation(n.FUNC_ADD),M=Mr,P=Mr),_)switch(z){case sa:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case lo:n.blendFunc(n.ONE,n.ONE);break;case Eu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Tu:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:fe("WebGLState: Invalid blending: ",z);break}else switch(z){case sa:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case lo:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Eu:fe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Tu:fe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:fe("WebGLState: Invalid blending: ",z);break}F=null,w=null,E=null,v=null,C.set(0,0,0),k=0,x=z,U=_}return}Ft=Ft||it,Lt=Lt||mt,se=se||Mt,(it!==M||Ft!==P)&&(n.blendEquationSeparate(Re[it],Re[Ft]),M=it,P=Ft),(mt!==F||Mt!==w||Lt!==E||se!==v)&&(n.blendFuncSeparate(vn[mt],vn[Mt],vn[Lt],vn[se]),F=mt,w=Mt,E=Lt,v=se),(ut.equals(C)===!1||Se!==k)&&(n.blendColor(ut.r,ut.g,ut.b,Se),C.copy(ut),k=Se),x=z,U=!1}function Wn(z,it){z.side===qi?pe(n.CULL_FACE):Pt(n.CULL_FACE);let mt=z.side===Cn;it&&(mt=!mt),Be(mt),z.blending===sa&&z.transparent===!1?$e(yr):$e(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),a.setFunc(z.depthFunc),a.setTest(z.depthTest),a.setMask(z.depthWrite),r.setMask(z.colorWrite);let Mt=z.stencilWrite;l.setTest(Mt),Mt&&(l.setMask(z.stencilWriteMask),l.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),l.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),In(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?Pt(n.SAMPLE_ALPHA_TO_COVERAGE):pe(n.SAMPLE_ALPHA_TO_COVERAGE)}function Be(z){X!==z&&(z?n.frontFace(n.CW):n.frontFace(n.CCW),X=z)}function Bn(z){z!==np?(Pt(n.CULL_FACE),z!==Y&&(z===Au?n.cullFace(n.BACK):z===ip?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):pe(n.CULL_FACE),Y=z}function mn(z){z!==G&&(nt&&n.lineWidth(z),G=z)}function In(z,it,mt){z?(Pt(n.POLYGON_OFFSET_FILL),($!==it||et!==mt)&&($=it,et=mt,a.getReversed()&&(it=-it,mt=-mt),n.polygonOffset(it,mt))):pe(n.POLYGON_OFFSET_FILL)}function On(z){z?Pt(n.SCISSOR_TEST):pe(n.SCISSOR_TEST)}function Pn(z){z===void 0&&(z=n.TEXTURE0+lt-1),pt!==z&&(n.activeTexture(z),pt=z)}function H(z,it,mt){mt===void 0&&(pt===null?mt=n.TEXTURE0+lt-1:mt=pt);let Mt=Dt[mt];Mt===void 0&&(Mt={type:void 0,texture:void 0},Dt[mt]=Mt),(Mt.type!==z||Mt.texture!==it)&&(pt!==mt&&(n.activeTexture(mt),pt=mt),n.bindTexture(z,it||Qt[z]),Mt.type=z,Mt.texture=it)}function Ln(){let z=Dt[pt];z!==void 0&&z.type!==void 0&&(n.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function He(){try{n.compressedTexImage2D(...arguments)}catch(z){fe("WebGLState:",z)}}function We(){try{n.compressedTexImage3D(...arguments)}catch(z){fe("WebGLState:",z)}}function Rt(){try{n.texSubImage2D(...arguments)}catch(z){fe("WebGLState:",z)}}function fn(){try{n.texSubImage3D(...arguments)}catch(z){fe("WebGLState:",z)}}function ne(){try{n.compressedTexSubImage2D(...arguments)}catch(z){fe("WebGLState:",z)}}function he(){try{n.compressedTexSubImage3D(...arguments)}catch(z){fe("WebGLState:",z)}}function L(){try{n.texStorage2D(...arguments)}catch(z){fe("WebGLState:",z)}}function T(){try{n.texStorage3D(...arguments)}catch(z){fe("WebGLState:",z)}}function J(){try{n.texImage2D(...arguments)}catch(z){fe("WebGLState:",z)}}function gt(){try{n.texImage3D(...arguments)}catch(z){fe("WebGLState:",z)}}function ct(z){return d[z]!==void 0?d[z]:n.getParameter(z)}function At(z,it){d[z]!==it&&(n.pixelStorei(z,it),d[z]=it)}function Tt(z){Q.equals(z)===!1&&(n.scissor(z.x,z.y,z.z,z.w),Q.copy(z))}function at(z){Et.equals(z)===!1&&(n.viewport(z.x,z.y,z.z,z.w),Et.copy(z))}function ot(z,it){let mt=c.get(it);mt===void 0&&(mt=new WeakMap,c.set(it,mt));let Mt=mt.get(z);Mt===void 0&&(Mt=n.getUniformBlockIndex(it,z.name),n.uniformBlockBinding(it,Mt,Mt),mt.set(z,Mt))}function wt(z,it,mt){let Ft=c.get(it).get(z);o[Ft]!==mt&&(n.bindBufferBase(n.UNIFORM_BUFFER,Ft,mt),o[Ft]=mt)}function Wt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},d={},pt=null,Dt={},u={},o={},m=new WeakMap,p=[],S=null,g=!1,x=null,M=null,F=null,w=null,P=null,E=null,v=null,C=new Kt(0,0,0),k=0,U=!1,X=null,Y=null,G=null,$=null,et=null,Q.set(0,0,n.canvas.width,n.canvas.height),Et.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),l.reset()}return{buffers:{color:r,depth:a,stencil:l},enable:Pt,disable:pe,bindFramebuffer:rn,getBoundFramebuffer:te,drawBuffers:Ue,useProgram:Ze,setBlending:$e,setMaterial:Wn,setFlipSided:Be,setCullFace:Bn,setLineWidth:mn,setPolygonOffset:In,setScissorTest:On,activeTexture:Pn,bindTexture:H,unbindTexture:Ln,compressedTexImage2D:He,compressedTexImage3D:We,texImage2D:J,texImage3D:gt,pixelStorei:At,getParameter:ct,updateUBOMapping:ot,uniformBlockBinding:wt,texStorage2D:L,texStorage3D:T,texSubImage2D:Rt,texSubImage3D:fn,compressedTexSubImage2D:ne,compressedTexSubImage3D:he,scissor:Tt,viewport:at,reset:Wt}}function dy(n,t,e,i,s,r,a){let l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,o=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Yt,h=new WeakMap,d=new Set,u,m=new WeakMap,p=new Set,S=new FinalizationRegistry(L=>p.delete(L)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(L,T){return g?new OffscreenCanvas(L,T):Wa("canvas")}function M(L,T,J){let gt=1,ct=he(L);if((ct.width>J||ct.height>J)&&(gt=J/Math.max(ct.width,ct.height)),gt<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let At=Math.floor(gt*ct.width),Tt=Math.floor(gt*ct.height);u===void 0&&(u=x(At,Tt));let at=T?x(At,Tt):u;return at.width=At,at.height=Tt,at.getContext("2d").drawImage(L,0,0,At,Tt),de("WebGLRenderer: Texture has been resized from ("+ct.width+"x"+ct.height+") to ("+At+"x"+Tt+")."),at}else return"data"in L&&de("WebGLRenderer: Image in DataTexture is too big ("+ct.width+"x"+ct.height+")."),L;return L}function F(L){return L.type===qn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:L.generateMipmaps}function w(L){n.generateMipmap(L)}function P(L){return L.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?n.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function E(L,T,J,gt,ct,At=!1){if(L!==null){if(n[L]!==void 0)return n[L];de("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let Tt;gt&&(Tt=t.get("EXT_texture_norm16"),Tt||de("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let at=T;if(T===n.RED&&(J===n.FLOAT&&(at=n.R32F),J===n.HALF_FLOAT&&(at=n.R16F),J===n.UNSIGNED_BYTE&&(at=n.R8),J===n.UNSIGNED_SHORT&&Tt&&(at=Tt.R16_EXT),J===n.SHORT&&Tt&&(at=Tt.R16_SNORM_EXT)),T===n.RED_INTEGER&&(J===n.UNSIGNED_BYTE&&(at=n.R8UI),J===n.UNSIGNED_SHORT&&(at=n.R16UI),J===n.UNSIGNED_INT&&(at=n.R32UI),J===n.BYTE&&(at=n.R8I),J===n.SHORT&&(at=n.R16I),J===n.INT&&(at=n.R32I)),T===n.RG&&(J===n.FLOAT&&(at=n.RG32F),J===n.HALF_FLOAT&&(at=n.RG16F),J===n.UNSIGNED_BYTE&&(at=n.RG8),J===n.UNSIGNED_SHORT&&Tt&&(at=Tt.RG16_EXT),J===n.SHORT&&Tt&&(at=Tt.RG16_SNORM_EXT)),T===n.RG_INTEGER&&(J===n.UNSIGNED_BYTE&&(at=n.RG8UI),J===n.UNSIGNED_SHORT&&(at=n.RG16UI),J===n.UNSIGNED_INT&&(at=n.RG32UI),J===n.BYTE&&(at=n.RG8I),J===n.SHORT&&(at=n.RG16I),J===n.INT&&(at=n.RG32I)),T===n.RGB_INTEGER&&(J===n.UNSIGNED_BYTE&&(at=n.RGB8UI),J===n.UNSIGNED_SHORT&&(at=n.RGB16UI),J===n.UNSIGNED_INT&&(at=n.RGB32UI),J===n.BYTE&&(at=n.RGB8I),J===n.SHORT&&(at=n.RGB16I),J===n.INT&&(at=n.RGB32I)),T===n.RGBA_INTEGER&&(J===n.UNSIGNED_BYTE&&(at=n.RGBA8UI),J===n.UNSIGNED_SHORT&&(at=n.RGBA16UI),J===n.UNSIGNED_INT&&(at=n.RGBA32UI),J===n.BYTE&&(at=n.RGBA8I),J===n.SHORT&&(at=n.RGBA16I),J===n.INT&&(at=n.RGBA32I)),T===n.RGB&&(J===n.UNSIGNED_SHORT&&Tt&&(at=Tt.RGB16_EXT),J===n.SHORT&&Tt&&(at=Tt.RGB16_SNORM_EXT),J===n.UNSIGNED_INT_5_9_9_9_REV&&(at=n.RGB9_E5),J===n.UNSIGNED_INT_10F_11F_11F_REV&&(at=n.R11F_G11F_B10F)),T===n.RGBA){let ot=At?Ha:Ie.getTransfer(ct);J===n.FLOAT&&(at=n.RGBA32F),J===n.HALF_FLOAT&&(at=n.RGBA16F),J===n.UNSIGNED_BYTE&&(at=ot===Ge?n.SRGB8_ALPHA8:n.RGBA8),J===n.UNSIGNED_SHORT&&Tt&&(at=Tt.RGBA16_EXT),J===n.SHORT&&Tt&&(at=Tt.RGBA16_SNORM_EXT),J===n.UNSIGNED_SHORT_4_4_4_4&&(at=n.RGBA4),J===n.UNSIGNED_SHORT_5_5_5_1&&(at=n.RGB5_A1)}return(at===n.R16F||at===n.R32F||at===n.RG16F||at===n.RG32F||at===n.RGBA16F||at===n.RGBA32F)&&t.get("EXT_color_buffer_float"),at}function v(L,T){let J;return L?T===null||T===Fi||T===Ar?J=n.DEPTH24_STENCIL8:T===qn?J=n.DEPTH32F_STENCIL8:T===ra&&(J=n.DEPTH24_STENCIL8,de("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Fi||T===Ar?J=n.DEPTH_COMPONENT24:T===qn?J=n.DEPTH_COMPONENT32F:T===ra&&(J=n.DEPTH_COMPONENT16),J}function C(L,T){return F(L)===!0||L.isFramebufferTexture&&L.minFilter!==on&&L.minFilter!==Xn?Math.log2(Math.max(T.width,T.height))+1:L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?T.mipmaps.length:1}function k(L){let T=new WeakRef(L);i.get(L).__ref=T,p.add(T),S.register(L,T,T)}function U(L){let T=i.get(L).__ref;T!==void 0&&(p.delete(T),S.unregister(T))}function X(L){G(L.target)}function Y(L){$(L.target)}function G(L){L.removeEventListener("dispose",X),U(L),lt(L),L.isVideoTexture&&h.delete(L),L.isHTMLTexture&&d.delete(L)}function $(L){L.removeEventListener("dispose",Y),U(L),ht(L)}function et(){for(let L of p){let T=L.deref();T!==void 0&&(T.isRenderTarget===!0?$(T):G(T))}p.clear(),d.clear()}function lt(L){let T=i.get(L);if(T.__webglInit===void 0)return;let J=L.source,gt=m.get(J);if(gt){let ct=gt[T.__cacheKey];ct.usedTimes--,ct.usedTimes===0&&nt(L),Object.keys(gt).length===0&&m.delete(J)}i.remove(L)}function nt(L){let T=i.get(L);n.deleteTexture(T.__webglTexture);let J=L.source,gt=m.get(J);delete gt[T.__cacheKey],a.memory.textures--}function ht(L){let T=i.get(L);T.__depthDisposeCallback&&T.__depthDisposeCallback();let J=L.depthTexture;if(J&&J.renderTarget===L&&G(J),L.isWebGLCubeRenderTarget)for(let ct=0;ct<6;ct++){if(Array.isArray(T.__webglFramebuffer[ct]))for(let At=0;At<T.__webglFramebuffer[ct].length;At++)n.deleteFramebuffer(T.__webglFramebuffer[ct][At]);else n.deleteFramebuffer(T.__webglFramebuffer[ct]);T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer[ct])}else{if(Array.isArray(T.__webglFramebuffer))for(let ct=0;ct<T.__webglFramebuffer.length;ct++)n.deleteFramebuffer(T.__webglFramebuffer[ct]);else n.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&n.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let ct=0;ct<T.__webglColorRenderbuffer.length;ct++)T.__webglColorRenderbuffer[ct]&&n.deleteRenderbuffer(T.__webglColorRenderbuffer[ct]);T.__webglDepthRenderbuffer&&n.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let gt=L.textures;for(let ct=0,At=gt.length;ct<At;ct++){let Tt=i.get(gt[ct]);Tt.__webglTexture&&(n.deleteTexture(Tt.__webglTexture),a.memory.textures--),i.remove(gt[ct])}i.remove(L)}let st=0;function pt(){st=0}function Dt(){return st}function Nt(L){st=L}function ce(){let L=st;return L>=s.maxTextures&&de("WebGLTextures: Trying to use "+(L+1)+" texture units while this GPU supports only "+s.maxTextures),st+=1,L}function Q(L){let T=[];return T.push(L.wrapS),T.push(L.wrapT),T.push(L.wrapR||0),T.push(L.magFilter),T.push(L.minFilter),T.push(L.anisotropy),T.push(L.internalFormat),T.push(L.format),T.push(L.type),T.push(L.generateMipmaps),T.push(L.mipmapsAutoUpdate),T.push(L.premultiplyAlpha),T.push(L.flipY),T.push(L.unpackAlignment),T.push(L.colorSpace),T.join()}function Et(L,T){let J=i.get(L);if(L.isVideoTexture&&fn(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&J.__version!==L.version){let gt=L.image;if(gt===null)de("WebGLRenderer: Texture marked for update but no image data found.");else if(gt.complete===!1)de("WebGLRenderer: Texture marked for update but image is incomplete");else{$e(J,L,T);return}}else L.isExternalTexture&&(J.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,J.__webglTexture,n.TEXTURE0+T)}function Ht(L,T){let J=i.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&J.__version!==L.version){$e(J,L,T);return}else L.isExternalTexture&&(J.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,J.__webglTexture,n.TEXTURE0+T)}function Qt(L,T){let J=i.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&J.__version!==L.version){$e(J,L,T);return}e.bindTexture(n.TEXTURE_3D,J.__webglTexture,n.TEXTURE0+T)}function Pt(L,T){let J=i.get(L);if(L.version>0&&J.__version!==L.version){Wn(J,L,T);return}e.bindTexture(n.TEXTURE_CUBE_MAP,J.__webglTexture,n.TEXTURE0+T)}let pe={[Ll]:n.REPEAT,[ki]:n.CLAMP_TO_EDGE,[Dl]:n.MIRRORED_REPEAT},rn={[on]:n.NEAREST,[uc]:n.NEAREST_MIPMAP_NEAREST,[Bu]:n.NEAREST_MIPMAP_LINEAR,[Xn]:n.LINEAR,[Ep]:n.LINEAR_MIPMAP_NEAREST,[Sr]:n.LINEAR_MIPMAP_LINEAR},te={[Rp]:n.NEVER,[Yu]:n.ALWAYS,[Fp]:n.LESS,[Wu]:n.LEQUAL,[Ip]:n.EQUAL,[Xu]:n.GEQUAL,[Pp]:n.GREATER,[Lp]:n.NOTEQUAL};function Ue(L,T){let J=T.magFilter,gt=T.minFilter;if(T.type===qn&&T.format!==Hi&&T.format!==Ji&&t.has("OES_texture_float_linear")===!1&&((J!==on||gt!==on&&gt!==uc)&&Vi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),J=on,gt=gt!==on&&gt!==Xn&&T.mipmaps.length>0?uc:on),n.texParameteri(L,n.TEXTURE_WRAP_S,pe[T.wrapS]),n.texParameteri(L,n.TEXTURE_WRAP_T,pe[T.wrapT]),(L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY)&&n.texParameteri(L,n.TEXTURE_WRAP_R,pe[T.wrapR]),n.texParameteri(L,n.TEXTURE_MAG_FILTER,rn[J]),n.texParameteri(L,n.TEXTURE_MIN_FILTER,rn[gt]),T.compareFunction&&(n.texParameteri(L,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(L,n.TEXTURE_COMPARE_FUNC,te[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===on||T.minFilter!==Bu&&T.minFilter!==Sr||T.type===qn&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){let ct=t.get("EXT_texture_filter_anisotropic");n.texParameterf(L,ct.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function Ze(L,T){let J=!1;L.__webglInit===void 0&&(L.__webglInit=!0,T.addEventListener("dispose",X),k(T));let gt=T.source,ct=m.get(gt);ct===void 0&&(ct={},m.set(gt,ct));let At=Q(T);if(At!==L.__cacheKey){ct[At]===void 0&&(ct[At]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,J=!0),ct[At].usedTimes++;let Tt=ct[L.__cacheKey];Tt!==void 0&&(ct[L.__cacheKey].usedTimes--,Tt.usedTimes===0&&nt(T)),L.__cacheKey=At,L.__webglTexture=ct[At].texture}return J}function Re(L,T,J){return Math.floor(Math.floor(L/J)/T)}function vn(L,T,J,gt){let At=L.updateRanges;if(At.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,T.width,T.height,J,gt,T.data);else{At.sort((Wt,z)=>Wt.start-z.start);let Tt=0;for(let Wt=1;Wt<At.length;Wt++){let z=At[Tt],it=At[Wt],mt=z.start+z.count,Mt=Re(it.start,T.width,4),Ft=Re(z.start,T.width,4);it.start<=mt+1&&Mt===Ft&&Re(it.start+it.count-1,T.width,4)===Mt?z.count=Math.max(z.count,it.start+it.count-z.start):(++Tt,At[Tt]=it)}At.length=Tt+1;let at=e.getParameter(n.UNPACK_ROW_LENGTH),ot=e.getParameter(n.UNPACK_SKIP_PIXELS),wt=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,T.width);for(let Wt=0,z=At.length;Wt<z;Wt++){let it=At[Wt],mt=Math.floor(it.start/4),Mt=Math.ceil(it.count/4),Ft=mt%T.width,Lt=Math.floor(mt/T.width),se=Mt,ut=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,Ft),e.pixelStorei(n.UNPACK_SKIP_ROWS,Lt),e.texSubImage2D(n.TEXTURE_2D,0,Ft,Lt,se,ut,J,gt,T.data)}L.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,at),e.pixelStorei(n.UNPACK_SKIP_PIXELS,ot),e.pixelStorei(n.UNPACK_SKIP_ROWS,wt)}}function $e(L,T,J){let gt=n.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(gt=n.TEXTURE_2D_ARRAY),T.isData3DTexture&&(gt=n.TEXTURE_3D);let ct=Ze(L,T),At=T.source;e.bindTexture(gt,L.__webglTexture,n.TEXTURE0+J);let Tt=i.get(At);if(At.version!==Tt.__version||ct===!0){if(e.activeTexture(n.TEXTURE0+J),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let ut=Ie.getPrimaries(Ie.workingColorSpace),Se=T.colorSpace===ys?null:Ie.getPrimaries(T.colorSpace),_=T.colorSpace===ys||ut===Se?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,_)}e.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment);let ot=M(T.image,!1,s.maxTextureSize);ot=ne(T,ot);let wt=r.convert(T.format,T.colorSpace),Wt=r.convert(T.type),z=E(T.internalFormat,wt,Wt,T.normalized,T.colorSpace,T.isVideoTexture);Ue(gt,T);let it,mt=T.mipmaps,Mt=T.isVideoTexture!==!0,Ft=Tt.__version===void 0||ct===!0,Lt=At.dataReady,se=C(T,ot);if(T.isDepthTexture)z=v(T.format===Ji,T.type),Ft&&(Mt?e.texStorage2D(n.TEXTURE_2D,1,z,ot.width,ot.height):e.texImage2D(n.TEXTURE_2D,0,z,ot.width,ot.height,0,wt,Wt,null));else if(T.isDataTexture)if(mt.length>0){Mt&&Ft&&e.texStorage2D(n.TEXTURE_2D,se,z,mt[0].width,mt[0].height);for(let ut=0,Se=mt.length;ut<Se;ut++)it=mt[ut],Mt?Lt&&e.texSubImage2D(n.TEXTURE_2D,ut,0,0,it.width,it.height,wt,Wt,it.data):e.texImage2D(n.TEXTURE_2D,ut,z,it.width,it.height,0,wt,Wt,it.data);T.generateMipmaps=!1}else Mt?(Ft&&e.texStorage2D(n.TEXTURE_2D,se,z,ot.width,ot.height),Lt&&vn(T,ot,wt,Wt)):e.texImage2D(n.TEXTURE_2D,0,z,ot.width,ot.height,0,wt,Wt,ot.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){Mt&&Ft&&e.texStorage3D(n.TEXTURE_2D_ARRAY,se,z,mt[0].width,mt[0].height,ot.depth);for(let ut=0,Se=mt.length;ut<Se;ut++)if(it=mt[ut],T.format!==Pi)if(wt!==null)if(Mt){if(Lt)if(T.layerUpdates.size>0){let _=tf(it.width,it.height,T.format,T.type);for(let b of T.layerUpdates){let A=it.data.subarray(b*_/it.data.BYTES_PER_ELEMENT,(b+1)*_/it.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ut,0,0,b,it.width,it.height,1,wt,A)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ut,0,0,0,it.width,it.height,ot.depth,wt,it.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ut,z,it.width,it.height,ot.depth,0,it.data,0,0);else de("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Mt?Lt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,ut,0,0,0,it.width,it.height,ot.depth,wt,Wt,it.data):e.texImage3D(n.TEXTURE_2D_ARRAY,ut,z,it.width,it.height,ot.depth,0,wt,Wt,it.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{Mt&&Ft&&e.texStorage2D(n.TEXTURE_2D,se,z,mt[0].width,mt[0].height);for(let ut=0,Se=mt.length;ut<Se;ut++)it=mt[ut],T.format!==Pi?wt!==null?Mt?Lt&&e.compressedTexSubImage2D(n.TEXTURE_2D,ut,0,0,it.width,it.height,wt,it.data):e.compressedTexImage2D(n.TEXTURE_2D,ut,z,it.width,it.height,0,it.data):de("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Mt?Lt&&e.texSubImage2D(n.TEXTURE_2D,ut,0,0,it.width,it.height,wt,Wt,it.data):e.texImage2D(n.TEXTURE_2D,ut,z,it.width,it.height,0,wt,Wt,it.data)}else if(T.isDataArrayTexture)if(Mt){if(Ft&&e.texStorage3D(n.TEXTURE_2D_ARRAY,se,z,ot.width,ot.height,ot.depth),Lt)if(T.layerUpdates.size>0){let ut=tf(ot.width,ot.height,T.format,T.type);for(let Se of T.layerUpdates){let _=ot.data.subarray(Se*ut/ot.data.BYTES_PER_ELEMENT,(Se+1)*ut/ot.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Se,ot.width,ot.height,1,wt,Wt,_)}T.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ot.width,ot.height,ot.depth,wt,Wt,ot.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,z,ot.width,ot.height,ot.depth,0,wt,Wt,ot.data);else if(T.isData3DTexture)Mt?(Ft&&e.texStorage3D(n.TEXTURE_3D,se,z,ot.width,ot.height,ot.depth),Lt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ot.width,ot.height,ot.depth,wt,Wt,ot.data)):e.texImage3D(n.TEXTURE_3D,0,z,ot.width,ot.height,ot.depth,0,wt,Wt,ot.data);else if(T.isFramebufferTexture){if(Ft)if(Mt)e.texStorage2D(n.TEXTURE_2D,se,z,ot.width,ot.height);else{let ut=ot.width,Se=ot.height;for(let _=0;_<se;_++)e.texImage2D(n.TEXTURE_2D,_,z,ut,Se,0,wt,Wt,null),ut>>=1,Se>>=1}}else if(T.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let ut=n.canvas;if(ut.getAttribute("content")!=="drawable"&&ut.setAttribute("content","drawable"),ot.hasAttribute("drawable")||ot.setAttribute("drawable",""),ot.parentNode!==ut){ut.appendChild(ot),d.add(T),ut.onpaint=A=>{let f=A.changedElements;for(let I of d)f.includes(I.image)&&(I.needsUpdate=!0)},ut.requestPaint();return}let Se;try{Se=ut.getElementImageDefaultSize(ot)}catch(A){if(A.name!=="InvalidStateError")throw A;ut.requestPaint();return}let _=Math.ceil(Se.width),b=Math.ceil(Se.height);if(_===0||b===0)return;(Ft||L.__width!==_||L.__height!==b)&&(e.texImage2D(n.TEXTURE_2D,0,n.RGBA8,_,b,0,n.RGBA,n.UNSIGNED_BYTE,null),L.__width=_,L.__height=b),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,ot,{width:_,height:b}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(mt.length>0){if(Mt&&Ft){let ut=he(mt[0]);e.texStorage2D(n.TEXTURE_2D,se,z,ut.width,ut.height)}for(let ut=0,Se=mt.length;ut<Se;ut++)it=mt[ut],Mt?Lt&&e.texSubImage2D(n.TEXTURE_2D,ut,0,0,wt,Wt,it):e.texImage2D(n.TEXTURE_2D,ut,z,wt,Wt,it);T.generateMipmaps=!1}else if(Mt){if(Ft){let ut=he(ot);e.texStorage2D(n.TEXTURE_2D,se,z,ut.width,ut.height)}Lt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,wt,Wt,ot)}else e.texImage2D(n.TEXTURE_2D,0,z,wt,Wt,ot);F(T)&&T.mipmapsAutoUpdate===!0&&w(gt),Tt.__version=At.version,T.onUpdate&&T.onUpdate(T)}L.__version=T.version}function Wn(L,T,J){if(T.image.length!==6)return;let gt=Ze(L,T),ct=T.source;e.bindTexture(n.TEXTURE_CUBE_MAP,L.__webglTexture,n.TEXTURE0+J);let At=i.get(ct);if(ct.version!==At.__version||gt===!0){e.activeTexture(n.TEXTURE0+J);let Tt=Ie.getPrimaries(Ie.workingColorSpace),at=T.colorSpace===ys?null:Ie.getPrimaries(T.colorSpace),ot=T.colorSpace===ys||Tt===at?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ot);let wt=T.isCompressedTexture||T.image[0].isCompressedTexture,Wt=T.image[0]&&T.image[0].isDataTexture,z=[];for(let b=0;b<6;b++)!wt&&!Wt?z[b]=M(T.image[b],!0,s.maxCubemapSize):z[b]=Wt?T.image[b].image:T.image[b],z[b]=ne(T,z[b]);let it=z[0],mt=r.convert(T.format,T.colorSpace),Mt=r.convert(T.type),Ft=E(T.internalFormat,mt,Mt,T.normalized,T.colorSpace),Lt=T.isVideoTexture!==!0,se=At.__version===void 0||gt===!0,ut=ct.dataReady,Se=C(T,it);Ue(n.TEXTURE_CUBE_MAP,T);let _;if(T.isDepthTexture){if(Ft=v(T.format===Ji,T.type),se)if(Lt)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,Ft,it.width,it.height);else for(let b=0;b<6;b++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+b,0,Ft,it.width,it.height,0,mt,Mt,null)}else if(wt){Lt&&se&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Se,Ft,it.width,it.height);for(let b=0;b<6;b++){_=z[b].mipmaps;for(let A=0;A<_.length;A++){let f=_[A];T.format!==Pi?mt!==null?Lt?ut&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+b,A,0,0,f.width,f.height,mt,f.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+b,A,Ft,f.width,f.height,0,f.data):de("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Lt?ut&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+b,A,0,0,f.width,f.height,mt,Mt,f.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+b,A,Ft,f.width,f.height,0,mt,Mt,f.data)}}}else{if(_=T.mipmaps,Lt&&se){_.length>0&&Se++;let b=he(z[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Se,Ft,b.width,b.height)}for(let b=0;b<6;b++)if(Wt){Lt?ut&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+b,0,0,0,z[b].width,z[b].height,mt,Mt,z[b].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+b,0,Ft,z[b].width,z[b].height,0,mt,Mt,z[b].data);for(let A=0;A<_.length;A++){let I=_[A].image[b].image;Lt?ut&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+b,A+1,0,0,I.width,I.height,mt,Mt,I.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+b,A+1,Ft,I.width,I.height,0,mt,Mt,I.data)}}else{Lt?ut&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+b,0,0,0,mt,Mt,z[b]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+b,0,Ft,mt,Mt,z[b]);for(let A=0;A<_.length;A++){let f=_[A];Lt?ut&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+b,A+1,0,0,mt,Mt,f.image[b]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+b,A+1,Ft,mt,Mt,f.image[b])}}}F(T)&&T.mipmapsAutoUpdate===!0&&w(n.TEXTURE_CUBE_MAP),At.__version=ct.version,T.onUpdate&&T.onUpdate(T)}L.__version=T.version}function Be(L,T,J,gt,ct,At){let Tt=r.convert(J.format,J.colorSpace),at=r.convert(J.type),ot=E(J.internalFormat,Tt,at,J.normalized,J.colorSpace),wt=i.get(T),Wt=i.get(J);if(Wt.__renderTarget=T,!wt.__hasExternalTextures){let z=Math.max(1,T.width>>At),it=Math.max(1,T.height>>At);ct===n.TEXTURE_3D||ct===n.TEXTURE_2D_ARRAY?e.texImage3D(ct,At,ot,z,it,T.depth,0,Tt,at,null):e.texImage2D(ct,At,ot,z,it,0,Tt,at,null)}e.bindFramebuffer(n.FRAMEBUFFER,L),Rt(T)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,gt,ct,Wt.__webglTexture,0,We(T)):(ct===n.TEXTURE_2D||ct>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ct<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,gt,ct,Wt.__webglTexture,At),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Bn(L,T,J){if(n.bindRenderbuffer(n.RENDERBUFFER,L),T.depthBuffer){let gt=T.depthTexture,ct=gt&&gt.isDepthTexture?gt.type:null,At=v(T.stencilBuffer,ct),Tt=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Rt(T)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,We(T),At,T.width,T.height):J?n.renderbufferStorageMultisample(n.RENDERBUFFER,We(T),At,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,At,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Tt,n.RENDERBUFFER,L)}else{let gt=T.textures;for(let ct=0;ct<gt.length;ct++){let At=gt[ct],Tt=r.convert(At.format,At.colorSpace),at=r.convert(At.type),ot=E(At.internalFormat,Tt,at,At.normalized,At.colorSpace);Rt(T)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,We(T),ot,T.width,T.height):J?n.renderbufferStorageMultisample(n.RENDERBUFFER,We(T),ot,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,ot,T.width,T.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function mn(L,T,J){let gt=T.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,L),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ct=i.get(T.depthTexture);ct.__renderTarget=T;let At=gt?T.depthTexture.image[0]:T.depthTexture.image;(!ct.__webglTexture||At.width!==T.width||At.height!==T.height)&&(At.width=T.width,At.height=T.height,T.depthTexture.needsUpdate=!0),gt?Pt(T.depthTexture,0):Et(T.depthTexture,0);let Tt=ct.__webglTexture,at=We(T),ot=gt?n.TEXTURE_CUBE_MAP_POSITIVE_X+J:n.TEXTURE_2D,wt=T.depthTexture.format===Ji?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(T.depthTexture.format===Hi)Rt(T)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,wt,ot,Tt,0,at):n.framebufferTexture2D(n.FRAMEBUFFER,wt,ot,Tt,0);else if(T.depthTexture.format===Ji)Rt(T)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,wt,ot,Tt,0,at):n.framebufferTexture2D(n.FRAMEBUFFER,wt,ot,Tt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function In(L){let T=i.get(L),J=L.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==L.depthTexture){let gt=L.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),gt){let ct=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,gt.removeEventListener("dispose",ct)};gt.addEventListener("dispose",ct),T.__depthDisposeCallback=ct}T.__boundDepthTexture=gt}if(L.depthTexture&&!T.__autoAllocateDepthBuffer)if(J)for(let gt=0;gt<6;gt++)mn(T.__webglFramebuffer[gt],L,gt);else L.texture.mipmaps.length>0?mn(T.__webglFramebuffer[0],L,0):mn(T.__webglFramebuffer,L,0);else if(J){T.__webglDepthbuffer=[];for(let gt=0;gt<6;gt++)if(e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[gt]),T.__webglDepthbuffer[gt]===void 0)T.__webglDepthbuffer[gt]=n.createRenderbuffer(),Bn(T.__webglDepthbuffer[gt],L,!1);else{let ct=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,At=T.__webglDepthbuffer[gt];n.bindRenderbuffer(n.RENDERBUFFER,At),n.framebufferRenderbuffer(n.FRAMEBUFFER,ct,n.RENDERBUFFER,At)}}else if(L.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=n.createRenderbuffer(),Bn(T.__webglDepthbuffer,L,!1);else{let ct=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,At=T.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,At),n.framebufferRenderbuffer(n.FRAMEBUFFER,ct,n.RENDERBUFFER,At)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function On(L,T,J){let gt=i.get(L);T!==void 0&&Be(gt.__webglFramebuffer,L,L.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),J!==void 0&&In(L)}function Pn(L){let T=L.texture,J=i.get(L),gt=i.get(T);L.addEventListener("dispose",Y),k(L);let ct=L.textures,At=L.isWebGLCubeRenderTarget===!0,Tt=ct.length>1;if(Tt||(gt.__webglTexture===void 0&&(gt.__webglTexture=n.createTexture()),gt.__version=T.version,a.memory.textures++),At){J.__webglFramebuffer=[];for(let at=0;at<6;at++)if(T.mipmaps.length>0){J.__webglFramebuffer[at]=[];for(let ot=0;ot<T.mipmaps.length;ot++)J.__webglFramebuffer[at][ot]=n.createFramebuffer()}else J.__webglFramebuffer[at]=n.createFramebuffer()}else{if(T.mipmaps.length>0){J.__webglFramebuffer=[];for(let at=0;at<T.mipmaps.length;at++)J.__webglFramebuffer[at]=n.createFramebuffer()}else J.__webglFramebuffer=n.createFramebuffer();if(Tt)for(let at=0,ot=ct.length;at<ot;at++){let wt=i.get(ct[at]);wt.__webglTexture===void 0&&(wt.__webglTexture=n.createTexture(),a.memory.textures++)}if(L.samples>0&&Rt(L)===!1){J.__webglMultisampledFramebuffer=n.createFramebuffer(),J.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,J.__webglMultisampledFramebuffer);for(let at=0;at<ct.length;at++){let ot=ct[at];J.__webglColorRenderbuffer[at]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,J.__webglColorRenderbuffer[at]);let wt=r.convert(ot.format,ot.colorSpace),Wt=r.convert(ot.type),z=E(ot.internalFormat,wt,Wt,ot.normalized,ot.colorSpace,L.isXRRenderTarget===!0),it=We(L);n.renderbufferStorageMultisample(n.RENDERBUFFER,it,z,L.width,L.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+at,n.RENDERBUFFER,J.__webglColorRenderbuffer[at])}n.bindRenderbuffer(n.RENDERBUFFER,null),L.depthBuffer&&(J.__webglDepthRenderbuffer=n.createRenderbuffer(),Bn(J.__webglDepthRenderbuffer,L,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(At){e.bindTexture(n.TEXTURE_CUBE_MAP,gt.__webglTexture),Ue(n.TEXTURE_CUBE_MAP,T);for(let at=0;at<6;at++)if(T.mipmaps.length>0)for(let ot=0;ot<T.mipmaps.length;ot++)Be(J.__webglFramebuffer[at][ot],L,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+at,ot);else Be(J.__webglFramebuffer[at],L,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+at,0);F(T)?w(n.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}else if(Tt){for(let at=0,ot=ct.length;at<ot;at++){let wt=ct[at],Wt=i.get(wt),z=n.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(z=L.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(z,Wt.__webglTexture),Ue(z,wt),Be(J.__webglFramebuffer,L,wt,n.COLOR_ATTACHMENT0+at,z,0),F(wt)&&w(z)}e.unbindTexture()}else{let at=n.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(at=L.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(at,gt.__webglTexture),Ue(at,T),T.mipmaps.length>0)for(let ot=0;ot<T.mipmaps.length;ot++)Be(J.__webglFramebuffer[ot],L,T,n.COLOR_ATTACHMENT0,at,ot);else Be(J.__webglFramebuffer,L,T,n.COLOR_ATTACHMENT0,at,0);F(T)?w(at):T.mipmaps.length>0&&n.texParameteri(at,n.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}L.depthBuffer&&In(L)}function H(L){let T=L.textures;for(let J=0,gt=T.length;J<gt;J++){let ct=T[J];if(F(ct)&&ct.mipmapsAutoUpdate===!0){let At=P(L),Tt=i.get(ct).__webglTexture;e.bindTexture(At,Tt),w(At),e.unbindTexture()}}}let Ln=[];function He(L){if(L.samples>0){if(Rt(L)===!1){let T=L.textures,J=L.width,gt=L.height,ct=n.COLOR_BUFFER_BIT,At=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Tt=i.get(L),at=T.length>1;if(at)for(let wt=0;wt<T.length;wt++)e.bindFramebuffer(n.FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+wt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Tt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+wt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),L.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Tt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Tt.__webglFramebuffer);for(let wt=0;wt<T.length;wt++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(ct|=n.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(ct|=n.STENCIL_BUFFER_BIT)),at){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Tt.__webglColorRenderbuffer[wt]);let Wt=i.get(T[wt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Wt,0)}n.blitFramebuffer(0,0,J,gt,0,0,J,gt,ct,n.NEAREST),o===!0&&(Ln.length=0,Ln.push(n.COLOR_ATTACHMENT0+wt),L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&Ln.push(At),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Ln))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),at)for(let wt=0;wt<T.length;wt++){e.bindFramebuffer(n.FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+wt,n.RENDERBUFFER,Tt.__webglColorRenderbuffer[wt]);let Wt=i.get(T[wt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Tt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+wt,n.TEXTURE_2D,Wt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Tt.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&o){let T=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[T])}}}function We(L){return Math.min(s.maxSamples,L.samples)}function Rt(L){let T=i.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function fn(L){let T=a.render.frame;h.get(L)!==T&&(h.set(L,T),L.update())}function ne(L,T){let J=L.colorSpace,gt=L.format,ct=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||J!==Ga&&J!==ys&&(Ie.getTransfer(J)===Ge?(gt!==Pi||ct!==jn)&&de("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):fe("WebGLTextures: Unsupported texture color space:",J)),T}function he(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=ce,this.resetTextureUnits=pt,this.getTextureUnits=Dt,this.setTextureUnits=Nt,this.setTexture2D=Et,this.setTexture2DArray=Ht,this.setTexture3D=Qt,this.setTextureCube=Pt,this.rebindTextures=On,this.setupRenderTarget=Pn,this.updateRenderTargetMipmap=H,this.updateMultisampleRenderTarget=He,this.setupDepthRenderbuffer=In,this.setupFrameBufferTexture=Be,this.useMultisampledRTT=Rt,this.dispose=et}function py(n,t){function e(i,s=ys){let r,a=Ie.getTransfer(s);if(i===jn)return n.UNSIGNED_BYTE;if(i===dc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===pc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===ku)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Vu)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Ou)return n.BYTE;if(i===zu)return n.SHORT;if(i===ra)return n.UNSIGNED_SHORT;if(i===fc)return n.INT;if(i===Fi)return n.UNSIGNED_INT;if(i===qn)return n.FLOAT;if(i===Ii)return n.HALF_FLOAT;if(i===Gu)return n.ALPHA;if(i===Hu)return n.RGB;if(i===Pi)return n.RGBA;if(i===Hi)return n.DEPTH_COMPONENT;if(i===Ji)return n.DEPTH_STENCIL;if(i===mc)return n.RED;if(i===gc)return n.RED_INTEGER;if(i===Qs)return n.RG;if(i===xc)return n.RG_INTEGER;if(i===_c)return n.RGBA_INTEGER;if(i===uo||i===fo||i===po||i===mo)if(a===Ge)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===uo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===fo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===po)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===mo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===uo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===fo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===po)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===mo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===vc||i===yc||i===Mc||i===bc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===vc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===yc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Mc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===bc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Sc||i===Ac||i===Ec||i===Tc||i===wc||i===go||i===Cc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Sc||i===Ac)return a===Ge?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Ec)return a===Ge?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Tc)return r.COMPRESSED_R11_EAC;if(i===wc)return r.COMPRESSED_SIGNED_R11_EAC;if(i===go)return r.COMPRESSED_RG11_EAC;if(i===Cc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Rc||i===Fc||i===Ic||i===Pc||i===Lc||i===Dc||i===Nc||i===Uc||i===Bc||i===Oc||i===zc||i===kc||i===Vc||i===Gc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Rc)return a===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Fc)return a===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Ic)return a===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Pc)return a===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Lc)return a===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Dc)return a===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Nc)return a===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Uc)return a===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Bc)return a===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Oc)return a===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===zc)return a===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===kc)return a===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Vc)return a===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Gc)return a===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Hc||i===Wc||i===Xc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Hc)return a===Ge?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Wc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Xc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Yc||i===qc||i===xo||i===Zc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Yc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===qc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===xo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Zc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ar?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var my=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,gy=`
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

}`,gf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Qa(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Kn({vertexShader:my,fragmentShader:gy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new De(new _r(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},xf=class extends Wi{constructor(t,e){super();let i=this,s=null,r=1,a=null,l="local-floor",o=1,c=null,h=null,d=null,u=null,m=null,p=null,S=typeof XRWebGLBinding<"u",g=new gf,x={},M=e.getContextAttributes(),F=null,w=null,P=[],E=[],v=new Yt,C=null,k=null,U=new wn;U.viewport=new Xe;let X=new wn;X.viewport=new Xe;let Y=[U,X],G=new cc,$=null,et=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let Et=P[Q];return Et===void 0&&(Et=new Qr,P[Q]=Et),Et.getTargetRaySpace()},this.getControllerGrip=function(Q){let Et=P[Q];return Et===void 0&&(Et=new Qr,P[Q]=Et),Et.getGripSpace()},this.getHand=function(Q){let Et=P[Q];return Et===void 0&&(Et=new Qr,P[Q]=Et),Et.getHandSpace()};function lt(Q){let Et=E.indexOf(Q.inputSource);if(Et===-1)return;let Ht=P[Et];Ht!==void 0&&(Ht.update(Q.inputSource,Q.frame,c||a),Ht.dispatchEvent({type:Q.type,data:Q.inputSource}))}function nt(){s.removeEventListener("select",lt),s.removeEventListener("selectstart",lt),s.removeEventListener("selectend",lt),s.removeEventListener("squeeze",lt),s.removeEventListener("squeezestart",lt),s.removeEventListener("squeezeend",lt),s.removeEventListener("end",nt),s.removeEventListener("inputsourceschange",ht);for(let Q=0;Q<P.length;Q++){let Et=E[Q];Et!==null&&(E[Q]=null,P[Q].disconnect(Et))}$=null,et=null,g.reset();for(let Q in x)delete x[Q];if(t.setRenderTarget(F),m=null,u=null,d=null,s=null,w=null,ce.stop(),i.isPresenting=!1,t.setPixelRatio(C),t.setSize(v.width,v.height,!1),k!==null){let Q=k.camera;Q.fov=k.fov,Q.zoom=k.zoom,Q.updateProjectionMatrix(),k=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){r=Q,i.isPresenting===!0&&de("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){l=Q,i.isPresenting===!0&&de("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Q){c=Q},this.getBaseLayer=function(){return u!==null?u:m},this.getBinding=function(){return d===null&&S&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(Q){if(s=Q,s!==null){if(F=t.getRenderTarget(),s.addEventListener("select",lt),s.addEventListener("selectstart",lt),s.addEventListener("selectend",lt),s.addEventListener("squeeze",lt),s.addEventListener("squeezestart",lt),s.addEventListener("squeezeend",lt),s.addEventListener("end",nt),s.addEventListener("inputsourceschange",ht),M.xrCompatible!==!0&&await e.makeXRCompatible(),C=t.getPixelRatio(),t.getSize(v),S&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ht=null,Qt=null,Pt=null;M.depth&&(Pt=M.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Ht=M.stencil?Ji:Hi,Qt=M.stencil?Ar:Fi);let pe={colorFormat:e.RGBA8,depthFormat:Pt,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(pe),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),w=new ri(u.textureWidth,u.textureHeight,{format:Pi,type:jn,depthTexture:new gs(u.textureWidth,u.textureHeight,Qt,void 0,void 0,void 0,void 0,void 0,void 0,Ht),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let Ht={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,e,Ht),s.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),w=new ri(m.framebufferWidth,m.framebufferHeight,{format:Pi,type:jn,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(o),c=null,a=await s.requestReferenceSpace(l),ce.setContext(s),ce.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function ht(Q){for(let Et=0;Et<Q.removed.length;Et++){let Ht=Q.removed[Et],Qt=E.indexOf(Ht);Qt>=0&&(E[Qt]=null,P[Qt].disconnect(Ht))}for(let Et=0;Et<Q.added.length;Et++){let Ht=Q.added[Et],Qt=E.indexOf(Ht);if(Qt===-1){for(let pe=0;pe<P.length;pe++)if(pe>=E.length){E.push(Ht),Qt=pe;break}else if(E[pe]===null){E[pe]=Ht,Qt=pe;break}if(Qt===-1)break}let Pt=P[Qt];Pt&&Pt.connect(Ht)}}function st(Q,Et){Et===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(Et.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(s===null)return;let Et=Q.near,Ht=Q.far;g.texture!==null&&(g.depthNear>0&&(Et=g.depthNear),g.depthFar>0&&(Ht=g.depthFar)),G.near=X.near=U.near=Et,G.far=X.far=U.far=Ht,($!==G.near||et!==G.far)&&(s.updateRenderState({depthNear:G.near,depthFar:G.far}),$=G.near,et=G.far),G.layers.mask=Q.layers.mask|6,U.layers.mask=G.layers.mask&-5,X.layers.mask=G.layers.mask&-3;let Qt=Q.parent,Pt=G.cameras;st(G,Qt);for(let pe=0;pe<Pt.length;pe++)st(Pt[pe],Qt);G.projectionMatrix.copy(U.projectionMatrix),G.projectionMatrixInverse.copy(U.projectionMatrixInverse),k===null&&Q.isPerspectiveCamera&&(k={camera:Q,fov:Q.fov,zoom:Q.zoom}),pt(Q,G,Qt)};function pt(Q,Et,Ht){Ht===null?Q.matrix.copy(Et.matrixWorld):(Q.matrix.copy(Ht.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(Et.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(Et.projectionMatrix),Q.projectionMatrixInverse.copy(Et.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=Ul*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return G},this.getFoveation=function(){if(!(u===null&&m===null))return o},this.setFoveation=function(Q){o=Q,u!==null&&(u.fixedFoveation=Q),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=Q)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(G)},this.getCameraTexture=function(Q){return x[Q]};let Dt=null;function Nt(Q,Et){if(h=Et.getViewerPose(c||a),p=Et,h!==null){let Ht=h.views;m!==null&&(t.setRenderTargetFramebuffer(w,m.framebuffer),t.setRenderTarget(w));let Qt=!1;Ht.length!==G.cameras.length&&(G.cameras.length=0,Qt=!0);for(let te=0;te<Ht.length;te++){let Ue=Ht[te],Ze=null;if(m!==null)Ze=m.getViewport(Ue);else{let vn=d.getViewSubImage(u,Ue);Ze=vn.viewport,te===0&&(t.setRenderTargetTextures(w,vn.colorTexture,vn.depthStencilTexture),t.setRenderTarget(w))}let Re=Y[te];Re===void 0&&(Re=new wn,Re.layers.enable(te),Re.viewport=new Xe,Y[te]=Re),Re.matrix.fromArray(Ue.transform.matrix),Re.matrix.decompose(Re.position,Re.quaternion,Re.scale),Re.projectionMatrix.fromArray(Ue.projectionMatrix),Re.projectionMatrixInverse.copy(Re.projectionMatrix).invert(),Re.viewport.set(Ze.x,Ze.y,Ze.width,Ze.height),te===0&&(G.matrix.copy(Re.matrix),G.matrix.decompose(G.position,G.quaternion,G.scale)),Qt===!0&&G.cameras.push(Re)}let Pt=s.enabledFeatures;if(Pt&&Pt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&S){d=i.getBinding();let te=d.getDepthInformation(Ht[0]);te&&te.isValid&&te.texture&&g.init(te,s.renderState)}if(Pt&&Pt.includes("camera-access")&&S){t.state.unbindTexture(),d=i.getBinding();for(let te=0;te<Ht.length;te++){let Ue=Ht[te].camera;if(Ue){let Ze=x[Ue];Ze||(Ze=new Qa,x[Ue]=Ze);let Re=d.getCameraImage(Ue);Ze.sourceTexture=Re}}}}for(let Ht=0;Ht<P.length;Ht++){let Qt=E[Ht],Pt=P[Ht];Qt!==null&&Pt!==void 0&&Pt.update(Qt,Et,c||a)}Dt&&Dt(Q,Et),Et.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Et}),p=null}let ce=new hm;ce.setAnimationLoop(Nt),this.setAnimationLoop=function(Q){Dt=Q},this.dispose=function(){}}},xy=new Ne,ym=new _e;ym.set(-1,0,0,0,1,0,0,0,1);function _y(n,t){function e(g,x){g.matrixAutoUpdate===!0&&g.updateMatrix(),x.value.copy(g.matrix)}function i(g,x){x.color.getRGB(g.fogColor.value,Ku(n)),x.isFog?(g.fogNear.value=x.near,g.fogFar.value=x.far):x.isFogExp2&&(g.fogDensity.value=x.density)}function s(g,x,M,F,w){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?r(g,x):x.isMeshLambertMaterial?(r(g,x),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(r(g,x),d(g,x)):x.isMeshPhongMaterial?(r(g,x),h(g,x),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(r(g,x),u(g,x),x.isMeshPhysicalMaterial&&m(g,x,w)):x.isMeshMatcapMaterial?(r(g,x),p(g,x)):x.isMeshDepthMaterial?r(g,x):x.isMeshDistanceMaterial?(r(g,x),S(g,x)):x.isMeshNormalMaterial?r(g,x):x.isLineBasicMaterial?(a(g,x),x.isLineDashedMaterial&&l(g,x)):x.isPointsMaterial?o(g,x,M,F):x.isSpriteMaterial?c(g,x):x.isShadowMaterial?(g.color.value.copy(x.color),g.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function r(g,x){g.opacity.value=x.opacity,x.color&&g.diffuse.value.copy(x.color),x.emissive&&g.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(g.map.value=x.map,e(x.map,g.mapTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,e(x.alphaMap,g.alphaMapTransform)),x.bumpMap&&(g.bumpMap.value=x.bumpMap,e(x.bumpMap,g.bumpMapTransform),g.bumpScale.value=x.bumpScale,x.side===Cn&&(g.bumpScale.value*=-1)),x.normalMap&&(g.normalMap.value=x.normalMap,e(x.normalMap,g.normalMapTransform),g.normalScale.value.copy(x.normalScale),x.side===Cn&&g.normalScale.value.negate()),x.displacementMap&&(g.displacementMap.value=x.displacementMap,e(x.displacementMap,g.displacementMapTransform),g.displacementScale.value=x.displacementScale,g.displacementBias.value=x.displacementBias),x.emissiveMap&&(g.emissiveMap.value=x.emissiveMap,e(x.emissiveMap,g.emissiveMapTransform)),x.specularMap&&(g.specularMap.value=x.specularMap,e(x.specularMap,g.specularMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest);let M=t.get(x),F=M.envMap,w=M.envMapRotation;F&&(g.envMap.value=F,g.envMapRotation.value.setFromMatrix4(xy.makeRotationFromEuler(w)).transpose(),F.isCubeTexture&&F.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(ym),g.reflectivity.value=x.reflectivity,g.ior.value=x.ior,g.refractionRatio.value=x.refractionRatio),x.lightMap&&(g.lightMap.value=x.lightMap,g.lightMapIntensity.value=x.lightMapIntensity,e(x.lightMap,g.lightMapTransform)),x.aoMap&&(g.aoMap.value=x.aoMap,g.aoMapIntensity.value=x.aoMapIntensity,e(x.aoMap,g.aoMapTransform))}function a(g,x){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,x.map&&(g.map.value=x.map,e(x.map,g.mapTransform))}function l(g,x){g.dashSize.value=x.dashSize,g.totalSize.value=x.dashSize+x.gapSize,g.scale.value=x.scale}function o(g,x,M,F){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,g.size.value=x.size*M,g.scale.value=F*.5,x.map&&(g.map.value=x.map,e(x.map,g.uvTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,e(x.alphaMap,g.alphaMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest)}function c(g,x){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,g.rotation.value=x.rotation,x.map&&(g.map.value=x.map,e(x.map,g.mapTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,e(x.alphaMap,g.alphaMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest)}function h(g,x){g.specular.value.copy(x.specular),g.shininess.value=Math.max(x.shininess,1e-4)}function d(g,x){x.gradientMap&&(g.gradientMap.value=x.gradientMap)}function u(g,x){g.metalness.value=x.metalness,x.metalnessMap&&(g.metalnessMap.value=x.metalnessMap,e(x.metalnessMap,g.metalnessMapTransform)),g.roughness.value=x.roughness,x.roughnessMap&&(g.roughnessMap.value=x.roughnessMap,e(x.roughnessMap,g.roughnessMapTransform)),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)}function m(g,x,M){g.ior.value=x.ior,x.diffuseRoughness>0&&(g.diffuseRoughness.value=x.diffuseRoughness,x.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=x.diffuseRoughnessMap,e(x.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),x.sheen>0&&(g.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),g.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(g.sheenColorMap.value=x.sheenColorMap,e(x.sheenColorMap,g.sheenColorMapTransform)),x.sheenRoughnessMap&&(g.sheenRoughnessMap.value=x.sheenRoughnessMap,e(x.sheenRoughnessMap,g.sheenRoughnessMapTransform))),x.clearcoat>0&&(g.clearcoat.value=x.clearcoat,g.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(g.clearcoatMap.value=x.clearcoatMap,e(x.clearcoatMap,g.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,e(x.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(g.clearcoatNormalMap.value=x.clearcoatNormalMap,e(x.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===Cn&&g.clearcoatNormalScale.value.negate())),x.dispersion>0&&(g.dispersion.value=x.dispersion),x.retroreflectivity>0&&(g.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(g.iridescence.value=x.iridescence,g.iridescenceIOR.value=x.iridescenceIOR,g.iridescenceThicknessMinimum.value=x.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=x.iridescenceThicknessMaximum,x.iridescenceMap&&(g.iridescenceMap.value=x.iridescenceMap,e(x.iridescenceMap,g.iridescenceMapTransform)),x.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=x.iridescenceThicknessMap,e(x.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),x.transmission>0&&(g.transmission.value=x.transmission,g.transmissionSamplerMap.value=M.texture,g.transmissionSamplerSize.value.set(M.width,M.height),x.transmissionMap&&(g.transmissionMap.value=x.transmissionMap,e(x.transmissionMap,g.transmissionMapTransform)),g.thickness.value=x.thickness,x.thicknessMap&&(g.thicknessMap.value=x.thicknessMap,e(x.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=x.attenuationDistance,g.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(g.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(g.anisotropyMap.value=x.anisotropyMap,e(x.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=x.specularIntensity,g.specularColor.value.copy(x.specularColor),x.specularColorMap&&(g.specularColorMap.value=x.specularColorMap,e(x.specularColorMap,g.specularColorMapTransform)),x.specularIntensityMap&&(g.specularIntensityMap.value=x.specularIntensityMap,e(x.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,x){x.matcap&&(g.matcap.value=x.matcap)}function S(g,x){let M=t.get(x).light;g.referencePosition.value.setFromMatrixPosition(M.matrixWorld),g.nearDistance.value=M.shadow.camera.near,g.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function vy(n,t,e,i){let s={},r={};function a(M,F){let w=F.program;i.uniformBlockBinding(M,w,s[M.id])}function l(M,F){let w=s[M.id];w===void 0&&(p(M),w=o(M),s[M.id]=w,M.addEventListener("dispose",g));let P=F.program;i.updateUBOMapping(M,P);let E=t.render.frame;r[M.id]!==E&&(c(M),r[M.id]=E)}function o(M){let F=n.createBuffer(),w=M.__size,P=M.usage;return n.bindBuffer(n.UNIFORM_BUFFER,F),n.bufferData(n.UNIFORM_BUFFER,w,P),n.bindBuffer(n.UNIFORM_BUFFER,null),F}function c(M){let F=s[M.id],w=M.uniforms,P=M.__cache;n.bindBuffer(n.UNIFORM_BUFFER,F);for(let E=0,v=w.length;E<v;E++){let C=w[E];if(Array.isArray(C))for(let k=0,U=C.length;k<U;k++)h(C[k],E,k,P);else h(C,E,0,P)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(M,F,w,P){if(u(M,F,w,P)===!0){let E=M.__offset,v=M.value;if(Array.isArray(v)){let C=0;for(let k=0;k<v.length;k++){let U=v[k],X=S(U,!0);d(U,M.__data,C),C+=X.storage/Float32Array.BYTES_PER_ELEMENT}}else d(v,M.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,E,M.__data)}}function d(M,F,w){typeof M=="number"||typeof M=="boolean"?F[w]=M:M.isMatrix3?(F[w]=M.elements[0],F[w+1]=M.elements[1],F[w+2]=M.elements[2],F[w+3]=0,F[w+4]=M.elements[3],F[w+5]=M.elements[4],F[w+6]=M.elements[5],F[w+7]=0,F[w+8]=M.elements[6],F[w+9]=M.elements[7],F[w+10]=M.elements[8],F[w+11]=0):ArrayBuffer.isView(M)?F.set(M.subarray(0,F.length-w),w):M.toArray(F,w)}function u(M,F,w,P){let E=M.value,v=F+"_"+w;if(Array.isArray(E)){P[v]===void 0&&(P[v]=[]);let C=P[v],k=!1;for(let U=0;U<E.length;U++)m(E[U],C,U)===!0&&(k=!0);return k}return m(E,P,v)}function m(M,F,w){if(F[w]===void 0)return typeof M=="number"||typeof M=="boolean"?F[w]=M:ArrayBuffer.isView(M)?F[w]=M.slice():F[w]=M.clone(),!0;{let P=F[w];if(typeof M=="number"||typeof M=="boolean"){if(P!==M)return F[w]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(P.equals(M)===!1)return P.copy(M),!0}}return!1}function p(M){let F=M.uniforms,w=0,P=16;for(let v=0,C=F.length;v<C;v++){let k=Array.isArray(F[v])?F[v]:[F[v]];for(let U=0,X=k.length;U<X;U++){let Y=k[U],G=Array.isArray(Y.value)?Y.value:[Y.value],$=Array.isArray(F[v])||Array.isArray(Y.value),et=w;for(let nt=0,ht=G.length;nt<ht;nt++){let st=G[nt],pt=S(st,$),Dt=w%P,Nt=Dt%pt.boundary,ce=Dt+Nt;w+=Nt,ce!==0&&P-ce<pt.storage&&(w+=P-ce),nt===0&&(et=w),w+=pt.storage}let lt=Y.type==="int"?Int32Array:Y.type==="uint"?Uint32Array:Float32Array;Y.__data=new lt((w-et)/Float32Array.BYTES_PER_ELEMENT),Y.__offset=et}}let E=w%P;return E>0&&(w+=P-E),M.__size=w,M.__cache={},this}function S(M,F){let w={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(w.boundary=4,w.storage=4):M.isVector2?(w.boundary=8,w.storage=8):M.isVector3||M.isColor?(w.boundary=16,w.storage=12):M.isVector4?(w.boundary=16,w.storage=16):M.isMatrix3?(w.boundary=16,w.storage=48):M.isMatrix4?(w.boundary=16,w.storage=64):M.isTexture?de("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(w.boundary=16,w.storage=M.byteLength):de("WebGLRenderer: Unsupported uniform value type.",M),F===!0&&(w.boundary=16,w.storage=Math.ceil(w.storage/16)*16),w}function g(M){let F=M.target;F.removeEventListener("dispose",g),n.deleteBuffer(s[F.id]),delete s[F.id],delete r[F.id]}function x(){for(let M in s)n.deleteBuffer(s[M]);s={},r={}}return{bind:a,update:l,dispose:x}}var yy=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),$i=null;function My(){return $i===null&&($i=new Ja(yy,16,16,Qs,Ii),$i.name="DFG_LUT",$i.minFilter=Xn,$i.magFilter=Xn,$i.wrapS=ki,$i.wrapT=ki,$i.generateMipmaps=!1,$i.needsUpdate=!0),$i}var la=class{constructor(t={}){let{canvas:e=Np(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:l=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:m=jn}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;let S=m,g=new Set([_c,xc,gc]),x=new Set([jn,Fi,ra,Ar,dc,pc]),M=new Uint32Array(4),F=new Int32Array(4),w={textures:[],min:[],max:[],resolution:[],intensity:[]},P=null,E=null,v=[],C=[],k=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Zi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let U=this,X=!1,Y=null,G=null,$=null,et=null;this._outputColorSpace=si;let lt=0,nt=0,ht=null,st=-1,pt=null,Dt=new Xe,Nt=new Xe,ce=null,Q=new Kt(0),Et=0,Ht=e.width,Qt=e.height,Pt=1,pe=null,rn=null,te=new Xe(0,0,Ht,Qt),Ue=new Xe(0,0,Ht,Qt),Ze=!1,Re=new Gs,vn=new kl,$e=!1,Wn=!1,Be=new Ne,Bn=new V,mn=new Xe,In={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},On=!1;function Pn(){return ht===null?Pt:1}let H=i;function Ln(y,R){return e.getContext(y,R)}let He,We,Rt,fn,ne,he,L,T,J,gt,ct,At,Tt,at,ot,wt,Wt,z,it,mt,Mt,Ft,Lt;try{let y={alpha:!0,depth:s,stencil:r,antialias:l,premultipliedAlpha:o,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Se,!1),e.addEventListener("webglcontextrestored",_,!1),e.addEventListener("webglcontextcreationerror",b,!1),H===null){let R="webgl2";if(H=Ln(R,y),H===null)throw Ln(R)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}se()}catch(y){throw e.removeEventListener("webglcontextlost",Se,!1),e.removeEventListener("webglcontextrestored",_,!1),e.removeEventListener("webglcontextcreationerror",b,!1),fe("WebGLRenderer: "+y.message),y}function se(){He=new Pv(H),He.init(),Mt=new py(H,He),We=new Mv(H,He,t,Mt),Rt=new fy(H,He),We.reversedDepthBuffer&&u&&Rt.buffers.depth.setReversed(!0),G=H.createFramebuffer(),$=H.createFramebuffer(),et=H.createFramebuffer(),fn=new Nv(H),ne=new j1,he=new dy(H,He,Rt,ne,We,Mt,fn),L=new Iv(U),T=new Dg(H),Ft=new vv(H,T),J=new Lv(H,T,fn,Ft),gt=new Bv(H,J,T,Ft,fn),z=new Uv(H,We,he),ot=new bv(ne),ct=new K1(U,L,He,We,Ft,ot),At=new _y(U,ne),Tt=new ty,at=new ay(He),Wt=new _v(U,L,Rt,gt,p,o),wt=new uy(U,gt,We),Lt=new vy(H,fn,We,Rt),it=new yv(H,He,fn),mt=new Dv(H,He,fn),fn.programs=ct.programs,U.capabilities=We,U.extensions=He,U.properties=ne,U.renderLists=Tt,U.shadowMap=wt,U.state=Rt,U.info=fn}S!==jn&&(k=new zv(S,e.width,e.height,l,s,r));let ut=new xf(U,H);this.xr=ut,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){let y=He.get("WEBGL_lose_context");y&&y.loseContext()},this.forceContextRestore=function(){let y=He.get("WEBGL_lose_context");y&&y.restoreContext()},this.getPixelRatio=function(){return Pt},this.setPixelRatio=function(y){y===void 0||y===Pt||(Pt=y,this.setSize(Ht,Qt,!1))},this.getSize=function(y){return y.set(Ht,Qt)},this.setSize=function(y,R,D=!0){if(ut.isPresenting){de("WebGLRenderer: Can't change size while VR device is presenting.");return}Ht=y,Qt=R,e.width=Math.floor(y*Pt),e.height=Math.floor(R*Pt),D===!0&&(e.style.width=y+"px",e.style.height=R+"px"),k!==null&&k.setSize(e.width,e.height),this.setViewport(0,0,y,R)},this.getDrawingBufferSize=function(y){return y.set(Ht*Pt,Qt*Pt).floor()},this.setDrawingBufferSize=function(y,R,D){Ht=y,Qt=R,Pt=D,e.width=Math.floor(y*D),e.height=Math.floor(R*D),k!==null&&k.setSize(e.width,e.height),this.setViewport(0,0,y,R)},this.setEffects=function(y){if(S===jn){fe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(y){for(let R=0;R<y.length;R++)if(y[R].isOutputPass===!0){de("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}k.setEffects(y||[])},this.getCurrentViewport=function(y){return y.copy(Dt)},this.getViewport=function(y){return y.copy(te)},this.setViewport=function(y,R,D,O){y.isVector4?te.set(y.x,y.y,y.z,y.w):te.set(y,R,D,O),Rt.viewport(Dt.copy(te).multiplyScalar(Pn()).round())},this.getScissor=function(y){return y.copy(Ue)},this.setScissor=function(y,R,D,O){y.isVector4?Ue.set(y.x,y.y,y.z,y.w):Ue.set(y,R,D,O),Rt.scissor(Nt.copy(Ue).multiplyScalar(Pn()).round())},this.getScissorTest=function(){return Ze},this.setScissorTest=function(y){Rt.setScissorTest(Ze=y)},this.setOpaqueSort=function(y){pe=y},this.setTransparentSort=function(y){rn=y},this.getClearColor=function(y){return y.copy(Wt.getClearColor())},this.setClearColor=function(){Wt.setClearColor(...arguments)},this.getClearAlpha=function(){return Wt.getClearAlpha()},this.setClearAlpha=function(){Wt.setClearAlpha(...arguments)},this.clear=function(y=!0,R=!0,D=!0){let O=0;if(y){let N=!1;if(ht!==null){let W=ht.texture.format;N=g.has(W)}if(N){let W=ht.texture.type,j=x.has(W),rt=Wt.getClearColor(),ft=Wt.getClearAlpha(),yt=rt.r,St=rt.g,B=rt.b;j?(M[0]=yt,M[1]=St,M[2]=B,M[3]=ft,H.clearBufferuiv(H.COLOR,0,M)):(F[0]=yt,F[1]=St,F[2]=B,F[3]=ft,H.clearBufferiv(H.COLOR,0,F))}else O|=H.COLOR_BUFFER_BIT}R&&(O|=H.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),D&&(O|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),O!==0&&H.clear(O)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(y){y.setRenderer(this),Y=y},this.dispose=function(){e.removeEventListener("webglcontextlost",Se,!1),e.removeEventListener("webglcontextrestored",_,!1),e.removeEventListener("webglcontextcreationerror",b,!1),k!==null&&k.dispose(),Wt.dispose(),Tt.dispose(),at.dispose(),he.dispose(),ne.dispose(),L.dispose(),gt.dispose(),J.dispose(),Ft.dispose(),Lt.dispose(),ct.dispose(),ut.dispose(),ut.removeEventListener("sessionstart",bt),ut.removeEventListener("sessionend",Zt),It.stop()};function Se(y){y.preventDefault(),Zu("WebGLRenderer: Context Lost."),X=!0}function _(){Zu("WebGLRenderer: Context Restored."),X=!1;let y=fn.autoReset,R=wt.enabled,D=wt.autoUpdate,O=wt.needsUpdate,N=wt.type;se(),fn.autoReset=y,wt.enabled=R,wt.autoUpdate=D,wt.needsUpdate=O,wt.type=N}function b(y){fe("WebGLRenderer: A WebGL context could not be created. Reason: ",y.statusMessage)}function A(y){let R=y.target;R.removeEventListener("dispose",A),f(R)}function f(y){I(y),ne.remove(y)}function I(y){let R=ne.get(y).programs;R!==void 0&&(R.forEach(function(D){ct.releaseProgram(D)}),(y.isShaderMaterial||y.isNodeMaterial)&&ct.releaseShaderCache(y))}this.renderBufferDirect=function(y,R,D,O,N,W){R===null&&(R=In);let j=N.isMesh&&N.matrixWorld.determinantAffine()<0,rt=$t(y,R,D,O,N);Rt.setMaterial(O,j);let ft=D.index,yt=1;if(O.wireframe===!0){if(ft=J.getWireframeAttribute(D),ft===void 0)return;yt=2}let St=D.drawRange,B=D.attributes.position,xt=St.start*yt,Ot=(St.start+St.count)*yt;W!==null&&(xt=Math.max(xt,W.start*yt),Ot=Math.min(Ot,(W.start+W.count)*yt)),ft!==null?(xt=Math.max(xt,0),Ot=Math.min(Ot,ft.count)):B!=null&&(xt=Math.max(xt,0),Ot=Math.min(Ot,B.count));let jt=Ot-xt;if(jt<0||jt===1/0)return;Ft.setup(N,O,rt,D,ft);let Gt,Jt=it;if(ft!==null&&(Gt=T.get(ft),Jt=mt,Jt.setIndex(Gt)),N.isMesh)O.wireframe===!0?(Rt.setLineWidth(O.wireframeLinewidth*Pn()),Jt.setMode(H.LINES)):Jt.setMode(H.TRIANGLES);else if(N.isLine){let ae=O.linewidth;ae===void 0&&(ae=1),Rt.setLineWidth(ae*Pn()),N.isLineSegments?Jt.setMode(H.LINES):N.isLineLoop?Jt.setMode(H.LINE_LOOP):Jt.setMode(H.LINE_STRIP)}else N.isPoints?Jt.setMode(H.POINTS):N.isSprite&&Jt.setMode(H.TRIANGLES);if(N.isBatchedMesh)if(He.get("WEBGL_multi_draw"))Jt.renderMultiDraw(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount);else{let ae=N._multiDrawStarts,Ct=N._multiDrawCounts,ye=N._multiDrawCount,ee=ft?T.get(ft).bytesPerElement:1,Ve=ne.get(O).currentProgram.getUniforms();for(let Te=0;Te<ye;Te++)Ve.setValue(H,"_gl_DrawID",Te),Jt.render(ae[Te]/ee,Ct[Te])}else if(N.isInstancedMesh)Jt.renderInstances(xt,jt,N.count);else if(D.isInstancedBufferGeometry){let ae=D._maxInstanceCount!==void 0?D._maxInstanceCount:1/0,Ct=Math.min(D.instanceCount,ae);Jt.renderInstances(xt,jt,Ct)}else Jt.render(xt,jt)};function q(y,R,D,O){Y!==null&&y.isNodeMaterial&&Y.setObject(O,y),$e===!0&&ot.setState(y,D,!1),y.transparent===!0&&y.side===qi&&y.forceSinglePass===!1?(y.side=Cn,y.needsUpdate=!0,ie(y,R,O),y.side=Ks,y.needsUpdate=!0,ie(y,R,O),y.side=qi):ie(y,R,O)}this.compile=function(y,R,D=null){D===null&&(D=y),Y!==null&&Y.renderStart(y,R,D),E=at.get(D),E.init(R),C.push(E),D.traverseVisible(function(N){N.isLight&&N.layers.test(R.layers)&&(E.pushLight(N),N.castShadow&&E.pushShadow(N))}),y!==D&&y.traverseVisible(function(N){N.isLight&&N.layers.test(R.layers)&&(E.pushLight(N),N.castShadow&&E.pushShadow(N))}),E.setupLights(),Y!==null&&Y.updateLights(E.state.lightsArray),Wn=this.localClippingEnabled,$e=ot.init(this.clippingPlanes,Wn),$e===!0&&ot.setGlobalState(this.clippingPlanes,R),Y!==null&&wt.render(E.state.shadowsArray,D,R);let O=new Set;return y.traverse(function(N){if(!(N.isMesh||N.isPoints||N.isLine||N.isSprite))return;let W=N.material;if(W)if(Array.isArray(W))for(let j=0;j<W.length;j++){let rt=W[j];q(rt,D,R,N),O.add(rt)}else q(W,D,R,N),O.add(W)}),E=C.pop(),Y!==null&&Y.renderEnd(),O},this.compileAsync=function(y,R,D=null){let O=this.compile(y,R,D);return new Promise(N=>{function W(){if(O.forEach(function(j){let ft=ne.get(j).currentProgram;(ft===void 0||ft.isReady())&&O.delete(j)}),O.size===0){N(y);return}setTimeout(W,10)}He.get("KHR_parallel_shader_compile")!==null?W():setTimeout(W,10)})};let K=null;function dt(y){K&&K(y)}function bt(){It.stop()}function Zt(){It.start()}let It=new hm;It.setAnimationLoop(dt),typeof self<"u"&&It.setContext(self),this.setAnimationLoop=function(y){K=y,ut.setAnimationLoop(y),y===null?It.stop():It.start()},ut.addEventListener("sessionstart",bt),ut.addEventListener("sessionend",Zt),this.render=function(y,R){if(R!==void 0&&R.isCamera!==!0){fe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(X===!0)return;Y!==null&&Y.renderStart(y,R);let D=ut.enabled===!0&&ut.isPresenting===!0,O=k!==null&&(ht===null||D)&&k.begin(U,ht);if(y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),R.parent===null&&R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),ut.enabled===!0&&ut.isPresenting===!0&&(k===null||k.isCompositing()===!1)&&(ut.cameraAutoUpdate===!0&&ut.updateCamera(R),R=ut.getCamera()),y.isScene===!0&&y.onBeforeRender(U,y,R,ht),E=at.get(y,C.length),E.init(R),E.state.textureUnits=he.getTextureUnits(),C.push(E),Be.multiplyMatrices(R.projectionMatrix,R.matrixWorldInverse),R.isArrayCamera?vn.setFromArrayCamera(R):Re.setFromProjectionMatrix(Be,gi,R.reversedDepth),Wn=this.localClippingEnabled,$e=ot.init(this.clippingPlanes,Wn),P=Tt.get(y,v.length),P.init(),v.push(P),this.info.render.frame++,ut.enabled===!0&&ut.isPresenting===!0){let j=U.xr.getDepthSensingMesh();j!==null&&Fe(j,R,-1/0,U.sortObjects)}Fe(y,R,0,U.sortObjects),P.finish(),Y!==null&&Y.updateLights(E.state.lightsArray),U.sortObjects===!0&&P.sort(pe,rn),On=ut.enabled===!1||ut.isPresenting===!1||ut.hasDepthSensing()===!1,On&&Wt.addToRenderList(P,y),this.info.autoReset===!0&&this.info.reset(),$e===!0&&ot.beginShadows();let N=E.state.shadowsArray;if(wt.render(N,y,R),$e===!0&&ot.endShadows(),(O&&k.hasRenderPass())===!1){let j=P.opaque,rt=P.transmissive;if(E.setupLights(),R.isArrayCamera){let ft=R.cameras;if(rt.length>0)for(let yt=0,St=ft.length;yt<St;yt++){let B=ft[yt];oe(j,rt,y,B)}On&&Wt.render(y);for(let yt=0,St=ft.length;yt<St;yt++){let B=ft[yt];zt(P,y,B,B.viewport)}}else rt.length>0&&oe(j,rt,y,R),On&&Wt.render(y),zt(P,y,R)}ht!==null&&nt===0&&(he.updateMultisampleRenderTarget(ht),he.updateRenderTargetMipmap(ht)),O&&k.end(U),y.isScene===!0&&y.onAfterRender(U,y,R),Ft.resetDefaultState(),st=-1,pt=null,C.pop(),C.length>0?(E=C[C.length-1],he.setTextureUnits(E.state.textureUnits),$e===!0&&ot.setGlobalState(U.clippingPlanes,E.state.camera)):E=null,v.pop(),v.length>0?P=v[v.length-1]:P=null,Y!==null&&Y.renderEnd()};function Fe(y,R,D,O){if(y.visible===!1)return;if(y.layers.test(R.layers)){if(y.isGroup)D=y.renderOrder;else if(y.isLOD)y.autoUpdate===!0&&y.update(R);else if(y.isLight)E.pushLight(y),y.castShadow&&E.pushShadow(y);else if(y.isSprite){let j=R.isArrayCamera?vn:Re;if(!y.frustumCulled||y.intersectsFrustum(j)){O&&mn.setFromMatrixPosition(y.matrixWorld).applyMatrix4(Be);let rt=gt.update(y),ft=y.material;ft.visible&&P.push(y,rt,ft,D,mn.z,null,R)}}else if(y.isMesh||y.isLine||y.isPoints){let j=R.isArrayCamera?vn:Re;if(!y.frustumCulled||y.intersectsFrustum(j)){let rt=gt.update(y),ft=y.material;if(O&&(y.boundingSphere!==void 0?(y.boundingSphere===null&&y.computeBoundingSphere(),mn.copy(y.boundingSphere.center)):(rt.boundingSphere===null&&rt.computeBoundingSphere(),mn.copy(rt.boundingSphere.center)),mn.applyMatrix4(y.matrixWorld).applyMatrix4(Be)),Array.isArray(ft)){let yt=rt.groups;for(let St=0,B=yt.length;St<B;St++){let xt=yt[St],Ot=ft[xt.materialIndex];Ot&&Ot.visible&&P.push(y,rt,Ot,D,mn.z,xt,R)}}else ft.visible&&P.push(y,rt,ft,D,mn.z,null,R)}}}let W=y.children;for(let j=0,rt=W.length;j<rt;j++)Fe(W[j],R,D,O)}function zt(y,R,D,O){let{opaque:N,transmissive:W,transparent:j}=y;E.setupLightsView(D),$e===!0&&ot.setGlobalState(U.clippingPlanes,D),O&&Rt.viewport(Dt.copy(O)),N.length>0&&re(N,R,D),W.length>0&&re(W,R,D),j.length>0&&re(j,R,D),Rt.buffers.depth.setTest(!0),Rt.buffers.depth.setMask(!0),Rt.buffers.color.setMask(!0),Rt.setPolygonOffset(!1)}function oe(y,R,D,O){if((D.isScene===!0?D.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[O.id]===void 0){let xt=He.has("EXT_color_buffer_half_float")||He.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[O.id]=new ri(1,1,{generateMipmaps:!0,type:xt?Ii:jn,minFilter:Sr,samples:Math.max(4,We.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ie.workingColorSpace})}let W=E.state.transmissionRenderTarget[O.id],j=O.viewport||Dt;W.setSize(j.z*U.transmissionResolutionScale,j.w*U.transmissionResolutionScale);let rt=U.getRenderTarget(),ft=U.getActiveCubeFace(),yt=U.getActiveMipmapLevel();U.setRenderTarget(W),U.getClearColor(Q),Et=U.getClearAlpha(),Et<1&&U.setClearColor(16777215,.5),U.clear(),On&&Wt.render(D);let St=U.toneMapping;U.toneMapping=Zi;let B=O.viewport;if(O.viewport!==void 0&&(O.viewport=void 0),E.setupLightsView(O),$e===!0&&ot.setGlobalState(U.clippingPlanes,O),re(y,D,O),he.updateMultisampleRenderTarget(W),he.updateRenderTargetMipmap(W),He.has("WEBGL_multisampled_render_to_texture")===!1){let xt=!1;for(let Ot=0,jt=R.length;Ot<jt;Ot++){let Gt=R[Ot],{object:Jt,geometry:ae,material:Ct,group:ye}=Gt;if(Ct.side===qi&&Jt.layers.test(O.layers)){let ee=Ct.side;Ct.side=Cn,Ct.needsUpdate=!0,ve(Jt,D,O,ae,Ct,ye),Ct.side=ee,Ct.needsUpdate=!0,xt=!0}}xt===!0&&(he.updateMultisampleRenderTarget(W),he.updateRenderTargetMipmap(W))}U.setRenderTarget(rt,ft,yt),U.setClearColor(Q,Et),B!==void 0&&(O.viewport=B),U.toneMapping=St}function re(y,R,D){let O=R.isScene===!0?R.overrideMaterial:null;for(let N=0,W=y.length;N<W;N++){let j=y[N],{object:rt,geometry:ft,group:yt}=j,St=j.material;St.allowOverride===!0&&O!==null&&(St=O),rt.layers.test(D.layers)&&ve(rt,R,D,ft,St,yt)}}function ve(y,R,D,O,N,W){Y!==null&&N.isNodeMaterial&&Y.setObject(y,N),y.onBeforeRender(U,R,D,O,N,W),y.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,y.matrixWorld),y.normalMatrix.getNormalMatrix(y.modelViewMatrix),N.onBeforeRender(U,R,D,O,y,W),N.transparent===!0&&N.side===qi&&N.forceSinglePass===!1?(N.side=Cn,N.needsUpdate=!0,U.renderBufferDirect(D,R,O,N,y,W),N.side=Ks,N.needsUpdate=!0,U.renderBufferDirect(D,R,O,N,y,W),N.side=qi):U.renderBufferDirect(D,R,O,N,y,W),y.onAfterRender(U,R,D,O,N,W)}function xe(y){let R=0;for(let D of y)D.texture!==null&&R++;return R}function ie(y,R,D){R.isScene!==!0&&(R=In);let O=ne.get(y),N=E.state.lights,W=E.state.shadowsArray,j=N.state.version,rt=ct.getParameters(y,N.state,W,R,D,E.state.lightProbeGridArray),ft=ct.getProgramCacheKey(rt),yt=O.programs;O.environment=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?R.environment:null,O.fog=R.fog;let St=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap;O.envMap=L.get(y.envMap||O.environment,St),O.envMapRotation=O.environment!==null&&y.envMap===null?R.environmentRotation:y.envMapRotation,yt===void 0&&(y.addEventListener("dispose",A),yt=new Map,O.programs=yt,O.programVariants=new Map);let B=yt.get(ft);if(B!==void 0){if(O.currentProgram===B&&O.lightsStateVersion===j)return kt(y,rt),B}else rt.uniforms=ct.getUniforms(y),Y!==null&&y.isNodeMaterial&&Y.build(y,D,rt),y.onBeforeCompile(rt,U),B=ct.acquireProgram(rt,ft),yt.set(ft,B),O.uniforms=rt.uniforms;let xt=O.uniforms;return(!y.isShaderMaterial&&!y.isRawShaderMaterial||y.clipping===!0)&&(xt.clippingPlanes=ot.uniform),kt(y,rt),O.needsLights=Xt(y),O.lightsStateVersion=j,O.needsLights&&(xt.ambientLightColor.value=N.state.ambient,xt.sunLights.value=N.state.sun,xt.sunLightShadows.value=N.state.sunShadow,xt.directionalLights.value=N.state.directional,xt.directionalLightShadows.value=N.state.directionalShadow,xt.spotLights.value=N.state.spot,xt.spotLightShadows.value=N.state.spotShadow,xt.rectAreaLights.value=N.state.rectArea,xt.ltc_1.value=N.state.rectAreaLTC1,xt.ltc_2.value=N.state.rectAreaLTC2,xt.pointLights.value=N.state.point,xt.pointLightShadows.value=N.state.pointShadow,xt.hemisphereLights.value=N.state.hemi,xt.sunShadowMatrix.value=N.state.sunShadowMatrix,xt.sunShadowCascade.value=N.state.sunShadowCascade,xt.directionalShadowMatrix.value=N.state.directionalShadowMatrix,xt.spotLightMatrix.value=N.state.spotLightMatrix,xt.spotLightMap.value=N.state.spotLightMap,xt.pointShadowMatrix.value=N.state.pointShadowMatrix),O.numLightProbeGrids=xe(E.state.lightProbeGridArray),O.currentProgram=B,O.uniformsList=null,B}function me(y,R,D,O,N){let W=ne.get(y),j=W.currentProgram.id+","+O+","+N,rt=W.programVariants.get(j);return rt===void 0?(rt=ie(y,R,D),W.programVariants.set(j,rt)):(W.currentProgram=rt,W.uniformsList=null,W.outputColorSpace=O,W.toneMapping=N),rt}function ue(y){if(y.uniformsList===null){let R=y.currentProgram.getUniforms();y.uniformsList=aa.seqWithValue(R.seq,y.uniforms)}return y.uniformsList}function kt(y,R){let D=ne.get(y);D.outputColorSpace=R.outputColorSpace,D.batching=R.batching,D.batchingColor=R.batchingColor,D.instancing=R.instancing,D.instancingColor=R.instancingColor,D.instancingMorph=R.instancingMorph,D.skinning=R.skinning,D.morphTargets=R.morphTargets,D.morphNormals=R.morphNormals,D.morphColors=R.morphColors,D.morphTargetsCount=R.morphTargetsCount,D.numClippingPlanes=R.numClippingPlanes,D.numIntersection=R.numClipIntersection,D.vertexAlphas=R.vertexAlphas,D.vertexTangents=R.vertexTangents,D.toneMapping=R.toneMapping}function $t(y,R,D,O,N){R.isScene!==!0&&(R=In),he.resetTextureUnits();let W=R.fog,j=O.isMeshStandardMaterial||O.isMeshLambertMaterial||O.isMeshPhongMaterial?R.environment:null,rt=ht===null?U.outputColorSpace:ht.isXRRenderTarget===!0?ht.texture.colorSpace:Ie.workingColorSpace,ft=O.isMeshStandardMaterial||O.isMeshLambertMaterial&&!O.envMap||O.isMeshPhongMaterial&&!O.envMap,yt=L.get(O.envMap||j,ft),St=O.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,B=!!D.attributes.tangent&&(!!O.normalMap||O.anisotropy>0),xt=!!D.morphAttributes.position,Ot=!!D.morphAttributes.normal,jt=!!D.morphAttributes.color,Gt=Zi;O.toneMapped&&(ht===null||ht.isXRRenderTarget===!0)&&(Gt=U.toneMapping);let Jt=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,ae=Jt!==void 0?Jt.length:0,Ct=ne.get(O),ye=E.state.lights;if($e===!0&&(Wn===!0||y!==pt)){let je=y===pt&&O.id===st;ot.setState(O,y,je)}let ee=!1,Ve=!1;O.version===Ct.__version?Ct.needsLights&&Ct.lightsStateVersion!==ye.state.version||N.isBatchedMesh&&Ct.batching===!1||!N.isBatchedMesh&&Ct.batching===!0||N.isBatchedMesh&&Ct.batchingColor===!0&&N._colorsTexture===null||N.isBatchedMesh&&Ct.batchingColor===!1&&N._colorsTexture!==null||N.isInstancedMesh&&Ct.instancing===!1||!N.isInstancedMesh&&Ct.instancing===!0||N.isSkinnedMesh&&Ct.skinning===!1||!N.isSkinnedMesh&&Ct.skinning===!0||N.isInstancedMesh&&Ct.instancingColor===!0&&N.instanceColor===null||N.isInstancedMesh&&Ct.instancingColor===!1&&N.instanceColor!==null||N.isInstancedMesh&&Ct.instancingMorph===!0&&N.morphTexture===null||N.isInstancedMesh&&Ct.instancingMorph===!1&&N.morphTexture!==null||Ct.envMap!==yt||O.fog===!0&&Ct.fog!==W||Ct.numClippingPlanes!==void 0&&(Ct.numClippingPlanes!==ot.numPlanes||Ct.numIntersection!==ot.numIntersection)||Ct.vertexAlphas!==St||Ct.vertexTangents!==B||Ct.morphTargets!==xt||Ct.morphNormals!==Ot||Ct.morphColors!==jt||Ct.morphTargetsCount!==ae||Ct.numLightProbeGrids!==xe(E.state.lightProbeGridArray)?ee=!0:(Ct.outputColorSpace!==rt||Ct.toneMapping!==Gt)&&(Ve=!0):(ee=!0,Ct.__version=O.version);let Te=Ct.currentProgram;(ee===!0||Ve===!0)&&(Te=Ve===!0?me(O,R,N,rt,Gt):ie(O,R,N),Y&&O.isNodeMaterial&&Y.onUpdateProgram(O,Te,Ct));let en=!1,Ke=!1,nn=!1,le=Te.getUniforms(),Tn=Ct.uniforms;if(Rt.useProgram(Te.program)&&(en=!0,Ke=!0,nn=!0),O.id!==st&&(st=O.id,Ke=!0),en||pt!==y){Rt.buffers.depth.getReversed()&&y.reversedDepth!==!0&&(y._reversedDepth=!0,y.updateProjectionMatrix()),le.setValue(H,"projectionMatrix",y.projectionMatrix),le.setValue(H,"viewMatrix",y.matrixWorldInverse);let yn=le.map.cameraPosition;yn!==void 0&&yn.setValue(H,Bn.setFromMatrixPosition(y.matrixWorld)),We.logarithmicDepthBuffer&&le.setValue(H,"logDepthBufFC",2/(Math.log(y.far+1)/Math.LN2)),(O.isMeshPhongMaterial||O.isMeshToonMaterial||O.isMeshLambertMaterial||O.isMeshBasicMaterial||O.isMeshStandardMaterial||O.isShaderMaterial)&&le.setValue(H,"isOrthographic",y.isOrthographicCamera===!0),pt!==y&&(pt=y,Ke=!0,nn=!0)}if(Ct.needsLights&&(ye.state.sunShadowMap.length>0&&le.setValue(H,"sunShadowMap",ye.state.sunShadowMap,he),ye.state.directionalShadowMap.length>0&&le.setValue(H,"directionalShadowMap",ye.state.directionalShadowMap,he),ye.state.spotShadowMap.length>0&&le.setValue(H,"spotShadowMap",ye.state.spotShadowMap,he),ye.state.pointShadowMap.length>0&&le.setValue(H,"pointShadowMap",ye.state.pointShadowMap,he)),N.isSkinnedMesh){le.setOptional(H,N,"bindMatrix"),le.setOptional(H,N,"bindMatrixInverse");let je=N.skeleton;je&&(je.boneTexture===null&&je.computeBoneTexture(),le.setValue(H,"boneTexture",je.boneTexture,he))}N.isBatchedMesh&&(le.setOptional(H,N,"batchingTexture"),le.setValue(H,"batchingTexture",N._matricesTexture,he),le.setOptional(H,N,"batchingIdTexture"),le.setValue(H,"batchingIdTexture",N._indirectTexture,he),le.setOptional(H,N,"batchingColorTexture"),N._colorsTexture!==null&&le.setValue(H,"batchingColorTexture",N._colorsTexture,he));let bi=D.morphAttributes;if((bi.position!==void 0||bi.normal!==void 0||bi.color!==void 0)&&z.update(N,D,Te),(Ke||Ct.receiveShadow!==N.receiveShadow)&&(Ct.receiveShadow=N.receiveShadow,le.setValue(H,"receiveShadow",N.receiveShadow)),(O.isMeshStandardMaterial||O.isMeshLambertMaterial||O.isMeshPhongMaterial)&&O.envMap===null&&R.environment!==null&&(Tn.envMapIntensity.value=R.environmentIntensity),Tn.dfgLUT!==void 0&&(Tn.dfgLUT.value=My()),Ke){if(le.setValue(H,"toneMappingExposure",U.toneMappingExposure),Ct.needsLights&&Bt(Tn,nn),W&&O.fog===!0&&At.refreshFogUniforms(Tn,W),At.refreshMaterialUniforms(Tn,O,Pt,Qt,E.state.transmissionRenderTarget[y.id]),Ct.needsLights&&Ct.numLightProbeGrids>0){let je=w,yn=0;for(let Bi of E.state.lightProbeGridArray)Bi.texture!==null&&(je.textures[yn]=Bi.texture,je.min[yn]=Bi.boundingBox.min,je.max[yn]=Bi.boundingBox.max,je.resolution[yn]=Bi.resolution,je.intensity[yn]=Bi.intensity,yn++);for(let Bi in je)je[Bi].length=yn;Tn.probesSH.value=je.textures,Tn.probesMin.value=je.min,Tn.probesMax.value=je.max,Tn.probesResolution.value=je.resolution,Tn.probesIntensity.value=je.intensity}aa.upload(H,ue(Ct),Tn,he)}if(O.isShaderMaterial&&O.uniformsNeedUpdate===!0&&(aa.upload(H,ue(Ct),Tn,he),O.uniformsNeedUpdate=!1),O.isSpriteMaterial&&le.setValue(H,"center",N.center),le.setValue(H,"modelViewMatrix",N.modelViewMatrix),le.setValue(H,"normalMatrix",N.normalMatrix),le.setValue(H,"modelMatrix",N.matrixWorld),O.uniformsGroups!==void 0){let je=O.uniformsGroups;for(let yn=0,Bi=je.length;yn<Bi;yn++){let yd=je[yn];Lt.update(yd,Te),Lt.bind(yd,Te)}}return Te}function Bt(y,R){y.ambientLightColor.needsUpdate=R,y.sunLights.needsUpdate=R,y.sunLightShadows.needsUpdate=R,y.directionalLights.needsUpdate=R,y.directionalLightShadows.needsUpdate=R,y.pointLights.needsUpdate=R,y.pointLightShadows.needsUpdate=R,y.spotLights.needsUpdate=R,y.spotLightShadows.needsUpdate=R,y.rectAreaLights.needsUpdate=R,y.hemisphereLights.needsUpdate=R}function Xt(y){return y.isMeshLambertMaterial||y.isMeshToonMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isShadowMaterial||y.isShaderMaterial&&y.lights===!0}this.getActiveCubeFace=function(){return lt},this.getActiveMipmapLevel=function(){return nt},this.getRenderTarget=function(){return ht},this.setRenderTargetTextures=function(y,R,D){let O=ne.get(y);O.__autoAllocateDepthBuffer=y.resolveDepthBuffer===!1,O.__autoAllocateDepthBuffer===!1&&(O.__useRenderToTexture=!1),ne.get(y.texture).__webglTexture=R,ne.get(y.depthTexture).__webglTexture=O.__autoAllocateDepthBuffer?void 0:D,O.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(y,R){let D=ne.get(y);D.__webglFramebuffer=R,D.__useDefaultFramebuffer=R===void 0},this.setRenderTarget=function(y,R=0,D=0){ht=y,lt=R,nt=D;let O=null,N=!1,W=!1;if(y){let rt=ne.get(y);if(rt.__useDefaultFramebuffer!==void 0){Rt.bindFramebuffer(H.FRAMEBUFFER,rt.__webglFramebuffer),Dt.copy(y.viewport),Nt.copy(y.scissor),ce=y.scissorTest,Rt.viewport(Dt),Rt.scissor(Nt),Rt.setScissorTest(ce),st=-1;return}else if(rt.__webglFramebuffer===void 0)he.setupRenderTarget(y);else if(rt.__hasExternalTextures)he.rebindTextures(y,ne.get(y.texture).__webglTexture,ne.get(y.depthTexture).__webglTexture);else if(y.depthBuffer){let St=y.depthTexture;if(rt.__boundDepthTexture!==St){if(St!==null&&ne.has(St)&&(y.width!==St.image.width||y.height!==St.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");he.setupDepthRenderbuffer(y)}}let ft=y.texture;(ft.isData3DTexture||ft.isDataArrayTexture||ft.isCompressedArrayTexture)&&(W=!0);let yt=ne.get(y).__webglFramebuffer;y.isWebGLCubeRenderTarget?(Array.isArray(yt[R])?O=yt[R][D]:O=yt[R],N=!0):y.samples>0&&he.useMultisampledRTT(y)===!1?O=ne.get(y).__webglMultisampledFramebuffer:Array.isArray(yt)?O=yt[D]:O=yt,Dt.copy(y.viewport),Nt.copy(y.scissor),ce=y.scissorTest}else Dt.copy(te).multiplyScalar(Pt).round(),Nt.copy(Ue).multiplyScalar(Pt).round(),ce=Ze;if(D!==0&&(O=G),Rt.bindFramebuffer(H.FRAMEBUFFER,O)&&Rt.drawBuffers(y,O),Rt.viewport(Dt),Rt.scissor(Nt),Rt.setScissorTest(ce),N){let rt=ne.get(y.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+R,rt.__webglTexture,D)}else if(W){let rt=R;for(let ft=0;ft<y.textures.length;ft++){let yt=ne.get(y.textures[ft]);H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0+ft,yt.__webglTexture,D,rt)}}else if(y!==null&&D!==0){let rt=ne.get(y.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,rt.__webglTexture,D)}st=-1};function qt(y){let R=ne.get(y);return(R.__readFormat!==y.format||R.__readType!==y.type)&&(R.__readFormat=y.format,R.__readType=y.type,R.__formatReadable=We.textureFormatReadable(y.format),R.__typeReadable=We.textureTypeReadable(y.type)),R}this.readRenderTargetPixels=function(y,R,D,O,N,W,j,rt=0){if(!(y&&y.isWebGLRenderTarget)){fe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ft=ne.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&j!==void 0&&(ft=ft[j]),Array.isArray(ft)&&(ft=ft[0]),ft){let yt=Rt.getBoundFramebuffer(H.READ_FRAMEBUFFER);Rt.bindFramebuffer(H.READ_FRAMEBUFFER,ft);try{let St=y.textures[rt],B=St.format,xt=St.type;y.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+rt);let Ot=qt(St);if(Ot.__formatReadable===!1){fe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ot.__typeReadable===!1){fe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}R>=0&&R<=y.width-O&&D>=0&&D<=y.height-N&&H.readPixels(R,D,O,N,Mt.convert(B),Mt.convert(xt),W)}finally{Rt.bindFramebuffer(H.READ_FRAMEBUFFER,yt)}}},this.readRenderTargetPixelsAsync=async function(y,R,D,O,N,W,j,rt=0){if(!(y&&y.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ft=ne.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&j!==void 0&&(ft=ft[j]),Array.isArray(ft)&&(ft=ft[0]),ft)if(R>=0&&R<=y.width-O&&D>=0&&D<=y.height-N){let yt=Rt.getBoundFramebuffer(H.READ_FRAMEBUFFER);Rt.bindFramebuffer(H.READ_FRAMEBUFFER,ft);let St=y.textures[rt],B=St.format,xt=St.type;y.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+rt);let Ot=qt(St);if(Ot.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ot.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let jt=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,jt),H.bufferData(H.PIXEL_PACK_BUFFER,W.byteLength,H.STREAM_READ),H.readPixels(R,D,O,N,Mt.convert(B),Mt.convert(xt),0),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),Rt.bindFramebuffer(H.READ_FRAMEBUFFER,yt);let Gt=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await Bp(H,Gt,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,jt),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,W),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),H.deleteBuffer(jt),H.deleteSync(Gt),W}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(y,R=null,D=0){let O=Math.pow(2,-D),N=Math.floor(y.image.width*O),W=Math.floor(y.image.height*O),j=R!==null?R.x:0,rt=R!==null?R.y:0;he.setTexture2D(y,0),Rt.activeTexture(H.TEXTURE0),H.copyTexSubImage2D(H.TEXTURE_2D,D,0,0,j,rt,N,W),Rt.unbindTexture()},this.copyTextureToTexture=function(y,R,D=null,O=null,N=0,W=0){let j,rt,ft,yt,St,B,xt,Ot,jt,Gt=y.isCompressedTexture?y.mipmaps[W]:y.image;if(D!==null)j=D.max.x-D.min.x,rt=D.max.y-D.min.y,ft=D.isBox3?D.max.z-D.min.z:1,yt=D.min.x,St=D.min.y,B=D.isBox3?D.min.z:0;else{let le=Math.pow(2,-N);j=Math.floor(y.width*le),rt=Math.floor(y.height*le),y.isDataArrayTexture?ft=Gt.depth:y.isData3DTexture?ft=Math.floor(Gt.depth*le):ft=1,yt=0,St=0,B=0}O!==null?(xt=O.x,Ot=O.y,jt=O.z):(xt=0,Ot=0,jt=0);let Jt=Mt.convert(R.format),ae=Mt.convert(R.type),Ct;R.isData3DTexture?(he.setTexture3D(R,0),Ct=H.TEXTURE_3D):R.isDataArrayTexture||R.isCompressedArrayTexture?(he.setTexture2DArray(R,0),Ct=H.TEXTURE_2D_ARRAY):(he.setTexture2D(R,0),Ct=H.TEXTURE_2D),Rt.activeTexture(H.TEXTURE0),Rt.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,R.flipY),Rt.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),Rt.pixelStorei(H.UNPACK_ALIGNMENT,R.unpackAlignment);let ye=Rt.getParameter(H.UNPACK_ROW_LENGTH),ee=Rt.getParameter(H.UNPACK_IMAGE_HEIGHT),Ve=Rt.getParameter(H.UNPACK_SKIP_PIXELS),Te=Rt.getParameter(H.UNPACK_SKIP_ROWS),en=Rt.getParameter(H.UNPACK_SKIP_IMAGES);Rt.pixelStorei(H.UNPACK_ROW_LENGTH,Gt.width),Rt.pixelStorei(H.UNPACK_IMAGE_HEIGHT,Gt.height),Rt.pixelStorei(H.UNPACK_SKIP_PIXELS,yt),Rt.pixelStorei(H.UNPACK_SKIP_ROWS,St),Rt.pixelStorei(H.UNPACK_SKIP_IMAGES,B);let Ke=y.isDataArrayTexture||y.isData3DTexture,nn=R.isDataArrayTexture||R.isData3DTexture;if(y.isDepthTexture){let le=ne.get(y),Tn=ne.get(R),bi=ne.get(le.__renderTarget),je=ne.get(Tn.__renderTarget);Rt.bindFramebuffer(H.READ_FRAMEBUFFER,bi.__webglFramebuffer),Rt.bindFramebuffer(H.DRAW_FRAMEBUFFER,je.__webglFramebuffer);for(let yn=0;yn<ft;yn++)Ke&&(H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,ne.get(y).__webglTexture,N,B+yn),H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,ne.get(R).__webglTexture,W,jt+yn)),H.blitFramebuffer(yt,St,yt+j,St+rt,xt,Ot,xt+j,Ot+rt,H.DEPTH_BUFFER_BIT,H.NEAREST);Rt.bindFramebuffer(H.READ_FRAMEBUFFER,null),Rt.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else if(N!==0||y.isRenderTargetTexture||ne.has(y)){let le=ne.get(y),Tn=ne.get(R);Rt.bindFramebuffer(H.READ_FRAMEBUFFER,$),Rt.bindFramebuffer(H.DRAW_FRAMEBUFFER,et);for(let bi=0;bi<ft;bi++)Ke?H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,le.__webglTexture,N,B+bi):H.framebufferTexture2D(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,le.__webglTexture,N),nn?H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Tn.__webglTexture,W,jt+bi):H.framebufferTexture2D(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Tn.__webglTexture,W),N!==0?H.blitFramebuffer(yt,St,yt+j,St+rt,xt,Ot,xt+j,Ot+rt,H.COLOR_BUFFER_BIT,H.NEAREST):nn?H.copyTexSubImage3D(Ct,W,xt,Ot,jt+bi,yt,St,j,rt):H.copyTexSubImage2D(Ct,W,xt,Ot,yt,St,j,rt);Rt.bindFramebuffer(H.READ_FRAMEBUFFER,null),Rt.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else nn?y.isDataTexture||y.isData3DTexture?H.texSubImage3D(Ct,W,xt,Ot,jt,j,rt,ft,Jt,ae,Gt.data):R.isCompressedArrayTexture?H.compressedTexSubImage3D(Ct,W,xt,Ot,jt,Gt.width,Gt.height,ft,Jt,Gt.data):H.texSubImage3D(Ct,W,xt,Ot,jt,j,rt,ft,Jt,ae,Gt):y.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,W,xt,Ot,j,rt,Jt,ae,Gt.data):y.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,W,xt,Ot,Gt.width,Gt.height,Jt,Gt.data):H.texSubImage2D(H.TEXTURE_2D,W,xt,Ot,j,rt,Jt,ae,Gt);Rt.pixelStorei(H.UNPACK_ROW_LENGTH,ye),Rt.pixelStorei(H.UNPACK_IMAGE_HEIGHT,ee),Rt.pixelStorei(H.UNPACK_SKIP_PIXELS,Ve),Rt.pixelStorei(H.UNPACK_SKIP_ROWS,Te),Rt.pixelStorei(H.UNPACK_SKIP_IMAGES,en),W===0&&R.generateMipmaps===!0&&R.mipmapsAutoUpdate===!0&&H.generateMipmap(Ct),Rt.unbindTexture()},this.initRenderTarget=function(y){ne.get(y).__webglFramebuffer===void 0&&he.setupRenderTarget(y)},this.initTexture=function(y){y.isCubeTexture?he.setTextureCube(y,0):y.isData3DTexture?he.setTexture3D(y,0):y.isDataArrayTexture||y.isCompressedArrayTexture?he.setTexture2DArray(y,0):he.setTexture2D(y,0),Rt.unbindTexture()},this.resetState=function(){lt=0,nt=0,ht=null,Rt.reset(),Ft.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return gi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Ie._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ie._getUnpackColorSpace()}};var Bf={};Gh(Bf,{AMBIENTES:()=>Rn,BASICAS:()=>Rr,BICHOS:()=>ui,CLASES:()=>sh,COSTO_CLASE:()=>fa,DIFICULTAD:()=>Co,ESPECIALES:()=>Es,EVOLUCION:()=>ts,GOLPES:()=>Ao,LLEVA:()=>Ts,MURO:()=>wr,MUTACIONES:()=>ga,MUTS:()=>yf,NB:()=>da,NIVELES:()=>ws,PLANTAS:()=>Je,PURO:()=>tr,TIPOS:()=>ci,TORRE:()=>As,TUTORIAL:()=>Uf,VERSION:()=>oh,alcance:()=>Tm,aliados:()=>Nn,amurallar:()=>Af,angulo:()=>Qi,aplicarFoto:()=>Pf,armar:()=>Ef,atacar:()=>Cf,ataque:()=>Ms,chance:()=>Po,clase:()=>Sf,completar:()=>Nf,construir:()=>Mf,costoNivel:()=>ch,costoSubir:()=>Ro,crear:()=>Cs,cria:()=>Rm,criaBichos:()=>To,desdeInvitacion:()=>Df,disponibles:()=>Io,enviar:()=>Eo,evolucionar:()=>Tf,foto:()=>If,ganadas:()=>lh,guardia:()=>Am,invitacion:()=>Lf,libre:()=>pa,libres:()=>ma,media:()=>Dn,mezcla:()=>Pm,muroMax:()=>Cr,nivelDe:()=>Ss,nivelMax:()=>Fo,orden:()=>fh,paso:()=>Rf,pensar:()=>Nm,posicion:()=>dh,puede:()=>wm,rapidez:()=>Em,rasgos:()=>hi,renta:()=>uh,reunir:()=>Lm,ruta:()=>wf,subir:()=>bf,tope:()=>Cm,valorVenta:()=>wo,vecinosDe:()=>er,vender:()=>Im,vida:()=>ji,vidaMax:()=>yi});var Qi=(n,t)=>Math.acos(Math.max(-1,Math.min(1,n[0]*t[0]+n[1]*t[1]+n[2]*t[2]))),oh=5,bs=(n,t=2)=>Math.round(n*10**t)/10**t,ua=n=>String(bs(n,1)).replace(".",","),Je={flor:{nombre:"Flor solar",corto:"da savia",costo:30,v:14,a:0,f:0,c:2,lado:"fondo",dato:n=>ua(1.2*n)+" de savia por segundo"},nido:{nombre:"Nido",corto:"cría bichos",costo:40,v:20,a:1,f:1,c:1,lado:"fondo",dato:n=>"un bicho cada "+ua(5/n)+" s, hasta "+(10+8*n)},espino:{nombre:"Espino",corto:"dispara",costo:35,v:18,a:3,f:1,c:0,lado:"frente",dato:n=>"saca "+ua(.42*n)+" bichos por segundo al que pasa cerca"},roble:{nombre:"Roble escudo",corto:"aguanta",costo:45,v:46,a:1,f:5,c:1,lado:"frente",dato:n=>"da +"+12*n+"% de defensa a los claros vecinos"},hongo:{nombre:"Hongo nodriza",corto:"cría al lado",costo:50,v:18,a:0,f:1,c:5,lado:"fondo",dato:n=>"cría acá y en cada claro vecino, hasta "+(4+4*n)+" bichos"},helecho:{nombre:"Helecho escarcha",corto:"frena",costo:45,v:20,a:2,f:2,c:1,lado:"frente",dato:n=>"los enemigos cercanos van "+(25+12*n)+"% más lento"},catapulta:{nombre:"Lanzasemillas",corto:"bombardea",costo:70,v:20,a:3,f:0,c:0,lado:"frente",dato:n=>"cada 6 s saca "+2*n+" bichos de un claro enemigo a distancia"},liana:{nombre:"Liana veloz",corto:"acelera",costo:35,v:16,a:1,f:1,c:3,lado:"fondo",dato:n=>"la tropa que sale de acá va "+(35+25*n)+"% más rápido"},magma:{nombre:"Flor de magma",corto:"quema",costo:55,v:24,a:5,f:2,c:0,lado:"frente",dato:n=>"quema "+ua(.8*n)+" por segundo a quien ataque acá o al lado"},loto:{nombre:"Loto dorado",corto:"mucha savia",costo:65,v:12,a:0,f:0,c:3,lado:"fondo",dato:n=>ua(2.4*n)+" de savia por segundo, pero se defiende mal"},carnivora:{nombre:"Carnívora",corto:"devora",costo:60,v:26,a:4,f:2,c:1,lado:"frente",dato:n=>"cada 7 s se come "+(2+2*n)+" enemigos de un bocado"},bomba:{nombre:"Cactus bomba",corto:"explota",costo:40,v:10,a:2,f:0,c:0,lado:"frente",dato:n=>"si la toman, explota y mata "+(6+6*n)},diente:{nombre:"Diente de león",corto:"conquista",costo:60,v:14,a:2,f:0,c:2,lado:"frente",dato:n=>"cada "+(15-3*n)+" s saca "+2*n+" de un claro vecino, y si queda vacío es tuyo"},prisma:{nombre:"Prisma",corto:"potencia",costo:55,v:30,a:1,f:3,c:2,lado:"fondo",dato:n=>"las plantas vecinas rinden "+20*n+"% más"},madre:{nombre:"Árbol madre",corto:"savia y bichos",costo:120,v:40,a:1,f:3,c:4,lado:"fondo",dato:n=>ua(1*n)+" de savia y cría, hasta "+(14+8*n)+" bichos"}},by={a:4,f:3,c:4};function hi(n,t){let e=n==="corazon"?by:Je[n];return{vida:n==="corazon"?60+25*t:Math.round(e.v*(1+.5*(t-1))),ataque:bs(e.a*.1*(.6+.4*t)),defensa:bs(e.f*.1*(.7+.3*t)),cura:bs(e.c*.12*(.6+.4*t))}}var Ss=(n,t)=>t.k==="corazon"?n.era[t.d]:t.n,yi=(n,t)=>t.k?hi(t.k,Ss(n,t)).vida:0,ui=[{id:"comun",nombre:"Común",corto:"parejo en todo",atq:1,vid:1,vel:1,rom:1,cur:0,cri:1,era:1},{id:"blindado",nombre:"Blindado",corto:"aguanta mucho, camina lento",atq:.9,vid:1.85,vel:.75,rom:.85,cur:0,cri:.84,era:1},{id:"veloz",nombre:"Veloz",corto:"llega antes, aguanta menos",atq:1,vid:.82,vel:1.7,rom:.8,cur:0,cri:1.05,era:1},{id:"escupidor",nombre:"Escupidor",corto:"pega fuerte, es frágil",atq:1.85,vid:.76,vel:.95,rom:1.1,cur:0,cri:.92,era:2},{id:"taladro",nombre:"Taladro",corto:"rompe plantas y muros",atq:.98,vid:1.08,vel:.92,rom:3,cur:0,cri:.93,era:2},{id:"sanador",nombre:"Sanador",corto:"cura a su grupo en la pelea",atq:.7,vid:1,vel:1,rom:.7,cur:1,cri:.8,era:3}],fa=15,da=ui.length,tr=n=>ui.map((t,e)=>e===n?1:0),Dn=(n,t)=>{let e=0;for(let i=0;i<da;i++)e+=n[i]*ui[i][t];return e},ih=(n,t,e)=>{let i=n.tr+t;if(i<=1e-6){n.mx=e.slice();return}n.mx=n.mx.map((s,r)=>(s*Math.max(0,n.tr)+e[r]*t)/i),n.tr=i},To=n=>n==="corazon"||n==="nido"||n==="madre"||n==="hongo",wr={costo:[50,90,140],vida:[35,70,115]},As={costo:[60,100,150],pega:[.45,.9,1.4]},Cr=n=>n.mu?wr.vida[n.mu-1]:0,wo=n=>{let t=0;for(let e=1;e<=n.n;e++)t+=ch(n.k,e);return Math.floor(t/2)},Rr=["flor","nido","espino"],Es=Object.keys(Je).filter(n=>!Rr.includes(n)),sh=[null,"corazon",...Object.keys(Je)],Ts=3,lh=n=>Es.slice(0,Math.min(Es.length,Math.floor(n/4))),Rn=[{id:"tierra",nombre:"Tierra",regla:"Sin sorpresas: ideal para aprender.",mundos:["Musgo","Pradera","Arcilla","Raíz"]},{id:"lluvia",nombre:"Lluvia",regla:"Cuando llueve, la savia rinde 40% más y todos caminan más lento.",general:"lluvia",mundos:["Llovizna","Charco","Aguacero","Diluvio"]},{id:"fuego",nombre:"Fuego",regla:"Se prenden claros. Sacá la tropa cuando veas el aviso.",golpe:["fuego"],cada:11,mundos:["Chispa","Brasa","Hoguera","Incendio"]},{id:"hielo",nombre:"Hielo",regla:"Algunos claros se congelan: ni crían ni dejan salir tropa.",golpe:["hielo"],cada:9,mundos:["Escarcha","Nevada","Glaciar","Ventisca"]},{id:"rayo",nombre:"Rayo",regla:"Caen rayos que matan media tropa. El aviso dura poco.",golpe:["rayo"],cada:8,mundos:["Nubarrón","Relámpago","Trueno","Tormenta"]},{id:"arena",nombre:"Arena",regla:"La tormenta de arena frena la tropa y ciega a los espinos.",general:"arena",mundos:["Duna","Espejismo","Oasis","Simún"]},{id:"lava",nombre:"Lava",regla:"La lava brota en los claros y quema a quien esté ahí.",golpe:["lava"],cada:9,mundos:["Fumarola","Basalto","Cráter","Erupción"]},{id:"esporas",nombre:"Esporas",regla:"Nubes tóxicas frenan las crías y enferman la tropa.",golpe:["veneno"],cada:9,mundos:["Ciénaga","Moho","Bruma","Pantano"]},{id:"meteoritos",nombre:"Meteoritos",regla:"Un meteorito mata casi toda la tropa y baja un nivel la planta.",golpe:["meteorito"],cada:11,mundos:["Cometa","Impacto","Enjambre","Cinturón"]},{id:"viento",nombre:"Viento",regla:"Con las ráfagas todos corren 70% más: atacá y defendé rápido.",general:"viento",mundos:["Brisa","Ráfaga","Vendaval","Ciclón"]},{id:"cristal",nombre:"Cristal",regla:"La luz rebota: todo lo que dispara llega 40% más lejos.",general:"cristal",fijo:!0,mundos:["Cuarzo","Amatista","Geoda","Espectro"]},{id:"eclipse",nombre:"Eclipse",regla:"Durante el eclipse casi no hay savia, pero se cría 70% más.",general:"eclipse",mundos:["Penumbra","Ocaso","Umbra","Medianoche"]},{id:"origen",nombre:"Origen del Óxido",regla:"Rayos, meteoritos y eclipses, todo junto.",general:"eclipse",golpe:["rayo","meteorito"],cada:9,mundos:["Ceniza","Núcleo"]}],Ao={fuego:{aviso:4,dura:6,quema:.07},hielo:{aviso:2.5,dura:9},rayo:{aviso:2.5,dura:0,mata:.5},lava:{aviso:4,dura:8,quema:.09},veneno:{aviso:3,dura:10,quema:.035},meteorito:{aviso:5,dura:0,mata:.7}},ci=[null,...Object.keys(Ao)],Sy=30,Mm=13,ws=Rn.flatMap((n,t)=>n.mundos.map(e=>({nombre:e,amb:t}))).map((n,t)=>{let e=t/49;return{...n,num:t+1,n:Math.round(18+24*e),ia:bs(.42+.72*e),cada:bs(5.8-4*Math.pow(e,.9)),espera:Math.round(85-73*Math.pow(e,.7)),salvaje:Math.round(4+9*e),base:Math.round(60+50*e),semilla:11+t*37,mazo:Es.slice(0,Math.floor(t/4)).filter((i,s,r)=>s>=r.length-4)}}),Co=[["Fácil",.55,4.8,60],["Normal",.9,2.9,30],["Difícil",1.25,1.8,14]],pa=(n,t,e="solo")=>{let[,i,s,r]=Co[t];return{nombre:Rn[n].nombre,amb:n,num:0,n:e==="coop"?37:30,ia:e==="coop"?bs(i*1.36):i,cada:e==="coop"?bs(s*.8,1):s,espera:r,salvaje:7,base:60,semilla:1,mazo:t?["roble","catapulta","loto"].slice(0,t+1):[]}},Am=(n,t)=>t.k==="corazon"?10+5*n.era[t.d]:0,ma=(n,t,e=1)=>t.fx==="hielo"?0:Math.max(0,Math.floor((t.tr-Am(n,t))*e+1e-6)),ts=[0,110,260,460],ga={2:[["caparazon","Caparazón","+30% de vida para tus bichos"],["alas","Alas","Tus bichos se mueven 50% más rápido"]],3:[["cosecha","Cosecha","+35% de savia en todo el planeta"],["espinas","Espinas vivas","Tus espinos pegan el doble"]],4:[["marea","Marea","Tus nidos crían 50% más rápido"],["titanes","Titanes","+40% de ataque: bichos gigantes"]]},yf=[2,3,4].flatMap(n=>ga[n].map(t=>t[0])),An=n=>(n.sem=n.sem*1664525+1013904223>>>0,n.sem/4294967296),xa=(n,t,e)=>n.mut[t].includes(e),Nn=(n,t,e)=>!!t&&!!e&&n.eq[t]===n.eq[e],Tr=(n,t)=>n.cl.on===t,Ms=(n,t)=>t?(1+.3*(n.era[t]-1))*(xa(n,t,"titanes")?1.4:1):.7,ji=(n,t)=>t?(1+.3*(n.era[t]-1))*(xa(n,t,"caparazon")?1.3:1):1,Em=(n,t)=>.15*(xa(n,t,"alas")?1.5:1)*(Tr(n,"lluvia")?.7:Tr(n,"arena")?.65:Tr(n,"viento")?1.7:1),Tm=n=>Tr(n,"cristal")?1.4:1,Ro=n=>Math.round(Je[n.k].costo*(1+n.n*.9)),ch=(n,t)=>t<2?Je[n].costo:Ro({k:n,n:t-1}),Fo=(n,t)=>Math.min(3,n.era[t]),wm=(n,t,e)=>Rr.includes(e)||n.mazo[t].includes(e),hh=(n,t,e)=>{let i=0;for(let s of t.v){let r=n.nodos[s];r.k===e&&Nn(n,r.d,t.d)&&(i+=r.n)}return i},So=(n,t)=>1+.2*hh(n,t,"prisma"),Cm=(n,t)=>{let e=hh(n,t,"hongo");return Math.max(t.k==="corazon"?30+14*n.era[t.d]:t.k==="nido"?10+8*t.n:t.k==="madre"?14+8*t.n:t.k==="hongo"?4+4*t.n:0,e?4+4*e:0)};function Rm(n,t){if(t.fx==="hielo"||t.fx==="veneno")return 0;let e=So(n,t),i=(xa(n,t.d,"marea")?1.5:1)*(Tr(n,"eclipse")?1.7:1);return((t.k==="corazon"?.32:0)+(t.k==="nido"?.2*t.n*e*i:t.k==="madre"?.22*t.n*e*i:t.k==="hongo"?.08*t.n*e*i:0)+.07*hh(n,t,"hongo")*i)*n.fac[t.d]}function uh(n,t){let e=0;for(let i of n.nodos)i.d===t&&i.fx!=="hielo"&&(e+=i.k==="corazon"?2:i.k==="flor"?1.2*i.n*So(n,i):i.k==="loto"?2.4*i.n*So(n,i):i.k==="madre"?i.n*So(n,i):0);return e*(xa(n,t,"cosecha")?1.35:1)*(Tr(n,"lluvia")?1.4:Tr(n,"eclipse")?.35:1)*n.fac[t]}function Cs(n,t={}){typeof n=="number"&&(n=ws[n]);let e=t.modo||"solo",i={v:2,modo:e,pl:n,sem:(t.semilla||n.semilla)>>>0,t:0,nodos:[],esc:[],savia:[0,60,e==="duelo"?60:n.base,60],era:[0,1,1,1],mut:[[],[],[],[]],eq:[0,1,2,1],fac:[1,1,e==="duelo"?1:n.ia,1],mazo:[[],t.mazo||[],e==="duelo"?t.mazo2||[]:n.mazo||[],t.mazo2||[]],cpu:e==="duelo"?[]:[2],fin:0,tIA:0,id:1,cl:{on:Rn[n.amb].fijo?Rn[n.amb].general:null,t:14,g:12}};for(let h=0;h<5;h++)An(i);let s=n.n,r=Math.PI*(3-Math.sqrt(5));for(let h=0;h<s;h++){let d=1-2*(h+.5)/s,u=Math.sqrt(1-d*d),m=h*r,p=.22/Math.sqrt(s/12),S=[Math.cos(m)*u+(An(i)-.5)*p,d+(An(i)-.5)*p,Math.sin(m)*u+(An(i)-.5)*p],g=Math.hypot(...S);i.nodos.push({p:S.map(x=>bs(x/g,5)),v:[],d:0,k:null,n:0,tr:n.salvaje+Math.floor(An(i)*4),rel:0,vida:0,mx:tr(0),cr:0,mu:0,mv:0,to:0,fx:null,ft:0,ax:null,av:0})}let a=1.22*Math.sqrt(4*Math.PI/s),l=(h,d)=>Qi(i.nodos[h].p,i.nodos[d].p);i.nodos.forEach((h,d)=>i.nodos.forEach((u,m)=>{m>d&&l(d,m)<a&&(h.v.push(m),u.v.push(d))}));let o=[0,0,0];i.nodos.forEach((h,d)=>i.nodos.forEach((u,m)=>{let p=l(d,m);m>d&&p>o[2]&&(o=[d,m,p])}));let c=[[1,o[0]],[2,o[1]]];if(e==="coop"){let h=[-9,0];i.nodos.forEach((d,u)=>{if(u===o[0]||u===o[1])return;let m=l(u,o[0]),p=Math.min(m,1.15)*2+l(u,o[1]);m>a*1.5&&p>h[0]&&(h=[p,u])}),c.push([3,h[1]])}for(let[h,d]of c)Object.assign(i.nodos[d],{d:h,k:"corazon",n:1,tr:24,vida:hi("corazon",1).vida});for(let[h,d]of c)i.nodos[d].v.filter(u=>!i.nodos[u].d).sort((u,m)=>l(u,d)-l(m,d)).slice(0,2).forEach(u=>Object.assign(i.nodos[u],{d:h,tr:0}));return i}function Mf(n,t,e,i){let s=n.nodos[e];return!s||s.d!==t||s.k||!Je[i]||!wm(n,t,i)||n.savia[t]<Je[i].costo?!1:(n.savia[t]-=Je[i].costo,s.k=i,s.n=1,s.rel=0,s.vida=yi(n,s),!0)}function bf(n,t,e){let i=n.nodos[e];if(!i||i.d!==t||!i.k||i.k==="corazon"||i.n>=Fo(n,t))return!1;let s=Ro(i);return n.savia[t]<s?!1:(n.savia[t]-=s,i.n++,i.vida=yi(n,i),!0)}var Fm=(n,t,e)=>{let i=n.nodos[e];return i&&i.d===t&&i.k==="corazon"?i:null};function Im(n,t,e){let i=n.nodos[e];if(!i||i.d!==t||!i.k||i.k==="corazon")return!1;let s=wo(i);return n.savia[t]=Math.min(999,n.savia[t]+s),i.k=null,i.n=0,i.vida=0,i.cr=0,s||!0}function Sf(n,t,e,i){let s=n.nodos[e];return!s||s.d!==t||!To(s.k)||!ui[i]||s.cr===i||ui[i].era>n.era[t]||n.savia[t]<fa?!1:(n.savia[t]-=fa,s.cr=i,!0)}function Af(n,t,e){let i=Fm(n,t,e);return!i||i.mu>=3||n.savia[t]<wr.costo[i.mu]?!1:(n.savia[t]-=wr.costo[i.mu],i.mu++,i.mv=Cr(i),!0)}function Ef(n,t,e){let i=Fm(n,t,e);return!i||i.to>=3||n.savia[t]<As.costo[i.to]?!1:(n.savia[t]-=As.costo[i.to],i.to++,!0)}function Tf(n,t,e){let i=n.era[t];if(i>=4||n.savia[t]<ts[i]||!ga[i+1].some(s=>s[0]===e))return!1;n.savia[t]-=ts[i],n.era[t]++,n.mut[t].push(e);for(let s of n.nodos)s.d===t&&s.k==="corazon"&&(s.vida=Math.min(yi(n,s),s.vida+40));return!0}function wf(n,t,e,i){if(e===i)return null;let s={[e]:-1},r=[e];for(;r.length;){let a=r.shift();for(let l of n.nodos[a].v)if(!(l in s)){if(s[l]=a,l===i){let o=[i],c=a;for(;c!==-1;)o.unshift(c),c=s[c];return o}Nn(n,n.nodos[l].d,t)&&r.push(l)}}return null}function Eo(n,t,e,i,s=1){let r=n.nodos[e];if(!r||!n.nodos[i]||r.d!==t||n.esc.some(o=>o.sitio&&o.ruta[o.i]===e))return 0;let a=ma(n,r,s);if(a<1)return 0;let l=wf(n,t,e,i);return l?(r.tr-=a,n.esc.push({id:n.id++,d:t,n:a,ruta:l,i:0,t:0,v:r.k==="liana"?1.35+.25*r.n:1,mx:r.mx.slice(),sitio:!1,pelea:!1}),a):0}var er=(n,t,e)=>n.nodos[e].v.filter(i=>n.nodos[i].d===t),Io=(n,t,e,i=1)=>er(n,t,e).reduce((s,r)=>s+ma(n,n.nodos[r],i),0),Pm=(n,t,e)=>{let i={tr:0,mx:tr(0)};for(let s of er(n,t,e))ih(i,ma(n,n.nodos[s]),n.nodos[s].mx);return i.mx};function Cf(n,t,e,i=1){return er(n,t,e).reduce((s,r)=>s+Eo(n,t,r,e,i),0)}function Lm(n,t,e,i=1){return n.nodos.reduce((s,r,a)=>s+(r.d===t&&a!==e?Eo(n,t,a,e,i):0),0)}function fh(n,t,e){if(!Array.isArray(e)||n.fin)return!1;let[i,s,r]=e,a=Number.isInteger(s)&&s>=0&&s<n.nodos.length;if(i==="evolucionar")return typeof s=="string"&&Tf(n,t,s);if(!a)return!1;if(i==="construir")return typeof r=="string"&&Object.hasOwn(Je,r)&&Mf(n,t,s,r);if(i==="subir")return bf(n,t,s);if(i==="vender")return Im(n,t,s);if(i==="muro")return Af(n,t,s);if(i==="torre")return Ef(n,t,s);if(i==="clase")return Number.isInteger(r)&&Sf(n,t,s,r);let l=r===.5?.5:1;return i==="atacar"?Nn(n,t,n.nodos[s].d)?!1:Cf(n,t,s,l):i==="reunir"&&Nn(n,t,n.nodos[s].d)?Lm(n,t,s,l):!1}var Dm=(n,t)=>Math.max(.6,1.1+(t.k==="corazon"?1.4:t.k?hi(t.k,t.n).defensa:0)+(t.k==="roble"?.2*t.n:t.k==="loto"?-.35:0)+(t.d?.12*hh(n,t,"roble"):0)),rh=.42;function Po(n,t,e,i,s=Pm(n,t,e)){let r=n.nodos[e],a=Ms(n,t)*Dn(s,"atq"),l=ji(n,t)*Dn(s,"vid"),o=Ms(n,t)*Dn(s,"rom"),c=Ms(n,r.d)*Dn(r.mx,"atq")*Dm(n,r);if(r.k==="bomba"&&(i-=Math.min(i,(6+6*r.n)*.5)),r.k&&r.d&&i>0){let h=hi(r.k,Ss(n,r));r.mv>0&&(i=Math.max(0,i-(r.tr*c*bo*.6+h.ataque)/l*r.mv/(i*o*rh))),i>0&&(i=Math.max(0,i-h.ataque*r.vida*(1+h.defensa)/(i*o*rh))),r.to&&(i=Math.max(0,i-As.pega[r.to-1]*9))}return r.tr<.5?i>0?9:0:i*i*a*l/(r.tr*r.tr*c*ji(n,r.d)*Dn(r.mx,"vid"))}function dh(n,t){let e=n.nodos[t.ruta[t.i]].p;if(t.sitio||t.i>=t.ruta.length-1)return e;let i=n.nodos[t.ruta[t.i+1]].p,s=Qi(e,i),r=Math.sin(s),a=Math.sin((1-t.t)*s)/r,l=Math.sin(t.t*s)/r;return[e[0]*a+i[0]*l,e[1]*a+i[1]*l,e[2]*a+i[2]*l]}function Ay(n,t,e){let i=Rn[n.pl.amb],s=n.cl;if(i.general&&!i.fijo&&(s.g-=t,s.g<=0&&(s.on=s.on?null:i.general,s.g=s.on?Mm:Sy-Mm,e.push({e:"clima",on:s.on?1:0}))),i.golpe&&(s.t-=t,s.t<=0)){let r=n.nodos.map((o,c)=>c).filter(o=>n.nodos[o].k!=="corazon"&&!n.nodos[o].ax&&!n.nodos[o].fx),a=r.filter(o=>n.nodos[o].d),l=a.length&&An(n)<.7?a:r;if(s.t=i.cada*(.75+An(n)*.5),l.length){let o=l[Math.floor(An(n)*l.length)],c=n.nodos[o];c.ax=i.golpe[Math.floor(An(n)*i.golpe.length)],c.av=Ao[c.ax].aviso,e.push({e:"aviso",i:o,x:ci.indexOf(c.ax),d:c.d})}}n.nodos.forEach((r,a)=>{if(!r.ax||(r.av-=t,r.av>0))return;let l=Ao[r.ax];if(e.push({e:"golpe",i:a,x:ci.indexOf(r.ax),d:r.d}),l.dura&&(r.fx=r.ax,r.ft=l.dura),l.mata){r.tr*=1-l.mata;for(let o of n.esc)o.sitio&&o.ruta[o.i]===a&&(o.n*=1-l.mata)}r.ax==="meteorito"&&r.k&&(--r.n<1&&(r.k=null,r.n=0),r.vida=Math.min(r.vida,yi(n,r))),r.ax=null,r.av=0})}var bo=.34;function Rf(n,t){let e=[];if(n.fin)return e;n.t+=t;let i=n.nodos;n.espejo||Ay(n,t,e);for(let a of[1,2,3])n.savia[a]=Math.min(999,n.savia[a]+uh(n,a)*t);let s=new Set(n.esc.filter(a=>a.sitio).map(a=>a.ruta[a.i]));i.forEach((a,l)=>{if(a.fx){let h=Ao[a.fx];if(h.quema){a.tr*=1-h.quema*t;for(let d of n.esc)d.ruta[d.i]===l&&(d.sitio||d.t<.2)&&(d.n*=1-h.quema*t)}a.ft-=t,a.ft<=0&&!n.espejo&&(a.fx=null,a.ft=0)}if(!a.d)return;let o=s.has(l);if(a.k&&a.fx!=="hielo"){let h=hi(a.k,Ss(n,a)).cura;for(let d of a.v){let u=i[d];u.k&&Nn(n,u.d,a.d)&&(h+=hi(u.k,Ss(n,u)).cura*.3)}a.vida=Math.min(yi(n,a),a.vida+h*(o?.4:1)*t)}if(o)return;let c=Cm(n,a);if(a.mu&&a.mv<Cr(a)&&(a.mv=Math.min(Cr(a),a.mv+.5*t)),a.tr<c){let h=Rm(n,a);h>0&&ih(a,Math.min(c-a.tr,h*ui[a.cr].cri*t),tr(a.cr))}});for(let a of n.esc)a.pelea=a.sitio,a.pos=dh(n,a);for(let a=0;a<n.esc.length;a++)for(let l=a+1;l<n.esc.length;l++){let o=n.esc[a],c=n.esc[l];if(Nn(n,o.d,c.d)||Qi(o.pos,c.pos)>.11)continue;o.pelea=c.pelea=!0;let h=o.n*Ms(n,o.d)*Dn(o.mx,"atq")*bo*t/(ji(n,c.d)*Dn(c.mx,"vid")),d=c.n*Ms(n,c.d)*Dn(c.mx,"atq")*bo*t/(ji(n,o.d)*Dn(o.mx,"vid"));c.n-=h,o.n-=d}let r=i.filter(a=>a.k==="helecho"&&a.fx!=="hielo");for(let a of n.esc)if(!(a.n<=.4)){if(a.max=Math.max(a.max||0,a.n),a.pelea&&a.mx[5]>0&&(a.n=Math.min(a.max,a.n+a.n*a.mx[5]*.07*t)),a.sitio){let l=a.ruta[a.i],o=i[l];if(Nn(n,o.d,a.d)){ih(o,a.n,a.mx),a.n=0;continue}let c=ji(n,a.d)*Dn(a.mx,"vid"),h=Ms(n,a.d)*Dn(a.mx,"atq"),d=Ms(n,a.d)*Dn(a.mx,"rom"),u=o.k&&o.d?hi(o.k,Ss(n,o)):null,m=o.mv>0,p=a.n*h*bo*t/(ji(n,o.d)*Dn(o.mx,"vid")),S=o.tr*Ms(n,o.d)*Dn(o.mx,"atq")*Dm(n,o)*bo*(m?.6:1)*t/c;if(m?(o.mv=Math.max(0,o.mv-a.n*d*rh*t),o.mv||e.push({e:"muro",i:l,d:o.d})):o.tr-=p,a.n-=S,o.mx[5]>0&&o.tr>.4&&(o.tr+=o.tr*o.mx[5]*.05*t),u&&(a.n-=u.ataque*t/c,!m&&o.tr<=.4&&a.n>.4&&(o.tr=Math.max(0,o.tr),o.vida-=a.n*d*rh*t/(1+u.defensa))),n.espejo){o.vida=Math.max(o.vida,.5),u||(o.tr=Math.max(o.tr,.5)),a.n=Math.max(a.n,.5);continue}if(o.tr<=.4&&a.n>.4&&!m&&(!u||o.vida<=0)){let g=o.d,x=o.k,M=x==="bomba"?6+6*o.n:0;if(o.d=a.d,o.tr=a.n,o.mx=a.mx.slice(),o.cr=0,o.mu=o.mv=o.to=0,a.n=0,M&&(o.tr=Math.max(1,o.tr-M),o.k=null,o.n=0,e.push({e:"bum",i:l,d:g})),x==="corazon"?(n.fin=n.eq[a.d],o.k=null,o.n=0):o.k&&--o.n<1&&(o.k=null,o.n=0),o.vida=yi(n,o)*.4,e.push({e:"captura",i:l,d:o.d,antes:g}),n.fin)return e.push({e:"fin",d:n.fin}),e}}else if(!a.pelea){let l=i[a.ruta[a.i]].p,o=i[a.ruta[a.i+1]].p,c=Em(n,a.d)*a.v*Dn(a.mx,"vel"),h=1;for(let d of r)d.d&&!Nn(n,d.d,a.d)&&Qi(d.p,a.pos)<.8&&(h=Math.min(h,.75-.12*d.n));if(a.t+=c*h*t/Qi(l,o),a.t>=1){a.t=0,a.i++;let d=i[a.ruta[a.i]];Nn(n,d.d,a.d)?a.i===a.ruta.length-1&&(ih(d,a.n,a.mx),a.n=0):(a.sitio=!0,e.push({e:"sitio",i:a.ruta[a.i],d:a.d,contra:d.d}))}}}i.forEach((a,l)=>Ey(n,a,l,t,e));for(let a of n.esc)a.n<=.4&&a.n!==0&&e.push({e:"baja",p:a.pos,d:a.d});if(n.esc=n.esc.filter(a=>a.n>.4),!n.espejo&&n.cpu.length&&(n.tIA+=t,n.tIA>=n.pl.cada)){n.tIA=0;for(let a of n.cpu)Nm(n,a,e)}return e}var vf=(n,t,e)=>{let i=null;for(let s of n.esc)if(!Nn(n,s.d,t.d)&&s.n>.4){let r=Qi(t.p,s.pos||dh(n,s));r<e&&(e=r,i=s)}return i};function Ey(n,t,e,i,s){if(!t.k||!t.d||t.fx==="hielo")return;let r=So(n,t),a=Tm(n),l=o=>(t.rel+=i,t.rel<o?!1:(t.rel=0,!0));if(t.to){let o=vf(n,t,.75*a);o&&(o.n-=As.pega[t.to-1]*i/(ji(n,o.d)*Dn(o.mx,"vid")),l(.5)&&s.push({e:"tiro",i:e,a:o.pos,d:t.d}))}if(t.k==="espino"){if(n.cl.on==="arena")return;let o=vf(n,t,.72*a);o&&(o.n-=.42*t.n*r*(xa(n,t.d,"espinas")?2:1)*i/ji(n,o.d),l(.55)&&s.push({e:"tiro",i:e,a:o.pos,d:t.d}))}else if(t.k==="magma"){let o=!1;for(let c of n.esc)c.sitio&&!Nn(n,c.d,t.d)&&(c.ruta[c.i]===e||t.v.includes(c.ruta[c.i]))&&(c.n-=.8*t.n*r*i/ji(n,c.d),o=c);o&&l(.4)&&s.push({e:"tiro",i:e,a:o.pos,d:t.d})}else if(t.k==="carnivora"){if(t.rel=Math.min(7,t.rel+i),t.rel>=7){let o=vf(n,t,.55*a);o&&(t.rel=0,o.n-=(2+2*t.n)*r,s.push({e:"mordida",i:e,a:o.pos,d:t.d}))}}else{if(n.espejo)return;if(t.k==="catapulta"){if(l(6)){let o=null,c=1.2*a;for(let h of n.nodos)if(h.d&&!Nn(n,h.d,t.d)&&(h.tr>=1||h.k)){let d=Qi(h.p,t.p);d<c&&(c=d,o=h)}o&&(o.tr<1&&(o.vida=Math.max(1,o.vida-4*t.n*r)),o.tr=Math.max(0,o.tr-2*t.n*r),s.push({e:"lanza",i:e,a:o.p,d:t.d}))}}else if(t.k==="diente"&&l(15-3*t.n)){let o=t.v.filter(c=>!Nn(n,n.nodos[c].d,t.d)&&n.nodos[c].k!=="corazon").sort((c,h)=>n.nodos[c].tr-n.nodos[h].tr);if(o.length&&n.nodos[o[0]].k&&n.nodos[o[0]].tr<1&&n.nodos[o[0]].vida>8){let c=n.nodos[o[0]];s.push({e:"lanza",i:e,a:c.p,d:t.d}),c.vida-=5*t.n*r}else if(o.length){let c=n.nodos[o[0]];if(s.push({e:"lanza",i:e,a:c.p,d:t.d}),c.tr-=2*t.n*r,c.tr<=.4){let h=c.d;c.d=t.d,c.tr=2,c.mx=tr(0),c.cr=0,c.k&&--c.n<1&&(c.k=null,c.n=0),c.vida=yi(n,c)*.4,s.push({e:"captura",i:o[0],d:t.d,antes:h})}}}}}function Nm(n,t,e=[]){let i=n.nodos,s=i.map((g,x)=>x).filter(g=>i[g].d===t),r=g=>i[g].v.some(x=>!Nn(n,i[x].d,t)),a=g=>s.filter(x=>i[x].k===g).length,l=g=>g&&!Nn(n,g,t);for(let g of n.esc){if(!l(g.d))continue;let x=g.ruta[g.ruta.length-1];if(i[x].d===t&&g.n>i[x].tr*.9&&(i[x].k||An(n)<.4)){let M=g.n*1.2-i[x].tr;for(let F of er(n,t,x))M>0&&(M-=Eo(n,t,F,x,1))}}let o=n.era[t],c=a("flor")+a("loto"),h=a("nido")+a("hongo")+a("madre");if(o<4&&c>=o&&h>=1&&n.savia[t]>=ts[o]){let g=ga[o+1];Tf(n,t,g[An(n)<.5?0:1][0])&&e.push({e:"evoluciona",d:t})}let d=n.pl.num===0?!n.pl.tuto:n.pl.num>8,u=s.find(g=>i[g].k==="corazon");if(d&&u!==void 0&&c>2&&An(n)<.12){let g=i[u];g.mu<=g.to&&g.mu<o?Af(n,t,u):g.to<o-1&&Ef(n,t,u)}if(n.pl.num!==0?n.pl.num>4:!n.pl.tuto){let g=s.filter(x=>To(i[x].k)&&!i[x].cr);g.length&&n.savia[t]>70&&An(n)<.2&&Sf(n,t,g[Math.floor(An(n)*g.length)],1+Math.floor(An(n)*(o<2?2:o<3?4:5)))}if(!(o<4&&c>=o+1&&h>=2&&An(n)<.6))for(let g=0;g<2;g++){let x=s.filter(M=>!i[M].k);if(x.length){let M=x.find(P=>r(P)),F=x.find(P=>!r(P)),w=c<=h?"flor":"nido";if(a("espino")<s.length/6&&c>1&&M!==void 0&&(w="espino"),c>1&&h>0&&An(n)<.4){let P=n.mazo[t].filter(E=>n.savia[t]>=Je[E].costo&&a(E)<=s.length/7&&(Je[E].lado==="frente"?M:F)!==void 0);P.length&&(w=P[Math.floor(An(n)*P.length)])}Mf(n,t,Je[w].lado==="frente"&&M!==void 0?M:F!==void 0?F:x[0],w)}else{let M=s.filter(F=>i[F].k!=="corazon"&&i[F].n<Fo(n,t)).sort((F,w)=>i[F].n-i[w].n||(i[F].k==="nido"?-1:1))[0];M!==void 0&&bf(n,t,M)}}let p=n.cpu.includes(t)&&n.t<n.pl.espera,S=null;i.forEach((g,x)=>{if(Nn(n,g.d,t)||p&&g.d)return;let M=Io(n,t,x);if(M<3)return;let F=n.esc.some(E=>E.d===t&&E.ruta[E.ruta.length-1]===x),w=Po(n,t,x,M);if(w<1.5||F)return;let P=(g.k==="corazon"?9:g.k?3:1.5)+(g.d?1:0)+Math.min(3,w)*.4+An(n)-g.tr*.06;(!S||P>S[0])&&(S=[P,x])}),S&&Cf(n,t,S[1]);for(let g of s)if(!r(g)&&i[g].tr>=5){let x=null;for(let M of s)if(r(M)&&M!==g){let F=wf(n,t,g,M);F&&(!x||F.length<x.length)&&(x=F)}x&&Eo(n,t,g,x[x.length-1])}}var Ff={duelo:[0,2,1,3],coop:[0,3,2,1]},ah=["captura","sitio","evoluciona","fin","clima","aviso","golpe","bum","lanza","mordida","muro"];function If(n,t=[],e=0){let i=Ff[n.modo],s=a=>Math.round(a*10),r=a=>a.map(l=>Math.round(l*1e4));return{a:e,t:s(n.t),s:i.map(a=>s(n.savia[a])),e:i.map(a=>n.era[a]),m:i.map(a=>n.mut[a].map(l=>yf.indexOf(l))),f:n.fin?n.modo==="duelo"?3-n.fin:n.fin:0,c:[n.cl.on?1:0,s(n.cl.g)],n:n.nodos.map(a=>[i[a.d],sh.indexOf(a.k),a.n,s(a.tr),ci.indexOf(a.fx),s(a.ft),ci.indexOf(a.ax),s(a.av),s(a.rel),s(a.vida),bm(a.mx),a.cr,a.mu,s(a.mv),a.to]),x:n.esc.map(a=>[a.id,i[a.d],s(a.n),a.i,Math.round(a.t*1e3),a.sitio?1:0,s(a.v),bm(a.mx),...a.ruta]),v:t.filter(a=>ah.includes(a.e)).map(a=>[ah.indexOf(a.e),a.i??0,a.e==="fin"?n.modo==="duelo"?3-a.d:a.d:a.e==="clima"?a.on:i[a.d]??0,a.x??i[a.antes??a.contra??0],...a.a?r(a.a):[]])}}var bm=n=>n.reduce((t,e)=>t*10+Math.min(9,Math.round(e*9)),0),Sm=n=>{let t=[];n=Ce(n,0,999999);for(let i=0;i<da;i++)t.unshift(n%10),n=Math.floor(n/10);let e=t.reduce((i,s)=>i+s,0);return e?t.map(i=>i/e):tr(0)},Ce=(n,t,e)=>Number.isFinite(n)?Math.max(t,Math.min(e,Math.round(n))):t;function Pf(n,t){let e=n.nodos.length;if(!t||!Array.isArray(t.n)||t.n.length!==e||!Array.isArray(t.x)||!Array.isArray(t.s)||!Array.isArray(t.e)||!Array.isArray(t.m)||!Array.isArray(t.c))return null;n.t=Ce(t.t,0,1e6)/10;for(let s=1;s<4;s++)n.savia[s]=Ce(t.s[s],0,9990)/10,n.era[s]=Ce(t.e[s],1,4),n.mut[s]=(Array.isArray(t.m[s])?t.m[s]:[]).slice(0,3).map(r=>yf[Ce(r,0,5)]);n.cl.on=t.c[0]&&Rn[n.pl.amb].general||null,n.cl.g=Ce(t.c[1],0,999)/10,t.n.forEach((s,r)=>{if(!Array.isArray(s))return;let a=n.nodos[r];a.d=Ce(s[0],0,3),a.k=sh[Ce(s[1],0,sh.length-1)],a.d||(a.k=null),a.n=a.k?Ce(s[2],1,3):0,a.tr=Ce(s[3],0,9999)/10,a.fx=ci[Ce(s[4],0,ci.length-1)],a.ft=Ce(s[5],0,999)/10,a.ax=ci[Ce(s[6],0,ci.length-1)],a.av=Ce(s[7],0,999)/10,a.rel=Ce(s[8],0,999)/10,a.vida=a.k?Ce(s[9],0,9999)/10:0,a.mx=Sm(s[10]),a.cr=Ce(s[11],0,da-1),a.mu=Ce(s[12],0,3),a.mv=a.mu?Ce(s[13],0,9999)/10:0,a.to=Ce(s[14],0,3)}),n.esc=t.x.slice(0,200).filter(s=>Array.isArray(s)&&s.length>=10).map(s=>{let r=s.slice(8,8+e).map(o=>Ce(o,0,e-1)),a=Ce(s[3],0,r.length-1),l={id:Ce(s[0],0,1e9),d:Ce(s[1],1,3),n:Ce(s[2],1,9999)/10,ruta:r,i:a,t:Ce(s[4],0,1e3)/1e3,sitio:!!s[5]||a===r.length-1,v:Ce(s[6],5,30)/10,mx:Sm(s[7])};return l.pelea=l.sitio,l.pos=dh(n,l),l});let i=(Array.isArray(t.v)?t.v.slice(0,60):[]).filter(Array.isArray).map(s=>{let r=ah[Ce(s[0],0,ah.length-1)],a=Ce(s[3],0,9),l={e:r,i:Ce(s[1],0,e-1),d:Ce(s[2],0,3),on:s[2]?1:0,antes:Ce(s[3],0,3),contra:Ce(s[3],0,3),x:Math.min(a,ci.length-1)};return s.length>=7&&(l.a=s.slice(4,7).map(o=>Ce(o,-1e4,1e4)/1e4)),l});return n.fin=Ce(t.f,0,2),i}var Lf=(n,t,e)=>({modo:n.modo,amb:t,dif:e,sem:n.semIni,mazo:n.mazo[Ff[n.modo][1]],mazo2:n.mazo[1],p:n.nodos.flatMap(i=>i.p.map(s=>Math.round(s*1e4))),v:n.nodos.map(i=>i.v)});function Df(n){if(!n||!Ff[n.modo]||!Array.isArray(n.p)||!Array.isArray(n.v))return null;let t=Ce(n.amb,0,Rn.length-1),e=Ce(n.dif,0,2),i=a=>(Array.isArray(a)?a:[]).filter(l=>Es.includes(l)).slice(0,Ts),s=Cs(pa(t,e,n.modo),{modo:n.modo,mazo:i(n.mazo),mazo2:i(n.mazo2)}),r=s.nodos.length;return n.p.length!==r*3||n.v.length!==r?null:(s.nodos.forEach((a,l)=>{let o=[0,1,2].map(h=>Ce(n.p[l*3+h],-1e4,1e4)/1e4),c=Math.hypot(...o)||1;a.p=o.map(h=>h/c),a.v=(Array.isArray(n.v[l])?n.v[l]:[]).slice(0,r).map(h=>Ce(h,0,r-1))}),s.espejo=!0,s.cpu=[],s)}var Nf=n=>{for(let t of n.nodos){(!Array.isArray(t.mx)||t.mx.length!==da)&&(t.mx=tr(0));for(let e of["cr","mu","mv","to"])Number.isFinite(t[e])||(t[e]=0);Number.isFinite(t.vida)||(t.vida=t.d?yi(n,t):0)}for(let t of n.esc)(!Array.isArray(t.mx)||t.mx.length!==da)&&(t.mx=tr(0));return n},Uf={nombre:"Tutorial",amb:0,num:0,tuto:!0,n:12,ia:.35,cada:6,espera:1e6,salvaje:3,base:40,semilla:21,mazo:[]};var va={};Gh(va,{DECO:()=>Xf,ESTRUCTURA:()=>es,arbolito:()=>zy,aro:()=>Gf,asteroide:()=>vh,azular:()=>_h,bicho:()=>Uo,bichoG:()=>_a,canto:()=>Gy,detalle:()=>zf,estructura:()=>Hf,florcita:()=>ky,mata:()=>kf,muro:()=>eM,nube:()=>xh,oxidar:()=>Oo,oxido:()=>Xm,piedra:()=>Vf,pincho:()=>Vy,torres:()=>nM,tropa:()=>Wf});function zm(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},a={},l=n[0].morphTargetsRelative,o=new dn;o.morphTargetsRelative=l;let c=0;for(let h=0;h<n.length;++h){let d=n[h],u=0,m=0;if(e!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in d.attributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(d.attributes[p]),u++}if(u!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(l!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in d.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[p].length!==n[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(d.morphAttributes[p]),m++}if(m!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=d.index.count;else if(d.attributes.position!==void 0)p=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;o.addGroup(c,p,h),c+=p}}if(e){let h=0,d=[];for(let u=0;u<n.length;++u){let m=n[u].index;for(let p=0;p<m.count;++p)d.push(m.getX(p)+h);h+=n[u].attributes.position.count}o.setIndex(d)}for(let h in r){let d=Um(r[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;o.setAttribute(h,d)}for(let h in a){let d=a[h][0].length;if(d!==0){o.morphAttributes=o.morphAttributes||{},o.morphAttributes[h]=[];for(let u=0;u<d;++u){let m=[];for(let S=0;S<a[h].length;++S)m.push(a[h][S][u]);let p=Um(m);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;o.morphAttributes[h].push(p)}}}return o}function Um(n){let t,e,i,s=-1,r=0;for(let c=0;c<n.length;++c){let h=n[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let d=h.isInterleavedBufferAttribute?qn:h.gpuType;if(s===-1&&(s=d),s!==d)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let a=new t(r),l=new an(a,e,i),o=0;for(let c=0;c<n.length;++c){let h=n[c];if(h.isInterleavedBufferAttribute){let d=o/e;for(let u=0,m=h.count;u<m;u++)for(let p=0;p<e;p++){let S=h.getComponent(u,p);l.setComponent(u+d,p,S)}}else a.set(h.array,o);o+=h.count*e}return s!==void 0&&(l.gpuType=s),l}var km=new Float64Array(1),Bm=new Int32Array(km.buffer);function Lo(n,t=1e-4){t=Math.max(t,Number.EPSILON);let e=n.getIndex(),i=Object.values(n.attributes),s=0;for(let E of i)s+=E.itemSize;let r=i.length>0?i[0].count:0,a=e?e.count:r,l=t*.5,o=Math.pow(10,Math.log10(1/t)),c=l*o,h=new Float64Array(r*s),d=0;for(let E of i){let v=E.itemSize;for(let C=0;C<r;C++)for(let k=0;k<v;k++){let U=Math.trunc(E.getComponent(C,k)*o+c)+0;h[C*s+d+k]=U===U?U:.5}d+=v}let u=1;for(;u<r*2;)u<<=1;let m=u-1,p=new Uint32Array(u).fill(4294967295),S=new Uint32Array(r).fill(4294967295),g=new Uint32Array(r),x=new Uint32Array(a),M=0;for(let E=0;E<a;E++){let v=e?e.getX(E):E,C=S[v];if(C===4294967295){let k=v*s,U=-2128831035;for(let Y=0;Y<s;Y++)km[0]=h[k+Y],U^=Bm[0]^Bm[1],U=Math.imul(U,2654435761),U^=U>>>16;U=Math.imul(U,2246822507),U^=U>>>13,U=Math.imul(U,3266489909),U^=U>>>16;let X=U&m;for(;;){let Y=p[X];if(Y===4294967295){g[M]=v,C=M++,p[X]=v;break}let G=Y*s,$=!0;for(let et=0;et<s;et++)if(h[G+et]!==h[k+et]){$=!1;break}if($){C=S[Y];break}X=X+1&m}S[v]=C}x[E]=C}let F=g.subarray(0,M),w=new Map,P=n.clone();for(let E in n.attributes)P.setAttribute(E,Om(n.attributes[E],F,w));for(let E in n.morphAttributes)P.morphAttributes[E]=n.morphAttributes[E].map(v=>Om(v,F,w));return P.setIndex(M>65535?new gr(x.buffer,1):new mr(x,1)),P}function Om(n,t,e=new Map){let i=n.isInterleavedBufferAttribute,s=i?n.data:n,r=i?s.stride:n.itemSize,a=i?e.get(s):void 0;if(a===void 0){let o=new s.array.constructor(t.length*r);for(let c=0;c<t.length;c++)for(let h=0;h<r;h++)o[c*r+h]=s.array[t[c]*r+h];a=i?new s.constructor(o,r,s.meshPerAttribute):new n.constructor(o,n.itemSize,n.normalized,n.meshPerAttribute),a.setUsage(s.usage),i&&e.set(s,a)}let l=i?new n.constructor(a,n.itemSize,n.offset,n.normalized):a;return l.name=n.name,i||(l.gpuType=n.gpuType),l}var Do=(n,t,e)=>new V(n,t,e),Ty=new Mn,wy=new Ne,No=0,di=(n,t)=>{let e=No;No=n;try{return t()}finally{No=e}},Cy=["#FFFFFF","#1B2540","#3A0D12","#4A1740"];function cn(n,t,e,i=3){if(n.attributes.uv){let d=n.attributes.uv,u=new Float32Array(d.count*3),m=i===7;Cy.includes(t)&&i===3?i=0:No===6?i=6:No===4&&i===3&&(i=4),i===7&&(i=2);for(let p=0;p<d.count;p++)u[p*3]=i,u[p*3+1]=m?d.getY(p):d.getX(p),u[p*3+2]=m?d.getX(p):d.getY(p);n.setAttribute("aT",new an(u,3))}n=n.index?n:Lo(n),n.attributes.uv&&n.deleteAttribute("uv"),n.computeBoundingBox();let s=n.attributes.position,r=new Float32Array(s.count*3),a=new Kt(t),l=new Kt(e||t),o=new Kt,c=n.boundingBox.min.y,h=n.boundingBox.max.y-c||1;for(let d=0;d<s.count;d++)o.copy(a).lerp(l,(s.getY(d)-c)/h),r.set([o.r,o.g,o.b],d*3);return n.setAttribute("color",new an(r,3)),n}var Z=(n,t=0,e=0,i=0,s=1,r=0,a=0,l=0)=>{let o=Array.isArray(s)?Do(...s):Do(s,s,s);return n.applyMatrix4(wy.compose(Do(t,e,i),Ty.setFromEuler(new ai(r,a,l)),o))},Of=1.6,Wm=.8,fi=Of,zf=(n,t)=>{Of=fi=n,Wm=t},Bo=n=>{fi=Wm;try{return n()}finally{fi=Of}},_t=(n,t,e,i=16)=>(i=Math.max(5,Math.round(i*fi)),cn(new vi(n,i,Math.max(4,Math.ceil(i*.7))),t,e)),Un=(n,t,e,i,s=8)=>cn(new xs(n,t,s,3).translate(0,t/2,0),e,i,5),xn=(n,t,e,i=14)=>(i=fi>1.2&&i>12?Math.round(i*1.7):i,cn(new io(n.map(s=>new Yt(...s)),i),t,e,2)),ze=(n,t,e,i,s=!0)=>{let r=new _s(n.map(h=>Do(...h))),a=fi<.85?6:fi<1.2?11:18,l=fi<.85?5:fi<1.2?7:10,o=new Xs(r,a,t,l,!1),c=o.attributes.position;if(s)for(let h=0;h<=a;h++){let d=r.getPointAt(h/a),u=1-h/a*.82;for(let m=0;m<=l;m++){let p=h*(l+1)+m;c.setXYZ(p,d.x+(c.getX(p)-d.x)*u,d.y+(c.getY(p)-d.y)*u,d.z+(c.getZ(p)-d.z)*u)}}return o.computeVertexNormals(),cn(o,e,i,7)},Ye=(n,t,e,i)=>cn(new vi(1,fi<.85?6:fi<1.2?8:12,fi<.85?4:fi<1.2?6:9).scale(t,n/2,t*.28).translate(0,n/2,0),e,i,1),Ae=n=>zm(n),gh=Math.PI*2,Me=(n,t)=>Array.from({length:n},(e,i)=>t(i/n*gh,i)).flat();function Ry(n){let t=[xn([[1.15,0],[.62,.22],[.42,.7],[.36,1.2],[.5,1.7],[0,1.8]],"#8A4B6B","#E08A7A")];t.push(...Me(5,s=>[ze([[Math.cos(s)*.3,.3,Math.sin(s)*.3],[Math.cos(s)*.9,.2,Math.sin(s)*.9],[Math.cos(s)*1.45,.02,Math.sin(s)*1.45]],.16,"#8A4B6B")]));let e=4+n*2,i=.75+n*.13;t.push(Z(_t(.95+n*.07,"#1F9E7A","#7BE39A",16),0,2.2,0,[1,.85,1])),t.push(...Me(e,(s,r)=>[Z(_t(.52+n*.03,r%2?"#2BB389":"#1B8F86",r%2?"#B6F27C":"#6FE0B0"),Math.cos(s)*i,1.95+r%3*.22,Math.sin(s)*i)])),t.push(...Me(3+n*2,s=>[Z(_t(.17,"#FF4D7E","#FFC2A8",8),Math.cos(s+.4)*(i+.5),2+Math.sin(s*3)*.35,Math.sin(s+.4)*(i+.5))]));for(let s=0;s<30+n*10;s++){let r=.95-1.5*(s+.5)/(30+n*10),a=Math.sqrt(1-r*r),l=s*2.4,o=i+.47+n*.02;t.push(Z(Ye(.26+s%3*.05,.12,["#17876F","#2BB389","#5FCB7A"][s%3],"#D8F77A"),Math.cos(l)*a*o,2.12+r*.92,Math.sin(l)*a*o,1,0,-l,-1.1-r*.4))}return t.push(...Me(10,s=>[ze([[Math.cos(s)*.62,.24,Math.sin(s)*.62],[Math.cos(s+.15)*.44,.8,Math.sin(s+.15)*.44],[Math.cos(s+.1)*.42,1.45,Math.sin(s+.1)*.42]],.045,"#5E2F4A","#C9786E",!1)]),...Me(5,(s,r)=>[Z(xn([[.05,0],[.06,.16],[.17,.17],[.13,.27],[0,.31]],"#FFE9C9",r%2?"#FFB45C":"#FF7A9C",10),Math.cos(s+.6)*1.18,.02,Math.sin(s+.6)*1.18,1+r%2*.4)])),n>1&&t.push(...Me(6,s=>[Z(Ye(1,.3,"#FF7A9C","#FFE1C4"),Math.cos(s)*.25,2.95,Math.sin(s)*.25,1,0,-s,-.95)]),Z(_t(.32,"#FFC83D","#FFF2A8"),0,3.08,0)),n>2&&t.push(...Me(4,s=>[ze([[Math.cos(s)*.7,2.3,Math.sin(s)*.7],[Math.cos(s)*1.7,2.9,Math.sin(s)*1.7],[Math.cos(s)*1.75,3.6,Math.sin(s)*1.75]],.13,"#1B8F86","#B6F27C"),Z(_t(.24,"#FFC83D","#FFF6C9"),Math.cos(s)*1.75,3.65,Math.sin(s)*1.75)])),n>3&&t.push(...Me(8,s=>[Z(Ye(1.35,.34,"#7C4DE0","#FF9BD2"),Math.cos(s)*.3,3.05,Math.sin(s)*.3,1,0,-s,-.5)]),Z(_t(.42,"#FFF2A8","#FFFFFF"),0,3.7,0)),Ae(t)}function ph(n,t,e,i,s,r){n.push(ze([[t*.3,0,e*.3],[t*.8,i*.5,e*.8],[t,i,e]],.1*s,"#1B8F6A","#7BE05A",!1)),n.push(Z(Ye(.7*s,.22*s,"#2BB36B","#B6F27C"),t*.55,i*.35,e*.55,1,0,r,1),Z(Ye(.7*s,.22*s,"#2BB36B","#B6F27C"),t*.55,i*.42,e*.55,1,0,r+2.6,1)),[...Me(9,l=>[Z(Ye(.78,.24,"#FF9F1C","#FFE45C"),Math.cos(l)*.22,0,Math.sin(l)*.22,1,0,-l,-1.25)]),Z(_t(.34,"#B5462E","#FF8A4C"),0,.08,0,[1,.55,1])].forEach(l=>n.push(Z(l,t,i,e,s,.35,r,0)))}function Fy(n){let t=[];return ph(t,0,0,1.5,1.05,0),n>1&&ph(t,.85,.35,1.05,.74,1.6),n>2&&(ph(t,-.75,.55,1.2,.78,4),ph(t,-.1,-.95,.85,.66,5.4)),Ae(t)}function Iy(n){let t=[],e=(i,s,r)=>{[xn([[.35,0],[.78,.25],[.92,.75],[.72,1.3],[.36,1.62],[.42,1.78],[.3,1.74],[.2,1.5]],"#E0487C","#FFB59E",16),Z(_t(.27,"#4A1740"),0,.72,.78,[1,1.15,.45]),Z(xn([[.27,-.05],[.36,0],[.27,.06]],"#FFE3C2"),0,.72,.83,[1,1,1.15],Math.PI/2),...Me(6,a=>[Z(Ye(.75,.28,"#159179","#8FEA8B"),Math.cos(a)*.55,.02,Math.sin(a)*.55,1,0,-a,-1.05)]),...Me(5,(a,l)=>[Z(_t(.1,"#FFE3C2","#FFF",6),Math.cos(a+.9)*.85,.8+l%2*.3,Math.sin(a+.9)*.85)])].forEach(a=>t.push(Z(a,i,0,s,r)))};return e(0,0,n>1?.95:1.05),n>1&&e(1,.5,.62),n>2&&e(-.95,.55,.68),Ae(t)}function Py(n){let t=[],e=1.7+n*.35;t.push(ze([[0,0,0],[.22,e*.33,.1],[-.16,e*.66,-.08],[0,e,0]],.4,"#126E72","#4FD0A5"));for(let i=0;i<7+n*3;i++){let s=i*2.4,r=.25+i/(7+n*3)*(e-.6);t.push(Z(Un(.09,.5,"#F6E7B8","#FFFFFF",6),Math.cos(s)*.2,r,Math.sin(s)*.2,1,0,-s,-1.1))}return t.push(...Me(5,i=>[Z(Ye(.62,.17,"#7C4DE0","#E59BFF"),Math.cos(i)*.12,e-.05,Math.sin(i)*.12,1,0,-i,-.65)]),Z(_t(.27+n*.04,"#C56BFF","#FFE3FF"),0,e+.25,0)),Ae(t)}var ti="#4A1E1C",Fn="#A8412A",Fr="#FF8A2B",Rs="#FFD45E",Vm=(n,t,e,i)=>ze([[Math.cos(n)*t,0,Math.sin(n)*t],[Math.cos(n)*t*1.5,e*.5,Math.sin(n)*t*1.5],[Math.cos(n)*t*.55,e,Math.sin(n)*t*.55]],i,ti,Fn);function Ly(n){let t=[xn([[1.5,0],[1.2,.35],[.6,.55],[.75,1],[.4,1.3]],ti,Fn,9),Z(_t(.8+n*.06,"#FF5A1F",Rs,14),0,1.75,0),...Me(5+n,e=>[Vm(e,.95,2.5+n*.35,.27)])];return t.push(...Me(9,(e,i)=>[Z(_t(.34,ti,Fn,8),Math.cos(e)*1.02,.3+i%2*.16,Math.sin(e)*1.02,[.5,.9,1],0,-e,.5),Z(_t(.065,Rs,"#FFFFFF",6),Math.cos(e)*1.2,.42+i%2*.16,Math.sin(e)*1.2)]),...Me(7,e=>[ze([[Math.cos(e)*.84,1.45,Math.sin(e)*.84],[Math.cos(e+.25)*.9,1.8,Math.sin(e+.25)*.9],[Math.cos(e)*.6,2.35,Math.sin(e)*.6]],.05,Rs,"#FFFFFF",!1)])),n>1&&t.push(...Me(7,e=>[Z(Un(.16,.9,Fn,Fr,6),Math.cos(e)*1.25,.2,Math.sin(e)*1.25,1,0,-e,-.9)])),n>2&&t.push(...Me(4,e=>[Vm(e+.4,1.4,2+n*.4,.2)])),Ae(t)}function Dy(n){let t=[],e=(i,s,r)=>{[xn([[.85,0],[.5,.35],[.34,1.1],[.62,1.7],[.5,1.72],[.25,1.3]],ti,Fn,9),Z(_t(.42,"#FF6A1F",Rs,9),0,1.6,0,[1,.4,1]),...Me(3,a=>[ze([[Math.cos(a)*.45,1,Math.sin(a)*.45],[Math.cos(a)*1.05,.8,Math.sin(a)*1.05],[Math.cos(a)*1.05,0,Math.sin(a)*1.05]],.12,Fn,ti,!1)])].forEach(a=>t.push(Z(a,i,0,s,r)))};return e(0,0,1),n>1&&e(1.05,.4,.65),n>2&&e(-.9,.65,.7),Ae(t)}function Ny(n){return Ae([xn([[.6,0],[1,.5],[.85,1.1],[.4,1.35],[0,1.4]],ti,Fn,9),...Me(3,t=>[Z(_t(.24,"#FF6A1F",Rs,8),Math.cos(t)*.82,.65,Math.sin(t)*.82,1)]),...Me(5+n*2,(t,e)=>[Z(Un(.17,.75+e%2*.35,Fn,Fr,6),Math.cos(t)*.55,1,Math.sin(t)*.55,1,0,-t,-.55)])])}function Uy(n){let t=1.9+n*.3;return Ae([xn([[.65,0],[.3,.4],[.2,1]],ti,Fn,8),ze([[0,.4,0],[.1,t*.7,0],[.55,t,0],[.95,t*.82,0]],.24,ti,Fn),Z(_t(.23,"#FF5A1F",Rs,9),.55,t*.74,0),...Me(4,e=>[Z(Un(.12,.7,Fn,Fr,6),Math.cos(e)*.4,.1,Math.sin(e)*.4,1,0,-e,-.8)])])}var es={1:{corazon:Ry,flor:Fy,nido:Iy,espino:Py},2:{corazon:Ly,flor:Dy,nido:Ny,espino:Uy}},Uo=(n,t,e)=>Bo(()=>di(4,()=>_a(n,t,e))),Xm=n=>Bo(()=>di(6,()=>Oy(n)));function By(n){let t=[],e=i=>di(0,i);if(n===1&&t.push(...di(3,()=>[Z(_t(.47,"#6B4A3A","#D9A066",18),0,.5,-.08,[1.04,.88,.98]),...Me(8,(i,s)=>[Z(Un(.07,.2,"#FFE9B0","#FFFFFF",6),Math.cos(i)*.38,.66,Math.sin(i)*.36-.08,1,0,-i,-.9)]),Z(_t(.17,"#C98A4A","#FFE0A0",12),0,.93,-.08,[1,.5,1])])),n===2){for(let i of[-1,1])t.push(Z(Ye(.85,.16,"#1F9E7A","#F4FF9A"),i*.14,.72,-.12,1,-.95,0,-i*.3),Z(Ye(.5,.14,"#FFC83D","#FFF6C9"),i*.36,.35,-.2,1,-1.5,i*.5,-i*.7),Z(_t(.13,"#FFC83D","#FFE98A",8),i*.22,.06,.16,[.9,.55,1.9]));t.push(Z(Ye(.6,.13,"#FFC83D","#FFF6C9"),0,.5,-.38,1,-1.75))}if(n===3&&t.push(ze([[0,.4,.36],[0,.42,.56],[0,.47,.72]],.13,"#7C4DE0","#E59BFF",!1),Z(cn(new Ri(.13,.045,8,14),"#C56BFF","#FFE3FF"),0,.475,.73,1,-.2),Z(_t(.2,"#7C4DE0","#E59BFF",12),.33,.3,.16),Z(_t(.2,"#7C4DE0","#E59BFF",12),-.33,.3,.16),...e(()=>[Z(_t(.075,"#B8FF5A","#F4FFD0",8),0,.48,.76)])),n===4&&di(0,()=>{t.push(Z(Un(.2,.62,"#8A93A8","#F4F8FF",14),0,.42,.36,1,Math.PI/2));for(let i=0;i<3;i++)t.push(Z(cn(new Ri(.17-i*.05,.028,6,14),"#5A6478","#C9D4E8"),0,.42,.46+i*.16,1,0,0,i));for(let i of[-1,1])t.push(Z(_t(.15,"#FFB03A","#FFE45C",10),i*.4,.28,.22));t.push(Z(_t(.3,"#FFB03A","#FFE98A",14),0,.72,-.02,[1.1,.5,1.1]))}),n===5){t.push(...Me(8,i=>[Z(Ye(.36,.12,"#FFFFFF","#FFD0E0"),Math.cos(i)*.1,.84,Math.sin(i)*.1-.02,1,0,-i,-1.05)]),Z(_t(.12,"#FFC83D","#FFF2A8",9),0,.9,-.02),Z(cn(new Ci(.24,.08,.05),"#FF5E8E","#FF9BB8"),0,.3,.5),Z(cn(new Ci(.08,.24,.05),"#FF5E8E","#FF9BB8"),0,.3,.5));for(let i of[-1,1])t.push(Z(Ye(.4,.16,"#8FEAC0","#F4FFF0"),i*.36,.42,-.05,1,0,0,-i*1.1))}return t}function _a(n,t,e=0){let i=[Z(_t(.42,"#17A088","#9CF08A",26),0,.42,0,[1,.92,1.08]),Z(_t(.3,"#FFE7C7","#FFF6E0",18),0,.3,.235,[.95,.78,.85])];for(let s of[-1,1])i.push(Z(_t(.135,"#FFFFFF","#FFFFFF",15),s*.16,.56,.33),Z(_t(.082,"#1B2540","#1B2540",14),s*.165,.57,.43),Z(_t(.03,"#FFFFFF","#FFFFFF",5),s*.165+.025,.605,.5),Z(_t(.06,"#FF8FA8","#FFB9B0",6),s*.27,.43,.36,[1,.7,.5]),Z(_t(.085,"#17A088","#7BE39A",6),s*.4,.33,.12,[.8,1.1,.8]),Z(_t(.05,"#0F8F7C","#2BB389",5),s*.22,.74,-.2,[1,.5,1]),Z(_t(.12,"#0F7F74","#0F7F74",7),s*.2,.07,.1,[1,.6,1.4]),Z(Ye(.5,.15,"#2BB36B","#D8F77A"),s*.1,.76,0,1,-.25,0,-s*.55));if(i.push(Z(_t(.055,"#7A2440","#B5405E",8),0,.44,.455,[1.4,.6,.5]),Z(_t(.05,"#0F8F7C","#2BB389",5),0,.8,-.12,[1,.5,1])),t.includes("caparazon")&&i.push(Z(_t(.42,"#7A3FA8","#E07AD0",12),0,.5,-.14,[1.08,.92,.95]),...Me(5,s=>[Z(_t(.075,"#FFD9F2","#FFF",6),Math.cos(s)*.28,.72+Math.sin(s)*.1,-.42+Math.abs(Math.cos(s))*.13)])),t.includes("alas"))for(let s of[-1,1])i.push(Z(Ye(.95,.3,"#5CD6FF","#EAFBFF"),s*.22,.55,-.2,1,-.5,s*.5,-s*1),Z(Ye(.6,.2,"#9B8CFF","#EAFBFF"),s*.22,.45,-.25,1,-.7,s*.5,-s*1.7));if(n>2&&i.push(...Me(6,s=>[Z(Ye(.3,.1,"#FF5E8E","#FFD0B0"),Math.cos(s)*.07,.82,Math.sin(s)*.07,1,0,-s,-1)]),Z(_t(.09,"#FFC83D","#FFF2A8",7),0,.87,0)),n>3)for(let s of[-1,1])i.push(Z(Un(.09,.5,"#FFF2C9","#FFFFFF",6),s*.3,.62,.1,1,.2,0,-s*.8),Z(_t(.16,"#FF8A5C","#FFC2A8",8),s*.42,.3,.2));return i.push(...By(e)),Ae(i)}function Oy(n){let t=[Z(_t(.36,ti,Fn,16),0,.45,0,[1,.85,1.1]),di(0,()=>Z(_t(.2,"#FFFFFF","#FFFFFF",15),0,.5,.3)),Z(_t(.085,"#3A0D12","#3A0D12",12),0,.5,.47),Z(_t(.03,"#FFFFFF","#FFFFFF",5),.03,.54,.54),...[-.12,0,.12].map(e=>Z(Un(.03,.1,"#FFF0D0","#FFFFFF",4),e,.3,.36,1,Math.PI)),...[-1,1].map(e=>Z(_t(.05,Fr,Rs,5),e*.28,.52,-.12))];t.push(...Me(5+n,(e,i)=>[Z(Un(.1,.38+n*.05,Fn,Fr,5),Math.cos(e)*.2,.62,Math.sin(e)*.2-.08,1,0,-e,-.75)]));for(let e of[-1,1])for(let i of[-.2,.18])t.push(ze([[e*.2,.4,i],[e*.58,.5,i*1.4],[e*.62,0,i*1.7]],.07,Fn,ti));if(n>2)for(let e of[-1,1])t.push(ze([[e*.15,.5,.3],[e*.5,.6,.62],[e*.16,.55,.85]],.09,Fn,Rs));return Ae(t)}var zy=()=>Bo(()=>Ae([ze([[0,0,0],[.05,.3,0],[0,.6,0]],.08,"#8A4B6B","#C97B6E",!1),Z(_t(.32,"#1B9A7C","#A6F07C",14),0,.82,0,[1,1.1,1]),Z(_t(.21,"#25B08A","#C9F77F",10),.25,.62,.08),Z(_t(.2,"#1F9E7A","#B6F27C",10),-.22,.72,.1),Z(_t(.17,"#25B08A","#D8F77A",9),.05,.98,-.2),...[[.2,.92,.2],[-.12,.7,.3],[.33,.6,.2]].map(([n,t,e])=>Z(_t(.05,"#FF5E7E","#FFC2A8",5),n,t,e))])),ky=()=>Ae([ze([[0,0,0],[.02,.2,0],[0,.42,0]],.035,"#2BB36B","#7BE05A",!1),...Me(5,n=>[Z(Ye(.25,.1,"#FFFFFF","#FFFFFF"),0,.42,0,1,0,-n,-1.2)]),Z(_t(.08,"#FFC83D","#FFF2A8",6),0,.45,0)]),Vy=()=>di(6,()=>Ae([Z(Un(.16,.95,ti,Fr,6),0,0,0,1,.1,0,.12),Z(Un(.11,.6,ti,Fn,6),.2,0,.1,1,.1,0,-.4),Z(Un(.09,.45,ti,Fn,6),-.15,0,-.1,1,-.4,0,.4)])),Gy=()=>Ae([Z(_t(.28,"#8E86B8","#D6CFF0",8),0,.1,0,[1.2,.7,1]),Z(_t(.17,"#7C74A8","#C9C1E8",7),.3,.06,.1,[1,.8,1.1])]),xh=()=>Ae([[0,0,0,.8],[.85,-.1,.1,.6],[-.8,-.12,-.05,.55],[.25,-.05,.6,.42],[.35,.4,-.1,.52],[-.4,.32,.12,.5],[1.35,-.2,-.05,.36],[-1.3,-.22,.05,.34],[-.35,-.1,.5,.4]].map(([n,t,e,i])=>Z(_t(i,"#D3E4FA","#FFFFFF",11),n,t,e))),kf=()=>{let n=[],t=[];for(let i=0;i<5;i++){let s=i*1.26,r=Math.cos(s)*.05,a=Math.sin(s)*.05,l=.2+i%3*.05,o=Math.cos(s)*.1,c=Math.sin(s)*.1,h=.042,d=[r-h*Math.sin(s),0,a+h*Math.cos(s)],u=[r+h*Math.sin(s),0,a-h*Math.cos(s)],m=[r+o,l,a+c],p=[.74,.78,.7],S=[1.12,1.12,1];n.push(...d,...u,...m,...u,...d,...m),t.push(...p,...p,...S,...p,...p,...S)}let e=new dn;return e.setAttribute("position",new an(new Float32Array(n),3)),e.setAttribute("color",new an(new Float32Array(t),3)),e.setAttribute("normal",new an(new Float32Array(n.map((i,s)=>s%3===1?1:0)),3)),e},Vf=()=>cn(new to(.13,1).scale(1,.5,1),"#D9BE98","#FFF8E6"),Gf=()=>{let n=e=>Array.from({length:73},(i,s)=>{let r=s/72*gh,a=1.32+Math.cos(r*18+e)*.055;return Do(Math.cos(r)*a,Math.sin(r*18+e)*.055,Math.sin(r)*a)}),t=(e,i)=>cn(new Xs(new _s(n(e),!0),150,.062,6,!0),i,"#FFFFFF");return Ae([t(0,"#D8D8D8"),t(Math.PI,"#A8A8A8"),...Me(9,(e,i)=>[Z(Ye(.24,.08,"#B0B0B0","#FFFFFF"),Math.cos(e)*1.36,.02,Math.sin(e)*1.36,1,0,-e+(i%2?.6:-.6),-1.05)])])},Ym=(n,t)=>[[0,0,1],[1,.45,.62],[-.92,.55,.66]].slice(0,n).flatMap(([e,i,s])=>t().map(r=>Z(r,e,0,i,s))),Fs=(n,t,e,i,s,r,a,l=0,o=0)=>Me(n,c=>[Z(Ye(e,i,s,r),Math.cos(c+o)*t,l,Math.sin(c+o)*t,1,0,-(c+o),-a)]);function Hy(n){let t=1.35+n*.2,e=[xn([[.95,0],[.5,.25],[.4,t*.6],[.52,t],[0,t+.1]],"#6B4A3A","#B98A5E"),...Me(5,i=>[ze([[Math.cos(i)*.3,.25,Math.sin(i)*.3],[Math.cos(i)*1.05,.02,Math.sin(i)*1.05]],.15,"#6B4A3A")]),Z(_t(.8+n*.08,"#2F7D3C","#9ED45A"),0,t+.5,0,[1.15,.72,1.15])];return e.push(...Me(3+n*2,(i,s)=>[Z(_t(.42+n*.03,s%2?"#3E9A45":"#2A7A4A","#B4E06A"),Math.cos(i)*.72,t+.42+s%2*.22,Math.sin(i)*.72)])),e.push(...Me(2+n,i=>[Z(_t(.42,"#C98A4A","#FFE0A0",12),Math.cos(i+.4)*1.02,.62,Math.sin(i+.4)*1.02,[.26,1.15,.9],0,-(i+.4),0),Z(_t(.13,"#FFF2C9","#FFFFFF",7),Math.cos(i+.4)*1.13,.68,Math.sin(i+.4)*1.13)])),Ae(e)}function Wy(n){return Ae(Ym(n,()=>[xn([[.34,0],[.24,.4],[.2,1],[.26,1.25],[0,1.3]],"#FFE9C9","#FFF9EA"),xn([[.02,1.95],[.55,1.78],[.95,1.38],[1.02,1.12],[.8,1.16],[.22,1.24],[0,1.24]].reverse(),"#FFD9B0","#E5486B",20),...Me(7,(t,e)=>[Z(_t(.13+e%3*.03,"#FFF6E0","#FFFFFF",8),Math.cos(t)*(.5+e%2*.25),1.76-e%2*.24,Math.sin(t)*(.5+e%2*.25),[1,.55,1])]),...Me(4,t=>[Z(_t(.15,"#9CF08A","#EFFFD0",8),Math.cos(t)*.62,.16,Math.sin(t)*.62)])]))}function Xy(n){let t=[];for(let e=0;e<4+n*2;e++){let i=e*2.4,s=1.1+e%3*.18+n*.08,r=1+e%2*.5+n*.08,a=[[0,.1,0],[Math.cos(i)*s*.45,r,Math.sin(i)*s*.45],[Math.cos(i)*s,r*.72,Math.sin(i)*s]];t.push(ze(a,.07,"#3C8FB8","#BFF4FF"));for(let l of[-1,1])for(let o of[.35,.55,.75,.92]){let c=Math.cos(i)*s*o,h=Math.sin(i)*s*o,d=r*(o<.5?o*1.9:1.02-(o-.5)*.5);t.push(Z(Ye(.42*(1.2-o*.75),.085,"#3FA6D0","#EFFFFF"),c,d,h,1,0,-i+l*1.1,-1.5))}}return t.push(...Me(4+n,e=>[Z(cn(new xr(.2),"#8FE3FF","#FFFFFF"),Math.cos(e)*.45,.55+n*.08,Math.sin(e)*.45,[.7,1.8,.7])]),Z(cn(new xr(.3+n*.04),"#A8EFFF","#FFFFFF"),0,1.55+n*.1,0,[.8,1.7,.8])),Ae(t)}function Yy(n){let t=[Z(_t(.72,"#4C8F3B","#A9D95B"),0,.5,0,[1.1,.72,1.1]),...Fs(6,.55,.85,.3,"#2E7A43","#9EE06A",1.15),ze([[0,.6,-.1],[-.25,1.4,-.35],[.05,2.15,-.1],[.62,2.35,.25]],.24,"#4C8F3B","#C2EC6B",!1)];t.push(Z(xn([[.1,0],[.42,.15],[.55,.55],[.48,.62],[.3,.3],[0,.22]],"#B4532E","#FFB45C",14),.62,2.2,.25,1,.2,0,-.5),Z(_t(.36+n*.03,"#7A3FA8","#F08AD8",12),.85,2.62,.32));for(let e=0;e<n*2;e++){let i=.6+e*.95;t.push(Z(_t(.22+n*.02,"#7A3FA8","#F08AD8",10),Math.cos(i)*1.05,.24,Math.sin(i)*1.05))}return Ae(t)}function qy(n){let t=[xn([[.7,0],[.38,.2],[.28,.5],[0,.55]],"#2E7A43","#6BC45A")];for(let e=0;e<2+n;e++){let i=e/(2+n)*gh,s=[];for(let a=0;a<=8;a++){let l=i+a*.75,o=.62-a*.045;s.push([Math.cos(l)*o,.1+a*(.22+n*.03),Math.sin(l)*o])}t.push(ze(s,.13,"#1E8F5E","#D8F77A"));for(let a of[2,4,6])t.push(Z(Ye(.6,.22,"#22A06B","#E6FF8F"),...s[a],1,0,-(i+a*.75),-.9));let r=s[8];t.push(Z(_t(.15,"#FF8A2B","#FFE45C",8),...r))}return t.push(Z(Ye(.95,.3,"#5CD6FF","#EAFBFF"),.1,2+n*.25,0,1,0,0,-.8),Z(Ye(.95,.3,"#5CD6FF","#EAFBFF"),-.1,2+n*.25,0,1,0,0,.8)),Ae(t)}function Zy(n){let t=[xn([[1.05,0],[.85,.3],[.5,.85],[.42,1.05],[.3,.9]],"#4B3A45","#8A6470",12),Z(_t(.36,"#FF6A1F","#FFE45C",10),0,.95,0,[1,.5,1]),...Me(4,e=>[ze([[Math.cos(e)*.4,.95,Math.sin(e)*.4],[Math.cos(e)*.72,.55,Math.sin(e)*.72],[Math.cos(e)*1.02,.06,Math.sin(e)*1.02]],.09,"#FF7A1F","#FFD45E",!1)])];return t.push(ze([[0,.9,0],[.08,1.35,0],[0,1.75,0]],.13,"#B5342E","#FF8A4C",!1),...Fs(7+n,.1,.75+n*.08,.24,"#E2402B","#FFD45E",.85,1.72),...Fs(6,.06,.55+n*.06,.18,"#FF8A2B","#FFF2A8",.35,1.8),Z(_t(.2,"#FFE45C","#FFFFFF",10),0,1.95+n*.05,0)),n>1&&t.push(...Me(n+1,e=>[Z(_t(.24,"#3A2B35","#7A5560",8),Math.cos(e+1)*1.1,.14,Math.sin(e+1)*1.1),Z(_t(.1,"#FF8A2B","#FFE45C",6),Math.cos(e+1)*1.1,.36,Math.sin(e+1)*1.1)])),Ae(t)}function Jy(n){let t=[...Fs(8,.5,.95,.42,"#148F7C","#8FEAC0",1.42,.06),ze([[0,0,0],[0,.5,0],[0,.85,0]],.16,"#148F7C","#7BE05A",!1)];for(let e=0;e<2+n;e++)t.push(...Fs(9-e,.16,1.05-e*.13,.27,["#F08A0C","#FFA51E","#FFC02E","#FFD648","#FFE98A"][e],["#FFC93E","#FFD85A","#FFE680","#FFF0A8","#FFFBE0"][e],1.12-e*.24,.85+e*.05,e*.35));return t.push(Z(_t(.24+n*.03,"#FF8A4C","#FFF2A8",12),0,1.15+n*.06,0)),t.push(...Me(n*2,e=>[Z(_t(.13,"#FFC83D","#FFF6C9",8),Math.cos(e+.3)*1.15,.55+Math.sin(e*2)*.15,Math.sin(e+.3)*1.15)])),Ae(t)}function $y(n){let t=[...Fs(7,.35,.85,.3,"#1F7F4C","#8FE06A",1.2)],e=(i,s,r,a,l)=>{let o=[Z(xn([[0,-.5],[.4,-.42],[.62,-.12],[.6,.02],[.45,-.08],[0,-.3]],"#2BA05A","#B4EC6A",16),0,0,0),Z(xn([[0,.55],[.4,.46],[.62,.2],[.6,.06],[.45,.16],[0,.36]].reverse(),"#D8325E","#FF8AA8",16),-.12,.16,0,1,0,0,.5),...Me(9,c=>Math.cos(c)>-.6?[Z(Un(.07,.26,"#FFFFFF","#FFF6E0",6),Math.cos(c)*.55,-.02,Math.sin(c)*.55)]:[]),Z(Ye(.75,.16,"#FF5E8E","#FFC2D8"),.1,-.05,0,1,0,0,-1.35)];t.push(ze([[0,0,0],[i*.3-.3,r*.5,s*.5],[i,r-.35*a,s]],.16*a,"#1F7F4C","#8FE06A",!1)),o.forEach(c=>t.push(Z(c,i,r,s,a,0,l,0)))};return e(0,0,1.7+n*.1,.95+n*.05,-.9),n>1&&e(.8,.5,1.05,.6,-.3),n>2&&e(-.8,.5,1.15,.62,-2.4),Ae(t)}function Ky(n){return Ae(Ym(n,()=>[Z(_t(.8,"#1E7F55","#8FE07A",20),0,.82,0,[1,1.08,1]),...Array.from({length:26},(t,e)=>{let i=1-2*(e+.5)/26,s=Math.sqrt(1-i*i),r=e*2.4;return i<-.65?null:Z(Un(.05,.3,"#FFF2C9","#FF7A33",5),Math.cos(r)*s*.78,.82+i*.84,Math.sin(r)*s*.78,1,0,-r,-Math.acos(i))}).filter(Boolean),ze([[0,1.6,0],[.1,1.85,0],[.3,1.98,0]],.06,"#7A5236","#C99A5E",!1),Z(_t(.15,"#FF6A1F","#FFF2A8",8),.33,2.02,0),...Fs(6,.06,.32,.12,"#FF5E8E","#FFD0B0",.95,1.62)]))}function jy(n){let t=e=>{let i=[ze([[0,0,0],[.08,.8,.04],[0,1.65,0]],.08,"#3E9A45","#B4E06A",!1),...Fs(6,.12,.85,.2,"#2E8F4A","#A5E86A",1.2),Z(_t(.2,"#C99A5E","#FFE9B0",10),0,1.7,0)];for(let s=0;s<34;s++){let r=1-2*(s+.5)/34,a=Math.sqrt(1-r*r),l=s*2.4;i.push(Z(Un(.02,e*.9,"#FFFFFF","#FFFFFF",4),0,1.7,0,1,0,-l,-Math.acos(r)),Z(_t(.085,"#E8F6FF","#FFFFFF",6),Math.cos(l)*a*e,1.7+r*e,Math.sin(l)*a*e))}return i};return Ae([...t(.72),...n>1?t(.6).map(e=>Z(e,1,0,.4,.62)):[],...n>2?t(.6).map(e=>Z(e,-.9,0,.5,.68)):[]])}function Qy(n){let t=(r,a,l,o)=>cn(Lo(new Hs(a,a*.8,r,6).translate(0,r/2,0)).toNonIndexed(),l,o),e=(r,a,l,o)=>cn(new xs(a,r,6).translate(0,r/2,0),l,o),i=(r,a,l,o,c,h)=>[Z(t(l,o,"#7A4DE0","#8FD8FF"),r,0,a,1,c,0,h),Z(e(o*1.5,o,"#8FD8FF","#FFFFFF").translate(0,l,0),r,0,a,1,c,0,h)],s=[...i(0,0,1.6+n*.15,.36,0,0),...Me(4+n,(r,a)=>i(Math.cos(r)*.45,Math.sin(r)*.45,.75+a%3*.28,.2,Math.sin(r)*.42,-Math.cos(r)*.42)),...Fs(7,.6,.7,.24,"#159179","#B6F27C",1.2)];return Ae(s)}function tM(n){let t=[xn([[1.2,0],[.6,.3],[.46,1],[.62,1.6],[0,1.7]],"#7A4A2E","#D9A066"),Z(_t(.2,"#4A1740"),.16,.85,.48,[.8,1.2,.4]),Z(_t(.2,"#4A1740"),-.2,.85,.47,[.8,1.2,.4]),...Me(5,e=>[ze([[Math.cos(e)*.35,1.2,Math.sin(e)*.35],[Math.cos(e)*1.05,1.6,Math.sin(e)*1.05],[Math.cos(e)*1.3,2.2,Math.sin(e)*1.3]],.15,"#7A4A2E","#C99A5E")])];return t.push(Z(_t(1,"#D85A8E","#FFD0E0"),0,2.4,0,[1.05,.8,1.05]),...Me(6+n*2,(e,i)=>[Z(_t(.46,i%2?"#F07AA8":"#E0608F","#FFE3EC"),Math.cos(e)*(.95+n*.05),2.2+i%3*.24,Math.sin(e)*(.95+n*.05))]),...Me(3+n*2,e=>[Z(_t(.17,"#FFC83D","#FFF6C9",8),Math.cos(e)*1.35,1.75+Math.sin(e*3)*.2,Math.sin(e)*1.35)])),Ae(t)}Object.assign(es[1],{roble:Hy,hongo:Wy,helecho:Xy,catapulta:Yy,liana:qy,magma:Zy,loto:Jy,carnivora:$y,bomba:Ky,diente:jy,prisma:Qy,madre:tM});var qm=(n,t)=>{let e=n.attributes.color,i=new Kt;for(let s=0;s<e.count;s++)i.setRGB(e.getX(s),e.getY(s),e.getZ(s)),t(i),e.setXYZ(s,i.r,i.g,i.b);return n},Gm=[ti,"#8A3422",Fn,Fr,Rs].map(n=>new Kt(n)),Oo=n=>qm(n,t=>{let e=Math.min(.999,Math.sqrt(.3*t.r+.55*t.g+.15*t.b))*4,i=Math.floor(e);t.copy(Gm[i]).lerp(Gm[Math.min(4,i+1)],e-i)}),Hm=[new Kt("#1746B8"),new Kt("#A6E6FF")],_h=n=>qm(n,t=>{t.g>t.r*1.05&&t.g>t.b*.7&&t.copy(Hm[0]).lerp(Hm[1],Math.min(1,Math.pow(.25*t.r+.65*t.g+.1*t.b,.55)*1.1))}),Hf=(n,t,e)=>n===3?_h(es[1][t](e)):es[n][t]?n===2?di(6,()=>es[2][t](e)):es[n][t](e):Oo(di(6,()=>es[1][t](e))),Wf=(n,t,e,i,s=0)=>n===1?Uo(t,e,s):n===3?_h(Uo(t,e,s)):i||s?Oo(Bo(()=>di(6,()=>_a(t,e,s)))):Xm(t);function eM(n,t){let e=[],r=()=>{for(let l=0;l<26;l++){let o=l/26*gh,c=.55+n*.16+l%2*.08;n===1?e.push(Z(xn([[.17,0],[.15,c*.8],[0,c+.16]],"#7A4A2E","#E0B070",8),Math.cos(o)*1.62,0,Math.sin(o)*1.62,1,0,l)):(e.push(...[0,1,2].slice(0,n).map(h=>Z(cn(new Ci(.4,.27,.28,2,2,2),["#7F8AA0","#949FB5","#6E7890"][(l+h)%3],"#E4EAF5"),Math.cos(o+h%2*.12)*1.62,.14+h*.27,Math.sin(o+h%2*.12)*1.62,1,0,-o-h%2*.12+Math.PI/2))),l%2&&e.push(Z(cn(new Ci(.22,.2,.28),"#A9B4C9","#F4F8FF"),Math.cos(o)*1.62,.1+n*.27,Math.sin(o)*1.62,1,0,-o+Math.PI/2)),n===3&&e.push(Z(Un(.075,.42,"#C2480F","#FFD45E",6),Math.cos(o)*1.7600000000000002,.34,Math.sin(o)*1.7600000000000002,1,0,-o,-1.2)))}if(n===1)for(let l of[.24,.5])e.push(Z(cn(new Ri(1.62,.045,6,48).rotateX(Math.PI/2),"#C99A5E","#FFE0A0"),0,l,0))};t===2?di(6,r):r();let a=Ae(e);return t===2?Oo(a):a}function nM(n,t){let e=[],i=()=>Me(n,r=>{let a=r+.9,l=Math.cos(a)*1.68,o=Math.sin(a)*1.68;return e.push(Z(xn([[.34,0],[.24,.2],[.2,.95],[.32,1.15],[.34,1.32],[.24,1.28],[0,1.2]],"#7F8AA0","#EEF3FB",14),l,0,o),...Me(6,c=>[Z(Ye(.42,.15,"#7C4DE0","#E59BFF"),l+Math.cos(c)*.07,1.3,o+Math.sin(c)*.07,1,0,-c,-.7)]),Z(di(0,()=>_t(.16,"#FFE45C","#FFFFFF",10)),l,1.52,o)),[]});t===2?di(6,i):i();let s=Ae(e);return t===2?Oo(s):t===3?_h(s):s}var Qn=n=>()=>Bo(n),mh=(n,t,e)=>ze([[0,0,0],[.04,n*.5,0],[0,n,0]],.08,t,e,!1),Xf={pino:Qn(()=>Ae([mh(.4,"#7A4A3A","#A56B4E"),...[0,1,2].map(n=>Z(Un(.42-n*.1,.5,"#2E7A5E","#F4FCFF",7),0,.28+n*.27,0))])),hielo:Qn(()=>Ae([[0,0,.9,0],[.2,.1,.6,-.35],[-.18,-.08,.5,.4]].map(([n,t,e,i])=>Z(cn(new xs(.15,e,5).translate(0,e/2,0),"#6FC6EE","#FFFFFF"),n,0,t,1,0,0,i)))),seco:Qn(()=>Ae([mh(.85,"#3A2430","#6B4450"),...[[.3,.75,.5],[-.3,.95,-.4],[.1,1.1,.1]].map(([n,t,e])=>ze([[0,.45,0],[n*.6,t*.75,e*.4],[n,t,e*.6]],.05,"#4A2E3A","#8A5A5E")),Z(_t(.07,"#FF8A2B","#FFE45C",6),.3,.77,.3)])),brasa:Qn(()=>Ae([Z(_t(.28,"#2E1E28","#6B4450",7),0,.1,0,[1.2,.7,1]),Z(_t(.13,"#FF6A1F","#FFD45E",6),.06,.26,.06),Z(_t(.16,"#3A2430","#7A5058",7),.3,.06,.1)])),cactus:Qn(()=>Ae([Z(_t(.2,"#2E8F5E","#A5E07A",9),0,.45,0,[1,2.3,1]),ze([[.12,.4,0],[.42,.42,0],[.44,.8,0]],.1,"#2E8F5E","#A5E07A",!1),ze([[-.12,.55,0],[-.36,.58,0],[-.38,.86,0]],.09,"#2E8F5E","#A5E07A",!1),Z(_t(.09,"#FF5E8E","#FFD0B0",6),0,.92,0)])),arenisca:Qn(()=>Ae([Z(_t(.32,"#B5743E","#FFD79A",7),0,.1,0,[1.3,.55,.9]),Z(_t(.2,"#C98A4E","#FFE3B0",7),.02,.32,0,[1.2,.55,.9])])),volcan:Qn(()=>Ae([xn([[.55,0],[.36,.3],[.18,.66],[.12,.56]],"#33202A","#7A4A4E",9),Z(_t(.13,"#FF6A1F","#FFE45C",7),0,.6,0,[1,.6,1]),ze([[.13,.6,0],[.3,.34,.04],[.5,.03,.05]],.05,"#FF7A1F","#FFD45E",!1)])),seta:Qn(()=>Ae([mh(.6,"#E8DCC0","#FFF9EA"),Z(_t(.36,"#6B3FA8","#D88AF0",12),0,.62,0,[1,.6,1]),Z(_t(.07,"#C9FF7A","#F4FFD0",6),.16,.8,.12),Z(_t(.06,"#C9FF7A","#F4FFD0",6),-.14,.8,.14),Z(_t(.18,"#8A5AC0","#E8A0FF",8),.34,.22,0,[1,.6,1])])),bulbo:Qn(()=>Ae([Z(_t(.2,"#5E9A2E","#D8F77A",9),0,.16,0),Z(_t(.13,"#7AB53E","#E8FF9A",8),.25,.1,.08),Z(_t(.09,"#5E9A2E","#D8F77A",7),-.2,.08,.1)])),crater:Qn(()=>Ae([cn(new Ri(.34,.12,6,12).rotateX(Math.PI/2),"#5E5470","#B8AECB"),Z(_t(.2,"#8A5AC0","#FFB0E0",7),0,.02,0,[1.2,.5,1.2])])),meteoro:Qn(()=>Ae([Z(_t(.3,"#4E4458","#A89AB8",6),0,.2,0,[1.1,.9,1]),Z(_t(.12,"#FF8A2B","#FFE45C",6),.14,.32,.14)])),pluma:Qn(()=>Ae([mh(.75,"#A5743E","#E0B070"),...[0,1,2,3,4].map(n=>Z(Ye(.6,.13,"#4FC08A","#F0FFB0"),0,.7,0,1,0,n*.25-.5,-.9-n*.12))])),cristal:Qn(()=>Ae([[0,0,.95,0,"#B06AF0"],[.2,.08,.6,-.45,"#5EC8FF"],[-.2,-.05,.55,.5,"#FF8AD8"]].map(([n,t,e,i,s])=>Z(cn(new xr(.18).scale(1,e*2.6,1).translate(0,e*.42,0),s,"#FFFFFF"),n,0,t,1,0,0,i)))),farol:Qn(()=>Ae([ze([[0,0,0],[.05,.6,0],[.3,.85,0],[.4,.7,0]],.05,"#2E3A6B","#6B7AC0",!1),Z(_t(.15,"#8FF0FF","#FFFFFF",9),.41,.58,0,[1,1.2,1])]))},vh=()=>{let n=cn(new Ws(1,1),"#5E5068","#C9B8D0"),t=n.attributes.position;for(let e=0;e<t.count;e++){let i=.82+.3*Math.abs(Math.sin(t.getX(e)*5+t.getY(e)*7+t.getZ(e)*3));t.setXYZ(e,t.getX(e)*i,t.getY(e)*i,t.getZ(e)*i)}return n.computeVertexNormals(),n};var tn=8,ya=Math.PI*2,Mh=[{cielo:["#8FE9D2","#1D7F97"],suelo:"#C9B6E4",vivo:["#4CC97A","#B9EE6B"],agua:"#36B6D9",luz:"#FFF1D0",deco:["canto","arbolito"]},{cielo:["#9FC6DC","#2E4F73"],suelo:"#9FB0C9",vivo:["#2FB58A","#A5EE8E"],agua:"#3F86D8",luz:"#DCEBFF",deco:["canto","arbolito"],aire:["lluvia","#DFF3FF",1.5,5]},{cielo:["#FFB46B","#A62A2E"],suelo:"#B87A66",vivo:["#4CBF6E","#D2EE62"],agua:"#F0672E",luz:"#FFD9A8",deco:["brasa","seco"],aire:["sube","#FFC24A",.35,7]},{cielo:["#EAF9FF","#5E9FD6"],suelo:"#E9F3FB",vivo:["#36B79A","#B4F0B0"],agua:"#7FD0F2",luz:"#F4FBFF",deco:["hielo","pino"],aire:["nieve","#FFFFFF",.22,8]},{cielo:["#6F68BE","#17133C"],suelo:"#8583B5",vivo:["#2FC4A0","#92F0A0"],agua:"#4668D8",luz:"#E3E0FF",deco:["canto","arbolito"],aire:["lluvia","#B9B4F5",1.9,4]},{cielo:["#FFE3A3","#D0863A"],suelo:"#EFC487",vivo:["#57B96A","#D2EE62"],agua:"#2FB5B0",luz:"#FFF0C0",deco:["arenisca","cactus"],aire:["arena","#FFE0A0",.8,5]},{cielo:["#FF8A5E","#4A1420"],suelo:"#5E4650",vivo:["#3FB56E","#C2F070"],agua:"#FF5A1F",brilla:"#C23A0A",luz:"#FFC9A0",deco:["brasa","volcan"],aire:["sube","#FF9A3A",.5,8]},{cielo:["#C9E88A","#3F6B3A"],suelo:"#9C8FB0",vivo:["#2FA98A","#A5EE8E"],agua:"#8FBF2E",luz:"#F4FFD0",deco:["bulbo","seta"],aire:["flota","#E4FF9A",.1,11]},{cielo:["#B08AD0","#1E1436"],suelo:"#8C7FA0",vivo:["#45C980","#C2F070"],agua:"#5A48A8",luz:"#FFE0D0",deco:["crater","meteoro"],anillo:!0,aire:["flota","#FFFFFF",.05,4]},{cielo:["#D8F4FF","#4FA8C9"],suelo:"#DCC9A8",vivo:["#4CC07A","#D8F56B"],agua:"#5FD0E0",luz:"#FFFBE8",deco:["arenisca","pluma"],aire:["viento","#FFFFFF",1.1,5]},{cielo:["#F7C9FF","#6B4FC0"],suelo:"#C9B0F0",vivo:["#2FC4A8","#B0F5C0"],agua:"#B07AF0",luz:"#FFF0FF",deco:["cristal","cristal"],aire:["flota","#FFFFFF",.07,9]},{cielo:["#5E6BC0","#0E1030"],suelo:"#6F78B0",vivo:["#28B59A","#7FE8B0"],agua:"#2E3F9E",luz:"#C9D4FF",deco:["canto","farol"],eclipse:!0,aire:["flota","#9FF0FF",.08,9]},{cielo:["#F0604E","#2A0A1E"],suelo:"#7A5560",vivo:["#45C980","#C2F070"],agua:"#A82E3A",brilla:"#5E0E14",luz:"#FFC9B0",deco:["brasa","seco"],anillo:!0,eclipse:!0,aire:["sube","#FF7A4A",.4,7]}],ir=[["#F4EFFF"],["#B9F27C","#FFF2A8"],["#FF8A2B","#FFD45E"],["#8FD8FF","#E0F4FF"]],Gn=n=>new V(n[0],n[1],n[2]),Is=new V(0,1,0),Zn=new Mn,ns=new Ne,sn=new V,nr=new V,Ma=new Kt,Yf={value:1},Jm={value:0},iM=`
float rP=.5;if(uD>.5){float px=length(fwidth(vO)),fd=smoothstep(.07,.018,px),k=vT.x,u=vT.y,v=vT.z;vec3 C=diffuseColor.rgb;vec2 q=vec2(cos(u*6.2832),sin(u*6.2832));
if(k<.5){rP=.08;dN=.5;}
else if(k<1.5){float x=abs(q.x)*sin(v*3.1416),me=smoothstep(.13,.02,x),f=abs(fract(v*6.5-x*1.5)-.5),ve=smoothstep(.13,.02,f)*smoothstep(.95,.3,x)*smoothstep(.04,.16,v);C*=1.+fd*(.3*me+.2*ve-.16*smoothstep(.45,.95,x))+(v-.4)*.22;dN=mix(.5,dN*.3+me*.4+ve*.28,fd);rP=.36+.2*ve;}
else if(k<2.5){float a=n3(vec3(q*4.5,v*3.)),b=n3(vec3(q*10.,v*7.+3.)),s=1.-abs(2.*a-1.),g=smoothstep(.72,1.,s);C*=1.+fd*((b-.5)*.34-g*.36);dN=mix(.5,b*.5-g*.8,fd);rP=.72;}
else if(k<3.5){float a=n3(vO*13.),p=smoothstep(.64,.76,a),g=.5+.5*sin(u*62.8);C*=1.+fd*(p*.2-(1.-g)*.07);C=mix(C,C*C*1.25,fd*.3*smoothstep(.55,.2,n3(vO*3.+4.)));dN=mix(.5,dN*.45+p*.14+g*.1,fd);rP=.38;}
else if(k<4.5){float l=v*4.+n3(vec3(q*3.,v*4.))*1.6,a=n3(vec3(q*13.,l)),b=n3(vec3(q*24.,l*1.7+9.)),h=a*.6+b*.4,m=smoothstep(.56,.68,n3(vO*5.5+2.));C*=1.+fd*(h-.48)*1.05;C=mix(C,C*vec3(.62,.82,.72),m*.5);C+=fd*smoothstep(.62,.85,h)*.07;dN=mix(.5,h*1.3,fd);rP=.8;}
else if(k<5.5){float a=.5+.5*sin(v*46.+n3(vO*9.)*3.);C*=1.+fd*(a-.5)*.3;dN=mix(.5,a,fd);rP=.4;}
else{float a=n3(vO*4.2),b=n3(vO*15.),g=smoothstep(.05,.0,abs(a-.5));C*=1.+fd*((b-.5)*.8-.12);C=mix(C,vec3(.95,.36,.06),fd*smoothstep(.62,.8,n3(vO*7.+5.))*.35);C=mix(C,vec3(.05,.015,.012),g*fd*.8);dN=mix(.5,b*.6-g*.7,fd);rP=mix(.42,.85,b);}
diffuseColor.rgb=C;}`,zo=(n,{esc:t=6,mancha:e=.3,relieve:i=.05,borde:s=.35,fibra:r=1,onda:a=0,piel:l=!1})=>(n.onBeforeCompile=o=>{o.uniforms.uD=Yf,o.uniforms.uT=Jm,o.vertexShader=(l?`attribute vec3 aT;varying vec3 vT;
`:"")+`varying vec3 vO;
`+o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vO=position;`+(l?"vT=aT;":"")),o.fragmentShader=`${l?"varying vec3 vT;":""}varying vec3 vO;uniform float uD,uT;float h3(vec3 p){p=fract(p*.3183+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float n3(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}
`+o.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
float dN=.5;if(uD>.5){vec3 pp=vO*${t.toFixed(2)}*vec3(1.,${(1/r).toFixed(3)},1.)${a?"+vec3(uT*.35,uT*.2,-uT*.28)":""};dN=n3(pp)*.62+n3(pp*2.7+7.)*.38;diffuseColor.rgb*=1.+(dN-.5)*${e.toFixed(2)}*2.;}${l?iM:""}`).replace("#include <roughnessmap_fragment>","#include <roughnessmap_fragment>"+(l?`
if(uD>.5)roughnessFactor=rP;`:"")).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
if(uD>.5){vec3 dx=dFdx(-vViewPosition),dy=dFdy(-vViewPosition);float hx=dFdx(dN),hy=dFdy(dN);vec3 r1=cross(dy,normal),r2=cross(normal,dx);float dt=dot(dx,r1);normal=normalize(abs(dt)*normal-${i.toFixed(3)}*sign(dt)*(hx*r1+hy*r2));}`).replace("#include <opaque_fragment>",`outgoingLight+=(diffuseColor.rgb*.75+.12)*pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),3.)*${s.toFixed(2)};
#include <opaque_fragment>`)},n.customProgramCacheKey=()=>[t,e,i,s,r,a,l].join(),n),Zm=(n,t,e)=>Math.sin(n*1.7+t*2.3)+Math.sin(t*3.1-e*1.9+1.3)*.8+Math.sin(e*2.7+n*3.7+.6)*.6+Math.sin((n+t+e)*6.1)*.25,yh=class{constructor(t){this.r=new la({canvas:t,antialias:!0,powerPreference:"high-performance"}),this.r.toneMapping=br,this.r.toneMappingExposure=1.02,this.r.shadowMap.enabled=!0,this.r.shadowMap.type=vr,this.esc=new ds,this.cam=new wn(32,1,1,200),this.dist=41,this.distMeta=41,this.g=new Gi,this.esc.add(this.g),this.hem=new Js("#FFFFFF","#6A4FB0",1.35),this.sol=new $s("#FFF1D0",3.1),this.sol.position.set(-9,15,17),this.sol.castShadow=!0;let e=this.sol.shadow;e.mapSize.set(1024,1024),e.camera.left=e.camera.bottom=-11.4,e.camera.right=e.camera.top=11.4,e.camera.near=5,e.camera.far=42,e.bias=-.002,e.normalBias=.05,this.esc.add(this.hem,this.sol),this.giro=new Mn,this.vel=[0,0],this.metaGiro=null,this.t=0,this.temblor=0,this.alza=3.1,this.pr=Math.min(2,devicePixelRatio||1),this.nivel=2,this.ojo=new V(0,0,1),this.seVe=[],this.mat=zo(new oi({vertexColors:!0,roughness:.5,metalness:0,envMapIntensity:.55}),{esc:7,mancha:.17,relieve:.028,borde:.55,fibra:2.2,piel:!0});{let i=new ds,s=new vi(5,24,16),r=s.attributes.position,a=new Float32Array(r.count*3),l=new Kt("#FFFFFF"),o=new Kt("#3E5E7A"),c=new Kt;for(let d=0;d<r.count;d++){let u=r.getY(d)/5;c.copy(o).lerp(l,Math.max(0,Math.min(1,u*.7+.4))),u>.75&&c.multiplyScalar(2.2),a.set([c.r,c.g,c.b],d*3)}s.setAttribute("color",new an(a,3)),i.add(new De(s,new xi({vertexColors:!0,side:Cn})));let h=new oa(this.r);this.esc.environment=h.fromScene(i,.02).texture,this.esc.environmentIntensity=.55,h.dispose(),s.dispose()}this.cache={},this.vc=new V,this.fondo(),this.particulas()}fondo(){this.fondoM=new Kn({depthWrite:!1,depthTest:!1,uniforms:{a:{value:new Kt},b:{value:new Kt},t:{value:0},asp:{value:1},o:{value:0},l:{value:0},e:{value:0}},vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,1.,1.);}",fragmentShader:`varying vec2 u;uniform vec3 a,b;uniform float t,asp,o,l,e;float h(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5);}void main(){vec2 p=(u-vec2(.5,.55))*vec2(asp,1.);float d=length(p);vec3 c=mix(a,b,smoothstep(.12,.72,d));c+=(a-b)*.10*sin(p.x*7.+sin(p.y*5.+t*.1)*2.)*smoothstep(.2,.6,d);vec2 g=u*vec2(asp,1.)*26.;vec2 i=floor(g);float r=h(i);vec2 q=fract(g)-.5-(vec2(h(i+3.),h(i+7.))-.5)*.6;float s=step(.9,r)*smoothstep(.09*r,.0,length(q))*(.55+.45*sin(t*1.5+r*60.));c+=s*.8*smoothstep(.25,.5,d);c*=1.-o;c+=l;vec2 k=p-vec2(-.15,.2);float dk=length(k);c=mix(c,vec3(1.,.72,.35),e*smoothstep(.12,.05,dk)*.9);c=mix(c,vec3(.02,.02,.06),e*smoothstep(.053,.049,dk));gl_FragColor=vec4(c,1.);
#include <colorspace_fragment>
}`});let t=new De(new _r(2,2),this.fondoM);t.frustumCulled=!1,t.renderOrder=-10,this.esc.add(t),this.atmM=new Kn({transparent:!0,depthWrite:!1,side:Cn,blending:lo,uniforms:{c:{value:new Kt("#fff")}},vertexShader:"varying vec3 n,v;void main(){n=normalize(normalMatrix*normal);vec4 p=modelViewMatrix*vec4(position,1.);v=normalize(-p.xyz);gl_Position=projectionMatrix*p;}",fragmentShader:"varying vec3 n,v;uniform vec3 c;void main(){float f=pow(clamp(-dot(n,v)*1.9,0.,1.),2.2);gl_FragColor=vec4(c*f*.42,f);}"}),this.esc.add(new De(new vi(tn*1.23,48,32),this.atmM))}particulas(){this.maxP=260,this.pm=new Yi(new vi(.12,6,5),new xi({toneMapped:!1}),this.maxP),this.pm.frustumCulled=!1,this.ps=[],this.pm.count=0,this.pm.setColorAt(0,Ma.set("#fff")),this.g.add(this.pm),this.ondas=[]}altura(t){return this.hAt(t[0],t[1],t[2])}hAt(t,e,i){let s=this.fase,r=Zm(t*1.5+s,e*1.5-s,i*1.5+s*.5)*.17,a=9;for(let o of this.N){let c=(t-o[0])**2+(e-o[1])**2+(i-o[2])**2;c<a&&(a=c)}let l=Math.min(1,Math.sqrt(a)*tn/2.52);return tn+r*l*l+.08}cargar(t){if(this.sucio){this.sucio=!1;for(let p in this.cache)this.cache[p].dispose();this.cache={},this.gAro=null}if(this.marcas=[],this.aire=null,this.planeta){this.aire=null,this.marcas=[];for(let p of this.propios)this.g.remove(p),p.geometry&&!p.userData.comp&&p.geometry.dispose(),p.isInstancedMesh&&p.dispose()}this.propios=[];let e=this.pal=Mh[t.pl.amb],i=p=>(this.g.add(p),this.propios.push(p),p);this.fondoM.uniforms.a.value.set(e.cielo[0]),this.fondoM.uniforms.b.value.set(e.cielo[1]),this.atmM.uniforms.c.value.set(e.cielo[0]),this.sol.color.set(e.luz),this.N=t.nodos.map(p=>p.p),this.fase=(t.pl.num||t.pl.amb)*2.7+1,this.S=t,this.vis=t.nodos.map(()=>({})),this.ondas.forEach(p=>this.g.remove(p.m)),this.ondas=[],this.ps=[];let s=new Ws(1,38);s.deleteAttribute("uv"),s.deleteAttribute("normal"),s=Lo(s,1e-5);let r=s.attributes.position,a=r.count;this.dir=new Float32Array(r.array),this.pes=new Float32Array(a*3),this.idx=new Uint8Array(a*3),this.tono=new Float32Array(a),this.orilla=new Float32Array(a);for(let p=0;p<a;p++){let S=r.getX(p),g=r.getY(p),x=r.getZ(p),M=this.hAt(S,g,x),F=this.N.map((E,v)=>[S*E[0]+g*E[1]+x*E[2],v]).sort((E,v)=>v[0]-E[0]).slice(0,3),w=0,P=F.map(E=>{let v=Math.exp((E[0]-F[0][0])*38);return w+=v,v});for(let E=0;E<3;E++)this.pes[p*3+E]=P[E]/w,this.idx[p*3+E]=F[E][1];this.tono[p]=Math.max(0,Math.min(1,.5+(M-tn-.08)*1.6+Zm(S*5,g*5,x*5)*.1)),this.orilla[p]=Math.max(0,1-Math.abs(M-(tn-.07))/.075),r.setXYZ(p,S*M,g*M,x*M)}s.setAttribute("color",new an(new Float32Array(a*3),3)),s.computeVertexNormals(),this.planeta=i(new De(s,this.mSuelo||(this.mSuelo=zo(new oi({vertexColors:!0,roughness:.88,envMapIntensity:.4}),{esc:5.5,mancha:.26,relieve:.05,borde:.18})))),this.planeta.receiveShadow=!0,i(new De(new vi(tn-.1,64,44),this.mAgua||(this.mAgua=zo(new oi({roughness:.1,metalness:.1,transparent:!0,opacity:.9}),{esc:3.2,mancha:.14,relieve:.05,borde:.6,onda:1})))),this.mAgua.color.set(e.agua),this.mAgua.emissive.set(e.brilla||"#000000"),this.dueno=t.nodos.map(p=>[0,1,2,3].map(S=>p.d===S?1:0)),this.pintar();let l=[];t.nodos.forEach((p,S)=>p.v.forEach(g=>{if(g<S)return;let x=Gn(p.p),M=Gn(t.nodos[g].p),F=Math.max(3,Math.round(Qi(p.p,t.nodos[g].p)*12));for(let w=2;w<F-1;w++){let P=x.clone().lerp(M,w/F).normalize();l.push(P)}}));let o=i(new Yi(Vf(),this.mat,l.length));l.forEach((p,S)=>o.setMatrixAt(S,ns.compose(sn.copy(p).multiplyScalar(this.altura([p.x,p.y,p.z])),Zn.setFromUnitVectors(Is,p).multiply(new Mn().setFromAxisAngle(Is,S*2.1)),nr.set(.8+S*7%5*.11,1,.8+S*3%4*.12)))),o.receiveShadow=!0,this.nodo=t.nodos.map((p,S)=>{let g=new Gi,x=Gn(p.p);g.position.copy(x).multiplyScalar(tn+.06),g.quaternion.setFromUnitVectors(Is,x),g.rotateY(S*1.3),i(g);let M=new De(this.gAro||(this.gAro=Gf()),zo(new oi({vertexColors:!0,roughness:.5}),{esc:9,mancha:.2,relieve:.02,borde:.4})),F=new De(this.gDis||(this.gDis=new Hs(1.3,1.42,.1,36)),zo(new oi({roughness:.85}),{esc:8,mancha:.3,relieve:.045,borde:.1}));return M.position.y=.08,F.receiveShadow=!0,g.add(M,F),{o:g,aro:M,dis:F,e:null,clave:"",esc:1,dir:x}});let c=[],h=a,d=7,u=()=>(d=d*16807%2147483647)/2147483647;for(let p=0;p<520;p++){let S=1-2*u(),g=u()*ya,x=Math.sqrt(1-S*S),M=[Math.cos(g)*x,S,Math.sin(g)*x],F=this.altura(M),w=0,P=-2;this.N.forEach((E,v)=>{let C=E[0]*M[0]+E[1]*M[1]+E[2]*M[2];C>P&&(P=C,w=v)}),!(Math.acos(P)<1.68/tn||F<tn+.02||l.some(E=>E.x*M[0]+E.y*M[1]+E.z*M[2]>.9988))&&c.push({o:Gn(M),h:F,n:w,s:.55+u()*.75,g:u()*ya,tipo:u(),c:Math.floor(u()*4),e:[0,0,0]})}this.deco=c;let m=p=>{let S=i(new Yi(this.cache[p]||(this.cache[p]=(va[p]||Xf[p])()),this.mat,c.length));return S.userData.comp=!0,S.castShadow=!0,S.frustumCulled=!1,S};this.dm=[m(e.deco[0]),m(e.deco[1]),m("pincho")],this.df=m("florcita"),this.cf=["#FF7AA8","#FFFFFF","#FFD23F","#B08CFF"],c.forEach((p,S)=>this.df.setColorAt(S,Ma.set(this.cf[p.c]))),this.decoViva=!0;{let p=[];for(let g=0;g<5200;g++){let x=1-2*u(),M=u()*ya,F=Math.sqrt(1-x*x),w=[Math.cos(M)*F,x,Math.sin(M)*F],P=this.altura(w);if(P<tn+.03)continue;let E=0,v=-2;this.N.forEach((C,k)=>{let U=C[0]*w[0]+C[1]*w[1]+C[2]*w[2];U>v&&(v=U,E=k)}),!(Math.acos(v)<1.365/tn)&&p.push({o:Gn(w),h:P,n:E,s:.6+u()*.8,g:u()*ya})}this.pasto=p;let S=this.mp=i(new Yi(this.cache.mata||(this.cache.mata=kf()),this.mPasto||(this.mPasto=new oi({vertexColors:!0,roughness:.8})),p.length));S.userData.comp=!0,S.frustumCulled=!1,S.receiveShadow=!0,S.count=0,S.setColorAt(0,Ma.set("#fff")),this.pastoCol=[e.vivo[0],e.vivo[1],"#5FA8FF"].map(g=>new Kt(g))}this.nubes=Array.from({length:5},(p,S)=>{let g=i(new De(this.cache.nube||(this.cache.nube=xh()),this.mNube||(this.mNube=new oi({vertexColors:!0,transparent:!0,opacity:.82,roughness:1}))));return g.userData.comp=!0,g.castShadow=!0,{m:g,a:S*1.26,inc:-.9+S*.45,v:.018+S*.004}}),this.ambiente(e,i),this.tropa={},this.muros={},this.mirar(t.nodos.findIndex(p=>p.d===1&&p.k==="corazon"),!0)}pintar(){let t=this.pal,e=this.planeta.geometry.attributes.color,i=this.C||(this.C=[0,1,2,3,4,5,6,7].map(()=>new Kt));i[0].set(t.suelo).multiplyScalar(.72),i[1].set(t.suelo),i[2].set(t.vivo[0]),i[3].set(t.vivo[1]),i[4].set("#5A2622"),i[5].set("#D9622F"),i[6].set("#2F6FD8"),i[7].set("#8FD8FF");let s=e.array;for(let r=0;r<this.tono.length;r++){let a=0,l=0,o=0,c=this.tono[r];for(let h=0;h<3;h++){let d=this.pes[r*3+h];if(d<.01)continue;let u=this.dueno[this.idx[r*3+h]];for(let m=0;m<4;m++){let p=d*u[m];if(!p)continue;let S=i[m*2],g=i[m*2+1],x=m===2?c*c:c;a+=(S.r+(g.r-S.r)*x)*p,l+=(S.g+(g.g-S.g)*x)*p,o+=(S.b+(g.b-S.b)*x)*p}}{let h=this.orilla[r]*.8;a+=(1-a)*h*.92,l+=(.86-l)*h*.92,o+=(.62-o)*h*.92}s[r*3]=a,s[r*3+1]=l,s[r*3+2]=o}e.needsUpdate=!0}mirar(t,e){if(t<0)return;let i=new Mn().setFromUnitVectors(Gn(this.N[t]),new V(0,.62,1).normalize());e?(this.giro.copy(i),this.metaGiro=null):this.metaGiro=i,this.vel=[0,0]}arrastrar(t,e){this.metaGiro=null;let i=this.dist/41*.0054;this.vel=[t*i,e*i],this.rotar(this.vel[0],this.vel[1])}rotar(t,e){Zn.setFromAxisAngle(sn.set(0,1,0),t),this.giro.premultiply(Zn),Zn.setFromAxisAngle(sn.set(1,0,0),e),this.giro.premultiply(Zn).normalize()}proyectar(t,e=0){sn.set(t[0],t[1],t[2]).multiplyScalar(tn+e).applyQuaternion(this.g.quaternion).add(this.g.position);let i=nr.set(t[0],t[1],t[2]).applyQuaternion(this.g.quaternion),s=i.dot(this.vc.copy(this.cam.position).sub(sn).normalize());return s<.12?null:(sn.project(this.cam),{x:(sn.x+1)/2*this.w,y:(1-sn.y)/2*this.h,v:s})}medir(t,e,i=0,s=0){this.w=t,this.h=e,this.r.setPixelRatio(this.pr),this.r.setSize(t,e,!1),this.cam.aspect=t/e,this.corre=(s-i)/2,this.cam.setViewOffset(t,e,0,this.corre,t,e),this.cam.updateProjectionMatrix(),this.fondoM.uniforms.asp.value=t/e}chispas(t,e,i,s=1,r=.6){let a=Gn(t),l=tn+r;for(let o=0;o<i&&this.ps.length<this.maxP;o++){let c=new V(Math.random()-.5,Math.random()-.5,Math.random()-.5).multiplyScalar(5*s).addScaledVector(a,2.6*s*Math.random()+1);this.ps.push({p:a.clone().multiplyScalar(l),v:c,o:a,t:.5+Math.random()*.7,s:.6+Math.random()*1.2,c:new Kt(Array.isArray(e)?e[o%e.length]:e)})}}onda(t,e,i=3){let s=Gn(t),r=new De(this.gO||(this.gO=new Ri(1,.07,6,44).rotateX(Math.PI/2)),new xi({color:e,transparent:!0,toneMapped:!1}));r.position.copy(s).multiplyScalar(tn+.35),r.quaternion.setFromUnitVectors(Is,s),this.g.add(r),this.ondas.push({m:r,t:0,tam:i})}tiro(t,e,i){let s=Gn(t).multiplyScalar(tn+2.2),r=Gn(e).multiplyScalar(tn+.5);for(let a=0;a<5&&this.ps.length<this.maxP;a++)this.ps.push({p:s.clone(),a:s,b:r,k:-a*.07,t:1,s:1.25-a*.18,c:new Kt(i),o:Gn(e)})}rebote(t){this.nodo[t]&&(this.nodo[t].esc=.35)}tropas(t){let e=this.S,i=[0,0,0,0],s=e.modo==="coop"?[1,2,3]:[1,2],r=(c,h)=>{let d=c+"-"+h,u=this.nivel+e.era[c]+e.mut[c].join(),m=this.tropa[d];if(m&&m.k!==u&&(this.g.remove(m.m),m.m.geometry.dispose(),m.m.dispose(),this.propios.splice(this.propios.indexOf(m.m),1),m=null),!m){let p=new Yi(Wf(c,e.era[c],e.mut[c],e.modo==="duelo",h),this.mat,h?260:420);p.castShadow=this.nivel===2,p.frustumCulled=!1,p.count=0,this.g.add(p),this.propios.push(p),m=this.tropa[d]={m:p,k:u,n:0}}return m};for(let c in this.tropa)this.tropa[c].n=0;for(let c of s)r(c,0);let a=(c,h,d)=>{let u=0,m=(h+.5)/d;for(let p=0;p<c.length;p++)if(u+=c[p],m<u)return p;return 0},l=(c,h,d,u,m,p=0)=>{let S=r(c,p),g=S.m;if(++i[c]>420||S.n>=g.instanceMatrix.count)return;let x=d.clone().addScaledVector(h,-d.dot(h));x.lengthSq()<1e-6&&x.set(h.y,-h.x,.01),x.normalize();let M=new V().crossVectors(h,x);ns.makeBasis(M,h,x),Zn.setFromRotationMatrix(ns),ns.compose(sn.copy(h).multiplyScalar(this.hAt(h.x,h.y,h.z)+u),Zn,nr.set(m*(1+u*.25),m*(1-u*.2),m)),g.setMatrixAt(S.n++,ns)},o=c=>(c!==2&&e.mut[c].includes("titanes")?1.16:1)*(.72+e.era[c]*.05);e.nodos.forEach((c,h)=>{if(!c.d||!this.seVe[h])return;let d=Math.min(this.nivel?12:8,Math.ceil(c.tr/2)),u=this.nodo[h],m=c.mu?.32:0,p=new V(1,0,0).applyQuaternion(u.o.quaternion),S=new V(0,0,1).applyQuaternion(u.o.quaternion);for(let g=0;g<d;g++){let x=g/d*ya+this.t*.12,M=(1.78+m+(d>7?g%2*.5:0))/tn,F=u.dir.clone().addScaledVector(p,Math.cos(x)*M).addScaledVector(S,Math.sin(x)*M).normalize(),w=F.clone().sub(u.dir);l(c.d,F,w,Math.abs(Math.sin(this.t*2.5+g*1.9))*.1,o(c.d)*.82,a(c.mx,g,d))}});for(let c of e.esc){if(!c.pos)continue;let h=Gn(c.pos);if(h.dot(this.ojo)<-.12)continue;let d=o(c.d),u=Math.min(d>1?14:20,Math.ceil(c.n/1.5)),m=c.sitio?Gn(this.N[c.ruta[c.i]]):Gn(this.N[c.ruta[Math.min(c.i+1,c.ruta.length-1)]]),p=c.sitio?Gn(this.N[c.ruta[Math.max(0,c.i-1)]]).sub(h).negate():m.clone().sub(h);p.addScaledVector(h,-p.dot(h)).normalize();let S=new V().crossVectors(h,p);for(let g=0;g<u;g++){let x,M=p,F;if(c.sitio){let w=g*2.4+c.id,P=(1.45+g%3*.42*d+Math.sin(this.t*9+g*2)*.16)/tn;x=h.clone().addScaledVector(p,Math.cos(w)*P).addScaledVector(S,Math.sin(w)*P).normalize(),M=h.clone().sub(x),F=Math.abs(Math.sin(this.t*10+g*1.3))*.45}else{let w=Math.floor(g/3),P=g%3-1;x=h.clone().addScaledVector(p,(-w*.8*d+Math.sin(g*7)*.12)/tn).addScaledVector(S,(P*.74*d+Math.sin(g*3.3)*.1)/tn).normalize(),F=Math.abs(Math.sin(this.t*(c.pelea?12:8)+g*1.1))*(c.pelea?.4:.3)}l(c.d,x,M,F,o(c.d),a(c.mx,g*7%u,u))}c.pelea&&Math.random()<t*7&&this.chispas(c.pos,ir[c.d],3,.8,.5)}for(let c in this.tropa){let h=this.tropa[c];h.m.count=h.n,h.m.instanceMatrix.needsUpdate=!0}}cuadro(t,e,i){let s=this.S;if(this.t+=t,this.fondoM.uniforms.t.value=this.t,Jm.value=this.t%500,this.metaGiro)this.giro.slerp(this.metaGiro,1-Math.exp(-t*6)),this.giro.angleTo(this.metaGiro)<.01&&(this.metaGiro=null);else if(i)this.rotar(t*.16,0);else if(!this.dedo){this.rotar(this.vel[0],this.vel[1]);let o=Math.exp(-t*4.5);this.vel[0]*=o,this.vel[1]*=o}this.g.quaternion.copy(this.giro),this.dist+=(this.distMeta-this.dist)*(1-Math.exp(-t*5)),this.temblor*=Math.exp(-t*4),this.cam.position.set(Math.sin(this.t*41)*this.temblor*.35,Math.cos(this.t*37)*this.temblor*.35+this.alza,this.dist),this.ojo.copy(this.cam.position).normalize().applyQuaternion(Zn.copy(this.giro).invert()),this.nodo.forEach((o,c)=>{this.seVe[c]=o.o.visible=o.dir.dot(this.ojo)>-.12});let r=!1;if(s.nodos.forEach((o,c)=>{let h=this.dueno[c];for(let d=0;d<4;d++){let u=o.d===d?1:0;h[d]!==u&&(r=!0,h[d]=Math.abs(u-h[d])<.02?u:h[d]+(u-h[d])*(1-Math.exp(-t*3.2)))}}),r&&(this.pintar(),this.decoViva=!0),this.decoViva){this.decoViva=!1;let o=[0,0,0,0];this.deco.forEach(c=>{let h=this.dueno[c.n];Zn.setFromUnitVectors(Is,c.o).multiply(new Mn().setFromAxisAngle(Is,c.g)),sn.copy(c.o).multiplyScalar(c.h-.04);for(let u=0;u<3;u++){let m=(u===1?h[1]+h[3]:h[u])*c.s*(u===0&&c.tipo>.45?0:1)*(u===1&&c.tipo>.6?0:1)*(u===2&&c.tipo>.7?0:1);m>.02&&this.dm[u].setMatrixAt(o[u]++,ns.compose(sn,Zn,nr.setScalar(m)))}let d=c.tipo>.6?(h[1]+h[3])*c.s*1.1:0;d>.02&&(this.df.setColorAt(o[3],Ma.set(this.cf[c.c])),this.df.setMatrixAt(o[3]++,ns.compose(sn,Zn,nr.setScalar(d))))});{let c=0;Yf.value&&this.pasto.forEach((h,d)=>{let u=this.dueno[h.n],m=Math.max(u[1],u[3])*h.s;m<.05||(Zn.setFromUnitVectors(Is,h.o).multiply(new Mn().setFromAxisAngle(Is,h.g)),this.mp.setMatrixAt(c,ns.compose(sn.copy(h.o).multiplyScalar(h.h-.02),Zn,nr.setScalar(m))),this.mp.setColorAt(c++,u[3]>u[1]?Ma.copy(this.pastoCol[2]):Ma.copy(this.pastoCol[0]).lerp(this.pastoCol[1],d*37%100/100)))}),this.mp.count=c,this.mp.instanceMatrix.needsUpdate=!0,this.mp.instanceColor&&(this.mp.instanceColor.needsUpdate=!0)}[...this.dm,this.df].forEach((c,h)=>{c.count=o[h],c.instanceMatrix.needsUpdate=!0}),this.df.instanceColor.needsUpdate=!0}let a=["#F4EFFF","#7BF08A","#FF7A33","#6FC0FF"],l=["#C6BCE6","#9BE070","#8A3422","#7FB8F0"];this.nodo.forEach((o,c)=>{let h=s.nodos[c],d=h.k==="corazon"?s.era[h.d]:h.n,u=h.k?h.d+h.k+d:"";if(o.clave!==u&&(o.e&&(o.o.remove(o.e),o.e=null),u&&(o.e=new De(this.cache[u]||(this.cache[u]=Hf(h.d,h.k,d)),this.mat),o.e.castShadow=o.e.receiveShadow=!0,o.o.add(o.e),o.esc=.1),o.clave=u),o.vr=(o.vr||0)+(1-o.esc)*t*130,o.vr*=Math.exp(-t*8),o.esc+=o.vr*t,o.e){let S=h.k==="corazon"?Math.sin(this.t*3)*.025:Math.sin(this.t*2+c)*.015,g=h.k==="corazon"?1.02:1;o.e.scale.set(g*o.esc*(1-S),g*o.esc*(1+S),g*o.esc*(1-S)),o.e.rotation.z=Math.sin(this.t*1.3+c)*.03}let m=e===c;o.aro.material.color.set(a[h.d]),o.aro.material.emissive.set(m?"#FFFFFF":"#000000"),o.aro.material.emissiveIntensity=m?.28+.16*Math.sin(this.t*7):0;let p=m?1.12+Math.sin(this.t*7)*.04:1;o.aro.scale.set(p,m?1.8:1,p),o.dis.material.color.set(l[h.d])}),this.nubes.forEach(o=>{let c=o.a+this.t*o.v*3,h=Math.cos(o.inc);sn.set(Math.cos(c)*h,Math.sin(o.inc),Math.sin(c)*h),o.m.position.copy(sn).multiplyScalar(tn+3.7),o.m.quaternion.setFromUnitVectors(Is,sn),o.m.scale.set(.95,.5,.8)}),this.tropas(t),this.vivoAmbiente(t),this.ps=this.ps.filter(o=>{if(o.a){if(o.k+=t*3.4,o.k>=1)return!1;let c=Math.max(0,o.k);return o.p.lerpVectors(o.a,o.b,c).addScaledVector(o.o,Math.sin(c*Math.PI)*1.4),o.z=o.k<0?0:o.s,!0}return o.t-=t,o.t<=0?!1:(o.v.addScaledVector(o.o,-9*t),o.p.addScaledVector(o.v,t),o.z=o.s*Math.min(1,o.t*2.5),!0)}),this.ps.forEach((o,c)=>{this.pm.setMatrixAt(c,ns.compose(o.p,Zn.identity(),nr.setScalar(o.z))),this.pm.setColorAt(c,o.c)}),this.pm.count=this.ps.length,this.pm.instanceMatrix.needsUpdate=!0,this.pm.instanceColor.needsUpdate=!0,this.ondas=this.ondas.filter(o=>{if(o.t+=t*1.5,o.t>=1)return this.g.remove(o.m),o.m.material.dispose(),o.rayo&&o.m.geometry.dispose(),!1;if(o.rayo)return o.t+=t*1.6,o.m.material.opacity=Math.max(0,o.rayo*(1-o.t))*(Math.random()>.25?1:.3),!0;let c=.8+o.t*o.tam;return o.m.scale.set(c,1,c),o.m.material.opacity=1-o.t,!0}),this.r.render(this.esc,this.cam)}ambiente(t,e){if(this.oscuro=0,this.fuerza=.35,t.aire){let[i,s,r,a]=t.aire,l=260,o=new Float32Array(l*3);for(let m=0;m<o.length;m++)o[m]=Math.random();let c=new dn;c.setAttribute("position",new an(o,3));let h={lluvia:0,sube:1,nieve:2,arena:3,viento:3,flota:4}[i],d=new Kn({transparent:!0,depthWrite:!1,depthTest:!1,uniforms:{t:{value:0},c:{value:new Kt(s)},f:{value:.35},z:{value:a*this.pr}},vertexShader:`uniform float t,f,z;varying float o;varying float s;void main(){vec3 p=position;s=p.z;float v=${r.toFixed(2)}*(.6+.8*p.z);${["p.y=fract(p.y-t*v);p.x=fract(p.x+t*v*.12);","p.y=fract(p.y+t*v);p.x=fract(p.x+sin(t*.7+p.z*30.)*.03);","p.y=fract(p.y-t*v);p.x=fract(p.x+sin(t*.6+p.z*40.)*.05);","p.x=fract(p.x+t*v);p.y=fract(p.y+sin(t+p.z*30.)*.02);","p.x=fract(p.x+sin(t*.2+p.z*30.)*.06);p.y=fract(p.y+t*v*(p.z-.4));"][h]}gl_Position=vec4(p.x*2.2-1.1,p.y*2.2-1.1,0.,1.);o=step(position.x,f)*(.35+.65*s);gl_PointSize=z*(.6+s)*${h===0||h===3?"3.":"1."};}`,fragmentShader:`uniform vec3 c;varying float o,s;void main(){vec2 q=gl_PointCoord-.5;${h===0?"float a=smoothstep(.07,.0,abs(q.x-q.y*-.12))*smoothstep(.5,.1,abs(q.y));":h===3?"float a=smoothstep(.07,.0,abs(q.y))*smoothstep(.5,.1,abs(q.x));":"float a=smoothstep(.5,.12,length(q));"}gl_FragColor=vec4(c,a*o*.85);
#include <colorspace_fragment>
}`}),u=new $a(c,d);u.frustumCulled=!1,u.renderOrder=20,u.userData.esc=!0,e(u),this.aire=d}if(t.anillo){let s=e(new Yi(this.cache.ast||(this.cache.ast=vh()),this.mat,70));s.userData.comp=!0,s.frustumCulled=!1;for(let r=0;r<70;r++){let a=r/70*ya+Math.random()*.1,l=tn+4.6+Math.random()*1.7;s.setMatrixAt(r,ns.compose(sn.set(Math.cos(a)*l,(Math.random()-.5)*.8,Math.sin(a)*l),Zn.setFromEuler(new ai(r,r*2,0)),nr.setScalar(.1+Math.random()*.22)))}s.rotation.set(.5,0,.35),this.anillo=s}else this.anillo=null}marca(t,e){let i=this.marcas[t]||(this.marcas[t]={});if(i[e])return i[e];let s=this.nodo[t].o,r;return e==="aviso"?(r=new De(this.gO||(this.gO=new Ri(1,.07,6,44).rotateX(Math.PI/2)),new xi({color:"#FF2E4A",transparent:!0,toneMapped:!1})),r.position.y=.5):e==="hielo"?(r=new De(this.gHielo||(this.gHielo=new Ws(1.45,1)),new oi({color:"#BFEFFF",roughness:.08,transparent:!0,opacity:.5,flatShading:!0,emissive:"#3FA8E0",emissiveIntensity:.25})),r.position.y=.85,r.scale.y=1.15):e==="lava"?(r=new De(this.gLava||(this.gLava=new vi(1.45,24,8).scale(1,.16,1)),new xi({color:"#FF7A1F",toneMapped:!1})),r.position.y=.12):e==="veneno"?(r=new De(this.gNube||(this.gNube=xh()),new oi({color:"#A8E03A",transparent:!0,opacity:.55,roughness:1})),r.position.y=1.5):r=new De(this.gRoca||(this.gRoca=vh()),this.mat),s.add(r),i[e]=r}rayo(t){let e=Gn(t),i=e.clone().multiplyScalar(tn+.2),s=e.clone().multiplyScalar(tn+9),r=[];for(let a=0;a<=9;a++){let l=i.clone().lerp(s,a/9);a&&a<9&&l.add(new V(Math.random()-.5,Math.random()-.5,Math.random()-.5).multiplyScalar(1.1)),r.push(l)}for(let[a,l,o]of[[.13,"#FFFFFF",1],[.36,"#C9B8FF",.5]]){let c=new De(new Xs(new _s(r,!1,"catmullrom",.05),40,a,5),new xi({color:l,transparent:!0,opacity:o,toneMapped:!1}));this.g.add(c),this.ondas.push({m:c,t:0,tam:0,rayo:o})}this.destello=1}golpe(t,e){t==="rayo"?(this.rayo(e),this.chispas(e,["#FFFFFF","#B9A8FF","#FFF2A8"],26,1.4)):t==="meteorito"?(this.temblor=Math.max(this.temblor,1),this.onda(e,"#FFB03A",5),this.chispas(e,["#FF8A2B","#FFE45C","#6B5868"],60,1.7)):this.onda(e,{fuego:"#FF8A2B",hielo:"#DFF8FF",lava:"#FF6A1F",veneno:"#B8F03A"}[t],3)}obras(){this.S.nodos.forEach((e,i)=>{let s=e.mu||e.to?e.d+"-"+e.mu+"-"+e.to:"",r=this.muros[i];if(r?r.k!==s:s){if(r)for(let o of[r.m,r.t])o&&this.nodo[i].o.remove(o);if(!s){delete this.muros[i];return}let l=(o,c,h)=>{if(!c)return null;let d=h+e.d+c,u=new De(this.cache[d]||(this.cache[d]=va[o](c,e.d)),this.mat);return u.castShadow=u.receiveShadow=!0,this.nodo[i].o.add(u),u};this.muros[i]={k:s,m:l("muro",e.mu,"mu"),t:l("torres",e.to,"to")}}let a=this.muros[i];if(a&&a.m){let l=e.mv/[35,70,115][e.mu-1];a.m.visible=l>.01,a.m.scale.y=.35+.65*l}})}guia(t){this.gG===void 0&&(this.gG=new De(new xs(.42,.85,5).rotateX(Math.PI),new xi({color:"#FFC83D",toneMapped:!1})));let e=this.gG;if(t<0||!this.nodo[t]){e.parent&&e.parent.remove(e);return}e.parent!==this.nodo[t].o&&this.nodo[t].o.add(e),e.position.y=3.6+Math.sin(this.t*5)*.35,e.rotation.y=this.t*2}vivoAmbiente(t){this.obras();let e=this.S,i=this.pal,s=e.cl&&e.cl.on;if(this.aire){this.aire.uniforms.z.value=i.aire[3]*this.pr,this.aire.uniforms.t.value=(this.aire.uniforms.t.value+t)%1e3;let a=s&&s!=="cristal"&&s!=="eclipse"?1:i.aire[0]==="nieve"||i.aire[0]==="sube"||i.aire[0]==="flota"?.55:.1;this.fuerza+=(a-this.fuerza)*(1-Math.exp(-t*1.5)),this.aire.uniforms.f.value=this.fuerza}this.anillo&&(this.anillo.rotation.y+=t*.05);let r=s==="eclipse"?1:s==="arena"||s==="lluvia"?.35:0;this.oscuro+=(r-this.oscuro)*(1-Math.exp(-t*1.5)),this.destello=Math.max(0,(this.destello||0)-t*3.5),this.sol.intensity=3.1*(1-this.oscuro*.62)+this.destello*4,this.hem.intensity=1.35*(1-this.oscuro*.35)+this.destello*1.5,this.fondoM.uniforms.o.value=this.oscuro*.55,this.fondoM.uniforms.l.value=this.destello*.5,this.fondoM.uniforms.e.value=i.eclipse?this.oscuro:0,e.nodos.forEach((a,l)=>{let o=this.marcas[l];if(!a.ax&&!a.fx){if(o)for(let c in o)o[c].visible=!1;return}if(o)for(let c in o)o[c].visible=!1;if(a.ax){let c=this.marca(l,"aviso"),h=1.3+Math.abs(Math.sin(this.t*7))*.55;if(c.visible=!0,c.scale.set(h,2.2,h),a.ax==="meteorito"){let d=this.marca(l,"roca"),u=Math.min(1,Math.max(0,a.av/5));if(d.visible=!0,d.position.set(u*9,.6+u*13,u*4),d.rotation.set(this.t*3,this.t*2,0),d.scale.setScalar(.75),Math.random()<t*40){sn.copy(d.position),this.nodo[l].o.localToWorld(sn),this.g.worldToLocal(sn);let m=sn.length();this.chispas([sn.x/m,sn.y/m,sn.z/m],["#FF8A2B","#FFE45C"],2,.25,m-tn)}}}if(a.fx&&a.fx!=="fuego"){let c=this.marca(l,a.fx),h=Math.min(1,a.ft);c.visible=!0,a.fx==="lava"?(c.scale.set(h*(1+Math.sin(this.t*4)*.04),1,h),c.material.color.setHSL(.05+Math.sin(this.t*5+l)*.015,1,.55)):a.fx==="veneno"?(c.rotation.y=this.t*.4,c.scale.setScalar(h*(1.15+Math.sin(this.t*2)*.06))):c.scale.set(h,1.15*h,h)}(a.fx==="fuego"||a.fx==="lava")&&Math.random()<t*16&&this.chispas(e.nodos[l].p,["#FF6A1F","#FFC83D","#FFE9A0"],2,.6,.5)})}calidad(t){this.nivel=t;let e=devicePixelRatio||1;this.pr=Math.min([1.1,1.5,2][t],e),Yf.value=t?1:0,this.sombras=t>0,this.sol.castShadow=this.sombras,this.r.shadowMap.enabled=this.sombras,zf([.8,1,1.5][t],[.5,.6,.8][t]),this.sucio=!0,this.decoViva=!0,this.r.setPixelRatio(this.pr),this.w&&this.r.setSize(this.w,this.h,!1)}aliviar(){return this.nivel>0?(this.calidad(this.nivel-1),!0):this.pr>.85?(this.pr=.85,this.r.setPixelRatio(this.pr),this.r.setSize(this.w,this.h,!1),!0):!1}};var Kf={};Gh(Kf,{SERVIDORES:()=>jm,Sala:()=>ko,leerCodigo:()=>$f,nuevoCodigo:()=>Sh});var Ps=P0(Km(),1),jm=["wss://broker.emqx.io:8084/mqtt","wss://broker.hivemq.com:8884/mqtt"],sM=[{urls:["stun:stun.l.google.com:19302","stun:stun.cloudflare.com:3478"]}],rM="ABCDEFGHJKMNPQRSTUVWXYZ23456789",qf=new TextEncoder,aM=new TextDecoder,Zf=n=>Array.from(n,t=>t.toString(16).padStart(2,"0")).join(""),Sh=()=>{let n="";for(;n.length<7;){let t=Ps.default.randomBytes(1)[0];t<248&&(n+=rM[t%31])}return/[0-9]/.test(n)?n:Sh()},$f=n=>{let t=String(n).toUpperCase(),e=t.match(/(?:^|[^A-Z0-9])([A-HJKMNP-Z2-9]{7})(?![A-Z0-9])/g);if(e){let s=e.map(r=>r.slice(-7));return s.find(r=>/[0-9]/.test(r))||s[s.length-1]}let i=t.replace(/[^A-Z0-9]/g,"");return/^[A-HJKMNP-Z2-9]{7}$/.test(i)?i:null},Jf=class{constructor(t,e,i,s){Object.assign(this,{url:t,tema:e,alRecibir:i,alCambiar:s,lista:!1,espera:800,vivo:!0,buf:new Uint8Array(0)}),this.abrir()}abrir(){if(!this.vivo)return;let t;try{t=new WebSocket(this.url,"mqtt")}catch{return this.reintentar()}this.w=t,t.binaryType="arraybuffer",this.buf=new Uint8Array(0);let e=setTimeout(()=>{try{t.close()}catch{}},9e3);t.onopen=()=>{let i="br"+Zf(Ps.default.randomBytes(9));this.paquete(16,[...this.cad("MQTT"),4,2,0,45,...this.cad(i)])},t.onmessage=i=>{let s=new Uint8Array(i.data),r=new Uint8Array(this.buf.length+s.length);if(r.set(this.buf),r.set(s,this.buf.length),this.buf=r,r.length>4e5)return t.close();this.leer()},t.onclose=()=>{if(clearTimeout(e),clearInterval(this.latido),this.w!==t)return;let i=this.lista;this.lista=!1,i&&this.alCambiar(),this.reintentar()},t.onerror=()=>{},this.lim=e}reintentar(){this.vivo&&(setTimeout(()=>this.abrir(),this.espera),this.espera=Math.min(8e3,this.espera*1.7))}cad(t){let e=qf.encode(t);return[e.length>>8,e.length&255,...e]}paquete(t,e){let i=[],s=e.length;do{let a=s%128;s=Math.floor(s/128),s&&(a|=128),i.push(a)}while(s);let r=new Uint8Array(1+i.length+e.length);r[0]=t,r.set(i,1),r.set(e,1+i.length);try{this.w.send(r)}catch{}}leer(){for(;;){let t=this.buf;if(t.length<2)return;let e=0,i=1,s=1,r;do{if(s>=t.length)return;r=t[s++],e+=(r&127)*i,i*=128}while(r&128&&s<5);if(t.length<s+e)return;let a=t.subarray(s,s+e),l=t[0]>>4;if(this.buf=t.slice(s+e),l===2){if(a[1]!==0){this.w.close();return}this.paquete(130,[0,1,...this.cad(this.tema),0])}else if(l===9){if(a[2]>2){this.w.close();return}clearTimeout(this.lim),this.lista=!0,this.espera=800,this.latido=setInterval(()=>this.paquete(192,[]),2e4),this.alCambiar()}else if(l===3){let o=a[0]*256+a[1];this.alRecibir(a.slice(2+o+(t[0]>>1&3?2:0)))}}}publicar(t,e){if(!this.lista||this.w.bufferedAmount>2e5)return;let i=this.cad(t),s=new Uint8Array(i.length+e.length);s.set(i),s.set(e,i.length),this.paquete(48,s)}cerrar(){this.vivo=!1,clearInterval(this.latido),clearTimeout(this.lim);try{this.w.close()}catch{}}},ko=class{constructor(t,e,i,s={}){Object.assign(this,{codigo:t,anfitrion:e,al:i,op:s,u:Zf(Ps.default.randomBytes(6)),otro:null,q:0,uq:0,rn:0,rv:0,pend:[],fuera:new Map,vivo:!0,visto:performance.now(),dc:null});let r=Ps.default.hash(qf.encode("brotal-sala-1:"+t));for(let l=0;l<400;l++)r=Ps.default.hash(r);this.clave=r.slice(0,32);let a="brotal/1/"+Zf(r.slice(32,48))+"/";this.para=a+(e?"b":"a"),this.mq=(s.servidores||jm).map(l=>new Jf(l,a+(e?"a":"b"),o=>this.cifrado(o),()=>this.cambio())),this.reloj=setInterval(()=>this.tic(),700),this.inicio=performance.now()}get directo(){return!!this.dc&&this.dc.readyState==="open"}get silencio(){return(performance.now()-this.visto)/1e3}cambio(){this.al.estado(this.mq.some(t=>t.lista)?"lista":"conectando")}tic(){if(!this.vivo)return;let t=document.hidden;if(!this.otro){!this.anfitrion&&this.mq.some(e=>e.lista)&&this.crudo({k:"hola"}),!this.mq.some(e=>e.lista)&&performance.now()-this.inicio>14e3&&(this.inicio=performance.now(),this.al.error("sin-red"));return}t||this.crudo({k:"vivo"});for(let e of this.pend)this.crudo(e)}crudo(t){let e=JSON.stringify({u:this.u,q:++this.q,...t});if(this.directo&&this.dc.bufferedAmount<2e5)try{this.dc.send(e);return}catch{}let i=Ps.default.randomBytes(24),s=Ps.default.secretbox(qf.encode(e),i,this.clave),r=new Uint8Array(24+s.length);r.set(i),r.set(s,24);for(let a of this.mq)a.publicar(this.para,r)}enviar(t){this.otro&&this.crudo({k:"m",m:t})}seguro(t){if(!this.otro)return;let e={k:"s",r:++this.rn,m:t};this.pend.push(e),this.crudo(e)}cifrado(t){if(t.length<41||t.length>6e4)return;let e=Ps.default.secretbox.open(t.subarray(24),t.subarray(0,24),this.clave);e&&this.texto(aM.decode(e))}texto(t){let e;try{e=JSON.parse(t)}catch{return}if(!(!e||typeof e.u!="string"||e.u===this.u||!this.vivo)){if(!this.otro){if(this.anfitrion?e.k!=="hola":e.k!=="pasa"||e.a!==this.u)return;this.otro=e.u,this.visto=performance.now(),this.anfitrion&&this.crudo({k:"pasa",a:e.u}),this.al.junto(),this.anfitrion&&this.directoAbrir();return}if(e.u!==this.otro){this.anfitrion&&e.k==="hola"&&this.crudo({k:"llena",a:e.u});return}if(this.visto=performance.now(),e.k==="hola"&&this.anfitrion)return this.crudo({k:"pasa",a:e.u});if(e.k==="c"){this.pend=this.pend.filter(i=>i.r>e.r);return}if(e.k==="s"){if(!Number.isInteger(e.r))return;for(e.r>this.rv&&this.fuera.size<200&&this.fuera.set(e.r,e.m);this.fuera.has(this.rv+1);){let i=this.fuera.get(++this.rv);this.fuera.delete(this.rv),this.recibido(i)}this.vivo&&this.crudo({k:"c",r:this.rv});return}if(e.k==="m"){if(!(e.q>this.uq))return;this.uq=e.q,this.al.mensaje(e.m)}}}recibido(t){t&&t.$==="sdp"?this.senal(t):this.al.mensaje(t)}par(){if(this.op.sinDirecto||typeof RTCPeerConnection>"u")return null;if(this.pc)return this.pc;let t;try{t=new RTCPeerConnection({iceServers:this.op.stun||sM})}catch{return null}return this.pc=t,t.onicecandidate=e=>{e.candidate&&this.seguro({$:"sdp",c:e.candidate.toJSON()})},t.ondatachannel=e=>this.canal(e.channel),t}canal(t){this.dc=t,t.onmessage=e=>{typeof e.data=="string"&&e.data.length<6e4&&this.texto(e.data)},t.onopen=t.onclose=()=>this.al.estado(this.directo?"directo":"lista")}async directoAbrir(){let t=this.par();if(t)try{this.canal(t.createDataChannel("b")),await t.setLocalDescription(await t.createOffer()),this.seguro({$:"sdp",d:t.localDescription.toJSON()})}catch{}}async senal(t){let e=this.par();if(e){this.cola=this.cola||[];try{if(t.d){await e.setRemoteDescription(t.d),t.d.type==="offer"&&(await e.setLocalDescription(await e.createAnswer()),this.seguro({$:"sdp",d:e.localDescription.toJSON()}));for(let i of this.cola.splice(0))await e.addIceCandidate(i)}else t.c&&(e.remoteDescription?await e.addIceCandidate(t.c):this.cola.push(t.c))}catch{}}}cerrar(t=!0){if(this.vivo){if(t&&this.otro)for(let e=0;e<2;e++)this.crudo({k:"m",m:{k:"chau"}});this.vivo=!1,clearInterval(this.reloj),setTimeout(()=>{for(let e of this.mq)e.cerrar();try{this.pc&&this.pc.close()}catch{}},250)}}};var vt=n=>document.getElementById(n),Ni=window.Telefono,Li=(n,t)=>{try{let e=Ni&&Ni.leer?Ni.leer(n):null;return e==null&&(e=localStorage.getItem("brotal."+n)),e===null?t:JSON.parse(e)}catch{return t}},ei=(n,t)=>{let e=t===null?null:JSON.stringify(t);try{Ni&&Ni.guardar&&Ni.guardar(n,e)}catch{}try{e===null?localStorage.removeItem("brotal."+n):localStorage.setItem("brotal."+n,e)}catch{}},wh="2.5";vt("ver").textContent="Versión "+wh;var Ia=ws.length;var tt=null,Vt=null,be="carga",Pe=-1,Ho=1,ba=!1,Ta=0,Yo=0,Wo=-1,Ns="",un=0,En=0,qe=[],sr=0,rr=1,Pr="coop",hn=null,ke=null,Ca=[],Ra=0,hd=0,Ph=0,pi=null,s0=0,rs=Li("sonido",!0),jf={};{let n=Li("mundo",null),t=Li("abierto",0);un=Math.max(0,Math.min(Ia,Number.isInteger(n)?n:t*4+(Li("campeon",!1)?4:0))),ei("mundo",un);for(let e of["partida","equipo","sonido"]){let i=Li(e,null);i!==null&&ei(e,i)}}var or=()=>lh(un);qe=Li("equipo",null);qe=(Array.isArray(qe)?qe:or()).filter(n=>or().includes(n)).slice(0,Ts);En=Math.min(Ia-1,un);var is=n=>n==="corazon"?"Corazón":Je[n].nombre,Qm={corazon:"Corazón de Óxido",flor:"Pozo de Óxido",nido:"Criadero de Óxido",espino:"Garfio de Óxido"},oM={fuego:"Se prende fuego un claro tuyo",hielo:"Se te va a congelar un claro",rayo:"Va a caer un rayo en un claro tuyo",lava:"Va a brotar lava en un claro tuyo",veneno:"Una nube tóxica va a un claro tuyo",meteorito:"Cae un meteorito en un claro tuyo"},t0={lluvia:"Llueve: 40% más savia, tropa más lenta",arena:"Tormenta de arena: tropa lenta, espinos ciegos",viento:"Ráfagas: todos corren 70% más",eclipse:"Eclipse: poca savia, 70% más crías"},lM={fuego:"En llamas",hielo:"Congelado",lava:"Lava",veneno:"Nube tóxica"},cM='<svg viewBox="0 0 24 28"><path d="M12 1c5 8 10 12 10 17a10 10 0 0 1-20 0C2 13 7 9 12 1z" fill="#E8A200"/></svg>',Us=n=>'<span class="precio">'+cM+n+"</span>",Ah={vida:["Vida",'<path d="M12 21C5 15 2 12 2 8a5 5 0 0 1 10-2 5 5 0 0 1 10 2c0 4-3 7-10 13z" fill="#E0355F"/>'],ataque:["Ataque",'<path d="M20 2l2 2-9 11-4-4zM7 12l5 5-2 1-2-2-4 5-2-2 5-4-2-2z" fill="#C2480F"/>'],defensa:["Defensa",'<path d="M12 2l9 3v7c0 5-4 8-9 10-5-2-9-5-9-10V5z" fill="#2C6FB5"/>'],cura:["Curación",'<path d="M9 3h6v6h6v6h-6v6H9v-6H3V9h6z" fill="#1F8A4C"/>']},Vo=(n,t,e,i)=>{let s=hi(n,t),r=i?hi(n,t+1):null,a=o=>String(o).replace(".",","),l={vida:s.vida,ataque:s.ataque,defensa:Math.round(s.defensa*100),cura:s.cura};return'<div class="rasgos">'+Object.keys(Ah).map(o=>{let c=o==="defensa"?l[o]+"%":a(l[o]),h=r?o==="defensa"?Math.round(r[o]*100)+"%":a(r[o]):"";return"<span"+(l[o]?"":' class="cero"')+' aria-label="'+Ah[o][0]+" "+c+'"><svg viewBox="0 0 24 24">'+Ah[o][1]+"</svg><b>"+(e&&o==="vida"?Math.ceil(Math.max(0,e.vida))+"/"+c:c)+"</b><small>"+Ah[o][0]+"</small></span>"}).join("")+"</div>"},Bh=(n,t=1)=>Lh(n+t,()=>es[1][n](t),({espino:6.4,roble:6.8,catapulta:7.4,madre:8.2,diente:6.6,liana:7,carnivora:6.4,magma:6.4,helecho:6.4}[n]||5.6)*(1+(t-1)*.09),{catapulta:1.45,madre:1.6,espino:1.15,roble:1.15,diente:1.2,liana:1.2,carnivora:1.1,magma:1.05}[n]||.95);function Lh(n,t,e=6.2,i=1.1){if(jf[n])return jf[n];typeof t=="function"&&(t=t());let s=Vt.r,r=new ds,a=new wn(32,1,.1,50),l=new De(t,Vt.mat),o=192,c=document.createElement("canvas"),h=s.getPixelRatio();r.add(l,new Js("#fff","#8A78C0",2.1));let d=new $s("#FFF1D0",3);return d.position.set(-3,5,5),r.add(d),l.rotation.y=.5,a.position.set(0,i+1.4,e),a.lookAt(0,i,0),s.setPixelRatio(1),s.setSize(o,o,!1),s.setClearColor("#E4F3D4",1),s.render(r,a),c.width=c.height=o,c.getContext("2d").drawImage(s.domElement,0,0),s.setPixelRatio(h),s.setSize(Vt.w,Vt.h,!1),jf[n]=c.toDataURL()}var Ls=n=>tt.nodos.findIndex(t=>t.d===1&&n(t)),Eh=n=>tt.nodos.findIndex(t=>t.d===n&&t.k==="corazon"),hM=()=>{let n=-1,t=-1;return tt.nodos.forEach((e,i)=>{if(e.d||!er(tt,1,i).length)return;let s=Po(tt,1,i,Io(tt,1,i));s>t&&(t=s,n=i)}),n},Fa=[{t:"Claro",d:"Cada círculo del planeta es un claro. Los verdes son tuyos, los grises son salvajes y los naranjas son del Óxido.",h:"Tocá el claro verde vacío que señala la flecha.",donde:()=>Ls(n=>!n.k),listo:()=>Pe>=0&&tt.nodos[Pe].d===1&&!tt.nodos[Pe].k},{t:"Savia",d:"La savia es tu moneda: con ella plantás y mejorás. Está arriba a la izquierda. La Flor solar te da más.",h:"Plantá una Flor solar en un claro vacío.",da:40,donde:()=>Ls(n=>!n.k),listo:()=>Ls(n=>n.k==="flor")>=0},{t:"Bichos",d:"Los bichos son tu tropa: defienden y atacan. El número de cada claro es cuántos hay. Nacen en los Nidos.",h:"Plantá un Nido en el otro claro vacío.",da:60,donde:()=>Ls(n=>!n.k),listo:()=>Ls(n=>n.k==="nido")>=0},{t:"Clases",d:"Hay seis clases de bichos: el blindado aguanta, el veloz llega antes, el taladro rompe muros. Cada Nido cría una.",h:'Tocá el Nido, después "Cambiar", y elegí otra clase.',da:40,donde:()=>Ls(n=>n.k==="nido"),listo:()=>Ls(n=>n.cr>0)>=0},{t:"Atacar",d:"Para crecer, tomá claros vecinos. El panel te dice antes si ganás, si está parejo o si perdés.",h:"Tocá el claro gris que señala la flecha y atacalo.",da:0,donde:hM,listo:()=>tt.nodos.filter(n=>n.d===1).length>3},{t:"Rasgos",d:"Cada planta tiene vida, ataque, defensa y curación. Al mejorarla suben. Si no te sirve más, vendela por la mitad.",h:"Tocá la Flor solar para ver sus rasgos.",donde:()=>Ls(n=>n.k==="flor"),listo:()=>Pe>=0&&tt.nodos[Pe].d===1&&tt.nodos[Pe].k==="flor"},{t:"Etapa",d:"Evolucionar te pasa de etapa: tus bichos pegan y aguantan más, y se abren mejoras. Además elegís una mutación.",h:'Tocá el botón amarillo "Evolucionar" de arriba.',da:130,donde:()=>-1,listo:()=>tt.era[1]>1},{t:"Corazón",d:"Es tu planta principal: si cae, perdés. Podés rodearlo con un muro y sumarle torres que disparan.",h:"Tocá tu Corazón y hacé un muro.",da:90,donde:()=>Eh(1),listo:()=>tt.nodos[Eh(1)]&&tt.nodos[Eh(1)].mu>0},{t:"Reunir",d:"Reunir junta en un claro los bichos libres de todos los demás. También podés mandar solo la mitad.",h:'Tocá un claro tuyo de la frontera y usá "Reunir".',donde:()=>Ls(n=>n.k!=="corazon"&&n.k),listo:()=>ud},{t:"Ganar",d:"Ganás cuando tomás el Corazón de Óxido. Avanzá claro por claro y llegá con mucha tropa.",h:"Tomá el Corazón de Óxido. Ya podés jugar solo.",da:150,donde:()=>Eh(2),listo:()=>!1}],Bs=-1,ud=!1;function Zo(){ud=!1,Bs=-1,cr(Cs(Uf)),tt.savia[1]=40,r0()}function r0(){Bs++;let n=Fa[Bs];n.da&&(tt.savia[1]=Math.max(tt.savia[1],n.da)),be="evo",n.listo()&&(Pe=-1),Ns="",as(),Di('<p class="nota2">Tutorial, '+(Bs+1)+" de "+Fa.length+"</p><h2>"+n.t+"</h2><p>"+n.d+"</p><p><b>"+n.h+"</b></p>",[["Entendido",()=>{Ui();let t=n.donde();t>=0&&Vt.mirar(t)},"v"],["Salir del tutorial",_n,"c"]])}function uM(){if(!tt||!tt.pl.tuto||be!=="jugar")return;let n=Fa[Bs];if(n.listo()){ge("toma"),r0();return}n.da&&(tt.savia[1]=Math.max(tt.savia[1],n.da*.999))}var fM=[["Claro","Cada círculo del planeta. Verde es tuyo, azul de tu aliado, gris salvaje y naranja del Óxido o de tu rival. En cada claro entra una planta."],["Corazón","La planta principal de cada bando. Quien pierde el suyo pierde la batalla. Siempre guarda una parte de su tropa."],["Óxido","Tu enemigo: oxida el planeta y maneja sus claros con la inteligencia del juego."],["Savia","La moneda. Sirve para plantar, mejorar, evolucionar y construir. El número verde es cuánta entra por segundo."],["Bichos","La tropa. El número de cada claro dice cuántos hay ahí. Defienden donde están y atacan los claros vecinos."],["Clase de bicho",()=>ui.map(n=>n.nombre+": "+n.corto+".").join(" ")+" La elegís en cada Nido, Corazón, Hongo nodriza y Árbol madre."],["Vida","Lo que resiste una planta cuando se quedó sin bichos que la defiendan."],["Ataque","Cuántos bichos por segundo le saca una planta a quien la sitia."],["Defensa","Cuánto menos daño recibe la planta y su tropa."],["Curación","Cuánta vida recupera por segundo. También ayuda a las plantas vecinas."],["Nivel","Lo que mejora una planta: de 1 a 3. Para subirlo hace falta savia y una etapa igual o mayor."],["Etapa","Lo que evoluciona tu bando: de 1 a 4. Mejora a todos tus bichos y abre niveles y clases nuevas."],["Mutación","La ventaja que elegís al evolucionar. Dura toda la batalla."],["Muro","Protege al Corazón: hay que romperlo antes de tocar a la tropa o a la planta. Se repara solo cuando nadie ataca."],["Torres","Le disparan a los enemigos que se acercan al Corazón."],["Reunir","Junta en un claro los bichos libres de los demás: todos o la mitad."],["Vender","Saca una planta y devuelve la mitad de lo que costó, con mejoras incluidas. El claro queda libre."],["Plantas especiales","Ganás una cada 4 mundos y llevás hasta 3 a cada batalla."],["Ambiente","Cambia cada 4 mundos y trae su peligro: rayos, lava, hielo, eclipses. El círculo rojo avisa dónde va a golpear."]];function a0(){Pa("Cómo se juega",n=>{n.append(Le("p","nota","Una batalla corta que explica cada concepto a medida que lo usás. Es opcional y no cambia tu avance."),ln("Empezar el tutorial","bot f grande",Zo),Le("h3","","Conceptos"));let t=Le("dl","conceptos");fM.forEach(([e,i])=>t.append(Le("dt","",e),Le("dd","",typeof i=="function"?i():i))),n.append(t)})}function _n(){hn&&wa(),be="menu",Pe=-1,vt("modal").hidden=vt("hoja").hidden=!0,vt("juego").hidden=!0,vt("menu").hidden=!1;let n=En<un;tt=Cs(En),tt.nodos.forEach((t,e)=>{if(!t.d&&e%3===0&&(t.d=n?1:2),n&&t.d===2&&(t.d=1,t.k&&(t.k="flor",t.n=1)),n&&t.d===1&&!t.k&&e%2){let i=[...Rr,...or()];t.k=i[e%i.length],t.n=1+e%2}}),Vt.distMeta=51,Vt.alza=.6,Vt.cargar(tt),Jo(),dd(),fd()}var Ch=null;window.alVersion=n=>{Ch=n,be==="menu"&&fd()};function fd(){Ch==="nueva"&&vt("hoja").hidden&&(Ch=null,vt("carga").textContent="Actualizando Brotal…",vt("carga").hidden=!1,setTimeout(()=>Ni.aplicar(),500)),vt("bNueva").hidden=Ch!=="instalar"}function dd(){let n=ws[En],t=Rn[n.amb],e=En<=un;vt("pNom").textContent=n.num+". "+n.nombre,vt("pFra").textContent=e?t.nombre+". "+t.regla:"Se abre al ganar el mundo "+(n.num-1)+".",vt("jugar").textContent=e?En<un?"Volver a jugar":"A brotar":"Cerrado",vt("jugar").classList.toggle("no",!e),vt("ant").classList.toggle("no",!En),vt("sig").classList.toggle("no",En===Ia-1),vt("son1").textContent="Sonido: "+(rs?"sí":"no"),vt("seguir").hidden=!o0()}function o0(){let n=Li("partida",null);return n&&n.v===2&&!n.fin&&n.modo==="solo"&&n.pl&&Array.isArray(n.nodos)&&n.nodos.length===n.pl.n&&Array.isArray(n.esc)&&Array.isArray(n.mut)&&n.mut.length===4&&Rn[n.pl.amb]?n:null}var Oh=()=>Date.now()%1e6+7;function zh(n){cr(n||Cs(En,{semilla:Oh(),mazo:qe}))}function id(){if(tt.pl.tuto)return Zo();tt.pl.num?(En=tt.pl.num-1,zh(null)):cr(Cs(pa(tt.pl.amb,rr),{semilla:Oh(),mazo:qe}))}function cr(n){tt=n,tt.pl.num&&(En=tt.pl.num-1),Pe=-1,Ta=0,Ho=1,Ca=[],Ra=0,vt("vel").textContent="x1",vt("vel").hidden=!!ke,Yo=0,vt("aviso").className="",vt("hoja").hidden=!0,Vt.cargar(tt),Vt.alza=3.1,Vt.dist=64,Vt.distMeta=39,be="jugar",vt("menu").hidden=!0,vt("modal").hidden=!0,vt("juego").hidden=!1,vt("panel").hidden=vt("aviso").hidden=!1,Ns="",as(),Jo()}function Jo(){Vt.medir(innerWidth,innerHeight,100,be==="menu"?vt("abajo").offsetHeight-20:vt("panel").offsetHeight+10);let n=vt("rotulos"),t=Math.min(2,devicePixelRatio||1);n.width=innerWidth*t,n.height=innerHeight*t}function Di(n,t){vt("caja").innerHTML=n;let e=document.createElement("div");e.style.cssText="display:flex;flex-direction:column;gap:8px",t.forEach(([i,s,r])=>{let a=document.createElement("button");a.className="bot "+(r||""),a.textContent=i,a.onclick=s,e.appendChild(a)}),vt("caja").appendChild(e),vt("modal").hidden=!1}function pd(){if(be!=="jugar")return;be="pausa";let n=["Sonido: "+(rs?"sí":"no"),e=>{h0(),e.target.textContent="Sonido: "+(rs?"sí":"no")},"c"],t=["Gráficos "+md[Mi],c0,"c"];if(ke)return Di("<h2>Partida de a dos</h2><p>La batalla sigue mientras mirás esto.</p>",[["Seguir",Ui,"v"],n,t,["Abandonar la partida",_n,"c"]]);tt.pl.tuto||ei("partida",tt),Di("<h2>Pausa</h2><p>"+(tt.pl.num?"Mundo "+tt.pl.num+", ":"")+tt.pl.nombre+". "+Lr(tt.t)+" de batalla.</p>",[["Seguir",Ui,"v"],n,t,["Empezar de nuevo",id,"c"],["Salir al menú",_n,"c"]])}var Ui=()=>{vt("modal").hidden=!0,be="jugar"},Lr=n=>Math.floor(n/60)+":"+String(Math.floor(n%60)).padStart(2,"0"),Rh=["auto",2,1,0],md={auto:"automáticos",2:"altos",1:"medios",0:"bajos"},Mi=Li("graf","auto");Rh.includes(Mi)||(Mi="auto");var l0=()=>{if(Mi!=="auto")return Mi;let n=Li("grafAuto",null);return[0,1,2].includes(n)?n:/iPhone|iPad|iPod/.test(navigator.userAgent)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1?1:2};function c0(n){Mi=Rh[(Rh.indexOf(Mi)+1)%Rh.length],ei("graf",Mi),Mi==="auto"&&ei("grafAuto",null),Vt.calidad(l0()),Ih=Fh=0,ge("toque"),n.currentTarget.textContent="Gráficos "+md[Mi],be==="menu"&&_n()}function h0(){rs=!rs,ei("sonido",rs),!rs&&Hn?Hn.suspend():ge("toque")}function u0(n){be="fin",Pe=-1,Vt.temblor=1.4,ge(n===1?"gana":"pierde"),ar(250);let t=tt.pl.num,e=un,i=tt.modo==="solo";i&&ei("partida",null);let s=null;n===1&&(tt.nodos.forEach((a,l)=>{a.d!==1&&a.d!==3&&(a.d=tt.modo==="coop"&&l%2?3:1,a.k=null,a.n=0),a.fx=a.ax=null}),t&&t>un&&(un=t,ei("mundo",un),s=or().find(a=>!lh(e).includes(a)),s&&qe.length<Ts&&(qe.push(s),ei("equipo",qe)))),tt.esc=[],tt.cl.on=null,vt("panel").hidden=vt("aviso").hidden=vt("modal").hidden=!0,vt("panel").hidden=vt("aviso").hidden=!0;let r=tt;setTimeout(()=>{if(tt!==r||be!=="fin")return;if(!i)return AM(n);if(tt.pl.tuto)return Di(n===1?'<h2>Ya sabés jugar</h2><p>Terminaste el tutorial. Los conceptos quedan en "Cómo se juega".</p>':"<h2>Tu Corazón se oxidó</h2><p>Pasa. Probá de nuevo o andá directo al primer mundo.</p>",[...n===1?[]:[["Repetir el tutorial",Zo,"v"]],["Ir a los mundos",_n,n===1?"v":"c"]]);if(!t)return Di(n===1?"<h2>Ganaste</h2><p>"+Lr(tt.t)+" de batalla.</p>":"<h2>Tu Corazón se oxidó</h2><p>Aguantaste "+Lr(tt.t)+".</p>",[["Otra vez",id,"v"],["Salir al menú",_n,"c"]]);if(n!==1)return Di("<h2>Tu Corazón se oxidó</h2><p>Aguantaste "+Lr(tt.t)+". "+dM()+"</p>",[["Otra vez",id,"v"],...or().length?[["Cambiar mis plantas",()=>{_n(),Uh()},"c"]]:[],["Salir al menú",_n,"c"]]);let a=t===Ia,l=!a&&ws[t].amb!==tt.pl.amb?Rn[ws[t].amb]:null,o=[a?"Volver al menú":"Mundo "+(t+1),()=>{a?_n():(En=t,zh(null))},"v"];Di("<h2>"+(a?"El Óxido se terminó":tt.pl.nombre+" volvió a brotar")+"</h2><p>Ganaste en "+Lr(tt.t)+"."+(a?" Completaste los 50 mundos.":"")+(l?" Ahora viene "+l.nombre+": "+l.regla.charAt(0).toLowerCase()+l.regla.slice(1):"")+"</p>"+(s?'<div class="premio"><img alt="" src="'+Bh(s,2)+'"><div><b>Planta nueva: '+is(s)+"</b><span>"+Dh(Je[s].dato(1))+".</span><span>Plantarla cuesta "+Us(Je[s].costo)+"</span></div></div>":""),[o,...s&&!qe.includes(s)?[["Elegir qué plantas llevo",()=>{_n(),Uh()},"c"]]:[],...a?[]:[["Salir al menú",_n,"c"]]])},3400)}var Dh=n=>n.charAt(0).toUpperCase()+n.slice(1),dM=()=>({fuego:"Cuando un claro titila en rojo, sacá la tropa: se está por prender.",hielo:"No dejes toda la tropa en un solo claro: si se congela, no sale.",rayo:"Repartí la tropa: un rayo mata la mitad de la que encuentre.",arena:"Atacá entre una tormenta de arena y la siguiente.",lava:"Corré la tropa apenas veas el aviso de lava.",esporas:"Repartí los nidos: la nube tóxica frena las crías.",meteoritos:"Tenés 5 segundos para vaciar el claro donde va a caer.",viento:"Aprovechá la ráfaga para atacar lejos y volver.",cristal:"Los espinos llegan más lejos: poné uno cerca de cada frontera.",eclipse:"Juntá savia antes del eclipse y criá tropa mientras dura.",origen:"Repartí la tropa y guardá savia para el eclipse."})[Rn[tt.pl.amb].id]||"Plantá espinos en la frontera y no dejes claros sin tropa.";function f0(){let n=tt.era[1];if(be!=="jugar")return;if(n>=4)return Jn("Ya estás en la última etapa.");if(tt.savia[1]<ts[n])return Jn("Te faltan "+Math.ceil(ts[n]-tt.savia[1])+" de savia para evolucionar.");be="evo";let t=ga[n+1];vt("caja").innerHTML="<h2>Etapa "+(n+1)+"</h2><p>Todos tus bichos pegan y aguantan más"+(n<3?", y tus plantas pueden subir a nivel "+(n+1):"")+". Cuesta "+Us(ts[n])+'. Elegí una mutación:</p><div class="fila"></div><button class="bot c">Ahora no</button>';let e=vt("caja").querySelector(".fila");t.forEach(([i,s,r])=>{let a=document.createElement("button"),l=[...tt.mut[1],i],o=i==="espinas"?Lh("espino3",es[1].espino(3),7.4,1.4):Lh("b"+(n+1)+l.join(),Uo(n+1,l),i==="titanes"?2.5:3,.42);a.className="carta",a.innerHTML='<img alt="" src="'+o+'">'+s+"<small>"+r+"</small>",a.onclick=()=>{Ds("evolucionar",i)&&(ke==="anfitrion"&&Ca.push({e:"evoluciona",d:1}),Ui(),gd(1),Ns="",as())},e.appendChild(a)}),vt("caja").querySelector(".bot").onclick=Ui,vt("modal").hidden=!1,ge("toque")}function gd(n){tt.nodos.forEach((t,e)=>{t.d===n&&t.k&&(Vt.rebote(e),Vt.chispas(t.p,n===1?["#FFF2A8","#B9F27C","#FF9BD2"]:ir[n],t.k==="corazon"?50:9,1.3,2),t.k==="corazon"&&(Vt.onda(t.p,n===1?"#FFF2A8":ir[n][0],6),n===1&&Vt.mirar(e)))}),n===1?(Vt.temblor=.7,ge("evo"),ar(80)):(Jn(pM(n)+" evolucionó a la etapa "+tt.era[n]+".",n===2),ge(n===2?"mal":"toma"))}var pM=n=>n===3?"Tu aliado":tt.modo==="duelo"?"Tu rival":"El Óxido";function Ds(n,t,e){let i=fh(tt,1,[n,t,e]);return i&&n==="reunir"&&(ud=!0),i&&ke==="invitado"&&(s0=performance.now(),hn.seguro({k:"o",n:++hd,o:[n,t,e??null]})),i}function Jn(n,t,e=-1){vt("aviso").textContent=n,vt("aviso").className=t?"mal":"",Yo=3.6,Wo=e}function mM(){if(tt.pl.tuto)return Bs>=0?Fa[Bs].h:"";let n=t=>tt.nodos.some(e=>e.d===1&&e.k===t);return tt.cl.on&&t0[tt.cl.on]?t0[tt.cl.on]:tt.modo==="coop"&&tt.t<12?"Los azules son de tu aliado. Si cae cualquiera de los dos Corazones, pierden.":tt.modo==="duelo"&&tt.t<12?"Tomá el Corazón de tu rival antes de que tome el tuyo.":tt.pl.num!==1?tt.t<9?Rn[tt.pl.amb].regla:"":n("flor")?n("nido")?tt.nodos.filter(t=>t.d===1).length<4?"Tocá un claro vecino y atacalo cuando diga que ganás.":tt.era[1]<2?"Juntá "+ts[1]+" de savia y tocá Evolucionar.":tt.t<200?"Buscá el Corazón de Óxido y tomalo.":"":"Bien. Ahora un Nido, que cría bichos.":"Tocá un claro verde vacío y plantá una Flor solar."}var e0=0;function as(){if(!tt||be==="fin"||vt("juego").hidden)return;let n=tt.era[1],t=ts[n];vt("sav").textContent=Math.floor(tt.savia[1]),vt("ren").textContent="+"+uh(tt,1).toFixed(1).replace(".",","),vt("evo").style.setProperty("--p",n<4?Math.min(1,tt.savia[1]/t):1),vt("evo").classList.toggle("lista",n<4&&tt.savia[1]>=t),vt("evoT").textContent=n<4?tt.savia[1]>=t?"Evolucionar: "+t:"Etapa "+n+": "+Math.floor(tt.savia[1])+"/"+t:"Etapa 4";let e=vt("estadoRed");if(ke){let i=hn.silencio>4?"corte":hn.directo?"directo":"servidor";e.hidden=i!=="corte",i==="corte"&&(e.textContent="Se cortó con "+(tt.modo==="coop"?"tu aliado":"tu rival")+". Esperando "+Math.max(0,Math.ceil(25-hn.silencio))+" s…")}else e.hidden=!0;{let i=tt.nodos.find(s=>s.d===1&&s.k==="corazon");if(i){let s=i.vida/yi(tt,i);s<.5&&e0>=.5&&(Jn("¡Tu Corazón va por la mitad de vida!",!0,tt.nodos.indexOf(i)),ge("alerta")),e0=s}}if(Yo<=0){let i=mM();vt("aviso").textContent=i,vt("aviso").className="",vt("aviso").hidden=!i,Wo=-1}else vt("aviso").hidden=!1;gM()}function ln(n,t,e,i){let s=document.createElement("button");return s.className=t+(i?" no":""),s.innerHTML=n,s.onclick=e,s}var sd=n=>({comun:"comunes",veloz:"veloces"})[n.id]||n.nombre.toLowerCase()+(/[rn]$/.test(n.nombre)?"es":"s"),Sa=n=>{let t=n.map((e,i)=>[e,i]).filter(e=>e[0]>.05).sort((e,i)=>i[0]-e[0]);return t.length===1?t[0][1]?sd(ui[t[0][1]]):"":t.slice(0,3).map(([e,i])=>Math.round(e*100)+"% "+sd(ui[i])).join(", ")},Ir=-1;function gM(){let n=vt("panel"),t=Pe>=0?tt.nodos[Pe]:null,e=tt.savia[1],i,s,r=t?tt.nodos.reduce((u,m,p)=>u+(m.d===1&&p!==Pe?ma(tt,m):0),0):0,a=t&&(t.ax?"Aviso: "+{fuego:"fuego",hielo:"hielo",rayo:"rayo",lava:"lava",veneno:"nube tóxica",meteorito:"meteorito"}[t.ax]:lM[t.fx]),l=u=>u+(u===1?" bicho":" bichos"),o=()=>ln(Ir===Pe?"¿Seguro? <b>+"+wo(t)+"</b>":"Vender "+Us("+"+wo(t)),"bot "+(Ir===Pe?"f":"c"),()=>{if(Ir!==Pe){Ir=Pe,Ns="",as();return}Ir=-1;let u=Ds("vender",Pe);u&&(Jn("Vendida por "+u+" de savia. El claro quedó libre."),Vt.chispas(t.p,["#FFC83D","#FFF2A8"],20,1),ge("planta"),Ns="",as())}),c=()=>{let u=ui[t.cr];return ln("<span>Cría bichos <b>"+sd(u)+"</b></span><u>Cambiar</u>","cria",d0)},h=(u,m)=>ln(u,"bot c",()=>{let p=Ds("reunir",Pe,m);Jn(p?"Marchan "+p+" bichos.":"No hay bichos libres para mover."),ge(p?"marcha":"no")},!r),d=()=>[h(t.d===3?"Mandar todos":"Reunir todos",1),h(t.d===3?"Mandar la mitad":"Reunir mitad",.5)];if(!t)i="nada"+tt.modo,s=()=>{n.append(Aa("Tocá un claro del planeta",""),Ea(ln("Mi Corazón","bot c",()=>td(1)),...tt.modo==="coop"?[ln("Aliado","bot c",()=>td(3))]:[],ln(tt.modo==="coop"?"Enemigo":"Corazón enemigo","bot c",()=>td(2))))};else if(t.d===1){let u=t.k==="corazon"?tt.era[1]:t.n,m=Fo(tt,1),p=t.k&&t.k!=="corazon"&&t.n<3?Ro(t):0,S=[...Rr,...tt.mazo[1]];i=["mio",Pe,Ir,t.cr,t.mu,t.to,Math.ceil(t.mv),tt.era[1],e>=fa,e>=(wr.costo[t.mu]||0),e>=(As.costo[t.to]||0),Sa(t.mx),t.k,u,m,Math.floor(t.tr),Math.ceil(t.vida),r>0,e>=p,a,S.map(g=>e>=Je[g].costo).join()].join(),s=()=>{let g=(a?a+" · ":"")+l(Math.floor(t.tr))+(t.tr>=1&&Sa(t.mx)?": "+Sa(t.mx):"");if(t.k)if(t.k==="corazon")n.append(Aa("Corazón, etapa "+u,g),Go(Vo("corazon",u,t)),c(),xM(t),Ea(...d()));else{let x=Je[t.k].dato;if(n.append(Aa(is(t.k)+", nivel "+t.n,g),Go(Vo(t.k,t.n,t)),To(t.k)?c():Qf(Dh(x(t.n))+".")),t.n<3){let M=document.createElement("p"),F=hi(t.k,t.n+1);M.className="prox",M.innerHTML="<b>Nivel "+(t.n+1)+"</b> "+Us(p)+" "+x(t.n+1)+". Vida "+F.vida+".",n.append(M)}n.append(Ea(...t.n>=3?[]:[t.n>=m?ln("Falta evolucionar","bot c",f0):ln("Subir "+Us(p),"bot v",()=>{Ds("subir",Pe)?(Vt.rebote(Pe),Vt.chispas(t.p,["#FFF2A8","#B9F27C"],24,1.1,1.5),ge("planta")):(Jn("Te falta savia."),ge("no"))},e<p)],...d(),o()))}else{let x=document.createElement("div");x.className="plantar"+(S.length>3?" seis":""),x.append(...S.map(M=>ln('<img alt="" src="'+Bh(M)+'"><span>'+is(M)+"<small>"+Je[M].corto+"</small>"+Us(Je[M].costo)+"</span>","carta",()=>{Ds("construir",Pe,M)?(Vt.chispas(t.p,["#B9F27C","#FFF2A8"],18,1),ge("planta"),ar(15)):(Jn("Te falta savia: "+is(M)+" cuesta "+Je[M].costo+"."),ge("no"))},e<Je[M].costo))),n.append(Aa("Claro libre",g),x,Ea(...d()))}}}else if(t.d===3)i=["ali",Pe,t.k,t.n,Math.floor(t.tr),Math.ceil(t.vida),r>0,a].join(),s=()=>n.append(Aa(t.k?is(t.k)+" de tu aliado":"Claro de tu aliado",(a?a+" · ":"")+l(Math.floor(t.tr))),...t.k?[Go(Vo(t.k,Ss(tt,t),t))]:[],Qf("Podés cruzar por acá y mandarle bichos para defender."),Ea(...d()));else{let u=Io(tt,1,Pe,ba?.5:1),m=er(tt,1,Pe).length,p=m?Po(tt,1,Pe,u):0,S=m?u<1?1:p>1.35?4:p>.8?3:2:0,g=tt.modo==="duelo"||!Qm[t.k];i=["otro",Pe,t.d,t.k,t.n,Math.ceil(t.tr),u,S,ba,a,Math.ceil(t.vida),Math.ceil(t.mv),t.to,Sa(t.mx)].join(),s=()=>{var x;n.append(Aa(t.d===2?t.k?g?is(t.k)+(tt.modo==="duelo"?" rival":" de Óxido"):Qm[t.k]:tt.modo==="duelo"?"Claro rival":"Claro oxidado":"Claro salvaje",(a?a+" · ":"")+Math.ceil(t.tr)+" defienden"+(Sa(t.mx)?": "+Sa(t.mx):"")),...t.d===2&&t.k?[Go(Vo(t.k,Ss(tt,t),t))]:[],Qf(["Está lejos: primero tomá un claro vecino.","No tenés bichos libres al lado.","Con "+u+" bichos perdés.","Con "+u+" bichos está parejo.","Con "+u+" bichos ganás."][S]+(t.mu?" Tiene un muro de "+Math.ceil(t.mv)+": los taladros lo rompen el triple de rápido.":"")+(t.d===2&&t.k&&g?" "+Dh(((x=Je[t.k])==null?void 0:x.dato(t.n))||"")+".":""))),m&&n.append(Ea(ln("Atacar con "+u,"bot f",()=>{Ds("atacar",Pe,ba?.5:1)?(Jn("¡Al ataque!"),ge("marcha"),ar(20)):ge("no")},u<1),ln(ba?"Va la mitad":"Van todos","bot c",()=>{ba=!ba,ge("toque")})))}}if(i!==Ns){let u=n.offsetHeight;Ns=i,n.textContent="",s(),Math.abs(n.offsetHeight-u)>4&&Jo()}}function xM(n){let t=tt.savia[1],e=document.createElement("div");e.className="obras";let i=(s,r,a,l,o,c)=>{let h=a.costo[r],d=ln("<b>"+s+(r?" "+r:"")+"</b><small>"+(r?c:l)+"</small>"+(r<3?"<span>"+(r?"Mejorar ":"Hacer ")+Us(h)+"</span>":"<span>Al máximo</span>"),"obra",()=>{r>=3||(Ds(o,Pe)?(Vt.rebote(Pe),Vt.onda(n.p,"#FFF2A8",3),ge("planta"),ar(30),Ns="",as()):(Jn("Te falta savia: cuesta "+h+"."),ge("no")))},r<3&&t<h);e.append(d)};return i("Muro",n.mu,wr,"Protege al Corazón y su tropa","muro","Resiste "+Math.ceil(n.mv)+"/"+Cr(n)),i("Torres",n.to,As,"Disparan al que se acerca","torre","Sacan "+String(As.pega[n.to-1]).replace(".",",")+" por segundo"),e}var _M=n=>Lh("cl"+n+tt.era[1]+tt.mut[1].join(),()=>_a(tt.era[1],tt.mut[1],n),2.5,.5);function d0(){if(be!=="jugar")return;be="evo";let n=Pe,t=tt.nodos[n];vt("caja").innerHTML="<h2>¿Qué bichos cría?</h2><p>Cambiar cuesta "+Us(fa)+'. Los que ya nacieron no cambian.</p><div class="clases"></div><button class="bot c">Cerrar</button>';let e=vt("caja").querySelector(".clases");ui.forEach((i,s)=>{let r=i.era>tt.era[1],a=ln('<img alt="" src="'+_M(s)+'"><b>'+i.nombre+"</b><small>"+(r?"Se abre en la etapa "+i.era:i.corto)+"</small>","carta"+(t.cr===s?" puesta":""),()=>{if(r){ge("no");return}if(t.cr===s)return Ui();Ds("clase",n,s)?(ge("planta"),Ui(),Ns="",as()):(ge("no"),a.querySelector("small").textContent="Te falta savia")},r);e.append(a)}),vt("caja").querySelector(".bot").onclick=Ui,vt("modal").hidden=!1,ge("toque")}var Aa=(n,t)=>{let e=document.createElement("div");e.className="cab";let i=document.createElement("h2"),s=document.createElement("p");return i.textContent=n,s.textContent=t,e.append(i,s),e},Qf=n=>{let t=document.createElement("p");return t.textContent=n,t},Go=n=>{let t=document.createElement("div");return t.innerHTML=n,t.firstChild},Ea=(...n)=>{let t=document.createElement("div");return t.className="fila",t.append(...n),t},td=n=>{let t=tt.nodos.findIndex(e=>e.d===n&&e.k==="corazon");kh(t),Vt.mirar(t)};function kh(n){if(Pe=n,Ir=-1,n>=0&&ge("toque"),as(),n>=0){let t=Vt.proyectar(tt.nodos[n].p,.5);(!t||t.x<innerWidth*.14||t.x>innerWidth*.86||t.y>vt("panel").getBoundingClientRect().top-40||t.y<130)&&Vt.mirar(n)}}function Xo(n){for(let t of n){if(t.e==="captura"){let e=tt.nodos[t.i].p,i=t.d===1;Vt.onda(e,ir[t.d][0],3.4),Vt.chispas(e,i?["#B9F27C","#FF9BD2","#FFF2A8"]:ir[t.d],34,1.3),i?(ge("toma"),ar(35),Vt.temblor=Math.max(Vt.temblor,.3)):t.antes===1&&(Jn("Perdiste un claro. Tocá para verlo.",!0,t.i),ge("mal"),ar(90))}if(t.e==="sitio"&&t.d===2&&t.contra===1&&(Jn(tt.nodos[t.i].k?"¡Atacan tu "+is(tt.nodos[t.i].k)+"! Tocá para verlo.":"¡Te atacan! Tocá para verlo.",!0,t.i),ge("alerta")),t.e==="sitio"&&t.d===2&&t.contra===3&&tt.nodos[t.i].k==="corazon"&&(Jn("¡Atacan el Corazón de tu aliado!",!0,t.i),ge("alerta")),(t.e==="tiro"||t.e==="mordida"||t.e==="lanza")&&(Vt.tiro(tt.nodos[t.i].p,t.a,t.e==="mordida"?"#FF5E8E":t.d===1?t.e==="lanza"?"#FFF2A8":"#E9A6FF":ir[t.d][0]),ge(t.e==="tiro"?"tiro":"lanza"),t.e==="mordida"&&Vt.rebote(t.i)),t.e==="bum"&&(Vt.chispas(tt.nodos[t.i].p,["#FFE45C","#FF7A33","#FFFFFF"],50,1.7),Vt.onda(tt.nodos[t.i].p,"#FFC83D",5),Vt.temblor=Math.max(Vt.temblor,.7),ge("trueno")),t.e==="aviso"&&t.d===1&&(Jn(oM[ci[t.x]]+". Tocá para verlo.",!0,t.i),ge("alerta")),t.e==="golpe"){let e=ci[t.x];Vt.golpe(e,tt.nodos[t.i].p),(e==="rayo"||e==="meteorito")&&ge("trueno"),t.d===1&&ar(60)}if(t.e==="muro"){let e=tt.nodos[t.i].p;Vt.chispas(e,["#C9D4E8","#8A93A8","#FFE0A0"],40,1.4),Vt.temblor=Math.max(Vt.temblor,.6),ge("trueno"),t.d===1&&Jn("¡Rompieron tu muro!",!0,t.i)}t.e==="clima"&&ge(t.on?"alerta":"toque"),t.e==="baja"&&t.p&&Vt.chispas(t.p,ir[t.d],8,.9),t.e==="evoluciona"&&gd(t.d),t.e==="fin"&&u0(t.d)}}function vM(){let n=vt("rotulos"),t=Math.min(2,devicePixelRatio||1),e=n.getContext("2d");if(e.setTransform(t,0,0,t,0,0),e.clearRect(0,0,innerWidth,innerHeight),be==="menu"||be==="fin")return;let i=["#FFFFFF","#C9F77F","#FF8A4A","#9ADBFF"],s=(r,a,l,o,c)=>{e.font="800 "+c+"px Baloo,sans-serif";let h=Math.max(c*1.55,e.measureText(l).width+c*.9),d=c*1.4;e.fillStyle="rgba(18,59,58,.9)",e.beginPath(),e.arc(r-h/2+d/2,a,d/2,Math.PI/2,Math.PI*1.5),e.arc(r+h/2-d/2,a,d/2,-Math.PI/2,Math.PI/2),e.fill(),e.fillStyle=o,e.textAlign="center",e.textBaseline="middle",e.fillText(l,r,a+c*.08)};tt.nodos.forEach((r,a)=>{let l=Vt.proyectar(r.p,.3);if(!l)return;let o=r.d?Math.floor(r.tr):Math.ceil(r.tr);if(tt.cl.on==="arena"&&r.d!==1&&r.d!==3)return e.globalAlpha=Math.min(1,(l.v-.12)*5),s(l.x,l.y+1230/Vt.dist*innerWidth/412,"?",i[r.d],16);let c=r.d===1&&!r.k;o<1&&r.d&&!c||(e.globalAlpha=Math.min(1,(l.v-.12)*5),s(l.x,l.y+1230/Vt.dist*innerWidth/412,o<1?"+":String(o),o<1?"#FFC83D":i[r.d],Pe===a||o<1?20:16))}),tt.nodos.forEach((r,a)=>{if(!r.k||!r.d)return;let l=yi(tt,r),o=r.k==="corazon";if(!o&&r.vida>l-.6)return;let c=Vt.proyectar(r.p,.3);if(!c)return;let h=41/Vt.dist*innerWidth/412,d=(o?62:40)*h,u=c.y+(o?48:46)*h,m=Math.max(0,Math.min(1,r.vida/l));e.globalAlpha=Math.min(1,(c.v-.12)*5);let p=(S,g,x)=>{e.fillStyle=x,e.beginPath(),e.arc(c.x-d/2,u,g,Math.PI/2,Math.PI*1.5),e.arc(c.x-d/2+S,u,g,-Math.PI/2,Math.PI/2),e.fill()};p(d,5,"rgba(18,59,58,.92)"),r.mu&&r.mv>0&&(e.fillStyle="#E4EAF5",e.fillRect(c.x-d/2,u+7,d*r.mv/Cr(r),3.5)),m>0&&p(d*m,3,m<.35?"#FF4D5E":["","#8BF07A","#FFA04A","#7CC8FF"][r.d])});for(let r of tt.esc){if(!r.pos)continue;let a=Vt.proyectar(r.pos,1.5);a&&(e.globalAlpha=Math.min(1,(a.v-.12)*5),s(a.x,a.y-(r.sitio?34:6),String(Math.ceil(r.n)),i[r.d],15))}e.globalAlpha=1}var ss=new Map,qo=0,rd=0,lr=vt("lienzo");lr.addEventListener("pointerdown",n=>{ss.set(n.pointerId,[n.clientX,n.clientY]);try{lr.setPointerCapture(n.pointerId)}catch{}if(ss.size===1)qo=0,Vt.dedo=!0,Vt.vel=[0,0];else{qo=99;let[t,e]=[...ss.values()];rd=Math.hypot(t[0]-e[0],t[1]-e[1])}});lr.addEventListener("pointermove",n=>{let t=ss.get(n.pointerId);if(!t)return;let e=n.clientX-t[0],i=n.clientY-t[1];if(ss.set(n.pointerId,[n.clientX,n.clientY]),ss.size===1)qo+=Math.hypot(e,i),qo>8&&Vt.arrastrar(e,i);else if(ss.size===2){let[s,r]=[...ss.values()],a=Math.hypot(s[0]-r[0],s[1]-r[1]);a>10&&(Vt.distMeta=Math.max(28,Math.min(64,Vt.distMeta*rd/a))),rd=a}});var p0=n=>{if(ss.delete(n.pointerId)&&(ss.size||(Vt.dedo=!1),n.type==="pointerup"&&qo<=8&&be==="jugar")){let t=-1,e=52;tt.nodos.forEach((i,s)=>{let r=Vt.proyectar(i.p,.8);if(r){let a=Math.hypot(r.x-n.clientX,r.y-n.clientY);a<e&&(e=a,t=s)}}),kh(t)}};lr.addEventListener("pointerup",p0);lr.addEventListener("pointercancel",p0);var Hn=null,ad=null,n0={},Th=0,pn=(n,t,e,i,s=0,r)=>{let a=Hn.createOscillator(),l=Hn.createGain(),o=Hn.currentTime+s;a.type=e,a.frequency.setValueAtTime(n,o),r&&a.frequency.exponentialRampToValueAtTime(r,o+t),l.gain.setValueAtTime(1e-4,o),l.gain.exponentialRampToValueAtTime(i,o+.012),l.gain.exponentialRampToValueAtTime(1e-4,o+t),a.connect(l),l.connect(ad),a.start(o),a.stop(o+t+.02)};function m0(){Hn||(Hn=new(window.AudioContext||window.webkitAudioContext),ad=Hn.createDynamicsCompressor(),ad.connect(Hn.destination)),Hn.state!=="running"&&Hn.resume()}function ge(n){if(!rs)return;let t=performance.now();if(!(t-(n0[n]||0)<90)){n0[n]=t;try{m0(),{toque:()=>pn(520,.09,"sine",.16,0,700),planta:()=>{pn(260,.18,"triangle",.22,0,520),pn(780,.2,"sine",.14,.1)},marcha:()=>[0,.09,.18].forEach((e,i)=>pn(170+i*45,.1,"triangle",.22,e)),toma:()=>[392,523,659].forEach((e,i)=>pn(e,.24,"triangle",.18,i*.07)),evo:()=>[262,330,392,523,659,784].forEach((e,i)=>{pn(e,.5,"triangle",.17,i*.08),pn(e*2,.4,"sine",.07,i*.08+.04)}),lanza:()=>pn(300,.3,"triangle",.16,0,760),trueno:()=>{pn(95,.7,"sawtooth",.16,0,32),pn(1400,.09,"square",.05,0,200)},tiro:()=>pn(900,.12,"sine",.06,0,380),alerta:()=>{pn(330,.16,"square",.06),pn(262,.22,"square",.06,.17)},mal:()=>pn(190,.45,"sawtooth",.1,0,70),no:()=>pn(170,.12,"triangle",.14),gana:()=>[392,494,587,784,988,1175].forEach((e,i)=>{pn(e,.6,"triangle",.18,i*.13),pn(e/2,.6,"sine",.12,i*.13)}),pierde:()=>[330,277,220,165].forEach((e,i)=>pn(e,.6,"triangle",.18,i*.22))}[n]()}catch{}}}var yM=[0,3,5,7,10,12,15,17],ed=3;(function n(){let t=430;try{if(rs&&Hn&&Hn.state==="running"&&!document.hidden&&tt){let e=be==="jugar"&&tt.esc.some(s=>s.pelea);t=e?230:430,ed=Math.max(0,Math.min(7,ed+[-2,-1,-1,1,1,2][Math.floor(Math.random()*6)]));let i=196*Math.pow(2,tt.pl.amb%5/8);Math.random()<.72&&pn(i*Math.pow(2,yM[ed]/12),.7,"sine",.055),Th%4===0&&pn(i/2*(Th%16<8?1:1.122),e?.5:1.5,"triangle",.075),e&&Th%2&&pn(72,.1,"sine",.16,0,42),Th++}}catch{}setTimeout(n,t)})();var ar=n=>{if(navigator.vibrate)try{navigator.vibrate(n)}catch{}},od=0,Nh=0,Fh=0,Ih=0,nd=0;function g0(n){let t=be==="jugar"||ke&&(be==="evo"||be==="pausa"),e=ke&&hn.silencio>4;if(ke&&t){if(hn.silencio>25)return E0();if(ke==="invitado"&&pi&&(pi.a>=hd||performance.now()-s0>1500)){let i=pi;pi=null;let s=tt.fin,r=Pf(tt,i);if(r&&(Xo(r.filter(a=>a.e!=="fin"&&!(a.e==="evoluciona"&&a.d===1))),tt.fin&&!s)){Xo([{e:"fin",d:tt.fin}]);return}}}if(t&&!e){Ta+=n*Ho;let i=0;for(;Ta>=.05&&i++<12;){Ta-=.05;let s=Rf(tt,.05);if(ke==="anfitrion"&&Ca.push(...s),Xo(ke==="invitado"?s.filter(r=>r.e==="tiro"||r.e==="baja"):s),be==="fin")break}Ta>.5&&(Ta=0)}ke==="anfitrion"&&(t||be==="fin")&&!e&&(Ra-=n,Ra<=0&&!(be==="fin"&&xd)&&x0()),Yo>0&&(Yo-=n),nd+=n,nd>.15&&(nd=0,be==="jugar"&&(as(),uM()),Vt.guia(tt&&tt.pl.tuto&&be==="jugar"?Fa[Bs].donde():-1))}var xd=!1;function x0(){let n=If(tt,Ca,Ph);Ca=[],Ra=hn.directo?.13:.3,tt.fin?(xd=!0,hn.seguro({k:"f",f:n})):hn.enviar({k:"f",f:n})}function _d(n){Nh=requestAnimationFrame(_d);let t=n-od;if(t<14)return;od=n;let e=Math.min(.06,t/1e3);g0(e),Vt.cuadro(!ke&&(be==="pausa"||be==="evo")?e*.25:e,Pe,be==="menu"||be==="fin"),vM(),t<400&&(Ih++,t>36&&Fh++,Ih>=60&&(Fh>32&&!window.sinAlivio&&Mi==="auto"&&Vt.aliviar()&&ei("grafAuto",Vt.nivel),Ih=Fh=0))}window.atras=()=>vt("hoja").hidden?be==="menu"||be==="carga"?!1:(be==="jugar"?pd():be==="pausa"||be==="evo"?Ui():_n(),!0):(v0(),!0);window.pausarApp=()=>{ke||(be==="evo"&&Ui(),pd()),Hn&&Hn.state==="running"&&Hn.suspend()};document.addEventListener("visibilitychange",()=>{cancelAnimationFrame(Nh),document.hidden?window.pausarApp():(od=performance.now(),Nh=requestAnimationFrame(_d))});document.addEventListener("contextmenu",n=>n.preventDefault());window.addEventListener("resize",()=>{Vt&&Jo()});document.addEventListener("pointerdown",()=>{if(rs)try{m0()}catch{}},!0);vt("ant").onclick=()=>{En&&(En--,ge("toque"),_n())};vt("sig").onclick=()=>{En<Ia-1&&(En++,ge("toque"),_n())};vt("jugar").onclick=()=>{En<=un?zh(null):ge("no")};vt("seguir").onclick=()=>{let n=o0();n&&cr(Nf(n))};vt("bAyuda").onclick=a0;vt("bNueva").onclick=()=>Ni.instalar();vt("bMapa").onclick=y0;vt("bPlantas").onclick=()=>Uh();vt("bIA").onclick=b0;vt("bDos").onclick=vd;vt("graf1").onclick=c0;vt("graf1").textContent="Gráficos "+md[Mi];vt("son1").onclick=()=>{h0(),dd()};vt("evo").onclick=f0;vt("pau").onclick=pd;vt("vel").onclick=()=>{Ho=Ho===1?2:1,vt("vel").textContent="x"+Ho,ge("toque")};vt("aviso").onclick=()=>{Wo>=0&&(Vt.mirar(Wo),kh(Wo))};lr.addEventListener("webglcontextlost",n=>{n.preventDefault(),be==="jugar"&&!ke&&ei("partida",tt),vt("carga").hidden=!1});lr.addEventListener("webglcontextrestored",()=>location.reload());function MM(){let n=new la({alpha:!0,antialias:!0,preserveDrawingBuffer:!0}),t=new ds,e=new wn(28,1,.1,50),i=new De(_a(2,["alas"]),Vt.mat),s=new $s("#FFF1D0",3);return n.toneMapping=br,n.setSize(512,512,!1),s.position.set(-3,5,5),i.rotation.y=.35,t.add(i,s,new Js("#fff","#8A78C0",2)),e.position.set(0,1.1,3.4),e.lookAt(0,.56,0),n.render(t,e),n.domElement.toDataURL()}var ld=null,_0="linear-gradient(rgba(18,40,58,.38),rgba(18,40,58,.38)),";function Pa(n,t,e){ld=e||null,vt("hTit").textContent=n;let i=vt("hCuerpo");i.textContent="",vt("hoja").hidden=!1,i.scrollTop=0,t(i),ge("toque")}function v0(){let n=ld;ld=null,vt("hoja").hidden=!0,n&&n(),be==="menu"&&(dd(),fd())}vt("hCerrar").onclick=v0;var Le=(n,t,e)=>{let i=document.createElement(n);return t&&(i.className=t),e!==void 0&&(i.innerHTML=e),i};function y0(){Pa("50 mundos",n=>{let t=null;Rn.forEach((e,i)=>{let s=Mh[i],r=ws.filter(c=>c.amb===i),a=Le("section","zona");a.style.background=_0+s.cielo[1],a.append(Le("h3","",e.nombre),Le("p","",e.regla));let l=Le("div","mundos");r.forEach(c=>{let h=c.num-1,d=ln("<b>"+c.num+"</b>"+c.nombre,h<un?"hecho":h===un?"actual":"cerrado",()=>{if(h>un){ge("no");return}En=h,vt("hoja").hidden=!0,_n(),ge("toque")});d.disabled=h>un,h===un&&(t=a),l.append(d)}),a.append(l);let o=Es[i];o&&r.length===4&&a.append(Le("p","gana",(un>=r[3].num?"Ganaste: ":"Premio: ")+is(o))),n.append(a)}),t&&setTimeout(()=>t.scrollIntoView({block:"center"}),0)})}function Uh(n){Pa("Mis plantas",t=>{let e=Le("p","nota"),i=()=>{e.textContent=or().length?"Llevás "+qe.length+" de "+Ts+" especiales a la batalla, además de las 3 básicas.":"Ganás una planta nueva cada 4 mundos. Podés llevar hasta 3 a cada batalla."};i(),t.append(e),Object.keys(Je).forEach(s=>{let r=Je[s],a=Rr.includes(s),l=Es.indexOf(s),o=a||or().includes(s),c=Le("article","planta"+(o?"":" falta")),h=Le("img");h.alt="",h.src=Bh(s,o?2:1);let d=Le("div");if(d.append(Le("h3","",r.nombre),Go(Vo(s,1)),Le("table","",[1,2,3].map(u=>"<tr><th>"+(u===1?"Plantar":"Nivel "+u)+'</th><td class="pr">'+Us(ch(s,u))+"</td><td>"+Dh(r.dato(u))+". Vida "+hi(s,u).vida+"</td></tr>").join(""))),!o)d.append(Le("p","gana","Se gana en el mundo "+(l+1)*4));else if(!a){let u=ln("","bot",()=>{if(qe.includes(s))qe=qe.filter(p=>p!==s);else if(qe.length>=Ts){e.textContent="Ya llevás "+Ts+". Sacá una para sumar "+r.nombre+".",vt("hCuerpo").scrollTop=0,ge("no");return}else qe=[...qe,s];ei("equipo",qe),ge("toque"),i(),m()}),m=()=>{let p=qe.includes(s);u.textContent=p?"La llevás. Tocá para sacarla":"Llevar a la batalla",u.className="bot "+(p?"v":"c")};m(),d.append(u)}c.append(h,d),t.append(c)})},n)}function M0(n){let t=Le("div","ambs"),e=ws[Math.min(Ia-1,un)].amb;sr>e&&(sr=0);let i=Le("p","nota");Rn.forEach((r,a)=>{let l=ln(r.nombre,"",()=>{sr=a,s(),ge("toque")});l.style.background=_0+Mh[a].cielo[1],l.disabled=a>e,t.append(l)});let s=()=>{[...t.children].forEach((r,a)=>r.setAttribute("aria-pressed",a===sr)),i.textContent=Rn[sr].regla};s(),n.append(Le("h3","","Ambiente"),t,i),e<Rn.length-1&&i.after(Le("p","nota","Los demás se abren al avanzar en los mundos."))}function cd(n,t,e,i,s){let r=Le("div","fila");e.forEach((l,o)=>r.append(ln(l,"bot c",()=>{s(o),a(o),ge("toque")})));let a=l=>[...r.children].forEach((o,c)=>{o.className="bot "+(c===l?"v":"c"),o.setAttribute("aria-pressed",c===l)});a(i),n.append(Le("h3","",t),r)}var bM=n=>{or().length&&n.append(Le("p","nota","Plantas especiales que llevás: "+(qe.map(is).join(", ")||"ninguna")+"."))};function b0(){Pa("Contra la IA",n=>{n.append(Le("p","nota","Una batalla suelta, sin internet. No cambia tu avance en los mundos.")),M0(n),cd(n,"Dificultad",Co.map(t=>t[0]),rr,t=>{rr=t}),bM(n),n.append(ln("Jugar","bot f grande",()=>cr(Cs(pa(sr,rr),{semilla:Oh(),mazo:qe}))))})}function vd(){Pa("Dos jugadores",n=>{n.append(Le("p","nota","Cada uno en su teléfono, con internet y la misma versión de Brotal."));let t=Le("input");t.placeholder="Código de tu amigo",t.maxLength=200,t.autocomplete="off",t.setAttribute("autocapitalize","characters"),t.setAttribute("aria-label","Código de tu amigo");let e=Le("p","nota mal");e.hidden=!0;let i=()=>{let a=$f(t.value);if(!a){e.textContent="Ese código no está completo. Son 7 letras y números.",e.hidden=!1,ge("no");return}t.blur(),i0(a,!1)};t.onkeydown=a=>{a.key==="Enter"&&i()},n.append(Le("h3","","Tengo un código"),t,e,ln("Entrar a la partida","bot v grande",i),Le("h3","corte","Quiero invitar"));let s=Le("div","bloque");cd(n,"Cómo juegan",["Juntos contra la IA","Uno contra uno"],Pr==="coop"?0:1,a=>{Pr=a?"duelo":"coop",r()}),n.append(s);let r=()=>{s.textContent="",M0(s),Pr==="coop"&&cd(s,"Dificultad",Co.map(a=>a[0]),rr,a=>{rr=a}),s.append(Le("p","nota",Pr==="coop"?"Cada uno tiene su Corazón y usa sus propias plantas especiales. Si cae uno de los dos, pierden.":"Para que sea parejo, los dos juegan con tus plantas especiales"+(qe.length?": "+qe.map(is).join(", "):": por ahora ninguna")+"."))};r(),n.append(ln("Crear partida","bot f grande",()=>i0(Sh(),!0)))})}function wa(){let n=hn;hn=null,ke=null,pi=null,n&&n.cerrar()}function i0(n,t){hn&&wa();let e,i,s='Jugá conmigo a Brotal. Abrí "Dos jugadores" y poné este código: '+n;Pa(t?"Tu partida":"Entrando",a=>{i=Le("p","nota",t?"Pasale este código a tu amigo. No cierres Brotal por mucho rato mientras lo esperás.":"Buscando la partida "+n+". Tu amigo tiene que tener Brotal abierto."),a.append(i),t&&(a.append(Le("div","codigo",n)),a.append(ln("Mandar por WhatsApp u otra app","bot v grande",()=>{try{window.Telefono?window.Telefono.compartir(s):navigator.share&&navigator.share({text:s})}catch{}}))),e=Le("p","nota"),e.setAttribute("aria-live","polite"),e.textContent="Conectando…",a.append(e,ln("Cancelar","bot c",()=>{wa(),vd()}))},()=>{hn&&!ke&&wa()});let r=hn=new ko(n,t,{estado:a=>{hn===r&&!ke&&(e.textContent=a==="conectando"?"Conectando…":r.otro?"Conectados. Preparando la batalla…":t?"Listo. Esperando a tu amigo…":"Buscando a tu amigo…")},error:()=>{hn===r&&!ke&&(e.textContent="No se puede conectar. Fijate si tenés internet; sigo intentando.")},junto:()=>{hn===r&&(e.textContent="Conectados. Preparando la batalla…",ge("toma"),t||r.seguro({k:"mazo",v:5,mazo:qe}))},mensaje:a=>{hn===r&&SM(a,t,e)}},window.SALA||{})}var S0=[];function SM(n,t,e){if(!(!n||typeof n!="object")){if(n.k==="chau"){if(ke&&be!=="fin")return E0(!0);if(ke){let i=vt("caja");return wa(),vt("modal").hidden||Di("<h2>Tu amigo salió</h2><p>La partida de a dos terminó.</p>",[["Salir al menú",_n,"v"]]),i}return}if(n.k==="version"){e.textContent="Tienen versiones distintas de Brotal. Instalen la misma en los dos teléfonos.";return}if(t){if(n.k==="mazo"&&!ke){if(n.v!==5){hn.seguro({k:"version"}),e.textContent="Tienen versiones distintas de Brotal. Instalen la misma en los dos teléfonos.";return}S0=(Array.isArray(n.mazo)?n.mazo:[]).filter(i=>Es.includes(i)).slice(0,Ts),A0()}if(n.k==="o"&&ke&&Number.isInteger(n.n)&&n.n>Ph&&(Ph=n.n,be!=="fin")){let i=tt.modo==="duelo"?2:3,s=tt.era[i];if(fh(tt,i,n.o),tt.era[i]>s){let r={e:"evoluciona",d:i};Ca.push(r),Xo([r])}Ra=Math.min(Ra,.05)}}else{if(n.k==="ini"){let i=Df(n.g);if(!i)return;ke="invitado",hd=0,pi=null,cr(i)}n.k==="f"&&ke&&(pi=pi&&Array.isArray(pi.v)&&n.f&&Array.isArray(n.f.v)?{...n.f,v:[...pi.v,...n.f.v].slice(-60)}:n.f,(!pi||!Number.isInteger(pi.a))&&(pi=null))}}}function A0(){let n=Cs(pa(sr,rr,Pr),{modo:Pr,semilla:Oh(),mazo:qe,mazo2:Pr==="duelo"?qe:S0});ke="anfitrion",Ph=0,xd=!1,hn.seguro({k:"ini",g:Lf(n,sr,rr)}),cr(n)}function AM(n){let t=tt.modo==="coop";Di(n===1?"<h2>"+(t?"Ganaron juntos":"Le ganaste")+"</h2><p>"+Lr(tt.t)+" de batalla.</p>":"<h2>"+(t?"Cayó un Corazón":"Ganó tu rival")+"</h2><p>"+Lr(tt.t)+" de batalla."+(t?" Mándense bichos cuando ataquen al otro.":"")+"</p>",[...ke==="anfitrion"?[["Jugar otra",A0,"v"]]:[],["Salir al menú",_n,ke==="anfitrion"?"c":"v"]]),ke==="invitado"&&vt("caja").querySelector("p").append(' Si tu amigo toca "Jugar otra", arranca sola.')}function E0(n){let t=ke==="anfitrion",e=tt.modo==="coop";wa(),be="corte",vt("estadoRed").hidden=!0,Di("<h2>Quedaste solo</h2><p>"+(n?"Tu amigo salió de la partida.":"Se perdió la conexión con tu amigo.")+(t?" Podés terminarla: la IA maneja "+(e?"a tu aliado.":"a tu rival."):"")+"</p>",[...t?[["Seguir contra la IA",()=>{e?tt.cpu=[2,3]:(tt.cpu=[2],tt.fac[2]=.9),Ui()},"v"]]:[],["Salir al menú",_n,t?"c":"v"]])}window.B={tutorial:Zo,ayuda:a0,eligeClase:d0,get paso(){return Bs},PASOS:Fa,M:Bf,Red:Kf,X:va,plantita:Bh,mandar:Ds,menu:_n,arrancar:cr,empezar:zh,final:u0,vivero:Uh,mapa:y0,contraIA:b0,dosJugadores:vd,get sala(){return hn},get rol(){return ke},get abierto(){return un},set abierto(n){un=n},set equipo(n){qe=n},set cual(n){En=n},mandarFoto:x0,icono:MM,get S(){return tt},set S(n){tt=n},get w(){return Vt},get modo(){return be},elegir:kh,avanzar:g0,eventos:Xo,hud:as,evolucion:gd,get sel(){return Pe}};setTimeout(()=>{try{Vt=new yh(lr),Vt.calidad(l0())}catch(t){console.error(t),vt("carga").textContent=/Android/.test(navigator.userAgent)?'Este teléfono no puede mostrar gráficos 3D. Probá actualizar "Android System WebView" en Play Store.':"Este teléfono no puede mostrar gráficos 3D. Probá actualizar el sistema.";return}Vt.medir(innerWidth,innerHeight),_n(),Jo(),vt("carga").hidden=!0,Nh=requestAnimationFrame(_d);let n=Li("version",null);n!==wh&&(ei("version",wh),n&&(vt("ver").textContent="Actualizado a la "+wh)),Ni&&Ni.listo&&Ni.listo(),!un&&!Li("visto",!1)&&(ei("visto",!0),Di('<h2>Bienvenido a Brotal</h2><p>¿Querés un tutorial corto? Explica cada concepto mientras jugás. Lo podés hacer cuando quieras desde "Cómo se juega".</p>',[["Hacer el tutorial",Zo,"v"],["Ahora no",()=>{vt("modal").hidden=!0},"c"]]))},40);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
