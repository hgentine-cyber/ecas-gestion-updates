(()=>{var bx=Object.create;var Yh=Object.defineProperty;var Sx=Object.getOwnPropertyDescriptor;var Ax=Object.getOwnPropertyNames;var Ex=Object.getPrototypeOf,Tx=Object.prototype.hasOwnProperty;var Gp=(n=>typeof require<"u"?require:typeof Proxy<"u"?new Proxy(n,{get:(e,t)=>(typeof require<"u"?require:e)[t]}):n)(function(n){if(typeof require<"u")return require.apply(this,arguments);throw Error('Dynamic require of "'+n+'" is not supported')});var Vp=(n,e)=>()=>{try{return e||n((e={exports:{}}).exports,e),e.exports}catch(t){throw e=0,t}},qh=(n,e)=>{for(var t in e)Yh(n,t,{get:e[t],enumerable:!0})},wx=(n,e,t,i)=>{if(e&&typeof e=="object"||typeof e=="function")for(let s of Ax(e))!Tx.call(n,s)&&s!==t&&Yh(n,s,{get:()=>e[s],enumerable:!(i=Sx(e,s))||i.enumerable});return n};var Cx=(n,e,t)=>(t=n!=null?bx(Ex(n)):{},wx(e||!n||!n.__esModule?Yh(t,"default",{value:n,enumerable:!0}):t,n));var vg=Vp(()=>{});var _g=Vp((bT,Rh)=>{(function(n){"use strict";var e=function(_){var S,E=new Float64Array(16);if(_)for(S=0;S<_.length;S++)E[S]=_[S];return E},t=function(){throw new Error("no PRNG")},i=new Uint8Array(16),s=new Uint8Array(32);s[0]=9;var r=e(),a=e([1]),l=e([56129,1]),o=e([30883,4953,19914,30187,55467,16705,2637,112,59544,30585,16505,36039,65139,11119,27886,20995]),c=e([61785,9906,39828,60374,45398,33411,5274,224,53552,61171,33010,6542,64743,22239,55772,9222]),u=e([54554,36645,11616,51542,42930,38181,51040,26924,56412,64982,57905,49316,21502,52590,14035,8553]),d=e([26200,26214,26214,26214,26214,26214,26214,26214,26214,26214,26214,26214,26214,26214,26214,26214]),f=e([41136,18958,6951,50414,58488,44335,6150,12099,55207,15867,153,11085,57099,20417,9344,11139]);function g(_,S,E,p){_[S]=E>>24&255,_[S+1]=E>>16&255,_[S+2]=E>>8&255,_[S+3]=E&255,_[S+4]=p>>24&255,_[S+5]=p>>16&255,_[S+6]=p>>8&255,_[S+7]=p&255}function x(_,S,E,p,D){var ne,re=0;for(ne=0;ne<D;ne++)re|=_[S+ne]^E[p+ne];return(1&re-1>>>8)-1}function A(_,S,E,p){return x(_,S,E,p,16)}function m(_,S,E,p){return x(_,S,E,p,32)}function v(_,S,E,p){for(var D=p[0]&255|(p[1]&255)<<8|(p[2]&255)<<16|(p[3]&255)<<24,ne=E[0]&255|(E[1]&255)<<8|(E[2]&255)<<16|(E[3]&255)<<24,re=E[4]&255|(E[5]&255)<<8|(E[6]&255)<<16|(E[7]&255)<<24,Ae=E[8]&255|(E[9]&255)<<8|(E[10]&255)<<16|(E[11]&255)<<24,Ne=E[12]&255|(E[13]&255)<<8|(E[14]&255)<<16|(E[15]&255)<<24,rt=p[4]&255|(p[5]&255)<<8|(p[6]&255)<<16|(p[7]&255)<<24,Xe=S[0]&255|(S[1]&255)<<8|(S[2]&255)<<16|(S[3]&255)<<24,Ht=S[4]&255|(S[5]&255)<<8|(S[6]&255)<<16|(S[7]&255)<<24,$e=S[8]&255|(S[9]&255)<<8|(S[10]&255)<<16|(S[11]&255)<<24,Mt=S[12]&255|(S[13]&255)<<8|(S[14]&255)<<16|(S[15]&255)<<24,vt=p[8]&255|(p[9]&255)<<8|(p[10]&255)<<16|(p[11]&255)<<24,Rt=E[16]&255|(E[17]&255)<<8|(E[18]&255)<<16|(E[19]&255)<<24,Ct=E[20]&255|(E[21]&255)<<8|(E[22]&255)<<16|(E[23]&255)<<24,mt=E[24]&255|(E[25]&255)<<8|(E[26]&255)<<16|(E[27]&255)<<24,wt=E[28]&255|(E[29]&255)<<8|(E[30]&255)<<16|(E[31]&255)<<24,At=p[12]&255|(p[13]&255)<<8|(p[14]&255)<<16|(p[15]&255)<<24,Ke=D,ct=ne,Ze=re,tt=Ae,it=Ne,M=rt,I=Xe,B=Ht,k=$e,O=Mt,$=vt,ae=Rt,de=Ct,be=mt,Pe=wt,Ue=At,z,Fe=0;Fe<20;Fe+=2)z=Ke+de|0,it^=z<<7|z>>>25,z=it+Ke|0,k^=z<<9|z>>>23,z=k+it|0,de^=z<<13|z>>>19,z=de+k|0,Ke^=z<<18|z>>>14,z=M+ct|0,O^=z<<7|z>>>25,z=O+M|0,be^=z<<9|z>>>23,z=be+O|0,ct^=z<<13|z>>>19,z=ct+be|0,M^=z<<18|z>>>14,z=$+I|0,Pe^=z<<7|z>>>25,z=Pe+$|0,Ze^=z<<9|z>>>23,z=Ze+Pe|0,I^=z<<13|z>>>19,z=I+Ze|0,$^=z<<18|z>>>14,z=Ue+ae|0,tt^=z<<7|z>>>25,z=tt+Ue|0,B^=z<<9|z>>>23,z=B+tt|0,ae^=z<<13|z>>>19,z=ae+B|0,Ue^=z<<18|z>>>14,z=Ke+tt|0,ct^=z<<7|z>>>25,z=ct+Ke|0,Ze^=z<<9|z>>>23,z=Ze+ct|0,tt^=z<<13|z>>>19,z=tt+Ze|0,Ke^=z<<18|z>>>14,z=M+it|0,I^=z<<7|z>>>25,z=I+M|0,B^=z<<9|z>>>23,z=B+I|0,it^=z<<13|z>>>19,z=it+B|0,M^=z<<18|z>>>14,z=$+O|0,ae^=z<<7|z>>>25,z=ae+$|0,k^=z<<9|z>>>23,z=k+ae|0,O^=z<<13|z>>>19,z=O+k|0,$^=z<<18|z>>>14,z=Ue+Pe|0,de^=z<<7|z>>>25,z=de+Ue|0,be^=z<<9|z>>>23,z=be+de|0,Pe^=z<<13|z>>>19,z=Pe+be|0,Ue^=z<<18|z>>>14;Ke=Ke+D|0,ct=ct+ne|0,Ze=Ze+re|0,tt=tt+Ae|0,it=it+Ne|0,M=M+rt|0,I=I+Xe|0,B=B+Ht|0,k=k+$e|0,O=O+Mt|0,$=$+vt|0,ae=ae+Rt|0,de=de+Ct|0,be=be+mt|0,Pe=Pe+wt|0,Ue=Ue+At|0,_[0]=Ke>>>0&255,_[1]=Ke>>>8&255,_[2]=Ke>>>16&255,_[3]=Ke>>>24&255,_[4]=ct>>>0&255,_[5]=ct>>>8&255,_[6]=ct>>>16&255,_[7]=ct>>>24&255,_[8]=Ze>>>0&255,_[9]=Ze>>>8&255,_[10]=Ze>>>16&255,_[11]=Ze>>>24&255,_[12]=tt>>>0&255,_[13]=tt>>>8&255,_[14]=tt>>>16&255,_[15]=tt>>>24&255,_[16]=it>>>0&255,_[17]=it>>>8&255,_[18]=it>>>16&255,_[19]=it>>>24&255,_[20]=M>>>0&255,_[21]=M>>>8&255,_[22]=M>>>16&255,_[23]=M>>>24&255,_[24]=I>>>0&255,_[25]=I>>>8&255,_[26]=I>>>16&255,_[27]=I>>>24&255,_[28]=B>>>0&255,_[29]=B>>>8&255,_[30]=B>>>16&255,_[31]=B>>>24&255,_[32]=k>>>0&255,_[33]=k>>>8&255,_[34]=k>>>16&255,_[35]=k>>>24&255,_[36]=O>>>0&255,_[37]=O>>>8&255,_[38]=O>>>16&255,_[39]=O>>>24&255,_[40]=$>>>0&255,_[41]=$>>>8&255,_[42]=$>>>16&255,_[43]=$>>>24&255,_[44]=ae>>>0&255,_[45]=ae>>>8&255,_[46]=ae>>>16&255,_[47]=ae>>>24&255,_[48]=de>>>0&255,_[49]=de>>>8&255,_[50]=de>>>16&255,_[51]=de>>>24&255,_[52]=be>>>0&255,_[53]=be>>>8&255,_[54]=be>>>16&255,_[55]=be>>>24&255,_[56]=Pe>>>0&255,_[57]=Pe>>>8&255,_[58]=Pe>>>16&255,_[59]=Pe>>>24&255,_[60]=Ue>>>0&255,_[61]=Ue>>>8&255,_[62]=Ue>>>16&255,_[63]=Ue>>>24&255}function b(_,S,E,p){for(var D=p[0]&255|(p[1]&255)<<8|(p[2]&255)<<16|(p[3]&255)<<24,ne=E[0]&255|(E[1]&255)<<8|(E[2]&255)<<16|(E[3]&255)<<24,re=E[4]&255|(E[5]&255)<<8|(E[6]&255)<<16|(E[7]&255)<<24,Ae=E[8]&255|(E[9]&255)<<8|(E[10]&255)<<16|(E[11]&255)<<24,Ne=E[12]&255|(E[13]&255)<<8|(E[14]&255)<<16|(E[15]&255)<<24,rt=p[4]&255|(p[5]&255)<<8|(p[6]&255)<<16|(p[7]&255)<<24,Xe=S[0]&255|(S[1]&255)<<8|(S[2]&255)<<16|(S[3]&255)<<24,Ht=S[4]&255|(S[5]&255)<<8|(S[6]&255)<<16|(S[7]&255)<<24,$e=S[8]&255|(S[9]&255)<<8|(S[10]&255)<<16|(S[11]&255)<<24,Mt=S[12]&255|(S[13]&255)<<8|(S[14]&255)<<16|(S[15]&255)<<24,vt=p[8]&255|(p[9]&255)<<8|(p[10]&255)<<16|(p[11]&255)<<24,Rt=E[16]&255|(E[17]&255)<<8|(E[18]&255)<<16|(E[19]&255)<<24,Ct=E[20]&255|(E[21]&255)<<8|(E[22]&255)<<16|(E[23]&255)<<24,mt=E[24]&255|(E[25]&255)<<8|(E[26]&255)<<16|(E[27]&255)<<24,wt=E[28]&255|(E[29]&255)<<8|(E[30]&255)<<16|(E[31]&255)<<24,At=p[12]&255|(p[13]&255)<<8|(p[14]&255)<<16|(p[15]&255)<<24,Ke=D,ct=ne,Ze=re,tt=Ae,it=Ne,M=rt,I=Xe,B=Ht,k=$e,O=Mt,$=vt,ae=Rt,de=Ct,be=mt,Pe=wt,Ue=At,z,Fe=0;Fe<20;Fe+=2)z=Ke+de|0,it^=z<<7|z>>>25,z=it+Ke|0,k^=z<<9|z>>>23,z=k+it|0,de^=z<<13|z>>>19,z=de+k|0,Ke^=z<<18|z>>>14,z=M+ct|0,O^=z<<7|z>>>25,z=O+M|0,be^=z<<9|z>>>23,z=be+O|0,ct^=z<<13|z>>>19,z=ct+be|0,M^=z<<18|z>>>14,z=$+I|0,Pe^=z<<7|z>>>25,z=Pe+$|0,Ze^=z<<9|z>>>23,z=Ze+Pe|0,I^=z<<13|z>>>19,z=I+Ze|0,$^=z<<18|z>>>14,z=Ue+ae|0,tt^=z<<7|z>>>25,z=tt+Ue|0,B^=z<<9|z>>>23,z=B+tt|0,ae^=z<<13|z>>>19,z=ae+B|0,Ue^=z<<18|z>>>14,z=Ke+tt|0,ct^=z<<7|z>>>25,z=ct+Ke|0,Ze^=z<<9|z>>>23,z=Ze+ct|0,tt^=z<<13|z>>>19,z=tt+Ze|0,Ke^=z<<18|z>>>14,z=M+it|0,I^=z<<7|z>>>25,z=I+M|0,B^=z<<9|z>>>23,z=B+I|0,it^=z<<13|z>>>19,z=it+B|0,M^=z<<18|z>>>14,z=$+O|0,ae^=z<<7|z>>>25,z=ae+$|0,k^=z<<9|z>>>23,z=k+ae|0,O^=z<<13|z>>>19,z=O+k|0,$^=z<<18|z>>>14,z=Ue+Pe|0,de^=z<<7|z>>>25,z=de+Ue|0,be^=z<<9|z>>>23,z=be+de|0,Pe^=z<<13|z>>>19,z=Pe+be|0,Ue^=z<<18|z>>>14;_[0]=Ke>>>0&255,_[1]=Ke>>>8&255,_[2]=Ke>>>16&255,_[3]=Ke>>>24&255,_[4]=M>>>0&255,_[5]=M>>>8&255,_[6]=M>>>16&255,_[7]=M>>>24&255,_[8]=$>>>0&255,_[9]=$>>>8&255,_[10]=$>>>16&255,_[11]=$>>>24&255,_[12]=Ue>>>0&255,_[13]=Ue>>>8&255,_[14]=Ue>>>16&255,_[15]=Ue>>>24&255,_[16]=I>>>0&255,_[17]=I>>>8&255,_[18]=I>>>16&255,_[19]=I>>>24&255,_[20]=B>>>0&255,_[21]=B>>>8&255,_[22]=B>>>16&255,_[23]=B>>>24&255,_[24]=k>>>0&255,_[25]=k>>>8&255,_[26]=k>>>16&255,_[27]=k>>>24&255,_[28]=O>>>0&255,_[29]=O>>>8&255,_[30]=O>>>16&255,_[31]=O>>>24&255}function P(_,S,E,p){v(_,S,E,p)}function w(_,S,E,p){b(_,S,E,p)}var L=new Uint8Array([101,120,112,97,110,100,32,51,50,45,98,121,116,101,32,107]);function T(_,S,E,p,D,ne,re){var Ae=new Uint8Array(16),Ne=new Uint8Array(64),rt,Xe;for(Xe=0;Xe<16;Xe++)Ae[Xe]=0;for(Xe=0;Xe<8;Xe++)Ae[Xe]=ne[Xe];for(;D>=64;){for(P(Ne,Ae,re,L),Xe=0;Xe<64;Xe++)_[S+Xe]=E[p+Xe]^Ne[Xe];for(rt=1,Xe=8;Xe<16;Xe++)rt=rt+(Ae[Xe]&255)|0,Ae[Xe]=rt&255,rt>>>=8;D-=64,S+=64,p+=64}if(D>0)for(P(Ne,Ae,re,L),Xe=0;Xe<D;Xe++)_[S+Xe]=E[p+Xe]^Ne[Xe];return 0}function y(_,S,E,p,D){var ne=new Uint8Array(16),re=new Uint8Array(64),Ae,Ne;for(Ne=0;Ne<16;Ne++)ne[Ne]=0;for(Ne=0;Ne<8;Ne++)ne[Ne]=p[Ne];for(;E>=64;){for(P(re,ne,D,L),Ne=0;Ne<64;Ne++)_[S+Ne]=re[Ne];for(Ae=1,Ne=8;Ne<16;Ne++)Ae=Ae+(ne[Ne]&255)|0,ne[Ne]=Ae&255,Ae>>>=8;E-=64,S+=64}if(E>0)for(P(re,ne,D,L),Ne=0;Ne<E;Ne++)_[S+Ne]=re[Ne];return 0}function C(_,S,E,p,D){var ne=new Uint8Array(32);w(ne,p,D,L);for(var re=new Uint8Array(8),Ae=0;Ae<8;Ae++)re[Ae]=p[Ae+16];return y(_,S,E,re,ne)}function G(_,S,E,p,D,ne,re){var Ae=new Uint8Array(32);w(Ae,ne,re,L);for(var Ne=new Uint8Array(8),rt=0;rt<8;rt++)Ne[rt]=ne[rt+16];return T(_,S,E,p,D,Ne,Ae)}var R=function(_){this.buffer=new Uint8Array(16),this.r=new Uint16Array(10),this.h=new Uint16Array(10),this.pad=new Uint16Array(8),this.leftover=0,this.fin=0;var S,E,p,D,ne,re,Ae,Ne;S=_[0]&255|(_[1]&255)<<8,this.r[0]=S&8191,E=_[2]&255|(_[3]&255)<<8,this.r[1]=(S>>>13|E<<3)&8191,p=_[4]&255|(_[5]&255)<<8,this.r[2]=(E>>>10|p<<6)&7939,D=_[6]&255|(_[7]&255)<<8,this.r[3]=(p>>>7|D<<9)&8191,ne=_[8]&255|(_[9]&255)<<8,this.r[4]=(D>>>4|ne<<12)&255,this.r[5]=ne>>>1&8190,re=_[10]&255|(_[11]&255)<<8,this.r[6]=(ne>>>14|re<<2)&8191,Ae=_[12]&255|(_[13]&255)<<8,this.r[7]=(re>>>11|Ae<<5)&8065,Ne=_[14]&255|(_[15]&255)<<8,this.r[8]=(Ae>>>8|Ne<<8)&8191,this.r[9]=Ne>>>5&127,this.pad[0]=_[16]&255|(_[17]&255)<<8,this.pad[1]=_[18]&255|(_[19]&255)<<8,this.pad[2]=_[20]&255|(_[21]&255)<<8,this.pad[3]=_[22]&255|(_[23]&255)<<8,this.pad[4]=_[24]&255|(_[25]&255)<<8,this.pad[5]=_[26]&255|(_[27]&255)<<8,this.pad[6]=_[28]&255|(_[29]&255)<<8,this.pad[7]=_[30]&255|(_[31]&255)<<8};R.prototype.blocks=function(_,S,E){for(var p=this.fin?0:2048,D,ne,re,Ae,Ne,rt,Xe,Ht,$e,Mt,vt,Rt,Ct,mt,wt,At,Ke,ct,Ze,tt=this.h[0],it=this.h[1],M=this.h[2],I=this.h[3],B=this.h[4],k=this.h[5],O=this.h[6],$=this.h[7],ae=this.h[8],de=this.h[9],be=this.r[0],Pe=this.r[1],Ue=this.r[2],z=this.r[3],Fe=this.r[4],Je=this.r[5],dt=this.r[6],Qe=this.r[7],at=this.r[8],_t=this.r[9];E>=16;)D=_[S+0]&255|(_[S+1]&255)<<8,tt+=D&8191,ne=_[S+2]&255|(_[S+3]&255)<<8,it+=(D>>>13|ne<<3)&8191,re=_[S+4]&255|(_[S+5]&255)<<8,M+=(ne>>>10|re<<6)&8191,Ae=_[S+6]&255|(_[S+7]&255)<<8,I+=(re>>>7|Ae<<9)&8191,Ne=_[S+8]&255|(_[S+9]&255)<<8,B+=(Ae>>>4|Ne<<12)&8191,k+=Ne>>>1&8191,rt=_[S+10]&255|(_[S+11]&255)<<8,O+=(Ne>>>14|rt<<2)&8191,Xe=_[S+12]&255|(_[S+13]&255)<<8,$+=(rt>>>11|Xe<<5)&8191,Ht=_[S+14]&255|(_[S+15]&255)<<8,ae+=(Xe>>>8|Ht<<8)&8191,de+=Ht>>>5|p,$e=0,Mt=$e,Mt+=tt*be,Mt+=it*(5*_t),Mt+=M*(5*at),Mt+=I*(5*Qe),Mt+=B*(5*dt),$e=Mt>>>13,Mt&=8191,Mt+=k*(5*Je),Mt+=O*(5*Fe),Mt+=$*(5*z),Mt+=ae*(5*Ue),Mt+=de*(5*Pe),$e+=Mt>>>13,Mt&=8191,vt=$e,vt+=tt*Pe,vt+=it*be,vt+=M*(5*_t),vt+=I*(5*at),vt+=B*(5*Qe),$e=vt>>>13,vt&=8191,vt+=k*(5*dt),vt+=O*(5*Je),vt+=$*(5*Fe),vt+=ae*(5*z),vt+=de*(5*Ue),$e+=vt>>>13,vt&=8191,Rt=$e,Rt+=tt*Ue,Rt+=it*Pe,Rt+=M*be,Rt+=I*(5*_t),Rt+=B*(5*at),$e=Rt>>>13,Rt&=8191,Rt+=k*(5*Qe),Rt+=O*(5*dt),Rt+=$*(5*Je),Rt+=ae*(5*Fe),Rt+=de*(5*z),$e+=Rt>>>13,Rt&=8191,Ct=$e,Ct+=tt*z,Ct+=it*Ue,Ct+=M*Pe,Ct+=I*be,Ct+=B*(5*_t),$e=Ct>>>13,Ct&=8191,Ct+=k*(5*at),Ct+=O*(5*Qe),Ct+=$*(5*dt),Ct+=ae*(5*Je),Ct+=de*(5*Fe),$e+=Ct>>>13,Ct&=8191,mt=$e,mt+=tt*Fe,mt+=it*z,mt+=M*Ue,mt+=I*Pe,mt+=B*be,$e=mt>>>13,mt&=8191,mt+=k*(5*_t),mt+=O*(5*at),mt+=$*(5*Qe),mt+=ae*(5*dt),mt+=de*(5*Je),$e+=mt>>>13,mt&=8191,wt=$e,wt+=tt*Je,wt+=it*Fe,wt+=M*z,wt+=I*Ue,wt+=B*Pe,$e=wt>>>13,wt&=8191,wt+=k*be,wt+=O*(5*_t),wt+=$*(5*at),wt+=ae*(5*Qe),wt+=de*(5*dt),$e+=wt>>>13,wt&=8191,At=$e,At+=tt*dt,At+=it*Je,At+=M*Fe,At+=I*z,At+=B*Ue,$e=At>>>13,At&=8191,At+=k*Pe,At+=O*be,At+=$*(5*_t),At+=ae*(5*at),At+=de*(5*Qe),$e+=At>>>13,At&=8191,Ke=$e,Ke+=tt*Qe,Ke+=it*dt,Ke+=M*Je,Ke+=I*Fe,Ke+=B*z,$e=Ke>>>13,Ke&=8191,Ke+=k*Ue,Ke+=O*Pe,Ke+=$*be,Ke+=ae*(5*_t),Ke+=de*(5*at),$e+=Ke>>>13,Ke&=8191,ct=$e,ct+=tt*at,ct+=it*Qe,ct+=M*dt,ct+=I*Je,ct+=B*Fe,$e=ct>>>13,ct&=8191,ct+=k*z,ct+=O*Ue,ct+=$*Pe,ct+=ae*be,ct+=de*(5*_t),$e+=ct>>>13,ct&=8191,Ze=$e,Ze+=tt*_t,Ze+=it*at,Ze+=M*Qe,Ze+=I*dt,Ze+=B*Je,$e=Ze>>>13,Ze&=8191,Ze+=k*Fe,Ze+=O*z,Ze+=$*Ue,Ze+=ae*Pe,Ze+=de*be,$e+=Ze>>>13,Ze&=8191,$e=($e<<2)+$e|0,$e=$e+Mt|0,Mt=$e&8191,$e=$e>>>13,vt+=$e,tt=Mt,it=vt,M=Rt,I=Ct,B=mt,k=wt,O=At,$=Ke,ae=ct,de=Ze,S+=16,E-=16;this.h[0]=tt,this.h[1]=it,this.h[2]=M,this.h[3]=I,this.h[4]=B,this.h[5]=k,this.h[6]=O,this.h[7]=$,this.h[8]=ae,this.h[9]=de},R.prototype.finish=function(_,S){var E=new Uint16Array(10),p,D,ne,re;if(this.leftover){for(re=this.leftover,this.buffer[re++]=1;re<16;re++)this.buffer[re]=0;this.fin=1,this.blocks(this.buffer,0,16)}for(p=this.h[1]>>>13,this.h[1]&=8191,re=2;re<10;re++)this.h[re]+=p,p=this.h[re]>>>13,this.h[re]&=8191;for(this.h[0]+=p*5,p=this.h[0]>>>13,this.h[0]&=8191,this.h[1]+=p,p=this.h[1]>>>13,this.h[1]&=8191,this.h[2]+=p,E[0]=this.h[0]+5,p=E[0]>>>13,E[0]&=8191,re=1;re<10;re++)E[re]=this.h[re]+p,p=E[re]>>>13,E[re]&=8191;for(E[9]-=8192,D=(p^1)-1,re=0;re<10;re++)E[re]&=D;for(D=~D,re=0;re<10;re++)this.h[re]=this.h[re]&D|E[re];for(this.h[0]=(this.h[0]|this.h[1]<<13)&65535,this.h[1]=(this.h[1]>>>3|this.h[2]<<10)&65535,this.h[2]=(this.h[2]>>>6|this.h[3]<<7)&65535,this.h[3]=(this.h[3]>>>9|this.h[4]<<4)&65535,this.h[4]=(this.h[4]>>>12|this.h[5]<<1|this.h[6]<<14)&65535,this.h[5]=(this.h[6]>>>2|this.h[7]<<11)&65535,this.h[6]=(this.h[7]>>>5|this.h[8]<<8)&65535,this.h[7]=(this.h[8]>>>8|this.h[9]<<5)&65535,ne=this.h[0]+this.pad[0],this.h[0]=ne&65535,re=1;re<8;re++)ne=(this.h[re]+this.pad[re]|0)+(ne>>>16)|0,this.h[re]=ne&65535;_[S+0]=this.h[0]>>>0&255,_[S+1]=this.h[0]>>>8&255,_[S+2]=this.h[1]>>>0&255,_[S+3]=this.h[1]>>>8&255,_[S+4]=this.h[2]>>>0&255,_[S+5]=this.h[2]>>>8&255,_[S+6]=this.h[3]>>>0&255,_[S+7]=this.h[3]>>>8&255,_[S+8]=this.h[4]>>>0&255,_[S+9]=this.h[4]>>>8&255,_[S+10]=this.h[5]>>>0&255,_[S+11]=this.h[5]>>>8&255,_[S+12]=this.h[6]>>>0&255,_[S+13]=this.h[6]>>>8&255,_[S+14]=this.h[7]>>>0&255,_[S+15]=this.h[7]>>>8&255},R.prototype.update=function(_,S,E){var p,D;if(this.leftover){for(D=16-this.leftover,D>E&&(D=E),p=0;p<D;p++)this.buffer[this.leftover+p]=_[S+p];if(E-=D,S+=D,this.leftover+=D,this.leftover<16)return;this.blocks(this.buffer,0,16),this.leftover=0}if(E>=16&&(D=E-E%16,this.blocks(_,S,D),S+=D,E-=D),E){for(p=0;p<E;p++)this.buffer[this.leftover+p]=_[S+p];this.leftover+=E}};function H(_,S,E,p,D,ne){var re=new R(ne);return re.update(E,p,D),re.finish(_,S),0}function X(_,S,E,p,D,ne){var re=new Uint8Array(16);return H(re,0,E,p,D,ne),A(_,S,re,0)}function W(_,S,E,p,D){var ne;if(E<32)return-1;for(G(_,0,S,0,E,p,D),H(_,16,_,32,E-32,_),ne=0;ne<16;ne++)_[ne]=0;return 0}function Q(_,S,E,p,D){var ne,re=new Uint8Array(32);if(E<32||(C(re,0,32,p,D),X(S,16,S,32,E-32,re)!==0))return-1;for(G(_,0,S,0,E,p,D),ne=0;ne<32;ne++)_[ne]=0;return 0}function Y(_,S){var E;for(E=0;E<16;E++)_[E]=S[E]|0}function ce(_){var S,E,p=1;for(S=0;S<16;S++)E=_[S]+p+65535,p=Math.floor(E/65536),_[S]=E-p*65536;_[0]+=p-1+37*(p-1)}function K(_,S,E){for(var p,D=~(E-1),ne=0;ne<16;ne++)p=D&(_[ne]^S[ne]),_[ne]^=p,S[ne]^=p}function ee(_,S){var E,p,D,ne=e(),re=e();for(E=0;E<16;E++)re[E]=S[E];for(ce(re),ce(re),ce(re),p=0;p<2;p++){for(ne[0]=re[0]-65517,E=1;E<15;E++)ne[E]=re[E]-65535-(ne[E-1]>>16&1),ne[E-1]&=65535;ne[15]=re[15]-32767-(ne[14]>>16&1),D=ne[15]>>16&1,ne[14]&=65535,K(re,ne,1-D)}for(E=0;E<16;E++)_[2*E]=re[E]&255,_[2*E+1]=re[E]>>8}function te(_,S){var E=new Uint8Array(32),p=new Uint8Array(32);return ee(E,_),ee(p,S),m(E,0,p,0)}function oe(_){var S=new Uint8Array(32);return ee(S,_),S[0]&1}function ve(_,S){var E;for(E=0;E<16;E++)_[E]=S[2*E]+(S[2*E+1]<<8);_[15]&=32767}function _e(_,S,E){for(var p=0;p<16;p++)_[p]=S[p]+E[p]}function We(_,S,E){for(var p=0;p<16;p++)_[p]=S[p]-E[p]}function q(_,S,E){var p,D,ne=0,re=0,Ae=0,Ne=0,rt=0,Xe=0,Ht=0,$e=0,Mt=0,vt=0,Rt=0,Ct=0,mt=0,wt=0,At=0,Ke=0,ct=0,Ze=0,tt=0,it=0,M=0,I=0,B=0,k=0,O=0,$=0,ae=0,de=0,be=0,Pe=0,Ue=0,z=E[0],Fe=E[1],Je=E[2],dt=E[3],Qe=E[4],at=E[5],_t=E[6],Ge=E[7],It=E[8],ft=E[9],Kt=E[10],Gt=E[11],xn=E[12],dn=E[13],vn=E[14],bt=E[15];p=S[0],ne+=p*z,re+=p*Fe,Ae+=p*Je,Ne+=p*dt,rt+=p*Qe,Xe+=p*at,Ht+=p*_t,$e+=p*Ge,Mt+=p*It,vt+=p*ft,Rt+=p*Kt,Ct+=p*Gt,mt+=p*xn,wt+=p*dn,At+=p*vn,Ke+=p*bt,p=S[1],re+=p*z,Ae+=p*Fe,Ne+=p*Je,rt+=p*dt,Xe+=p*Qe,Ht+=p*at,$e+=p*_t,Mt+=p*Ge,vt+=p*It,Rt+=p*ft,Ct+=p*Kt,mt+=p*Gt,wt+=p*xn,At+=p*dn,Ke+=p*vn,ct+=p*bt,p=S[2],Ae+=p*z,Ne+=p*Fe,rt+=p*Je,Xe+=p*dt,Ht+=p*Qe,$e+=p*at,Mt+=p*_t,vt+=p*Ge,Rt+=p*It,Ct+=p*ft,mt+=p*Kt,wt+=p*Gt,At+=p*xn,Ke+=p*dn,ct+=p*vn,Ze+=p*bt,p=S[3],Ne+=p*z,rt+=p*Fe,Xe+=p*Je,Ht+=p*dt,$e+=p*Qe,Mt+=p*at,vt+=p*_t,Rt+=p*Ge,Ct+=p*It,mt+=p*ft,wt+=p*Kt,At+=p*Gt,Ke+=p*xn,ct+=p*dn,Ze+=p*vn,tt+=p*bt,p=S[4],rt+=p*z,Xe+=p*Fe,Ht+=p*Je,$e+=p*dt,Mt+=p*Qe,vt+=p*at,Rt+=p*_t,Ct+=p*Ge,mt+=p*It,wt+=p*ft,At+=p*Kt,Ke+=p*Gt,ct+=p*xn,Ze+=p*dn,tt+=p*vn,it+=p*bt,p=S[5],Xe+=p*z,Ht+=p*Fe,$e+=p*Je,Mt+=p*dt,vt+=p*Qe,Rt+=p*at,Ct+=p*_t,mt+=p*Ge,wt+=p*It,At+=p*ft,Ke+=p*Kt,ct+=p*Gt,Ze+=p*xn,tt+=p*dn,it+=p*vn,M+=p*bt,p=S[6],Ht+=p*z,$e+=p*Fe,Mt+=p*Je,vt+=p*dt,Rt+=p*Qe,Ct+=p*at,mt+=p*_t,wt+=p*Ge,At+=p*It,Ke+=p*ft,ct+=p*Kt,Ze+=p*Gt,tt+=p*xn,it+=p*dn,M+=p*vn,I+=p*bt,p=S[7],$e+=p*z,Mt+=p*Fe,vt+=p*Je,Rt+=p*dt,Ct+=p*Qe,mt+=p*at,wt+=p*_t,At+=p*Ge,Ke+=p*It,ct+=p*ft,Ze+=p*Kt,tt+=p*Gt,it+=p*xn,M+=p*dn,I+=p*vn,B+=p*bt,p=S[8],Mt+=p*z,vt+=p*Fe,Rt+=p*Je,Ct+=p*dt,mt+=p*Qe,wt+=p*at,At+=p*_t,Ke+=p*Ge,ct+=p*It,Ze+=p*ft,tt+=p*Kt,it+=p*Gt,M+=p*xn,I+=p*dn,B+=p*vn,k+=p*bt,p=S[9],vt+=p*z,Rt+=p*Fe,Ct+=p*Je,mt+=p*dt,wt+=p*Qe,At+=p*at,Ke+=p*_t,ct+=p*Ge,Ze+=p*It,tt+=p*ft,it+=p*Kt,M+=p*Gt,I+=p*xn,B+=p*dn,k+=p*vn,O+=p*bt,p=S[10],Rt+=p*z,Ct+=p*Fe,mt+=p*Je,wt+=p*dt,At+=p*Qe,Ke+=p*at,ct+=p*_t,Ze+=p*Ge,tt+=p*It,it+=p*ft,M+=p*Kt,I+=p*Gt,B+=p*xn,k+=p*dn,O+=p*vn,$+=p*bt,p=S[11],Ct+=p*z,mt+=p*Fe,wt+=p*Je,At+=p*dt,Ke+=p*Qe,ct+=p*at,Ze+=p*_t,tt+=p*Ge,it+=p*It,M+=p*ft,I+=p*Kt,B+=p*Gt,k+=p*xn,O+=p*dn,$+=p*vn,ae+=p*bt,p=S[12],mt+=p*z,wt+=p*Fe,At+=p*Je,Ke+=p*dt,ct+=p*Qe,Ze+=p*at,tt+=p*_t,it+=p*Ge,M+=p*It,I+=p*ft,B+=p*Kt,k+=p*Gt,O+=p*xn,$+=p*dn,ae+=p*vn,de+=p*bt,p=S[13],wt+=p*z,At+=p*Fe,Ke+=p*Je,ct+=p*dt,Ze+=p*Qe,tt+=p*at,it+=p*_t,M+=p*Ge,I+=p*It,B+=p*ft,k+=p*Kt,O+=p*Gt,$+=p*xn,ae+=p*dn,de+=p*vn,be+=p*bt,p=S[14],At+=p*z,Ke+=p*Fe,ct+=p*Je,Ze+=p*dt,tt+=p*Qe,it+=p*at,M+=p*_t,I+=p*Ge,B+=p*It,k+=p*ft,O+=p*Kt,$+=p*Gt,ae+=p*xn,de+=p*dn,be+=p*vn,Pe+=p*bt,p=S[15],Ke+=p*z,ct+=p*Fe,Ze+=p*Je,tt+=p*dt,it+=p*Qe,M+=p*at,I+=p*_t,B+=p*Ge,k+=p*It,O+=p*ft,$+=p*Kt,ae+=p*Gt,de+=p*xn,be+=p*dn,Pe+=p*vn,Ue+=p*bt,ne+=38*ct,re+=38*Ze,Ae+=38*tt,Ne+=38*it,rt+=38*M,Xe+=38*I,Ht+=38*B,$e+=38*k,Mt+=38*O,vt+=38*$,Rt+=38*ae,Ct+=38*de,mt+=38*be,wt+=38*Pe,At+=38*Ue,D=1,p=ne+D+65535,D=Math.floor(p/65536),ne=p-D*65536,p=re+D+65535,D=Math.floor(p/65536),re=p-D*65536,p=Ae+D+65535,D=Math.floor(p/65536),Ae=p-D*65536,p=Ne+D+65535,D=Math.floor(p/65536),Ne=p-D*65536,p=rt+D+65535,D=Math.floor(p/65536),rt=p-D*65536,p=Xe+D+65535,D=Math.floor(p/65536),Xe=p-D*65536,p=Ht+D+65535,D=Math.floor(p/65536),Ht=p-D*65536,p=$e+D+65535,D=Math.floor(p/65536),$e=p-D*65536,p=Mt+D+65535,D=Math.floor(p/65536),Mt=p-D*65536,p=vt+D+65535,D=Math.floor(p/65536),vt=p-D*65536,p=Rt+D+65535,D=Math.floor(p/65536),Rt=p-D*65536,p=Ct+D+65535,D=Math.floor(p/65536),Ct=p-D*65536,p=mt+D+65535,D=Math.floor(p/65536),mt=p-D*65536,p=wt+D+65535,D=Math.floor(p/65536),wt=p-D*65536,p=At+D+65535,D=Math.floor(p/65536),At=p-D*65536,p=Ke+D+65535,D=Math.floor(p/65536),Ke=p-D*65536,ne+=D-1+37*(D-1),D=1,p=ne+D+65535,D=Math.floor(p/65536),ne=p-D*65536,p=re+D+65535,D=Math.floor(p/65536),re=p-D*65536,p=Ae+D+65535,D=Math.floor(p/65536),Ae=p-D*65536,p=Ne+D+65535,D=Math.floor(p/65536),Ne=p-D*65536,p=rt+D+65535,D=Math.floor(p/65536),rt=p-D*65536,p=Xe+D+65535,D=Math.floor(p/65536),Xe=p-D*65536,p=Ht+D+65535,D=Math.floor(p/65536),Ht=p-D*65536,p=$e+D+65535,D=Math.floor(p/65536),$e=p-D*65536,p=Mt+D+65535,D=Math.floor(p/65536),Mt=p-D*65536,p=vt+D+65535,D=Math.floor(p/65536),vt=p-D*65536,p=Rt+D+65535,D=Math.floor(p/65536),Rt=p-D*65536,p=Ct+D+65535,D=Math.floor(p/65536),Ct=p-D*65536,p=mt+D+65535,D=Math.floor(p/65536),mt=p-D*65536,p=wt+D+65535,D=Math.floor(p/65536),wt=p-D*65536,p=At+D+65535,D=Math.floor(p/65536),At=p-D*65536,p=Ke+D+65535,D=Math.floor(p/65536),Ke=p-D*65536,ne+=D-1+37*(D-1),_[0]=ne,_[1]=re,_[2]=Ae,_[3]=Ne,_[4]=rt,_[5]=Xe,_[6]=Ht,_[7]=$e,_[8]=Mt,_[9]=vt,_[10]=Rt,_[11]=Ct,_[12]=mt,_[13]=wt,_[14]=At,_[15]=Ke}function ue(_,S){q(_,S,S)}function Ie(_,S){var E=e(),p;for(p=0;p<16;p++)E[p]=S[p];for(p=253;p>=0;p--)ue(E,E),p!==2&&p!==4&&q(E,E,S);for(p=0;p<16;p++)_[p]=E[p]}function Le(_,S){var E=e(),p;for(p=0;p<16;p++)E[p]=S[p];for(p=250;p>=0;p--)ue(E,E),p!==1&&q(E,E,S);for(p=0;p<16;p++)_[p]=E[p]}function Re(_,S,E){var p=new Uint8Array(32),D=new Float64Array(80),ne,re,Ae=e(),Ne=e(),rt=e(),Xe=e(),Ht=e(),$e=e();for(re=0;re<31;re++)p[re]=S[re];for(p[31]=S[31]&127|64,p[0]&=248,ve(D,E),re=0;re<16;re++)Ne[re]=D[re],Xe[re]=Ae[re]=rt[re]=0;for(Ae[0]=Xe[0]=1,re=254;re>=0;--re)ne=p[re>>>3]>>>(re&7)&1,K(Ae,Ne,ne),K(rt,Xe,ne),_e(Ht,Ae,rt),We(Ae,Ae,rt),_e(rt,Ne,Xe),We(Ne,Ne,Xe),ue(Xe,Ht),ue($e,Ae),q(Ae,rt,Ae),q(rt,Ne,Ht),_e(Ht,Ae,rt),We(Ae,Ae,rt),ue(Ne,Ae),We(rt,Xe,$e),q(Ae,rt,l),_e(Ae,Ae,Xe),q(rt,rt,Ae),q(Ae,Xe,$e),q(Xe,Ne,D),ue(Ne,Ht),K(Ae,Ne,ne),K(rt,Xe,ne);for(re=0;re<16;re++)D[re+16]=Ae[re],D[re+32]=rt[re],D[re+48]=Ne[re],D[re+64]=Xe[re];var Mt=D.subarray(32),vt=D.subarray(16);return Ie(Mt,Mt),q(vt,vt,Mt),ee(_,vt),0}function ot(_,S){return Re(_,S,s)}function ie(_,S){return t(S,32),ot(_,S)}function le(_,S,E){var p=new Uint8Array(32);return Re(p,E,S),w(_,i,p,L)}var Te=W,Se=Q;function xe(_,S,E,p,D,ne){var re=new Uint8Array(32);return le(re,D,ne),Te(_,S,E,p,re)}function lt(_,S,E,p,D,ne){var re=new Uint8Array(32);return le(re,D,ne),Se(_,S,E,p,re)}var ht=[1116352408,3609767458,1899447441,602891725,3049323471,3964484399,3921009573,2173295548,961987163,4081628472,1508970993,3053834265,2453635748,2937671579,2870763221,3664609560,3624381080,2734883394,310598401,1164996542,607225278,1323610764,1426881987,3590304994,1925078388,4068182383,2162078206,991336113,2614888103,633803317,3248222580,3479774868,3835390401,2666613458,4022224774,944711139,264347078,2341262773,604807628,2007800933,770255983,1495990901,1249150122,1856431235,1555081692,3175218132,1996064986,2198950837,2554220882,3999719339,2821834349,766784016,2952996808,2566594879,3210313671,3203337956,3336571891,1034457026,3584528711,2466948901,113926993,3758326383,338241895,168717936,666307205,1188179964,773529912,1546045734,1294757372,1522805485,1396182291,2643833823,1695183700,2343527390,1986661051,1014477480,2177026350,1206759142,2456956037,344077627,2730485921,1290863460,2820302411,3158454273,3259730800,3505952657,3345764771,106217008,3516065817,3606008344,3600352804,1432725776,4094571909,1467031594,275423344,851169720,430227734,3100823752,506948616,1363258195,659060556,3750685593,883997877,3785050280,958139571,3318307427,1322822218,3812723403,1537002063,2003034995,1747873779,3602036899,1955562222,1575990012,2024104815,1125592928,2227730452,2716904306,2361852424,442776044,2428436474,593698344,2756734187,3733110249,3204031479,2999351573,3329325298,3815920427,3391569614,3928383900,3515267271,566280711,3940187606,3454069534,4118630271,4000239992,116418474,1914138554,174292421,2731055270,289380356,3203993006,460393269,320620315,685471733,587496836,852142971,1086792851,1017036298,365543100,1126000580,2618297676,1288033470,3409855158,1501505948,4234509866,1607167915,987167468,1816402316,1246189591];function Yt(_,S,E,p){for(var D=new Int32Array(16),ne=new Int32Array(16),re,Ae,Ne,rt,Xe,Ht,$e,Mt,vt,Rt,Ct,mt,wt,At,Ke,ct,Ze,tt,it,M,I,B,k,O,$,ae,de=_[0],be=_[1],Pe=_[2],Ue=_[3],z=_[4],Fe=_[5],Je=_[6],dt=_[7],Qe=S[0],at=S[1],_t=S[2],Ge=S[3],It=S[4],ft=S[5],Kt=S[6],Gt=S[7],xn=0;p>=128;){for(it=0;it<16;it++)M=8*it+xn,D[it]=E[M+0]<<24|E[M+1]<<16|E[M+2]<<8|E[M+3],ne[it]=E[M+4]<<24|E[M+5]<<16|E[M+6]<<8|E[M+7];for(it=0;it<80;it++)if(re=de,Ae=be,Ne=Pe,rt=Ue,Xe=z,Ht=Fe,$e=Je,Mt=dt,vt=Qe,Rt=at,Ct=_t,mt=Ge,wt=It,At=ft,Ke=Kt,ct=Gt,I=dt,B=Gt,k=B&65535,O=B>>>16,$=I&65535,ae=I>>>16,I=(z>>>14|It<<18)^(z>>>18|It<<14)^(It>>>9|z<<23),B=(It>>>14|z<<18)^(It>>>18|z<<14)^(z>>>9|It<<23),k+=B&65535,O+=B>>>16,$+=I&65535,ae+=I>>>16,I=z&Fe^~z&Je,B=It&ft^~It&Kt,k+=B&65535,O+=B>>>16,$+=I&65535,ae+=I>>>16,I=ht[it*2],B=ht[it*2+1],k+=B&65535,O+=B>>>16,$+=I&65535,ae+=I>>>16,I=D[it%16],B=ne[it%16],k+=B&65535,O+=B>>>16,$+=I&65535,ae+=I>>>16,O+=k>>>16,$+=O>>>16,ae+=$>>>16,Ze=$&65535|ae<<16,tt=k&65535|O<<16,I=Ze,B=tt,k=B&65535,O=B>>>16,$=I&65535,ae=I>>>16,I=(de>>>28|Qe<<4)^(Qe>>>2|de<<30)^(Qe>>>7|de<<25),B=(Qe>>>28|de<<4)^(de>>>2|Qe<<30)^(de>>>7|Qe<<25),k+=B&65535,O+=B>>>16,$+=I&65535,ae+=I>>>16,I=de&be^de&Pe^be&Pe,B=Qe&at^Qe&_t^at&_t,k+=B&65535,O+=B>>>16,$+=I&65535,ae+=I>>>16,O+=k>>>16,$+=O>>>16,ae+=$>>>16,Mt=$&65535|ae<<16,ct=k&65535|O<<16,I=rt,B=mt,k=B&65535,O=B>>>16,$=I&65535,ae=I>>>16,I=Ze,B=tt,k+=B&65535,O+=B>>>16,$+=I&65535,ae+=I>>>16,O+=k>>>16,$+=O>>>16,ae+=$>>>16,rt=$&65535|ae<<16,mt=k&65535|O<<16,be=re,Pe=Ae,Ue=Ne,z=rt,Fe=Xe,Je=Ht,dt=$e,de=Mt,at=vt,_t=Rt,Ge=Ct,It=mt,ft=wt,Kt=At,Gt=Ke,Qe=ct,it%16===15)for(M=0;M<16;M++)I=D[M],B=ne[M],k=B&65535,O=B>>>16,$=I&65535,ae=I>>>16,I=D[(M+9)%16],B=ne[(M+9)%16],k+=B&65535,O+=B>>>16,$+=I&65535,ae+=I>>>16,Ze=D[(M+1)%16],tt=ne[(M+1)%16],I=(Ze>>>1|tt<<31)^(Ze>>>8|tt<<24)^Ze>>>7,B=(tt>>>1|Ze<<31)^(tt>>>8|Ze<<24)^(tt>>>7|Ze<<25),k+=B&65535,O+=B>>>16,$+=I&65535,ae+=I>>>16,Ze=D[(M+14)%16],tt=ne[(M+14)%16],I=(Ze>>>19|tt<<13)^(tt>>>29|Ze<<3)^Ze>>>6,B=(tt>>>19|Ze<<13)^(Ze>>>29|tt<<3)^(tt>>>6|Ze<<26),k+=B&65535,O+=B>>>16,$+=I&65535,ae+=I>>>16,O+=k>>>16,$+=O>>>16,ae+=$>>>16,D[M]=$&65535|ae<<16,ne[M]=k&65535|O<<16;I=de,B=Qe,k=B&65535,O=B>>>16,$=I&65535,ae=I>>>16,I=_[0],B=S[0],k+=B&65535,O+=B>>>16,$+=I&65535,ae+=I>>>16,O+=k>>>16,$+=O>>>16,ae+=$>>>16,_[0]=de=$&65535|ae<<16,S[0]=Qe=k&65535|O<<16,I=be,B=at,k=B&65535,O=B>>>16,$=I&65535,ae=I>>>16,I=_[1],B=S[1],k+=B&65535,O+=B>>>16,$+=I&65535,ae+=I>>>16,O+=k>>>16,$+=O>>>16,ae+=$>>>16,_[1]=be=$&65535|ae<<16,S[1]=at=k&65535|O<<16,I=Pe,B=_t,k=B&65535,O=B>>>16,$=I&65535,ae=I>>>16,I=_[2],B=S[2],k+=B&65535,O+=B>>>16,$+=I&65535,ae+=I>>>16,O+=k>>>16,$+=O>>>16,ae+=$>>>16,_[2]=Pe=$&65535|ae<<16,S[2]=_t=k&65535|O<<16,I=Ue,B=Ge,k=B&65535,O=B>>>16,$=I&65535,ae=I>>>16,I=_[3],B=S[3],k+=B&65535,O+=B>>>16,$+=I&65535,ae+=I>>>16,O+=k>>>16,$+=O>>>16,ae+=$>>>16,_[3]=Ue=$&65535|ae<<16,S[3]=Ge=k&65535|O<<16,I=z,B=It,k=B&65535,O=B>>>16,$=I&65535,ae=I>>>16,I=_[4],B=S[4],k+=B&65535,O+=B>>>16,$+=I&65535,ae+=I>>>16,O+=k>>>16,$+=O>>>16,ae+=$>>>16,_[4]=z=$&65535|ae<<16,S[4]=It=k&65535|O<<16,I=Fe,B=ft,k=B&65535,O=B>>>16,$=I&65535,ae=I>>>16,I=_[5],B=S[5],k+=B&65535,O+=B>>>16,$+=I&65535,ae+=I>>>16,O+=k>>>16,$+=O>>>16,ae+=$>>>16,_[5]=Fe=$&65535|ae<<16,S[5]=ft=k&65535|O<<16,I=Je,B=Kt,k=B&65535,O=B>>>16,$=I&65535,ae=I>>>16,I=_[6],B=S[6],k+=B&65535,O+=B>>>16,$+=I&65535,ae+=I>>>16,O+=k>>>16,$+=O>>>16,ae+=$>>>16,_[6]=Je=$&65535|ae<<16,S[6]=Kt=k&65535|O<<16,I=dt,B=Gt,k=B&65535,O=B>>>16,$=I&65535,ae=I>>>16,I=_[7],B=S[7],k+=B&65535,O+=B>>>16,$+=I&65535,ae+=I>>>16,O+=k>>>16,$+=O>>>16,ae+=$>>>16,_[7]=dt=$&65535|ae<<16,S[7]=Gt=k&65535|O<<16,xn+=128,p-=128}return p}function Ut(_,S,E){var p=new Int32Array(8),D=new Int32Array(8),ne=new Uint8Array(256),re,Ae=E;for(p[0]=1779033703,p[1]=3144134277,p[2]=1013904242,p[3]=2773480762,p[4]=1359893119,p[5]=2600822924,p[6]=528734635,p[7]=1541459225,D[0]=4089235720,D[1]=2227873595,D[2]=4271175723,D[3]=1595750129,D[4]=2917565137,D[5]=725511199,D[6]=4215389547,D[7]=327033209,Yt(p,D,S,E),E%=128,re=0;re<E;re++)ne[re]=S[Ae-E+re];for(ne[E]=128,E=256-128*(E<112?1:0),ne[E-9]=0,g(ne,E-8,Ae/536870912|0,Ae<<3),Yt(p,D,ne,E),re=0;re<8;re++)g(_,8*re,p[re],D[re]);return 0}function Tn(_,S){var E=e(),p=e(),D=e(),ne=e(),re=e(),Ae=e(),Ne=e(),rt=e(),Xe=e();We(E,_[1],_[0]),We(Xe,S[1],S[0]),q(E,E,Xe),_e(p,_[0],_[1]),_e(Xe,S[0],S[1]),q(p,p,Xe),q(D,_[3],S[3]),q(D,D,c),q(ne,_[2],S[2]),_e(ne,ne,ne),We(re,p,E),We(Ae,ne,D),_e(Ne,ne,D),_e(rt,p,E),q(_[0],re,Ae),q(_[1],rt,Ne),q(_[2],Ne,Ae),q(_[3],re,rt)}function wn(_,S,E){var p;for(p=0;p<4;p++)K(_[p],S[p],E)}function Cn(_,S){var E=e(),p=e(),D=e();Ie(D,S[2]),q(E,S[0],D),q(p,S[1],D),ee(_,p),_[31]^=oe(E)<<7}function Nn(_,S,E){var p,D;for(Y(_[0],r),Y(_[1],a),Y(_[2],a),Y(_[3],r),D=255;D>=0;--D)p=E[D/8|0]>>(D&7)&1,wn(_,S,p),Tn(S,_),Tn(_,_),wn(_,S,p)}function Un(_,S){var E=[e(),e(),e(),e()];Y(E[0],u),Y(E[1],d),Y(E[2],a),q(E[3],u,d),Nn(_,E,S)}function J(_,S,E){var p=new Uint8Array(64),D=[e(),e(),e(),e()],ne;for(E||t(S,32),Ut(p,S,32),p[0]&=248,p[31]&=127,p[31]|=64,Un(D,p),Cn(_,D),ne=0;ne<32;ne++)S[ne+32]=_[ne];return 0}var Fn=new Float64Array([237,211,245,92,26,99,18,88,214,156,247,162,222,249,222,20,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,16]);function $t(_,S){var E,p,D,ne;for(p=63;p>=32;--p){for(E=0,D=p-32,ne=p-12;D<ne;++D)S[D]+=E-16*S[p]*Fn[D-(p-32)],E=Math.floor((S[D]+128)/256),S[D]-=E*256;S[D]+=E,S[p]=0}for(E=0,D=0;D<32;D++)S[D]+=E-(S[31]>>4)*Fn[D],E=S[D]>>8,S[D]&=255;for(D=0;D<32;D++)S[D]-=E*Fn[D];for(p=0;p<32;p++)S[p+1]+=S[p]>>8,_[p]=S[p]&255}function an(_){var S=new Float64Array(64),E;for(E=0;E<64;E++)S[E]=_[E];for(E=0;E<64;E++)_[E]=0;$t(_,S)}function Ve(_,S,E,p){var D=new Uint8Array(64),ne=new Uint8Array(64),re=new Uint8Array(64),Ae,Ne,rt=new Float64Array(64),Xe=[e(),e(),e(),e()];Ut(D,p,32),D[0]&=248,D[31]&=127,D[31]|=64;var Ht=E+64;for(Ae=0;Ae<E;Ae++)_[64+Ae]=S[Ae];for(Ae=0;Ae<32;Ae++)_[32+Ae]=D[32+Ae];for(Ut(re,_.subarray(32),E+32),an(re),Un(Xe,re),Cn(_,Xe),Ae=32;Ae<64;Ae++)_[Ae]=p[Ae];for(Ut(ne,_,E+64),an(ne),Ae=0;Ae<64;Ae++)rt[Ae]=0;for(Ae=0;Ae<32;Ae++)rt[Ae]=re[Ae];for(Ae=0;Ae<32;Ae++)for(Ne=0;Ne<32;Ne++)rt[Ae+Ne]+=ne[Ae]*D[Ne];return $t(_.subarray(32),rt),Ht}function Rn(_,S){var E=e(),p=e(),D=e(),ne=e(),re=e(),Ae=e(),Ne=e();return Y(_[2],a),ve(_[1],S),ue(D,_[1]),q(ne,D,o),We(D,D,_[2]),_e(ne,_[2],ne),ue(re,ne),ue(Ae,re),q(Ne,Ae,re),q(E,Ne,D),q(E,E,ne),Le(E,E),q(E,E,D),q(E,E,ne),q(E,E,ne),q(_[0],E,ne),ue(p,_[0]),q(p,p,ne),te(p,D)&&q(_[0],_[0],f),ue(p,_[0]),q(p,p,ne),te(p,D)?-1:(oe(_[0])===S[31]>>7&&We(_[0],r,_[0]),q(_[3],_[0],_[1]),0)}function pt(_,S,E,p){var D,ne=new Uint8Array(32),re=new Uint8Array(64),Ae=[e(),e(),e(),e()],Ne=[e(),e(),e(),e()];if(E<64||Rn(Ne,p))return-1;for(D=0;D<E;D++)_[D]=S[D];for(D=0;D<32;D++)_[D+32]=p[D];if(Ut(re,_,E),an(re),Nn(Ae,Ne,re),Un(Ne,S.subarray(32)),Tn(Ae,Ne),Cn(ne,Ae),E-=64,m(S,0,ne,0)){for(D=0;D<E;D++)_[D]=0;return-1}for(D=0;D<E;D++)_[D]=S[D+64];return E}var St=32,U=24,F=32,se=16,we=32,ge=32,Oe=32,ze=32,pe=32,me=U,ke=F,et=se,V=64,he=32,Ee=64,De=32,He=64;n.lowlevel={crypto_core_hsalsa20:w,crypto_stream_xor:G,crypto_stream:C,crypto_stream_salsa20_xor:T,crypto_stream_salsa20:y,crypto_onetimeauth:H,crypto_onetimeauth_verify:X,crypto_verify_16:A,crypto_verify_32:m,crypto_secretbox:W,crypto_secretbox_open:Q,crypto_scalarmult:Re,crypto_scalarmult_base:ot,crypto_box_beforenm:le,crypto_box_afternm:Te,crypto_box:xe,crypto_box_open:lt,crypto_box_keypair:ie,crypto_hash:Ut,crypto_sign:Ve,crypto_sign_keypair:J,crypto_sign_open:pt,crypto_secretbox_KEYBYTES:St,crypto_secretbox_NONCEBYTES:U,crypto_secretbox_ZEROBYTES:F,crypto_secretbox_BOXZEROBYTES:se,crypto_scalarmult_BYTES:we,crypto_scalarmult_SCALARBYTES:ge,crypto_box_PUBLICKEYBYTES:Oe,crypto_box_SECRETKEYBYTES:ze,crypto_box_BEFORENMBYTES:pe,crypto_box_NONCEBYTES:me,crypto_box_ZEROBYTES:ke,crypto_box_BOXZEROBYTES:et,crypto_sign_BYTES:V,crypto_sign_PUBLICKEYBYTES:he,crypto_sign_SECRETKEYBYTES:Ee,crypto_sign_SEEDBYTES:De,crypto_hash_BYTES:He,gf:e,D:o,L:Fn,pack25519:ee,unpack25519:ve,M:q,A:_e,S:ue,Z:We,pow2523:Le,add:Tn,set25519:Y,modL:$t,scalarmult:Nn,scalarbase:Un};function je(_,S){if(_.length!==St)throw new Error("bad key size");if(S.length!==U)throw new Error("bad nonce size")}function xt(_,S){if(_.length!==Oe)throw new Error("bad public key size");if(S.length!==ze)throw new Error("bad secret key size")}function Me(){for(var _=0;_<arguments.length;_++)if(!(arguments[_]instanceof Uint8Array))throw new TypeError("unexpected type, use Uint8Array")}function Nt(_){for(var S=0;S<_.length;S++)_[S]=0}n.randomBytes=function(_){var S=new Uint8Array(_);return t(S,_),S},n.secretbox=function(_,S,E){Me(_,S,E),je(E,S);for(var p=new Uint8Array(F+_.length),D=new Uint8Array(p.length),ne=0;ne<_.length;ne++)p[ne+F]=_[ne];return W(D,p,p.length,S,E),D.subarray(se)},n.secretbox.open=function(_,S,E){Me(_,S,E),je(E,S);for(var p=new Uint8Array(se+_.length),D=new Uint8Array(p.length),ne=0;ne<_.length;ne++)p[ne+se]=_[ne];return p.length<32||Q(D,p,p.length,S,E)!==0?null:D.subarray(F)},n.secretbox.keyLength=St,n.secretbox.nonceLength=U,n.secretbox.overheadLength=se,n.scalarMult=function(_,S){if(Me(_,S),_.length!==ge)throw new Error("bad n size");if(S.length!==we)throw new Error("bad p size");var E=new Uint8Array(we);return Re(E,_,S),E},n.scalarMult.base=function(_){if(Me(_),_.length!==ge)throw new Error("bad n size");var S=new Uint8Array(we);return ot(S,_),S},n.scalarMult.scalarLength=ge,n.scalarMult.groupElementLength=we,n.box=function(_,S,E,p){var D=n.box.before(E,p);return n.secretbox(_,S,D)},n.box.before=function(_,S){Me(_,S),xt(_,S);var E=new Uint8Array(pe);return le(E,_,S),E},n.box.after=n.secretbox,n.box.open=function(_,S,E,p){var D=n.box.before(E,p);return n.secretbox.open(_,S,D)},n.box.open.after=n.secretbox.open,n.box.keyPair=function(){var _=new Uint8Array(Oe),S=new Uint8Array(ze);return ie(_,S),{publicKey:_,secretKey:S}},n.box.keyPair.fromSecretKey=function(_){if(Me(_),_.length!==ze)throw new Error("bad secret key size");var S=new Uint8Array(Oe);return ot(S,_),{publicKey:S,secretKey:new Uint8Array(_)}},n.box.publicKeyLength=Oe,n.box.secretKeyLength=ze,n.box.sharedKeyLength=pe,n.box.nonceLength=me,n.box.overheadLength=n.secretbox.overheadLength,n.sign=function(_,S){if(Me(_,S),S.length!==Ee)throw new Error("bad secret key size");var E=new Uint8Array(V+_.length);return Ve(E,_,_.length,S),E},n.sign.open=function(_,S){if(Me(_,S),S.length!==he)throw new Error("bad public key size");var E=new Uint8Array(_.length),p=pt(E,_,_.length,S);if(p<0)return null;for(var D=new Uint8Array(p),ne=0;ne<D.length;ne++)D[ne]=E[ne];return D},n.sign.detached=function(_,S){for(var E=n.sign(_,S),p=new Uint8Array(V),D=0;D<p.length;D++)p[D]=E[D];return p},n.sign.detached.verify=function(_,S,E){if(Me(_,S,E),S.length!==V)throw new Error("bad signature size");if(E.length!==he)throw new Error("bad public key size");var p=new Uint8Array(V+_.length),D=new Uint8Array(V+_.length),ne;for(ne=0;ne<V;ne++)p[ne]=S[ne];for(ne=0;ne<_.length;ne++)p[ne+V]=_[ne];return pt(D,p,p.length,E)>=0},n.sign.keyPair=function(){var _=new Uint8Array(he),S=new Uint8Array(Ee);return J(_,S),{publicKey:_,secretKey:S}},n.sign.keyPair.fromSecretKey=function(_){if(Me(_),_.length!==Ee)throw new Error("bad secret key size");for(var S=new Uint8Array(he),E=0;E<S.length;E++)S[E]=_[32+E];return{publicKey:S,secretKey:new Uint8Array(_)}},n.sign.keyPair.fromSeed=function(_){if(Me(_),_.length!==De)throw new Error("bad seed size");for(var S=new Uint8Array(he),E=new Uint8Array(Ee),p=0;p<32;p++)E[p]=_[p];return J(S,E,!0),{publicKey:S,secretKey:E}},n.sign.publicKeyLength=he,n.sign.secretKeyLength=Ee,n.sign.seedLength=De,n.sign.signatureLength=V,n.hash=function(_){Me(_);var S=new Uint8Array(He);return Ut(S,_,_.length),S},n.hash.hashLength=He,n.verify=function(_,S){return Me(_,S),_.length===0||S.length===0||_.length!==S.length?!1:x(_,0,S,0,_.length)===0},n.setPRNG=function(_){t=_},(function(){var _=typeof self<"u"?self.crypto||self.msCrypto:null;if(_&&_.getRandomValues){var S=65536;n.setPRNG(function(E,p){var D,ne=new Uint8Array(p);for(D=0;D<p;D+=S)_.getRandomValues(ne.subarray(D,D+Math.min(p-D,S)));for(D=0;D<p;D++)E[D]=ne[D];Nt(ne)})}else typeof Gp<"u"&&(_=vg(),_&&_.randomBytes&&n.setPRNG(function(E,p){var D,ne=_.randomBytes(p);for(D=0;D<p;D++)E[D]=ne[D];Nt(ne)}))})()})(typeof Rh<"u"&&Rh.exports?Rh.exports:self.nacl=self.nacl||{})});var Hp={"Flor solar":"Sunflower","da savia":"gives sap"," de savia por segundo":" sap per second",Nido:"Nest","cría bichos":"breeds critters","un bicho cada ":"a critter every "," s, hasta ":" s, up to ",Espino:"Thornbush",dispara:"shoots","saca ":"takes out "," bichos por segundo al que pasa cerca":" critters per second from anyone nearby","Roble escudo":"Shield Oak",aguanta:"holds the line","da +":"gives +","% de defensa a los claros vecinos":"% defense to neighboring glades","Hongo nodriza":"Nurse Mushroom","cría al lado":"breeds next door","cría acá y en cada claro vecino, hasta ":"breeds here and in each neighboring glade, up to "," bichos":" critters","Helecho escarcha":"Frost Fern",frena:"slows down","los enemigos cercanos van ":"nearby enemies move ","% más lento":"% slower",Lanzasemillas:"Seed Launcher",bombardea:"bombards","cada 6 s saca ":"every 6 s takes out "," bichos de un claro enemigo a distancia":" critters from a distant enemy glade","Liana veloz":"Swift Vine",acelera:"speeds up","la tropa que sale de acá va ":"troops leaving from here move ","% más rápido":"% faster","Flor de magma":"Magma Flower",quema:"burns","quema ":"burns "," por segundo a quien ataque acá o al lado":" per second on anyone attacking here or next door","Loto dorado":"Golden Lotus","mucha savia":"lots of sap"," de savia por segundo, pero se defiende mal":" sap per second, but defends poorly",Carnívora:"Flytrap",devora:"devours","cada 7 s se come ":"every 7 s eats "," enemigos de un bocado":" enemies in one bite","Cactus bomba":"Bomb Cactus",explota:"explodes","si la toman, explota y mata ":"if captured, explodes and kills ","Diente de león":"Dandelion","cada ":"every "," s saca ":" s takes out "," de un claro vecino, y si queda vacío es tuyo":" from a neighboring glade, and if it empties, it is yours",Prisma:"Prism",potencia:"boosts","las plantas vecinas rinden ":"neighboring plants yield ","% más":"% more","Árbol madre":"Mother Tree","savia y bichos":"sap and critters"," de savia y cría, hasta ":" sap and breeds, up to ","Raíces hondas":"Deep roots","Empezás cada batalla con ":"You start every battle with "," de savia extra":" extra sap","Savia espesa":"Thick sap","Entra ":"You get ","% más de savia":"% more sap","Crías sanas":"Healthy broods","Tus bichos nacen ":"Your critters are born ","Corteza dura":"Tough bark","Tus plantas tienen ":"Your plants have ","% más de vida":"% more health",Colmillos:"Fangs","Tus bichos pegan ":"Your critters hit ","% más fuerte":"% harder",Común:"Basic","parejo en todo":"balanced at everything",Blindado:"Armored","aguanta mucho, camina lento":"very tough, walks slowly",Veloz:"Fast","llega antes, aguanta menos":"gets there first, less tough",Escupidor:"Spitter","pega fuerte, es frágil":"hits hard, is fragile",Taladro:"Driller","rompe plantas y muros":"breaks plants and walls",Sanador:"Healer","cura a su grupo en la pelea":"heals its group in a fight",Tierra:"Earth","Sin clima ni golpes: solo vos contra el Óxido.":"No weather, no hazards: just you against the Rust.",Musgo:"Moss",Pradera:"Meadow",Arcilla:"Clay",Raíz:"Root",Lluvia:"Rain","Cuando llueve, la savia rinde 40% más y todos caminan más lento.":"When it rains, sap yields 40% more and everyone walks slower.",Llovizna:"Drizzle",Charco:"Puddle",Aguacero:"Downpour",Diluvio:"Deluge",Fuego:"Fire","Se prenden claros. Sacá la tropa cuando veas el aviso.":"Glades catch fire. Move your troops out when you see the warning.",Chispa:"Spark",Brasa:"Ember",Hoguera:"Bonfire",Incendio:"Blaze",Hielo:"Ice","Algunos claros se congelan: ni crían ni dejan salir tropa.":"Some glades freeze: they stop breeding and troops can't leave.",Escarcha:"Frost",Nevada:"Snowfall",Glaciar:"Glacier",Ventisca:"Blizzard",Rayo:"Lightning","Caen rayos que matan media tropa. El aviso dura poco.":"Lightning kills half the troops it hits. The warning is short.",Nubarrón:"Storm Cloud",Relámpago:"Flash",Trueno:"Thunder",Tormenta:"Storm",Arena:"Sand","La tormenta de arena frena la tropa y ciega a los espinos.":"Sandstorms slow troops and blind Thornbushes.",Duna:"Dune",Espejismo:"Mirage",Oasis:"Oasis",Simún:"Simoom",Lava:"Lava","La lava brota en los claros y quema a quien esté ahí.":"Lava erupts in glades and burns whoever is there.",Fumarola:"Fumarole",Basalto:"Basalt",Cráter:"Crater",Erupción:"Eruption",Esporas:"Spores","Nubes tóxicas frenan las crías y enferman la tropa.":"Toxic clouds slow breeding and sicken troops.",Ciénaga:"Swamp",Moho:"Mold",Bruma:"Mist",Pantano:"Marsh",Meteoritos:"Meteorites","Un meteorito mata casi toda la tropa y baja un nivel la planta.":"A meteorite kills almost all the troops and lowers the plant one level.",Cometa:"Comet",Impacto:"Impact",Enjambre:"Swarm",Cinturón:"Belt",Viento:"Wind","Con las ráfagas todos corren 70% más: atacá y defendé rápido.":"During gusts everyone runs 70% faster: attack and defend quickly.",Brisa:"Breeze",Ráfaga:"Gust",Vendaval:"Gale",Ciclón:"Cyclone",Cristal:"Crystal","La luz rebota: todo lo que dispara llega 40% más lejos.":"Light bounces: everything that shoots reaches 40% farther.",Cuarzo:"Quartz",Amatista:"Amethyst",Geoda:"Geode",Espectro:"Spectrum",Eclipse:"Eclipse","Durante el eclipse casi no hay savia, pero se cría 70% más.":"During an eclipse there is almost no sap, but breeding is 70% faster.",Penumbra:"Penumbra",Ocaso:"Sunset",Umbra:"Umbra",Medianoche:"Midnight","Origen del Óxido":"Origin of the Rust","Rayos, meteoritos y eclipses, todo junto.":"Lightning, meteorites and eclipses, all at once.",Ceniza:"Ash",Núcleo:"Core","Tomá el Corazón de Óxido":"Capture the Rust Heart","Llegá a tener {v} claros":"Hold {v} glades","Tomá el claro dorado y aguantalo {v} segundos":"Capture the golden glade and hold it for {v} seconds","Aguantá {m} sin perder tu Corazón":"Survive {m} without losing your Heart","Tomá el Corazón de Óxido sin plantar Nidos":"Capture the Rust Heart without planting Nests","Derrotá al jefe: {j}":"Defeat the boss: {j}","Escarabajo Herrumbre":"Rust Beetle","Pisa fuerte: los claros vecinos pierden parte de la tropa.":"It stomps hard: neighboring glades lose part of their troops.","Reina Colmena":"Hive Queen","Pare bichos y los manda a tus claros.":"Spawns critters and sends them to your glades.","Gusano Taladro":"Drill Worm","Se entierra y aparece en tu frontera.":"Burrows and pops up at your border.","Araña de Cristal":"Crystal Spider","Teje telarañas que congelan tus claros.":"Spins webs that freeze your glades.","Coloso del Núcleo":"Core Colossus","Usa los golpes de todos los demás jefes.":"Uses every other boss's attack.","Lluvia de savia":"Sap shower","Entra 80% más de savia para los dos.":"Both sides get 80% more sap.",Sequía:"Drought","Entra 40% menos de savia, pero los dos arrancan con 140.":"Both sides get 40% less sap, but start with 140.","Todos corren":"Everybody runs","La tropa camina 60% más rápido.":"Troops walk 60% faster.","Sin infancia":"No childhood","Los dos arrancan en la etapa 2.":"Both sides start at stage 2.","Plantas de papel":"Paper plants","Todas las plantas tienen la mitad de vida.":"All plants have half their health.","Cielo enojado":"Angry sky","Caen rayos, lava, hielo y meteoritos sin parar.":"Nonstop lightning, lava, ice and meteorites.",Superpoblación:"Overpopulation","Los bichos nacen 60% más rápido.":"Critters are born 60% faster.","Visita del jefe":"The boss drops by","Un jefe camina por el planeta. Derrotalo para ganar.":"A boss walks around the planet. Defeat it to win.",Fácil:"Easy",Normal:"Normal",Difícil:"Hard",Caparazón:"Shell","+30% de vida para tus bichos":"+30% health for your critters",Alas:"Wings","Tus bichos se mueven 50% más rápido":"Your critters move 50% faster",Cosecha:"Harvest","+35% de savia en todo el planeta":"+35% sap across the planet","Espinas vivas":"Living thorns","Tus espinos pegan el doble":"Your Thornbushes hit twice as hard",Marea:"Tide","Tus nidos crían 50% más rápido":"Your Nests breed 50% faster",Titanes:"Titans","+40% de ataque: bichos gigantes":"+40% attack: giant critters",Tutorial:"Tutorial","Versión ":"Version ","Desafío del día":"Daily challenge",Ganar:"Win","Derrotar al jefe":"Defeat the boss","Ganar en menos de ":"Win in under ","Terminar con ":"Finish with "," claros o más":" glades or more","Perder 1 claro como mucho":"Lose 1 glade at most","Perder ":"Lose "," claros como mucho":" glades at most",Corazón:"Heart","Corazón de Óxido":"Rust Heart","Pozo de Óxido":"Rust Well","Criadero de Óxido":"Rust Hatchery","Garfio de Óxido":"Rust Hook","Se prende fuego un claro tuyo":"One of your glades is catching fire","Se te va a congelar un claro":"One of your glades is about to freeze","Va a caer un rayo en un claro tuyo":"Lightning is about to hit your glade","Va a brotar lava en un claro tuyo":"Lava is about to erupt in your glade","Una nube tóxica va a un claro tuyo":"A toxic cloud is heading for your glade","Cae un meteorito en un claro tuyo":"A meteorite is falling on your glade","Llueve: 40% más savia, tropa más lenta":"Rain: 40% more sap, slower troops","Tormenta de arena: tropa lenta, espinos ciegos":"Sandstorm: slow troops, blind Thornbushes","Ráfagas: todos corren 70% más":"Gusts: everyone runs 70% faster","Eclipse: poca savia, 70% más crías":"Eclipse: little sap, 70% more breeding","En llamas":"On fire",Congelado:"Frozen","Nube tóxica":"Toxic cloud",Vida:"Health",Ataque:"Attack",Defensa:"Defense",Curación:"Healing",Claro:"Glade","Cada círculo del planeta es un claro. Los verdes son tuyos, los grises son salvajes y los naranjas son del Óxido.":"Each circle on the planet is a glade. Green ones are yours, gray ones are wild and orange ones belong to the Rust.","Tocá el claro verde vacío que señala la flecha.":"Tap the empty green glade the arrow points to.",Savia:"Sap","La savia es tu moneda: con ella plantás y mejorás. Está arriba a la izquierda. La Flor solar te da más.":"Sap is your currency: you use it to plant and upgrade. It's at the top left. Sunflowers give you more.","Plantá una Flor solar en un claro vacío.":"Plant a Sunflower in an empty glade.",Bichos:"Critters","Los bichos son tu tropa: defienden y atacan. El número de cada claro es cuántos hay. Nacen en los Nidos.":"Critters are your troops: they defend and attack. The number on each glade is how many there are. They are born in Nests.","Plantá un Nido en el otro claro vacío.":"Plant a Nest in the other empty glade.",Clases:"Types","Hay seis clases de bichos: el blindado aguanta, el veloz llega antes, el taladro rompe muros. Cada Nido cría una.":"There are six types of critters: armored ones are tough, fast ones arrive first, drillers break walls. Each Nest breeds one type.",Atacar:"Attack","Para crecer, tomá claros vecinos. El panel te dice antes si ganás, si está parejo o si perdés.":"To grow, capture neighboring glades. The panel tells you beforehand if you win, if it's even or if you lose.","Tocá el claro gris que señala la flecha y atacalo.":"Tap the gray glade the arrow points to and attack it.",Rasgos:"Traits","Cada planta tiene vida, ataque, defensa y curación. Al mejorarla suben. Si no te sirve más, vendela por la mitad.":"Each plant has health, attack, defense and healing. They go up when you upgrade it. If you no longer need it, sell it for half.","Tocá la Flor solar para ver sus rasgos.":"Tap the Sunflower to see its traits.",Etapa:"Stage","Evolucionar te pasa de etapa: tus bichos pegan y aguantan más, y se abren mejoras. Además elegís una mutación.":"Evolving takes you to the next stage: your critters hit harder and last longer, and upgrades unlock. You also pick a mutation.",'Tocá el botón amarillo "Evolucionar" de arriba.':'Tap the yellow "Evolve" button at the top.',"Es tu planta principal: si cae, perdés. Podés rodearlo con un muro y sumarle torres que disparan.":"It's your main plant: if it falls, you lose. You can surround it with a wall and add towers that shoot.","Tocá tu Corazón y hacé un muro.":"Tap your Heart and build a wall.",Reunir:"Gather","Reunir junta en un claro los bichos libres de todos los demás. También podés mandar solo la mitad.":"Gathering brings the free critters from all your other glades into one. You can also send just half.",'Tocá un claro tuyo de la frontera y usá "Reunir".':'Tap one of your border glades and use "Gather".',"Ganás cuando tomás el Corazón de Óxido. Avanzá claro por claro y llegá con mucha tropa.":"You win by capturing the Rust Heart. Advance glade by glade and arrive with plenty of troops.","Tomá el Corazón de Óxido. Ya podés jugar solo.":"Capture the Rust Heart. You're ready to play on your own.",'<p class="nota2">Tutorial, ':'<p class="nota2">Tutorial, '," de ":" of ",Entendido:"Got it","Salir del tutorial":"Leave the tutorial","Cada círculo del planeta. Verde es tuyo, azul de tu aliado, gris salvaje y naranja del Óxido o de tu rival. En cada claro entra una planta.":"Each circle on the planet. Green is yours, blue is your ally's, gray is wild and orange is the Rust's or your rival's. Each glade fits one plant.","La planta principal de cada bando. Quien pierde el suyo pierde la batalla. Siempre guarda una parte de su tropa.":"Each side's main plant. Whoever loses theirs loses the battle. It always keeps some troops back.",Óxido:"Rust","Tu enemigo: oxida el planeta y maneja sus claros con la inteligencia del juego.":"Your enemy: it rusts the planet and runs its glades with the game's AI.","La moneda. Sirve para plantar, mejorar, evolucionar y construir. El número verde es cuánta entra por segundo.":"The currency. Used to plant, upgrade, evolve and build. The green number is how much comes in per second.","La tropa. El número de cada claro dice cuántos hay ahí. Defienden donde están y atacan los claros vecinos.":"Your troops. The number on each glade says how many are there. They defend where they stand and attack neighboring glades.","Clase de bicho":"Critter type"," La elegís en cada Nido, Corazón, Hongo nodriza y Árbol madre.":" You choose it in each Nest, Heart, Nurse Mushroom and Mother Tree.","Lo que resiste una planta cuando se quedó sin bichos que la defiendan.":"How much a plant can take once it has no critters left to defend it.","Cuántos bichos por segundo le saca una planta a quien la sitia.":"How many critters per second a plant takes from whoever besieges it.","Cuánto menos daño recibe la planta y su tropa.":"How much less damage the plant and its troops take.","Cuánta vida recupera por segundo. También ayuda a las plantas vecinas.":"How much health it recovers per second. It also helps neighboring plants.",Nivel:"Level","Lo que mejora una planta: de 1 a 3. Para subirlo hace falta savia y una etapa igual o mayor.":"What a plant upgrades: from 1 to 3. You need sap and a stage equal or higher.","Lo que evoluciona tu bando: de 1 a 4. Mejora a todos tus bichos y abre niveles y clases nuevas.":"What your side evolves: from 1 to 4. It improves all your critters and unlocks new levels and types.",Mutación:"Mutation","La ventaja que elegís al evolucionar. Dura toda la batalla.":"The perk you pick when evolving. It lasts the whole battle.",Muro:"Wall","Protege al Corazón: hay que romperlo antes de tocar a la tropa o a la planta. Se repara solo cuando nadie ataca.":"Protects the Heart: it must be broken before touching the troops or the plant. It repairs itself when nobody attacks.",Torres:"Towers","Le disparan a los enemigos que se acercan al Corazón.":"They shoot enemies that come near the Heart.","Junta en un claro los bichos libres de los demás: todos o la mitad.":"Brings the free critters from your other glades into one: all or half.",Vender:"Sell","Saca una planta y devuelve la mitad de lo que costó, con mejoras incluidas. El claro queda libre.":"Removes a plant and returns half of what it cost, upgrades included. The glade becomes free.","Plantas especiales":"Special plants","Ganás una cada 4 mundos y llevás hasta 3 a cada batalla.":"You win one every 4 worlds and carry up to 3 into each battle.",Objetivo:"Goal","Casi siempre es tomar el Corazón de Óxido. En algunos mundos es otro: tener cierta cantidad de claros, aguantar un tiempo, cuidar el claro dorado o ganar sin Nidos.":"Usually it's capturing the Rust Heart. In some worlds it's different: holding a number of glades, surviving for a while, keeping the golden glade or winning without Nests.",Estrellas:"Stars","Hay tres por mundo: ganar, hacerlo rápido y perder pocos claros. Podés juntarlas en intentos distintos.":"Three per world: win, win fast and lose few glades. You can collect them in separate attempts.",Mejoras:"Upgrades","Lo que comprás con estrellas. Quedan para siempre, menos en las partidas de a dos.":"What you buy with stars. They last forever, except in two-player games.",Jefe:"Boss","Un gigante cada 10 mundos. Camina hacia tus claros y protege el Corazón de Óxido: se gana derrotándolo a él. La vida que pierde no la recupera.":"A giant every 10 worlds. It walks toward your glades and protects the Rust Heart: you win by defeating it. It never recovers lost health.","Orden automática":"Auto order","Un claro manda solo su tropa a otro, o todos los que crían mandan al que elijas. Los puntos claros muestran el camino.":"A glade sends its troops to another by itself, or all breeding glades send to the one you pick. The light dots show the path.","Un mundo nuevo por día con una regla rara y tres plantas prestadas. Si ganás días seguidos, sube tu racha.":"A new world every day with an odd rule and three borrowed plants. Win several days in a row to grow your streak.",Ambiente:"Environment","Cambia cada 4 mundos y trae su peligro: rayos, lava, hielo, eclipses. El círculo rojo avisa dónde va a golpear.":"Changes every 4 worlds and brings its own danger: lightning, lava, ice, eclipses. The red circle warns where it will hit.","Cómo se juega":"How to play","Una batalla corta que explica cada concepto a medida que lo usás. Es opcional y no cambia tu avance.":"A short battle that explains each concept as you use it. It's optional and doesn't change your progress.","Empezar el tutorial":"Start the tutorial",Conceptos:"Concepts","Actualizando Zarvia…":"Updating Zarvia…","Se abre al ganar el mundo ":"Unlocks when you win world ","Volver a jugar":"Play again","A brotar":"Bloom!",Cerrado:"Locked",'<p class="nota2">Podés juntar las estrellas en intentos distintos.</p>':'<p class="nota2">You can collect the stars in separate attempts.</p>',Jugar:"Play",Cerrar:"Close","Gráficos ":"Graphics: ",Seguir:"Resume","Abandonar la partida":"Leave the game","<h2>Pausa</h2><p>":"<h2>Paused</h2><p>","Mundo ":"World "," de batalla.</p>":" of battle.</p>","Empezar de nuevo":"Start over","Salir al menú":"Exit to menu",automáticos:"auto",altos:"high",medios:"medium",bajos:"low",'<h2>Ya sabés jugar</h2><p>Terminaste el tutorial. Los conceptos quedan en "Cómo se juega".</p>':'<h2>You know how to play</h2><p>You finished the tutorial. The concepts stay under "How to play".</p>',"<h2>Tu Corazón se oxidó</h2><p>Pasa. Probá de nuevo o andá directo al primer mundo.</p>":"<h2>Your Heart rusted</h2><p>It happens. Try again or go straight to the first world.</p>","Repetir el tutorial":"Repeat the tutorial","Ir a los mundos":"Go to the worlds","Ver el resumen":"See the summary","<h2>Desafío ganado</h2><p>":"<h2>Challenge won</h2><p>"," de batalla.":" of battle."," Sumaste una estrella. Racha: ":" You earned a star. Streak: ","1 día":"1 day"," días":" days"," Mañana hay otro.</p>":" There's another one tomorrow.</p>","<h2>Tu Corazón se oxidó</h2><p>Aguantaste ":"<h2>Your Heart rusted</h2><p>You lasted "," Podés probar de nuevo las veces que quieras.</p>":" You can try again as many times as you like.</p>","Otra vez":"Try again","<h2>Ganaste</h2><p>":"<h2>You won</h2><p>","Cambiar mis plantas":"Change my plants","Volver al menú":"Back to menu","El Óxido se terminó":"The Rust is over"," volvió a brotar":" is blooming again","</div><p>Ganaste en ":"</div><p>You won in "," Una estrella nueva.":" One new star."," estrellas nuevas.":" new stars."," Ahora viene ":" Next up, ",'"><div><b>Planta nueva: ':'"><div><b>New plant: ',".</span><span>Plantarla cuesta ":".</span><span>Planting it costs ","Elegir qué plantas llevo":"Choose which plants I carry","Cuando un claro titila en rojo, sacá la tropa: se está por prender.":"When a glade blinks red, move the troops out: it's about to catch fire.","No dejes toda la tropa en un solo claro: si se congela, no sale.":"Don't keep all your troops in one glade: if it freezes, they can't leave.","Repartí la tropa: un rayo mata la mitad de la que encuentre.":"Spread your troops: lightning kills half of what it hits.","Atacá entre una tormenta de arena y la siguiente.":"Attack between one sandstorm and the next.","Corré la tropa apenas veas el aviso de lava.":"Move your troops as soon as you see the lava warning.","Repartí los nidos: la nube tóxica frena las crías.":"Spread your Nests: the toxic cloud slows breeding.","Tenés 5 segundos para vaciar el claro donde va a caer.":"You have 5 seconds to empty the glade where it will land.","Aprovechá la ráfaga para atacar lejos y volver.":"Use the gusts to attack far away and come back.","Los espinos llegan más lejos: poné uno cerca de cada frontera.":"Thornbushes reach farther: put one near each border.","Juntá savia antes del eclipse y criá tropa mientras dura.":"Save sap before the eclipse and breed troops while it lasts.","Repartí la tropa y guardá savia para el eclipse.":"Spread your troops and save sap for the eclipse.","Plantá espinos en la frontera y no dejes claros sin tropa.":"Plant Thornbushes at the border and don't leave glades without troops.","Ya estás en la última etapa.":"You're already at the last stage.","Te faltan ":"You need "," de savia para evolucionar.":" more sap to evolve.","<h2>Etapa ":"<h2>Stage ","</h2><p>Todos tus bichos pegan y aguantan más":"</h2><p>All your critters hit harder and last longer",", y tus plantas pueden subir a nivel ":", and your plants can reach level ",". Cuesta ":". Costs ",'. Elegí una mutación:</p><div class="fila"></div><button class="bot c">Ahora no</button>':'. Pick a mutation:</p><div class="fila"></div><button class="bot c">Not now</button>'," evolucionó a la etapa ":" evolved to stage ","Tu aliado":"Your ally","Tu rival":"Your rival","El Óxido":"The Rust","Tomá el Corazón de tu rival antes de que tome el tuyo.":"Capture your rival's Heart before they capture yours.","Tocá un claro verde vacío y plantá una Flor solar.":"Tap an empty green glade and plant a Sunflower.","Bien. Ahora un Nido, que cría bichos.":"Good. Now a Nest, which breeds critters.","Tocá un claro vecino y atacalo cuando diga que ganás.":"Tap a neighboring glade and attack when it says you win.","Juntá ":"Gather "," de savia y tocá Evolucionar.":" sap and tap Evolve.","Buscá el Corazón de Óxido y tomalo.":"Find the Rust Heart and capture it.",Evolucionar:"Evolve","Etapa ":"Stage ","Etapa 4":"Stage 4","Se cortó con ":"Lost connection with ","tu aliado":"your ally","tu rival":"your rival",". Esperando ":". Waiting ","¡Tu Corazón va por la mitad de vida!":"Your Heart is down to half its health!","Tus claros: ":"Your glades: ","Aguantá ":"Survive ","Aguantá el claro dorado: ":"Hold the golden glade: ","Tomá el claro dorado":"Capture the golden glade","manda a otro claro":"sends to a glade","<h2>Orden automática</h2><p>La tropa que se junta en un claro sale sola hacia otro, sin que la toques. Dura hasta que la quites o pierdas el destino.":"<h2>Auto order</h2><p>Troops that build up in a glade leave for another one by themselves, without a tap. It lasts until you remove it or lose the destination."," Ahora ":" Right now ","1 claro manda":"1 glade sends"," claros mandan":" glades send"," acá.":" here.","Cambiar adónde manda este claro":"Change where this glade sends","Que este claro mande a otro":"This glade sends to another","Que todos los que crían manden acá":"All breeding glades send here","1 claro va a mandar":"1 glade will send"," claros van a mandar":" glades will send"," su tropa acá.":" its troops here.","Todavía no tenés otros claros que críen.":"You don't have other breeding glades yet.","Quitar la orden de este claro":"Remove this glade's order","Quitar todas las órdenes":"Remove all orders","Aviso: ":"Warning: "," bicho":" critter","¿Seguro? <b>+":"Sure? <b>+","Vender ":"Sell ","Vendida por ":"Sold for "," de savia. El claro quedó libre.":" sap. The glade is free.","Cría bichos<b>":"Breeds<b>","Marchan ":"Marching: "," bichos.":" critters.","No hay bichos libres para mover.":"No free critters to move.","Reunir todos":"Gather all","Reunir mitad":"Gather half","Orden automática<b>":"Auto order<b>","¿Adónde manda?":"Where should it send?","Tocá en el planeta uno de tus claros.":"Tap one of your glades on the planet.",Cancelar:"Cancel","Tocá un claro del planeta":"Tap a glade on the planet","Mi Corazón":"My Heart","Ver al jefe":"See the boss",Enemigo:"Enemy","Corazón enemigo":"Enemy Heart","¡Está el jefe! ":"The boss is here! ","Te falta savia: ":"Not enough sap: "," cuesta ":" costs ","Claro libre":"Free glade","Que vengan solos":"Auto-send here","Corazón, etapa ":"Heart, stage ",", nivel ":", level ","<b>Nivel ":"<b>Level ",". Vida ":". Health ","Falta evolucionar":"Evolve first","Subir ":"Upgrade ","Te falta savia.":"Not enough sap."," de vida":" health","Está lejos: acercate tomando claros.":"It's far: get closer by capturing glades.","No tenés bichos libres al lado.":"You have no free critters next to it.","Con ":"With "," bichos no alcanza, pero la vida que le saques no la recupera.":" critters it's not enough, but it never recovers the health you take."," bichos está parejo.":" critters it's even."," bichos lo derrotás.":" critters you defeat it."," rival":" (rival)"," de Óxido":" of Rust","Claro rival":"Rival glade","Claro oxidado":"Rusted glade","Claro salvaje":"Wild glade"," defienden":" defending","El jefe protege este Corazón. Derrotalo a él para ganar.":"The boss protects this Heart. Defeat the boss to win.","Está lejos: primero tomá un claro vecino.":"It's far: capture a neighboring glade first."," bichos perdés.":" critters you lose."," bichos ganás.":" critters you win."," Tiene un muro de ":" It has a wall of ",": los taladros lo rompen el triple de rápido.":": drillers break it three times as fast.","Atacar con ":"Attack with ","¡Al ataque!":"Charge!","Va la mitad":"Sending half","Van todos":"Sending all","Mejorar ":"Upgrade ","Hacer ":"Build ","<span>Al máximo</span>":"<span>Maxed out</span>","Te falta savia: cuesta ":"Not enough sap: it costs ","Protege al Corazón y su tropa":"Protects the Heart and its troops","Resiste ":"Holds ","Disparan al que se acerca":"Shoot whoever comes near","Sacan ":"Take out "," por segundo":" per second","<h2>¿Qué bichos cría?</h2><p>Cambiar cuesta ":"<h2>Which critters?</h2><p>Changing costs ",'. Los que ya nacieron no cambian.</p><div class="clases"></div><button class="bot c">Cerrar</button>':`. The ones already born don't change.</p><div class="clases"></div><button class="bot c">Close</button>`,"Se abre en la etapa ":"Unlocks at stage ","Te falta savia":"Not enough sap","Elegí otro de tus claros.":"Pick another one of your glades.","Listo: ese claro manda solo su tropa.":"Done: that glade sends its troops by itself.","Perdiste un claro. Tocá para verlo.":"You lost a glade. Tap to see it.","¡Atacan tu ":"Under attack: your ","! Tocá para verlo.":"! Tap to see it.","¡Te atacan! Tocá para verlo.":"You're under attack! Tap to see it.","¡Atacan el Corazón de tu aliado!":"Your ally's Heart is under attack!",". Tocá para verlo.":". Tap to see it.","¡Rompieron tu muro!":"They broke your wall!","Se cortó una orden automática: perdiste el destino.":"An auto order stopped: you lost the destination.","¡El jefe pisó fuerte!":"The boss stomped!","¡El jefe mandó bichos nuevos!":"The boss sent new critters!","¡El jefe salió de abajo de la tierra! Tocá para verlo.":"The boss came up from underground! Tap to see it.","¡El jefe congeló claros tuyos! Tocá para verlos.":"The boss froze your glades! Tap to see them.","¡El jefe llegó a un claro tuyo! Tocá para verlo.":"The boss reached one of your glades! Tap to see it.","Juntaste ":"You have ","<br>Jefe":"<br>Boss","Ganaste: ":"You won: ","Premio: ":"Prize: ","Mis plantas":"My plants","Llevás ":"You carry "," especiales a la batalla, además de las 3 básicas.":" special plants into battle, plus the 3 basic ones.","Ganás una planta nueva cada 4 mundos. Podés llevar hasta 3 a cada batalla.":"You win a new plant every 4 worlds. You can carry up to 3 into each battle.",Plantar:"Plant","Nivel ":"Level ","Se gana en el mundo ":"Won in world ","Ya llevás ":"You already carry ",". Sacá una para sumar ":". Remove one to add ","La llevás. Tocá para sacarla":"Carrying it. Tap to remove","Llevar a la batalla":"Carry into battle","Los demás se abren al avanzar en los mundos.":"The rest unlock as you advance through the worlds.","Plantas especiales que llevás: ":"Special plants you carry: ",ninguna:"none","Contra la IA":"Versus AI","Una batalla suelta, sin internet. No cambia tu avance en los mundos.":"A single battle, no internet needed. It doesn't change your progress in the worlds.",Dificultad:"Difficulty","El Óxido llegó a la etapa ":"The Rust reached stage "," y vos a la ":" and you reached stage ",": evolucioná antes.":": evolve sooner.","Te entró poca savia, ":"You got little sap, "," por segundo: plantá más Flores solares al principio.":" per second: plant more Sunflowers early on.","Criaste pocos bichos, ":"You bred few critters, "," en toda la batalla: sumá Nidos y subilos de nivel.":" in the whole battle: add Nests and level them up.","Perdiste ":"You lost "," claros: poné Espinos o Robles en la frontera.":" glades: put Thornbushes or Oaks at the border.",Resumen:"Summary","duró la batalla":"battle length","bichos criaste":"critters bred","enemigos sacaste":"enemies taken out","claros tomaste":"glades captured","claros perdiste":"glades lost","de savia juntaste":"sap collected","Claros de cada uno":"Glades per side",'" role="img" aria-label="Vos terminaste con ':'" role="img" aria-label="You ended with '," claros y el Óxido con ":" glades and the Rust with ",'" style="fill:#8BF07A">Vos ':'" style="fill:#8BF07A">You ','" style="fill:#FF9A62">Óxido ':'" style="fill:#FF9A62">Rust ',"Lo que más rindió":"What worked best"," de savia":" sap"," bichos criados":" critters bred","sacó ":"took out "," enemigos":" enemies","Para la próxima":"For next time",Volver:"Back","</b><span>para gastar. Se ganan 3 en cada mundo y 1 en cada desafío del día.</span>":"</b><span>to spend. Earn 3 in each world and 1 in each daily challenge.</span>","Quedan para siempre en los mundos, en el desafío y contra la IA. De a dos no se usan, para que sea parejo.":"They last forever in the worlds, the daily challenge and versus AI. Two-player games don't use them, to keep it fair.","<b>Ahora:</b> ":"<b>Now:</b> ","<b>Después:</b> ":"<b>Next:</b> ","Mejorar por ":"Upgrade for ","<b>Al máximo.</b>":"<b>Maxed out.</b>","Recuperar todas las estrellas gastadas":"Get back all spent stars","Hoy te prestan estas plantas":"Today you borrow these plants","Ya lo ganaste. Mañana hay uno nuevo.":"You already won it. There's a new one tomorrow.","Es el mismo mundo para todos y cambia cada día. Ganarlo da una estrella.":"It's the same world for everyone and changes daily. Winning it gives a star.","día seguido":"day in a row","días seguidos":"days in a row","mejor racha":"best streak","desafío ganado":"challenge won","desafíos ganados":"challenges won","Jugarlo otra vez":"Play it again",Ajustes:"Settings",Sonido:"Sound",'En el Zarvia nuevo entrá a Ajustes, tocá "Guardar o recuperar mi avance" y pegá el código. Cuando veas tus mundos, borrá este ícono.':'In the new Zarvia go to Settings, tap "Save or restore my progress" and paste the code. Once you see your worlds, delete this icon.',"3. Recuperá tu avance":"3. Restore your progress","Ahí tocá Compartir y Agregar a inicio.":"There, tap Share and then Add to Home Screen.","Copiado. Pegalo en Safari":"Copied. Paste it in Safari","Copiar el link":"Copy the link","2. Abrí el link nuevo en Safari":"2. Open the new link in Safari","Mandarme el código y el link":"Send me the code and the link","1. Guardá tu código":"1. Save your code","El juego tiene una dirección nueva. Esta deja de recibir mejoras. Pasarte lleva un minuto y no perdés tu avance.":"The game has a new address. This one won't get updates anymore. Switching takes a minute and you keep your progress.","Zarvia se mudó":"Zarvia moved","Zarvia se mudó: pasate":"Zarvia moved: switch now",Alta:"High",Media:"Medium",Baja:"Low",Efectos:"Effects",Música:"Music",Sí:"On",No:"Off",Gráficos:"Graphics",Automáticos:"Auto",Altos:"High",Medios:"Medium",Bajos:"Low","En automático el juego los baja solo si el teléfono no llega.":"On auto, the game lowers them by itself if the phone can't keep up.","Tu avance":"Your progress","Se guarda en este teléfono. Si lo cambiás o borrás la app, lo recuperás con un código.":"It's saved on this phone. If you change phones or delete the app, you can get it back with a code.","Guardar o recuperar mi avance":"Save or restore my progress","Copia del avance":"Progress backup","Mi avance en Zarvia: ":"My Zarvia progress: ",Guardar:"Save","Este código tiene tus mundos, estrellas, mejoras y plantas. Mandátelo por WhatsApp o sacale una foto. Cambia a medida que avanzás.":"This code holds your worlds, stars, upgrades and plants. Send it to yourself or take a photo. It changes as you advance.","Mandarme el código":"Send me the code","Pegá o escribí el código":"Paste or type the code","Código del avance":"Progress code",Recuperar:"Restore","Ese código no es válido. Fijate que esté completo.":"That code isn't valid. Check that it's complete.","<h2>¿Reemplazar tu avance?</h2><p>El código tiene ":"<h2>Replace your progress?</h2><p>The code has "," mundos ganados y ":" worlds won and "," estrellas. En este teléfono hay ":" stars. This phone has "," mundos y ":" worlds and "," estrellas, que se van a perder.</p>":" stars, which will be lost.</p>",Reemplazar:"Replace","Cada uno en su teléfono, con internet y la misma versión de Zarvia.":"Each on their own phone, with internet and the same version of Zarvia.","Código de tu amigo":"Your friend's code","Ese código no está completo. Son 7 letras y números.":"That code isn't complete. It has 7 letters and numbers.","Tengo un código":"I have a code","Entrar a la partida":"Join the game","Quiero invitar":"I want to invite","Cómo juegan":"How to play","Juntos contra la IA":"Together versus AI","Uno contra uno":"One on one","Para que sea parejo, los dos juegan con tus plantas especiales":"To keep it fair, both play with your special plants",": por ahora ninguna":": none for now","Crear partida":"Create game","Tu partida":"Your game",Entrando:"Joining","Pasale este código a tu amigo. No cierres Zarvia por mucho rato mientras lo esperás.":"Give this code to your friend. Don't close Zarvia for long while you wait.","Buscando la partida ":"Looking for game ",". Tu amigo tiene que tener Zarvia abierto.":". Your friend needs to have Zarvia open.","Mandar por WhatsApp u otra app":"Send with WhatsApp or another app","Conectando…":"Connecting…","Conectados. Preparando la batalla…":"Connected. Preparing the battle…","Listo. Esperando a tu amigo…":"Ready. Waiting for your friend…","Buscando a tu amigo…":"Looking for your friend…","No se puede conectar. Fijate si tenés internet; sigo intentando.":"Can't connect. Check your internet; I'll keep trying.","<h2>Tu amigo salió</h2><p>La partida de a dos terminó.</p>":"<h2>Your friend left</h2><p>The two-player game is over.</p>","Ganaron juntos":"You won together","Le ganaste":"You beat them","Cayó un Corazón":"A Heart fell","Ganó tu rival":"Your rival won"," Mándense bichos cuando ataquen al otro.":" Send each other critters when one is attacked.","Jugar otra":"Play another",' Si tu amigo toca "Jugar otra", arranca sola.':' If your friend taps "Play another", it starts by itself.',"Tu amigo salió de la partida.":"Your friend left the game.","Se perdió la conexión con tu amigo.":"The connection with your friend was lost."," Podés terminarla: la IA maneja ":" You can finish it: the AI plays ","a tu aliado.":"for your ally.","a tu rival.":"for your rival.","Seguir contra la IA":"Continue versus AI",'Este teléfono no puede mostrar gráficos 3D. Probá actualizar "Android System WebView" en Play Store.':`This phone can't show 3D graphics. Try updating "Android System WebView" in the Play Store.`,"Este teléfono no puede mostrar gráficos 3D. Probá actualizar el sistema.":"This phone can't show 3D graphics. Try updating the system.","Actualizado a la ":"Updated to ",'<h2>Bienvenido a Zarvia</h2><p>¿Querés un tutorial corto? Explica cada concepto mientras jugás. Lo podés hacer cuando quieras desde "Cómo se juega".</p>':'<h2>Welcome to Zarvia</h2><p>Want a short tutorial? It explains each concept while you play. You can do it any time from "How to play".</p>',"Hacer el tutorial":"Play the tutorial","Ahora no":"Not now",Meteorito:"Meteorite","Sonido: sí":"Sound: on","Sonido: no":"Sound: off",'Tocá el Nido, después "Cría bichos", y elegí otra clase.':'Tap the Nest, then "Breeds", and pick another type.',"Seguir la batalla guardada":"Resume the saved battle","Instalar la versión nueva":"Install the new version","Planeta anterior":"Previous planet","Planeta siguiente":"Next planet",Velocidad:"Speed",Pausa:"Pause","Brotando…":"Sprouting…","toma claros":"takes glades","Los azules son de tu amigo y los dirige él. Si cae cualquiera de los dos Corazones, pierden.":"Blue ones belong to your friend, who runs them. If either Heart falls, you both lose.","Gana el equipo que toma todos los Corazones del otro.":"The team that takes every Heart of the other team wins.","Te quedaste sin claros. Tu equipo sigue jugando.":"You have no glades left. Your team plays on.","Ayudar con la mitad de mis bichos":"Help with half of my critters"," de tu amigo":", your friend's","Claro de tu amigo":"Your friend's glade","Lo dirige tu amigo: vos no le das órdenes. Si lo atacan, podés mandarle bichos tuyos, que pasan a ser de él.":"Your friend runs it: you can't give it orders. If it's attacked, you can send your critters, which become theirs.","Cayó tu Corazón. Seguí con los claros que te quedan.":"Your Heart fell. Keep going with the glades you have left.","Cayó el Corazón de ":"Heart lost: ","¡Atacan el Corazón de ":"Heart under attack: ","Como te ven los demás":"How others see you","Dificultad de la IA":"AI difficulty","Cada uno dirige lo suyo, con sus plantas. Gana el equipo que toma todos los Corazones del otro. Si falta gente, juega la IA.":"Everyone runs their own side with their own plants. The team that takes every Heart of the other team wins. The AI fills any empty spots.","Un planeta más grande. Cada uno dirige solo su Corazón, sus plantas y su tropa. Si cae uno de los dos Corazones, pierden.":"A bigger planet. Each of you runs only your own Heart, plants and troops. If either Heart falls, you both lose.","La partida está llena o ya empezó.":"The match is full or has already started."," salió. Sigue la IA en su lugar.":" left. The AI takes over.","Tienen versiones distintas de Zarvia. Instalen la misma en todos los teléfonos.":"You have different versions of Zarvia. Install the same one on every phone.","Pasales este código a todos. Se puede empezar aunque falte gente.":"Share this code with everyone. You can start even if some spots are empty.","Todavía no entró nadie.":"Nobody has joined yet.","Tocá a un jugador para pasarlo al otro equipo. Donde falta gente juega la IA.":"Tap a player to move them to the other team. The AI plays the empty spots.","Estás adentro. La batalla arranca cuando el que invitó toque Empezar.":"You're in. The battle starts when the host taps Start.","Ganó tu equipo":"Your team won","Ganó el otro equipo":"The other team won"," de batalla.</p><p>":" of battle.</p><p>",' Si el que invitó toca "Jugar otra", arranca sola.':' If the host taps "Play again", it starts by itself.',"El que invitó salió, así que la partida terminó.":"The host left, so the match is over.","Se perdió la conexión con la partida.":"The connection to the match was lost.","Tu nombre":"Your name","Mi equipo":"My team","Tu equipo":"Your team",Rivales:"Rivals","Pasar a ":"Move "," al otro equipo":" to the other team","Partida cortada":"Match ended","Quedaste solo":"You're on your own","la partida":"the match","Jugador ":"Player ","Jugador 1":"Player 1","IA ":"AI ",IA:"AI","Mi amigo":"My friend","Dos contra dos":"Two vs two","Tres contra tres":"Three vs three","No le quedan claros.":"They have no glades left.","Esperando a tus amigos…":"Waiting for your friends…",Empezar:"Start",Salir:"Leave","no va en este mundo":"not in this world","En este mundo se gana sin Nidos. Tu Corazón cría bichos más rápido.":"You win this world without Nests. Your Heart breeds critters faster.","Mundo sin Nidos":"World without Nests",Multijugador:"Multiplayer",'Jugá conmigo a Zarvia. Abrí "Multijugador" y poné este código: ':'Play Zarvia with me. Open "Multiplayer" and enter this code: ',"¡Ayudame!":"Help me!","¡Ataquemos acá!":"Attack here!","¡Defendé acá!":"Defend here!","Para señalar otro lugar, tocá antes ese claro.":"To point somewhere else, tap that glade first.","Esperá un momento para avisar otra vez.":"Wait a moment before signaling again.","Aviso enviado: ":"Signal sent: "," Tocá para verlo.":" Tap to see it.","Partida en equipo":"Team match","Cambiar equipos":"Change teams","Partida de a dos":"Two-player match","</h2><p>La batalla sigue mientras mirás esto.</p>":"</h2><p>The battle goes on while you look at this.</p>","Mapa del planeta":"Planet map","Avisar a mi equipo":"Signal my team"," Empieza la segunda vuelta: planetas más grandes y reglas especiales.":" The second lap begins: bigger planets and special rules.","Segunda vuelta":"Second lap","Planetas más grandes, un Óxido más fuerte y reglas especiales.":"Bigger planets, a stronger Rust and special rules.",Helechal:"Fernland",Turba:"Peat",Sotobosque:"Undergrowth",Humus:"Humus",Chubasco:"Downpour",Arroyo:"Stream",Torrente:"Torrent",Marejada:"Swell",Ascua:"Ember Bed",Pira:"Pyre",Fogata:"Campfire",Infierno:"Hellfire",Carámbano:"Icicle",Banquisa:"Pack Ice",Témpano:"Iceberg",Permafrost:"Permafrost",Centella:"Flash",Descarga:"Discharge",Estruendo:"Rumble",Tempestad:"Tempest",Salar:"Salt Flat",Cañón:"Canyon",Meseta:"Mesa",Remolino:"Whirl",Caldera:"Caldera",Obsidiana:"Obsidian",Fisura:"Fissure",Magma:"Magma",Hongal:"Fungal Grove",Miasma:"Miasma",Niebla:"Fog",Ponzoña:"Venom",Bólido:"Fireball","Lluvia de piedras":"Rain of Stones",Asteroide:"Asteroid",Extinción:"Extinction",Alisio:"Trade Wind",Vórtice:"Vortex",Huracán:"Hurricane",Tifón:"Typhoon",Ópalo:"Opal",Zafiro:"Sapphire","Prisma mayor":"Great Prism",Diamante:"Diamond",Crepúsculo:"Twilight",Sombra:"Shadow",Abismo:"Abyss","Noche eterna":"Endless Night",Herrumbre:"Rust","102 mundos":"102 worlds"," Completaste los 102 mundos.":" You completed all 102 worlds."," de 306 estrellas. Cada 10 mundos hay un jefe, y el último espera en el 102.":" of 306 stars. There's a boss every 10 worlds, and the last one waits in world 102.",Fragua:"Forge","Último brote":"Last Sprout"};var Wp=n=>{try{let e=globalThis.Telefono;return(e&&e.leer?e.leer(n):null)??localStorage.getItem("brotal."+n)}catch{return null}},Rx=()=>{if(typeof document>"u")return"es";let n=(Wp("idioma")||"").replace(/"/g,"");return n==="es"||n==="en"?n:Wp("mundo")!==null||/^es/i.test(navigator.language||"es")?"es":"en"},Xp=typeof document>"u"?"":document.body.innerHTML.replace(/<script[^]*?<\/script>/g,""),fr=Rx()==="en",Gr=fr?".":",",h=n=>fr?Hp[n]??n:n;function jp(){if(!fr)return;document.documentElement.lang="en";let n=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT),e=[];for(;n.nextNode();)e.push(n.currentNode);for(let t of e){let i=t.nodeValue.trim();i&&t.parentNode.nodeName!=="SCRIPT"&&(t.nodeValue=h(i))}for(let t of document.querySelectorAll("[aria-label]"))t.setAttribute("aria-label",h(t.getAttribute("aria-label")))}var Tm=0,Rd=1,wm=2;var $r=1,Cm=2,Va=3,Tr=0,Zn=1,Es=2,Kr=0,Ha=1,tl=2,Id=3,Pd=4,Fm=5;var Qr=100,Rm=101,Im=102,Pm=103,Lm=104,Dm=200,Nm=201,Um=202,Bm=203,Ld=204,Dd=205,Om=206,zm=207,km=208,Gm=209,Vm=210,Hm=211,Wm=212,Xm=213,jm=214,Ic=0,Pc=1,Lc=2,Da=3,Dc=4,Nc=5,Uc=6,Bc=7,Nd=0,Ym=1,qm=2,Ts=0,Ud=1,Bd=2,Od=3,zd=4,kd=5,Gd=6,ea=7;var Vd=300,Qs=301,wr=302,nl=303,il=304,Oc=1e3,vs=1001,zc=1002,bn=1003,gu=1004;var Hd=1005;var si=1006,Zm=1007;var ta=1008;var gi=1009,Wd=1010,Xd=1011,Wa=1012,xu=1013,ls=1014,ai=1015,cs=1016,vu=1017,_u=1018,na=1020,jd=35902,Yd=35899,qd=1021,Zd=1022,us=1023,Ms=1026,ws=1027,yu=1028,Mu=1029,Cr=1030,bu=1031;var Su=1033,sl=33776,rl=33777,al=33778,ol=33779,Au=35840,Eu=35841,Tu=35842,wu=35843,Cu=36196,Fu=37492,Ru=37496,Iu=37488,Pu=37489,ll=37490,Lu=37491,Du=37808,Nu=37809,Uu=37810,Bu=37811,Ou=37812,zu=37813,ku=37814,Gu=37815,Vu=37816,Hu=37817,Wu=37818,Xu=37819,ju=37820,Yu=37821,qu=36492,Zu=36494,Ju=36495,$u=36283,Ku=36284,cl=36285,Qu=36286;var Do=2300,kc=2301,Fc=2302,bd=2303,Sd=2400,Ad=2401,Ed=2402;var Jm=3200;var eh=0,$m=1,er="",wi="srgb",No="srgb-linear",Uo="linear",Qt="srgb";var Rc=7680;var Km=519,Qm=512,e0=513,t0=514,Jd=515,n0=516,i0=517,$d=518,Kd=519,s0=35044;var Qd="300 es",ki=2e3,Na=2001;function Ix(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}var Px={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Px.Float16Array=Float16Array);function Lx(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Bo(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function r0(){let n=Bo("canvas");return n.style.display="block",n}var Yp={},Ua=null;function ef(...n){let e="THREE."+n.shift();Ua?Ua("log",e,...n):console.log(e,...n)}function a0(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Tt(...n){n=a0(n);let e="THREE."+n.shift();if(Ua)Ua("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function Et(...n){n=a0(n);let e="THREE."+n.shift();if(Ua)Ua("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function _s(...n){let e=n.join(" ");e in Yp||(Yp[e]=!0,Tt(...n))}function o0(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var l0={[Ic]:Ic,[Lc]:Uc,[Dc]:Dc,[Da]:Nc,[Pc]:Pc,[Uc]:Lc,[Bc]:Bc,[Nc]:Da},bs=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Kn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Zh=Math.PI/180,Gc=180/Math.PI;function ul(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Kn[n&255]+Kn[n>>8&255]+Kn[n>>16&255]+Kn[n>>24&255]+"-"+Kn[e&255]+Kn[e>>8&255]+"-"+Kn[e>>16&15|64]+Kn[e>>24&255]+"-"+Kn[t&63|128]+Kn[t>>8&255]+"-"+Kn[t>>16&255]+Kn[t>>24&255]+Kn[i&255]+Kn[i>>8&255]+Kn[i>>16&255]+Kn[i>>24&255]).toLowerCase()}function Vt(n,e,t){return Math.max(e,Math.min(t,n))}function Dx(n,e){return(n%e+e)%e}function Jh(n,e,t){return(1-t)*n+t*e}function th(n){return Math.pow(2,Math.floor(Math.log2(n)))}function tf(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Nx(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=tf(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function Ux(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=tf(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var lf=class lf{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Vt(this.x,e.x,t.x),this.y=Vt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Vt(this.x,e,t),this.y=Vt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Vt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Vt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};lf.prototype.isVector2=!0;var nt=lf,kn=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,l){let o=i[s+0],c=i[s+1],u=i[s+2],d=i[s+3],f=r[a+0],g=r[a+1],x=r[a+2],A=r[a+3];if(d!==A||o!==f||c!==g||u!==x){let m=o*f+c*g+u*x+d*A;m<0&&(f=-f,g=-g,x=-x,A=-A,m=-m);let v=1-l;if(m<.9995){let b=Math.acos(m),P=Math.sin(b);v=Math.sin(v*b)/P,l=Math.sin(l*b)/P,o=o*v+f*l,c=c*v+g*l,u=u*v+x*l,d=d*v+A*l}else{o=o*v+f*l,c=c*v+g*l,u=u*v+x*l,d=d*v+A*l;let b=1/Math.sqrt(o*o+c*c+u*u+d*d);o*=b,c*=b,u*=b,d*=b}}e[t]=o,e[t+1]=c,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,s,r,a){let l=i[s],o=i[s+1],c=i[s+2],u=i[s+3],d=r[a],f=r[a+1],g=r[a+2],x=r[a+3];return e[t]=l*x+u*d+o*g-c*f,e[t+1]=o*x+u*f+c*d-l*g,e[t+2]=c*x+u*g+l*f-o*d,e[t+3]=u*x-l*d-o*f-c*g,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,a=e._order,l=Math.cos,o=Math.sin,c=l(i/2),u=l(s/2),d=l(r/2),f=o(i/2),g=o(s/2),x=o(r/2);switch(a){case"XYZ":this._x=f*u*d+c*g*x,this._y=c*g*d-f*u*x,this._z=c*u*x+f*g*d,this._w=c*u*d-f*g*x;break;case"YXZ":this._x=f*u*d+c*g*x,this._y=c*g*d-f*u*x,this._z=c*u*x-f*g*d,this._w=c*u*d+f*g*x;break;case"ZXY":this._x=f*u*d-c*g*x,this._y=c*g*d+f*u*x,this._z=c*u*x+f*g*d,this._w=c*u*d-f*g*x;break;case"ZYX":this._x=f*u*d-c*g*x,this._y=c*g*d+f*u*x,this._z=c*u*x-f*g*d,this._w=c*u*d+f*g*x;break;case"YZX":this._x=f*u*d+c*g*x,this._y=c*g*d+f*u*x,this._z=c*u*x-f*g*d,this._w=c*u*d-f*g*x;break;case"XZY":this._x=f*u*d-c*g*x,this._y=c*g*d-f*u*x,this._z=c*u*x+f*g*d,this._w=c*u*d+f*g*x;break;default:Tt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],l=t[5],o=t[9],c=t[2],u=t[6],d=t[10],f=i+l+d;if(f>0){let g=.5/Math.sqrt(f+1);this._w=.25/g,this._x=(u-o)*g,this._y=(r-c)*g,this._z=(a-s)*g}else if(i>l&&i>d){let g=2*Math.sqrt(1+i-l-d);this._w=(u-o)/g,this._x=.25*g,this._y=(s+a)/g,this._z=(r+c)/g}else if(l>d){let g=2*Math.sqrt(1+l-i-d);this._w=(r-c)/g,this._x=(s+a)/g,this._y=.25*g,this._z=(o+u)/g}else{let g=2*Math.sqrt(1+d-i-l);this._w=(a-s)/g,this._x=(r+c)/g,this._y=(o+u)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Vt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,l=t._x,o=t._y,c=t._z,u=t._w;return this._x=i*u+a*l+s*c-r*o,this._y=s*u+a*o+r*l-i*c,this._z=r*u+a*c+i*o-s*l,this._w=a*u-i*l-s*o-r*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,l=this.dot(e);l<0&&(i=-i,s=-s,r=-r,a=-a,l=-l);let o=1-t;if(l<.9995){let c=Math.acos(l),u=Math.sin(c);o=Math.sin(o*c)/u,t=Math.sin(t*c)/u,this._x=this._x*o+i*t,this._y=this._y*o+s*t,this._z=this._z*o+r*t,this._w=this._w*o+a*t,this._onChangeCallback()}else this._x=this._x*o+i*t,this._y=this._y*o+s*t,this._z=this._z*o+r*t,this._w=this._w*o+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},cf=class cf{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(qp.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(qp.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,l=e.z,o=e.w,c=2*(a*s-l*i),u=2*(l*t-r*s),d=2*(r*i-a*t);return this.x=t+o*c+a*d-l*u,this.y=i+o*u+l*c-r*d,this.z=s+o*d+r*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Vt(this.x,e.x,t.x),this.y=Vt(this.y,e.y,t.y),this.z=Vt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Vt(this.x,e,t),this.y=Vt(this.y,e,t),this.z=Vt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Vt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,a=t.x,l=t.y,o=t.z;return this.x=s*o-r*l,this.y=r*a-i*o,this.z=i*l-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return $h.copy(this).projectOnVector(e),this.sub($h)}reflect(e){return this.sub($h.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Vt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};cf.prototype.isVector3=!0;var j=cf,$h=new j,qp=new kn,uf=class uf{constructor(e,t,i,s,r,a,l,o,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,l,o,c)}set(e,t,i,s,r,a,l,o,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=l,u[3]=t,u[4]=r,u[5]=o,u[6]=i,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],l=i[3],o=i[6],c=i[1],u=i[4],d=i[7],f=i[2],g=i[5],x=i[8],A=s[0],m=s[3],v=s[6],b=s[1],P=s[4],w=s[7],L=s[2],T=s[5],y=s[8];return r[0]=a*A+l*b+o*L,r[3]=a*m+l*P+o*T,r[6]=a*v+l*w+o*y,r[1]=c*A+u*b+d*L,r[4]=c*m+u*P+d*T,r[7]=c*v+u*w+d*y,r[2]=f*A+g*b+x*L,r[5]=f*m+g*P+x*T,r[8]=f*v+g*w+x*y,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],l=e[5],o=e[6],c=e[7],u=e[8];return t*a*u-t*l*c-i*r*u+i*l*o+s*r*c-s*a*o}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],l=e[5],o=e[6],c=e[7],u=e[8],d=u*a-l*c,f=l*o-u*r,g=c*r-a*o,x=t*d+i*f+s*g;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let A=1/x;return e[0]=d*A,e[1]=(s*c-u*i)*A,e[2]=(l*i-s*a)*A,e[3]=f*A,e[4]=(u*t-s*o)*A,e[5]=(s*r-l*t)*A,e[6]=g*A,e[7]=(i*o-c*t)*A,e[8]=(a*t-i*r)*A,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,l){let o=Math.cos(r),c=Math.sin(r);return this.set(i*o,i*c,-i*(o*a+c*l)+a+e,-s*c,s*o,-s*(-c*a+o*l)+l+t,0,0,1),this}scale(e,t){return _s("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Kh.makeScale(e,t)),this}rotate(e){return _s("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Kh.makeRotation(-e)),this}translate(e,t){return _s("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Kh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};uf.prototype.isMatrix3=!0;var Ft=uf,Kh=new Ft,Zp=new Ft().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Jp=new Ft().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Bx(){let n={enabled:!0,workingColorSpace:No,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Qt&&(s.r=Xs(s.r),s.g=Xs(s.g),s.b=Xs(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Qt&&(s.r=La(s.r),s.g=La(s.g),s.b=La(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===er?Uo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[No]:{primaries:e,whitePoint:i,transfer:Uo,toXYZ:Zp,fromXYZ:Jp,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:wi},outputColorSpaceConfig:{drawingBufferColorSpace:wi}},[wi]:{primaries:e,whitePoint:i,transfer:Qt,toXYZ:Zp,fromXYZ:Jp,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:wi}}}),n}var Wt=Bx();function Xs(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function La(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var _a,Vc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{_a===void 0&&(_a=Bo("canvas")),_a.width=e.width,_a.height=e.height;let s=_a.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=_a}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Bo("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Xs(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Xs(t[i]/255)*255):t[i]=Xs(t[i]);return{data:t,width:e.width,height:e.height}}else return Tt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Ox=0,Ba=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Ox++}),this.uuid=ul(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,l=s.length;a<l;a++)s[a].isDataTexture?r.push(Qh(s[a].image)):r.push(Qh(s[a]))}else r=Qh(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function Qh(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Vc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Tt("Texture: Unable to serialize Texture."),{})}var zx=0,ed=new j,pi=class n extends bs{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=vs,s=vs,r=si,a=ta,l=us,o=gi,c=n.DEFAULT_ANISOTROPY,u=er){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:zx++}),this.uuid=ul(),this.name="",this.source=new Ba(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=l,this.internalFormat=null,this.type=o,this.offset=new nt(0,0),this.repeat=new nt(1,1),this.center=new nt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ft,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ed).x}get height(){return this.source.getSize(ed).y}get depth(){return this.source.getSize(ed).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){Tt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Tt(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Vd)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Oc:e.x=e.x-Math.floor(e.x);break;case vs:e.x=e.x<0?0:1;break;case zc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Oc:e.y=e.y-Math.floor(e.y);break;case vs:e.y=e.y<0?0:1;break;case zc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};pi.DEFAULT_IMAGE=null;pi.DEFAULT_MAPPING=Vd;pi.DEFAULT_ANISOTROPY=1;var hf=class hf{constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=Vt(e.w,-1,1);this.w=2*Math.acos(t);let i=Math.sqrt(1-t*t);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,o=e.elements,c=o[0],u=o[4],d=o[8],f=o[1],g=o[5],x=o[9],A=o[2],m=o[6],v=o[10];if(Math.abs(u-f)<.01&&Math.abs(d-A)<.01&&Math.abs(x-m)<.01){if(Math.abs(u+f)<.1&&Math.abs(d+A)<.1&&Math.abs(x+m)<.1&&Math.abs(c+g+v-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let P=(c+1)/2,w=(g+1)/2,L=(v+1)/2,T=(u+f)/4,y=(d+A)/4,C=(x+m)/4;return P>w&&P>L?P<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(P),s=T/i,r=y/i):w>L?w<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(w),i=T/s,r=C/s):L<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(L),i=y/r,s=C/r),this.set(i,s,r,t),this}let b=Math.sqrt((m-x)*(m-x)+(d-A)*(d-A)+(f-u)*(f-u));return Math.abs(b)<.001&&(b=1),this.x=(m-x)/b,this.y=(d-A)/b,this.z=(f-u)/b,this.w=Math.acos((c+g+v-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Vt(this.x,e.x,t.x),this.y=Vt(this.y,e.y,t.y),this.z=Vt(this.z,e.z,t.z),this.w=Vt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Vt(this.x,e,t),this.y=Vt(this.y,e,t),this.z=Vt(this.z,e,t),this.w=Vt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Vt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};hf.prototype.isVector4=!0;var cn=hf,Hc=class extends bs{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:si,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new cn(0,0,e,t),this.scissorTest=!1,this.viewport=new cn(0,0,e,t),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new pi({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:si,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){let l=this.textures[r],o=l.images?l.images[0]:l.image;o.width=e,o.height=t,o.depth=i,l.isData3DTexture!==!0&&(l.isArrayTexture=o.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=i),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Ba(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ci=class extends Hc{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Oo=class extends pi{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=bn,this.minFilter=bn,this.wrapR=vs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Wc=class extends pi{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=bn,this.minFilter=bn,this.wrapR=vs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var mu=class mu{constructor(e,t,i,s,r,a,l,o,c,u,d,f,g,x,A,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,l,o,c,u,d,f,g,x,A,m)}set(e,t,i,s,r,a,l,o,c,u,d,f,g,x,A,m){let v=this.elements;return v[0]=e,v[4]=t,v[8]=i,v[12]=s,v[1]=r,v[5]=a,v[9]=l,v[13]=o,v[2]=c,v[6]=u,v[10]=d,v[14]=f,v[3]=g,v[7]=x,v[11]=A,v[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new mu().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/ya.setFromMatrixColumn(e,0).length(),r=1/ya.setFromMatrixColumn(e,1).length(),a=1/ya.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),l=Math.sin(i),o=Math.cos(s),c=Math.sin(s),u=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let f=a*u,g=a*d,x=l*u,A=l*d;t[0]=o*u,t[4]=-o*d,t[8]=c,t[1]=g+x*c,t[5]=f-A*c,t[9]=-l*o,t[2]=A-f*c,t[6]=x+g*c,t[10]=a*o}else if(e.order==="YXZ"){let f=o*u,g=o*d,x=c*u,A=c*d;t[0]=f+A*l,t[4]=x*l-g,t[8]=a*c,t[1]=a*d,t[5]=a*u,t[9]=-l,t[2]=g*l-x,t[6]=A+f*l,t[10]=a*o}else if(e.order==="ZXY"){let f=o*u,g=o*d,x=c*u,A=c*d;t[0]=f-A*l,t[4]=-a*d,t[8]=x+g*l,t[1]=g+x*l,t[5]=a*u,t[9]=A-f*l,t[2]=-a*c,t[6]=l,t[10]=a*o}else if(e.order==="ZYX"){let f=a*u,g=a*d,x=l*u,A=l*d;t[0]=o*u,t[4]=x*c-g,t[8]=f*c+A,t[1]=o*d,t[5]=A*c+f,t[9]=g*c-x,t[2]=-c,t[6]=l*o,t[10]=a*o}else if(e.order==="YZX"){let f=a*o,g=a*c,x=l*o,A=l*c;t[0]=o*u,t[4]=A-f*d,t[8]=x*d+g,t[1]=d,t[5]=a*u,t[9]=-l*u,t[2]=-c*u,t[6]=g*d+x,t[10]=f-A*d}else if(e.order==="XZY"){let f=a*o,g=a*c,x=l*o,A=l*c;t[0]=o*u,t[4]=-d,t[8]=c*u,t[1]=f*d+A,t[5]=a*u,t[9]=g*d-x,t[2]=x*d-g,t[6]=l*u,t[10]=A*d+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(kx,e,Gx)}lookAt(e,t,i){let s=this.elements;return Ei.subVectors(e,t),Ei.lengthSq()===0&&(Ei.z=1),Ei.normalize(),pr.crossVectors(i,Ei),pr.lengthSq()===0&&(Math.abs(i.z)===1?Ei.x+=1e-4:Ei.z+=1e-4,Ei.normalize(),pr.crossVectors(i,Ei)),pr.normalize(),tc.crossVectors(Ei,pr),s[0]=pr.x,s[4]=tc.x,s[8]=Ei.x,s[1]=pr.y,s[5]=tc.y,s[9]=Ei.y,s[2]=pr.z,s[6]=tc.z,s[10]=Ei.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],l=i[4],o=i[8],c=i[12],u=i[1],d=i[5],f=i[9],g=i[13],x=i[2],A=i[6],m=i[10],v=i[14],b=i[3],P=i[7],w=i[11],L=i[15],T=s[0],y=s[4],C=s[8],G=s[12],R=s[1],H=s[5],X=s[9],W=s[13],Q=s[2],Y=s[6],ce=s[10],K=s[14],ee=s[3],te=s[7],oe=s[11],ve=s[15];return r[0]=a*T+l*R+o*Q+c*ee,r[4]=a*y+l*H+o*Y+c*te,r[8]=a*C+l*X+o*ce+c*oe,r[12]=a*G+l*W+o*K+c*ve,r[1]=u*T+d*R+f*Q+g*ee,r[5]=u*y+d*H+f*Y+g*te,r[9]=u*C+d*X+f*ce+g*oe,r[13]=u*G+d*W+f*K+g*ve,r[2]=x*T+A*R+m*Q+v*ee,r[6]=x*y+A*H+m*Y+v*te,r[10]=x*C+A*X+m*ce+v*oe,r[14]=x*G+A*W+m*K+v*ve,r[3]=b*T+P*R+w*Q+L*ee,r[7]=b*y+P*H+w*Y+L*te,r[11]=b*C+P*X+w*ce+L*oe,r[15]=b*G+P*W+w*K+L*ve,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],l=e[5],o=e[9],c=e[13],u=e[2],d=e[6],f=e[10],g=e[14],x=e[3],A=e[7],m=e[11],v=e[15],b=o*g-c*f,P=l*g-c*d,w=l*f-o*d,L=a*g-c*u,T=a*f-o*u,y=a*d-l*u;return t*(A*b-m*P+v*w)-i*(x*b-m*L+v*T)+s*(x*P-A*L+v*y)-r*(x*w-A*T+m*y)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],a=e[5],l=e[9],o=e[2],c=e[6],u=e[10];return t*(a*u-l*c)-i*(r*u-l*o)+s*(r*c-a*o)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],l=e[5],o=e[6],c=e[7],u=e[8],d=e[9],f=e[10],g=e[11],x=e[12],A=e[13],m=e[14],v=e[15],b=t*l-i*a,P=t*o-s*a,w=t*c-r*a,L=i*o-s*l,T=i*c-r*l,y=s*c-r*o,C=u*A-d*x,G=u*m-f*x,R=u*v-g*x,H=d*m-f*A,X=d*v-g*A,W=f*v-g*m,Q=b*W-P*X+w*H+L*R-T*G+y*C;if(Q===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let Y=1/Q;return e[0]=(l*W-o*X+c*H)*Y,e[1]=(s*X-i*W-r*H)*Y,e[2]=(A*y-m*T+v*L)*Y,e[3]=(f*T-d*y-g*L)*Y,e[4]=(o*R-a*W-c*G)*Y,e[5]=(t*W-s*R+r*G)*Y,e[6]=(m*w-x*y-v*P)*Y,e[7]=(u*y-f*w+g*P)*Y,e[8]=(a*X-l*R+c*C)*Y,e[9]=(i*R-t*X-r*C)*Y,e[10]=(x*T-A*w+v*b)*Y,e[11]=(d*w-u*T-g*b)*Y,e[12]=(l*G-a*H-o*C)*Y,e[13]=(t*H-i*G+s*C)*Y,e[14]=(A*P-x*L-m*b)*Y,e[15]=(u*L-d*P+f*b)*Y,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,l=e.y,o=e.z,c=r*a,u=r*l;return this.set(c*a+i,c*l-s*o,c*o+s*l,0,c*l+s*o,u*l+i,u*o-s*a,0,c*o-s*l,u*o+s*a,r*o*o+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,a=t._y,l=t._z,o=t._w,c=r+r,u=a+a,d=l+l,f=r*c,g=r*u,x=r*d,A=a*u,m=a*d,v=l*d,b=o*c,P=o*u,w=o*d,L=i.x,T=i.y,y=i.z;return s[0]=(1-(A+v))*L,s[1]=(g+w)*L,s[2]=(x-P)*L,s[3]=0,s[4]=(g-w)*T,s[5]=(1-(f+v))*T,s[6]=(m+b)*T,s[7]=0,s[8]=(x+P)*y,s[9]=(m-b)*y,s[10]=(1-(f+A))*y,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let a=ya.set(s[0],s[1],s[2]).length(),l=ya.set(s[4],s[5],s[6]).length(),o=ya.set(s[8],s[9],s[10]).length();r<0&&(a=-a),ts.copy(this);let c=1/a,u=1/l,d=1/o;return ts.elements[0]*=c,ts.elements[1]*=c,ts.elements[2]*=c,ts.elements[4]*=u,ts.elements[5]*=u,ts.elements[6]*=u,ts.elements[8]*=d,ts.elements[9]*=d,ts.elements[10]*=d,t.setFromRotationMatrix(ts),i.x=a,i.y=l,i.z=o,this}makePerspective(e,t,i,s,r,a,l=ki,o=!1){let c=this.elements,u=2*r/(t-e),d=2*r/(i-s),f=(t+e)/(t-e),g=(i+s)/(i-s),x,A;if(o)x=r/(a-r),A=a*r/(a-r);else if(l===ki)x=-(a+r)/(a-r),A=-2*a*r/(a-r);else if(l===Na)x=-a/(a-r),A=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return c[0]=u,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=d,c[9]=g,c[13]=0,c[2]=0,c[6]=0,c[10]=x,c[14]=A,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,a,l=ki,o=!1){let c=this.elements,u=2/(t-e),d=2/(i-s),f=-(t+e)/(t-e),g=-(i+s)/(i-s),x,A;if(o)x=1/(a-r),A=a/(a-r);else if(l===ki)x=-2/(a-r),A=-(a+r)/(a-r);else if(l===Na)x=-1/(a-r),A=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return c[0]=u,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=d,c[9]=0,c[13]=g,c[2]=0,c[6]=0,c[10]=x,c[14]=A,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};mu.prototype.isMatrix4=!0;var qt=mu,ya=new j,ts=new qt,kx=new j(0,0,0),Gx=new j(1,1,1),pr=new j,tc=new j,Ei=new j,$p=new qt,Kp=new kn,Fi=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],l=s[8],o=s[1],c=s[5],u=s[9],d=s[2],f=s[6],g=s[10];switch(t){case"XYZ":this._y=Math.asin(Vt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,g),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Vt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(l,g),this._z=Math.atan2(o,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Vt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,g),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(o,r));break;case"ZYX":this._y=Math.asin(-Vt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,g),this._z=Math.atan2(o,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Vt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(l,g));break;case"XZY":this._z=Math.asin(-Vt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(l,r)):(this._x=Math.atan2(-u,g),this._y=0);break;default:Tt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return $p.makeRotationFromQuaternion(e),this.setFromRotationMatrix($p,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Kp.setFromEuler(this),this.setFromQuaternion(Kp,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Fi.DEFAULT_ORDER="XYZ";var zo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Vx=0,Qp=new j,Ma=new kn,ks=new qt,nc=new j,To=new j,Hx=new j,Wx=new kn,em=new j(1,0,0),tm=new j(0,1,0),nm=new j(0,0,1),im={type:"added"},Xx={type:"removed"},ba={type:"childadded",child:null},td={type:"childremoved",child:null},nd=!0,id=!0,ri=class n extends bs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Vx++}),this.uuid=ul(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new j,t=new Fi,i=new kn,s=new j(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new qt},normalMatrix:{value:new Ft}}),this.matrix=new qt,this.matrixWorld=new qt,this.matrixAutoUpdate=nd,this.matrixWorldAutoUpdate=id,this.matrixWorldNeedsUpdate=!1,this.layers=new zo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ma.setFromAxisAngle(e,t),this.quaternion.multiply(Ma),this}rotateOnWorldAxis(e,t){return Ma.setFromAxisAngle(e,t),this.quaternion.premultiply(Ma),this}rotateX(e){return this.rotateOnAxis(em,e)}rotateY(e){return this.rotateOnAxis(tm,e)}rotateZ(e){return this.rotateOnAxis(nm,e)}translateOnAxis(e,t){return Qp.copy(e).applyQuaternion(this.quaternion),this.position.add(Qp.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(em,e)}translateY(e){return this.translateOnAxis(tm,e)}translateZ(e){return this.translateOnAxis(nm,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ks.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?nc.copy(e):nc.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),To.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ks.lookAt(To,nc,this.up):ks.lookAt(nc,To,this.up),this.quaternion.setFromRotationMatrix(ks),s&&(ks.extractRotation(s.matrixWorld),Ma.setFromRotationMatrix(ks),this.quaternion.premultiply(Ma.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Et("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(im),ba.child=e,this.dispatchEvent(ba),ba.child=null):Et("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Xx),td.child=e,this.dispatchEvent(td),td.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ks.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ks.multiply(e.parent.matrixWorld)),e.applyMatrix4(ks),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(im),ba.child=e,this.dispatchEvent(ba),ba.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(To,e,Hx),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(To,Wx,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let a=0,l=r.length;a<l;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(l=>({...l})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(l,o){return l[o.uuid]===void 0&&(l[o.uuid]=o.toJSON(e)),o.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let o=l.shapes;if(Array.isArray(o))for(let c=0,u=o.length;c<u;c++){let d=o[c];r(e.shapes,d)}else r(e.shapes,o)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let o=0,c=this.material.length;o<c;o++)l.push(r(e.materials,this.material[o]));s.material=l}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let l=0;l<this.children.length;l++)s.children.push(this.children[l].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let l=0;l<this.animations.length;l++){let o=this.animations[l];s.animations.push(r(e.animations,o))}}if(t){let l=a(e.geometries),o=a(e.materials),c=a(e.textures),u=a(e.images),d=a(e.shapes),f=a(e.skeletons),g=a(e.animations),x=a(e.nodes);l.length>0&&(i.geometries=l),o.length>0&&(i.materials=o),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),d.length>0&&(i.shapes=d),f.length>0&&(i.skeletons=f),g.length>0&&(i.animations=g),x.length>0&&(i.nodes=x)}return i.object=s,i;function a(l){let o=[];for(let c in l){let u=l[c];delete u.metadata,o.push(u)}return o}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return _s('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),nd}static set DEFAULT_MATRIX_AUTO_UPDATE(e){_s('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),nd=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return _s('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),id}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){_s('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),id=e}};ri.DEFAULT_UP=new j(0,1,0);var ys=class extends ri{constructor(){super(),this.isGroup=!0,this.type="Group"}},jx={type:"move"},Oa=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ys,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ys,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new j,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new j),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ys,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new j,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new j,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null,l=this._targetRay,o=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let A of e.hand.values()){let m=t.getJointPose(A,i),v=this._getHandJoint(c,A);m!==null&&(v.matrix.fromArray(m.transform.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale),v.matrixWorldNeedsUpdate=!0,v.jointRadius=m.radius),v.visible=m!==null}let u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],f=u.position.distanceTo(d.position),g=.02,x=.005;c.inputState.pinching&&f>g+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=g-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else o!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,o.eventsEnabled&&o.dispatchEvent({type:"gripUpdated",data:e,target:this})));l!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(jx)))}return l!==null&&(l.visible=s!==null),o!==null&&(o.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new ys;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},c0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ns={h:0,s:0,l:0},Vr={h:0,s:0,l:0};function sd(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var ut=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=wi){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Wt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=Wt.workingColorSpace){return this.r=e,this.g=t,this.b=i,Wt.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=Wt.workingColorSpace){if(e=Dx(e,1),t=Vt(t,0,1),i=Vt(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=sd(a,r,e+1/3),this.g=sd(a,r,e),this.b=sd(a,r,e-1/3)}return Wt.colorSpaceToWorking(this,s),this}setStyle(e,t=wi){function i(r){r!==void 0&&parseFloat(r)<1&&Tt("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],l=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Tt("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Tt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=wi){let i=c0[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Tt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Xs(e.r),this.g=Xs(e.g),this.b=Xs(e.b),this}copyLinearToSRGB(e){return this.r=La(e.r),this.g=La(e.g),this.b=La(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=wi){return Wt.workingToColorSpace(Qn.copy(this),e),Math.round(Vt(Qn.r*255,0,255))*65536+Math.round(Vt(Qn.g*255,0,255))*256+Math.round(Vt(Qn.b*255,0,255))}getHexString(e=wi){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Wt.workingColorSpace){Wt.workingToColorSpace(Qn.copy(this),t);let i=Qn.r,s=Qn.g,r=Qn.b,a=Math.max(i,s,r),l=Math.min(i,s,r),o,c,u=(l+a)/2;if(l===a)o=0,c=0;else{let d=a-l;switch(c=u<=.5?d/(a+l):d/(2-a-l),a){case i:o=(s-r)/d+(s<r?6:0);break;case s:o=(r-i)/d+2;break;case r:o=(i-s)/d+4;break}o/=6}return e.h=o,e.s=c,e.l=u,e}getRGB(e,t=Wt.workingColorSpace){return Wt.workingToColorSpace(Qn.copy(this),t),e.r=Qn.r,e.g=Qn.g,e.b=Qn.b,e}getStyle(e=wi){Wt.workingToColorSpace(Qn.copy(this),e);let t=Qn.r,i=Qn.g,s=Qn.b;return e!==wi?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(ns),this.setHSL(ns.h+e,ns.s+t,ns.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(ns),e.getHSL(Vr),ns.s===0&&(ns.h=Vr.h),Vr.s===0&&(Vr.h=ns.h);let i=Jh(ns.h,Vr.h,t),s=Jh(ns.s,Vr.s,t),r=Jh(ns.l,Vr.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Qn=new ut;ut.NAMES=c0;var js=class extends ri{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Fi,this.environmentIntensity=1,this.environmentRotation=new Fi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},is=new j,Gs=new j,rd=new j,Vs=new j,Sa=new j,Aa=new j,sm=new j,ad=new j,od=new j,ld=new j,cd=new cn,ud=new cn,hd=new cn,ko=class n{constructor(e=new j,t=new j,i=new j){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),is.subVectors(e,t),s.cross(is);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){is.subVectors(s,t),Gs.subVectors(i,t),rd.subVectors(e,t);let a=is.dot(is),l=is.dot(Gs),o=is.dot(rd),c=Gs.dot(Gs),u=Gs.dot(rd),d=a*c-l*l;if(d===0)return r.set(0,0,0),null;let f=1/d,g=(c*o-l*u)*f,x=(a*u-l*o)*f;return r.set(1-g-x,x,g)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Vs)===null?!1:Vs.x>=0&&Vs.y>=0&&Vs.x+Vs.y<=1}static getInterpolation(e,t,i,s,r,a,l,o){return this.getBarycoord(e,t,i,s,Vs)===null?(o.x=0,o.y=0,"z"in o&&(o.z=0),"w"in o&&(o.w=0),null):(o.setScalar(0),o.addScaledVector(r,Vs.x),o.addScaledVector(a,Vs.y),o.addScaledVector(l,Vs.z),o)}static getInterpolatedAttribute(e,t,i,s,r,a){return cd.setScalar(0),ud.setScalar(0),hd.setScalar(0),cd.fromBufferAttribute(e,t),ud.fromBufferAttribute(e,i),hd.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(cd,r.x),a.addScaledVector(ud,r.y),a.addScaledVector(hd,r.z),a}static isFrontFacing(e,t,i,s){return is.subVectors(i,t),Gs.subVectors(e,t),is.cross(Gs).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return is.subVectors(this.c,this.b),Gs.subVectors(this.a,this.b),is.cross(Gs).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,a,l;Sa.subVectors(s,i),Aa.subVectors(r,i),ad.subVectors(e,i);let o=Sa.dot(ad),c=Aa.dot(ad);if(o<=0&&c<=0)return t.copy(i);od.subVectors(e,s);let u=Sa.dot(od),d=Aa.dot(od);if(u>=0&&d<=u)return t.copy(s);let f=o*d-u*c;if(f<=0&&o>=0&&u<=0&&o-u>0)return a=o/(o-u),t.copy(i).addScaledVector(Sa,a);ld.subVectors(e,r);let g=Sa.dot(ld),x=Aa.dot(ld);if(x>=0&&g<=x)return t.copy(r);let A=g*c-o*x;if(A<=0&&c>=0&&x<=0)return l=c/(c-x),t.copy(i).addScaledVector(Aa,l);let m=u*x-g*d;if(m<=0&&d-u>=0&&g-x>=0)return sm.subVectors(r,s),l=(d-u)/(d-u+(g-x)),t.copy(s).addScaledVector(sm,l);let v=1/(m+A+f);return a=A*v,l=f*v,t.copy(i).addScaledVector(Sa,a).addScaledVector(Aa,l)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Ss=class{constructor(e=new j(1/0,1/0,1/0),t=new j(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(ss.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(ss.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=ss.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,l=r.count;a<l;a++)e.isMesh===!0?e.getVertexPosition(a,ss):ss.fromBufferAttribute(r,a),ss.applyMatrix4(e.matrixWorld),this.expandByPoint(ss);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ic.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ic.copy(i.boundingBox)),ic.applyMatrix4(e.matrixWorld),this.union(ic)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,ss),ss.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(wo),sc.subVectors(this.max,wo),Ea.subVectors(e.a,wo),Ta.subVectors(e.b,wo),wa.subVectors(e.c,wo),!dd(Yx,Ea,Ta,wa,sc)))return!1;mr.subVectors(Ta,Ea),gr.subVectors(wa,Ta),Hr.subVectors(Ea,wa);let t=[0,-mr.z,mr.y,0,-gr.z,gr.y,0,-Hr.z,Hr.y,mr.z,0,-mr.x,gr.z,0,-gr.x,Hr.z,0,-Hr.x,-mr.y,mr.x,0,-gr.y,gr.x,0,-Hr.y,Hr.x,0];return dd(t,Ea,Ta,wa,sc)?(rc.crossVectors(mr,gr),t=[rc.x,rc.y,rc.z],dd(t,Ea,Ta,wa,sc)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ss).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ss).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Hs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Hs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Hs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Hs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Hs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Hs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Hs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Hs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Hs),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Hs=[new j,new j,new j,new j,new j,new j,new j,new j],ss=new j,ic=new Ss,Ea=new j,Ta=new j,wa=new j,mr=new j,gr=new j,Hr=new j,wo=new j,sc=new j,rc=new j,Wr=new j,Yx=[1,0,0,0,1,0,0,0,1];function dd(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Wr.fromArray(n,r);let l=s.x*Math.abs(Wr.x)+s.y*Math.abs(Wr.y)+s.z*Math.abs(Wr.z),o=e.dot(Wr),c=t.dot(Wr),u=i.dot(Wr);if(Math.max(-Math.max(o,c,u),Math.min(o,c,u))>l)return!1}return!0}var Bn=new j,ac=new nt,qx=0,Mn=class extends bs{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:qx++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=s0,this.updateRanges=[],this.gpuType=ai,this.version=0,this._normalizationScale=e!==void 0?tf(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)ac.fromBufferAttribute(this,t),ac.applyMatrix3(e),this.setXY(t,ac.x,ac.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Bn.fromBufferAttribute(this,t),Bn.applyMatrix3(e),this.setXYZ(t,Bn.x,Bn.y,Bn.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Bn.fromBufferAttribute(this,t),Bn.applyMatrix4(e),this.setXYZ(t,Bn.x,Bn.y,Bn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Bn.fromBufferAttribute(this,t),Bn.applyNormalMatrix(e),this.setXYZ(t,Bn.x,Bn.y,Bn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Bn.fromBufferAttribute(this,t),Bn.transformDirection(e),this.setXYZ(t,Bn.x,Bn.y,Bn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Nx(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Ux(e,this.array)}};var Yr=class extends Mn{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var qr=class extends Mn{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Zt=class extends Mn{constructor(e,t,i){super(new Float32Array(e),t,i)}},Zx=new Ss,Co=new j,fd=new j,Ys=class{constructor(e=new j,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Zx.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Co.subVectors(e,this.center);let t=Co.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Co,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(fd.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Co.copy(e.center).add(fd)),this.expandByPoint(Co.copy(e.center).sub(fd))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Jx=0,zi=new qt,pd=new ri,Ca=new j,Ti=new Ss,Fo=new Ss,gs=new j,oc=new j,lc=new j,In=class n extends bs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Jx++}),this.uuid=ul(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Ix(e)?qr:Yr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Ft().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return zi.makeRotationFromQuaternion(e),this.applyMatrix4(zi),this}rotateX(e){return zi.makeRotationX(e),this.applyMatrix4(zi),this}rotateY(e){return zi.makeRotationY(e),this.applyMatrix4(zi),this}rotateZ(e){return zi.makeRotationZ(e),this.applyMatrix4(zi),this}translate(e,t,i){return zi.makeTranslation(e,t,i),this.applyMatrix4(zi),this}scale(e,t,i){return zi.makeScale(e,t,i),this.applyMatrix4(zi),this}lookAt(e){return pd.lookAt(e),pd.updateMatrix(),this.applyMatrix4(pd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ca).negate(),this.translate(Ca.x,Ca.y,Ca.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Zt(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Tt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ss);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Et("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new j(-1/0,-1/0,-1/0),new j(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];Ti.setFromBufferAttribute(r),this.morphTargetsRelative?(oc.addVectors(this.boundingBox.min,Ti.min),lc.addVectors(this.boundingBox.max,Ti.max),this.boundingBox.expandByPoint(oc),this.boundingBox.expandByPoint(lc)):(this.boundingBox.expandByPoint(Ti.min),this.boundingBox.expandByPoint(Ti.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Et('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ys);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Et("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new j,1/0);return}if(e){let i=this.boundingSphere.center;if(Ti.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let l=t[r];Fo.setFromBufferAttribute(l),this.morphTargetsRelative?(oc.addVectors(Ti.min,Fo.min),lc.addVectors(Ti.max,Fo.max),Ti.expandByPoint(oc),Ti.expandByPoint(lc)):(Ti.expandByPoint(Fo.min),Ti.expandByPoint(Fo.max))}Ti.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)gs.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(gs));if(t)for(let r=0,a=t.length;r<a;r++){let l=t[r],o=this.morphTargetsRelative;for(let c=0,u=l.count;c<u;c++)gs.fromBufferAttribute(l,c),o&&(Ca.fromBufferAttribute(e,c),gs.add(Ca)),s=Math.max(s,i.distanceToSquared(gs))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Et('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Et("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Mn(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let l=[],o=[],c=new Uint8Array(i.count);for(let G=0;G<i.count;G++)l[G]=new j,o[G]=new j;let u=new j,d=new j,f=new j,g=new nt,x=new nt,A=new nt,m=new j,v=new j;function b(G,R,H){c[G]=c[R]=c[H]=1,u.fromBufferAttribute(i,G),d.fromBufferAttribute(i,R),f.fromBufferAttribute(i,H),g.fromBufferAttribute(r,G),x.fromBufferAttribute(r,R),A.fromBufferAttribute(r,H),d.sub(u),f.sub(u),x.sub(g),A.sub(g);let X=1/(x.x*A.y-A.x*x.y);isFinite(X)&&(m.copy(d).multiplyScalar(A.y).addScaledVector(f,-x.y).multiplyScalar(X),v.copy(f).multiplyScalar(x.x).addScaledVector(d,-A.x).multiplyScalar(X),l[G].add(m),l[R].add(m),l[H].add(m),o[G].add(v),o[R].add(v),o[H].add(v))}let P=this.groups;P.length===0&&(P=[{start:0,count:e.count}]);for(let G=0,R=P.length;G<R;++G){let H=P[G],X=H.start,W=H.count;for(let Q=X,Y=Math.min(e.count,X+W);Q<Y;Q+=3)b(e.getX(Q+0),e.getX(Q+1),e.getX(Q+2))}let w=new j,L=new j,T=new j,y=new j;function C(G){T.fromBufferAttribute(s,G),y.copy(T);let R=l[G];w.copy(R),w.sub(T.multiplyScalar(T.dot(R))).normalize(),w.lengthSq()===0&&(Math.abs(y.x)<.9?w.set(1,0,0):w.set(0,1,0),w.crossVectors(y,w).normalize()),L.crossVectors(y,R);let X=L.dot(o[G])<0?-1:1;a.setXYZW(G,w.x,w.y,w.z,X)}for(let G=0,R=i.count;G<R;++G)c[G]&&C(G);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new Mn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,g=i.count;f<g;f++)i.setXYZ(f,0,0,0);let s=new j,r=new j,a=new j,l=new j,o=new j,c=new j,u=new j,d=new j;if(e)for(let f=0,g=e.count;f<g;f+=3){let x=e.getX(f+0),A=e.getX(f+1),m=e.getX(f+2);s.fromBufferAttribute(t,x),r.fromBufferAttribute(t,A),a.fromBufferAttribute(t,m),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),l.fromBufferAttribute(i,x),o.fromBufferAttribute(i,A),c.fromBufferAttribute(i,m),l.add(u),o.add(u),c.add(u),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(A,o.x,o.y,o.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,g=t.count;f<g;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),i.setXYZ(f+0,u.x,u.y,u.z),i.setXYZ(f+1,u.x,u.y,u.z),i.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)gs.fromBufferAttribute(e,t),gs.normalize(),e.setXYZ(t,gs.x,gs.y,gs.z)}toNonIndexed(){function e(l,o){let c=l.array,u=l.itemSize,d=l.normalized,f=new c.constructor(o.length*u),g=0,x=0;for(let A=0,m=o.length;A<m;A++){l.isInterleavedBufferAttribute?g=o[A]*l.data.stride+l.offset:g=o[A]*u;for(let v=0;v<u;v++)f[x++]=c[g++]}return new Mn(f,u,d)}if(this.index===null)return Tt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let l in s){let o=s[l],c=e(o,i);t.setAttribute(l,c)}let r=this.morphAttributes;for(let l in r){let o=[],c=r[l];for(let u=0,d=c.length;u<d;u++){let f=c[u],g=e(f,i);o.push(g)}t.morphAttributes[l]=o}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let l=0,o=a.length;l<o;l++){let c=a[l];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let o=this.parameters;for(let c in o)o[c]!==void 0&&(e[c]=o[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let o in i){let c=i[o];e.data.attributes[o]=c.toJSON(e.data)}let s={},r=!1;for(let o in this.morphAttributes){let c=this.morphAttributes[o],u=[];for(let d=0,f=c.length;d<f;d++){let g=c[d];u.push(g.toJSON(e.data))}u.length>0&&(s[o]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let l=this.boundingSphere;return l!==null&&(e.data.boundingSphere=l.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],d=r[c];for(let f=0,g=d.length;f<g;f++)u.push(d[f].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,u=a.length;c<u;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let l=e.boundingBox;l!==null&&(this.boundingBox=l.clone());let o=e.boundingSphere;return o!==null&&(this.boundingSphere=o.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var md=new j,$x=new j,Kx=new Ft,rs=class{constructor(e=new j(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=md.subVectors(i,t).cross($x.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(md),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Kx.getNormalMatrix(e),s=this.coplanarPoint(md).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Qx=0,qs=class extends bs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Qx++}),this.uuid=ul(),this.name="",this.type="Material",this.blending=Ha,this.side=Tr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ld,this.blendDst=Dd,this.blendEquation=Qr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ut(0,0,0),this.blendAlpha=0,this.depthFunc=Da,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Km,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Rc,this.stencilZFail=Rc,this.stencilZPass=Rc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){Tt(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Tt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let l in r){let o=r[l];delete o.metadata,a.push(o)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new ut().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new rs().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new nt().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new nt().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Ws=new j,gd=new j,cc=new j,uc=new j,Go=class{constructor(e=new j,t=new j(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ws)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ws.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ws.copy(this.origin).addScaledVector(this.direction,t),Ws.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){gd.copy(e).add(t).multiplyScalar(.5),cc.copy(t).sub(e).normalize(),uc.copy(this.origin).sub(gd);let r=e.distanceTo(t)*.5,a=-this.direction.dot(cc),l=uc.dot(this.direction),o=-uc.dot(cc),c=uc.lengthSq(),u=Math.abs(1-a*a),d,f,g,x;if(u>0)if(d=a*o-l,f=a*l-o,x=r*u,d>=0)if(f>=-x)if(f<=x){let A=1/u;d*=A,f*=A,g=d*(d+a*f+2*l)+f*(a*d+f+2*o)+c}else f=r,d=Math.max(0,-(a*f+l)),g=-d*d+f*(f+2*o)+c;else f=-r,d=Math.max(0,-(a*f+l)),g=-d*d+f*(f+2*o)+c;else f<=-x?(d=Math.max(0,-(-a*r+l)),f=d>0?-r:Math.min(Math.max(-r,-o),r),g=-d*d+f*(f+2*o)+c):f<=x?(d=0,f=Math.min(Math.max(-r,-o),r),g=f*(f+2*o)+c):(d=Math.max(0,-(a*r+l)),f=d>0?r:Math.min(Math.max(-r,-o),r),g=-d*d+f*(f+2*o)+c);else f=a>0?-r:r,d=Math.max(0,-(a*f+l)),g=-d*d+f*(f+2*o)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(gd).addScaledVector(cc,f),g}intersectSphere(e,t){if(e.radius<0)return null;Ws.subVectors(e.center,this.origin);let i=Ws.dot(this.direction),s=Ws.dot(Ws)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),l=i-a,o=i+a;return o<0?null:l<0?this.at(o,t):this.at(l,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,l,o,c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,f=this.origin;return c>=0?(i=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(i=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),u>=0?(r=(e.min.y-f.y)*u,a=(e.max.y-f.y)*u):(r=(e.max.y-f.y)*u,a=(e.min.y-f.y)*u),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),d>=0?(l=(e.min.z-f.z)*d,o=(e.max.z-f.z)*d):(l=(e.max.z-f.z)*d,o=(e.min.z-f.z)*d),i>o||l>s)||((l>i||i!==i)&&(i=l),(o<s||s!==s)&&(s=o),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Ws)!==null}intersectTriangle(e,t,i,s,r){let a=this.origin,l=this.direction,o=l.x,c=l.y,u=l.z,d=e.x-a.x,f=e.y-a.y,g=e.z-a.z,x=t.x-a.x,A=t.y-a.y,m=t.z-a.z,v=i.x-a.x,b=i.y-a.y,P=i.z-a.z,w=Math.abs(o),L=Math.abs(c),T=Math.abs(u),y,C,G,R,H,X,W,Q,Y,ce,K,ee;if(w>=L&&w>=T?(G=o,X=d,Y=x,ee=v,o>=0?(y=c,C=u,R=f,H=g,W=A,Q=m,ce=b,K=P):(y=u,C=c,R=g,H=f,W=m,Q=A,ce=P,K=b)):L>=T?(G=c,X=f,Y=A,ee=b,c>=0?(y=u,C=o,R=g,H=d,W=m,Q=x,ce=P,K=v):(y=o,C=u,R=d,H=g,W=x,Q=m,ce=v,K=P)):(G=u,X=g,Y=m,ee=P,u>=0?(y=o,C=c,R=d,H=f,W=x,Q=A,ce=v,K=b):(y=c,C=o,R=f,H=d,W=A,Q=x,ce=b,K=v)),G===0)return null;let te=y/G,oe=C/G,ve=1/G,_e=R-te*X,We=H-oe*X,q=W-te*Y,ue=Q-oe*Y,Ie=ce-te*ee,Le=K-oe*ee,Re=Ie*ue-Le*q,ot=_e*Le-We*Ie,ie=q*We-ue*_e;if(s){if(Re<0||ot<0||ie<0)return null}else if((Re<0||ot<0||ie<0)&&(Re>0||ot>0||ie>0))return null;let le=Re+ot+ie;if(le===0)return null;let Te=ve*(Re*X+ot*Y+ie*ee);return(le>0?Te<0:Te>0)?null:this.at(Te/le,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Gi=class extends qs{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ut(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fi,this.combine=Nd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},rm=new qt,Xr=new Go,hc=new Ys,am=new j,dc=new j,fc=new j,pc=new j,om=new j,lm=new j,cm=new j,mc=new nt,gc=new nt,xc=new nt,xd=new cn,vc=new cn,um=new j,_c=new j,jt=class extends ri{constructor(e=new In,t=new Gi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,i){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],l=s.morphTargetsRelative;i.fromBufferAttribute(r,t);let o=this.morphTargetInfluences;if(a&&o){vc.setScalar(0);for(let c=0,u=a.length;c<u;c++){let d=o[c];d!==0&&(xd.fromBufferAttribute(a[c],t),l?vc.addScaledVector(xd,d):vc.addScaledVector(xd.sub(i),d))}i.add(vc)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),hc.copy(i.boundingSphere),hc.applyMatrix4(r),Xr.copy(e.ray).recast(e.near),!(hc.containsPoint(Xr.origin)===!1&&(Xr.intersectSphere(hc,am)===null||Xr.origin.distanceToSquared(am)>(e.far-e.near)**2))&&(rm.copy(r).invert(),Xr.copy(e.ray).applyMatrix4(rm),!(i.boundingBox!==null&&Xr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Xr)))}_computeIntersections(e,t,i){let s,r=this.geometry,a=this.material,l=r.index,o=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,f=r.groups,g=r.drawRange;if(l!==null)if(Array.isArray(a))for(let x=0,A=f.length;x<A;x++){let m=f[x],v=a[m.materialIndex],b=Math.max(m.start,g.start),P=Math.min(l.count,Math.min(m.start+m.count,g.start+g.count));for(let w=b,L=P;w<L;w+=3){let T=l.getX(w),y=l.getX(w+1),C=l.getX(w+2);s=yc(this,v,e,i,c,u,d,T,y,C),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let x=Math.max(0,g.start),A=Math.min(l.count,g.start+g.count);for(let m=x,v=A;m<v;m+=3){let b=l.getX(m),P=l.getX(m+1),w=l.getX(m+2);s=yc(this,a,e,i,c,u,d,b,P,w),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(o!==void 0)if(Array.isArray(a))for(let x=0,A=f.length;x<A;x++){let m=f[x],v=a[m.materialIndex],b=Math.max(m.start,g.start),P=Math.min(o.count,Math.min(m.start+m.count,g.start+g.count));for(let w=b,L=P;w<L;w+=3){let T=w,y=w+1,C=w+2;s=yc(this,v,e,i,c,u,d,T,y,C),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let x=Math.max(0,g.start),A=Math.min(o.count,g.start+g.count);for(let m=x,v=A;m<v;m+=3){let b=m,P=m+1,w=m+2;s=yc(this,a,e,i,c,u,d,b,P,w),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function ev(n,e,t,i,s,r,a,l){let o;if(e.side===Zn?o=i.intersectTriangle(a,r,s,!0,l):o=i.intersectTriangle(s,r,a,e.side===Tr,l),o===null)return null;_c.copy(l),_c.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(_c);return c<t.near||c>t.far?null:{distance:c,point:_c.clone(),object:n}}function yc(n,e,t,i,s,r,a,l,o,c){n.getVertexAttribute("position",l,dc),n.getVertexAttribute("position",o,fc),n.getVertexAttribute("position",c,pc);let u=ev(n,e,t,i,dc,fc,pc,um);if(u){let d=new j;ko.getBarycoord(um,dc,fc,pc,d),s&&(n.getVertexAttribute("uv",l,mc),n.getVertexAttribute("uv",o,gc),n.getVertexAttribute("uv",c,xc),u.uv=new nt().addScaledVector(mc,d.x).addScaledVector(gc,d.y).addScaledVector(xc,d.z)),r&&(n.getVertexAttribute("uv1",l,mc),n.getVertexAttribute("uv1",o,gc),n.getVertexAttribute("uv1",c,xc),u.uv1=new nt().addScaledVector(mc,d.x).addScaledVector(gc,d.y).addScaledVector(xc,d.z)),a&&(n.getVertexAttribute("normal",l,om),n.getVertexAttribute("normal",o,lm),n.getVertexAttribute("normal",c,cm),u.normal=new j().addScaledVector(om,d.x).addScaledVector(lm,d.y).addScaledVector(cm,d.z),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let f={a:l,b:o,c,normal:new j,materialIndex:0};ko.getNormal(dc,fc,pc,f.normal),u.face=f,u.barycoord=d}return u}var Vo=class extends pi{constructor(e=null,t=1,i=1,s,r,a,l,o,c=bn,u=bn,d,f){super(null,a,l,o,c,u,s,r,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var za=class extends Mn{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Fa=new qt,hm=new qt,Mc=[],dm=new Ss,tv=new qt,Ro=new jt,Io=new Ys,As=class extends jt{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new za(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,tv)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ss),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Fa),dm.copy(e.boundingBox).applyMatrix4(Fa),this.boundingBox.union(dm)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ys),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Fa),Io.copy(e.boundingSphere).applyMatrix4(Fa),this.boundingSphere.union(Io)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=e*r+1;for(let l=0;l<i.length;l++)i[l]=s[a+l]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(Ro.geometry=this.geometry,Ro.material=this.material,Ro.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Io.copy(this.boundingSphere),Io.applyMatrix4(i),e.ray.intersectsSphere(Io)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Fa),hm.multiplyMatrices(i,Fa),Ro.matrixWorld=hm,Ro.raycast(e,Mc);for(let a=0,l=Mc.length;a<l;a++){let o=Mc[a];o.instanceId=r,o.object=this,t.push(o)}Mc.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new za(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Vo(new Float32Array(s*this.count),s,this.count,yu,ai));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let l=this.geometry.morphTargetsRelative?1:1-a,o=s*e;return r[o]=l,r.set(i,o+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},jr=new Ys,nv=new nt(.5,.5),bc=new j,vr=class{constructor(e=new rs,t=new rs,i=new rs,s=new rs,r=new rs,a=new rs){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){let l=this.planes;return l[0].copy(e),l[1].copy(t),l[2].copy(i),l[3].copy(s),l[4].copy(r),l[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=ki,i=!1){let s=this.planes,r=e.elements,a=r[0],l=r[1],o=r[2],c=r[3],u=r[4],d=r[5],f=r[6],g=r[7],x=r[8],A=r[9],m=r[10],v=r[11],b=r[12],P=r[13],w=r[14],L=r[15];if(s[0].setComponents(c-a,g-u,v-x,L-b).normalize(),s[1].setComponents(c+a,g+u,v+x,L+b).normalize(),s[2].setComponents(c+l,g+d,v+A,L+P).normalize(),s[3].setComponents(c-l,g-d,v-A,L-P).normalize(),i)s[4].setComponents(o,f,m,w).normalize(),s[5].setComponents(c-o,g-f,v-m,L-w).normalize();else if(s[4].setComponents(c-o,g-f,v-m,L-w).normalize(),t===ki)s[5].setComponents(c+o,g+f,v+m,L+w).normalize();else if(t===Na)s[5].setComponents(o,f,m,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),jr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),jr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(jr)}intersectsSprite(e){jr.center.set(0,0,0);let t=nv.distanceTo(e.center);return jr.radius=.7071067811865476+t,jr.applyMatrix4(e.matrixWorld),this.intersectsSphere(jr)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(bc.x=s.normal.x>0?e.max.x:e.min.x,bc.y=s.normal.y>0?e.max.y:e.min.y,bc.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(bc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},fm=new qt,Xc=class n{constructor(){this.coordinateSystem=ki,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];fm.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new vr),i[s].setFromProjectionMatrix(fm,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new vr),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new n().copy(this)}};var jc=class extends qs{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ut(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},pm=new qt,Td=new Go,Sc=new Ys,Ac=new j,Ho=class extends ri{constructor(e=new In,t=new jc){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Sc.copy(i.boundingSphere),Sc.applyMatrix4(s),Sc.radius+=r,e.ray.intersectsSphere(Sc)===!1)return;pm.copy(s).invert(),Td.copy(e.ray).applyMatrix4(pm);let l=r/s.getMaxScaleOnAxis(),o=l*l,c=i.index,d=i.attributes.position;if(c!==null){let f=Math.max(0,a.start),g=Math.min(c.count,a.start+a.count);for(let x=f,A=g;x<A;x++){let m=c.getX(x);Ac.fromBufferAttribute(d,m),mm(Ac,m,o,s,e,t,this)}}else{let f=Math.max(0,a.start),g=Math.min(d.count,a.start+a.count);for(let x=f,A=g;x<A;x++)Ac.fromBufferAttribute(d,x),mm(Ac,x,o,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}};function mm(n,e,t,i,s,r,a){let l=Td.distanceSqToPoint(n);if(l<t){let o=new j;Td.closestPointToPoint(n,o),o.applyMatrix4(i);let c=s.ray.origin.distanceTo(o);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(l),point:o,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Wo=class extends pi{constructor(e=[],t=Qs,i,s,r,a,l,o,c,u){super(e,t,i,s,r,a,l,o,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};var Zs=class extends pi{constructor(e,t,i=ls,s,r,a,l=bn,o=bn,c,u=Ms,d=1){if(u!==Ms&&u!==ws)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:d};super(f,s,r,a,l,o,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ba(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Xo=class extends Zs{constructor(e,t=ls,i=Qs,s,r,a=bn,l=bn,o,c=Ms){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,i,s,r,a,l,o,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},jo=class extends pi{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},as=class n extends In{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let l=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let o=[],c=[],u=[],d=[],f=0,g=0;x("z","y","x",-1,-1,i,t,e,a,r,0),x("z","y","x",1,-1,i,t,-e,a,r,1),x("x","z","y",1,1,e,i,t,s,a,2),x("x","z","y",1,-1,e,i,-t,s,a,3),x("x","y","z",1,-1,e,t,i,s,r,4),x("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(o),this.setAttribute("position",new Zt(c,3)),this.setAttribute("normal",new Zt(u,3)),this.setAttribute("uv",new Zt(d,2));function x(A,m,v,b,P,w,L,T,y,C,G){let R=w/y,H=L/C,X=w/2,W=L/2,Q=T/2,Y=y+1,ce=C+1,K=0,ee=0,te=new j;for(let oe=0;oe<ce;oe++){let ve=oe*H-W;for(let _e=0;_e<Y;_e++){let We=_e*R-X;te[A]=We*b,te[m]=ve*P,te[v]=Q,c.push(te.x,te.y,te.z),te[A]=0,te[m]=0,te[v]=T>0?1:-1,u.push(te.x,te.y,te.z),d.push(_e/y),d.push(1-oe/C),K+=1}}for(let oe=0;oe<C;oe++)for(let ve=0;ve<y;ve++){let _e=f+ve+Y*oe,We=f+ve+Y*(oe+1),q=f+(ve+1)+Y*(oe+1),ue=f+(ve+1)+Y*oe;o.push(_e,We,ue),o.push(We,q,ue),ee+=6}l.addGroup(g,ee,G),g+=ee,f+=K}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var _r=class n extends In{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,l=0,o=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:l,thetaLength:o};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],d=[],f=[],g=[],x=0,A=[],m=i/2,v=0;b(),a===!1&&(e>0&&P(!0),t>0&&P(!1)),this.setIndex(u),this.setAttribute("position",new Zt(d,3)),this.setAttribute("normal",new Zt(f,3)),this.setAttribute("uv",new Zt(g,2));function b(){let w=new j,L=new j,T=0,y=(t-e)/i;for(let C=0;C<=r;C++){let G=[],R=C/r,H=R*(t-e)+e;for(let X=0;X<=s;X++){let W=X/s,Q=W*o+l,Y=Math.sin(Q),ce=Math.cos(Q);L.x=H*Y,L.y=-R*i+m,L.z=H*ce,d.push(L.x,L.y,L.z),w.set(Y,y,ce).normalize(),f.push(w.x,w.y,w.z),g.push(W,1-R),G.push(x++)}A.push(G)}for(let C=0;C<s;C++)for(let G=0;G<r;G++){let R=A[G][C],H=A[G+1][C],X=A[G+1][C+1],W=A[G][C+1];(e>0||G!==0)&&(u.push(R,H,W),T+=3),(t>0||G!==r-1)&&(u.push(H,X,W),T+=3)}c.addGroup(v,T,0),v+=T}function P(w){let L=x,T=new nt,y=new j,C=0,G=w===!0?e:t,R=w===!0?1:-1;for(let X=1;X<=s;X++)d.push(0,m*R,0),f.push(0,R,0),g.push(.5,.5),x++;let H=x;for(let X=0;X<=s;X++){let Q=X/s*o+l,Y=Math.cos(Q),ce=Math.sin(Q);y.x=G*ce,y.y=m*R,y.z=G*Y,d.push(y.x,y.y,y.z),f.push(0,R,0),T.x=Y*.5+.5,T.y=ce*.5*R+.5,g.push(T.x,T.y),x++}for(let X=0;X<s;X++){let W=L+X,Q=H+X;w===!0?u.push(Q,Q+1,W):u.push(Q+1,Q,W),C+=3}c.addGroup(v,C,w===!0?1:2),v+=C}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Js=class n extends _r{constructor(e=1,t=1,i=32,s=1,r=!1,a=0,l=Math.PI*2){super(0,e,t,i,s,r,a,l),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:l}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ka=class n extends In{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],a=[];l(s),c(i),u(),this.setAttribute("position",new Zt(r,3)),this.setAttribute("normal",new Zt(r.slice(),3)),this.setAttribute("uv",new Zt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function l(b){let P=new j,w=new j,L=new j;for(let T=0;T<t.length;T+=3)g(t[T+0],P),g(t[T+1],w),g(t[T+2],L),o(P,w,L,b)}function o(b,P,w,L){let T=L+1,y=[];for(let C=0;C<=T;C++){y[C]=[];let G=b.clone().lerp(w,C/T),R=P.clone().lerp(w,C/T),H=T-C;for(let X=0;X<=H;X++)X===0&&C===T?y[C][X]=G:y[C][X]=G.clone().lerp(R,X/H)}for(let C=0;C<T;C++)for(let G=0;G<2*(T-C)-1;G++){let R=Math.floor(G/2);G%2===0?(f(y[C][R+1]),f(y[C+1][R]),f(y[C][R])):(f(y[C][R+1]),f(y[C+1][R+1]),f(y[C+1][R]))}}function c(b){let P=new j;for(let w=0;w<r.length;w+=3)P.x=r[w+0],P.y=r[w+1],P.z=r[w+2],P.normalize().multiplyScalar(b),r[w+0]=P.x,r[w+1]=P.y,r[w+2]=P.z}function u(){let b=new j;for(let P=0;P<r.length;P+=3){b.x=r[P+0],b.y=r[P+1],b.z=r[P+2];let w=m(b)/2/Math.PI+.5,L=v(b)/Math.PI+.5;a.push(w,1-L)}x(),d()}function d(){for(let b=0;b<a.length;b+=6){let P=a[b+0],w=a[b+2],L=a[b+4],T=Math.max(P,w,L),y=Math.min(P,w,L);T>.9&&y<.1&&(P<.2&&(a[b+0]+=1),w<.2&&(a[b+2]+=1),L<.2&&(a[b+4]+=1))}}function f(b){r.push(b.x,b.y,b.z)}function g(b,P){let w=b*3;P.x=e[w+0],P.y=e[w+1],P.z=e[w+2]}function x(){let b=new j,P=new j,w=new j,L=new j,T=new nt,y=new nt,C=new nt;for(let G=0,R=0;G<r.length;G+=9,R+=6){b.set(r[G+0],r[G+1],r[G+2]),P.set(r[G+3],r[G+4],r[G+5]),w.set(r[G+6],r[G+7],r[G+8]),T.set(a[R+0],a[R+1]),y.set(a[R+2],a[R+3]),C.set(a[R+4],a[R+5]),L.copy(b).add(P).add(w).divideScalar(3);let H=m(L);A(T,R+0,b,H),A(y,R+2,P,H),A(C,R+4,w,H)}}function A(b,P,w,L){L<0&&b.x===1&&(a[P]=b.x-1),w.x===0&&w.z===0&&(a[P]=L/2/Math.PI+.5)}function m(b){return Math.atan2(b.z,-b.x)}function v(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.detail)}},Yo=class n extends ka{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=1/i,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-i,0,-s,i,0,s,-i,0,s,i,-s,-i,0,-s,i,0,s,-i,0,s,i,0,-i,0,-s,i,0,-s,-i,0,s,i,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}};var Vi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Tt("Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),s=0,r=i.length,a;t?a=t:a=e*i[r-1];let l=0,o=r-1,c;for(;l<=o;)if(s=Math.floor(l+(o-l)/2),c=i[s]-a,c<0)l=s+1;else if(c>0)o=s-1;else{o=s;break}if(s=o,i[s]===a)return s/(r-1);let u=i[s],f=i[s+1]-u,g=(a-u)/f;return(s+g)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),l=this.getPoint(r),o=t||(a.isVector2?new nt:new j);return o.copy(l).sub(a).normalize(),o}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new j,s=[],r=[],a=[],l=new j,o=new qt;for(let g=0;g<=e;g++){let x=g/e;s[g]=this.getTangentAt(x,new j)}r[0]=new j,a[0]=new j;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),d=Math.abs(s[0].y),f=Math.abs(s[0].z);u<=c&&(c=u,i.set(1,0,0)),d<=c&&(c=d,i.set(0,1,0)),f<=c&&i.set(0,0,1),l.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],l),a[0].crossVectors(s[0],r[0]);for(let g=1;g<=e;g++){if(r[g]=r[g-1].clone(),a[g]=a[g-1].clone(),l.crossVectors(s[g-1],s[g]),l.length()>Number.EPSILON){l.normalize();let x=Math.acos(Vt(s[g-1].dot(s[g]),-1,1));r[g].applyMatrix4(o.makeRotationAxis(l,x))}a[g].crossVectors(s[g],r[g])}if(t===!0){let g=Math.acos(Vt(r[0].dot(r[e]),-1,1));g/=e,s[0].dot(l.crossVectors(r[0],r[e]))>0&&(g=-g);for(let x=1;x<=e;x++)r[x].applyMatrix4(o.makeRotationAxis(s[x],g*x)),a[x].crossVectors(s[x],r[x])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},qo=class extends Vi{constructor(e=0,t=0,i=1,s=1,r=0,a=Math.PI*2,l=!1,o=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=l,this.aRotation=o}getPoint(e,t=new nt){let i=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let l=this.aStartAngle+e*r,o=this.aX+this.xRadius*Math.cos(l),c=this.aY+this.yRadius*Math.sin(l);if(this.aRotation!==0){let u=Math.cos(this.aRotation),d=Math.sin(this.aRotation),f=o-this.aX,g=c-this.aY;o=f*u-g*d+this.aX,c=f*d+g*u+this.aY}return i.set(o,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Yc=class extends qo{constructor(e,t,i,s,r,a){super(e,t,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function nf(){let n=0,e=0,t=0,i=0;function s(r,a,l,o){n=r,e=l,t=-3*r+3*a-2*l-o,i=2*r-2*a+l+o}return{initCatmullRom:function(r,a,l,o,c){s(a,l,c*(l-r),c*(o-a))},initNonuniformCatmullRom:function(r,a,l,o,c,u,d){let f=(a-r)/c-(l-r)/(c+u)+(l-a)/u,g=(l-a)/u-(o-a)/(u+d)+(o-l)/d;f*=u,g*=u,s(a,l,f,g)},calc:function(r){let a=r*r,l=a*r;return n+e*r+t*a+i*l}}}var gm=new j,xm=new j,vd=new nf,_d=new nf,yd=new nf,$s=class extends Vi{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new j){let i=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,l=Math.floor(a),o=a-l;this.closed?l+=l>0?0:(Math.floor(Math.abs(l)/r)+1)*r:o===0&&l===r-1&&(l=r-2,o=1);let c,u;this.closed||l>0?c=s[(l-1)%r]:(xm.subVectors(s[0],s[1]).add(s[0]),c=xm);let d=s[l%r],f=s[(l+1)%r];if(this.closed||l+2<r?u=s[(l+2)%r]:(gm.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=gm),this.curveType==="centripetal"||this.curveType==="chordal"){let g=this.curveType==="chordal"?.5:.25,x=Math.pow(c.distanceToSquared(d),g),A=Math.pow(d.distanceToSquared(f),g),m=Math.pow(f.distanceToSquared(u),g);A<1e-4&&(A=1),x<1e-4&&(x=A),m<1e-4&&(m=A),vd.initNonuniformCatmullRom(c.x,d.x,f.x,u.x,x,A,m),_d.initNonuniformCatmullRom(c.y,d.y,f.y,u.y,x,A,m),yd.initNonuniformCatmullRom(c.z,d.z,f.z,u.z,x,A,m)}else this.curveType==="catmullrom"&&(vd.initCatmullRom(c.x,d.x,f.x,u.x,this.tension),_d.initCatmullRom(c.y,d.y,f.y,u.y,this.tension),yd.initCatmullRom(c.z,d.z,f.z,u.z,this.tension));return i.set(vd.calc(o),_d.calc(o),yd.calc(o)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new j().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function vm(n,e,t,i,s){let r=(i-e)*.5,a=(s-t)*.5,l=n*n,o=n*l;return(2*t-2*i+r+a)*o+(-3*t+3*i-2*r-a)*l+r*n+t}function iv(n,e){let t=1-n;return t*t*e}function sv(n,e){return 2*(1-n)*n*e}function rv(n,e){return n*n*e}function Po(n,e,t,i){return iv(n,e)+sv(n,t)+rv(n,i)}function av(n,e){let t=1-n;return t*t*t*e}function ov(n,e){let t=1-n;return 3*t*t*n*e}function lv(n,e){return 3*(1-n)*n*n*e}function cv(n,e){return n*n*n*e}function Lo(n,e,t,i,s){return av(n,e)+ov(n,t)+lv(n,i)+cv(n,s)}var qc=class extends Vi{constructor(e=new nt,t=new nt,i=new nt,s=new nt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new nt){let i=t,s=this.v0,r=this.v1,a=this.v2,l=this.v3;return i.set(Lo(e,s.x,r.x,a.x,l.x),Lo(e,s.y,r.y,a.y,l.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Zc=class extends Vi{constructor(e=new j,t=new j,i=new j,s=new j){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new j){let i=t,s=this.v0,r=this.v1,a=this.v2,l=this.v3;return i.set(Lo(e,s.x,r.x,a.x,l.x),Lo(e,s.y,r.y,a.y,l.y),Lo(e,s.z,r.z,a.z,l.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Jc=class extends Vi{constructor(e=new nt,t=new nt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new nt){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new nt){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},$c=class extends Vi{constructor(e=new j,t=new j){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new j){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new j){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Kc=class extends Vi{constructor(e=new nt,t=new nt,i=new nt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new nt){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(Po(e,s.x,r.x,a.x),Po(e,s.y,r.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Zo=class extends Vi{constructor(e=new j,t=new j,i=new j){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new j){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(Po(e,s.x,r.x,a.x),Po(e,s.y,r.y,a.y),Po(e,s.z,r.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Qc=class extends Vi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new nt){let i=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),l=r-a,o=s[a===0?a:a-1],c=s[a],u=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return i.set(vm(l,o.x,c.x,u.x,d.x),vm(l,o.y,c.y,u.y,d.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new nt().fromArray(s))}return this}},uv=Object.freeze({__proto__:null,ArcCurve:Yc,CatmullRomCurve3:$s,CubicBezierCurve:qc,CubicBezierCurve3:Zc,EllipseCurve:qo,LineCurve:Jc,LineCurve3:$c,QuadraticBezierCurve:Kc,QuadraticBezierCurve3:Zo,SplineCurve:Qc});var Ks=class n extends ka{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},Jo=class n extends In{constructor(e=[new nt(0,-.5),new nt(.5,0),new nt(0,.5)],t=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:s},t=Math.floor(t),s=Vt(s,0,Math.PI*2);let r=[],a=[],l=[],o=[],c=[],u=1/t,d=new j,f=new nt,g=new j,x=new j,A=new j,m=0,v=0;for(let b=0;b<=e.length-1;b++)switch(b){case 0:m=e[b+1].x-e[b].x,v=e[b+1].y-e[b].y,g.x=v*1,g.y=-m,g.z=v*0,A.copy(g),g.normalize(),o.push(g.x,g.y,g.z);break;case e.length-1:A.normalize(),o.push(A.x,A.y,A.z);break;default:m=e[b+1].x-e[b].x,v=e[b+1].y-e[b].y,g.x=v*1,g.y=-m,g.z=v*0,x.copy(g),g.x+=A.x,g.y+=A.y,g.z+=A.z,g.normalize(),o.push(g.x,g.y,g.z),A.copy(x)}for(let b=0;b<=t;b++){let P=i+b*u*s,w=Math.sin(P),L=Math.cos(P);for(let T=0;T<=e.length-1;T++){d.x=e[T].x*w,d.y=e[T].y,d.z=e[T].x*L,a.push(d.x,d.y,d.z),f.x=b/t,f.y=T/(e.length-1),l.push(f.x,f.y);let y=o[3*T+0]*w,C=o[3*T+1],G=o[3*T+0]*L;c.push(y,C,G)}}for(let b=0;b<t;b++)for(let P=0;P<e.length-1;P++){let w=P+b*e.length,L=w,T=w+e.length,y=w+e.length+1,C=w+1;r.push(L,T,C),r.push(y,C,T)}this.setIndex(r),this.setAttribute("position",new Zt(a,3)),this.setAttribute("uv",new Zt(l,2)),this.setAttribute("normal",new Zt(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}},Zr=class n extends ka{constructor(e=1,t=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},Jr=class n extends In{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,a=t/2,l=Math.floor(i),o=Math.floor(s),c=l+1,u=o+1,d=e/l,f=t/o,g=[],x=[],A=[],m=[];for(let v=0;v<u;v++){let b=v*f-a;for(let P=0;P<c;P++){let w=P*d-r;x.push(w,-b,0),A.push(0,0,1),m.push(P/l),m.push(1-v/o)}}for(let v=0;v<o;v++)for(let b=0;b<l;b++){let P=b+c*v,w=b+c*(v+1),L=b+1+c*(v+1),T=b+1+c*v;g.push(P,w,T),g.push(w,L,T)}this.setIndex(g),this.setAttribute("position",new Zt(x,3)),this.setAttribute("normal",new Zt(A,3)),this.setAttribute("uv",new Zt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var Hi=class n extends In{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,a=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:l},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let o=Math.min(a+l,Math.PI),c=0,u=[],d=new j,f=new j,g=[],x=[],A=[],m=[];for(let v=0;v<=i;v++){let b=[],P=v/i,w=a+P*l,L=e*Math.cos(w),T=Math.sqrt(e*e-L*L),y=0;v===0&&a===0?y=.5/t:v===i&&o===Math.PI&&(y=-.5/t);for(let C=0;C<=t;C++){let G=C/t,R=s+G*r;d.x=-T*Math.cos(R),d.y=L,d.z=T*Math.sin(R),x.push(d.x,d.y,d.z),f.copy(d).normalize(),A.push(f.x,f.y,f.z),m.push(G+y,1-P),b.push(c++)}u.push(b)}for(let v=0;v<i;v++)for(let b=0;b<t;b++){let P=u[v][b+1],w=u[v][b],L=u[v+1][b],T=u[v+1][b+1];(v!==0||a>0)&&g.push(P,w,T),(v!==i-1||o<Math.PI)&&g.push(w,L,T)}this.setIndex(g),this.setAttribute("position",new Zt(x,3)),this.setAttribute("normal",new Zt(A,3)),this.setAttribute("uv",new Zt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var os=class n extends In{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2,a=0,l=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r,thetaStart:a,thetaLength:l},i=Math.floor(i),s=Math.floor(s);let o=[],c=[],u=[],d=[],f=new j,g=new j,x=new j;for(let A=0;A<=i;A++){let m=a+A/i*l;for(let v=0;v<=s;v++){let b=v/s*r;g.x=(e+t*Math.cos(m))*Math.cos(b),g.y=(e+t*Math.cos(m))*Math.sin(b),g.z=t*Math.sin(m),c.push(g.x,g.y,g.z),f.x=e*Math.cos(b),f.y=e*Math.sin(b),x.subVectors(g,f).normalize(),u.push(x.x,x.y,x.z),d.push(v/s),d.push(A/i)}}for(let A=1;A<=i;A++)for(let m=1;m<=s;m++){let v=(s+1)*A+m-1,b=(s+1)*(A-1)+m-1,P=(s+1)*(A-1)+m,w=(s+1)*A+m;o.push(v,b,w),o.push(b,P,w)}this.setIndex(o),this.setAttribute("position",new Zt(c,3)),this.setAttribute("normal",new Zt(u,3)),this.setAttribute("uv",new Zt(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var yr=class n extends In{constructor(e=new Zo(new j(-1,-1,0),new j(-1,1,0),new j(1,1,0)),t=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let l=new j,o=new j,c=new nt,u=new j,d=[],f=[],g=[],x=[];A(),this.setIndex(x),this.setAttribute("position",new Zt(d,3)),this.setAttribute("normal",new Zt(f,3)),this.setAttribute("uv",new Zt(g,2));function A(){for(let P=0;P<t;P++)m(P);m(r===!1?t:0),b(),v()}function m(P){u=e.getPointAt(P/t,u);let w=a.normals[P],L=a.binormals[P];for(let T=0;T<=s;T++){let y=T/s*Math.PI*2,C=Math.sin(y),G=-Math.cos(y);o.x=G*w.x+C*L.x,o.y=G*w.y+C*L.y,o.z=G*w.z+C*L.z,o.normalize(),f.push(o.x,o.y,o.z),l.x=u.x+i*o.x,l.y=u.y+i*o.y,l.z=u.z+i*o.z,d.push(l.x,l.y,l.z)}}function v(){for(let P=1;P<=t;P++)for(let w=1;w<=s;w++){let L=(s+1)*(P-1)+(w-1),T=(s+1)*P+(w-1),y=(s+1)*P+w,C=(s+1)*(P-1)+w;x.push(L,T,C),x.push(T,y,C)}}function b(){for(let P=0;P<=t;P++)for(let w=0;w<=s;w++)c.x=P/t,c.y=w/s,g.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new uv[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function ia(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(_m(s))s.isRenderTargetTexture?(Tt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(_m(s[0])){let r=[];for(let a=0,l=s.length;a<l;a++)r[a]=s[a].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function ei(n){let e={};for(let t=0;t<n.length;t++){let i=ia(n[t]);for(let s in i)e[s]=i[s]}return e}function _m(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function hv(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function sf(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Wt.workingColorSpace}var u0={clone:ia,merge:ei},dv=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,fv=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,mi=class extends qs{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=dv,this.fragmentShader=fv,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ia(e.uniforms),this.uniformsGroups=hv(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new ut().setHex(s.value);break;case"v2":this.uniforms[i].value=new nt().fromArray(s.value);break;case"v3":this.uniforms[i].value=new j().fromArray(s.value);break;case"v4":this.uniforms[i].value=new cn().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Ft().fromArray(s.value);break;case"m4":this.uniforms[i].value=new qt().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},eu=class extends mi{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ri=class extends qs{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ut(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ut(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=eh,this.normalScale=new nt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var tu=class extends qs{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Jm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},nu=class extends qs{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ra(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Ec(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Mr=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let a;t:{i:if(!(e<s)){for(let l=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===l)break;if(r=s,s=t[++i],e<s)break e}a=t.length;break t}if(!(e>=r)){let l=t[1];e<l&&(i=2,r=l);for(let o=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===o)break;if(s=r,r=t[--i-1],e>=r)break e}a=i,i=0;break t}break n}for(;i<a;){let l=i+a>>>1;e<t[l]?a=l:i=l+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},iu=class extends Mr{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Sd,endingEnd:Sd}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,a=e+1,l=s[r],o=s[a];if(l===void 0)switch(this.getSettings_().endingStart){case Ad:r=e,l=2*t-i;break;case Ed:r=s.length-2,l=t+s[r]-s[r+1];break;default:r=e,l=i}if(o===void 0)switch(this.getSettings_().endingEnd){case Ad:a=e,o=2*i-t;break;case Ed:a=1,o=i+s[1]-s[0];break;default:a=e-1,o=t}let c=(i-t)*.5,u=this.valueSize;this._weightPrev=c/(t-l),this._weightNext=c/(o-i),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=e*l,c=o-l,u=this._offsetPrev,d=this._offsetNext,f=this._weightPrev,g=this._weightNext,x=(i-t)/(s-t),A=x*x,m=A*x,v=-f*m+2*f*A-f*x,b=(1+f)*m+(-1.5-2*f)*A+(-.5+f)*x+1,P=(-1-g)*m+(1.5+g)*A+.5*x,w=g*m-g*A;for(let L=0;L!==l;++L)r[L]=v*a[u+L]+b*a[c+L]+P*a[o+L]+w*a[d+L];return r}},su=class extends Mr{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=e*l,c=o-l,u=(i-t)/(s-t),d=1-u;for(let f=0;f!==l;++f)r[f]=a[c+f]*d+a[o+f]*u;return r}},ru=class extends Mr{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},au=class extends Mr{interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=e*l,c=o-l,u=this.inTangents,d=this.outTangents;if(!u||!d){let x=(i-t)/(s-t),A=1-x;for(let m=0;m!==l;++m)r[m]=a[c+m]*A+a[o+m]*x;return r}let f=l*2,g=e-1;for(let x=0;x!==l;++x){let A=a[c+x],m=a[o+x],v=g*f+x*2,b=d[v],P=d[v+1],w=e*f+x*2,L=u[w],T=u[w+1],y=mv(i,t,b,L,s);r[x]=h0(y,A,P,T,m)}return r}};function h0(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function pv(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function mv(n,e,t,i,s){let r=(n-e)/(s-e);for(let a=0;a<8;a++){let l=h0(r,e,t,i,s)-n;if(Math.abs(l)<1e-10)break;let o=pv(r,e,t,i,s);if(Math.abs(o)<1e-10)break;r=Math.max(0,Math.min(1,r-l/o))}return r}var Ii=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ra(t,this.TimeBufferType),this.values=Ra(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Ra(e.times,Array),values:Ra(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),Ec(e.settings)&&(i.settings={inTangents:Ra(e.settings.inTangents,Array),outTangents:Ra(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new ru(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new su(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new iu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new au(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Do:t=this.InterpolantFactoryMethodDiscrete;break;case kc:t=this.InterpolantFactoryMethodLinear;break;case Fc:t=this.InterpolantFactoryMethodSmooth;break;case bd:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Tt("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Do;case this.InterpolantFactoryMethodLinear:return kc;case this.InterpolantFactoryMethodSmooth:return Fc;case this.InterpolantFactoryMethodBezier:return bd}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;Ec(this.settings)&&(ym(this.settings.inTangents,e),ym(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;Ec(this.settings)&&(Mm(this.settings.inTangents,e),Mm(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let l=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*l,a*l)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Et("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Et("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let l=0;l!==r;l++){let o=i[l];if(typeof o=="number"&&isNaN(o)){Et("KeyframeTrack: Time is not a valid number.",this,l,o),e=!1;break}if(a!==null&&a>o){Et("KeyframeTrack: Out of order keys.",this,l,o,a),e=!1;break}a=o}if(s!==void 0&&Lx(s))for(let l=0,o=s.length;l!==o;++l){let c=s[l];if(isNaN(c)){Et("KeyframeTrack: Value is not a valid number.",this,l,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Fc,r=e.length-1,a=1;for(let l=1;l<r;++l){let o=!1,c=e[l],u=e[l+1];if(c!==u&&(l!==1||c!==e[0]))if(s)o=!0;else{let d=l*i,f=d-i,g=d+i;for(let x=0;x!==i;++x){let A=t[d+x];if(A!==t[f+x]||A!==t[g+x]){o=!0;break}}}if(o){if(l!==a){e[a]=e[l];let d=l*i,f=a*i;for(let g=0;g!==i;++g)t[f+g]=t[d+g]}++a}}if(r>0){e[a]=e[r];for(let l=r*i,o=a*i,c=0;c!==i;++c)t[o+c]=t[l+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,Ec(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function ym(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function Mm(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}Ii.prototype.ValueTypeName="";Ii.prototype.TimeBufferType=Float32Array;Ii.prototype.ValueBufferType=Float32Array;Ii.prototype.DefaultInterpolation=kc;var br=class extends Ii{constructor(e,t,i){super(e,t,i)}};br.prototype.ValueTypeName="bool";br.prototype.ValueBufferType=Array;br.prototype.DefaultInterpolation=Do;br.prototype.InterpolantFactoryMethodLinear=void 0;br.prototype.InterpolantFactoryMethodSmooth=void 0;var ou=class extends Ii{constructor(e,t,i,s){super(e,t,i,s)}};ou.prototype.ValueTypeName="color";var lu=class extends Ii{constructor(e,t,i,s){super(e,t,i,s)}};lu.prototype.ValueTypeName="number";var cu=class extends Mr{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=(i-t)/(s-t),c=e*l;for(let u=c+l;c!==u;c+=4)kn.slerpFlat(r,0,a,c-l,a,c,o);return r}},$o=class extends Ii{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new cu(this.times,this.values,this.getValueSize(),e)}};$o.prototype.ValueTypeName="quaternion";$o.prototype.InterpolantFactoryMethodSmooth=void 0;var Sr=class extends Ii{constructor(e,t,i){super(e,t,i)}};Sr.prototype.ValueTypeName="string";Sr.prototype.ValueBufferType=Array;Sr.prototype.DefaultInterpolation=Do;Sr.prototype.InterpolantFactoryMethodLinear=void 0;Sr.prototype.InterpolantFactoryMethodSmooth=void 0;var uu=class extends Ii{constructor(e,t,i,s){super(e,t,i,s)}};uu.prototype.ValueTypeName="vector";var hu=class{constructor(e,t,i){let s=this,r=!1,a=0,l=0,o,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(u){l++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,l),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,l),a===l&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),o?o(u):u},this.setURLModifier=function(u){return o=u,this},this.addHandler=function(u,d){return c.push(u,d),this},this.removeHandler=function(u){let d=c.indexOf(u);return d!==-1&&c.splice(d,2),this},this.getHandler=function(u){for(let d=0,f=c.length;d<f;d+=2){let g=c[d],x=c[d+1];if(g.global&&(g.lastIndex=0),g.test(u))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},d0=new hu,du=class{constructor(e){this.manager=e!==void 0?e:d0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};du.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ko=class extends ri{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ut(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Ar=class extends Ko{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ri.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ut(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Md=new qt,bm=new j,Sm=new j,fu=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new nt(512,512),this.mapType=gi,this.map=null,this.mapPass=null,this.matrix=new qt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new vr,this._frameExtents=new nt(1,1),this._viewportCount=1,this._viewports=[new cn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;bm.setFromMatrixPosition(e.matrixWorld),t.position.copy(bm),Sm.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Sm),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){Md.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Md,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,l=s?s.w/r.y:1,o=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Na||e.reversedDepth?t.set(.5*a,0,0,.5*a+o,0,.5*l,0,.5*l+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+o,0,.5*l,0,.5*l+c,0,0,.5,.5,0,0,0,1),t.multiply(Md)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Tc=new j,wc=new kn,xs=new j,Qo=class extends ri{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new qt,this.projectionMatrix=new qt,this.projectionMatrixInverse=new qt,this.coordinateSystem=ki,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Tc,wc,xs),xs.x===1&&xs.y===1&&xs.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Tc,wc,xs.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){let s=super.updateWorldMatrix(e,t,i);return this.matrixWorld.decompose(Tc,wc,xs),xs.x===1&&xs.y===1&&xs.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Tc,wc,xs.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},xr=new j,Am=new nt,Em=new nt,qn=class extends Qo{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Gc*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Zh*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Gc*2*Math.atan(Math.tan(Zh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){xr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(xr.x,xr.y).multiplyScalar(-e/xr.z),xr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(xr.x,xr.y).multiplyScalar(-e/xr.z)}getViewSize(e,t){return this.getViewBounds(e,Am,Em),t.subVectors(Em,Am)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Zh*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let o=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/o,t-=a.offsetY*i/c,s*=a.width/o,i*=a.height/c}let l=this.filmOffset;l!==0&&(r+=e*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var el=class extends Qo{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,l=s+t,o=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,l-=u*this.view.offsetY,o=l-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,l,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},wd=class extends fu{constructor(){super(new el(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Er=class extends Ko{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ri.DEFAULT_UP),this.updateMatrix(),this.target=new ri,this.shadow=new wd}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Ia=-90,Pa=1,Ga=class extends ri{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new qn(Ia,Pa,e,t);s.layers=this.layers,this.add(s);let r=new qn(Ia,Pa,e,t);r.layers=this.layers,this.add(r);let a=new qn(Ia,Pa,e,t);a.layers=this.layers,this.add(a);let l=new qn(Ia,Pa,e,t);l.layers=this.layers,this.add(l);let o=new qn(Ia,Pa,e,t);o.layers=this.layers,this.add(o);let c=new qn(Ia,Pa,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,l,o]=t;for(let c of t)this.remove(c);if(e===ki)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(e===Na)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,l,o,c,u]=this.children,d=e.getRenderTarget(),f=e.getActiveCubeFace(),g=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;let A=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=A,e.setRenderTarget(i,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(d,f,g),e.xr.enabled=x,i.texture.needsPMREMUpdate=!0}},pu=class extends qn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var rf="\\[\\]\\.:\\/",gv=new RegExp("["+rf+"]","g"),af="[^"+rf+"]",xv="[^"+rf.replace("\\.","")+"]",vv=/((?:WC+[\/:])*)/.source.replace("WC",af),_v=/(WCOD+)?/.source.replace("WCOD",xv),yv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",af),Mv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",af),bv=new RegExp("^"+vv+_v+yv+Mv+"$"),Sv=["material","materials","bones","map"],Cc=["__proto__","constructor","prototype"],Cd=class{constructor(e,t,i){let s=i||pn.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},pn=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(gv,"")}static parseTrackName(e){let t=bv.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Sv.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let l=r[a];if(l.name===t||l.uuid===t)return l;let o=i(l.children);if(o)return o}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Tt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Cc.includes(i)||Cc.includes(t.objectIndex)||Cc.includes(s)||Cc.includes(r)){Et("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){Et("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Et("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Et("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Et("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Et("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){Et("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){Et("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;Et("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let l=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?l=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let o=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Et("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Et("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){Et("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}o=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(o=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(o=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[o],this.setValue=this.SetterByBindingTypeAndVersioning[o][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};pn.Composite=Cd;pn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};pn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};pn.prototype.GetterByBindingType=[pn.prototype._getValue_direct,pn.prototype._getValue_array,pn.prototype._getValue_arrayElement,pn.prototype._getValue_toArray];pn.prototype.SetterByBindingTypeAndVersioning=[[pn.prototype._setValue_direct,pn.prototype._setValue_direct_setNeedsUpdate,pn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[pn.prototype._setValue_array,pn.prototype._setValue_array_setNeedsUpdate,pn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[pn.prototype._setValue_arrayElement,pn.prototype._setValue_arrayElement_setNeedsUpdate,pn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[pn.prototype._setValue_fromArray,pn.prototype._setValue_fromArray_setNeedsUpdate,pn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var sA=new Float32Array(1);var df=class df{constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};df.prototype.isMatrix2=!0;var Fd=df;function of(n,e,t,i){let s=Av(i);switch(t){case qd:return n*e;case yu:return n*e/s.components*s.byteLength;case Mu:return n*e/s.components*s.byteLength;case Cr:return n*e*2/s.components*s.byteLength;case bu:return n*e*2/s.components*s.byteLength;case Zd:return n*e*3/s.components*s.byteLength;case us:return n*e*4/s.components*s.byteLength;case Su:return n*e*4/s.components*s.byteLength;case sl:case rl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case al:case ol:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Eu:case wu:return Math.max(n,16)*Math.max(e,8)/4;case Au:case Tu:return Math.max(n,8)*Math.max(e,8)/2;case Cu:case Fu:case Iu:case Pu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Ru:case ll:case Lu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Du:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Nu:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Uu:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Bu:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Ou:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case zu:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case ku:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Gu:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Vu:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Hu:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Wu:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Xu:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case ju:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Yu:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case qu:case Zu:case Ju:return Math.ceil(n/4)*Math.ceil(e/4)*16;case $u:case Ku:return Math.ceil(n/4)*Math.ceil(e/4)*8;case cl:case Qu:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Av(n){switch(n){case gi:case Wd:return{byteLength:1,components:1};case Wa:case Xd:case cs:return{byteLength:2,components:1};case vu:case _u:return{byteLength:2,components:4};case ls:case xu:case ai:return{byteLength:4,components:1};case jd:case Yd:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Tt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function D0(){let n=null,e=!1,t=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function Pv(n){let e=new WeakMap;function t(o,c){let u=o.array,d=o.usage,f=u.byteLength,g=n.createBuffer();n.bindBuffer(c,g),n.bufferData(c,u,d),o.onUploadCallback();let x;if(u instanceof Float32Array)x=n.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)x=n.HALF_FLOAT;else if(u instanceof Uint16Array)x=n.UNSIGNED_SHORT;else if(u instanceof Int16Array)x=n.SHORT;else if(u instanceof Uint32Array)x=n.UNSIGNED_INT;else if(u instanceof Int32Array)x=n.INT;else if(u instanceof Int8Array)x=n.BYTE;else if(u instanceof Uint8Array)x=n.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)x=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:g,type:x,bytesPerElement:u.BYTES_PER_ELEMENT,version:o.version,size:f}}function i(o,c,u){let d=c.array,f=c.updateRanges;if(n.bindBuffer(u,o),f.length===0)n.bufferSubData(u,0,d);else{f.sort(s);let g=0;for(let x=1;x<f.length;x++){let A=f[g],m=f[x];m.start<=A.start+A.count+1?A.count=Math.max(A.count,m.start+m.count-A.start):(++g,f[g]=m)}f.length=g+1;for(let x=0,A=f.length;x<A;x++){let m=f[x];n.bufferSubData(u,m.start*d.BYTES_PER_ELEMENT,d,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o,c){return o.start-c.start}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(n.deleteBuffer(c.buffer),e.delete(o))}function l(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let d=e.get(o);(!d||d.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let u=e.get(o);if(u===void 0)e.set(o,t(o,c));else if(u.version<o.version){if(u.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,o,c),u.version=o.version}}return{get:r,remove:a,update:l}}var Lv=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Dv=`#ifdef USE_ALPHAHASH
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
#endif`,Nv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Uv=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Bv=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ov=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,zv=`#ifdef USE_AOMAP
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
#endif`,kv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Gv=`#ifdef USE_BATCHING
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
#endif`,Vv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Hv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Wv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Xv=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,jv=`#ifdef USE_IRIDESCENCE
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
#endif`,Yv=`#ifdef USE_BUMPMAP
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
#endif`,qv=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Zv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Jv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,$v=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Kv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Qv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,e1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,t1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,n1=`#define PI 3.141592653589793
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
} // validated`,i1=`vec3 transformedNormal = objectNormal;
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
#endif`,s1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,r1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,a1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,o1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,l1="gl_FragColor = linearToOutputTexel( gl_FragColor );",c1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,u1=`#ifdef USE_ENVMAP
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
#endif`,h1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,d1=`#ifdef USE_ENVMAP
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
#endif`,f1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,p1=`#ifdef USE_ENVMAP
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
#endif`,m1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,g1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,x1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,v1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,_1=`#ifdef USE_GRADIENTMAP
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
}`,y1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,M1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,b1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,S1=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,A1=`#ifdef USE_ANISOTROPY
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
#endif`,E1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,T1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,w1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,C1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,F1=`PhysicalMaterial material;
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
#endif`,R1=`uniform sampler2D dfgLUT;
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
}`,I1=`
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
#endif`,P1=`#if defined( RE_IndirectDiffuse )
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
#endif`,L1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,D1=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,N1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,U1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,B1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,O1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,z1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,k1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,G1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,V1=`#if defined( USE_POINTS_UV )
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
#endif`,H1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,W1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,X1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,j1=`#if defined( USE_MORPHCOLORS )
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
#endif`,Y1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,q1=`#ifdef USE_MORPHTARGETS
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
#endif`,Z1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,J1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,$1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,K1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Q1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,e_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,t_=`#ifdef USE_NORMALMAP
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
#endif`,n_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,i_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,s_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,r_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,a_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,o_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,l_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,c_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,u_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,h_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,d_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,f_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,p_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,m_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,g_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,x_=`float getShadowMask() {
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
}`,v_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,__=`#ifdef USE_SKINNING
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
#endif`,y_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,M_=`#ifdef USE_SKINNING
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
#endif`,b_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,S_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,A_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,E_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,T_=`#ifdef USE_TRANSMISSION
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
#endif`,w_=`#ifdef USE_TRANSMISSION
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
#endif`,C_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,F_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,R_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,I_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,P_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,L_=`uniform sampler2D t2D;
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
}`,D_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,N_=`uniform float backgroundBlurriness;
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
}`,U_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,B_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,O_=`#include <common>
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
}`,z_=`#if DEPTH_PACKING == 3200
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
}`,k_=`#define DISTANCE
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
}`,G_=`#define DISTANCE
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
}`,V_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,H_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,W_=`uniform float scale;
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
}`,X_=`uniform vec3 diffuse;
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
}`,j_=`#include <common>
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
}`,Y_=`uniform vec3 diffuse;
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
}`,q_=`#define LAMBERT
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
}`,Z_=`#define LAMBERT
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
}`,J_=`#define MATCAP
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
}`,$_=`#define MATCAP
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
}`,K_=`#define NORMAL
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
}`,Q_=`#define NORMAL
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
}`,ey=`#define PHONG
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
}`,ty=`#define PHONG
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
}`,ny=`#define STANDARD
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
}`,iy=`#define STANDARD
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
}`,sy=`#define TOON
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
}`,ry=`#define TOON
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
}`,ay=`uniform float size;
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
}`,oy=`uniform vec3 diffuse;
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
}`,ly=`#include <common>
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
}`,cy=`uniform vec3 color;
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
}`,uy=`uniform float rotation;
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
}`,hy=`uniform vec3 diffuse;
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
}`,Ot={alphahash_fragment:Lv,alphahash_pars_fragment:Dv,alphamap_fragment:Nv,alphamap_pars_fragment:Uv,alphatest_fragment:Bv,alphatest_pars_fragment:Ov,aomap_fragment:zv,aomap_pars_fragment:kv,batching_pars_vertex:Gv,batching_vertex:Vv,begin_vertex:Hv,beginnormal_vertex:Wv,bsdfs:Xv,iridescence_fragment:jv,bumpmap_pars_fragment:Yv,clipping_planes_fragment:qv,clipping_planes_pars_fragment:Zv,clipping_planes_pars_vertex:Jv,clipping_planes_vertex:$v,color_fragment:Kv,color_pars_fragment:Qv,color_pars_vertex:e1,color_vertex:t1,common:n1,defaultnormal_vertex:i1,displacementmap_pars_vertex:s1,displacementmap_vertex:r1,emissivemap_fragment:a1,emissivemap_pars_fragment:o1,colorspace_fragment:l1,colorspace_pars_fragment:c1,envmap_fragment:u1,envmap_common_pars_fragment:h1,envmap_pars_fragment:d1,envmap_pars_vertex:f1,envmap_physical_pars_fragment:A1,envmap_vertex:p1,fog_vertex:m1,fog_pars_vertex:g1,fog_fragment:x1,fog_pars_fragment:v1,gradientmap_pars_fragment:_1,lightmap_pars_fragment:y1,lights_lambert_fragment:M1,lights_lambert_pars_fragment:b1,lights_pars_begin:S1,lights_toon_fragment:E1,lights_toon_pars_fragment:T1,lights_phong_fragment:w1,lights_phong_pars_fragment:C1,lights_physical_fragment:F1,lights_physical_pars_fragment:R1,lights_fragment_begin:I1,lights_fragment_maps:P1,lights_fragment_end:L1,lightprobes_pars_fragment:D1,logdepthbuf_fragment:N1,logdepthbuf_pars_fragment:U1,logdepthbuf_pars_vertex:B1,logdepthbuf_vertex:O1,map_fragment:z1,map_pars_fragment:k1,map_particle_fragment:G1,map_particle_pars_fragment:V1,metalnessmap_fragment:H1,metalnessmap_pars_fragment:W1,morphinstance_vertex:X1,morphcolor_vertex:j1,morphnormal_vertex:Y1,morphtarget_pars_vertex:q1,morphtarget_vertex:Z1,normal_fragment_begin:J1,normal_fragment_maps:$1,normal_pars_fragment:K1,normal_pars_vertex:Q1,normal_vertex:e_,normalmap_pars_fragment:t_,clearcoat_normal_fragment_begin:n_,clearcoat_normal_fragment_maps:i_,clearcoat_pars_fragment:s_,iridescence_pars_fragment:r_,opaque_fragment:a_,packing:o_,premultiplied_alpha_fragment:l_,project_vertex:c_,dithering_fragment:u_,dithering_pars_fragment:h_,roughnessmap_fragment:d_,roughnessmap_pars_fragment:f_,shadowmap_pars_fragment:p_,shadowmap_pars_vertex:m_,shadowmap_vertex:g_,shadowmask_pars_fragment:x_,skinbase_vertex:v_,skinning_pars_vertex:__,skinning_vertex:y_,skinnormal_vertex:M_,specularmap_fragment:b_,specularmap_pars_fragment:S_,tonemapping_fragment:A_,tonemapping_pars_fragment:E_,transmission_fragment:T_,transmission_pars_fragment:w_,uv_pars_fragment:C_,uv_pars_vertex:F_,uv_vertex:R_,worldpos_vertex:I_,background_vert:P_,background_frag:L_,backgroundCube_vert:D_,backgroundCube_frag:N_,cube_vert:U_,cube_frag:B_,depth_vert:O_,depth_frag:z_,distance_vert:k_,distance_frag:G_,equirect_vert:V_,equirect_frag:H_,linedashed_vert:W_,linedashed_frag:X_,meshbasic_vert:j_,meshbasic_frag:Y_,meshlambert_vert:q_,meshlambert_frag:Z_,meshmatcap_vert:J_,meshmatcap_frag:$_,meshnormal_vert:K_,meshnormal_frag:Q_,meshphong_vert:ey,meshphong_frag:ty,meshphysical_vert:ny,meshphysical_frag:iy,meshtoon_vert:sy,meshtoon_frag:ry,points_vert:ay,points_frag:oy,shadow_vert:ly,shadow_frag:cy,sprite_vert:uy,sprite_frag:hy},fl=class extends Ci{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Wo(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new as(5,5,5),r=new mi({name:"CubemapFromEquirect",uniforms:ia(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Zn,blending:Kr});r.uniforms.tEquirect.value=t;let a=new jt(s,r),l=t.minFilter;return t.minFilter===ta&&(t.minFilter=si),new Ga(1,10,this).update(e,a),t.minFilter=l,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}},sh=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Ga(1,10,null),this._boxMesh=new jt(new as(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let i;return e.mapping===Qs||e.mapping===wr?(this._cubemapMaterial===null&&(this._cubemapMaterial=p0(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=f0(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(t,0,i),t}render(e,t,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=p0(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=f0(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function rh(n,e,t){return new fl(n,{minFilter:ta,generateMipmaps:e,type:cs,colorSpace:No,depthBuffer:t})}function qa(n,e,t){return new mi({name:n,uniforms:e,vertexShader:Ot.cube_vert,fragmentShader:t,side:Zn,blending:Kr,depthTest:!1,depthWrite:!1})}function f0(n){return qa(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function p0(n){return qa(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var dy=256,m0=256,fy=512,mf=class{constructor(e){this._cubeMapGenerator=new sh(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,i=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(th(6/r),16),dy),l=Math.min(2*a,m0),o=2/l,c=2/a,u=Math.max(Math.sqrt(Math.max(r*r-c*c/3-o*o/6,0)),.25*c);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=rh(a,!1,!1),i.texture.minFilter=si);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=py());let f=this._blurMaterial.uniforms;return f.envMap.value=d.texture,f.falloff.value=-.5/(u*u),f.level.value=Math.log2(d.width/l),f.sourceSize.value=l,f.radius.value=a>16?Math.ceil(4*u/o):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===Qs||e.mapping===wr?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(th(s),m0),fy);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=rh(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function py(){return qa("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Ye={common:{diffuse:{value:new ut(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ft},alphaMap:{value:null},alphaMapTransform:{value:new Ft},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ft}},envmap:{envMap:{value:null},envMapRotation:{value:new Ft},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ft}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ft}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ft},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ft},normalScale:{value:new nt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ft},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ft}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ft}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ft}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ut(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new ut(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ft},alphaTest:{value:0},uvTransform:{value:new Ft}},sprite:{diffuse:{value:new ut(16777215)},opacity:{value:1},center:{value:new nt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ft},alphaMap:{value:null},alphaMapTransform:{value:new Ft},alphaTest:{value:0}}},Fs={basic:{uniforms:ei([Ye.common,Ye.specularmap,Ye.envmap,Ye.aomap,Ye.lightmap,Ye.fog]),vertexShader:Ot.meshbasic_vert,fragmentShader:Ot.meshbasic_frag},lambert:{uniforms:ei([Ye.common,Ye.specularmap,Ye.envmap,Ye.aomap,Ye.lightmap,Ye.emissivemap,Ye.bumpmap,Ye.normalmap,Ye.displacementmap,Ye.fog,Ye.lights,{emissive:{value:new ut(0)},envMapIntensity:{value:1}}]),vertexShader:Ot.meshlambert_vert,fragmentShader:Ot.meshlambert_frag},phong:{uniforms:ei([Ye.common,Ye.specularmap,Ye.envmap,Ye.aomap,Ye.lightmap,Ye.emissivemap,Ye.bumpmap,Ye.normalmap,Ye.displacementmap,Ye.fog,Ye.lights,{emissive:{value:new ut(0)},specular:{value:new ut(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ot.meshphong_vert,fragmentShader:Ot.meshphong_frag},standard:{uniforms:ei([Ye.common,Ye.envmap,Ye.aomap,Ye.lightmap,Ye.emissivemap,Ye.bumpmap,Ye.normalmap,Ye.displacementmap,Ye.roughnessmap,Ye.metalnessmap,Ye.fog,Ye.lights,{emissive:{value:new ut(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ot.meshphysical_vert,fragmentShader:Ot.meshphysical_frag},toon:{uniforms:ei([Ye.common,Ye.aomap,Ye.lightmap,Ye.emissivemap,Ye.bumpmap,Ye.normalmap,Ye.displacementmap,Ye.gradientmap,Ye.fog,Ye.lights,{emissive:{value:new ut(0)}}]),vertexShader:Ot.meshtoon_vert,fragmentShader:Ot.meshtoon_frag},matcap:{uniforms:ei([Ye.common,Ye.bumpmap,Ye.normalmap,Ye.displacementmap,Ye.fog,{matcap:{value:null}}]),vertexShader:Ot.meshmatcap_vert,fragmentShader:Ot.meshmatcap_frag},points:{uniforms:ei([Ye.points,Ye.fog]),vertexShader:Ot.points_vert,fragmentShader:Ot.points_frag},dashed:{uniforms:ei([Ye.common,Ye.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ot.linedashed_vert,fragmentShader:Ot.linedashed_frag},depth:{uniforms:ei([Ye.common,Ye.displacementmap]),vertexShader:Ot.depth_vert,fragmentShader:Ot.depth_frag},normal:{uniforms:ei([Ye.common,Ye.bumpmap,Ye.normalmap,Ye.displacementmap,{opacity:{value:1}}]),vertexShader:Ot.meshnormal_vert,fragmentShader:Ot.meshnormal_frag},sprite:{uniforms:ei([Ye.sprite,Ye.fog]),vertexShader:Ot.sprite_vert,fragmentShader:Ot.sprite_frag},background:{uniforms:{uvTransform:{value:new Ft},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ot.background_vert,fragmentShader:Ot.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ft}},vertexShader:Ot.backgroundCube_vert,fragmentShader:Ot.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ot.cube_vert,fragmentShader:Ot.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ot.equirect_vert,fragmentShader:Ot.equirect_frag},distance:{uniforms:ei([Ye.common,Ye.displacementmap,{referencePosition:{value:new j},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ot.distance_vert,fragmentShader:Ot.distance_frag},shadow:{uniforms:ei([Ye.lights,Ye.fog,{color:{value:new ut(0)},opacity:{value:1}}]),vertexShader:Ot.shadow_vert,fragmentShader:Ot.shadow_frag}};Fs.physical={uniforms:ei([Fs.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ft},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ft},clearcoatNormalScale:{value:new nt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ft},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ft},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ft},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ft},sheen:{value:0},sheenColor:{value:new ut(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ft},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ft},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ft},transmissionSamplerSize:{value:new nt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ft},attenuationDistance:{value:0},attenuationColor:{value:new ut(0)},specularColor:{value:new ut(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ft},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ft},anisotropyVector:{value:new nt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ft}}]),vertexShader:Ot.meshphysical_vert,fragmentShader:Ot.meshphysical_frag};var nh={r:0,b:0,g:0},my=new qt,N0=new Ft;N0.set(-1,0,0,0,1,0,0,0,1);function gy(n,e,t,i,s,r){let a=new ut(0),l=s===!0?0:1,o,c,u=null,d=0,f=null,g=new WeakMap,x=null;function A(L){let T=L.isScene===!0?L.background:null;if(T&&T.isTexture){let y=T.mapping;(y===Qs||y===wr||y===nl||y===il)&&L.backgroundBlurriness>0&&T.isPMREMTexture===!1?T=m(L):T=e.get(T)}return T}function m(L){let T=L.background,y=g.get(L);y===void 0&&(y={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){y.texture.removeEventListener("dispose",y.onTextureDispose),y.texture=null,y.renderTarget.dispose(),y.renderTarget=null}},g.set(L,y));let C=L.backgroundBlurriness;if(y.texture!==T||y.version!==T.pmremVersion||y.blurriness!==C){let G=T.image;if(!(G&&(T.isCubeTexture===!0?G.length===6&&G.includes(void 0)===!1:G.height>0)))return null;x===null&&(x=new mf(n)),y.renderTarget=x.fromTexture(T,C,y.renderTarget),y.texture!==T&&(y.texture!==null&&y.texture.removeEventListener("dispose",y.onTextureDispose),T.addEventListener("dispose",y.onTextureDispose),y.texture=T),y.version=T.pmremVersion,y.blurriness=C}return y.renderTarget.texture}function v(L){let T=!1,y=A(L);y===null?P(a,l):y&&y.isColor&&(P(y,1),T=!0);let C=n.xr.getEnvironmentBlendMode();C==="additive"?t.buffers.color.setClear(0,0,0,1,r):C==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||T)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function b(L,T){let y=A(T);y&&y.isCubeTexture?(c===void 0&&(c=new jt(new as(1,1,1),new mi({name:"BackgroundCubeMaterial",uniforms:ia(Fs.backgroundCube.uniforms),vertexShader:Fs.backgroundCube.vertexShader,fragmentShader:Fs.backgroundCube.fragmentShader,side:Zn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(C,G,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=y,c.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(my.makeRotationFromEuler(T.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(N0),c.material.toneMapped=Wt.getTransfer(y.colorSpace)!==Qt,(u!==y||d!==y.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,u=y,d=y.version,f=n.toneMapping),c.layers.enableAll(),L.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(o===void 0&&(o=new jt(new Jr(2,2),new mi({name:"BackgroundMaterial",uniforms:ia(Fs.background.uniforms),vertexShader:Fs.background.vertexShader,fragmentShader:Fs.background.fragmentShader,side:Tr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),o.geometry.deleteAttribute("normal"),Object.defineProperty(o.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(o)),o.material.uniforms.t2D.value=y,o.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,o.material.toneMapped=Wt.getTransfer(y.colorSpace)!==Qt,y.matrixAutoUpdate===!0&&y.updateMatrix(),o.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||d!==y.version||f!==n.toneMapping)&&(o.material.needsUpdate=!0,u=y,d=y.version,f=n.toneMapping),o.layers.enableAll(),L.unshift(o,o.geometry,o.material,0,0,null))}function P(L,T){L.getRGB(nh,sf(n)),t.buffers.color.setClear(nh.r,nh.g,nh.b,T,r)}function w(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),o!==void 0&&(o.geometry.dispose(),o.material.dispose(),o=void 0),g=new WeakMap,x!==null&&(x.dispose(),x=null)}return{getClearColor:function(){return a},setClearColor:function(L,T=1){a.set(L),l=T,P(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(L){l=L,P(a,l)},render:v,addToRenderList:b,dispose:w}}function xy(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,a=!1;function l(H,X,W,Q,Y){let ce=!1,K=d(H,Q,W,X);r!==K&&(r=K,c(r.object)),ce=g(H,Q,W,Y),ce&&x(H,Q,W,Y),Y!==null&&e.update(Y,n.ELEMENT_ARRAY_BUFFER),(ce||a)&&(a=!1,w(H,X,W,Q),Y!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(Y).buffer))}function o(){return n.createVertexArray()}function c(H){return n.bindVertexArray(H)}function u(H){return n.deleteVertexArray(H)}function d(H,X,W,Q){let Y=Q.wireframe===!0,ce=i[X.id];ce===void 0&&(ce={},i[X.id]=ce);let K=H.isInstancedMesh===!0?H.id:0,ee=ce[K];ee===void 0&&(ee={},ce[K]=ee);let te=ee[W.id];te===void 0&&(te={},ee[W.id]=te);let oe=te[Y];return oe===void 0&&(oe=f(o()),te[Y]=oe),oe}function f(H){let X=[],W=[],Q=[];for(let Y=0;Y<t;Y++)X[Y]=0,W[Y]=0,Q[Y]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:X,enabledAttributes:W,attributeDivisors:Q,object:H,attributes:{},index:null}}function g(H,X,W,Q){let Y=r.attributes,ce=X.attributes,K=0,ee=W.getAttributes();for(let te in ee)if(ee[te].location>=0){let ve=Y[te],_e=ce[te];if(_e===void 0&&(te==="instanceMatrix"&&H.instanceMatrix&&(_e=H.instanceMatrix),te==="instanceColor"&&H.instanceColor&&(_e=H.instanceColor)),ve===void 0||ve.attribute!==_e||_e&&ve.data!==_e.data)return!0;K++}return r.attributesNum!==K||r.index!==Q}function x(H,X,W,Q){let Y={},ce=X.attributes,K=0,ee=W.getAttributes();for(let te in ee)if(ee[te].location>=0){let ve=ce[te];ve===void 0&&(te==="instanceMatrix"&&H.instanceMatrix&&(ve=H.instanceMatrix),te==="instanceColor"&&H.instanceColor&&(ve=H.instanceColor));let _e={};_e.attribute=ve,ve&&ve.data&&(_e.data=ve.data),Y[te]=_e,K++}r.attributes=Y,r.attributesNum=K,r.index=Q}function A(){let H=r.newAttributes;for(let X=0,W=H.length;X<W;X++)H[X]=0}function m(H){v(H,0)}function v(H,X){let W=r.newAttributes,Q=r.enabledAttributes,Y=r.attributeDivisors;W[H]=1,Q[H]===0&&(n.enableVertexAttribArray(H),Q[H]=1),Y[H]!==X&&(n.vertexAttribDivisor(H,X),Y[H]=X)}function b(){let H=r.newAttributes,X=r.enabledAttributes;for(let W=0,Q=X.length;W<Q;W++)X[W]!==H[W]&&(n.disableVertexAttribArray(W),X[W]=0)}function P(H,X,W,Q,Y,ce,K){K===!0?n.vertexAttribIPointer(H,X,W,Y,ce):n.vertexAttribPointer(H,X,W,Q,Y,ce)}function w(H,X,W,Q){A();let Y=Q.attributes,ce=W.getAttributes(),K=X.defaultAttributeValues;for(let ee in ce){let te=ce[ee];if(te.location>=0){let oe=Y[ee];if(oe===void 0&&(ee==="instanceMatrix"&&H.instanceMatrix&&(oe=H.instanceMatrix),ee==="instanceColor"&&H.instanceColor&&(oe=H.instanceColor)),oe!==void 0){let ve=oe.normalized,_e=oe.itemSize,We=e.get(oe);if(We===void 0)continue;let q=We.buffer,ue=We.type,Ie=We.bytesPerElement,Le=ue===n.INT||ue===n.UNSIGNED_INT||oe.gpuType===xu;if(oe.isInterleavedBufferAttribute){let Re=oe.data,ot=Re.isInterleavedBuffer===!0?Re.stride:Re.itemSize,ie=oe.offset;if(Re.isInstancedInterleavedBuffer||Re.isInstancedBufferAttribute){for(let le=0;le<te.locationSize;le++)v(te.location+le,Re.meshPerAttribute);H.isInstancedMesh!==!0&&Q._maxInstanceCount===void 0&&(Q._maxInstanceCount=Re.meshPerAttribute*Re.count)}else for(let le=0;le<te.locationSize;le++)m(te.location+le);n.bindBuffer(n.ARRAY_BUFFER,q);for(let le=0;le<te.locationSize;le++)P(te.location+le,_e/te.locationSize,ue,ve,ot*Ie,(ie+_e/te.locationSize*le)*Ie,Le)}else{if(oe.isInstancedBufferAttribute){for(let Re=0;Re<te.locationSize;Re++)v(te.location+Re,oe.meshPerAttribute);H.isInstancedMesh!==!0&&Q._maxInstanceCount===void 0&&(Q._maxInstanceCount=oe.meshPerAttribute*oe.count)}else for(let Re=0;Re<te.locationSize;Re++)m(te.location+Re);n.bindBuffer(n.ARRAY_BUFFER,q);for(let Re=0;Re<te.locationSize;Re++)P(te.location+Re,_e/te.locationSize,ue,ve,_e*Ie,_e/te.locationSize*Re*Ie,Le)}}else if(K!==void 0){let ve=K[ee];if(ve!==void 0)switch(ve.length){case 2:n.vertexAttrib2fv(te.location,ve);break;case 3:n.vertexAttrib3fv(te.location,ve);break;case 4:n.vertexAttrib4fv(te.location,ve);break;default:n.vertexAttrib1fv(te.location,ve)}}}}b()}function L(){G();for(let H in i){let X=i[H];for(let W in X){let Q=X[W];for(let Y in Q){let ce=Q[Y];for(let K in ce)u(ce[K].object),delete ce[K];delete Q[Y]}}delete i[H]}}function T(H){if(i[H.id]===void 0)return;let X=i[H.id];for(let W in X){let Q=X[W];for(let Y in Q){let ce=Q[Y];for(let K in ce)u(ce[K].object),delete ce[K];delete Q[Y]}}delete i[H.id]}function y(H){for(let X in i){let W=i[X];for(let Q in W){let Y=W[Q];if(Y[H.id]===void 0)continue;let ce=Y[H.id];for(let K in ce)u(ce[K].object),delete ce[K];delete Y[H.id]}}}function C(H){for(let X in i){let W=i[X],Q=H.isInstancedMesh===!0?H.id:0,Y=W[Q];if(Y!==void 0){for(let ce in Y){let K=Y[ce];for(let ee in K)u(K[ee].object),delete K[ee];delete Y[ce]}delete W[Q],Object.keys(W).length===0&&delete i[X]}}}function G(){R(),a=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:l,reset:G,resetDefaultState:R,dispose:L,releaseStatesOfGeometry:T,releaseStatesOfObject:C,releaseStatesOfProgram:y,initAttributes:A,enableAttribute:m,disableUnusedAttributes:b}}function vy(n,e,t){let i;function s(o){i=o}function r(o,c){n.drawArrays(i,o,c),t.update(c,i,1)}function a(o,c,u){u!==0&&(n.drawArraysInstanced(i,o,c,u),t.update(c,i,u))}function l(o,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,o,0,c,0,u);let f=0;for(let g=0;g<u;g++)f+=c[g];t.update(f,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=l}function _y(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let y=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(y){return!(y!==us&&i.convert(y)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(y){let C=y===cs&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(y!==gi&&y!==ai&&!C&&i.convert(y)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function o(y){if(y==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=o(c);u!==c&&(Tt("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&Tt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&Tt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let g=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),A=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),v=n.getParameter(n.MAX_VERTEX_ATTRIBS),b=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),P=n.getParameter(n.MAX_VARYING_VECTORS),w=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),L=n.getParameter(n.MAX_SAMPLES),T=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:o,textureFormatReadable:a,textureTypeReadable:l,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:g,maxVertexTextures:x,maxTextureSize:A,maxCubemapSize:m,maxAttributes:v,maxVertexUniforms:b,maxVaryings:P,maxFragmentUniforms:w,maxSamples:L,samples:T}}function yy(n){let e=this,t=null,i=0,s=!1,r=!1,a=new rs,l=new Ft,o={value:null,needsUpdate:!1};this.uniform=o,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){let g=d.length!==0||f||i!==0||s;return s=f,i=d.length,g},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,f){t=u(d,f,0)},this.setState=function(d,f,g){let x=d.clippingPlanes,A=d.clipIntersection,m=d.clipShadows,v=n.get(d);if(!s||x===null||x.length===0||r&&!m)r?u(null):c();else{let b=r?0:i,P=b*4,w=v.clippingState||null;o.value=w,w=u(x,f,P,g);for(let L=0;L!==P;++L)w[L]=t[L];v.clippingState=w,this.numIntersection=A?this.numPlanes:0,this.numPlanes+=b}};function c(){o.value!==t&&(o.value=t,o.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(d,f,g,x){let A=d!==null?d.length:0,m=null;if(A!==0){if(m=o.value,x!==!0||m===null){let v=g+A*4,b=f.matrixWorldInverse;l.getNormalMatrix(b),(m===null||m.length<v)&&(m=new Float32Array(v));for(let P=0,w=g;P!==A;++P,w+=4)a.copy(d[P]).applyMatrix4(b,l),a.normal.toArray(m,w),m[w+3]=a.constant}o.value=m,o.needsUpdate=!0}return e.numPlanes=A,e.numIntersection=0,m}}var g0=256,My=3,by=20,U0=256,B0=16,Sy=3,Ay=new j,Ey=new ut,ja=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new sh(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:a=256,position:l=Ay}=r,o=this._renderer;this._setSize(a);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let d=o.autoClear,f=o.autoClearColor,g=o.autoClearDepth,x=o.autoClearStencil,A=e.background;o.autoClear=!0,o.autoClearColor=!0,o.autoClearDepth=!0,o.autoClearStencil=!0,A===null&&(e.background=o.getClearColor(Ey));let m=new Ga(i,s,u);return m.position.copy(l),m.update(o,e),o.autoClear=d,o.autoClearColor=f,o.autoClearDepth=g,o.autoClearStencil=x,e.background=A,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(g0,th(e))}_fromTexture(e,t){e.mapping===Qs||e.mapping===wr?this._setSize(e.image.length===0?g0:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=rh(e,!1,!1),i=Math.log2(e)-My;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=rh(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Ty(),this._integrationMaterial=wy());let t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/B0);for(let a=0;a<=i;a++){let l=n.lodToRoughness(a,i);if(a>i-Sy)r.roughness.value=l,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let o=l>0?Math.log2(t)+.5*Math.log2(6/(U0*Math.pow(l,4)))+.5:0;s.roughness.value=l,s.lodBias.value=o,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Cy());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,i),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,i)}};function Ty(){return qa("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${U0}u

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
	`)}function wy(){return qa("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:B0}},`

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
	`)}function Cy(){return qa("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${by}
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
	`)}function Fy(n){let e=new WeakMap,t=new WeakMap,i=null;function s(f,g=!1){return f==null?null:g?a(f):r(f)}function r(f){if(f&&f.isTexture){let g=f.mapping;if(g===nl||g===il)if(e.has(f)){let x=e.get(f).texture;return l(x,f.mapping)}else{let x=f.image;if(x&&x.height>0){let A=new fl(x.height);return A.fromEquirectangularTexture(n,f),e.set(f,A),f.addEventListener("dispose",c),l(A.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let g=f.mapping,x=g===nl||g===il,A=g===Qs||g===wr;if(x||A){let m=t.get(f),v=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==v)return i===null&&(i=new ja(n)),m=x?i.fromEquirectangular(f,m):i.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),m.texture;if(m!==void 0)return m.texture;{let b=f.image;return x&&b&&b.height>0||A&&b&&o(b)?(i===null&&(i=new ja(n)),m=x?i.fromEquirectangular(f):i.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),f.addEventListener("dispose",u),m.texture):null}}}return f}function l(f,g){return g===nl?f.mapping=Qs:g===il&&(f.mapping=wr),f}function o(f){let g=0,x=6;for(let A=0;A<x;A++)f[A]!==void 0&&g++;return g===x}function c(f){let g=f.target;g.removeEventListener("dispose",c);let x=e.get(g);x!==void 0&&(e.delete(g),x.dispose())}function u(f){let g=f.target;g.removeEventListener("dispose",u);let x=t.get(g);x!==void 0&&(t.delete(g),x.dispose())}function d(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:d}}function Ry(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&_s("WebGLRenderer: "+i+" extension not supported."),s}}}function Iy(n,e,t,i){let s={},r=new WeakMap,a=new FinalizationRegistry(x=>delete s[x]);function l(x){o(x.target)}function o(x){x.index!==null&&e.remove(x.index);for(let m in x.attributes)e.remove(x.attributes[m]);x.removeEventListener("dispose",l),delete s[x.id],a.unregister(x);let A=r.get(x);A&&(e.remove(A),r.delete(x)),i.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,t.memory.geometries--}function c(x,A){return s[A.id]!==void 0||(A.addEventListener("dispose",l),s[A.id]=new WeakRef(A),a.register(A,A.id,A),t.memory.geometries++),A}function u(x){let A=x.attributes;for(let m in A)e.update(A[m],n.ARRAY_BUFFER)}function d(x){let A=x.index,m=x.attributes.position,v=0;if(m===void 0)return;let b=A!==null?A.count:m.count-1,P=m.count>=65535?qr:Yr,w=new P(Math.ceil(b/3)*6,1),L=w.array;if(A!==null){let y=A.array;v=A.version;for(let C=0,G=0;C<b;C+=3){let R=y[C+0],H=y[C+1],X=y[C+2];L[G++]=R,L[G++]=H,L[G++]=H,L[G++]=X,L[G++]=X,L[G++]=R}}else{v=m.version;for(let y=0,C=0;y<b;y+=3){let G=y+0,R=y+1,H=y+2;L[C++]=G,L[C++]=R,L[C++]=R,L[C++]=H,L[C++]=H,L[C++]=G}}w.version=v;let T=r.get(x);T&&e.remove(T),r.set(x,w)}function f(x){let A=r.get(x);if(A){let m=x.index;m!==null&&A.version<m.version&&d(x)}else d(x);return r.get(x)}function g(){for(let x in s){let A=s[x].deref();A!==void 0&&o(A)}}return{get:c,update:u,getWireframeAttribute:f,dispose:g}}function Py(n,e,t){let i;function s(d){i=d}let r,a;function l(d){r=d.type,a=d.bytesPerElement}function o(d,f){n.drawElements(i,f,r,d*a),t.update(f,i,1)}function c(d,f,g){g!==0&&(n.drawElementsInstanced(i,f,r,d*a,g),t.update(f,i,g))}function u(d,f,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,d,0,g);let A=0;for(let m=0;m<g;m++)A+=f[m];t.update(A,i,1)}this.setMode=s,this.setIndex=l,this.render=o,this.renderInstances=c,this.renderMultiDraw=u}function Ly(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,l){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=l*(r/3);break;case n.LINES:t.lines+=l*(r/2);break;case n.LINE_STRIP:t.lines+=l*(r-1);break;case n.LINE_LOOP:t.lines+=l*r;break;case n.POINTS:t.points+=l*r;break;default:Et("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function Dy(n,e,t){let i=new WeakMap,s=new cn;function r(a,l,o){let c=a.morphTargetInfluences,u=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,d=u!==void 0?u.length:0,f=i.get(l);if(f===void 0||f.count!==d){let G=function(){y.dispose(),i.delete(l),l.removeEventListener("dispose",G)};f!==void 0&&f.texture.dispose();let g=l.morphAttributes.position!==void 0,x=l.morphAttributes.normal!==void 0,A=l.morphAttributes.color!==void 0,m=l.morphAttributes.position||[],v=l.morphAttributes.normal||[],b=l.morphAttributes.color||[],P=0;g===!0&&(P=1),x===!0&&(P=2),A===!0&&(P=3);let w=l.attributes.position.count*P,L=1;w>e.maxTextureSize&&(L=Math.ceil(w/e.maxTextureSize),w=e.maxTextureSize);let T=new Float32Array(w*L*4*d),y=new Oo(T,w,L,d);y.type=ai,y.needsUpdate=!0;let C=P*4;for(let R=0;R<d;R++){let H=m[R],X=v[R],W=b[R],Q=w*L*4*R;for(let Y=0;Y<H.count;Y++){let ce=Y*C;g===!0&&(s.fromBufferAttribute(H,Y),T[Q+ce+0]=s.x,T[Q+ce+1]=s.y,T[Q+ce+2]=s.z,T[Q+ce+3]=0),x===!0&&(s.fromBufferAttribute(X,Y),T[Q+ce+4]=s.x,T[Q+ce+5]=s.y,T[Q+ce+6]=s.z,T[Q+ce+7]=0),A===!0&&(s.fromBufferAttribute(W,Y),T[Q+ce+8]=s.x,T[Q+ce+9]=s.y,T[Q+ce+10]=s.z,T[Q+ce+11]=W.itemSize===4?s.w:1)}}f={count:d,texture:y,size:new nt(w,L)},i.set(l,f),l.addEventListener("dispose",G)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)o.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let g=0;for(let A=0;A<c.length;A++)g+=c[A];let x=l.morphTargetsRelative?1:1-g;o.getUniforms().setValue(n,"morphTargetBaseInfluence",x),o.getUniforms().setValue(n,"morphTargetInfluences",c)}o.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),o.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function Ny(n,e,t,i,s){let r=new WeakMap;function a(c){let u=s.render.frame,d=c.geometry,f=e.get(c,d);if(r.get(f)!==u&&(e.update(f),r.set(f,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),r.get(c)!==u&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let g=c.skeleton;r.get(g)!==u&&(g.update(),r.set(g,u))}return f}function l(){r=new WeakMap}function o(c){let u=c.target;u.removeEventListener("dispose",o),i.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:l}}var Uy={[Ud]:"LINEAR_TONE_MAPPING",[Bd]:"REINHARD_TONE_MAPPING",[Od]:"CINEON_TONE_MAPPING",[zd]:"ACES_FILMIC_TONE_MAPPING",[Gd]:"AGX_TONE_MAPPING",[ea]:"NEUTRAL_TONE_MAPPING",[kd]:"CUSTOM_TONE_MAPPING"};function By(n,e,t,i,s,r){let a=new Ci(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),l=null,o=null,c=null,u=new In;u.setAttribute("position",new Zt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Zt([0,2,0,0,2,0],2));let d=new eu({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new jt(u,d),g=new el(-1,1,1,-1,0,1),x=null,A=null,m=!1,v,b=null,P=[],w=!1,L=performance.now();this.setSize=function(T,y){a.setSize(T,y),l!==null&&l.setSize(T,y),o!==null&&o.setSize(T,y);for(let C=0;C<P.length;C++){let G=P[C];G.setSize&&G.setSize(T,y)}},this.setEffects=function(T){P=T,w=P.length>0&&P[0].isRenderPass===!0;let y=a.width,C=a.height;P.length>0&&l===null&&(l=new Ci(y,C,{type:cs,depthBuffer:!1,stencilBuffer:!1}),o=new Ci(y,C,{type:cs,depthBuffer:!1,stencilBuffer:!1}));let G=s===!0&&P.some(R=>R.needsDepthTexture===!0);G!==(a.depthTexture!==null)&&(G===!0&&c===null&&(c=new Zs(y,C),r===!0&&(c.format=ws,c.type=na)),a.dispose(),a.depthTexture=G?c:null,a.resolveDepthBuffer=G,a.storeMultisampledDepthBuffer=G);for(let R=0;R<P.length;R++){let H=P[R];H.setSize&&H.setSize(y,C),G&&H.needsDepthTexture===!0&&H.setDepthTexture&&H.setDepthTexture(c)}},this.begin=function(T,y){if(m||T.toneMapping===Ts&&P.length===0)return!1;if(b=y,y!==null){let C=y.width,G=y.height;(a.width!==C||a.height!==G)&&this.setSize(C,G)}return w===!1&&T.setRenderTarget(a),v=T.toneMapping,T.toneMapping=Ts,!0},this.hasRenderPass=function(){return w},this.end=function(T){T.toneMapping=v,m=!0;let y=performance.now(),C=(y-L)/1e3;L=y;let G=a,R=l;for(let H=0;H<P.length;H++){let X=P[H];X.enabled!==!1&&(X.render(T,R,G,C),X.needsSwap!==!1&&(G=R,R=R===l?o:l))}if(x!==T.outputColorSpace||A!==T.toneMapping){x=T.outputColorSpace,A=T.toneMapping,d.defines={},Wt.getTransfer(x)===Qt&&(d.defines.SRGB_TRANSFER="");let H=Uy[A];H&&(d.defines[H]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=G.texture,T.setRenderTarget(b),T.render(f,g),b=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),l!==null&&l.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var O0=new pi,z0=new Zs(1,1),k0=new Xo(1),G0=new Oo,V0=new Wc,H0=new Wo,x0=[],v0=[],_0=new Float32Array(16),y0=new Float32Array(9),M0=new Float32Array(4);function Za(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=x0[s];if(r===void 0&&(r=new Float32Array(s),x0[s]=r),e!==0){i.toArray(r,0);for(let a=1,l=0;a!==e;++a)l+=t,n[a].toArray(r,l)}return r}function Gn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Vn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function ah(n,e){let t=v0[e];t===void 0&&(t=new Int32Array(e),v0[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Oy(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function zy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Gn(t,e))return;n.uniform2fv(this.addr,e),Vn(t,e)}}function ky(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Gn(t,e))return;n.uniform3fv(this.addr,e),Vn(t,e)}}function Gy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Gn(t,e))return;n.uniform4fv(this.addr,e),Vn(t,e)}}function Vy(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Gn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Vn(t,e)}else{if(Gn(t,i))return;M0.set(i),n.uniformMatrix2fv(this.addr,!1,M0),Vn(t,i)}}function Hy(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Gn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Vn(t,e)}else{if(Gn(t,i))return;y0.set(i),n.uniformMatrix3fv(this.addr,!1,y0),Vn(t,i)}}function Wy(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Gn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Vn(t,e)}else{if(Gn(t,i))return;_0.set(i),n.uniformMatrix4fv(this.addr,!1,_0),Vn(t,i)}}function Xy(n,e){let t=this.cache;e=Number(e),t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function jy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Gn(t,e))return;n.uniform2iv(this.addr,e),Vn(t,e)}}function Yy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Gn(t,e))return;n.uniform3iv(this.addr,e),Vn(t,e)}}function qy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Gn(t,e))return;n.uniform4iv(this.addr,e),Vn(t,e)}}function Zy(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Jy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Gn(t,e))return;n.uniform2uiv(this.addr,e),Vn(t,e)}}function $y(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Gn(t,e))return;n.uniform3uiv(this.addr,e),Vn(t,e)}}function Ky(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Gn(t,e))return;n.uniform4uiv(this.addr,e),Vn(t,e)}}function oh(n){return n.version===0&&(n.compareFunction=Kd,n.needsUpdate=!0),n}function Qy(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=oh(z0):r=O0,t.setTexture2D(e||r,s)}function eM(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||V0,s)}function tM(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=oh(k0):r=H0,t.setTextureCube(e||r,s)}function nM(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||G0,s)}function iM(n){switch(n){case 5126:return Oy;case 35664:return zy;case 35665:return ky;case 35666:return Gy;case 35674:return Vy;case 35675:return Hy;case 35676:return Wy;case 5124:case 35670:return Xy;case 35667:case 35671:return jy;case 35668:case 35672:return Yy;case 35669:case 35673:return qy;case 5125:return Zy;case 36294:return Jy;case 36295:return $y;case 36296:return Ky;case 35678:case 36198:case 36298:case 36306:case 35682:return Qy;case 35679:case 36299:case 36307:return eM;case 35680:case 36300:case 36308:case 36293:return tM;case 36289:case 36303:case 36311:case 36292:return nM}}function sM(n,e){n.uniform1fv(this.addr,e)}function rM(n,e){let t=Za(e,this.size,2);n.uniform2fv(this.addr,t)}function aM(n,e){let t=Za(e,this.size,3);n.uniform3fv(this.addr,t)}function oM(n,e){let t=Za(e,this.size,4);n.uniform4fv(this.addr,t)}function lM(n,e){let t=Za(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function cM(n,e){let t=Za(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function uM(n,e){let t=Za(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function hM(n,e){n.uniform1iv(this.addr,e)}function dM(n,e){n.uniform2iv(this.addr,e)}function fM(n,e){n.uniform3iv(this.addr,e)}function pM(n,e){n.uniform4iv(this.addr,e)}function mM(n,e){n.uniform1uiv(this.addr,e)}function gM(n,e){n.uniform2uiv(this.addr,e)}function xM(n,e){n.uniform3uiv(this.addr,e)}function vM(n,e){n.uniform4uiv(this.addr,e)}function _M(n,e,t){let i=this.cache,s=e.length,r=ah(t,s);Gn(i,r)||(n.uniform1iv(this.addr,r),Vn(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=oh(z0):a=O0;for(let l=0;l!==s;++l)t.setTexture2D(e[l]||a,r[l])}function yM(n,e,t){let i=this.cache,s=e.length,r=ah(t,s);Gn(i,r)||(n.uniform1iv(this.addr,r),Vn(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||V0,r[a])}function MM(n,e,t){let i=this.cache,s=e.length,r=ah(t,s);Gn(i,r)||(n.uniform1iv(this.addr,r),Vn(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=oh(k0):a=H0;for(let l=0;l!==s;++l)t.setTextureCube(e[l]||a,r[l])}function bM(n,e,t){let i=this.cache,s=e.length,r=ah(t,s);Gn(i,r)||(n.uniform1iv(this.addr,r),Vn(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||G0,r[a])}function SM(n){switch(n){case 5126:return sM;case 35664:return rM;case 35665:return aM;case 35666:return oM;case 35674:return lM;case 35675:return cM;case 35676:return uM;case 5124:case 35670:return hM;case 35667:case 35671:return dM;case 35668:case 35672:return fM;case 35669:case 35673:return pM;case 5125:return mM;case 36294:return gM;case 36295:return xM;case 36296:return vM;case 35678:case 36198:case 36298:case 36306:case 35682:return _M;case 35679:case 36299:case 36307:return yM;case 35680:case 36300:case 36308:case 36293:return MM;case 36289:case 36303:case 36311:case 36292:return bM}}var gf=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=iM(t.type)}},xf=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=SM(t.type)}},vf=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let l=s[r];l.setValue(e,t[l.id],i)}}},ff=/(\w+)(\])?(\[|\.)?/g;function b0(n,e){n.seq.push(e),n.map[e.id]=e}function AM(n,e,t){let i=n.name,s=i.length;for(ff.lastIndex=0;;){let r=ff.exec(i),a=ff.lastIndex,l=r[1],o=r[2]==="]",c=r[3];if(o&&(l=l|0),c===void 0||c==="["&&a+2===s){b0(t,c===void 0?new gf(l,n,e):new xf(l,n,e));break}else{let d=t.map[l];d===void 0&&(d=new vf(l),b0(t,d)),t=d}}}var Xa=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let l=e.getActiveUniform(t,a),o=e.getUniformLocation(t,l.name);AM(l,o,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){let l=t[r],o=i[l.id];o.needsUpdate!==!1&&l.setValue(e,o.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&i.push(a)}return i}};function S0(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var EM=37297,TM=0;function wM(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let l=a+1;i.push(`${l===e?">":" "} ${l}: ${t[a]}`)}return i.join(`
`)}var A0=new Ft;function CM(n){Wt._getMatrix(A0,Wt.workingColorSpace,n);let e=`mat3( ${A0.elements.map(t=>t.toFixed(4))} )`;switch(Wt.getTransfer(n)){case Uo:return[e,"LinearTransferOETF"];case Qt:return[e,"sRGBTransferOETF"];default:return Tt("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function E0(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let l=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+wM(n.getShaderSource(e),l)}else return r}function FM(n,e){let t=CM(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var RM={[Ud]:"Linear",[Bd]:"Reinhard",[Od]:"Cineon",[zd]:"ACESFilmic",[Gd]:"AgX",[ea]:"Neutral",[kd]:"Custom"};function IM(n,e){let t=RM[e];return t===void 0?(Tt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var ih=new j;function PM(){Wt.getLuminanceCoefficients(ih);let n=ih.x.toFixed(4),e=ih.y.toFixed(4),t=ih.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function LM(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(dl).join(`
`)}function DM(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function NM(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),a=r.name,l=1;r.type===n.FLOAT_MAT2&&(l=2),r.type===n.FLOAT_MAT3&&(l=3),r.type===n.FLOAT_MAT4&&(l=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:l}}return t}function dl(n){return n!==""}function T0(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function w0(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var UM=/^[ \t]*#include +<([\w\d./]+)>/gm;function _f(n){return n.replace(UM,BM)}function BM(n,e){let t=Ot[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return _f(t)}var OM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function C0(n){return n.replace(OM,zM)}function zM(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function F0(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}var kM={[$r]:"SHADOWMAP_TYPE_PCF",[Va]:"SHADOWMAP_TYPE_VSM"};function GM(n){return kM[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var VM={[wr]:"ENVMAP_MODE_REFRACTION"};function HM(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":VM[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var WM={[Nd]:"ENVMAP_BLENDING_MULTIPLY",[Ym]:"ENVMAP_BLENDING_MIX",[qm]:"ENVMAP_BLENDING_ADD"};function XM(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":WM[n.combine]||"ENVMAP_BLENDING_NONE"}function jM(n,e,t,i){let s=n.getContext(),r=t.defines,a=t.vertexShader,l=t.fragmentShader,o=GM(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=HM(t),d=XM(t),f=LM(t),g=DM(r),x=s.createProgram(),A,m,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(A=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(dl).join(`
`),A.length>0&&(A+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(dl).join(`
`),m.length>0&&(m+=`
`)):(A=[F0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+o:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(dl).join(`
`),m=[F0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+o:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ts?"#define TONE_MAPPING":"",t.toneMapping!==Ts?Ot.tonemapping_pars_fragment:"",t.toneMapping!==Ts?IM("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ot.colorspace_pars_fragment,FM("linearToOutputTexel",t.outputColorSpace),PM(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(dl).join(`
`)),a=_f(a),a=T0(a,t),a=w0(a,t),l=_f(l),l=T0(l,t),l=w0(l,t),a=C0(a),l=C0(l),t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,A=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+A,m=["#define varying in",t.glslVersion===Qd?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Qd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let b=v+A+a,P=v+m+l,w=S0(s,s.VERTEX_SHADER,b),L=S0(s,s.FRAGMENT_SHADER,P);s.attachShader(x,w),s.attachShader(x,L),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function T(R){if(n.debug.checkShaderErrors){let H=s.getProgramInfoLog(x)||"",X=s.getShaderInfoLog(w)||"",W=s.getShaderInfoLog(L)||"",Q=H.trim(),Y=X.trim(),ce=W.trim(),K=!0,ee=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(K=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,w,L);else{let te=E0(s,w,"vertex"),oe=E0(s,L,"fragment");Et("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+Q+`
`+te+`
`+oe)}else Q!==""?Tt("WebGLProgram: Program Info Log:",Q):(Y===""||ce==="")&&(ee=!1);ee&&(R.diagnostics={runnable:K,programLog:Q,vertexShader:{log:Y,prefix:A},fragmentShader:{log:ce,prefix:m}})}s.deleteShader(w),s.deleteShader(L),y=new Xa(s,x),C=NM(s,x)}let y;this.getUniforms=function(){return y===void 0&&T(this),y};let C;this.getAttributes=function(){return C===void 0&&T(this),C};let G=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return G===!1&&(G=s.getProgramParameter(x,EM)),G},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=TM++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=w,this.fragmentShader=L,this}var YM=0,yf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Mf(e),t.set(e,i)),i}},Mf=class{constructor(e){this.id=YM++,this.code=e,this.usedTimes=0}};function qM(n){return n===Cr||n===ll||n===cl}function ZM(n,e,t,i,s,r){let a=new zo,l=new yf,o=new Set,c=[],u=new Map,d=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(y){return o.add(y),y===0?"uv":`uv${y}`}function x(y,C,G,R,H,X){let W=R.fog,Q=H.geometry,Y=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?R.environment:null,ce=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,K=e.get(y.envMap||Y,ce),ee=f[y.type],te=i.precision;y.precision!==null&&(te=i.getMaxPrecision(y.precision),te!==y.precision&&Tt("WebGLProgram.getParameters:",y.precision,"not supported, using",te,"instead."));let oe=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,ve=oe!==void 0?oe.length:0,_e=0;Q.morphAttributes.position!==void 0&&(_e=1),Q.morphAttributes.normal!==void 0&&(_e=2),Q.morphAttributes.color!==void 0&&(_e=3);let We,q,ue,Ie;if(ee){let S=Fs[ee];We=S.vertexShader,q=S.fragmentShader}else{We=y.vertexShader,q=y.fragmentShader;let S=l.getVertexShaderStage(y),E=l.getFragmentShaderStage(y);l.update(y,S,E),ue=S.id,Ie=E.id}let Le=n.getRenderTarget(),Re=n.state.buffers.depth.getReversed(),ot=H.isInstancedMesh===!0,ie=H.isBatchedMesh===!0,le=!!y.map,Te=!!y.matcap,Se=!!K,xe=Se&&K.isPMREMTexture===!0,lt=!!y.aoMap,ht=!!y.lightMap,Yt=!!y.bumpMap&&y.wireframe===!1,Ut=!!y.normalMap,Tn=!!y.displacementMap,wn=!!y.emissiveMap,Cn=!!y.metalnessMap,Nn=!!y.roughnessMap,Un=y.anisotropy>0,J=y.clearcoat>0,Fn=y.diffuseRoughness>0,$t=y.dispersion>0,an=y.retroreflectivity>0,Ve=y.iridescence>0,Rn=y.sheen>0,pt=y.transmission>0,St=Un&&!!y.anisotropyMap,U=J&&!!y.clearcoatMap,F=J&&!!y.clearcoatNormalMap,se=J&&!!y.clearcoatRoughnessMap,we=Fn&&!!y.diffuseRoughnessMap,ge=Ve&&!!y.iridescenceMap,Oe=Ve&&!!y.iridescenceThicknessMap,ze=Rn&&!!y.sheenColorMap,pe=Rn&&!!y.sheenRoughnessMap,me=!!y.specularMap,ke=!!y.specularColorMap,et=!!y.specularIntensityMap,V=pt&&!!y.transmissionMap,he=pt&&!!y.thicknessMap,Ee=!!y.gradientMap,De=!!y.alphaMap,He=y.alphaTest>0,je=!!y.alphaHash,xt=!!y.extensions,Me=Ts;y.toneMapped&&(Le===null||Le.isXRRenderTarget===!0)&&(Me=n.toneMapping);let Nt=xe?K.isCompressedCubeTexture?K.image[0].mipmaps:K.mipmaps:null,_={shaderID:ee,shaderType:y.type,shaderName:y.name,vertexShader:We,fragmentShader:q,defines:y.defines,customVertexShaderID:ue,customFragmentShaderID:Ie,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:te,batching:ie,batchingColor:ie&&H._colorsTexture!==null,instancing:ot,instancingColor:ot&&H.instanceColor!==null,instancingMorph:ot&&H.morphTexture!==null,outputColorSpace:Le===null?n.outputColorSpace:Le.isXRRenderTarget===!0?Le.texture.colorSpace:Wt.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:le,matcap:Te,envMap:Se,envMapMode:Se&&K.mapping,envMapPMREM:xe,envMapMaxLod:xe?Nt.length-1:null,envMapSize:xe?Nt[0].width:null,aoMap:lt,lightMap:ht,bumpMap:Yt,normalMap:Ut,displacementMap:Tn,emissiveMap:wn,normalMapObjectSpace:Ut&&y.normalMapType===$m,normalMapTangentSpace:Ut&&y.normalMapType===eh,packedNormalMap:Ut&&y.normalMapType===eh&&qM(y.normalMap.format),metalnessMap:Cn,roughnessMap:Nn,anisotropy:Un,anisotropyMap:St,clearcoat:J,clearcoatMap:U,clearcoatNormalMap:F,clearcoatRoughnessMap:se,diffuseRoughness:Fn,diffuseRoughnessMap:we,dispersion:$t,retroreflection:an,iridescence:Ve,iridescenceMap:ge,iridescenceThicknessMap:Oe,sheen:Rn,sheenColorMap:ze,sheenRoughnessMap:pe,specularMap:me,specularColorMap:ke,specularIntensityMap:et,transmission:pt,transmissionMap:V,thicknessMap:he,gradientMap:Ee,opaque:y.transparent===!1&&y.blending===Ha&&y.alphaToCoverage===!1,alphaMap:De,alphaTest:He,alphaHash:je,combine:y.combine,mapUv:le&&g(y.map.channel),aoMapUv:lt&&g(y.aoMap.channel),lightMapUv:ht&&g(y.lightMap.channel),bumpMapUv:Yt&&g(y.bumpMap.channel),normalMapUv:Ut&&g(y.normalMap.channel),displacementMapUv:Tn&&g(y.displacementMap.channel),emissiveMapUv:wn&&g(y.emissiveMap.channel),metalnessMapUv:Cn&&g(y.metalnessMap.channel),roughnessMapUv:Nn&&g(y.roughnessMap.channel),anisotropyMapUv:St&&g(y.anisotropyMap.channel),clearcoatMapUv:U&&g(y.clearcoatMap.channel),clearcoatNormalMapUv:F&&g(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:se&&g(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:we&&g(y.diffuseRoughnessMap.channel),iridescenceMapUv:ge&&g(y.iridescenceMap.channel),iridescenceThicknessMapUv:Oe&&g(y.iridescenceThicknessMap.channel),sheenColorMapUv:ze&&g(y.sheenColorMap.channel),sheenRoughnessMapUv:pe&&g(y.sheenRoughnessMap.channel),specularMapUv:me&&g(y.specularMap.channel),specularColorMapUv:ke&&g(y.specularColorMap.channel),specularIntensityMapUv:et&&g(y.specularIntensityMap.channel),transmissionMapUv:V&&g(y.transmissionMap.channel),thicknessMapUv:he&&g(y.thicknessMap.channel),alphaMapUv:De&&g(y.alphaMap.channel),vertexTangents:!!Q.attributes.tangent&&(Ut||Un),vertexNormals:!!Q.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,pointsUvs:H.isPoints===!0&&!!Q.attributes.uv&&(le||De),fog:!!W,useFog:y.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||Q.attributes.normal===void 0&&Ut===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:Re,skinning:H.isSkinnedMesh===!0,hasPositionAttribute:Q.attributes.position!==void 0,morphTargets:Q.morphAttributes.position!==void 0,morphNormals:Q.morphAttributes.normal!==void 0,morphColors:Q.morphAttributes.color!==void 0,morphTargetsCount:ve,morphTextureStride:_e,numSunLights:C.sun.length,numDirLights:C.directional.length,numPointLights:C.point.length,numSpotLights:C.spot.length,numSpotLightMaps:C.spotLightMap.length,numRectAreaLights:C.rectArea.length,numHemiLights:C.hemi.length,numSunLightShadows:C.sunShadowMap.length,numDirLightShadows:C.directionalShadowMap.length,numPointLightShadows:C.pointShadowMap.length,numSpotLightShadows:C.spotShadowMap.length,numSpotLightShadowsWithMaps:C.numSpotLightShadowsWithMaps,numLightProbeGrids:X.filter(S=>S.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:y.dithering,shadowMapEnabled:n.shadowMap.enabled&&G.length>0,shadowMapType:n.shadowMap.type,toneMapping:Me,decodeVideoTexture:le&&y.map.isVideoTexture===!0&&Wt.getTransfer(y.map.colorSpace)===Qt,decodeVideoTextureEmissive:wn&&y.emissiveMap.isVideoTexture===!0&&Wt.getTransfer(y.emissiveMap.colorSpace)===Qt,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Es,flipSided:y.side===Zn,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:xt&&y.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(xt&&y.extensions.multiDraw===!0||ie)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return _.vertexUv1s=o.has(1),_.vertexUv2s=o.has(2),_.vertexUv3s=o.has(3),o.clear(),_}function A(y){let C=[];if(y.shaderID?C.push(y.shaderID):(C.push(y.customVertexShaderID),C.push(y.customFragmentShaderID)),y.defines!==void 0)for(let G in y.defines)C.push(G),C.push(y.defines[G]);return y.isRawShaderMaterial===!1&&(m(C,y),v(C,y)),C.push(y.customProgramCacheKey),C.join()}function m(y,C){y.push(C.precision),y.push(C.outputColorSpace),y.push(C.envMapMode),y.push(C.envMapPMREM),y.push(C.envMapMaxLod),y.push(C.envMapSize),y.push(C.mapUv),y.push(C.alphaMapUv),y.push(C.lightMapUv),y.push(C.aoMapUv),y.push(C.bumpMapUv),y.push(C.normalMapUv),y.push(C.displacementMapUv),y.push(C.emissiveMapUv),y.push(C.metalnessMapUv),y.push(C.roughnessMapUv),y.push(C.anisotropyMapUv),y.push(C.clearcoatMapUv),y.push(C.clearcoatNormalMapUv),y.push(C.clearcoatRoughnessMapUv),y.push(C.diffuseRoughnessMapUv),y.push(C.iridescenceMapUv),y.push(C.iridescenceThicknessMapUv),y.push(C.sheenColorMapUv),y.push(C.sheenRoughnessMapUv),y.push(C.specularMapUv),y.push(C.specularColorMapUv),y.push(C.specularIntensityMapUv),y.push(C.transmissionMapUv),y.push(C.thicknessMapUv),y.push(C.combine),y.push(C.fogExp2),y.push(C.sizeAttenuation),y.push(C.morphTargetsCount),y.push(C.numSunLights),y.push(C.numDirLights),y.push(C.numPointLights),y.push(C.numSpotLights),y.push(C.numSpotLightMaps),y.push(C.numHemiLights),y.push(C.numRectAreaLights),y.push(C.numSunLightShadows),y.push(C.numDirLightShadows),y.push(C.numPointLightShadows),y.push(C.numSpotLightShadows),y.push(C.numSpotLightShadowsWithMaps),y.push(C.numLightProbeGrids),y.push(C.shadowMapType),y.push(C.toneMapping),y.push(C.numClippingPlanes),y.push(C.numClipIntersection),y.push(C.depthPacking)}function v(y,C){a.disableAll(),C.instancing&&a.enable(0),C.instancingColor&&a.enable(1),C.instancingMorph&&a.enable(2),C.matcap&&a.enable(3),C.envMap&&a.enable(4),C.normalMapObjectSpace&&a.enable(5),C.normalMapTangentSpace&&a.enable(6),C.clearcoat&&a.enable(7),C.iridescence&&a.enable(8),C.alphaTest&&a.enable(9),C.vertexColors&&a.enable(10),C.vertexAlphas&&a.enable(11),C.vertexUv1s&&a.enable(12),C.vertexUv2s&&a.enable(13),C.vertexUv3s&&a.enable(14),C.vertexTangents&&a.enable(15),C.anisotropy&&a.enable(16),C.alphaHash&&a.enable(17),C.batching&&a.enable(18),C.dispersion&&a.enable(19),C.retroreflection&&a.enable(24),C.diffuseRoughness&&a.enable(25),C.batchingColor&&a.enable(20),C.gradientMap&&a.enable(21),C.packedNormalMap&&a.enable(22),C.vertexNormals&&a.enable(23),y.push(a.mask),a.disableAll(),C.fog&&a.enable(0),C.useFog&&a.enable(1),C.flatShading&&a.enable(2),C.logarithmicDepthBuffer&&a.enable(3),C.reversedDepthBuffer&&a.enable(4),C.skinning&&a.enable(5),C.morphTargets&&a.enable(6),C.morphNormals&&a.enable(7),C.morphColors&&a.enable(8),C.premultipliedAlpha&&a.enable(9),C.shadowMapEnabled&&a.enable(10),C.doubleSided&&a.enable(11),C.flipSided&&a.enable(12),C.useDepthPacking&&a.enable(13),C.dithering&&a.enable(14),C.transmission&&a.enable(15),C.sheen&&a.enable(16),C.opaque&&a.enable(17),C.pointsUvs&&a.enable(18),C.decodeVideoTexture&&a.enable(19),C.decodeVideoTextureEmissive&&a.enable(20),C.alphaToCoverage&&a.enable(21),C.numLightProbeGrids>0&&a.enable(22),C.hasPositionAttribute&&a.enable(23),y.push(a.mask)}function b(y){let C=f[y.type],G;if(C){let R=Fs[C];G=u0.clone(R.uniforms)}else G=y.uniforms;return G}function P(y,C){let G=u.get(C);return G!==void 0?++G.usedTimes:(G=new jM(n,C,y,s),c.push(G),u.set(C,G)),G}function w(y){if(--y.usedTimes===0){let C=c.indexOf(y);c[C]=c[c.length-1],c.pop(),u.delete(y.cacheKey),y.destroy()}}function L(y){l.remove(y)}function T(){l.dispose()}return{getParameters:x,getProgramCacheKey:A,getUniforms:b,acquireProgram:P,releaseProgram:w,releaseShaderCache:L,programs:c,dispose:T}}function JM(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let l=n.get(a);return l===void 0&&(l={},n.set(a,l)),l}function i(a){n.delete(a)}function s(a,l,o){n.get(a)[l]=o}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function $M(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function R0(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function I0(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(f){let g=0;return f.isInstancedMesh&&(g+=2),f.isSkinnedMesh&&(g+=1),g}function l(f,g,x,A,m,v){let b=n[e];return b===void 0?(b={id:f.id,object:f,geometry:g,material:x,materialVariant:a(f),groupOrder:A,renderOrder:f.renderOrder,z:m,group:v},n[e]=b):(b.id=f.id,b.object=f,b.geometry=g,b.material=x,b.materialVariant=a(f),b.groupOrder=A,b.renderOrder=f.renderOrder,b.z=m,b.group=v),e++,b}function o(f,g,x,A,m,v,b){b.reversedDepth===!0&&(m=-m);let P=l(f,g,x,A,m,v);x.transmission>0?i.push(P):x.transparent===!0?s.push(P):t.push(P)}function c(f,g,x,A,m,v){let b=l(f,g,x,A,m,v);x.transmission>0?i.unshift(b):x.transparent===!0?s.unshift(b):t.unshift(b)}function u(f,g){t.length>1&&t.sort(f||$M),i.length>1&&i.sort(g||R0),s.length>1&&s.sort(g||R0)}function d(){for(let f=e,g=n.length;f<g;f++){let x=n[f];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:o,unshift:c,finish:d,sort:u}}function KM(){let n=new WeakMap;function e(i,s){let r=n.get(i),a;return r===void 0?(a=new I0,n.set(i,[a])):s>=r.length?(a=new I0,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function QM(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new j,color:new ut};break;case"SpotLight":t={position:new j,direction:new j,color:new ut,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new j,color:new ut,distance:0,decay:0};break;case"HemisphereLight":t={direction:new j,skyColor:new ut,groundColor:new ut};break;case"RectAreaLight":t={color:new ut,position:new j,halfWidth:new j,halfHeight:new j};break}return n[e.id]=t,t}}}function eb(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new nt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new nt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new nt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var tb=0;function nb(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function ib(n){let e=new QM,t=eb(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new j,r=new qt,a=new qt;function l(c){let u=0,d=0,f=0,g=0,x=0,A=0,m=0,v=0,b=0,P=0,w=0,L=0,T=0,y=0,C=0,G=0;c.sort(nb);for(let H=0,X=c.length;H<X;H++){let W=c[H],Q=W.color,Y=W.intensity,ce=W.distance,K=null;if(W.shadow&&W.shadow.map&&(W.shadow.map.texture.format===Cr?K=W.shadow.map.texture:K=W.shadow.map.depthTexture||W.shadow.map.texture),W.isAmbientLight)u+=Q.r*Y,d+=Q.g*Y,f+=Q.b*Y;else if(W.isSunLight){let ee=e.get(W);if(ee.color.copy(W.color).multiplyScalar(W.intensity),W.castShadow){let te=W.shadow,oe=t.get(W);oe.shadowIntensity=te.intensity,oe.shadowBias=te.bias,oe.shadowNormalBias=te.normalBias,oe.shadowRadius=te.radius,oe.shadowMapSize.copy(te.mapSize).multiply(te.getFrameExtents()),i.sunShadow[x]=oe,i.sunShadowMap[x]=K;let ve=te.getViewportCount();for(let _e=0;_e<ve;_e++)i.sunShadowMatrix[A+_e]=te.getMatrix(_e),i.sunShadowCascade[A+_e]=te._cascadeData[_e];A+=ve,x++}i.sun[g]=ee,g++}else if(W.isDirectionalLight){let ee=e.get(W);if(ee.color.copy(W.color).multiplyScalar(W.intensity),W.castShadow){let te=W.shadow,oe=t.get(W);oe.shadowIntensity=te.intensity,oe.shadowBias=te.bias,oe.shadowNormalBias=te.normalBias,oe.shadowRadius=te.radius,oe.shadowMapSize=te.mapSize,i.directionalShadow[m]=oe,i.directionalShadowMap[m]=K,i.directionalShadowMatrix[m]=W.shadow.matrix,L++}i.directional[m]=ee,m++}else if(W.isSpotLight){let ee=e.get(W);ee.position.setFromMatrixPosition(W.matrixWorld),ee.color.copy(Q).multiplyScalar(Y),ee.distance=ce,ee.coneCos=Math.cos(W.angle),ee.penumbraCos=Math.cos(W.angle*(1-W.penumbra)),ee.decay=W.decay,i.spot[b]=ee;let te=W.shadow;if(W.map&&(i.spotLightMap[C]=W.map,C++,te.updateMatrices(W),W.castShadow&&G++),i.spotLightMatrix[b]=te.matrix,W.castShadow){let oe=t.get(W);oe.shadowIntensity=te.intensity,oe.shadowBias=te.bias,oe.shadowNormalBias=te.normalBias,oe.shadowRadius=te.radius,oe.shadowMapSize=te.mapSize,i.spotShadow[b]=oe,i.spotShadowMap[b]=K,y++}b++}else if(W.isRectAreaLight){let ee=e.get(W);ee.color.copy(Q).multiplyScalar(Y),ee.halfWidth.set(W.width*.5,0,0),ee.halfHeight.set(0,W.height*.5,0),i.rectArea[P]=ee,P++}else if(W.isPointLight){let ee=e.get(W);if(ee.color.copy(W.color).multiplyScalar(W.intensity),ee.distance=W.distance,ee.decay=W.decay,W.castShadow){let te=W.shadow,oe=t.get(W);oe.shadowIntensity=te.intensity,oe.shadowBias=te.bias,oe.shadowNormalBias=te.normalBias,oe.shadowRadius=te.radius,oe.shadowMapSize=te.mapSize,oe.shadowCameraNear=te.camera.near,oe.shadowCameraFar=te.camera.far,i.pointShadow[v]=oe,i.pointShadowMap[v]=K,i.pointShadowMatrix[v]=W.shadow.matrix,T++}i.point[v]=ee,v++}else if(W.isHemisphereLight){let ee=e.get(W);ee.skyColor.copy(W.color).multiplyScalar(Y),ee.groundColor.copy(W.groundColor).multiplyScalar(Y),i.hemi[w]=ee,w++}}P>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ye.LTC_FLOAT_1,i.rectAreaLTC2=Ye.LTC_FLOAT_2):(i.rectAreaLTC1=Ye.LTC_HALF_1,i.rectAreaLTC2=Ye.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=d,i.ambient[2]=f;let R=i.hash;(R.sunLength!==g||R.directionalLength!==m||R.pointLength!==v||R.spotLength!==b||R.rectAreaLength!==P||R.hemiLength!==w||R.numSunShadows!==x||R.numDirectionalShadows!==L||R.numPointShadows!==T||R.numSpotShadows!==y||R.numSpotMaps!==C)&&(i.sun.length=g,i.directional.length=m,i.spot.length=b,i.rectArea.length=P,i.point.length=v,i.hemi.length=w,i.sunShadow.length=x,i.sunShadowMap.length=x,i.sunShadowMatrix.length=A,i.sunShadowCascade.length=A,i.directionalShadow.length=L,i.directionalShadowMap.length=L,i.directionalShadowMatrix.length=L,i.pointShadow.length=T,i.pointShadowMap.length=T,i.pointShadowMatrix.length=T,i.spotShadow.length=y,i.spotShadowMap.length=y,i.spotLightMatrix.length=y+C-G,i.spotLightMap.length=C,i.numSpotLightShadowsWithMaps=G,R.sunLength=g,R.directionalLength=m,R.pointLength=v,R.spotLength=b,R.rectAreaLength=P,R.hemiLength=w,R.numSunShadows=x,R.numDirectionalShadows=L,R.numPointShadows=T,R.numSpotShadows=y,R.numSpotMaps=C,i.version=tb++)}function o(c,u){let d=0,f=0,g=0,x=0,A=0,m=0,v=u.matrixWorldInverse;for(let b=0,P=c.length;b<P;b++){let w=c[b];if(w.isSunLight){let L=i.sun[d];L.direction.setFromMatrixPosition(w.matrixWorld),L.direction.transformDirection(v),d++}else if(w.isDirectionalLight){let L=i.directional[f];L.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),L.direction.sub(s),L.direction.transformDirection(v),f++}else if(w.isSpotLight){let L=i.spot[x];L.position.setFromMatrixPosition(w.matrixWorld),L.position.applyMatrix4(v),L.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),L.direction.sub(s),L.direction.transformDirection(v),x++}else if(w.isRectAreaLight){let L=i.rectArea[A];L.position.setFromMatrixPosition(w.matrixWorld),L.position.applyMatrix4(v),a.identity(),r.copy(w.matrixWorld),r.premultiply(v),a.extractRotation(r),L.halfWidth.set(w.width*.5,0,0),L.halfHeight.set(0,w.height*.5,0),L.halfWidth.applyMatrix4(a),L.halfHeight.applyMatrix4(a),A++}else if(w.isPointLight){let L=i.point[g];L.position.setFromMatrixPosition(w.matrixWorld),L.position.applyMatrix4(v),g++}else if(w.isHemisphereLight){let L=i.hemi[m];L.direction.setFromMatrixPosition(w.matrixWorld),L.direction.transformDirection(v),m++}}}return{setup:l,setupView:o,state:i}}function P0(n){let e=new ib(n),t=[],i=[],s=[];function r(d){u.camera=d,t.length=0,i.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):t.push(d)}function l(d){i.push(d)}function o(){e.setup(t),s.sort((d,f)=>d.priority-f.priority||d.id-f.id)}function c(d){e.setupView(t,d)}let u={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:o,setupLightsView:c,pushLight:a,pushShadow:l}}function sb(n){let e=new WeakMap;function t(s,r=0){let a=e.get(s),l;return a===void 0?(l=new P0(n),e.set(s,[l])):r>=a.length?(l=new P0(n),a.push(l)):l=a[r],l}function i(){e=new WeakMap}return{get:t,dispose:i}}var rb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ab=`uniform sampler2D shadow_pass;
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
}`,ob=[new j(1,0,0),new j(-1,0,0),new j(0,1,0),new j(0,-1,0),new j(0,0,1),new j(0,0,-1)],lb=[new j(0,-1,0),new j(0,-1,0),new j(0,0,1),new j(0,0,-1),new j(0,-1,0),new j(0,-1,0)],L0=new qt,hl=new j,pf=new j;function cb(n,e,t){let i=new vr,s=new nt,r=new nt,a=new cn,l=new tu,o=new nu,c={},u=t.maxTextureSize,d={[Tr]:Zn,[Zn]:Tr,[Es]:Es},f=new mi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new nt},radius:{value:4}},vertexShader:rb,fragmentShader:ab}),g=f.clone();g.defines.HORIZONTAL_PASS=1;let x=new In;x.setAttribute("position",new Mn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let A=new jt(x,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=$r;let v=this.type;this.render=function(T,y,C){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;this.type===Cm&&(Tt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=$r);let G=n.getRenderTarget(),R=n.getActiveCubeFace(),H=n.getActiveMipmapLevel(),X=n.state;X.setBlending(Kr),X.buffers.depth.getReversed()===!0?X.buffers.color.setClear(0,0,0,0):X.buffers.color.setClear(1,1,1,1),X.buffers.depth.setTest(!0),X.setScissorTest(!1);let W=v!==this.type;W&&y.traverse(function(Q){Q.material&&(Array.isArray(Q.material)?Q.material.forEach(Y=>Y.needsUpdate=!0):Q.material.needsUpdate=!0)});for(let Q=0,Y=T.length;Q<Y;Q++){let ce=T[Q],K=ce.shadow;if(K===void 0){Tt("WebGLShadowMap:",ce,"has no shadow.");continue}if(K.autoUpdate===!1&&K.needsUpdate===!1)continue;s.copy(K.mapSize);let ee=K.getFrameExtents();s.multiply(ee),r.copy(K.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/ee.x),s.x=r.x*ee.x,K.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/ee.y),s.y=r.y*ee.y,K.mapSize.y=r.y));let te=n.state.buffers.depth.getReversed();if(K.camera._reversedDepth=te,K.map===null||W===!0){if(K.map!==null&&(K.map.depthTexture!==null&&(K.map.depthTexture.dispose(),K.map.depthTexture=null),K.map.dispose()),this.type===Va){if(ce.isPointLight){Tt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}K.map=new Ci(s.x,s.y,{format:Cr,type:cs,minFilter:si,magFilter:si,generateMipmaps:!1}),K.map.texture.name=ce.name+".shadowMap",K.map.depthTexture=new Zs(s.x,s.y,ai),K.map.depthTexture.name=ce.name+".shadowMapDepth",K.map.depthTexture.format=Ms,K.map.depthTexture.compareFunction=null,K.map.depthTexture.minFilter=bn,K.map.depthTexture.magFilter=bn}else ce.isPointLight?(K.map=new fl(s.x),K.map.depthTexture=new Xo(s.x,ls)):(K.map=new Ci(s.x,s.y),K.map.depthTexture=new Zs(s.x,s.y,ls)),K.map.depthTexture.name=ce.name+".shadowMap",K.map.depthTexture.format=Ms,this.type===$r?(K.map.depthTexture.compareFunction=te?$d:Jd,K.map.depthTexture.minFilter=si,K.map.depthTexture.magFilter=si):(K.map.depthTexture.compareFunction=null,K.map.depthTexture.minFilter=bn,K.map.depthTexture.magFilter=bn);K.camera.updateProjectionMatrix()}K.map.isWebGLCubeRenderTarget!==!0&&(K.map.width!==s.x||K.map.height!==s.y)&&K.map.setSize(s.x,s.y);let oe=K.map.isWebGLCubeRenderTarget?6:K.getViewportCount();ce.isPointLight!==!0&&K.updateMatrices(ce,C);let ve=(K.camera.layers.mask&4294967294)!==0?K.camera.layers:C.layers;for(let _e=0;_e<oe;_e++){let We=K.getCamera(_e);if(ce.isPointLight){let q=K.camera,ue=K.matrix,Ie=ce.distance||q.far;Ie!==q.far&&(q.far=Ie,q.updateProjectionMatrix()),hl.setFromMatrixPosition(ce.matrixWorld),q.position.copy(hl),pf.copy(q.position),pf.add(ob[_e]),q.up.copy(lb[_e]),q.lookAt(pf),q.updateMatrixWorld(),ue.makeTranslation(-hl.x,-hl.y,-hl.z),L0.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),K._frustum.setFromProjectionMatrix(L0,q.coordinateSystem,q.reversedDepth)}if(K.map.isWebGLCubeRenderTarget)n.setRenderTarget(K.map,_e),n.clear();else{_e===0&&(n.setRenderTarget(K.map),n.clear());let q=K.getViewport(_e);a.set(r.x*q.x,r.y*q.y,r.x*q.z,r.y*q.w),X.viewport(a)}i=K.getFrustum(_e),w(y,C,We,ce,ve,this.type)}K.isPointLightShadow!==!0&&this.type===Va&&b(K,C),K.needsUpdate=!1}v=this.type,m.needsUpdate=!1,n.setRenderTarget(G,R,H)};function b(T,y){let C=e.update(A);f.defines.VSM_SAMPLES!==T.blurSamples&&(f.defines.VSM_SAMPLES=T.blurSamples,g.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,g.needsUpdate=!0),T.mapPass===null?T.mapPass=new Ci(s.x,s.y,{format:Cr,type:cs}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),f.uniforms.shadow_pass.value=T.map.depthTexture,f.uniforms.resolution.value.set(T.map.width,T.map.height),f.uniforms.radius.value=T.radius,n.setRenderTarget(T.mapPass),n.clear(),n.renderBufferDirect(y,null,C,f,A,null),g.uniforms.shadow_pass.value=T.mapPass.texture,g.uniforms.resolution.value.set(T.map.width,T.map.height),g.uniforms.radius.value=T.radius,n.setRenderTarget(T.map),n.clear(),n.renderBufferDirect(y,null,C,g,A,null)}function P(T,y,C,G){let R=null,H=C.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(H!==void 0)R=H;else if(R=C.isPointLight===!0?o:l,n.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){let X=R.uuid,W=y.uuid,Q=c[X];Q===void 0&&(Q={},c[X]=Q);let Y=Q[W];Y===void 0&&(Y=R.clone(),Q[W]=Y,y.addEventListener("dispose",L)),R=Y}if(R.visible=y.visible,R.wireframe=y.wireframe,G===Va?R.side=y.shadowSide!==null?y.shadowSide:y.side:R.side=y.shadowSide!==null?y.shadowSide:d[y.side],R.alphaMap=y.alphaMap,R.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,R.map=y.map,R.clipShadows=y.clipShadows,R.clippingPlanes=y.clippingPlanes,R.clipIntersection=y.clipIntersection,R.displacementMap=y.displacementMap,R.displacementScale=y.displacementScale,R.displacementBias=y.displacementBias,R.wireframeLinewidth=y.wireframeLinewidth,R.linewidth=y.linewidth,C.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let X=n.properties.get(R);X.light=C}return R}function w(T,y,C,G,R,H){if(T.visible===!1)return;if(T.layers.test(R)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&H===Va)&&(!T.frustumCulled||T.intersectsFrustum(i))){T.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,T.matrixWorld);let Q=e.update(T),Y=T.material;if(Array.isArray(Y)){let ce=Q.groups;for(let K=0,ee=ce.length;K<ee;K++){let te=ce[K],oe=Y[te.materialIndex];if(oe&&oe.visible){let ve=P(T,oe,G,H);T.onBeforeShadow(n,T,y,C,Q,ve,te),n.renderBufferDirect(C,null,Q,ve,T,te),T.onAfterShadow(n,T,y,C,Q,ve,te)}}}else if(Y.visible){let ce=P(T,Y,G,H);T.onBeforeShadow(n,T,y,C,Q,ce,null),n.renderBufferDirect(C,null,Q,ce,T,null),T.onAfterShadow(n,T,y,C,Q,ce,null)}}let W=T.children;for(let Q=0,Y=W.length;Q<Y;Q++)w(W[Q],y,C,G,R,H)}function L(T){T.target.removeEventListener("dispose",L);for(let C in c){let G=c[C],R=T.target.uuid;R in G&&(G[R].dispose(),delete G[R])}}}function ub(n,e){function t(){let V=!1,he=new cn,Ee=null,De=new cn(0,0,0,0);return{setMask:function(He){Ee!==He&&!V&&(n.colorMask(He,He,He,He),Ee=He)},setLocked:function(He){V=He},setClear:function(He,je,xt,Me,Nt){Nt===!0&&(He*=Me,je*=Me,xt*=Me),he.set(He,je,xt,Me),De.equals(he)===!1&&(n.clearColor(He,je,xt,Me),De.copy(he))},reset:function(){V=!1,Ee=null,De.set(-1,0,0,0)}}}function i(){let V=!1,he=!1,Ee=null,De=null,He=null;return{setReversed:function(je){if(he!==je){let xt=e.get("EXT_clip_control");je?xt.clipControlEXT(xt.LOWER_LEFT_EXT,xt.ZERO_TO_ONE_EXT):xt.clipControlEXT(xt.LOWER_LEFT_EXT,xt.NEGATIVE_ONE_TO_ONE_EXT),he=je;let Me=He;He=null,this.setClear(Me)}},getReversed:function(){return he},setTest:function(je){je?Re(n.DEPTH_TEST):ot(n.DEPTH_TEST)},setMask:function(je){Ee!==je&&!V&&(n.depthMask(je),Ee=je)},setFunc:function(je){if(he&&(je=l0[je]),De!==je){switch(je){case Ic:n.depthFunc(n.NEVER);break;case Pc:n.depthFunc(n.ALWAYS);break;case Lc:n.depthFunc(n.LESS);break;case Da:n.depthFunc(n.LEQUAL);break;case Dc:n.depthFunc(n.EQUAL);break;case Nc:n.depthFunc(n.GEQUAL);break;case Uc:n.depthFunc(n.GREATER);break;case Bc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}De=je}},setLocked:function(je){V=je},setClear:function(je){He!==je&&(He=je,he&&(je=1-je),n.clearDepth(je))},reset:function(){V=!1,Ee=null,De=null,He=null,he=!1}}}function s(){let V=!1,he=null,Ee=null,De=null,He=null,je=null,xt=null,Me=null,Nt=null;return{setTest:function(_){V||(_?Re(n.STENCIL_TEST):ot(n.STENCIL_TEST))},setMask:function(_){he!==_&&!V&&(n.stencilMask(_),he=_)},setFunc:function(_,S,E){(Ee!==_||De!==S||He!==E)&&(n.stencilFunc(_,S,E),Ee=_,De=S,He=E)},setOp:function(_,S,E){(je!==_||xt!==S||Me!==E)&&(n.stencilOp(_,S,E),je=_,xt=S,Me=E)},setLocked:function(_){V=_},setClear:function(_){Nt!==_&&(n.clearStencil(_),Nt=_)},reset:function(){V=!1,he=null,Ee=null,De=null,He=null,je=null,xt=null,Me=null,Nt=null}}}let r=new t,a=new i,l=new s,o={},c=new WeakMap,u={},d={},f={},g=new WeakMap,x=[],A=null,m=!1,v=null,b=null,P=null,w=null,L=null,T=null,y=null,C=new ut(0,0,0),G=0,R=!1,H=null,X=null,W=null,Q=null,Y=null,ce=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),K=!1,ee=0,te=n.getParameter(n.VERSION);te.indexOf("WebGL")!==-1?(ee=parseFloat(/^WebGL (\d)/.exec(te)[1]),K=ee>=1):te.indexOf("OpenGL ES")!==-1&&(ee=parseFloat(/^OpenGL ES (\d)/.exec(te)[1]),K=ee>=2);let oe=null,ve={},_e=n.getParameter(n.SCISSOR_BOX),We=n.getParameter(n.VIEWPORT),q=new cn().fromArray(_e),ue=new cn().fromArray(We);function Ie(V,he,Ee,De){let He=new Uint8Array(4),je=n.createTexture();n.bindTexture(V,je),n.texParameteri(V,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(V,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let xt=0;xt<Ee;xt++)V===n.TEXTURE_3D||V===n.TEXTURE_2D_ARRAY?n.texImage3D(he,0,n.RGBA,1,1,De,0,n.RGBA,n.UNSIGNED_BYTE,He):n.texImage2D(he+xt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,He);return je}let Le={};Le[n.TEXTURE_2D]=Ie(n.TEXTURE_2D,n.TEXTURE_2D,1),Le[n.TEXTURE_CUBE_MAP]=Ie(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Le[n.TEXTURE_2D_ARRAY]=Ie(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Le[n.TEXTURE_3D]=Ie(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),l.setClear(0),Re(n.DEPTH_TEST),a.setFunc(Da),Ut(!1),Tn(Rd),Re(n.CULL_FACE),ht(Kr);function Re(V){u[V]!==!0&&(n.enable(V),u[V]=!0)}function ot(V){u[V]!==!1&&(n.disable(V),u[V]=!1)}function ie(V,he){return V===n.FRAMEBUFFER?f[n.DRAW_FRAMEBUFFER]===he&&f[n.READ_FRAMEBUFFER]===he?!1:(n.bindFramebuffer(n.FRAMEBUFFER,he),f[n.DRAW_FRAMEBUFFER]=he,f[n.READ_FRAMEBUFFER]=he,!0):f[V]===he?!1:(n.bindFramebuffer(V,he),f[V]=he,!0)}function le(V){return V===n.FRAMEBUFFER&&(V=n.DRAW_FRAMEBUFFER),f[V]||null}function Te(V,he){let Ee=x,De=!1;if(V){Ee=g.get(he),Ee===void 0&&(Ee=[],g.set(he,Ee));let He=V.textures;if(Ee.length!==He.length||Ee[0]!==n.COLOR_ATTACHMENT0){for(let je=0,xt=He.length;je<xt;je++)Ee[je]=n.COLOR_ATTACHMENT0+je;Ee.length=He.length,De=!0}}else Ee[0]!==n.BACK&&(Ee[0]=n.BACK,De=!0);De&&n.drawBuffers(Ee)}function Se(V){return A!==V?(n.useProgram(V),A=V,!0):!1}let xe={[Qr]:n.FUNC_ADD,[Rm]:n.FUNC_SUBTRACT,[Im]:n.FUNC_REVERSE_SUBTRACT};xe[Pm]=n.MIN,xe[Lm]=n.MAX;let lt={[Dm]:n.ZERO,[Nm]:n.ONE,[Um]:n.SRC_COLOR,[Ld]:n.SRC_ALPHA,[Vm]:n.SRC_ALPHA_SATURATE,[km]:n.DST_COLOR,[Om]:n.DST_ALPHA,[Bm]:n.ONE_MINUS_SRC_COLOR,[Dd]:n.ONE_MINUS_SRC_ALPHA,[Gm]:n.ONE_MINUS_DST_COLOR,[zm]:n.ONE_MINUS_DST_ALPHA,[Hm]:n.CONSTANT_COLOR,[Wm]:n.ONE_MINUS_CONSTANT_COLOR,[Xm]:n.CONSTANT_ALPHA,[jm]:n.ONE_MINUS_CONSTANT_ALPHA};function ht(V,he,Ee,De,He,je,xt,Me,Nt,_){if(V===Kr){m===!0&&(ot(n.BLEND),m=!1);return}if(m===!1&&(Re(n.BLEND),m=!0),V!==Fm){if(V!==v||_!==R){if((b!==Qr||L!==Qr)&&(n.blendEquation(n.FUNC_ADD),b=Qr,L=Qr),_)switch(V){case Ha:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case tl:n.blendFunc(n.ONE,n.ONE);break;case Id:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Pd:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Et("WebGLState: Invalid blending: ",V);break}else switch(V){case Ha:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case tl:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Id:Et("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Pd:Et("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Et("WebGLState: Invalid blending: ",V);break}P=null,w=null,T=null,y=null,C.set(0,0,0),G=0,v=V,R=_}return}He=He||he,je=je||Ee,xt=xt||De,(he!==b||He!==L)&&(n.blendEquationSeparate(xe[he],xe[He]),b=he,L=He),(Ee!==P||De!==w||je!==T||xt!==y)&&(n.blendFuncSeparate(lt[Ee],lt[De],lt[je],lt[xt]),P=Ee,w=De,T=je,y=xt),(Me.equals(C)===!1||Nt!==G)&&(n.blendColor(Me.r,Me.g,Me.b,Nt),C.copy(Me),G=Nt),v=V,R=!1}function Yt(V,he){V.side===Es?ot(n.CULL_FACE):Re(n.CULL_FACE);let Ee=V.side===Zn;he&&(Ee=!Ee),Ut(Ee),V.blending===Ha&&V.transparent===!1?ht(Kr):ht(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),a.setFunc(V.depthFunc),a.setTest(V.depthTest),a.setMask(V.depthWrite),r.setMask(V.colorWrite);let De=V.stencilWrite;l.setTest(De),De&&(l.setMask(V.stencilWriteMask),l.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),l.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),Cn(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?Re(n.SAMPLE_ALPHA_TO_COVERAGE):ot(n.SAMPLE_ALPHA_TO_COVERAGE)}function Ut(V){H!==V&&(V?n.frontFace(n.CW):n.frontFace(n.CCW),H=V)}function Tn(V){V!==Tm?(Re(n.CULL_FACE),V!==X&&(V===Rd?n.cullFace(n.BACK):V===wm?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ot(n.CULL_FACE),X=V}function wn(V){V!==W&&(K&&n.lineWidth(V),W=V)}function Cn(V,he,Ee){V?(Re(n.POLYGON_OFFSET_FILL),(Q!==he||Y!==Ee)&&(Q=he,Y=Ee,a.getReversed()&&(he=-he,Ee=-Ee),n.polygonOffset(he,Ee))):ot(n.POLYGON_OFFSET_FILL)}function Nn(V){V?Re(n.SCISSOR_TEST):ot(n.SCISSOR_TEST)}function Un(V){V===void 0&&(V=n.TEXTURE0+ce-1),oe!==V&&(n.activeTexture(V),oe=V)}function J(V,he,Ee){Ee===void 0&&(oe===null?Ee=n.TEXTURE0+ce-1:Ee=oe);let De=ve[Ee];De===void 0&&(De={type:void 0,texture:void 0},ve[Ee]=De),(De.type!==V||De.texture!==he)&&(oe!==Ee&&(n.activeTexture(Ee),oe=Ee),n.bindTexture(V,he||Le[V]),De.type=V,De.texture=he)}function Fn(){let V=ve[oe];V!==void 0&&V.type!==void 0&&(n.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function $t(){try{n.compressedTexImage2D(...arguments)}catch(V){Et("WebGLState:",V)}}function an(){try{n.compressedTexImage3D(...arguments)}catch(V){Et("WebGLState:",V)}}function Ve(){try{n.texSubImage2D(...arguments)}catch(V){Et("WebGLState:",V)}}function Rn(){try{n.texSubImage3D(...arguments)}catch(V){Et("WebGLState:",V)}}function pt(){try{n.compressedTexSubImage2D(...arguments)}catch(V){Et("WebGLState:",V)}}function St(){try{n.compressedTexSubImage3D(...arguments)}catch(V){Et("WebGLState:",V)}}function U(){try{n.texStorage2D(...arguments)}catch(V){Et("WebGLState:",V)}}function F(){try{n.texStorage3D(...arguments)}catch(V){Et("WebGLState:",V)}}function se(){try{n.texImage2D(...arguments)}catch(V){Et("WebGLState:",V)}}function we(){try{n.texImage3D(...arguments)}catch(V){Et("WebGLState:",V)}}function ge(V){return d[V]!==void 0?d[V]:n.getParameter(V)}function Oe(V,he){d[V]!==he&&(n.pixelStorei(V,he),d[V]=he)}function ze(V){q.equals(V)===!1&&(n.scissor(V.x,V.y,V.z,V.w),q.copy(V))}function pe(V){ue.equals(V)===!1&&(n.viewport(V.x,V.y,V.z,V.w),ue.copy(V))}function me(V,he){let Ee=c.get(he);Ee===void 0&&(Ee=new WeakMap,c.set(he,Ee));let De=Ee.get(V);De===void 0&&(De=n.getUniformBlockIndex(he,V.name),n.uniformBlockBinding(he,De,De),Ee.set(V,De))}function ke(V,he,Ee){let He=c.get(he).get(V);o[He]!==Ee&&(n.bindBufferBase(n.UNIFORM_BUFFER,He,Ee),o[He]=Ee)}function et(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},d={},oe=null,ve={},f={},o={},g=new WeakMap,x=[],A=null,m=!1,v=null,b=null,P=null,w=null,L=null,T=null,y=null,C=new ut(0,0,0),G=0,R=!1,H=null,X=null,W=null,Q=null,Y=null,q.set(0,0,n.canvas.width,n.canvas.height),ue.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),l.reset()}return{buffers:{color:r,depth:a,stencil:l},enable:Re,disable:ot,bindFramebuffer:ie,getBoundFramebuffer:le,drawBuffers:Te,useProgram:Se,setBlending:ht,setMaterial:Yt,setFlipSided:Ut,setCullFace:Tn,setLineWidth:wn,setPolygonOffset:Cn,setScissorTest:Nn,activeTexture:Un,bindTexture:J,unbindTexture:Fn,compressedTexImage2D:$t,compressedTexImage3D:an,texImage2D:se,texImage3D:we,pixelStorei:Oe,getParameter:ge,updateUBOMapping:me,uniformBlockBinding:ke,texStorage2D:U,texStorage3D:F,texSubImage2D:Ve,texSubImage3D:Rn,compressedTexSubImage2D:pt,compressedTexSubImage3D:St,scissor:ze,viewport:pe,reset:et}}function hb(n,e,t,i,s,r,a){let l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,o=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new nt,u=new WeakMap,d=new Set,f,g=new WeakMap,x=new Set,A=new FinalizationRegistry(U=>x.delete(U)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(U,F){return m?new OffscreenCanvas(U,F):Bo("canvas")}function b(U,F,se){let we=1,ge=St(U);if((ge.width>se||ge.height>se)&&(we=se/Math.max(ge.width,ge.height)),we<1)if(typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&U instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&U instanceof ImageBitmap||typeof VideoFrame<"u"&&U instanceof VideoFrame){let Oe=Math.floor(we*ge.width),ze=Math.floor(we*ge.height);f===void 0&&(f=v(Oe,ze));let pe=F?v(Oe,ze):f;return pe.width=Oe,pe.height=ze,pe.getContext("2d").drawImage(U,0,0,Oe,ze),Tt("WebGLRenderer: Texture has been resized from ("+ge.width+"x"+ge.height+") to ("+Oe+"x"+ze+")."),pe}else return"data"in U&&Tt("WebGLRenderer: Image in DataTexture is too big ("+ge.width+"x"+ge.height+")."),U;return U}function P(U){return U.type===ai&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:U.generateMipmaps}function w(U){n.generateMipmap(U)}function L(U){return U.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:U.isWebGL3DRenderTarget?n.TEXTURE_3D:U.isWebGLArrayRenderTarget||U.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function T(U,F,se,we,ge,Oe=!1){if(U!==null){if(n[U]!==void 0)return n[U];Tt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+U+"'")}let ze;we&&(ze=e.get("EXT_texture_norm16"),ze||Tt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let pe=F;if(F===n.RED&&(se===n.FLOAT&&(pe=n.R32F),se===n.HALF_FLOAT&&(pe=n.R16F),se===n.UNSIGNED_BYTE&&(pe=n.R8),se===n.UNSIGNED_SHORT&&ze&&(pe=ze.R16_EXT),se===n.SHORT&&ze&&(pe=ze.R16_SNORM_EXT)),F===n.RED_INTEGER&&(se===n.UNSIGNED_BYTE&&(pe=n.R8UI),se===n.UNSIGNED_SHORT&&(pe=n.R16UI),se===n.UNSIGNED_INT&&(pe=n.R32UI),se===n.BYTE&&(pe=n.R8I),se===n.SHORT&&(pe=n.R16I),se===n.INT&&(pe=n.R32I)),F===n.RG&&(se===n.FLOAT&&(pe=n.RG32F),se===n.HALF_FLOAT&&(pe=n.RG16F),se===n.UNSIGNED_BYTE&&(pe=n.RG8),se===n.UNSIGNED_SHORT&&ze&&(pe=ze.RG16_EXT),se===n.SHORT&&ze&&(pe=ze.RG16_SNORM_EXT)),F===n.RG_INTEGER&&(se===n.UNSIGNED_BYTE&&(pe=n.RG8UI),se===n.UNSIGNED_SHORT&&(pe=n.RG16UI),se===n.UNSIGNED_INT&&(pe=n.RG32UI),se===n.BYTE&&(pe=n.RG8I),se===n.SHORT&&(pe=n.RG16I),se===n.INT&&(pe=n.RG32I)),F===n.RGB_INTEGER&&(se===n.UNSIGNED_BYTE&&(pe=n.RGB8UI),se===n.UNSIGNED_SHORT&&(pe=n.RGB16UI),se===n.UNSIGNED_INT&&(pe=n.RGB32UI),se===n.BYTE&&(pe=n.RGB8I),se===n.SHORT&&(pe=n.RGB16I),se===n.INT&&(pe=n.RGB32I)),F===n.RGBA_INTEGER&&(se===n.UNSIGNED_BYTE&&(pe=n.RGBA8UI),se===n.UNSIGNED_SHORT&&(pe=n.RGBA16UI),se===n.UNSIGNED_INT&&(pe=n.RGBA32UI),se===n.BYTE&&(pe=n.RGBA8I),se===n.SHORT&&(pe=n.RGBA16I),se===n.INT&&(pe=n.RGBA32I)),F===n.RGB&&(se===n.UNSIGNED_SHORT&&ze&&(pe=ze.RGB16_EXT),se===n.SHORT&&ze&&(pe=ze.RGB16_SNORM_EXT),se===n.UNSIGNED_INT_5_9_9_9_REV&&(pe=n.RGB9_E5),se===n.UNSIGNED_INT_10F_11F_11F_REV&&(pe=n.R11F_G11F_B10F)),F===n.RGBA){let me=Oe?Uo:Wt.getTransfer(ge);se===n.FLOAT&&(pe=n.RGBA32F),se===n.HALF_FLOAT&&(pe=n.RGBA16F),se===n.UNSIGNED_BYTE&&(pe=me===Qt?n.SRGB8_ALPHA8:n.RGBA8),se===n.UNSIGNED_SHORT&&ze&&(pe=ze.RGBA16_EXT),se===n.SHORT&&ze&&(pe=ze.RGBA16_SNORM_EXT),se===n.UNSIGNED_SHORT_4_4_4_4&&(pe=n.RGBA4),se===n.UNSIGNED_SHORT_5_5_5_1&&(pe=n.RGB5_A1)}return(pe===n.R16F||pe===n.R32F||pe===n.RG16F||pe===n.RG32F||pe===n.RGBA16F||pe===n.RGBA32F)&&e.get("EXT_color_buffer_float"),pe}function y(U,F){let se;return U?F===null||F===ls||F===na?se=n.DEPTH24_STENCIL8:F===ai?se=n.DEPTH32F_STENCIL8:F===Wa&&(se=n.DEPTH24_STENCIL8,Tt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):F===null||F===ls||F===na?se=n.DEPTH_COMPONENT24:F===ai?se=n.DEPTH_COMPONENT32F:F===Wa&&(se=n.DEPTH_COMPONENT16),se}function C(U,F){return P(U)===!0||U.isFramebufferTexture&&U.minFilter!==bn&&U.minFilter!==si?Math.log2(Math.max(F.width,F.height))+1:U.mipmaps.length>0?U.mipmaps.length:U.isCompressedTexture&&Array.isArray(U.image)?F.mipmaps.length:1}function G(U){let F=new WeakRef(U);i.get(U).__ref=F,x.add(F),A.register(U,F,F)}function R(U){let F=i.get(U).__ref;F!==void 0&&(x.delete(F),A.unregister(F))}function H(U){W(U.target)}function X(U){Q(U.target)}function W(U){U.removeEventListener("dispose",H),R(U),ce(U),U.isVideoTexture&&u.delete(U),U.isHTMLTexture&&d.delete(U)}function Q(U){U.removeEventListener("dispose",X),R(U),ee(U)}function Y(){for(let U of x){let F=U.deref();F!==void 0&&(F.isRenderTarget===!0?Q(F):W(F))}x.clear(),d.clear()}function ce(U){let F=i.get(U);if(F.__webglInit===void 0)return;let se=U.source,we=g.get(se);if(we){let ge=we[F.__cacheKey];ge.usedTimes--,ge.usedTimes===0&&K(U),Object.keys(we).length===0&&g.delete(se)}i.remove(U)}function K(U){let F=i.get(U);n.deleteTexture(F.__webglTexture);let se=U.source,we=g.get(se);delete we[F.__cacheKey],a.memory.textures--}function ee(U){let F=i.get(U);F.__depthDisposeCallback&&F.__depthDisposeCallback();let se=U.depthTexture;if(se&&se.renderTarget===U&&W(se),U.isWebGLCubeRenderTarget)for(let ge=0;ge<6;ge++){if(Array.isArray(F.__webglFramebuffer[ge]))for(let Oe=0;Oe<F.__webglFramebuffer[ge].length;Oe++)n.deleteFramebuffer(F.__webglFramebuffer[ge][Oe]);else n.deleteFramebuffer(F.__webglFramebuffer[ge]);F.__webglDepthbuffer&&n.deleteRenderbuffer(F.__webglDepthbuffer[ge])}else{if(Array.isArray(F.__webglFramebuffer))for(let ge=0;ge<F.__webglFramebuffer.length;ge++)n.deleteFramebuffer(F.__webglFramebuffer[ge]);else n.deleteFramebuffer(F.__webglFramebuffer);if(F.__webglDepthbuffer&&n.deleteRenderbuffer(F.__webglDepthbuffer),F.__webglMultisampledFramebuffer&&n.deleteFramebuffer(F.__webglMultisampledFramebuffer),F.__webglColorRenderbuffer)for(let ge=0;ge<F.__webglColorRenderbuffer.length;ge++)F.__webglColorRenderbuffer[ge]&&n.deleteRenderbuffer(F.__webglColorRenderbuffer[ge]);F.__webglDepthRenderbuffer&&n.deleteRenderbuffer(F.__webglDepthRenderbuffer)}let we=U.textures;for(let ge=0,Oe=we.length;ge<Oe;ge++){let ze=i.get(we[ge]);ze.__webglTexture&&(n.deleteTexture(ze.__webglTexture),a.memory.textures--),i.remove(we[ge])}i.remove(U)}let te=0;function oe(){te=0}function ve(){return te}function _e(U){te=U}function We(){let U=te;return U>=s.maxTextures&&Tt("WebGLTextures: Trying to use "+(U+1)+" texture units while this GPU supports only "+s.maxTextures),te+=1,U}function q(U){let F=[];return F.push(U.wrapS),F.push(U.wrapT),F.push(U.wrapR||0),F.push(U.magFilter),F.push(U.minFilter),F.push(U.anisotropy),F.push(U.internalFormat),F.push(U.format),F.push(U.type),F.push(U.generateMipmaps),F.push(U.mipmapsAutoUpdate),F.push(U.premultiplyAlpha),F.push(U.flipY),F.push(U.unpackAlignment),F.push(U.colorSpace),F.join()}function ue(U,F){let se=i.get(U);if(U.isVideoTexture&&Rn(U),U.isRenderTargetTexture===!1&&U.isExternalTexture!==!0&&U.version>0&&se.__version!==U.version){let we=U.image;if(we===null)Tt("WebGLRenderer: Texture marked for update but no image data found.");else if(we.complete===!1)Tt("WebGLRenderer: Texture marked for update but image is incomplete");else{ht(se,U,F);return}}else U.isExternalTexture&&(se.__webglTexture=U.sourceTexture?U.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,se.__webglTexture,n.TEXTURE0+F)}function Ie(U,F){let se=i.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&se.__version!==U.version){ht(se,U,F);return}else U.isExternalTexture&&(se.__webglTexture=U.sourceTexture?U.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,se.__webglTexture,n.TEXTURE0+F)}function Le(U,F){let se=i.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&se.__version!==U.version){ht(se,U,F);return}t.bindTexture(n.TEXTURE_3D,se.__webglTexture,n.TEXTURE0+F)}function Re(U,F){let se=i.get(U);if(U.version>0&&se.__version!==U.version){Yt(se,U,F);return}t.bindTexture(n.TEXTURE_CUBE_MAP,se.__webglTexture,n.TEXTURE0+F)}let ot={[Oc]:n.REPEAT,[vs]:n.CLAMP_TO_EDGE,[zc]:n.MIRRORED_REPEAT},ie={[bn]:n.NEAREST,[gu]:n.NEAREST_MIPMAP_NEAREST,[Hd]:n.NEAREST_MIPMAP_LINEAR,[si]:n.LINEAR,[Zm]:n.LINEAR_MIPMAP_NEAREST,[ta]:n.LINEAR_MIPMAP_LINEAR},le={[Qm]:n.NEVER,[Kd]:n.ALWAYS,[e0]:n.LESS,[Jd]:n.LEQUAL,[t0]:n.EQUAL,[$d]:n.GEQUAL,[n0]:n.GREATER,[i0]:n.NOTEQUAL};function Te(U,F){let se=F.magFilter,we=F.minFilter;if(F.type===ai&&F.format!==Ms&&F.format!==ws&&e.has("OES_texture_float_linear")===!1&&((se!==bn||we!==bn&&we!==gu)&&_s("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),se=bn,we=we!==bn&&we!==si&&F.mipmaps.length>0?gu:bn),n.texParameteri(U,n.TEXTURE_WRAP_S,ot[F.wrapS]),n.texParameteri(U,n.TEXTURE_WRAP_T,ot[F.wrapT]),(U===n.TEXTURE_3D||U===n.TEXTURE_2D_ARRAY)&&n.texParameteri(U,n.TEXTURE_WRAP_R,ot[F.wrapR]),n.texParameteri(U,n.TEXTURE_MAG_FILTER,ie[se]),n.texParameteri(U,n.TEXTURE_MIN_FILTER,ie[we]),F.compareFunction&&(n.texParameteri(U,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(U,n.TEXTURE_COMPARE_FUNC,le[F.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(F.magFilter===bn||F.minFilter!==Hd&&F.minFilter!==ta||F.type===ai&&e.has("OES_texture_float_linear")===!1)return;if(F.anisotropy>1||i.get(F).__currentAnisotropy){let ge=e.get("EXT_texture_filter_anisotropic");n.texParameterf(U,ge.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(F.anisotropy,s.getMaxAnisotropy())),i.get(F).__currentAnisotropy=F.anisotropy}}}function Se(U,F){let se=!1;U.__webglInit===void 0&&(U.__webglInit=!0,F.addEventListener("dispose",H),G(F));let we=F.source,ge=g.get(we);ge===void 0&&(ge={},g.set(we,ge));let Oe=q(F);if(Oe!==U.__cacheKey){ge[Oe]===void 0&&(ge[Oe]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,se=!0),ge[Oe].usedTimes++;let ze=ge[U.__cacheKey];ze!==void 0&&(ge[U.__cacheKey].usedTimes--,ze.usedTimes===0&&K(F)),U.__cacheKey=Oe,U.__webglTexture=ge[Oe].texture}return se}function xe(U,F,se){return Math.floor(Math.floor(U/se)/F)}function lt(U,F,se,we){let Oe=U.updateRanges;if(Oe.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,F.width,F.height,se,we,F.data);else{Oe.sort((et,V)=>et.start-V.start);let ze=0;for(let et=1;et<Oe.length;et++){let V=Oe[ze],he=Oe[et],Ee=V.start+V.count,De=xe(he.start,F.width,4),He=xe(V.start,F.width,4);he.start<=Ee+1&&De===He&&xe(he.start+he.count-1,F.width,4)===De?V.count=Math.max(V.count,he.start+he.count-V.start):(++ze,Oe[ze]=he)}Oe.length=ze+1;let pe=t.getParameter(n.UNPACK_ROW_LENGTH),me=t.getParameter(n.UNPACK_SKIP_PIXELS),ke=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,F.width);for(let et=0,V=Oe.length;et<V;et++){let he=Oe[et],Ee=Math.floor(he.start/4),De=Math.ceil(he.count/4),He=Ee%F.width,je=Math.floor(Ee/F.width),xt=De,Me=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,He),t.pixelStorei(n.UNPACK_SKIP_ROWS,je),t.texSubImage2D(n.TEXTURE_2D,0,He,je,xt,Me,se,we,F.data)}U.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,pe),t.pixelStorei(n.UNPACK_SKIP_PIXELS,me),t.pixelStorei(n.UNPACK_SKIP_ROWS,ke)}}function ht(U,F,se){let we=n.TEXTURE_2D;(F.isDataArrayTexture||F.isCompressedArrayTexture)&&(we=n.TEXTURE_2D_ARRAY),F.isData3DTexture&&(we=n.TEXTURE_3D);let ge=Se(U,F),Oe=F.source;t.bindTexture(we,U.__webglTexture,n.TEXTURE0+se);let ze=i.get(Oe);if(Oe.version!==ze.__version||ge===!0){if(t.activeTexture(n.TEXTURE0+se),(typeof ImageBitmap<"u"&&F.image instanceof ImageBitmap)===!1){let Me=Wt.getPrimaries(Wt.workingColorSpace),Nt=F.colorSpace===er?null:Wt.getPrimaries(F.colorSpace),_=F.colorSpace===er||Me===Nt?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,F.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,_)}t.pixelStorei(n.UNPACK_ALIGNMENT,F.unpackAlignment);let me=b(F.image,!1,s.maxTextureSize);me=pt(F,me);let ke=r.convert(F.format,F.colorSpace),et=r.convert(F.type),V=T(F.internalFormat,ke,et,F.normalized,F.colorSpace,F.isVideoTexture);Te(we,F);let he,Ee=F.mipmaps,De=F.isVideoTexture!==!0,He=ze.__version===void 0||ge===!0,je=Oe.dataReady,xt=C(F,me);if(F.isDepthTexture)V=y(F.format===ws,F.type),He&&(De?t.texStorage2D(n.TEXTURE_2D,1,V,me.width,me.height):t.texImage2D(n.TEXTURE_2D,0,V,me.width,me.height,0,ke,et,null));else if(F.isDataTexture)if(Ee.length>0){De&&He&&t.texStorage2D(n.TEXTURE_2D,xt,V,Ee[0].width,Ee[0].height);for(let Me=0,Nt=Ee.length;Me<Nt;Me++)he=Ee[Me],De?je&&t.texSubImage2D(n.TEXTURE_2D,Me,0,0,he.width,he.height,ke,et,he.data):t.texImage2D(n.TEXTURE_2D,Me,V,he.width,he.height,0,ke,et,he.data);F.generateMipmaps=!1}else De?(He&&t.texStorage2D(n.TEXTURE_2D,xt,V,me.width,me.height),je&&lt(F,me,ke,et)):t.texImage2D(n.TEXTURE_2D,0,V,me.width,me.height,0,ke,et,me.data);else if(F.isCompressedTexture)if(F.isCompressedArrayTexture){De&&He&&t.texStorage3D(n.TEXTURE_2D_ARRAY,xt,V,Ee[0].width,Ee[0].height,me.depth);for(let Me=0,Nt=Ee.length;Me<Nt;Me++)if(he=Ee[Me],F.format!==us)if(ke!==null)if(De){if(je)if(F.layerUpdates.size>0){let _=of(he.width,he.height,F.format,F.type);for(let S of F.layerUpdates){let E=he.data.subarray(S*_/he.data.BYTES_PER_ELEMENT,(S+1)*_/he.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Me,0,0,S,he.width,he.height,1,ke,E)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Me,0,0,0,he.width,he.height,me.depth,ke,he.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Me,V,he.width,he.height,me.depth,0,he.data,0,0);else Tt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else De?je&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,Me,0,0,0,he.width,he.height,me.depth,ke,et,he.data):t.texImage3D(n.TEXTURE_2D_ARRAY,Me,V,he.width,he.height,me.depth,0,ke,et,he.data);F.layerUpdates.size>0&&F.clearLayerUpdates()}else{De&&He&&t.texStorage2D(n.TEXTURE_2D,xt,V,Ee[0].width,Ee[0].height);for(let Me=0,Nt=Ee.length;Me<Nt;Me++)he=Ee[Me],F.format!==us?ke!==null?De?je&&t.compressedTexSubImage2D(n.TEXTURE_2D,Me,0,0,he.width,he.height,ke,he.data):t.compressedTexImage2D(n.TEXTURE_2D,Me,V,he.width,he.height,0,he.data):Tt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):De?je&&t.texSubImage2D(n.TEXTURE_2D,Me,0,0,he.width,he.height,ke,et,he.data):t.texImage2D(n.TEXTURE_2D,Me,V,he.width,he.height,0,ke,et,he.data)}else if(F.isDataArrayTexture)if(De){if(He&&t.texStorage3D(n.TEXTURE_2D_ARRAY,xt,V,me.width,me.height,me.depth),je)if(F.layerUpdates.size>0){let Me=of(me.width,me.height,F.format,F.type);for(let Nt of F.layerUpdates){let _=me.data.subarray(Nt*Me/me.data.BYTES_PER_ELEMENT,(Nt+1)*Me/me.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Nt,me.width,me.height,1,ke,et,_)}F.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,me.width,me.height,me.depth,ke,et,me.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,V,me.width,me.height,me.depth,0,ke,et,me.data);else if(F.isData3DTexture)De?(He&&t.texStorage3D(n.TEXTURE_3D,xt,V,me.width,me.height,me.depth),je&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,me.width,me.height,me.depth,ke,et,me.data)):t.texImage3D(n.TEXTURE_3D,0,V,me.width,me.height,me.depth,0,ke,et,me.data);else if(F.isFramebufferTexture){if(He)if(De)t.texStorage2D(n.TEXTURE_2D,xt,V,me.width,me.height);else{let Me=me.width,Nt=me.height;for(let _=0;_<xt;_++)t.texImage2D(n.TEXTURE_2D,_,V,Me,Nt,0,ke,et,null),Me>>=1,Nt>>=1}}else if(F.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let Me=n.canvas;if(Me.getAttribute("content")!=="drawable"&&Me.setAttribute("content","drawable"),me.hasAttribute("drawable")||me.setAttribute("drawable",""),me.parentNode!==Me){Me.appendChild(me),d.add(F),Me.onpaint=E=>{let p=E.changedElements;for(let D of d)p.includes(D.image)&&(D.needsUpdate=!0)},Me.requestPaint();return}let Nt;try{Nt=Me.getElementImageDefaultSize(me)}catch(E){if(E.name!=="InvalidStateError")throw E;Me.requestPaint();return}let _=Math.ceil(Nt.width),S=Math.ceil(Nt.height);if(_===0||S===0)return;(He||U.__width!==_||U.__height!==S)&&(t.texImage2D(n.TEXTURE_2D,0,n.RGBA8,_,S,0,n.RGBA,n.UNSIGNED_BYTE,null),U.__width=_,U.__height=S),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,me,{width:_,height:S}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(Ee.length>0){if(De&&He){let Me=St(Ee[0]);t.texStorage2D(n.TEXTURE_2D,xt,V,Me.width,Me.height)}for(let Me=0,Nt=Ee.length;Me<Nt;Me++)he=Ee[Me],De?je&&t.texSubImage2D(n.TEXTURE_2D,Me,0,0,ke,et,he):t.texImage2D(n.TEXTURE_2D,Me,V,ke,et,he);F.generateMipmaps=!1}else if(De){if(He){let Me=St(me);t.texStorage2D(n.TEXTURE_2D,xt,V,Me.width,Me.height)}je&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ke,et,me)}else t.texImage2D(n.TEXTURE_2D,0,V,ke,et,me);P(F)&&F.mipmapsAutoUpdate===!0&&w(we),ze.__version=Oe.version,F.onUpdate&&F.onUpdate(F)}U.__version=F.version}function Yt(U,F,se){if(F.image.length!==6)return;let we=Se(U,F),ge=F.source;t.bindTexture(n.TEXTURE_CUBE_MAP,U.__webglTexture,n.TEXTURE0+se);let Oe=i.get(ge);if(ge.version!==Oe.__version||we===!0){t.activeTexture(n.TEXTURE0+se);let ze=Wt.getPrimaries(Wt.workingColorSpace),pe=F.colorSpace===er?null:Wt.getPrimaries(F.colorSpace),me=F.colorSpace===er||ze===pe?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,F.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,F.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,me);let ke=F.isCompressedTexture||F.image[0].isCompressedTexture,et=F.image[0]&&F.image[0].isDataTexture,V=[];for(let S=0;S<6;S++)!ke&&!et?V[S]=b(F.image[S],!0,s.maxCubemapSize):V[S]=et?F.image[S].image:F.image[S],V[S]=pt(F,V[S]);let he=V[0],Ee=r.convert(F.format,F.colorSpace),De=r.convert(F.type),He=T(F.internalFormat,Ee,De,F.normalized,F.colorSpace),je=F.isVideoTexture!==!0,xt=Oe.__version===void 0||we===!0,Me=ge.dataReady,Nt=C(F,he);Te(n.TEXTURE_CUBE_MAP,F);let _;if(F.isDepthTexture){if(He=y(F.format===ws,F.type),xt)if(je)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,He,he.width,he.height);else for(let S=0;S<6;S++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+S,0,He,he.width,he.height,0,Ee,De,null)}else if(ke){je&&xt&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Nt,He,he.width,he.height);for(let S=0;S<6;S++){_=V[S].mipmaps;for(let E=0;E<_.length;E++){let p=_[E];F.format!==us?Ee!==null?je?Me&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+S,E,0,0,p.width,p.height,Ee,p.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+S,E,He,p.width,p.height,0,p.data):Tt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):je?Me&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+S,E,0,0,p.width,p.height,Ee,De,p.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+S,E,He,p.width,p.height,0,Ee,De,p.data)}}}else{if(_=F.mipmaps,je&&xt){_.length>0&&Nt++;let S=St(V[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Nt,He,S.width,S.height)}for(let S=0;S<6;S++)if(et){je?Me&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+S,0,0,0,V[S].width,V[S].height,Ee,De,V[S].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+S,0,He,V[S].width,V[S].height,0,Ee,De,V[S].data);for(let E=0;E<_.length;E++){let D=_[E].image[S].image;je?Me&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+S,E+1,0,0,D.width,D.height,Ee,De,D.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+S,E+1,He,D.width,D.height,0,Ee,De,D.data)}}else{je?Me&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+S,0,0,0,Ee,De,V[S]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+S,0,He,Ee,De,V[S]);for(let E=0;E<_.length;E++){let p=_[E];je?Me&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+S,E+1,0,0,Ee,De,p.image[S]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+S,E+1,He,Ee,De,p.image[S])}}}P(F)&&F.mipmapsAutoUpdate===!0&&w(n.TEXTURE_CUBE_MAP),Oe.__version=ge.version,F.onUpdate&&F.onUpdate(F)}U.__version=F.version}function Ut(U,F,se,we,ge,Oe){let ze=r.convert(se.format,se.colorSpace),pe=r.convert(se.type),me=T(se.internalFormat,ze,pe,se.normalized,se.colorSpace),ke=i.get(F),et=i.get(se);if(et.__renderTarget=F,!ke.__hasExternalTextures){let V=Math.max(1,F.width>>Oe),he=Math.max(1,F.height>>Oe);ge===n.TEXTURE_3D||ge===n.TEXTURE_2D_ARRAY?t.texImage3D(ge,Oe,me,V,he,F.depth,0,ze,pe,null):t.texImage2D(ge,Oe,me,V,he,0,ze,pe,null)}t.bindFramebuffer(n.FRAMEBUFFER,U),Ve(F)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,we,ge,et.__webglTexture,0,an(F)):(ge===n.TEXTURE_2D||ge>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ge<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,we,ge,et.__webglTexture,Oe),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Tn(U,F,se){if(n.bindRenderbuffer(n.RENDERBUFFER,U),F.depthBuffer){let we=F.depthTexture,ge=we&&we.isDepthTexture?we.type:null,Oe=y(F.stencilBuffer,ge),ze=F.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Ve(F)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,an(F),Oe,F.width,F.height):se?n.renderbufferStorageMultisample(n.RENDERBUFFER,an(F),Oe,F.width,F.height):n.renderbufferStorage(n.RENDERBUFFER,Oe,F.width,F.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,ze,n.RENDERBUFFER,U)}else{let we=F.textures;for(let ge=0;ge<we.length;ge++){let Oe=we[ge],ze=r.convert(Oe.format,Oe.colorSpace),pe=r.convert(Oe.type),me=T(Oe.internalFormat,ze,pe,Oe.normalized,Oe.colorSpace);Ve(F)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,an(F),me,F.width,F.height):se?n.renderbufferStorageMultisample(n.RENDERBUFFER,an(F),me,F.width,F.height):n.renderbufferStorage(n.RENDERBUFFER,me,F.width,F.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function wn(U,F,se){let we=F.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,U),!(F.depthTexture&&F.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ge=i.get(F.depthTexture);ge.__renderTarget=F;let Oe=we?F.depthTexture.image[0]:F.depthTexture.image;(!ge.__webglTexture||Oe.width!==F.width||Oe.height!==F.height)&&(Oe.width=F.width,Oe.height=F.height,F.depthTexture.needsUpdate=!0),we?Re(F.depthTexture,0):ue(F.depthTexture,0);let ze=ge.__webglTexture,pe=an(F),me=we?n.TEXTURE_CUBE_MAP_POSITIVE_X+se:n.TEXTURE_2D,ke=F.depthTexture.format===ws?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(F.depthTexture.format===Ms)Ve(F)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ke,me,ze,0,pe):n.framebufferTexture2D(n.FRAMEBUFFER,ke,me,ze,0);else if(F.depthTexture.format===ws)Ve(F)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ke,me,ze,0,pe):n.framebufferTexture2D(n.FRAMEBUFFER,ke,me,ze,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Cn(U){let F=i.get(U),se=U.isWebGLCubeRenderTarget===!0;if(F.__boundDepthTexture!==U.depthTexture){let we=U.depthTexture;if(F.__depthDisposeCallback&&F.__depthDisposeCallback(),we){let ge=()=>{delete F.__boundDepthTexture,delete F.__depthDisposeCallback,we.removeEventListener("dispose",ge)};we.addEventListener("dispose",ge),F.__depthDisposeCallback=ge}F.__boundDepthTexture=we}if(U.depthTexture&&!F.__autoAllocateDepthBuffer)if(se)for(let we=0;we<6;we++)wn(F.__webglFramebuffer[we],U,we);else U.texture.mipmaps.length>0?wn(F.__webglFramebuffer[0],U,0):wn(F.__webglFramebuffer,U,0);else if(se){F.__webglDepthbuffer=[];for(let we=0;we<6;we++)if(t.bindFramebuffer(n.FRAMEBUFFER,F.__webglFramebuffer[we]),F.__webglDepthbuffer[we]===void 0)F.__webglDepthbuffer[we]=n.createRenderbuffer(),Tn(F.__webglDepthbuffer[we],U,!1);else{let ge=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Oe=F.__webglDepthbuffer[we];n.bindRenderbuffer(n.RENDERBUFFER,Oe),n.framebufferRenderbuffer(n.FRAMEBUFFER,ge,n.RENDERBUFFER,Oe)}}else if(U.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,F.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,F.__webglFramebuffer),F.__webglDepthbuffer===void 0)F.__webglDepthbuffer=n.createRenderbuffer(),Tn(F.__webglDepthbuffer,U,!1);else{let ge=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Oe=F.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Oe),n.framebufferRenderbuffer(n.FRAMEBUFFER,ge,n.RENDERBUFFER,Oe)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Nn(U,F,se){let we=i.get(U);F!==void 0&&Ut(we.__webglFramebuffer,U,U.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),se!==void 0&&Cn(U)}function Un(U){let F=U.texture,se=i.get(U),we=i.get(F);U.addEventListener("dispose",X),G(U);let ge=U.textures,Oe=U.isWebGLCubeRenderTarget===!0,ze=ge.length>1;if(ze||(we.__webglTexture===void 0&&(we.__webglTexture=n.createTexture()),we.__version=F.version,a.memory.textures++),Oe){se.__webglFramebuffer=[];for(let pe=0;pe<6;pe++)if(F.mipmaps.length>0){se.__webglFramebuffer[pe]=[];for(let me=0;me<F.mipmaps.length;me++)se.__webglFramebuffer[pe][me]=n.createFramebuffer()}else se.__webglFramebuffer[pe]=n.createFramebuffer()}else{if(F.mipmaps.length>0){se.__webglFramebuffer=[];for(let pe=0;pe<F.mipmaps.length;pe++)se.__webglFramebuffer[pe]=n.createFramebuffer()}else se.__webglFramebuffer=n.createFramebuffer();if(ze)for(let pe=0,me=ge.length;pe<me;pe++){let ke=i.get(ge[pe]);ke.__webglTexture===void 0&&(ke.__webglTexture=n.createTexture(),a.memory.textures++)}if(U.samples>0&&Ve(U)===!1){se.__webglMultisampledFramebuffer=n.createFramebuffer(),se.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,se.__webglMultisampledFramebuffer);for(let pe=0;pe<ge.length;pe++){let me=ge[pe];se.__webglColorRenderbuffer[pe]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,se.__webglColorRenderbuffer[pe]);let ke=r.convert(me.format,me.colorSpace),et=r.convert(me.type),V=T(me.internalFormat,ke,et,me.normalized,me.colorSpace,U.isXRRenderTarget===!0),he=an(U);n.renderbufferStorageMultisample(n.RENDERBUFFER,he,V,U.width,U.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+pe,n.RENDERBUFFER,se.__webglColorRenderbuffer[pe])}n.bindRenderbuffer(n.RENDERBUFFER,null),U.depthBuffer&&(se.__webglDepthRenderbuffer=n.createRenderbuffer(),Tn(se.__webglDepthRenderbuffer,U,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Oe){t.bindTexture(n.TEXTURE_CUBE_MAP,we.__webglTexture),Te(n.TEXTURE_CUBE_MAP,F);for(let pe=0;pe<6;pe++)if(F.mipmaps.length>0)for(let me=0;me<F.mipmaps.length;me++)Ut(se.__webglFramebuffer[pe][me],U,F,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,me);else Ut(se.__webglFramebuffer[pe],U,F,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0);P(F)?w(n.TEXTURE_CUBE_MAP):F.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,F.mipmaps.length-1),t.unbindTexture()}else if(ze){for(let pe=0,me=ge.length;pe<me;pe++){let ke=ge[pe],et=i.get(ke),V=n.TEXTURE_2D;(U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(V=U.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(V,et.__webglTexture),Te(V,ke),Ut(se.__webglFramebuffer,U,ke,n.COLOR_ATTACHMENT0+pe,V,0),P(ke)&&w(V)}t.unbindTexture()}else{let pe=n.TEXTURE_2D;if((U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(pe=U.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(pe,we.__webglTexture),Te(pe,F),F.mipmaps.length>0)for(let me=0;me<F.mipmaps.length;me++)Ut(se.__webglFramebuffer[me],U,F,n.COLOR_ATTACHMENT0,pe,me);else Ut(se.__webglFramebuffer,U,F,n.COLOR_ATTACHMENT0,pe,0);P(F)?w(pe):F.mipmaps.length>0&&n.texParameteri(pe,n.TEXTURE_MAX_LEVEL,F.mipmaps.length-1),t.unbindTexture()}U.depthBuffer&&Cn(U)}function J(U){let F=U.textures;for(let se=0,we=F.length;se<we;se++){let ge=F[se];if(P(ge)&&ge.mipmapsAutoUpdate===!0){let Oe=L(U),ze=i.get(ge).__webglTexture;t.bindTexture(Oe,ze),w(Oe),t.unbindTexture()}}}let Fn=[];function $t(U){if(U.samples>0){if(Ve(U)===!1){let F=U.textures,se=U.width,we=U.height,ge=n.COLOR_BUFFER_BIT,Oe=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ze=i.get(U),pe=F.length>1;if(pe)for(let ke=0;ke<F.length;ke++)t.bindFramebuffer(n.FRAMEBUFFER,ze.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ke,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,ze.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ke,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,ze.__webglMultisampledFramebuffer),U.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ze.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ze.__webglFramebuffer);for(let ke=0;ke<F.length;ke++){if(U.resolveDepthBuffer&&(U.depthBuffer&&(ge|=n.DEPTH_BUFFER_BIT),U.stencilBuffer&&U.resolveStencilBuffer&&(ge|=n.STENCIL_BUFFER_BIT)),pe){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ze.__webglColorRenderbuffer[ke]);let et=i.get(F[ke]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,et,0)}n.blitFramebuffer(0,0,se,we,0,0,se,we,ge,n.NEAREST),o===!0&&(Fn.length=0,Fn.push(n.COLOR_ATTACHMENT0+ke),U.depthBuffer&&U.storeMultisampledDepthBuffer===!1&&Fn.push(Oe),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Fn))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),pe)for(let ke=0;ke<F.length;ke++){t.bindFramebuffer(n.FRAMEBUFFER,ze.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ke,n.RENDERBUFFER,ze.__webglColorRenderbuffer[ke]);let et=i.get(F[ke]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,ze.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ke,n.TEXTURE_2D,et,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ze.__webglMultisampledFramebuffer)}else if(U.depthBuffer&&U.storeMultisampledDepthBuffer===!1&&o){let F=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[F])}}}function an(U){return Math.min(s.maxSamples,U.samples)}function Ve(U){let F=i.get(U);return U.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&F.__useRenderToTexture!==!1}function Rn(U){let F=a.render.frame;u.get(U)!==F&&(u.set(U,F),U.update())}function pt(U,F){let se=U.colorSpace,we=U.format,ge=U.type;return U.isCompressedTexture===!0||U.isVideoTexture===!0||se!==No&&se!==er&&(Wt.getTransfer(se)===Qt?(we!==us||ge!==gi)&&Tt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Et("WebGLTextures: Unsupported texture color space:",se)),F}function St(U){return typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement?(c.width=U.naturalWidth||U.width,c.height=U.naturalHeight||U.height):typeof VideoFrame<"u"&&U instanceof VideoFrame?(c.width=U.displayWidth,c.height=U.displayHeight):(c.width=U.width,c.height=U.height),c}this.allocateTextureUnit=We,this.resetTextureUnits=oe,this.getTextureUnits=ve,this.setTextureUnits=_e,this.setTexture2D=ue,this.setTexture2DArray=Ie,this.setTexture3D=Le,this.setTextureCube=Re,this.rebindTextures=Nn,this.setupRenderTarget=Un,this.updateRenderTargetMipmap=J,this.updateMultisampleRenderTarget=$t,this.setupDepthRenderbuffer=Cn,this.setupFrameBufferTexture=Ut,this.useMultisampledRTT=Ve,this.dispose=Y}function db(n,e){function t(i,s=er){let r,a=Wt.getTransfer(s);if(i===gi)return n.UNSIGNED_BYTE;if(i===vu)return n.UNSIGNED_SHORT_4_4_4_4;if(i===_u)return n.UNSIGNED_SHORT_5_5_5_1;if(i===jd)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Yd)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Wd)return n.BYTE;if(i===Xd)return n.SHORT;if(i===Wa)return n.UNSIGNED_SHORT;if(i===xu)return n.INT;if(i===ls)return n.UNSIGNED_INT;if(i===ai)return n.FLOAT;if(i===cs)return n.HALF_FLOAT;if(i===qd)return n.ALPHA;if(i===Zd)return n.RGB;if(i===us)return n.RGBA;if(i===Ms)return n.DEPTH_COMPONENT;if(i===ws)return n.DEPTH_STENCIL;if(i===yu)return n.RED;if(i===Mu)return n.RED_INTEGER;if(i===Cr)return n.RG;if(i===bu)return n.RG_INTEGER;if(i===Su)return n.RGBA_INTEGER;if(i===sl||i===rl||i===al||i===ol)if(a===Qt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===sl)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===rl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===al)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ol)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===sl)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===rl)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===al)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ol)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Au||i===Eu||i===Tu||i===wu)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Au)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Eu)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Tu)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===wu)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Cu||i===Fu||i===Ru||i===Iu||i===Pu||i===ll||i===Lu)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Cu||i===Fu)return a===Qt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Ru)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Iu)return r.COMPRESSED_R11_EAC;if(i===Pu)return r.COMPRESSED_SIGNED_R11_EAC;if(i===ll)return r.COMPRESSED_RG11_EAC;if(i===Lu)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Du||i===Nu||i===Uu||i===Bu||i===Ou||i===zu||i===ku||i===Gu||i===Vu||i===Hu||i===Wu||i===Xu||i===ju||i===Yu)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Du)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Nu)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Uu)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Bu)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Ou)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===zu)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===ku)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Gu)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Vu)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Hu)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Wu)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Xu)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===ju)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Yu)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===qu||i===Zu||i===Ju)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===qu)return a===Qt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Zu)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Ju)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===$u||i===Ku||i===cl||i===Qu)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===$u)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Ku)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===cl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Qu)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===na?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var fb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,pb=`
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

}`,bf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new jo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new mi({vertexShader:fb,fragmentShader:pb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new jt(new Jr(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Sf=class extends bs{constructor(e,t){super();let i=this,s=null,r=1,a=null,l="local-floor",o=1,c=null,u=null,d=null,f=null,g=null,x=null,A=typeof XRWebGLBinding<"u",m=new bf,v={},b=t.getContextAttributes(),P=null,w=null,L=[],T=[],y=new nt,C=null,G=null,R=new qn;R.viewport=new cn;let H=new qn;H.viewport=new cn;let X=[R,H],W=new pu,Q=null,Y=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let ue=L[q];return ue===void 0&&(ue=new Oa,L[q]=ue),ue.getTargetRaySpace()},this.getControllerGrip=function(q){let ue=L[q];return ue===void 0&&(ue=new Oa,L[q]=ue),ue.getGripSpace()},this.getHand=function(q){let ue=L[q];return ue===void 0&&(ue=new Oa,L[q]=ue),ue.getHandSpace()};function ce(q){let ue=T.indexOf(q.inputSource);if(ue===-1)return;let Ie=L[ue];Ie!==void 0&&(Ie.update(q.inputSource,q.frame,c||a),Ie.dispatchEvent({type:q.type,data:q.inputSource}))}function K(){s.removeEventListener("select",ce),s.removeEventListener("selectstart",ce),s.removeEventListener("selectend",ce),s.removeEventListener("squeeze",ce),s.removeEventListener("squeezestart",ce),s.removeEventListener("squeezeend",ce),s.removeEventListener("end",K),s.removeEventListener("inputsourceschange",ee);for(let q=0;q<L.length;q++){let ue=T[q];ue!==null&&(T[q]=null,L[q].disconnect(ue))}Q=null,Y=null,m.reset();for(let q in v)delete v[q];if(e.setRenderTarget(P),g=null,f=null,d=null,s=null,w=null,We.stop(),i.isPresenting=!1,e.setPixelRatio(C),e.setSize(y.width,y.height,!1),G!==null){let q=G.camera;q.fov=G.fov,q.zoom=G.zoom,q.updateProjectionMatrix(),G=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,i.isPresenting===!0&&Tt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){l=q,i.isPresenting===!0&&Tt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return f!==null?f:g},this.getBinding=function(){return d===null&&A&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(q){if(s=q,s!==null){if(P=e.getRenderTarget(),s.addEventListener("select",ce),s.addEventListener("selectstart",ce),s.addEventListener("selectend",ce),s.addEventListener("squeeze",ce),s.addEventListener("squeezestart",ce),s.addEventListener("squeezeend",ce),s.addEventListener("end",K),s.addEventListener("inputsourceschange",ee),b.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(y),A&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ie=null,Le=null,Re=null;b.depth&&(Re=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ie=b.stencil?ws:Ms,Le=b.stencil?na:ls);let ot={colorFormat:t.RGBA8,depthFormat:Re,scaleFactor:r};d=this.getBinding(),f=d.createProjectionLayer(ot),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),w=new Ci(f.textureWidth,f.textureHeight,{format:us,type:gi,depthTexture:new Zs(f.textureWidth,f.textureHeight,Le,void 0,void 0,void 0,void 0,void 0,void 0,Ie),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let Ie={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};g=new XRWebGLLayer(s,t,Ie),s.updateRenderState({baseLayer:g}),e.setPixelRatio(1),e.setSize(g.framebufferWidth,g.framebufferHeight,!1),w=new Ci(g.framebufferWidth,g.framebufferHeight,{format:us,type:gi,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1,storeMultisampledDepthBuffer:g.ignoreDepthValues===!1,storeMultisampledStencilBuffer:g.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(o),c=null,a=await s.requestReferenceSpace(l),We.setContext(s),We.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function ee(q){for(let ue=0;ue<q.removed.length;ue++){let Ie=q.removed[ue],Le=T.indexOf(Ie);Le>=0&&(T[Le]=null,L[Le].disconnect(Ie))}for(let ue=0;ue<q.added.length;ue++){let Ie=q.added[ue],Le=T.indexOf(Ie);if(Le===-1){for(let ot=0;ot<L.length;ot++)if(ot>=T.length){T.push(Ie),Le=ot;break}else if(T[ot]===null){T[ot]=Ie,Le=ot;break}if(Le===-1)break}let Re=L[Le];Re&&Re.connect(Ie)}}function te(q,ue){ue===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(ue.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(s===null)return;let ue=q.near,Ie=q.far;m.texture!==null&&(m.depthNear>0&&(ue=m.depthNear),m.depthFar>0&&(Ie=m.depthFar)),W.near=H.near=R.near=ue,W.far=H.far=R.far=Ie,(Q!==W.near||Y!==W.far)&&(s.updateRenderState({depthNear:W.near,depthFar:W.far}),Q=W.near,Y=W.far),W.layers.mask=q.layers.mask|6,R.layers.mask=W.layers.mask&-5,H.layers.mask=W.layers.mask&-3;let Le=q.parent,Re=W.cameras;te(W,Le);for(let ot=0;ot<Re.length;ot++)te(Re[ot],Le);W.projectionMatrix.copy(R.projectionMatrix),W.projectionMatrixInverse.copy(R.projectionMatrixInverse),G===null&&q.isPerspectiveCamera&&(G={camera:q,fov:q.fov,zoom:q.zoom}),oe(q,W,Le)};function oe(q,ue,Ie){Ie===null?q.matrix.copy(ue.matrixWorld):(q.matrix.copy(Ie.matrixWorld),q.matrix.invert(),q.matrix.multiply(ue.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(ue.projectionMatrix),q.projectionMatrixInverse.copy(ue.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=Gc*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return W},this.getFoveation=function(){if(!(f===null&&g===null))return o},this.setFoveation=function(q){o=q,f!==null&&(f.fixedFoveation=q),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=q)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(W)},this.getCameraTexture=function(q){return v[q]};let ve=null;function _e(q,ue){if(u=ue.getViewerPose(c||a),x=ue,u!==null){let Ie=u.views;g!==null&&(e.setRenderTargetFramebuffer(w,g.framebuffer),e.setRenderTarget(w));let Le=!1;Ie.length!==W.cameras.length&&(W.cameras.length=0,Le=!0);for(let le=0;le<Ie.length;le++){let Te=Ie[le],Se=null;if(g!==null)Se=g.getViewport(Te);else{let lt=d.getViewSubImage(f,Te);Se=lt.viewport,le===0&&(e.setRenderTargetTextures(w,lt.colorTexture,lt.depthStencilTexture),e.setRenderTarget(w))}let xe=X[le];xe===void 0&&(xe=new qn,xe.layers.enable(le),xe.viewport=new cn,X[le]=xe),xe.matrix.fromArray(Te.transform.matrix),xe.matrix.decompose(xe.position,xe.quaternion,xe.scale),xe.projectionMatrix.fromArray(Te.projectionMatrix),xe.projectionMatrixInverse.copy(xe.projectionMatrix).invert(),xe.viewport.set(Se.x,Se.y,Se.width,Se.height),le===0&&(W.matrix.copy(xe.matrix),W.matrix.decompose(W.position,W.quaternion,W.scale)),Le===!0&&W.cameras.push(xe)}let Re=s.enabledFeatures;if(Re&&Re.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&A){d=i.getBinding();let le=d.getDepthInformation(Ie[0]);le&&le.isValid&&le.texture&&m.init(le,s.renderState)}if(Re&&Re.includes("camera-access")&&A){e.state.unbindTexture(),d=i.getBinding();for(let le=0;le<Ie.length;le++){let Te=Ie[le].camera;if(Te){let Se=v[Te];Se||(Se=new jo,v[Te]=Se);let xe=d.getCameraImage(Te);Se.sourceTexture=xe}}}}for(let Ie=0;Ie<L.length;Ie++){let Le=T[Ie],Re=L[Ie];Le!==null&&Re!==void 0&&Re.update(Le,ue,c||a)}ve&&ve(q,ue),ue.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ue}),x=null}let We=new D0;We.setAnimationLoop(_e),this.setAnimationLoop=function(q){ve=q},this.dispose=function(){}}},mb=new qt,W0=new Ft;W0.set(-1,0,0,0,1,0,0,0,1);function gb(n,e){function t(m,v){m.matrixAutoUpdate===!0&&m.updateMatrix(),v.value.copy(m.matrix)}function i(m,v){v.color.getRGB(m.fogColor.value,sf(n)),v.isFog?(m.fogNear.value=v.near,m.fogFar.value=v.far):v.isFogExp2&&(m.fogDensity.value=v.density)}function s(m,v,b,P,w){v.isNodeMaterial?v.uniformsNeedUpdate=!1:v.isMeshBasicMaterial?r(m,v):v.isMeshLambertMaterial?(r(m,v),v.envMap&&(m.envMapIntensity.value=v.envMapIntensity)):v.isMeshToonMaterial?(r(m,v),d(m,v)):v.isMeshPhongMaterial?(r(m,v),u(m,v),v.envMap&&(m.envMapIntensity.value=v.envMapIntensity)):v.isMeshStandardMaterial?(r(m,v),f(m,v),v.isMeshPhysicalMaterial&&g(m,v,w)):v.isMeshMatcapMaterial?(r(m,v),x(m,v)):v.isMeshDepthMaterial?r(m,v):v.isMeshDistanceMaterial?(r(m,v),A(m,v)):v.isMeshNormalMaterial?r(m,v):v.isLineBasicMaterial?(a(m,v),v.isLineDashedMaterial&&l(m,v)):v.isPointsMaterial?o(m,v,b,P):v.isSpriteMaterial?c(m,v):v.isShadowMaterial?(m.color.value.copy(v.color),m.opacity.value=v.opacity):v.isShaderMaterial&&(v.uniformsNeedUpdate=!1)}function r(m,v){m.opacity.value=v.opacity,v.color&&m.diffuse.value.copy(v.color),v.emissive&&m.emissive.value.copy(v.emissive).multiplyScalar(v.emissiveIntensity),v.map&&(m.map.value=v.map,t(v.map,m.mapTransform)),v.alphaMap&&(m.alphaMap.value=v.alphaMap,t(v.alphaMap,m.alphaMapTransform)),v.bumpMap&&(m.bumpMap.value=v.bumpMap,t(v.bumpMap,m.bumpMapTransform),m.bumpScale.value=v.bumpScale,v.side===Zn&&(m.bumpScale.value*=-1)),v.normalMap&&(m.normalMap.value=v.normalMap,t(v.normalMap,m.normalMapTransform),m.normalScale.value.copy(v.normalScale),v.side===Zn&&m.normalScale.value.negate()),v.displacementMap&&(m.displacementMap.value=v.displacementMap,t(v.displacementMap,m.displacementMapTransform),m.displacementScale.value=v.displacementScale,m.displacementBias.value=v.displacementBias),v.emissiveMap&&(m.emissiveMap.value=v.emissiveMap,t(v.emissiveMap,m.emissiveMapTransform)),v.specularMap&&(m.specularMap.value=v.specularMap,t(v.specularMap,m.specularMapTransform)),v.alphaTest>0&&(m.alphaTest.value=v.alphaTest);let b=e.get(v),P=b.envMap,w=b.envMapRotation;P&&(m.envMap.value=P,m.envMapRotation.value.setFromMatrix4(mb.makeRotationFromEuler(w)).transpose(),P.isCubeTexture&&P.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(W0),m.reflectivity.value=v.reflectivity,m.ior.value=v.ior,m.refractionRatio.value=v.refractionRatio),v.lightMap&&(m.lightMap.value=v.lightMap,m.lightMapIntensity.value=v.lightMapIntensity,t(v.lightMap,m.lightMapTransform)),v.aoMap&&(m.aoMap.value=v.aoMap,m.aoMapIntensity.value=v.aoMapIntensity,t(v.aoMap,m.aoMapTransform))}function a(m,v){m.diffuse.value.copy(v.color),m.opacity.value=v.opacity,v.map&&(m.map.value=v.map,t(v.map,m.mapTransform))}function l(m,v){m.dashSize.value=v.dashSize,m.totalSize.value=v.dashSize+v.gapSize,m.scale.value=v.scale}function o(m,v,b,P){m.diffuse.value.copy(v.color),m.opacity.value=v.opacity,m.size.value=v.size*b,m.scale.value=P*.5,v.map&&(m.map.value=v.map,t(v.map,m.uvTransform)),v.alphaMap&&(m.alphaMap.value=v.alphaMap,t(v.alphaMap,m.alphaMapTransform)),v.alphaTest>0&&(m.alphaTest.value=v.alphaTest)}function c(m,v){m.diffuse.value.copy(v.color),m.opacity.value=v.opacity,m.rotation.value=v.rotation,v.map&&(m.map.value=v.map,t(v.map,m.mapTransform)),v.alphaMap&&(m.alphaMap.value=v.alphaMap,t(v.alphaMap,m.alphaMapTransform)),v.alphaTest>0&&(m.alphaTest.value=v.alphaTest)}function u(m,v){m.specular.value.copy(v.specular),m.shininess.value=Math.max(v.shininess,1e-4)}function d(m,v){v.gradientMap&&(m.gradientMap.value=v.gradientMap)}function f(m,v){m.metalness.value=v.metalness,v.metalnessMap&&(m.metalnessMap.value=v.metalnessMap,t(v.metalnessMap,m.metalnessMapTransform)),m.roughness.value=v.roughness,v.roughnessMap&&(m.roughnessMap.value=v.roughnessMap,t(v.roughnessMap,m.roughnessMapTransform)),v.envMap&&(m.envMapIntensity.value=v.envMapIntensity)}function g(m,v,b){m.ior.value=v.ior,v.diffuseRoughness>0&&(m.diffuseRoughness.value=v.diffuseRoughness,v.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=v.diffuseRoughnessMap,t(v.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),v.sheen>0&&(m.sheenColor.value.copy(v.sheenColor).multiplyScalar(v.sheen),m.sheenRoughness.value=v.sheenRoughness,v.sheenColorMap&&(m.sheenColorMap.value=v.sheenColorMap,t(v.sheenColorMap,m.sheenColorMapTransform)),v.sheenRoughnessMap&&(m.sheenRoughnessMap.value=v.sheenRoughnessMap,t(v.sheenRoughnessMap,m.sheenRoughnessMapTransform))),v.clearcoat>0&&(m.clearcoat.value=v.clearcoat,m.clearcoatRoughness.value=v.clearcoatRoughness,v.clearcoatMap&&(m.clearcoatMap.value=v.clearcoatMap,t(v.clearcoatMap,m.clearcoatMapTransform)),v.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=v.clearcoatRoughnessMap,t(v.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),v.clearcoatNormalMap&&(m.clearcoatNormalMap.value=v.clearcoatNormalMap,t(v.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(v.clearcoatNormalScale),v.side===Zn&&m.clearcoatNormalScale.value.negate())),v.dispersion>0&&(m.dispersion.value=v.dispersion),v.retroreflectivity>0&&(m.retroreflectivity.value=v.retroreflectivity),v.iridescence>0&&(m.iridescence.value=v.iridescence,m.iridescenceIOR.value=v.iridescenceIOR,m.iridescenceThicknessMinimum.value=v.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=v.iridescenceThicknessMaximum,v.iridescenceMap&&(m.iridescenceMap.value=v.iridescenceMap,t(v.iridescenceMap,m.iridescenceMapTransform)),v.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=v.iridescenceThicknessMap,t(v.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),v.transmission>0&&(m.transmission.value=v.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),v.transmissionMap&&(m.transmissionMap.value=v.transmissionMap,t(v.transmissionMap,m.transmissionMapTransform)),m.thickness.value=v.thickness,v.thicknessMap&&(m.thicknessMap.value=v.thicknessMap,t(v.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=v.attenuationDistance,m.attenuationColor.value.copy(v.attenuationColor)),v.anisotropy>0&&(m.anisotropyVector.value.set(v.anisotropy*Math.cos(v.anisotropyRotation),v.anisotropy*Math.sin(v.anisotropyRotation)),v.anisotropyMap&&(m.anisotropyMap.value=v.anisotropyMap,t(v.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=v.specularIntensity,m.specularColor.value.copy(v.specularColor),v.specularColorMap&&(m.specularColorMap.value=v.specularColorMap,t(v.specularColorMap,m.specularColorMapTransform)),v.specularIntensityMap&&(m.specularIntensityMap.value=v.specularIntensityMap,t(v.specularIntensityMap,m.specularIntensityMapTransform))}function x(m,v){v.matcap&&(m.matcap.value=v.matcap)}function A(m,v){let b=e.get(v).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function xb(n,e,t,i){let s={},r={};function a(b,P){let w=P.program;i.uniformBlockBinding(b,w,s[b.id])}function l(b,P){let w=s[b.id];w===void 0&&(x(b),w=o(b),s[b.id]=w,b.addEventListener("dispose",m));let L=P.program;i.updateUBOMapping(b,L);let T=e.render.frame;r[b.id]!==T&&(c(b),r[b.id]=T)}function o(b){let P=n.createBuffer(),w=b.__size,L=b.usage;return n.bindBuffer(n.UNIFORM_BUFFER,P),n.bufferData(n.UNIFORM_BUFFER,w,L),n.bindBuffer(n.UNIFORM_BUFFER,null),P}function c(b){let P=s[b.id],w=b.uniforms,L=b.__cache;n.bindBuffer(n.UNIFORM_BUFFER,P);for(let T=0,y=w.length;T<y;T++){let C=w[T];if(Array.isArray(C))for(let G=0,R=C.length;G<R;G++)u(C[G],T,G,L);else u(C,T,0,L)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(b,P,w,L){if(f(b,P,w,L)===!0){let T=b.__offset,y=b.value;if(Array.isArray(y)){let C=0;for(let G=0;G<y.length;G++){let R=y[G],H=A(R,!0);d(R,b.__data,C),C+=H.storage/Float32Array.BYTES_PER_ELEMENT}}else d(y,b.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,T,b.__data)}}function d(b,P,w){typeof b=="number"||typeof b=="boolean"?P[w]=b:b.isMatrix3?(P[w]=b.elements[0],P[w+1]=b.elements[1],P[w+2]=b.elements[2],P[w+3]=0,P[w+4]=b.elements[3],P[w+5]=b.elements[4],P[w+6]=b.elements[5],P[w+7]=0,P[w+8]=b.elements[6],P[w+9]=b.elements[7],P[w+10]=b.elements[8],P[w+11]=0):ArrayBuffer.isView(b)?P.set(b.subarray(0,P.length-w),w):b.toArray(P,w)}function f(b,P,w,L){let T=b.value,y=P+"_"+w;if(Array.isArray(T)){L[y]===void 0&&(L[y]=[]);let C=L[y],G=!1;for(let R=0;R<T.length;R++)g(T[R],C,R)===!0&&(G=!0);return G}return g(T,L,y)}function g(b,P,w){if(P[w]===void 0)return typeof b=="number"||typeof b=="boolean"?P[w]=b:ArrayBuffer.isView(b)?P[w]=b.slice():P[w]=b.clone(),!0;{let L=P[w];if(typeof b=="number"||typeof b=="boolean"){if(L!==b)return P[w]=b,!0}else{if(ArrayBuffer.isView(b))return!0;if(L.equals(b)===!1)return L.copy(b),!0}}return!1}function x(b){let P=b.uniforms,w=0,L=16;for(let y=0,C=P.length;y<C;y++){let G=Array.isArray(P[y])?P[y]:[P[y]];for(let R=0,H=G.length;R<H;R++){let X=G[R],W=Array.isArray(X.value)?X.value:[X.value],Q=Array.isArray(P[y])||Array.isArray(X.value),Y=w;for(let K=0,ee=W.length;K<ee;K++){let te=W[K],oe=A(te,Q),ve=w%L,_e=ve%oe.boundary,We=ve+_e;w+=_e,We!==0&&L-We<oe.storage&&(w+=L-We),K===0&&(Y=w),w+=oe.storage}let ce=X.type==="int"?Int32Array:X.type==="uint"?Uint32Array:Float32Array;X.__data=new ce((w-Y)/Float32Array.BYTES_PER_ELEMENT),X.__offset=Y}}let T=w%L;return T>0&&(w+=L-T),b.__size=w,b.__cache={},this}function A(b,P){let w={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(w.boundary=4,w.storage=4):b.isVector2?(w.boundary=8,w.storage=8):b.isVector3||b.isColor?(w.boundary=16,w.storage=12):b.isVector4?(w.boundary=16,w.storage=16):b.isMatrix3?(w.boundary=16,w.storage=48):b.isMatrix4?(w.boundary=16,w.storage=64):b.isTexture?Tt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(b)?(w.boundary=16,w.storage=b.byteLength):Tt("WebGLRenderer: Unsupported uniform value type.",b),P===!0&&(w.boundary=16,w.storage=Math.ceil(w.storage/16)*16),w}function m(b){let P=b.target;P.removeEventListener("dispose",m),n.deleteBuffer(s[P.id]),delete s[P.id],delete r[P.id]}function v(){for(let b in s)n.deleteBuffer(s[b]);s={},r={}}return{bind:a,update:l,dispose:v}}var vb=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Cs=null;function _b(){return Cs===null&&(Cs=new Vo(vb,16,16,Cr,cs),Cs.name="DFG_LUT",Cs.minFilter=si,Cs.magFilter=si,Cs.wrapS=vs,Cs.wrapT=vs,Cs.generateMipmaps=!1,Cs.needsUpdate=!0),Cs}var Ya=class{constructor(e={}){let{canvas:t=r0(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:l=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:f=!1,outputBufferType:g=gi}=e;this.isWebGLRenderer=!0;let x;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=i.getContextAttributes().alpha}else x=a;let A=g,m=new Set([Su,bu,Mu]),v=new Set([gi,ls,Wa,na,vu,_u]),b=new Uint32Array(4),P=new Int32Array(4),w={textures:[],min:[],max:[],resolution:[],intensity:[]},L=null,T=null,y=[],C=[],G=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ts,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,H=!1,X=null,W=null,Q=null,Y=null;this._outputColorSpace=wi;let ce=0,K=0,ee=null,te=-1,oe=null,ve=new cn,_e=new cn,We=null,q=new ut(0),ue=0,Ie=t.width,Le=t.height,Re=1,ot=null,ie=null,le=new cn(0,0,Ie,Le),Te=new cn(0,0,Ie,Le),Se=!1,xe=new vr,lt=new Xc,ht=!1,Yt=!1,Ut=new qt,Tn=new j,wn=new cn,Cn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Nn=!1;function Un(){return ee===null?Re:1}let J=i;function Fn(M,I){return t.getContext(M,I)}let $t,an,Ve,Rn,pt,St,U,F,se,we,ge,Oe,ze,pe,me,ke,et,V,he,Ee,De,He,je;try{let M={alpha:!0,depth:s,stencil:r,antialias:l,premultipliedAlpha:o,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",Nt,!1),t.addEventListener("webglcontextrestored",_,!1),t.addEventListener("webglcontextcreationerror",S,!1),J===null){let I="webgl2";if(J=Fn(I,M),J===null)throw Fn(I)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}xt()}catch(M){throw t.removeEventListener("webglcontextlost",Nt,!1),t.removeEventListener("webglcontextrestored",_,!1),t.removeEventListener("webglcontextcreationerror",S,!1),Et("WebGLRenderer: "+M.message),M}function xt(){$t=new Ry(J),$t.init(),De=new db(J,$t),an=new _y(J,$t,e,De),Ve=new ub(J,$t),an.reversedDepthBuffer&&f&&Ve.buffers.depth.setReversed(!0),W=J.createFramebuffer(),Q=J.createFramebuffer(),Y=J.createFramebuffer(),Rn=new Ly(J),pt=new JM,St=new hb(J,$t,Ve,pt,an,De,Rn),U=new Fy(R),F=new Pv(J),He=new xy(J,F),se=new Iy(J,F,Rn,He),we=new Ny(J,se,F,He,Rn),V=new Dy(J,an,St),me=new yy(pt),ge=new ZM(R,U,$t,an,He,me),Oe=new gb(R,pt),ze=new KM,pe=new sb($t),et=new gy(R,U,Ve,we,x,o),ke=new cb(R,we,an),je=new xb(J,Rn,an,Ve),he=new vy(J,$t,Rn),Ee=new Py(J,$t,Rn),Rn.programs=ge.programs,R.capabilities=an,R.extensions=$t,R.properties=pt,R.renderLists=ze,R.shadowMap=ke,R.state=Ve,R.info=Rn}A!==gi&&(G=new By(A,t.width,t.height,l,s,r));let Me=new Sf(R,J);this.xr=Me,this.getContext=function(){return J},this.getContextAttributes=function(){return J.getContextAttributes()},this.forceContextLoss=function(){let M=$t.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){let M=$t.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return Re},this.setPixelRatio=function(M){M===void 0||M===Re||(Re=M,this.setSize(Ie,Le,!1))},this.getSize=function(M){return M.set(Ie,Le)},this.setSize=function(M,I,B=!0){if(Me.isPresenting){Tt("WebGLRenderer: Can't change size while VR device is presenting.");return}Ie=M,Le=I,t.width=Math.floor(M*Re),t.height=Math.floor(I*Re),B===!0&&(t.style.width=M+"px",t.style.height=I+"px"),G!==null&&G.setSize(t.width,t.height),this.setViewport(0,0,M,I)},this.getDrawingBufferSize=function(M){return M.set(Ie*Re,Le*Re).floor()},this.setDrawingBufferSize=function(M,I,B){Ie=M,Le=I,Re=B,t.width=Math.floor(M*B),t.height=Math.floor(I*B),G!==null&&G.setSize(t.width,t.height),this.setViewport(0,0,M,I)},this.setEffects=function(M){if(A===gi){Et("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(M){for(let I=0;I<M.length;I++)if(M[I].isOutputPass===!0){Tt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}G.setEffects(M||[])},this.getCurrentViewport=function(M){return M.copy(ve)},this.getViewport=function(M){return M.copy(le)},this.setViewport=function(M,I,B,k){M.isVector4?le.set(M.x,M.y,M.z,M.w):le.set(M,I,B,k),Ve.viewport(ve.copy(le).multiplyScalar(Un()).round())},this.getScissor=function(M){return M.copy(Te)},this.setScissor=function(M,I,B,k){M.isVector4?Te.set(M.x,M.y,M.z,M.w):Te.set(M,I,B,k),Ve.scissor(_e.copy(Te).multiplyScalar(Un()).round())},this.getScissorTest=function(){return Se},this.setScissorTest=function(M){Ve.setScissorTest(Se=M)},this.setOpaqueSort=function(M){ot=M},this.setTransparentSort=function(M){ie=M},this.getClearColor=function(M){return M.copy(et.getClearColor())},this.setClearColor=function(){et.setClearColor(...arguments)},this.getClearAlpha=function(){return et.getClearAlpha()},this.setClearAlpha=function(){et.setClearAlpha(...arguments)},this.clear=function(M=!0,I=!0,B=!0){let k=0;if(M){let O=!1;if(ee!==null){let $=ee.texture.format;O=m.has($)}if(O){let $=ee.texture.type,ae=v.has($),de=et.getClearColor(),be=et.getClearAlpha(),Pe=de.r,Ue=de.g,z=de.b;ae?(b[0]=Pe,b[1]=Ue,b[2]=z,b[3]=be,J.clearBufferuiv(J.COLOR,0,b)):(P[0]=Pe,P[1]=Ue,P[2]=z,P[3]=be,J.clearBufferiv(J.COLOR,0,P))}else k|=J.COLOR_BUFFER_BIT}I&&(k|=J.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),B&&(k|=J.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k!==0&&J.clear(k)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(M){M.setRenderer(this),X=M},this.dispose=function(){t.removeEventListener("webglcontextlost",Nt,!1),t.removeEventListener("webglcontextrestored",_,!1),t.removeEventListener("webglcontextcreationerror",S,!1),G!==null&&G.dispose(),et.dispose(),ze.dispose(),pe.dispose(),St.dispose(),pt.dispose(),U.dispose(),we.dispose(),se.dispose(),He.dispose(),je.dispose(),ge.dispose(),Me.dispose(),Me.removeEventListener("sessionstart",Ne),Me.removeEventListener("sessionend",rt),Xe.stop()};function Nt(M){M.preventDefault(),ef("WebGLRenderer: Context Lost."),H=!0}function _(){ef("WebGLRenderer: Context Restored."),H=!1;let M=Rn.autoReset,I=ke.enabled,B=ke.autoUpdate,k=ke.needsUpdate,O=ke.type;xt(),Rn.autoReset=M,ke.enabled=I,ke.autoUpdate=B,ke.needsUpdate=k,ke.type=O}function S(M){Et("WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function E(M){let I=M.target;I.removeEventListener("dispose",E),p(I)}function p(M){D(M),pt.remove(M)}function D(M){let I=pt.get(M).programs;I!==void 0&&(I.forEach(function(B){ge.releaseProgram(B)}),(M.isShaderMaterial||M.isNodeMaterial)&&ge.releaseShaderCache(M))}this.renderBufferDirect=function(M,I,B,k,O,$){I===null&&(I=Cn);let ae=O.isMesh&&O.matrixWorld.determinantAffine()<0,de=ct(M,I,B,k,O);Ve.setMaterial(k,ae);let be=B.index,Pe=1;if(k.wireframe===!0){if(be=se.getWireframeAttribute(B),be===void 0)return;Pe=2}let Ue=B.drawRange,z=B.attributes.position,Fe=Ue.start*Pe,Je=(Ue.start+Ue.count)*Pe;$!==null&&(Fe=Math.max(Fe,$.start*Pe),Je=Math.min(Je,($.start+$.count)*Pe)),be!==null?(Fe=Math.max(Fe,0),Je=Math.min(Je,be.count)):z!=null&&(Fe=Math.max(Fe,0),Je=Math.min(Je,z.count));let dt=Je-Fe;if(dt<0||dt===1/0)return;He.setup(O,k,de,B,be);let Qe,at=he;if(be!==null&&(Qe=F.get(be),at=Ee,at.setIndex(Qe)),O.isMesh)k.wireframe===!0?(Ve.setLineWidth(k.wireframeLinewidth*Un()),at.setMode(J.LINES)):at.setMode(J.TRIANGLES);else if(O.isLine){let _t=k.linewidth;_t===void 0&&(_t=1),Ve.setLineWidth(_t*Un()),O.isLineSegments?at.setMode(J.LINES):O.isLineLoop?at.setMode(J.LINE_LOOP):at.setMode(J.LINE_STRIP)}else O.isPoints?at.setMode(J.POINTS):O.isSprite&&at.setMode(J.TRIANGLES);if(O.isBatchedMesh)if($t.get("WEBGL_multi_draw"))at.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else{let _t=O._multiDrawStarts,Ge=O._multiDrawCounts,It=O._multiDrawCount,ft=be?F.get(be).bytesPerElement:1,Kt=pt.get(k).currentProgram.getUniforms();for(let Gt=0;Gt<It;Gt++)Kt.setValue(J,"_gl_DrawID",Gt),at.render(_t[Gt]/ft,Ge[Gt])}else if(O.isInstancedMesh)at.renderInstances(Fe,dt,O.count);else if(B.isInstancedBufferGeometry){let _t=B._maxInstanceCount!==void 0?B._maxInstanceCount:1/0,Ge=Math.min(B.instanceCount,_t);at.renderInstances(Fe,dt,Ge)}else at.render(Fe,dt)};function ne(M,I,B,k){X!==null&&M.isNodeMaterial&&X.setObject(k,M),ht===!0&&me.setState(M,B,!1),M.transparent===!0&&M.side===Es&&M.forceSinglePass===!1?(M.side=Zn,M.needsUpdate=!0,mt(M,I,k),M.side=Tr,M.needsUpdate=!0,mt(M,I,k),M.side=Es):mt(M,I,k)}this.compile=function(M,I,B=null){B===null&&(B=M),X!==null&&X.renderStart(M,I,B),T=pe.get(B),T.init(I),C.push(T),B.traverseVisible(function(O){O.isLight&&O.layers.test(I.layers)&&(T.pushLight(O),O.castShadow&&T.pushShadow(O))}),M!==B&&M.traverseVisible(function(O){O.isLight&&O.layers.test(I.layers)&&(T.pushLight(O),O.castShadow&&T.pushShadow(O))}),T.setupLights(),X!==null&&X.updateLights(T.state.lightsArray),Yt=this.localClippingEnabled,ht=me.init(this.clippingPlanes,Yt),ht===!0&&me.setGlobalState(this.clippingPlanes,I),X!==null&&ke.render(T.state.shadowsArray,B,I);let k=new Set;return M.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;let $=O.material;if($)if(Array.isArray($))for(let ae=0;ae<$.length;ae++){let de=$[ae];ne(de,B,I,O),k.add(de)}else ne($,B,I,O),k.add($)}),T=C.pop(),X!==null&&X.renderEnd(),k},this.compileAsync=function(M,I,B=null){let k=this.compile(M,I,B);return new Promise(O=>{function $(){if(k.forEach(function(ae){let be=pt.get(ae).currentProgram;(be===void 0||be.isReady())&&k.delete(ae)}),k.size===0){O(M);return}setTimeout($,10)}$t.get("KHR_parallel_shader_compile")!==null?$():setTimeout($,10)})};let re=null;function Ae(M){re&&re(M)}function Ne(){Xe.stop()}function rt(){Xe.start()}let Xe=new D0;Xe.setAnimationLoop(Ae),typeof self<"u"&&Xe.setContext(self),this.setAnimationLoop=function(M){re=M,Me.setAnimationLoop(M),M===null?Xe.stop():Xe.start()},Me.addEventListener("sessionstart",Ne),Me.addEventListener("sessionend",rt),this.render=function(M,I){if(I!==void 0&&I.isCamera!==!0){Et("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(H===!0)return;X!==null&&X.renderStart(M,I);let B=Me.enabled===!0&&Me.isPresenting===!0,k=G!==null&&(ee===null||B)&&G.begin(R,ee);if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),I.parent===null&&I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),Me.enabled===!0&&Me.isPresenting===!0&&(G===null||G.isCompositing()===!1)&&(Me.cameraAutoUpdate===!0&&Me.updateCamera(I),I=Me.getCamera()),M.isScene===!0&&M.onBeforeRender(R,M,I,ee),T=pe.get(M,C.length),T.init(I),T.state.textureUnits=St.getTextureUnits(),C.push(T),Ut.multiplyMatrices(I.projectionMatrix,I.matrixWorldInverse),I.isArrayCamera?lt.setFromArrayCamera(I):xe.setFromProjectionMatrix(Ut,ki,I.reversedDepth),Yt=this.localClippingEnabled,ht=me.init(this.clippingPlanes,Yt),L=ze.get(M,y.length),L.init(),y.push(L),this.info.render.frame++,Me.enabled===!0&&Me.isPresenting===!0){let ae=R.xr.getDepthSensingMesh();ae!==null&&Ht(ae,I,-1/0,R.sortObjects)}Ht(M,I,0,R.sortObjects),L.finish(),X!==null&&X.updateLights(T.state.lightsArray),R.sortObjects===!0&&L.sort(ot,ie),Nn=Me.enabled===!1||Me.isPresenting===!1||Me.hasDepthSensing()===!1,Nn&&et.addToRenderList(L,M),this.info.autoReset===!0&&this.info.reset(),ht===!0&&me.beginShadows();let O=T.state.shadowsArray;if(ke.render(O,M,I),ht===!0&&me.endShadows(),(k&&G.hasRenderPass())===!1){let ae=L.opaque,de=L.transmissive;if(T.setupLights(),I.isArrayCamera){let be=I.cameras;if(de.length>0)for(let Pe=0,Ue=be.length;Pe<Ue;Pe++){let z=be[Pe];Mt(ae,de,M,z)}Nn&&et.render(M);for(let Pe=0,Ue=be.length;Pe<Ue;Pe++){let z=be[Pe];$e(L,M,z,z.viewport)}}else de.length>0&&Mt(ae,de,M,I),Nn&&et.render(M),$e(L,M,I)}ee!==null&&K===0&&(St.updateMultisampleRenderTarget(ee),St.updateRenderTargetMipmap(ee)),k&&G.end(R),M.isScene===!0&&M.onAfterRender(R,M,I),He.resetDefaultState(),te=-1,oe=null,C.pop(),C.length>0?(T=C[C.length-1],St.setTextureUnits(T.state.textureUnits),ht===!0&&me.setGlobalState(R.clippingPlanes,T.state.camera)):T=null,y.pop(),y.length>0?L=y[y.length-1]:L=null,X!==null&&X.renderEnd()};function Ht(M,I,B,k){if(M.visible===!1)return;if(M.layers.test(I.layers)){if(M.isGroup)B=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(I);else if(M.isLight)T.pushLight(M),M.castShadow&&T.pushShadow(M);else if(M.isSprite){let ae=I.isArrayCamera?lt:xe;if(!M.frustumCulled||M.intersectsFrustum(ae)){k&&wn.setFromMatrixPosition(M.matrixWorld).applyMatrix4(Ut);let de=we.update(M),be=M.material;be.visible&&L.push(M,de,be,B,wn.z,null,I)}}else if(M.isMesh||M.isLine||M.isPoints){let ae=I.isArrayCamera?lt:xe;if(!M.frustumCulled||M.intersectsFrustum(ae)){let de=we.update(M),be=M.material;if(k&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),wn.copy(M.boundingSphere.center)):(de.boundingSphere===null&&de.computeBoundingSphere(),wn.copy(de.boundingSphere.center)),wn.applyMatrix4(M.matrixWorld).applyMatrix4(Ut)),Array.isArray(be)){let Pe=de.groups;for(let Ue=0,z=Pe.length;Ue<z;Ue++){let Fe=Pe[Ue],Je=be[Fe.materialIndex];Je&&Je.visible&&L.push(M,de,Je,B,wn.z,Fe,I)}}else be.visible&&L.push(M,de,be,B,wn.z,null,I)}}}let $=M.children;for(let ae=0,de=$.length;ae<de;ae++)Ht($[ae],I,B,k)}function $e(M,I,B,k){let{opaque:O,transmissive:$,transparent:ae}=M;T.setupLightsView(B),ht===!0&&me.setGlobalState(R.clippingPlanes,B),k&&Ve.viewport(ve.copy(k)),O.length>0&&vt(O,I,B),$.length>0&&vt($,I,B),ae.length>0&&vt(ae,I,B),Ve.buffers.depth.setTest(!0),Ve.buffers.depth.setMask(!0),Ve.buffers.color.setMask(!0),Ve.setPolygonOffset(!1)}function Mt(M,I,B,k){if((B.isScene===!0?B.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[k.id]===void 0){let Fe=$t.has("EXT_color_buffer_half_float")||$t.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[k.id]=new Ci(1,1,{generateMipmaps:!0,type:Fe?cs:gi,minFilter:ta,samples:Math.max(4,an.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Wt.workingColorSpace})}let $=T.state.transmissionRenderTarget[k.id],ae=k.viewport||ve;$.setSize(ae.z*R.transmissionResolutionScale,ae.w*R.transmissionResolutionScale);let de=R.getRenderTarget(),be=R.getActiveCubeFace(),Pe=R.getActiveMipmapLevel();R.setRenderTarget($),R.getClearColor(q),ue=R.getClearAlpha(),ue<1&&R.setClearColor(16777215,.5),R.clear(),Nn&&et.render(B);let Ue=R.toneMapping;R.toneMapping=Ts;let z=k.viewport;if(k.viewport!==void 0&&(k.viewport=void 0),T.setupLightsView(k),ht===!0&&me.setGlobalState(R.clippingPlanes,k),vt(M,B,k),St.updateMultisampleRenderTarget($),St.updateRenderTargetMipmap($),$t.has("WEBGL_multisampled_render_to_texture")===!1){let Fe=!1;for(let Je=0,dt=I.length;Je<dt;Je++){let Qe=I[Je],{object:at,geometry:_t,material:Ge,group:It}=Qe;if(Ge.side===Es&&at.layers.test(k.layers)){let ft=Ge.side;Ge.side=Zn,Ge.needsUpdate=!0,Rt(at,B,k,_t,Ge,It),Ge.side=ft,Ge.needsUpdate=!0,Fe=!0}}Fe===!0&&(St.updateMultisampleRenderTarget($),St.updateRenderTargetMipmap($))}R.setRenderTarget(de,be,Pe),R.setClearColor(q,ue),z!==void 0&&(k.viewport=z),R.toneMapping=Ue}function vt(M,I,B){let k=I.isScene===!0?I.overrideMaterial:null;for(let O=0,$=M.length;O<$;O++){let ae=M[O],{object:de,geometry:be,group:Pe}=ae,Ue=ae.material;Ue.allowOverride===!0&&k!==null&&(Ue=k),de.layers.test(B.layers)&&Rt(de,I,B,be,Ue,Pe)}}function Rt(M,I,B,k,O,$){X!==null&&O.isNodeMaterial&&X.setObject(M,O),M.onBeforeRender(R,I,B,k,O,$),M.modelViewMatrix.multiplyMatrices(B.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),O.onBeforeRender(R,I,B,k,M,$),O.transparent===!0&&O.side===Es&&O.forceSinglePass===!1?(O.side=Zn,O.needsUpdate=!0,R.renderBufferDirect(B,I,k,O,M,$),O.side=Tr,O.needsUpdate=!0,R.renderBufferDirect(B,I,k,O,M,$),O.side=Es):R.renderBufferDirect(B,I,k,O,M,$),M.onAfterRender(R,I,B,k,O,$)}function Ct(M){let I=0;for(let B of M)B.texture!==null&&I++;return I}function mt(M,I,B){I.isScene!==!0&&(I=Cn);let k=pt.get(M),O=T.state.lights,$=T.state.shadowsArray,ae=O.state.version,de=ge.getParameters(M,O.state,$,I,B,T.state.lightProbeGridArray),be=ge.getProgramCacheKey(de),Pe=k.programs;k.environment=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?I.environment:null,k.fog=I.fog;let Ue=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap;k.envMap=U.get(M.envMap||k.environment,Ue),k.envMapRotation=k.environment!==null&&M.envMap===null?I.environmentRotation:M.envMapRotation,Pe===void 0&&(M.addEventListener("dispose",E),Pe=new Map,k.programs=Pe,k.programVariants=new Map);let z=Pe.get(be);if(z!==void 0){if(k.currentProgram===z&&k.lightsStateVersion===ae)return Ke(M,de),z}else de.uniforms=ge.getUniforms(M),X!==null&&M.isNodeMaterial&&X.build(M,B,de),M.onBeforeCompile(de,R),z=ge.acquireProgram(de,be),Pe.set(be,z),k.uniforms=de.uniforms;let Fe=k.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(Fe.clippingPlanes=me.uniform),Ke(M,de),k.needsLights=tt(M),k.lightsStateVersion=ae,k.needsLights&&(Fe.ambientLightColor.value=O.state.ambient,Fe.sunLights.value=O.state.sun,Fe.sunLightShadows.value=O.state.sunShadow,Fe.directionalLights.value=O.state.directional,Fe.directionalLightShadows.value=O.state.directionalShadow,Fe.spotLights.value=O.state.spot,Fe.spotLightShadows.value=O.state.spotShadow,Fe.rectAreaLights.value=O.state.rectArea,Fe.ltc_1.value=O.state.rectAreaLTC1,Fe.ltc_2.value=O.state.rectAreaLTC2,Fe.pointLights.value=O.state.point,Fe.pointLightShadows.value=O.state.pointShadow,Fe.hemisphereLights.value=O.state.hemi,Fe.sunShadowMatrix.value=O.state.sunShadowMatrix,Fe.sunShadowCascade.value=O.state.sunShadowCascade,Fe.directionalShadowMatrix.value=O.state.directionalShadowMatrix,Fe.spotLightMatrix.value=O.state.spotLightMatrix,Fe.spotLightMap.value=O.state.spotLightMap,Fe.pointShadowMatrix.value=O.state.pointShadowMatrix),k.numLightProbeGrids=Ct(T.state.lightProbeGridArray),k.currentProgram=z,k.uniformsList=null,z}function wt(M,I,B,k,O){let $=pt.get(M),ae=$.currentProgram.id+","+k+","+O,de=$.programVariants.get(ae);return de===void 0?(de=mt(M,I,B),$.programVariants.set(ae,de)):($.currentProgram=de,$.uniformsList=null,$.outputColorSpace=k,$.toneMapping=O),de}function At(M){if(M.uniformsList===null){let I=M.currentProgram.getUniforms();M.uniformsList=Xa.seqWithValue(I.seq,M.uniforms)}return M.uniformsList}function Ke(M,I){let B=pt.get(M);B.outputColorSpace=I.outputColorSpace,B.batching=I.batching,B.batchingColor=I.batchingColor,B.instancing=I.instancing,B.instancingColor=I.instancingColor,B.instancingMorph=I.instancingMorph,B.skinning=I.skinning,B.morphTargets=I.morphTargets,B.morphNormals=I.morphNormals,B.morphColors=I.morphColors,B.morphTargetsCount=I.morphTargetsCount,B.numClippingPlanes=I.numClippingPlanes,B.numIntersection=I.numClipIntersection,B.vertexAlphas=I.vertexAlphas,B.vertexTangents=I.vertexTangents,B.toneMapping=I.toneMapping}function ct(M,I,B,k,O){I.isScene!==!0&&(I=Cn),St.resetTextureUnits();let $=I.fog,ae=k.isMeshStandardMaterial||k.isMeshLambertMaterial||k.isMeshPhongMaterial?I.environment:null,de=ee===null?R.outputColorSpace:ee.isXRRenderTarget===!0?ee.texture.colorSpace:Wt.workingColorSpace,be=k.isMeshStandardMaterial||k.isMeshLambertMaterial&&!k.envMap||k.isMeshPhongMaterial&&!k.envMap,Pe=U.get(k.envMap||ae,be),Ue=k.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,z=!!B.attributes.tangent&&(!!k.normalMap||k.anisotropy>0),Fe=!!B.morphAttributes.position,Je=!!B.morphAttributes.normal,dt=!!B.morphAttributes.color,Qe=Ts;k.toneMapped&&(ee===null||ee.isXRRenderTarget===!0)&&(Qe=R.toneMapping);let at=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,_t=at!==void 0?at.length:0,Ge=pt.get(k),It=T.state.lights;if(ht===!0&&(Yt===!0||M!==oe)){let fn=M===oe&&k.id===te;me.setState(k,M,fn)}let ft=!1,Kt=!1;k.version===Ge.__version?Ge.needsLights&&Ge.lightsStateVersion!==It.state.version||O.isBatchedMesh&&Ge.batching===!1||!O.isBatchedMesh&&Ge.batching===!0||O.isBatchedMesh&&Ge.batchingColor===!0&&O._colorsTexture===null||O.isBatchedMesh&&Ge.batchingColor===!1&&O._colorsTexture!==null||O.isInstancedMesh&&Ge.instancing===!1||!O.isInstancedMesh&&Ge.instancing===!0||O.isSkinnedMesh&&Ge.skinning===!1||!O.isSkinnedMesh&&Ge.skinning===!0||O.isInstancedMesh&&Ge.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&Ge.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&Ge.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&Ge.instancingMorph===!1&&O.morphTexture!==null||Ge.envMap!==Pe||k.fog===!0&&Ge.fog!==$||Ge.numClippingPlanes!==void 0&&(Ge.numClippingPlanes!==me.numPlanes||Ge.numIntersection!==me.numIntersection)||Ge.vertexAlphas!==Ue||Ge.vertexTangents!==z||Ge.morphTargets!==Fe||Ge.morphNormals!==Je||Ge.morphColors!==dt||Ge.morphTargetsCount!==_t||Ge.numLightProbeGrids!==Ct(T.state.lightProbeGridArray)?ft=!0:(Ge.outputColorSpace!==de||Ge.toneMapping!==Qe)&&(Kt=!0):(ft=!0,Ge.__version=k.version);let Gt=Ge.currentProgram;(ft===!0||Kt===!0)&&(Gt=Kt===!0?wt(k,I,O,de,Qe):mt(k,I,O),X&&k.isNodeMaterial&&X.onUpdateProgram(k,Gt,Ge));let xn=!1,dn=!1,vn=!1,bt=Gt.getUniforms(),Yn=Ge.uniforms;if(Ve.useProgram(Gt.program)&&(xn=!0,dn=!0,vn=!0),k.id!==te&&(te=k.id,dn=!0),xn||oe!==M){Ve.buffers.depth.getReversed()&&M.reversedDepth!==!0&&(M._reversedDepth=!0,M.updateProjectionMatrix()),bt.setValue(J,"projectionMatrix",M.projectionMatrix),bt.setValue(J,"viewMatrix",M.matrixWorldInverse);let zn=bt.map.cameraPosition;zn!==void 0&&zn.setValue(J,Tn.setFromMatrixPosition(M.matrixWorld)),an.logarithmicDepthBuffer&&bt.setValue(J,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(k.isMeshPhongMaterial||k.isMeshToonMaterial||k.isMeshLambertMaterial||k.isMeshBasicMaterial||k.isMeshStandardMaterial||k.isShaderMaterial)&&bt.setValue(J,"isOrthographic",M.isOrthographicCamera===!0),oe!==M&&(oe=M,dn=!0,vn=!0)}if(Ge.needsLights&&(It.state.sunShadowMap.length>0&&bt.setValue(J,"sunShadowMap",It.state.sunShadowMap,St),It.state.directionalShadowMap.length>0&&bt.setValue(J,"directionalShadowMap",It.state.directionalShadowMap,St),It.state.spotShadowMap.length>0&&bt.setValue(J,"spotShadowMap",It.state.spotShadowMap,St),It.state.pointShadowMap.length>0&&bt.setValue(J,"pointShadowMap",It.state.pointShadowMap,St)),O.isSkinnedMesh){bt.setOptional(J,O,"bindMatrix"),bt.setOptional(J,O,"bindMatrixInverse");let fn=O.skeleton;fn&&(fn.boneTexture===null&&fn.computeBoneTexture(),bt.setValue(J,"boneTexture",fn.boneTexture,St))}O.isBatchedMesh&&(bt.setOptional(J,O,"batchingTexture"),bt.setValue(J,"batchingTexture",O._matricesTexture,St),bt.setOptional(J,O,"batchingIdTexture"),bt.setValue(J,"batchingIdTexture",O._indirectTexture,St),bt.setOptional(J,O,"batchingColorTexture"),O._colorsTexture!==null&&bt.setValue(J,"batchingColorTexture",O._colorsTexture,St));let es=B.morphAttributes;if((es.position!==void 0||es.normal!==void 0||es.color!==void 0)&&V.update(O,B,Gt),(dn||Ge.receiveShadow!==O.receiveShadow)&&(Ge.receiveShadow=O.receiveShadow,bt.setValue(J,"receiveShadow",O.receiveShadow)),(k.isMeshStandardMaterial||k.isMeshLambertMaterial||k.isMeshPhongMaterial)&&k.envMap===null&&I.environment!==null&&(Yn.envMapIntensity.value=I.environmentIntensity),Yn.dfgLUT!==void 0&&(Yn.dfgLUT.value=_b()),dn){if(bt.setValue(J,"toneMappingExposure",R.toneMappingExposure),Ge.needsLights&&Ze(Yn,vn),$&&k.fog===!0&&Oe.refreshFogUniforms(Yn,$),Oe.refreshMaterialUniforms(Yn,k,Re,Le,T.state.transmissionRenderTarget[M.id]),Ge.needsLights&&Ge.numLightProbeGrids>0){let fn=w,zn=0;for(let ms of T.state.lightProbeGridArray)ms.texture!==null&&(fn.textures[zn]=ms.texture,fn.min[zn]=ms.boundingBox.min,fn.max[zn]=ms.boundingBox.max,fn.resolution[zn]=ms.resolution,fn.intensity[zn]=ms.intensity,zn++);for(let ms in fn)fn[ms].length=zn;Yn.probesSH.value=fn.textures,Yn.probesMin.value=fn.min,Yn.probesMax.value=fn.max,Yn.probesResolution.value=fn.resolution,Yn.probesIntensity.value=fn.intensity}Xa.upload(J,At(Ge),Yn,St)}if(k.isShaderMaterial&&k.uniformsNeedUpdate===!0&&(Xa.upload(J,At(Ge),Yn,St),k.uniformsNeedUpdate=!1),k.isSpriteMaterial&&bt.setValue(J,"center",O.center),bt.setValue(J,"modelViewMatrix",O.modelViewMatrix),bt.setValue(J,"normalMatrix",O.normalMatrix),bt.setValue(J,"modelMatrix",O.matrixWorld),k.uniformsGroups!==void 0){let fn=k.uniformsGroups;for(let zn=0,ms=fn.length;zn<ms;zn++){let kp=fn[zn];je.update(kp,Gt),je.bind(kp,Gt)}}return Gt}function Ze(M,I){M.ambientLightColor.needsUpdate=I,M.sunLights.needsUpdate=I,M.sunLightShadows.needsUpdate=I,M.directionalLights.needsUpdate=I,M.directionalLightShadows.needsUpdate=I,M.pointLights.needsUpdate=I,M.pointLightShadows.needsUpdate=I,M.spotLights.needsUpdate=I,M.spotLightShadows.needsUpdate=I,M.rectAreaLights.needsUpdate=I,M.hemisphereLights.needsUpdate=I}function tt(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return ce},this.getActiveMipmapLevel=function(){return K},this.getRenderTarget=function(){return ee},this.setRenderTargetTextures=function(M,I,B){let k=pt.get(M);k.__autoAllocateDepthBuffer=M.resolveDepthBuffer===!1,k.__autoAllocateDepthBuffer===!1&&(k.__useRenderToTexture=!1),pt.get(M.texture).__webglTexture=I,pt.get(M.depthTexture).__webglTexture=k.__autoAllocateDepthBuffer?void 0:B,k.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(M,I){let B=pt.get(M);B.__webglFramebuffer=I,B.__useDefaultFramebuffer=I===void 0},this.setRenderTarget=function(M,I=0,B=0){ee=M,ce=I,K=B;let k=null,O=!1,$=!1;if(M){let de=pt.get(M);if(de.__useDefaultFramebuffer!==void 0){Ve.bindFramebuffer(J.FRAMEBUFFER,de.__webglFramebuffer),ve.copy(M.viewport),_e.copy(M.scissor),We=M.scissorTest,Ve.viewport(ve),Ve.scissor(_e),Ve.setScissorTest(We),te=-1;return}else if(de.__webglFramebuffer===void 0)St.setupRenderTarget(M);else if(de.__hasExternalTextures)St.rebindTextures(M,pt.get(M.texture).__webglTexture,pt.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){let Ue=M.depthTexture;if(de.__boundDepthTexture!==Ue){if(Ue!==null&&pt.has(Ue)&&(M.width!==Ue.image.width||M.height!==Ue.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");St.setupDepthRenderbuffer(M)}}let be=M.texture;(be.isData3DTexture||be.isDataArrayTexture||be.isCompressedArrayTexture)&&($=!0);let Pe=pt.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(Pe[I])?k=Pe[I][B]:k=Pe[I],O=!0):M.samples>0&&St.useMultisampledRTT(M)===!1?k=pt.get(M).__webglMultisampledFramebuffer:Array.isArray(Pe)?k=Pe[B]:k=Pe,ve.copy(M.viewport),_e.copy(M.scissor),We=M.scissorTest}else ve.copy(le).multiplyScalar(Re).round(),_e.copy(Te).multiplyScalar(Re).round(),We=Se;if(B!==0&&(k=W),Ve.bindFramebuffer(J.FRAMEBUFFER,k)&&Ve.drawBuffers(M,k),Ve.viewport(ve),Ve.scissor(_e),Ve.setScissorTest(We),O){let de=pt.get(M.texture);J.framebufferTexture2D(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_CUBE_MAP_POSITIVE_X+I,de.__webglTexture,B)}else if($){let de=I;for(let be=0;be<M.textures.length;be++){let Pe=pt.get(M.textures[be]);J.framebufferTextureLayer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+be,Pe.__webglTexture,B,de)}}else if(M!==null&&B!==0){let de=pt.get(M.texture);J.framebufferTexture2D(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,de.__webglTexture,B)}te=-1};function it(M){let I=pt.get(M);return(I.__readFormat!==M.format||I.__readType!==M.type)&&(I.__readFormat=M.format,I.__readType=M.type,I.__formatReadable=an.textureFormatReadable(M.format),I.__typeReadable=an.textureTypeReadable(M.type)),I}this.readRenderTargetPixels=function(M,I,B,k,O,$,ae,de=0){if(!(M&&M.isWebGLRenderTarget)){Et("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let be=pt.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&ae!==void 0&&(be=be[ae]),Array.isArray(be)&&(be=be[0]),be){let Pe=Ve.getBoundFramebuffer(J.READ_FRAMEBUFFER);Ve.bindFramebuffer(J.READ_FRAMEBUFFER,be);try{let Ue=M.textures[de],z=Ue.format,Fe=Ue.type;M.textures.length>1&&J.readBuffer(J.COLOR_ATTACHMENT0+de);let Je=it(Ue);if(Je.__formatReadable===!1){Et("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Je.__typeReadable===!1){Et("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}I>=0&&I<=M.width-k&&B>=0&&B<=M.height-O&&J.readPixels(I,B,k,O,De.convert(z),De.convert(Fe),$)}finally{Ve.bindFramebuffer(J.READ_FRAMEBUFFER,Pe)}}},this.readRenderTargetPixelsAsync=async function(M,I,B,k,O,$,ae,de=0){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let be=pt.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&ae!==void 0&&(be=be[ae]),Array.isArray(be)&&(be=be[0]),be)if(I>=0&&I<=M.width-k&&B>=0&&B<=M.height-O){let Pe=Ve.getBoundFramebuffer(J.READ_FRAMEBUFFER);Ve.bindFramebuffer(J.READ_FRAMEBUFFER,be);let Ue=M.textures[de],z=Ue.format,Fe=Ue.type;M.textures.length>1&&J.readBuffer(J.COLOR_ATTACHMENT0+de);let Je=it(Ue);if(Je.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Je.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let dt=J.createBuffer();J.bindBuffer(J.PIXEL_PACK_BUFFER,dt),J.bufferData(J.PIXEL_PACK_BUFFER,$.byteLength,J.STREAM_READ),J.readPixels(I,B,k,O,De.convert(z),De.convert(Fe),0),J.bindBuffer(J.PIXEL_PACK_BUFFER,null),Ve.bindFramebuffer(J.READ_FRAMEBUFFER,Pe);let Qe=J.fenceSync(J.SYNC_GPU_COMMANDS_COMPLETE,0);return J.flush(),await o0(J,Qe,4),J.bindBuffer(J.PIXEL_PACK_BUFFER,dt),J.getBufferSubData(J.PIXEL_PACK_BUFFER,0,$),J.bindBuffer(J.PIXEL_PACK_BUFFER,null),J.deleteBuffer(dt),J.deleteSync(Qe),$}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(M,I=null,B=0){let k=Math.pow(2,-B),O=Math.floor(M.image.width*k),$=Math.floor(M.image.height*k),ae=I!==null?I.x:0,de=I!==null?I.y:0;St.setTexture2D(M,0),Ve.activeTexture(J.TEXTURE0),J.copyTexSubImage2D(J.TEXTURE_2D,B,0,0,ae,de,O,$),Ve.unbindTexture()},this.copyTextureToTexture=function(M,I,B=null,k=null,O=0,$=0){let ae,de,be,Pe,Ue,z,Fe,Je,dt,Qe=M.isCompressedTexture?M.mipmaps[$]:M.image;if(B!==null)ae=B.max.x-B.min.x,de=B.max.y-B.min.y,be=B.isBox3?B.max.z-B.min.z:1,Pe=B.min.x,Ue=B.min.y,z=B.isBox3?B.min.z:0;else{let bt=Math.pow(2,-O);ae=Math.floor(M.width*bt),de=Math.floor(M.height*bt),M.isDataArrayTexture?be=Qe.depth:M.isData3DTexture?be=Math.floor(Qe.depth*bt):be=1,Pe=0,Ue=0,z=0}k!==null?(Fe=k.x,Je=k.y,dt=k.z):(Fe=0,Je=0,dt=0);let at=De.convert(I.format),_t=De.convert(I.type),Ge;I.isData3DTexture?(St.setTexture3D(I,0),Ge=J.TEXTURE_3D):I.isDataArrayTexture||I.isCompressedArrayTexture?(St.setTexture2DArray(I,0),Ge=J.TEXTURE_2D_ARRAY):(St.setTexture2D(I,0),Ge=J.TEXTURE_2D),Ve.activeTexture(J.TEXTURE0),Ve.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,I.flipY),Ve.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),Ve.pixelStorei(J.UNPACK_ALIGNMENT,I.unpackAlignment);let It=Ve.getParameter(J.UNPACK_ROW_LENGTH),ft=Ve.getParameter(J.UNPACK_IMAGE_HEIGHT),Kt=Ve.getParameter(J.UNPACK_SKIP_PIXELS),Gt=Ve.getParameter(J.UNPACK_SKIP_ROWS),xn=Ve.getParameter(J.UNPACK_SKIP_IMAGES);Ve.pixelStorei(J.UNPACK_ROW_LENGTH,Qe.width),Ve.pixelStorei(J.UNPACK_IMAGE_HEIGHT,Qe.height),Ve.pixelStorei(J.UNPACK_SKIP_PIXELS,Pe),Ve.pixelStorei(J.UNPACK_SKIP_ROWS,Ue),Ve.pixelStorei(J.UNPACK_SKIP_IMAGES,z);let dn=M.isDataArrayTexture||M.isData3DTexture,vn=I.isDataArrayTexture||I.isData3DTexture;if(M.isDepthTexture){let bt=pt.get(M),Yn=pt.get(I),es=pt.get(bt.__renderTarget),fn=pt.get(Yn.__renderTarget);Ve.bindFramebuffer(J.READ_FRAMEBUFFER,es.__webglFramebuffer),Ve.bindFramebuffer(J.DRAW_FRAMEBUFFER,fn.__webglFramebuffer);for(let zn=0;zn<be;zn++)dn&&(J.framebufferTextureLayer(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,pt.get(M).__webglTexture,O,z+zn),J.framebufferTextureLayer(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,pt.get(I).__webglTexture,$,dt+zn)),J.blitFramebuffer(Pe,Ue,Pe+ae,Ue+de,Fe,Je,Fe+ae,Je+de,J.DEPTH_BUFFER_BIT,J.NEAREST);Ve.bindFramebuffer(J.READ_FRAMEBUFFER,null),Ve.bindFramebuffer(J.DRAW_FRAMEBUFFER,null)}else if(O!==0||M.isRenderTargetTexture||pt.has(M)){let bt=pt.get(M),Yn=pt.get(I);Ve.bindFramebuffer(J.READ_FRAMEBUFFER,Q),Ve.bindFramebuffer(J.DRAW_FRAMEBUFFER,Y);for(let es=0;es<be;es++)dn?J.framebufferTextureLayer(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,bt.__webglTexture,O,z+es):J.framebufferTexture2D(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,bt.__webglTexture,O),vn?J.framebufferTextureLayer(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,Yn.__webglTexture,$,dt+es):J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,Yn.__webglTexture,$),O!==0?J.blitFramebuffer(Pe,Ue,Pe+ae,Ue+de,Fe,Je,Fe+ae,Je+de,J.COLOR_BUFFER_BIT,J.NEAREST):vn?J.copyTexSubImage3D(Ge,$,Fe,Je,dt+es,Pe,Ue,ae,de):J.copyTexSubImage2D(Ge,$,Fe,Je,Pe,Ue,ae,de);Ve.bindFramebuffer(J.READ_FRAMEBUFFER,null),Ve.bindFramebuffer(J.DRAW_FRAMEBUFFER,null)}else vn?M.isDataTexture||M.isData3DTexture?J.texSubImage3D(Ge,$,Fe,Je,dt,ae,de,be,at,_t,Qe.data):I.isCompressedArrayTexture?J.compressedTexSubImage3D(Ge,$,Fe,Je,dt,Qe.width,Qe.height,be,at,Qe.data):J.texSubImage3D(Ge,$,Fe,Je,dt,ae,de,be,at,_t,Qe):M.isDataTexture?J.texSubImage2D(J.TEXTURE_2D,$,Fe,Je,ae,de,at,_t,Qe.data):M.isCompressedTexture?J.compressedTexSubImage2D(J.TEXTURE_2D,$,Fe,Je,Qe.width,Qe.height,at,Qe.data):J.texSubImage2D(J.TEXTURE_2D,$,Fe,Je,ae,de,at,_t,Qe);Ve.pixelStorei(J.UNPACK_ROW_LENGTH,It),Ve.pixelStorei(J.UNPACK_IMAGE_HEIGHT,ft),Ve.pixelStorei(J.UNPACK_SKIP_PIXELS,Kt),Ve.pixelStorei(J.UNPACK_SKIP_ROWS,Gt),Ve.pixelStorei(J.UNPACK_SKIP_IMAGES,xn),$===0&&I.generateMipmaps===!0&&I.mipmapsAutoUpdate===!0&&J.generateMipmap(Ge),Ve.unbindTexture()},this.initRenderTarget=function(M){pt.get(M).__webglFramebuffer===void 0&&St.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?St.setTextureCube(M,0):M.isData3DTexture?St.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?St.setTexture2DArray(M,0):St.setTexture2D(M,0),Ve.unbindTexture()},this.resetState=function(){ce=0,K=0,ee=null,Ve.reset(),He.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ki}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Wt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Wt._getUnpackColorSpace()}};var qf={};qh(qf,{AMBIENTES:()=>mn,BASICAS:()=>la,BICHOS:()=>Ni,CLASES:()=>ch,COSTO_CLASE:()=>Ka,COSTO_MEJORA:()=>to,DIFICULTAD:()=>_l,EQUIPOS:()=>oi,ESPECIALES:()=>li,EVOLUCION:()=>Ps,GOLPES:()=>pl,JEFES:()=>ji,LLEVA:()=>Xi,MEJORAS:()=>dh,METAS:()=>wf,MURO:()=>ra,MUTACIONES:()=>no,MUTS:()=>If,NB:()=>Qa,NIVELES:()=>Yi,PLANTAS:()=>un,PURO:()=>Li,REGLAS:()=>Ls,TIPOS:()=>Pi,TORRE:()=>ir,TUTORIAL:()=>Yf,VERSION:()=>ml,alcance:()=>$0,aliados:()=>Ln,amurallar:()=>Uf,angulo:()=>Di,aplicarFoto:()=>Vf,apoyar:()=>Hf,armar:()=>Bf,atacar:()=>xh,ataque:()=>Rs,automatica:()=>zf,cambio:()=>oa,chance:()=>lo,clase:()=>Nf,completar:()=>Xf,construir:()=>Lf,costoNivel:()=>mh,costoSubir:()=>yl,crear:()=>hs,cria:()=>K0,criaBichos:()=>Ir,cuentas:()=>Pf,desdeInvitacion:()=>Wf,diario:()=>ph,disponibles:()=>oo,enviar:()=>eo,esAmigo:()=>Ui,esRival:()=>ci,estrellas:()=>Ff,evolucionar:()=>Of,foto:()=>yh,ganadas:()=>vl,gastadas:()=>Tf,guardia:()=>Rf,invitacion:()=>Mh,jefeEn:()=>Pr,libre:()=>ca,libres:()=>ua,lugar:()=>_h,media:()=>Hn,mezcla:()=>ng,muroMax:()=>aa,nivelDe:()=>Is,nivelMax:()=>Ml,nombre:()=>ha,orden:()=>Al,paso:()=>Gf,pensar:()=>sg,posicion:()=>vh,premios:()=>Cf,protegido:()=>ao,puede:()=>Fr,rapidez:()=>J0,rasgos:()=>xi,renta:()=>Sl,reunir:()=>kf,ruta:()=>ro,sinNidos:()=>so,subir:()=>Df,tierra:()=>fh,todosA:()=>tg,tope:()=>bl,valorVenta:()=>xl,vecinosDe:()=>Lr,vender:()=>eg,vida:()=>Wi,vidaMax:()=>vi});var Di=(n,e)=>Math.acos(Math.max(-1,Math.min(1,n[0]*e[0]+n[1]*e[1]+n[2]*e[2]))),ml=8,ti=(n,e=2)=>Math.round(n*10**e)/10**e,Ja=n=>String(ti(n,1)).replace(".",Gr),un={flor:{nombre:h("Flor solar"),corto:h("da savia"),costo:30,v:14,a:0,f:0,c:2,lado:"fondo",dato:n=>Ja(1.2*n)+h(" de savia por segundo")},nido:{nombre:h("Nido"),corto:h("cría bichos"),costo:40,v:20,a:1,f:1,c:1,lado:"fondo",dato:n=>h("un bicho cada ")+Ja(5/n)+h(" s, hasta ")+(10+8*n)},espino:{nombre:h("Espino"),corto:h("dispara"),costo:35,v:18,a:3,f:1,c:0,lado:"frente",dato:n=>h("saca ")+Ja(.42*n)+h(" bichos por segundo al que pasa cerca")},roble:{nombre:h("Roble escudo"),corto:h("aguanta"),costo:45,v:46,a:1,f:5,c:1,lado:"frente",dato:n=>h("da +")+12*n+h("% de defensa a los claros vecinos")},hongo:{nombre:h("Hongo nodriza"),corto:h("cría al lado"),costo:50,v:18,a:0,f:1,c:5,lado:"fondo",dato:n=>h("cría acá y en cada claro vecino, hasta ")+(4+4*n)+h(" bichos")},helecho:{nombre:h("Helecho escarcha"),corto:h("frena"),costo:45,v:20,a:2,f:2,c:1,lado:"frente",dato:n=>h("los enemigos cercanos van ")+(25+12*n)+h("% más lento")},catapulta:{nombre:h("Lanzasemillas"),corto:h("bombardea"),costo:70,v:20,a:3,f:0,c:0,lado:"frente",dato:n=>h("cada 6 s saca ")+2*n+h(" bichos de un claro enemigo a distancia")},liana:{nombre:h("Liana veloz"),corto:h("acelera"),costo:35,v:16,a:1,f:1,c:3,lado:"fondo",dato:n=>h("la tropa que sale de acá va ")+(35+25*n)+h("% más rápido")},magma:{nombre:h("Flor de magma"),corto:h("quema"),costo:55,v:24,a:5,f:2,c:0,lado:"frente",dato:n=>h("quema ")+Ja(.8*n)+h(" por segundo a quien ataque acá o al lado")},loto:{nombre:h("Loto dorado"),corto:h("mucha savia"),costo:65,v:12,a:0,f:0,c:3,lado:"fondo",dato:n=>Ja(2.4*n)+h(" de savia por segundo, pero se defiende mal")},carnivora:{nombre:h("Carnívora"),corto:h("devora"),costo:60,v:26,a:4,f:2,c:1,lado:"frente",dato:n=>h("cada 7 s se come ")+(2+2*n)+h(" enemigos de un bocado")},bomba:{nombre:h("Cactus bomba"),corto:h("explota"),costo:40,v:10,a:2,f:0,c:0,lado:"frente",dato:n=>h("si la toman, explota y mata ")+(6+6*n)},diente:{nombre:h("Diente de león"),corto:h("toma claros"),costo:60,v:14,a:2,f:0,c:2,lado:"frente",dato:n=>h("cada ")+(15-3*n)+h(" s saca ")+2*n+h(" de un claro vecino, y si queda vacío es tuyo")},prisma:{nombre:h("Prisma"),corto:h("potencia"),costo:55,v:30,a:1,f:3,c:2,lado:"fondo",dato:n=>h("las plantas vecinas rinden ")+20*n+h("% más")},madre:{nombre:h("Árbol madre"),corto:h("savia y bichos"),costo:120,v:40,a:1,f:3,c:4,lado:"fondo",dato:n=>Ja(1*n)+h(" de savia y cría, hasta ")+(14+8*n)+h(" bichos")}},yb={a:4,f:3,c:4};function xi(n,e){let t=n==="corazon"?yb:un[n];return{vida:n==="corazon"?60+25*e:Math.round(t.v*(1+.5*(e-1))),ataque:ti(t.a*.1*(.6+.4*e)),defensa:ti(t.f*.1*(.7+.3*e)),cura:ti(t.c*.12*(.6+.4*e))}}var Is=(n,e)=>e.k==="corazon"?n.era[e.d]:e.n,vi=(n,e)=>e.k?Math.round(xi(e.k,Is(n,e)).vida*(1+.1*gl(n,e.d,3))*(Rr(n,"fragil")?.5:1)):0,dh=[{id:"raices",nombre:h("Raíces hondas"),dato:n=>h("Empezás cada batalla con ")+15*n+h(" de savia extra")},{id:"savia",nombre:h("Savia espesa"),dato:n=>h("Entra ")+5*n+h("% más de savia")},{id:"crias",nombre:h("Crías sanas"),dato:n=>h("Tus bichos nacen ")+5*n+h("% más rápido")},{id:"corteza",nombre:h("Corteza dura"),dato:n=>h("Tus plantas tienen ")+10*n+h("% más de vida")},{id:"colmillos",nombre:h("Colmillos"),dato:n=>h("Tus bichos pegan ")+3*n+h("% más fuerte")}],to=[4,8,14,16,18],Tf=n=>n.reduce((e,t)=>e+to.slice(0,t).reduce((i,s)=>i+s,0),0),gl=(n,e,t)=>e===1&&n.mej&&n.mej[t]||0,Rr=(n,e)=>n.pl.regla===e,Ni=[{id:"comun",nombre:h("Común"),corto:h("parejo en todo"),atq:1,vid:1,vel:1,rom:1,cur:0,cri:1,era:1},{id:"blindado",nombre:h("Blindado"),corto:h("aguanta mucho, camina lento"),atq:.9,vid:1.85,vel:.75,rom:.85,cur:0,cri:.84,era:1},{id:"veloz",nombre:h("Veloz"),corto:h("llega antes, aguanta menos"),atq:1,vid:.82,vel:1.7,rom:.8,cur:0,cri:1.05,era:1},{id:"escupidor",nombre:h("Escupidor"),corto:h("pega fuerte, es frágil"),atq:1.85,vid:.76,vel:.95,rom:1.1,cur:0,cri:.92,era:2},{id:"taladro",nombre:h("Taladro"),corto:h("rompe plantas y muros"),atq:.98,vid:1.08,vel:.92,rom:3,cur:0,cri:.93,era:2},{id:"sanador",nombre:h("Sanador"),corto:h("cura a su grupo en la pelea"),atq:.7,vid:1,vel:1,rom:.7,cur:1,cri:.8,era:3}],Ka=15,Qa=Ni.length,Li=n=>Ni.map((e,t)=>t===n?1:0),Hn=(n,e)=>{let t=0;for(let i=0;i<Qa;i++)t+=n[i]*Ni[i][e];return t},lh=(n,e,t)=>{let i=n.tr+e;if(i<=1e-6){n.mx=t.slice();return}n.mx=n.mx.map((s,r)=>(s*Math.max(0,n.tr)+t[r]*e)/i),n.tr=i},Ir=n=>n==="corazon"||n==="nido"||n==="madre"||n==="hongo",ra={costo:[50,90,140],vida:[35,70,115]},ir={costo:[60,100,150],pega:[.45,.9,1.4]},aa=n=>n.mu?ra.vida[n.mu-1]:0,xl=n=>{let e=0;for(let t=1;t<=n.n;t++)e+=mh(n.k,t);return Math.floor(e/2)},la=["flor","nido","espino"],li=Object.keys(un).filter(n=>!la.includes(n)),ch=[null,"corazon",...Object.keys(un)],Xi=3,vl=n=>li.slice(0,Math.min(li.length,Math.floor(n/4))),mn=[{id:"tierra",nombre:h("Tierra"),regla:h("Sin clima ni golpes: solo vos contra el Óxido."),mundos:[h("Musgo"),h("Pradera"),h("Arcilla"),h("Raíz")],otros:[h("Helechal"),h("Turba"),h("Sotobosque"),h("Humus")]},{id:"lluvia",nombre:h("Lluvia"),regla:h("Cuando llueve, la savia rinde 40% más y todos caminan más lento."),general:"lluvia",mundos:[h("Llovizna"),h("Charco"),h("Aguacero"),h("Diluvio")],otros:[h("Chubasco"),h("Arroyo"),h("Torrente"),h("Marejada")]},{id:"fuego",nombre:h("Fuego"),regla:h("Se prenden claros. Sacá la tropa cuando veas el aviso."),golpe:["fuego"],cada:11,mundos:[h("Chispa"),h("Brasa"),h("Hoguera"),h("Incendio")],otros:[h("Ascua"),h("Pira"),h("Fogata"),h("Infierno")]},{id:"hielo",nombre:h("Hielo"),regla:h("Algunos claros se congelan: ni crían ni dejan salir tropa."),golpe:["hielo"],cada:9,mundos:[h("Escarcha"),h("Nevada"),h("Glaciar"),h("Ventisca")],otros:[h("Carámbano"),h("Banquisa"),h("Témpano"),h("Permafrost")]},{id:"rayo",nombre:h("Rayo"),regla:h("Caen rayos que matan media tropa. El aviso dura poco."),golpe:["rayo"],cada:8,mundos:[h("Nubarrón"),h("Relámpago"),h("Trueno"),h("Tormenta")],otros:[h("Centella"),h("Descarga"),h("Estruendo"),h("Tempestad")]},{id:"arena",nombre:h("Arena"),regla:h("La tormenta de arena frena la tropa y ciega a los espinos."),general:"arena",mundos:[h("Duna"),h("Espejismo"),h("Oasis"),h("Simún")],otros:[h("Salar"),h("Cañón"),h("Meseta"),h("Remolino")]},{id:"lava",nombre:h("Lava"),regla:h("La lava brota en los claros y quema a quien esté ahí."),golpe:["lava"],cada:9,mundos:[h("Fumarola"),h("Basalto"),h("Cráter"),h("Erupción")],otros:[h("Caldera"),h("Obsidiana"),h("Fisura"),h("Magma")]},{id:"esporas",nombre:h("Esporas"),regla:h("Nubes tóxicas frenan las crías y enferman la tropa."),golpe:["veneno"],cada:9,mundos:[h("Ciénaga"),h("Moho"),h("Bruma"),h("Pantano")],otros:[h("Hongal"),h("Miasma"),h("Niebla"),h("Ponzoña")]},{id:"meteoritos",nombre:h("Meteoritos"),regla:h("Un meteorito mata casi toda la tropa y baja un nivel la planta."),golpe:["meteorito"],cada:11,mundos:[h("Cometa"),h("Impacto"),h("Enjambre"),h("Cinturón")],otros:[h("Bólido"),h("Lluvia de piedras"),h("Asteroide"),h("Extinción")]},{id:"viento",nombre:h("Viento"),regla:h("Con las ráfagas todos corren 70% más: atacá y defendé rápido."),general:"viento",mundos:[h("Brisa"),h("Ráfaga"),h("Vendaval"),h("Ciclón")],otros:[h("Alisio"),h("Vórtice"),h("Huracán"),h("Tifón")]},{id:"cristal",nombre:h("Cristal"),regla:h("La luz rebota: todo lo que dispara llega 40% más lejos."),general:"cristal",fijo:!0,mundos:[h("Cuarzo"),h("Amatista"),h("Geoda"),h("Espectro")],otros:[h("Ópalo"),h("Zafiro"),h("Prisma mayor"),h("Diamante")]},{id:"eclipse",nombre:h("Eclipse"),regla:h("Durante el eclipse casi no hay savia, pero se cría 70% más."),general:"eclipse",mundos:[h("Penumbra"),h("Ocaso"),h("Umbra"),h("Medianoche")],otros:[h("Crepúsculo"),h("Sombra"),h("Abismo"),h("Noche eterna")]},{id:"origen",nombre:h("Origen del Óxido"),regla:h("Rayos, meteoritos y eclipses, todo junto."),general:"eclipse",golpe:["rayo","meteorito"],cada:9,mundos:[h("Ceniza"),h("Núcleo")],otros:[h("Herrumbre"),h("Fragua"),h("Último brote"),"Zarvia"]}],pl={fuego:{aviso:4,dura:6,quema:.07},hielo:{aviso:2.5,dura:9},rayo:{aviso:2.5,dura:0,mata:.5},lava:{aviso:4,dura:8,quema:.09},veneno:{aviso:3,dura:10,quema:.035},meteorito:{aviso:5,dura:0,mata:.7}},Pi=[null,...Object.keys(pl)],wf={corazon:{nombre:h("Tomá el Corazón de Óxido")},conquista:{nombre:h("Llegá a tener {v} claros")},rescate:{nombre:h("Tomá el claro dorado y aguantalo {v} segundos")},aguante:{nombre:h("Aguantá {m} sin perder tu Corazón")},sinnido:{nombre:h("Tomá el Corazón de Óxido sin plantar Nidos")},jefe:{nombre:h("Derrotá al jefe: {j}")}},ji=[{id:"escarabajo",nombre:h("Escarabajo Herrumbre"),corto:h("Pisa fuerte: los claros vecinos pierden parte de la tropa."),n:130,pega:1.3,cada:13},{id:"reina",nombre:h("Reina Colmena"),corto:h("Pare bichos y los manda a tus claros."),n:160,pega:1.5,cada:15},{id:"gusano",nombre:h("Gusano Taladro"),corto:h("Se entierra y aparece en tu frontera."),n:190,pega:1.7,cada:21},{id:"arana",nombre:h("Araña de Cristal"),corto:h("Teje telarañas que congelan tus claros."),n:320,pega:2.4,cada:14},{id:"coloso",nombre:h("Coloso del Núcleo"),corto:h("Usa los golpes de todos los demás jefes."),n:230,pega:1.6,cada:16}],Ls={abundancia:{nombre:h("Lluvia de savia"),dato:h("Entra 80% más de savia para los dos.")},sequia:{nombre:h("Sequía"),dato:h("Entra 40% menos de savia, pero los dos arrancan con 140.")},veloces:{nombre:h("Todos corren"),dato:h("La tropa camina 60% más rápido.")},adultos:{nombre:h("Sin infancia"),dato:h("Los dos arrancan en la etapa 2.")},fragil:{nombre:h("Plantas de papel"),dato:h("Todas las plantas tienen la mitad de vida.")},bombardeo:{nombre:h("Cielo enojado"),dato:h("Caen rayos, lava, hielo y meteoritos sin parar.")},criadero:{nombre:h("Superpoblación"),dato:h("Los bichos nacen 60% más rápido.")},jefe:{nombre:h("Visita del jefe"),dato:h("Un jefe camina por el planeta. Derrotalo para ganar.")}},Mb=30,X0=13,j0=n=>mn.flatMap((e,t)=>e[n].map(i=>({nombre:i,amb:t}))),Y0=["veloces","criadero","abundancia","fragil","adultos","bombardeo","sequia"],Yi=[...j0("mundos"),...j0("otros")].map((n,e)=>{let t=Math.min(1,e/49),i=Math.max(0,(e-49)/50),s=li.length;return{...n,num:e+1,n:Math.round(18+42*t+40*i),radio:ti(8+3.3*t+3.3*i),ia:ti(.42+.72*t+.32*i),cada:ti(5.8-4*Math.pow(t,.9)-.5*i),espera:Math.round(85-73*Math.pow(t,.7)-4*i),salvaje:Math.round(4+9*t+4*i),base:Math.round(60+50*t+30*i),semilla:11+e*37,mazo:e<50?li.slice(0,Math.floor(e/4)).filter((r,a,l)=>a>=l.length-4):[0,1,2,3,4].map(r=>li[(e*5+r*5)%s]),...e>49&&e%2&&(e+1)%10&&e<101?{regla:Y0[(e>>1)%Y0.length]}:{}}}).map(n=>bb(n));function bb(n){let e=Math.min(1,(n.num-1)/49),t=Math.max(0,(n.num-50)/50),i=n.num%10,s=n.num===102,r=i===0||s?"jefe":i===3?"conquista":i===5?"rescate":i===7?"aguante":i===9?"sinnido":"corazon";return n.meta={t:r,v:r==="conquista"?Math.ceil(n.n*(.65-.07*e)):r==="rescate"?25:r==="aguante"?210+Math.round((e+t)*6)*15:0},r==="jefe"&&(n.jefe=s?4:(n.num/10-1)%5,t&&(n.fuerza=ti(2+1.8*t+(s?1:0))),n.ia=ti(n.ia*(n.num%50&&!s?.85:.74)),n.espera=Math.max(40,n.espera)),r==="aguante"&&(n.ia=ti(n.ia*(1.15+.2*e-.1*Math.min(1,t*5)-.2*t)),n.espera=Math.round(n.espera*.4)),r==="sinnido"&&(n.ia=ti(n.ia*(1-.13*e))),n.par=Math.round((4+6*e+4*t)*2)*30,n.num===101&&(n.ia=ti(n.ia*.92)),r==="conquista"&&(n.ia=ti(n.ia*(1-.1*e))),n.pierde=(1+Math.round(6*e+4*t))*(r==="jefe"?3:1),n}var Cf=n=>[n.meta&&n.meta.t==="jefe"?"jefe":"ganar",n.meta&&n.meta.t==="aguante"?"tierra":"rapido","cuida"],fh=n=>Math.ceil(n.n*.3),Ff=n=>n.fin!==1?0:1|((n.pl.meta&&n.pl.meta.t==="aguante"?n.nodos.filter(e=>e.d===1).length>=fh(n.pl):n.t<=n.pl.par)?2:0)|((n.cta?n.cta.pe:99)<=n.pl.pierde?4:0);function ph(n){let e=2166136261;for(let c of"brotal"+n)e=Math.imul(e^c.charCodeAt(0),16777619)>>>0;let t=c=>(e=Math.imul(e^e>>>15,2246822519)>>>0,e=(e^e>>>13)>>>0,e%c),i=Object.keys(Ls),s=i[t(i.length)],r=li.slice(),a=c=>Array.from({length:c},()=>r.splice(t(r.length),1)[0]),l=a(3);return{nombre:"",amb:t(mn.length),num:0,diario:n,regla:s,presta:l,n:28,ia:s==="sequia"?.8:.72,cada:3.4,espera:45,salvaje:7,base:s==="sequia"?140:60,semilla:1+t(1e6),mazo:a(2),meta:{t:s==="jefe"?"jefe":"corazon",v:0},...s==="jefe"?{jefe:t(4)}:{},par:420,pierde:s==="jefe"?9:3}}var _l=[[h("Fácil"),.55,4.8,60],[h("Normal"),.9,2.9,30],[h("Difícil"),1.25,1.8,14]],oi={dos:2,tres:3},Ui=n=>n>1&&n%2===1,ci=n=>n>0&&n%2===0,Sb={coop:60,dos:60,tres:90},Ab={coop:.8,dos:.75,tres:.65},ca=(n,e,t="solo")=>{let[,i,s,r]=_l[e];return{nombre:mn[n].nombre,amb:n,num:0,n:Sb[t]||30,ia:t==="coop"?ti(i*1.41):i,cada:t==="coop"?ti(s*.8,1):s,espera:r,salvaje:7,base:60,semilla:1,mazo:e?["roble","catapulta","loto"].slice(0,e+1):[]}},Rf=(n,e)=>e.k==="corazon"?10+5*n.era[e.d]:0,ua=(n,e,t=1)=>e.fx==="hielo"?0:Math.max(0,Math.floor((e.tr-Rf(n,e))*t+1e-6)),Ps=[0,110,260,460],no={2:[["caparazon",h("Caparazón"),h("+30% de vida para tus bichos")],["alas",h("Alas"),h("Tus bichos se mueven 50% más rápido")]],3:[["cosecha",h("Cosecha"),h("+35% de savia en todo el planeta")],["espinas",h("Espinas vivas"),h("Tus espinos pegan el doble")]],4:[["marea",h("Marea"),h("Tus nidos crían 50% más rápido")],["titanes",h("Titanes"),h("+40% de ataque: bichos gigantes")]]},If=[2,3,4].flatMap(n=>no[n].map(e=>e[0])),Pn=n=>(n.sem=n.sem*1664525+1013904223>>>0,n.sem/4294967296),io=(n,e,t)=>n.mut[e].includes(t),Ln=(n,e,t)=>!!e&&!!t&&n.eq[e]===n.eq[t],sa=(n,e)=>n.cl.on===e,Rs=(n,e)=>e?(1+.3*(n.era[e]-1))*(1+.03*gl(n,e,4))*(io(n,e,"titanes")?1.4:1):.7,Wi=(n,e)=>e?(1+.3*(n.era[e]-1))*(io(n,e,"caparazon")?1.3:1):1,J0=(n,e)=>.15*(Ab[n.modo]||8/(n.pl.radio||8))*(Rr(n,"veloces")?1.6:1)*(io(n,e,"alas")?1.5:1)*(sa(n,"lluvia")?.7:sa(n,"arena")?.65:sa(n,"viento")?1.7:1),$0=n=>sa(n,"cristal")?1.4:1,yl=n=>Math.round(un[n.k].costo*(1+n.n*.9)),mh=(n,e)=>e<2?un[n].costo:yl({k:n,n:e-1}),Ml=(n,e)=>Math.min(3,n.era[e]),so=(n,e)=>e===1&&!!n.pl.meta&&n.pl.meta.t==="sinnido",Fr=(n,e,t)=>!(t==="nido"&&so(n,e))&&(la.includes(t)||n.mazo[e].includes(t)),gh=(n,e,t)=>{let i=0;for(let s of e.v){let r=n.nodos[s];r.k===t&&Ln(n,r.d,e.d)&&(i+=r.n)}return i},$a=(n,e)=>1+.2*gh(n,e,"prisma"),bl=(n,e)=>{let t=gh(n,e,"hongo");return Math.max(e.k==="corazon"?(so(n,e.d)?44:30)+14*n.era[e.d]:e.k==="nido"?10+8*e.n:e.k==="madre"?14+8*e.n:e.k==="hongo"?4+4*e.n:0,t?4+4*t:0)};function K0(n,e){if(e.fx==="hielo"||e.fx==="veneno")return 0;let t=$a(n,e),i=(io(n,e.d,"marea")?1.5:1)*(sa(n,"eclipse")?1.7:1);return((e.k==="corazon"?so(n,e.d)?.8:.32:0)+(e.k==="nido"?.2*e.n*t*i:e.k==="madre"?.22*e.n*t*i:e.k==="hongo"?.08*e.n*t*i:0)+.07*gh(n,e,"hongo")*i)*n.fac[e.d]*(1+.05*gl(n,e.d,2))*(Rr(n,"criadero")?1.6:1)}function Sl(n,e){let t=0;for(let i of n.nodos)i.d===e&&i.fx!=="hielo"&&(t+=i.k==="corazon"?2:i.k==="flor"?1.2*i.n*$a(n,i):i.k==="loto"?2.4*i.n*$a(n,i):i.k==="madre"?i.n*$a(n,i):0);return t*(io(n,e,"cosecha")?1.35:1)*(sa(n,"lluvia")?1.4:sa(n,"eclipse")?.35:1)*n.fac[e]*(1+.05*gl(n,e,1))*(Rr(n,"abundancia")?1.8:Rr(n,"sequia")?.6:1)}var Pf=()=>({cr:0,to:0,pe:0,sa:0,ma:0,pl:{},his:[]}),tr=(n,e,t,i)=>{if(!n.cta||!(i>0))return;let s=n.cta.pl[e]||(n.cta.pl[e]={s:0,b:0,m:0});s[t]+=i};function hs(n,e={}){typeof n=="number"&&(n=Yi[n]);let t=e.modo||"solo",i={v:2,modo:t,pl:n,sem:(e.semilla||n.semilla)>>>0,t:0,nodos:[],esc:[],savia:[0,60,t==="duelo"?60:n.base,60],era:[0,1,1,1],mut:[[],[],[],[]],eq:[0,1,2,1],fac:[1,1,t==="duelo"?1:n.ia,1],mazo:[[],e.mazo||[],t==="duelo"?e.mazo2||[]:n.mazo||[],e.mazo2||[]],cpu:t==="duelo"?[]:[2],mej:t==="solo"?(e.mej||[0,0,0,0,0]).slice(0,5):null,cta:Pf(),tc:0,mt:0,fin:0,tIA:0,id:1,cl:{on:mn[n.amb].fijo?mn[n.amb].general:null,t:14,g:12}};if(oi[t]){let u=oi[t]*2,d=f=>Array.from({length:u+1},(g,x)=>f(x));i.eq=d(f=>f?2-f%2:0),i.savia=d(f=>f?60:0),i.era=d(f=>f?1:0),i.mut=d(()=>[]),i.cpu=(e.cpu||[]).slice(),i.fac=d(f=>i.cpu.includes(f)?n.ia:1),i.mazo=d(f=>(e.mazos||[])[f]||(i.cpu.includes(f)?n.mazo:[]))}else e.mazos&&(i.mazo=e.mazos);for(let u=0;u<5;u++)Pn(i);let s=n.n,r=Math.PI*(3-Math.sqrt(5));for(let u=0;u<s;u++){let d=1-2*(u+.5)/s,f=Math.sqrt(1-d*d),g=u*r,x=.22/Math.sqrt(s/12),A=[Math.cos(g)*f+(Pn(i)-.5)*x,d+(Pn(i)-.5)*x,Math.sin(g)*f+(Pn(i)-.5)*x],m=Math.hypot(...A);i.nodos.push({p:A.map(v=>ti(v/m,5)),v:[],d:0,k:null,n:0,tr:n.salvaje+Math.floor(Pn(i)*4),rel:0,vida:0,mx:Li(0),cr:0,mu:0,mv:0,to:0,fx:null,ft:0,ax:null,av:0,auto:-1,ao:0})}let a=1.22*Math.sqrt(4*Math.PI/s),l=(u,d)=>Di(i.nodos[u].p,i.nodos[d].p);i.nodos.forEach((u,d)=>i.nodos.forEach((f,g)=>{g>d&&l(d,g)<a&&(u.v.push(g),f.v.push(d))}));let o=[0,0,0];i.nodos.forEach((u,d)=>i.nodos.forEach((f,g)=>{let x=l(d,g);g>d&&x>o[2]&&(o=[d,g,x])}));let c=[[1,o[0]],[2,o[1]]];if(t==="coop"){let u=[-9,0];i.nodos.forEach((d,f)=>{if(f===o[0]||f===o[1])return;let g=l(f,o[0]),x=Math.min(g,1.15)*2+l(f,o[1]);g>a*1.5&&x>u[0]&&(u=[x,f])}),c.push([3,u[1]])}if(oi[t])for(let u=1;u<oi[t];u++)for(let d of[0,1]){let f=[-9,0],g=m=>c.filter(v=>v[0]%2===1-m).map(v=>v[1]),x=g(d),A=g(1-d);i.nodos.forEach((m,v)=>{if(c.some(L=>L[1]===v))return;let b=Math.min(...x.map(L=>l(v,L))),P=Math.min(...A.map(L=>l(v,L))),w=Math.min(b,2.6*a/1.22)*2+P*1.4;b>a*1.6&&w>f[0]&&(f=[w,v])}),c.push([1+d+u*2,f[1]])}for(let[u,d]of c)Object.assign(i.nodos[d],{d:u,k:"corazon",n:1,tr:24,vida:xi("corazon",1).vida});for(let[u,d]of c)i.nodos[d].v.filter(f=>!i.nodos[f].d).sort((f,g)=>l(f,d)-l(g,d)).slice(0,2).forEach(f=>Object.assign(i.nodos[f],{d:u,tr:0}));Rr(i,"adultos")&&(i.era=i.era.map(u=>u?2:0)),Rr(i,"sequia")&&(i.savia=i.savia.map((u,d)=>d?140:0)),i.savia[1]+=15*gl(i,1,0);for(let[,u]of c)i.nodos[u].vida=vi(i,i.nodos[u]);if(n.meta&&n.meta.t==="rescate"){let u=[9,-1];i.nodos.forEach((d,f)=>{if(d.d)return;let g=Math.abs(l(f,o[0])-l(f,o[1]))+.15*Math.max(l(f,o[0]),l(f,o[1]));g<u[0]&&(u=[g,f])}),i.oro=u[1],i.nodos[i.oro].tr=n.salvaje+8}if(Number.isInteger(n.jefe)){let u=ji[n.jefe];i.jefe={c:n.jefe,d:2,n:Math.round(u.n*(n.fuerza||1)),max:Math.round(u.n*(n.fuerza||1)),mx:Li(0),i:o[1],a:-1,t:0,esp:6,hab:u.cada,pos:i.nodos[o[1]].p}}return i}function Lf(n,e,t,i){let s=n.nodos[t];return!s||s.d!==e||s.k||!un[i]||!Fr(n,e,i)||n.savia[e]<un[i].costo?!1:(n.savia[e]-=un[i].costo,s.k=i,s.n=1,s.rel=0,s.vida=vi(n,s),!0)}function Df(n,e,t){let i=n.nodos[t];if(!i||i.d!==e||!i.k||i.k==="corazon"||i.n>=Ml(n,e))return!1;let s=yl(i);return n.savia[e]<s?!1:(n.savia[e]-=s,i.n++,i.vida=vi(n,i),!0)}var Q0=(n,e,t)=>{let i=n.nodos[t];return i&&i.d===e&&i.k==="corazon"?i:null};function eg(n,e,t){let i=n.nodos[t];if(!i||i.d!==e||!i.k||i.k==="corazon")return!1;let s=xl(i);return n.savia[e]=Math.min(999,n.savia[e]+s),i.k=null,i.n=0,i.vida=0,i.cr=0,s||!0}function Nf(n,e,t,i){let s=n.nodos[t];return!s||s.d!==e||!Ir(s.k)||!Ni[i]||s.cr===i||Ni[i].era>n.era[e]||n.savia[e]<Ka?!1:(n.savia[e]-=Ka,s.cr=i,!0)}function Uf(n,e,t){let i=Q0(n,e,t);return!i||i.mu>=3||n.savia[e]<ra.costo[i.mu]?!1:(n.savia[e]-=ra.costo[i.mu],i.mu++,i.mv=aa(i),!0)}function Bf(n,e,t){let i=Q0(n,e,t);return!i||i.to>=3||n.savia[e]<ir.costo[i.to]?!1:(n.savia[e]-=ir.costo[i.to],i.to++,!0)}function Of(n,e,t){let i=n.era[e];if(i>=4||n.savia[e]<Ps[i]||!no[i+1].some(s=>s[0]===t))return!1;n.savia[e]-=Ps[i],n.era[e]++,n.mut[e].push(t);for(let s of n.nodos)s.d===e&&s.k==="corazon"&&(s.vida=Math.min(vi(n,s),s.vida+40));return!0}function ro(n,e,t,i){if(t===i)return null;let s={[t]:-1},r=[t];for(;r.length;){let a=r.shift();for(let l of n.nodos[a].v)if(!(l in s)){if(s[l]=a,l===i){let o=[i],c=a;for(;c!==-1;)o.unshift(c),c=s[c];return o}Ln(n,n.nodos[l].d,e)&&r.push(l)}}return null}var ao=(n,e,t)=>!!n.jefe&&n.jefe.n>0&&n.nodos[t].k==="corazon"&&!Ln(n,n.nodos[t].d,e),Pr=(n,e)=>!!n.jefe&&n.jefe.n>0&&n.jefe.a<0&&n.jefe.i===e;function zf(n,e,t,i){let s=n.nodos[t];return!s||s.d!==e||i===t||i>=0&&(!n.nodos[i]||n.nodos[i].d!==e)?!1:(s.auto=i,s.ao=e,!0)}function tg(n,e,t){let i=0;return n.nodos.forEach((s,r)=>{s.d===e&&r!==t&&(Ir(s.k)||bl(n,s)>0)&&(i+=zf(n,e,r,t)?1:0)}),n.nodos[t]&&(n.nodos[t].auto=-1),i}function Eb(n,e){n.nodos.forEach((t,i)=>{if(!(t.auto>=0))return;let s=n.nodos[t.auto];if(t.d!==t.ao||!s){t.auto=-1;return}if(s.d!==t.d){e.push({e:"sinauto",i,d:t.d}),t.auto=-1;return}if(t.ax||Pr(n,i))return;let r=ua(n,t);r>=5&&eo(n,t.d,i,t.auto,(r-1)/Math.max(1,t.tr-Rf(n,t)))})}function eo(n,e,t,i,s=1){let r=n.nodos[t];if(!r||!n.nodos[i]||r.d!==e||ao(n,e,i)||n.esc.some(o=>o.sitio&&o.ruta[o.i]===t))return 0;let a=ua(n,r,s);if(a<1)return 0;let l=ro(n,e,t,i);return l?(r.tr-=a,n.esc.push({id:n.id++,d:e,n:a,ruta:l,i:0,t:0,v:r.k==="liana"?1.35+.25*r.n:1,mx:r.mx.slice(),sitio:!1,pelea:!1}),a):0}var Lr=(n,e,t)=>n.nodos[t].v.filter(i=>n.nodos[i].d===e),oo=(n,e,t,i=1)=>Lr(n,e,t).reduce((s,r)=>s+ua(n,n.nodos[r],i),0),ng=(n,e,t)=>{let i={tr:0,mx:Li(0)};for(let s of Lr(n,e,t))lh(i,ua(n,n.nodos[s]),n.nodos[s].mx);return i.mx};function xh(n,e,t,i=1){return Lr(n,e,t).reduce((s,r)=>s+eo(n,e,r,t,i),0)}function kf(n,e,t,i=1){return n.nodos.reduce((s,r,a)=>s+(r.d===e&&a!==t?eo(n,e,a,t,i):0),0)}function Al(n,e,t){if(!Array.isArray(t)||n.fin)return!1;let[i,s,r]=t,a=Number.isInteger(s)&&s>=0&&s<n.nodos.length;if(i==="evolucionar")return typeof s=="string"&&Of(n,e,s);if(!a)return!1;if(i==="construir")return typeof r=="string"&&Object.hasOwn(un,r)&&Lf(n,e,s,r);if(i==="subir")return Df(n,e,s);if(i==="vender")return eg(n,e,s);if(i==="muro")return Uf(n,e,s);if(i==="torre")return Bf(n,e,s);if(i==="auto")return Number.isInteger(r)&&r<n.nodos.length&&zf(n,e,s,Math.max(-1,r));if(i==="todos")return n.nodos[s].d===e&&tg(n,e,s);if(i==="clase")return Number.isInteger(r)&&Nf(n,e,s,r);let l=r===.5?.5:1;return i==="atacar"?Ln(n,e,n.nodos[s].d)?!1:xh(n,e,s,l):i==="reunir"&&Ln(n,e,n.nodos[s].d)?kf(n,e,s,l):!1}var ig=(n,e)=>Math.max(.6,1.1+(e.k==="corazon"?1.4:e.k?xi(e.k,e.n).defensa:0)+(e.k==="roble"?.2*e.n:e.k==="loto"?-.35:0)+(e.d?.12*gh(n,e,"roble"):0)),uh=.42;function lo(n,e,t,i,s=ng(n,e,t)){let r=n.nodos[t],a=Rs(n,e)*Hn(s,"atq"),l=Wi(n,e)*Hn(s,"vid"),o=Rs(n,e)*Hn(s,"rom"),c=Rs(n,r.d)*Hn(r.mx,"atq")*ig(n,r);if(Pr(n,t)){let u=n.jefe;return i*i*a*nr*l/(2*ji[u.c].pega*u.n)}if(ao(n,e,t))return 0;if(r.k==="bomba"&&(i-=Math.min(i,(6+6*r.n)*.5)),r.k&&r.d&&i>0){let u=xi(r.k,Is(n,r));r.mv>0&&(i=Math.max(0,i-(r.tr*c*nr*.6+u.ataque)/l*r.mv/(i*o*uh))),i>0&&(i=Math.max(0,i-u.ataque*r.vida*(1+u.defensa)/(i*o*uh))),r.to&&(i=Math.max(0,i-ir.pega[r.to-1]*9))}return r.tr<.5?i>0?9:0:i*i*a*l/(r.tr*r.tr*c*Wi(n,r.d)*Hn(r.mx,"vid"))}function vh(n,e){let t=n.nodos[e.ruta[e.i]].p;if(e.sitio||e.i>=e.ruta.length-1)return t;let i=n.nodos[e.ruta[e.i+1]].p,s=Di(t,i),r=Math.sin(s),a=Math.sin((1-e.t)*s)/r,l=Math.sin(e.t*s)/r;return[t[0]*a+i[0]*l,t[1]*a+i[1]*l,t[2]*a+i[2]*l]}function Tb(n,e,t){let i=Rr(n,"bombardeo")?{...mn[n.pl.amb],golpe:["rayo","lava","hielo","meteorito","fuego"],cada:4.5}:mn[n.pl.amb],s=n.cl;if(i.general&&!i.fijo&&(s.g-=e,s.g<=0&&(s.on=s.on?null:i.general,s.g=s.on?X0:Mb-X0,t.push({e:"clima",on:s.on?1:0}))),i.golpe&&(s.t-=e,s.t<=0)){let r=n.nodos.map((o,c)=>c).filter(o=>n.nodos[o].k!=="corazon"&&!n.nodos[o].ax&&!n.nodos[o].fx),a=r.filter(o=>n.nodos[o].d),l=a.length&&Pn(n)<.7?a:r;if(s.t=i.cada*(.75+Pn(n)*.5),l.length){let o=l[Math.floor(Pn(n)*l.length)],c=n.nodos[o];c.ax=i.golpe[Math.floor(Pn(n)*i.golpe.length)],c.av=pl[c.ax].aviso,t.push({e:"aviso",i:o,x:Pi.indexOf(c.ax),d:c.d})}}n.nodos.forEach((r,a)=>{if(!r.ax||(r.av-=e,r.av>0))return;let l=pl[r.ax];if(t.push({e:"golpe",i:a,x:Pi.indexOf(r.ax),d:r.d}),l.dura&&(r.fx=r.ax,r.ft=l.dura),l.mata){r.tr*=1-l.mata;for(let o of n.esc)o.sitio&&o.ruta[o.i]===a&&(o.n*=1-l.mata)}r.ax==="meteorito"&&r.k&&(--r.n<1&&(r.k=null,r.n=0),r.vida=Math.min(r.vida,vi(n,r))),r.ax=null,r.av=0})}var nr=.34;function Gf(n,e){let t=Rb(n,e);if(n.espejo||!n.cta)return t;for(let i of t)i.e==="captura"&&(i.d===1?n.cta.to++:i.antes===1&&n.cta.pe++);return t}function wb(n,e){n.cta&&(n.nodos.forEach(s=>{if(s.d!==1||s.fx==="hielo")return;let r=$a(n,s),a=s.k==="flor"?1.2*s.n*r:s.k==="loto"?2.4*s.n*r:s.k==="madre"?s.n*r:0;tr(n,s.k,"s",a)}),n.cta.sa+=Sl(n,1),Math.round(n.t)%5===0&&n.cta.his.length<720&&n.cta.his.push([n.nodos.filter(s=>s.d===1).length,n.nodos.filter(s=>ci(s.d)).length])),Eb(n,e);let t=n.pl.meta;if(!t||n.fin)return;let i=!1;t.t==="conquista"?i=n.nodos.filter(s=>s.d===1).length>=t.v:t.t==="aguante"?i=n.t>=t.v:t.t==="rescate"&&(n.mt=n.nodos[n.oro].d===1?n.mt+1:0,i=n.mt>=t.v),i&&(n.fin=1,e.push({e:"fin",d:1}))}function Cb(n,e,t){let i=n.jefe,s=n.nodos,r=ji[i.c];if(i.n<=0)return;let a=c=>s[c].d&&!Ln(n,s[c].d,2),l=n.t<75;if(i.a>=0){let c=s[i.i].p,u=s[i.a].p,d=Di(c,u);if(i.t+=.06*e/d,i.t>=1)i.i=i.a,i.a=-1,i.t=0,i.esp=11,i.pos=s[i.i].p,t.push({e:"pisa",i:i.i,d:s[i.i].d}),s[i.i].d||(Object.assign(s[i.i],{d:2,tr:5,mx:Li(0),cr:0}),t.push({e:"captura",i:i.i,d:2,antes:0}));else{let f=Math.sin(d),g=Math.sin((1-i.t)*d)/f,x=Math.sin(i.t*d)/f;i.pos=[0,1,2].map(A=>c[A]*g+u[A]*x)}return}let o=s[i.i];if(i.pos=o.p,a(i.i)){let c=o.tr*Rs(n,o.d)*Hn(o.mx,"atq")*nr*e+(o.k?xi(o.k,Is(n,o)).ataque*2*e:0);if(i.n-=c,o.d===1&&n.cta&&(n.cta.ma+=c),o.mv>0)o.mv=Math.max(0,o.mv-r.pega*2.5*e);else if(o.tr=Math.max(0,o.tr-r.pega*e/(Wi(n,o.d)*Hn(o.mx,"vid"))),o.tr<=.4&&o.k&&(o.vida-=r.pega*2*e),o.tr<=.4&&(!o.k||o.vida<=0)){let u=o.d,d=o.k==="corazon";if(Object.assign(o,{d:2,tr:5,mx:Li(0),cr:0,mu:0,mv:0,to:0}),(d||o.k&&--o.n<1)&&(o.k=null,o.n=0),o.vida=vi(n,o)*.4,t.push({e:"captura",i:i.i,d:2,antes:u}),d){n.fin=2,t.push({e:"fin",d:2});return}}}else if(!l&&(i.esp-=e,i.esp<=0&&!n.esc.some(c=>c.sitio&&c.ruta[c.i]===i.i))){let c=Fb(n,i.i,a);c&&c.length>1?(i.a=c[1],i.t=0):i.esp=4}if(!l&&(i.hab-=e)<=0){i.hab=r.cada;let c=i.c===4?Math.floor(Pn(n)*4):i.c,u=s.map((d,f)=>f).filter(d=>s[d].d===1&&s[d].k!=="corazon").sort((d,f)=>Di(s[d].p,i.pos)-Di(s[f].p,i.pos));if(c===0){for(let d of[i.i,...o.v])a(d)&&(s[d].tr*=.7);t.push({e:"jefe",i:i.i,x:0})}else if(c===1&&o.d===2){let d=0;for(let f of u){if(d>1)break;let g=ro(n,2,i.i,f);g&&(d++,n.esc.push({id:n.id++,d:2,n:5+2*n.era[2]+i.c,ruta:g,i:0,t:0,v:1,mx:Li(0),sitio:!1,pelea:!1}))}t.push({e:"jefe",i:i.i,x:1})}else if(c===2&&!a(i.i)){let d=s.map((f,g)=>g).filter(f=>f!==i.i&&!a(f)&&s[f].k!=="corazon"&&s[f].v.some(a));if(d.length){let f=i.i;i.i=d[Math.floor(Pn(n)*d.length)],i.pos=s[i.i].p,i.esp=5,s[i.i].d||(Object.assign(s[i.i],{d:2,tr:5,mx:Li(0),cr:0}),t.push({e:"captura",i:i.i,d:2,antes:0})),t.push({e:"jefe",i:i.i,x:2,de:f})}}else if(c===3){let d=u.slice(0,2).filter(f=>!s[f].fx);for(let f of d)s[f].fx="hielo",s[f].ft=7;d.length&&t.push({e:"jefe",i:d[0],x:3})}}}function Fb(n,e,t){let i={[e]:-1},s=[e];for(;s.length;){let r=s.shift();if(r!==e&&t(r)){let a=[],l=r;for(;l!==-1;)a.unshift(l),l=i[l];return a}for(let a of n.nodos[r].v)a in i||(i[a]=r,s.push(a))}return null}function Rb(n,e){let t=[];if(n.fin)return t;n.t+=e;let i=n.nodos;n.espejo||Tb(n,e,t);for(let a=1;a<n.eq.length;a++)n.savia[a]=Math.min(999,n.savia[a]+Sl(n,a)*e);let s=new Set(n.esc.filter(a=>a.sitio).map(a=>a.ruta[a.i]));n.jefe&&n.jefe.n>0&&n.jefe.a<0&&s.add(n.jefe.i),i.forEach((a,l)=>{if(a.fx){let u=pl[a.fx];if(u.quema){a.tr*=1-u.quema*e;for(let d of n.esc)d.ruta[d.i]===l&&(d.sitio||d.t<.2)&&(d.n*=1-u.quema*e)}a.ft-=e,a.ft<=0&&!n.espejo&&(a.fx=null,a.ft=0)}if(!a.d)return;let o=s.has(l);if(a.k&&a.fx!=="hielo"){let u=xi(a.k,Is(n,a)).cura;for(let d of a.v){let f=i[d];f.k&&Ln(n,f.d,a.d)&&(u+=xi(f.k,Is(n,f)).cura*.3)}a.vida=Math.min(vi(n,a),a.vida+u*(o?.4:1)*e)}if(o)return;let c=bl(n,a);if(a.mu&&a.mv<aa(a)&&(a.mv=Math.min(aa(a),a.mv+.5*e)),a.tr<c){let u=K0(n,a);if(u>0){let d=Math.min(c-a.tr,u*Ni[a.cr].cri*e);lh(a,d,Li(a.cr)),a.d===1&&n.cta&&(n.cta.cr+=d,a.k&&tr(n,a.k,"b",d))}}});for(let a of n.esc)a.pelea=a.sitio,a.pos=vh(n,a);for(let a=0;a<n.esc.length;a++)for(let l=a+1;l<n.esc.length;l++){let o=n.esc[a],c=n.esc[l];if(Ln(n,o.d,c.d)||Di(o.pos,c.pos)>.11)continue;o.pelea=c.pelea=!0;let u=o.n*Rs(n,o.d)*Hn(o.mx,"atq")*nr*e/(Wi(n,c.d)*Hn(c.mx,"vid")),d=c.n*Rs(n,c.d)*Hn(c.mx,"atq")*nr*e/(Wi(n,o.d)*Hn(o.mx,"vid"));c.n-=u,o.n-=d}let r=i.filter(a=>a.k==="helecho"&&a.fx!=="hielo");for(let a of n.esc)if(!(a.n<=.4)){if(a.max=Math.max(a.max||0,a.n),a.pelea&&a.mx[5]>0&&(a.n=Math.min(a.max,a.n+a.n*a.mx[5]*.07*e)),a.sitio){let l=a.ruta[a.i],o=i[l];if(Ln(n,o.d,a.d)){lh(o,a.n,a.mx),a.n=0;continue}let c=Wi(n,a.d)*Hn(a.mx,"vid"),u=Rs(n,a.d)*Hn(a.mx,"atq"),d=Rs(n,a.d)*Hn(a.mx,"rom"),f=o.k&&o.d?xi(o.k,Is(n,o)):null,g=o.mv>0;if(Pr(n,l)&&!Ln(n,a.d,2)){let m=n.jefe,v=n.esc.filter(b=>b.sitio&&b.ruta[b.i]===l).length;m.n-=a.n*u*nr*e,a.d===1&&n.cta&&(n.cta.ma+=a.n*u*nr*e),a.n-=ji[m.c].pega*e/c/v;continue}let x=a.n*u*nr*e/(Wi(n,o.d)*Hn(o.mx,"vid")),A=o.tr*Rs(n,o.d)*Hn(o.mx,"atq")*ig(n,o)*nr*(g?.6:1)*e/c;if(g?(o.mv=Math.max(0,o.mv-a.n*d*uh*e),o.mv||t.push({e:"muro",i:l,d:o.d})):(o.tr-=x,a.d===1&&n.cta&&(n.cta.ma+=x)),a.n-=A,o.d===1&&n.cta&&(n.cta.ma+=A),o.mx[5]>0&&o.tr>.4&&(o.tr+=o.tr*o.mx[5]*.05*e),f&&(a.n-=f.ataque*e/c,o.d===1&&tr(n,o.k,"m",f.ataque*e/c),!g&&o.tr<=.4&&a.n>.4&&(o.tr=Math.max(0,o.tr),o.vida-=a.n*d*uh*e/(1+f.defensa))),n.espejo){o.vida=Math.max(o.vida,.5),f||(o.tr=Math.max(o.tr,.5)),a.n=Math.max(a.n,.5);continue}if(o.tr<=.4&&a.n>.4&&!g&&(!f||o.vida<=0)){let m=o.d,v=o.k,b=v==="bomba"?6+6*o.n:0;if(o.d=a.d,o.tr=a.n,o.mx=a.mx.slice(),o.cr=0,o.mu=o.mv=o.to=0,a.n=0,b&&(o.tr=Math.max(1,o.tr-b),o.k=null,o.n=0,t.push({e:"bum",i:l,d:m})),v==="corazon"&&(o.k=null,o.n=0,!oi[n.modo]||!i.some(P=>P.k==="corazon"&&n.eq[P.d]===n.eq[m])?n.fin=n.eq[a.d]:t.push({e:"cayo",i:l,d:m})),t.push({e:"captura",i:l,d:o.d,antes:m}),n.fin)return t.push({e:"fin",d:n.fin}),t}}else if(!a.pelea){let l=i[a.ruta[a.i]].p,o=i[a.ruta[a.i+1]].p,c=J0(n,a.d)*a.v*Hn(a.mx,"vel"),u=1;for(let d of r)d.d&&!Ln(n,d.d,a.d)&&Di(d.p,a.pos)<.8&&(u=Math.min(u,.75-.12*d.n));if(a.t+=c*u*e/Di(l,o),a.t>=1){a.t=0,a.i++;let d=i[a.ruta[a.i]];Ln(n,d.d,a.d)?a.i===a.ruta.length-1&&(lh(d,a.n,a.mx),a.n=0):(a.sitio=!0,t.push({e:"sitio",i:a.ruta[a.i],d:a.d,contra:d.d}))}}}if(i.forEach((a,l)=>Ib(n,a,l,e,t)),!n.espejo&&(n.jefe&&(Cb(n,e,t),n.jefe.n<=0&&!n.fin&&(n.jefe.n=0,n.fin=1,t.push({e:"cae",p:n.jefe.pos,d:1},{e:"fin",d:1}))),!n.fin&&(n.tc+=e)>=1&&(n.tc-=1,wb(n,t)),n.fin))return t;for(let a of n.esc)a.n<=.4&&a.n!==0&&t.push({e:"baja",p:a.pos,d:a.d});if(n.esc=n.esc.filter(a=>a.n>.4),!n.espejo&&n.cpu.length&&(n.tIA+=e,n.tIA>=n.pl.cada)){n.tIA=0;for(let a of n.cpu)sg(n,a,t)}return t}var Ef=(n,e,t)=>{let i=null;for(let s of n.jefe&&n.jefe.n>0?[...n.esc,n.jefe]:n.esc)if(!Ln(n,s.d,e.d)&&s.n>.4){let r=Di(e.p,s.pos||vh(n,s));r<t&&(t=r,i=s)}return i};function Ib(n,e,t,i,s){if(!e.k||!e.d||e.fx==="hielo")return;let r=$a(n,e),a=$0(n),l=o=>(e.rel+=i,e.rel<o?!1:(e.rel=0,!0));if(e.to){let o=Ef(n,e,.75*a);if(o){let c=ir.pega[e.to-1]*i/(Wi(n,o.d)*Hn(o.mx,"vid"));o.n-=c,e.d===1&&tr(n,"corazon","m",c),l(.5)&&s.push({e:"tiro",i:t,a:o.pos,d:e.d})}}if(e.k==="espino"){if(n.cl.on==="arena")return;let o=Ef(n,e,.72*a);if(o){let c=.42*e.n*r*(io(n,e.d,"espinas")?2:1)*i/Wi(n,o.d);o.n-=c,e.d===1&&tr(n,e.k,"m",c),l(.55)&&s.push({e:"tiro",i:t,a:o.pos,d:e.d})}}else if(e.k==="magma"){let o=!1;for(let c of n.esc)c.sitio&&!Ln(n,c.d,e.d)&&(c.ruta[c.i]===t||e.v.includes(c.ruta[c.i]))&&(c.n-=.8*e.n*r*i/Wi(n,c.d),o=c,e.d===1&&tr(n,e.k,"m",.8*e.n*r*i/Wi(n,c.d)));o&&l(.4)&&s.push({e:"tiro",i:t,a:o.pos,d:e.d})}else if(e.k==="carnivora"){if(e.rel=Math.min(7,e.rel+i),e.rel>=7){let o=Ef(n,e,.55*a);o&&(e.rel=0,e.d===1&&tr(n,e.k,"m",Math.min(o.n,(2+2*e.n)*r)),o.n-=(2+2*e.n)*r,s.push({e:"mordida",i:t,a:o.pos,d:e.d}))}}else{if(n.espejo)return;if(e.k==="catapulta"){if(l(6)){let o=null,c=1.2*a;for(let u of n.nodos)if(u.d&&!Ln(n,u.d,e.d)&&(u.tr>=1||u.k)){let d=Di(u.p,e.p);d<c&&(c=d,o=u)}o&&(o.tr<1&&(o.vida=Math.max(1,o.vida-4*e.n*r)),e.d===1&&tr(n,e.k,"m",Math.min(o.tr,2*e.n*r)),o.tr=Math.max(0,o.tr-2*e.n*r),s.push({e:"lanza",i:t,a:o.p,d:e.d}))}}else if(e.k==="diente"&&l(15-3*e.n)){let o=e.v.filter(c=>!Ln(n,n.nodos[c].d,e.d)&&n.nodos[c].k!=="corazon").sort((c,u)=>n.nodos[c].tr-n.nodos[u].tr);if(o.length&&n.nodos[o[0]].k&&n.nodos[o[0]].tr<1&&n.nodos[o[0]].vida>8){let c=n.nodos[o[0]];s.push({e:"lanza",i:t,a:c.p,d:e.d}),c.vida-=5*e.n*r}else if(o.length){let c=n.nodos[o[0]];if(s.push({e:"lanza",i:t,a:c.p,d:e.d}),e.d===1&&tr(n,e.k,"m",Math.min(c.tr,2*e.n*r)),c.tr-=2*e.n*r,c.tr<=.4){let u=c.d;c.d=e.d,c.tr=2,c.mx=Li(0),c.cr=0,c.k&&--c.n<1&&(c.k=null,c.n=0),c.vida=vi(n,c)*.4,s.push({e:"captura",i:o[0],d:e.d,antes:u})}}}}}function sg(n,e,t=[]){let i=n.nodos,s=i.map((m,v)=>v).filter(m=>i[m].d===e),r=m=>i[m].v.some(v=>!Ln(n,i[v].d,e)),a=m=>s.filter(v=>i[v].k===m).length,l=m=>m&&!Ln(n,m,e);for(let m of n.esc){if(!l(m.d))continue;let v=m.ruta[m.ruta.length-1];if(i[v].d===e&&m.n>i[v].tr*.9&&(i[v].k||Pn(n)<.4)){let b=m.n*1.2-i[v].tr;for(let P of Lr(n,e,v))b>0&&(b-=eo(n,e,P,v,1))}}let o=n.era[e],c=a("flor")+a("loto"),u=a("nido")+a("hongo")+a("madre");if(o<4&&c>=o&&(u>=1||!Fr(n,e,"nido"))&&n.savia[e]>=Ps[o]){let m=no[o+1];Of(n,e,m[Pn(n)<.5?0:1][0])&&t.push({e:"evoluciona",d:e})}let d=n.pl.num===0?!n.pl.tuto:n.pl.num>8,f=s.find(m=>i[m].k==="corazon");if(d&&f!==void 0&&c>2&&Pn(n)<.12){let m=i[f];m.mu<=m.to&&m.mu<o?Uf(n,e,f):m.to<o-1&&Bf(n,e,f)}if(n.pl.num!==0?n.pl.num>4:!n.pl.tuto){let m=s.filter(v=>Ir(i[v].k)&&!i[v].cr);m.length&&n.savia[e]>70&&Pn(n)<.2&&Nf(n,e,m[Math.floor(Pn(n)*m.length)],1+Math.floor(Pn(n)*(o<2?2:o<3?4:5)))}if(!(o<4&&c>=o+1&&u>=2&&Pn(n)<.6))for(let m=0;m<2;m++){let v=s.filter(b=>!i[b].k);if(v.length){let b=v.find(L=>r(L)),P=v.find(L=>!r(L)),w=c<=u||!Fr(n,e,"nido")?Fr(n,e,"nido")||c<s.length/2.5?"flor":"espino":"nido";if(a("espino")<s.length/6&&c>1&&b!==void 0&&(w="espino"),c>1&&(u>0||!Fr(n,e,"nido"))&&Pn(n)<.4){let L=n.mazo[e].filter(T=>n.savia[e]>=un[T].costo&&a(T)<=s.length/7&&(un[T].lado==="frente"?b:P)!==void 0);L.length&&(w=L[Math.floor(Pn(n)*L.length)])}Lf(n,e,un[w].lado==="frente"&&b!==void 0?b:P!==void 0?P:v[0],w)}else{let b=s.filter(P=>i[P].k!=="corazon"&&i[P].n<Ml(n,e)).sort((P,w)=>i[P].n-i[w].n||(i[P].k==="nido"?-1:1))[0];b!==void 0&&Df(n,e,b)}}let x=n.cpu.includes(e)&&n.t<n.pl.espera,A=null;i.forEach((m,v)=>{if(Ln(n,m.d,e)||x&&m.d||ao(n,e,v))return;let b=oo(n,e,v);if(b<3)return;let P=n.esc.some(T=>T.d===e&&T.ruta[T.ruta.length-1]===v),w=lo(n,e,v,b);if(w<1.5||P)return;let L=(Pr(n,v)||n.oro===v&&e===1?10:m.k==="corazon"?9:m.k?3:1.5)+(m.d?1:0)+Math.min(3,w)*.4+Pn(n)-m.tr*.06;(!A||L>A[0])&&(A=[L,v])}),A&&xh(n,e,A[1]);for(let m of s)if(!r(m)&&i[m].tr>=5){let v=null;for(let b of s)if(r(b)&&b!==m){let P=ro(n,e,m,b);P&&(!v||P.length<v.length)&&(v=P)}v&&eo(n,e,m,v[v.length-1])}}var Pb=["duelo","coop","dos","tres"],_h=n=>n==="coop"?3:2;function oa(n,e=_h(n.modo)){let t=n.eq.map((s,r)=>r),i=(s,r)=>{t[s]=r,t[r]=s};if(i(1,e),e%2===0){let s=n.eq.length,r=[],a=[];for(let l=2;l<s;l++)l!==e&&(l%2?r:a).push(l);r.forEach((l,o)=>{a[o]&&i(l,a[o])})}return t}var hh=["captura","sitio","evoluciona","fin","clima","aviso","golpe","bum","lanza","mordida","muro","sinauto","cayo"];function yh(n,e=[],t=0,i=_h(n.modo)){let s=oa(n,i),r=i%2===0,a=o=>Math.round(o*10),l=o=>o.map(c=>Math.round(c*1e4));return{a:t,t:a(n.t),s:s.map(o=>a(n.savia[o])),e:s.map(o=>n.era[o]),m:s.map(o=>n.mut[o].map(c=>If.indexOf(c))),f:n.fin?r?3-n.fin:n.fin:0,c:[n.cl.on?1:0,a(n.cl.g)],n:n.nodos.map(o=>[s[o.d],ch.indexOf(o.k),o.n,a(o.tr),Pi.indexOf(o.fx),a(o.ft),Pi.indexOf(o.ax),a(o.av),a(o.rel),a(o.vida),q0(o.mx),o.cr,o.mu,a(o.mv),o.to,o.auto??-1]),x:n.esc.map(o=>[o.id,s[o.d],a(o.n),o.i,Math.round(o.t*1e3),o.sitio?1:0,a(o.v),q0(o.mx),...o.ruta]),v:e.filter(o=>hh.includes(o.e)).map(o=>[hh.indexOf(o.e),o.i??0,o.e==="fin"?r?3-o.d:o.d:o.e==="clima"?o.on:s[o.d]??0,o.x??s[o.antes??o.contra??0],...o.a?l(o.a):[]])}}var q0=n=>n.reduce((e,t)=>e*10+Math.min(9,Math.round(t*9)),0),Z0=n=>{let e=[];n=zt(n,0,999999);for(let i=0;i<Qa;i++)e.unshift(n%10),n=Math.floor(n/10);let t=e.reduce((i,s)=>i+s,0);return t?e.map(i=>i/t):Li(0)},zt=(n,e,t)=>Number.isFinite(n)?Math.max(e,Math.min(t,Math.round(n))):e;function Vf(n,e){let t=n.nodos.length,i=n.eq.length-1;if(!e||!Array.isArray(e.n)||e.n.length!==t||!Array.isArray(e.x)||!Array.isArray(e.s)||!Array.isArray(e.e)||!Array.isArray(e.m)||!Array.isArray(e.c))return null;n.t=zt(e.t,0,1e6)/10;for(let r=1;r<=i;r++)n.savia[r]=zt(e.s[r],0,9990)/10,n.era[r]=zt(e.e[r],1,4),n.mut[r]=(Array.isArray(e.m[r])?e.m[r]:[]).slice(0,3).map(a=>If[zt(a,0,5)]);n.cl.on=e.c[0]&&mn[n.pl.amb].general||null,n.cl.g=zt(e.c[1],0,999)/10,e.n.forEach((r,a)=>{if(!Array.isArray(r))return;let l=n.nodos[a];l.d=zt(r[0],0,i),l.k=ch[zt(r[1],0,ch.length-1)],l.d||(l.k=null),l.n=l.k?zt(r[2],1,3):0,l.tr=zt(r[3],0,9999)/10,l.fx=Pi[zt(r[4],0,Pi.length-1)],l.ft=zt(r[5],0,999)/10,l.ax=Pi[zt(r[6],0,Pi.length-1)],l.av=zt(r[7],0,999)/10,l.rel=zt(r[8],0,999)/10,l.vida=l.k?zt(r[9],0,9999)/10:0,l.mx=Z0(r[10]),l.cr=zt(r[11],0,Qa-1),l.mu=zt(r[12],0,3),l.mv=l.mu?zt(r[13],0,9999)/10:0,l.to=zt(r[14],0,3),l.auto=zt(r[15],-1,t-1),l.ao=l.d}),n.esc=e.x.slice(0,200).filter(r=>Array.isArray(r)&&r.length>=10).map(r=>{let a=r.slice(8,8+t).map(c=>zt(c,0,t-1)),l=zt(r[3],0,a.length-1),o={id:zt(r[0],0,1e9),d:zt(r[1],1,i),n:zt(r[2],1,9999)/10,ruta:a,i:l,t:zt(r[4],0,1e3)/1e3,sitio:!!r[5]||l===a.length-1,v:zt(r[6],5,30)/10,mx:Z0(r[7])};return o.pelea=o.sitio,o.pos=vh(n,o),o});let s=(Array.isArray(e.v)?e.v.slice(0,60):[]).filter(Array.isArray).map(r=>{let a=hh[zt(r[0],0,hh.length-1)],l=zt(r[3],0,9),o={e:a,i:zt(r[1],0,t-1),d:zt(r[2],0,i),on:r[2]?1:0,antes:zt(r[3],0,i),contra:zt(r[3],0,i),x:Math.min(l,Pi.length-1)};return r.length>=7&&(o.a=r.slice(4,7).map(c=>zt(c,-1e4,1e4)/1e4)),o});return n.fin=zt(e.f,0,2),s}function Hf(n,e,t,i){let s=n.nodos[t];return!s||n.fin?0:Ln(n,e,s.d)?i===1?0:kf(n,e,t,.5):lo(n,e,t,oo(n,e,t))>.8?xh(n,e,t,1):0}var ha=n=>String(n??"").replace(/[^\p{L}\p{N} ._-]/gu,"").trim().slice(0,12),Mh=(n,e,t,i=_h(n.modo),s=[])=>({modo:n.modo,amb:e,dif:t,mazos:oa(n,i).map(r=>n.mazo[r]),nom:oa(n,i).map(r=>s[r]||""),p:n.nodos.flatMap(r=>r.p.map(a=>Math.round(a*1e4))),v:n.nodos.map(r=>r.v)});function Wf(n){if(!n||!Pb.includes(n.modo)||!Array.isArray(n.mazos)||!Array.isArray(n.p)||!Array.isArray(n.v))return null;let e=zt(n.amb,0,mn.length-1),t=zt(n.dif,0,2),i=a=>(Array.isArray(a)?a:[]).filter(l=>li.includes(l)).slice(0,Xi),s=hs(ca(e,t,n.modo),{modo:n.modo,mazos:Array.from({length:(oi[n.modo]||1.5)*2+1},(a,l)=>i(n.mazos[l]))}),r=s.nodos.length;return n.p.length!==r*3||n.v.length!==r?null:(s.nodos.forEach((a,l)=>{let o=[0,1,2].map(u=>zt(n.p[l*3+u],-1e4,1e4)/1e4),c=Math.hypot(...o)||1;a.p=o.map(u=>u/c),a.v=(Array.isArray(n.v[l])?n.v[l]:[]).slice(0,r).map(u=>zt(u,0,r-1))}),s.espejo=!0,s.cpu=[],s.nom=(Array.isArray(n.nom)?n.nom:[]).slice(0,7).map(ha),s)}var Xf=n=>{if(n.cta||(n.cta=Pf()),n.mej||(n.mej=[0,0,0,0,0]),Number.isFinite(n.tc)||(n.tc=n.mt=0),!n.pl.par){let e=Yi[n.pl.num-1];e&&(n.pl.par=e.par,n.pl.pierde=e.pierde),n.pl.meta={t:"corazon",v:0}}for(let e of n.nodos){(!Array.isArray(e.mx)||e.mx.length!==Qa)&&(e.mx=Li(0));for(let t of["cr","mu","mv","to"])Number.isFinite(e[t])||(e[t]=0);Number.isInteger(e.auto)||(e.auto=-1,e.ao=0),Number.isFinite(e.vida)||(e.vida=e.d?vi(n,e):0)}for(let e of n.esc)(!Array.isArray(e.mx)||e.mx.length!==Qa)&&(e.mx=Li(0));return n},Yf={nombre:h("Tutorial"),amb:0,num:0,tuto:!0,n:12,ia:.35,cada:6,espera:1e6,salvaje:3,base:40,semilla:21,mazo:[]};var ho={};qh(ho,{DECO:()=>np,ESTRUCTURA:()=>yi,arbolito:()=>jb,aro:()=>Qf,asteroide:()=>Ch,azular:()=>wh,bicho:()=>Cl,bichoG:()=>uo,canto:()=>Zb,detalle:()=>Jf,estructura:()=>ep,florcita:()=>Yb,jefe:()=>ip,mata:()=>$f,muro:()=>hS,nube:()=>Th,oxidar:()=>co,oxido:()=>fg,piedra:()=>Kf,pincho:()=>qb,torres:()=>dS,tropa:()=>tp});function lg(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},a={},l=n[0].morphTargetsRelative,o=new In;o.morphTargetsRelative=l;let c=0;for(let u=0;u<n.length;++u){let d=n[u],f=0,g=0;if(t!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let x in d.attributes){if(!i.has(x))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+x+'" attribute exists among all geometries, or in none of them.'),null;r[x]===void 0&&(r[x]=[]),r[x].push(d.attributes[x]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(l!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let x in d.morphAttributes){if(!s.has(x))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[x].length!==n[0].morphAttributes[x].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+x+'" morph attribute.'),null;a[x]===void 0&&(a[x]=[]),a[x].push(d.morphAttributes[x]),g++}if(g!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(e){let x;if(t)x=d.index.count;else if(d.attributes.position!==void 0)x=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;o.addGroup(c,x,u),c+=x}}if(t){let u=0,d=[];for(let f=0;f<n.length;++f){let g=n[f].index;for(let x=0;x<g.count;++x)d.push(g.getX(x)+u);u+=n[f].attributes.position.count}o.setIndex(d)}for(let u in r){let d=rg(r[u]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;o.setAttribute(u,d)}for(let u in a){let d=a[u][0].length;if(d!==0){o.morphAttributes=o.morphAttributes||{},o.morphAttributes[u]=[];for(let f=0;f<d;++f){let g=[];for(let A=0;A<a[u].length;++A)g.push(a[u][A][f]);let x=rg(g);if(!x)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;o.morphAttributes[u].push(x)}}}return o}function rg(n){let e,t,i,s=-1,r=0;for(let c=0;c<n.length;++c){let u=n[c];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=u.normalized),i!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let d=u.isInterleavedBufferAttribute?ai:u.gpuType;if(s===-1&&(s=d),s!==d)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}let a=new e(r),l=new Mn(a,t,i),o=0;for(let c=0;c<n.length;++c){let u=n[c];if(u.isInterleavedBufferAttribute){let d=o/t;for(let f=0,g=u.count;f<g;f++)for(let x=0;x<t;x++){let A=u.getComponent(f,x);l.setComponent(f+d,x,A)}}else a.set(u.array,o);o+=u.count*t}return s!==void 0&&(l.gpuType=s),l}var cg=new Float64Array(1),ag=new Int32Array(cg.buffer);function El(n,e=1e-4){e=Math.max(e,Number.EPSILON);let t=n.getIndex(),i=Object.values(n.attributes),s=0;for(let T of i)s+=T.itemSize;let r=i.length>0?i[0].count:0,a=t?t.count:r,l=e*.5,o=Math.pow(10,Math.log10(1/e)),c=l*o,u=new Float64Array(r*s),d=0;for(let T of i){let y=T.itemSize;for(let C=0;C<r;C++)for(let G=0;G<y;G++){let R=Math.trunc(T.getComponent(C,G)*o+c)+0;u[C*s+d+G]=R===R?R:.5}d+=y}let f=1;for(;f<r*2;)f<<=1;let g=f-1,x=new Uint32Array(f).fill(4294967295),A=new Uint32Array(r).fill(4294967295),m=new Uint32Array(r),v=new Uint32Array(a),b=0;for(let T=0;T<a;T++){let y=t?t.getX(T):T,C=A[y];if(C===4294967295){let G=y*s,R=-2128831035;for(let X=0;X<s;X++)cg[0]=u[G+X],R^=ag[0]^ag[1],R=Math.imul(R,2654435761),R^=R>>>16;R=Math.imul(R,2246822507),R^=R>>>13,R=Math.imul(R,3266489909),R^=R>>>16;let H=R&g;for(;;){let X=x[H];if(X===4294967295){m[b]=y,C=b++,x[H]=y;break}let W=X*s,Q=!0;for(let Y=0;Y<s;Y++)if(u[W+Y]!==u[G+Y]){Q=!1;break}if(Q){C=A[X];break}H=H+1&g}A[y]=C}v[T]=C}let P=m.subarray(0,b),w=new Map,L=n.clone();for(let T in n.attributes)L.setAttribute(T,og(n.attributes[T],P,w));for(let T in n.morphAttributes)L.morphAttributes[T]=n.morphAttributes[T].map(y=>og(y,P,w));return L.setIndex(b>65535?new qr(v.buffer,1):new Yr(v,1)),L}function og(n,e,t=new Map){let i=n.isInterleavedBufferAttribute,s=i?n.data:n,r=i?s.stride:n.itemSize,a=i?t.get(s):void 0;if(a===void 0){let o=new s.array.constructor(e.length*r);for(let c=0;c<e.length;c++)for(let u=0;u<r;u++)o[c*r+u]=s.array[e[c]*r+u];a=i?new s.constructor(o,r,s.meshPerAttribute):new n.constructor(o,n.itemSize,n.normalized,n.meshPerAttribute),a.setUsage(s.usage),i&&t.set(s,a)}let l=i?new n.constructor(a,n.itemSize,n.offset,n.normalized):a;return l.name=n.name,i||(l.gpuType=n.gpuType),l}var Tl=(n,e,t)=>new j(n,e,t),Lb=new kn,Db=new qt,wl=0,$n=(n,e)=>{let t=wl;wl=n;try{return e()}finally{wl=t}},Nb=["#FFFFFF","#1B2540","#3A0D12","#4A1740"];function Sn(n,e,t,i=3){if(n.attributes.uv){let d=n.attributes.uv,f=new Float32Array(d.count*3),g=i===7;Nb.includes(e)&&i===3?i=0:wl===6?i=6:wl===4&&i===3&&(i=4),i===7&&(i=2);for(let x=0;x<d.count;x++)f[x*3]=i,f[x*3+1]=g?d.getY(x):d.getX(x),f[x*3+2]=g?d.getX(x):d.getY(x);n.setAttribute("aT",new Mn(f,3))}n=n.index?n:El(n),n.attributes.uv&&n.deleteAttribute("uv"),n.computeBoundingBox();let s=n.attributes.position,r=new Float32Array(s.count*3),a=new ut(e),l=new ut(t||e),o=new ut,c=n.boundingBox.min.y,u=n.boundingBox.max.y-c||1;for(let d=0;d<s.count;d++)o.copy(a).lerp(l,(s.getY(d)-c)/u),r.set([o.r,o.g,o.b],d*3);return n.setAttribute("color",new Mn(r,3)),n}var Z=(n,e=0,t=0,i=0,s=1,r=0,a=0,l=0)=>{let o=Array.isArray(s)?Tl(...s):Tl(s,s,s);return n.applyMatrix4(Db.compose(Tl(e,t,i),Lb.setFromEuler(new Fi(r,a,l)),o))},Zf=1.6,dg=.8,Bi=Zf,Jf=(n,e)=>{Zf=Bi=n,dg=e},Fl=n=>{Bi=dg;try{return n()}finally{Bi=Zf}},ye=(n,e,t,i=16)=>(i=Math.max(5,Math.round(i*Bi)),Sn(new Hi(n,i,Math.max(4,Math.ceil(i*.7))),e,t)),gn=(n,e,t,i,s=8)=>Sn(new Js(n,e,s,3).translate(0,e/2,0),t,i,5),_n=(n,e,t,i=14)=>(i=Bi>1.2&&i>12?Math.round(i*1.7):i,Sn(new Jo(n.map(s=>new nt(...s)),i),e,t,2)),kt=(n,e,t,i,s=!0)=>{let r=new $s(n.map(u=>Tl(...u))),a=Bi<.85?6:Bi<1.2?11:18,l=Bi<.85?5:Bi<1.2?7:10,o=new yr(r,a,e,l,!1),c=o.attributes.position;if(s)for(let u=0;u<=a;u++){let d=r.getPointAt(u/a),f=1-u/a*.82;for(let g=0;g<=l;g++){let x=u*(l+1)+g;c.setXYZ(x,d.x+(c.getX(x)-d.x)*f,d.y+(c.getY(x)-d.y)*f,d.z+(c.getZ(x)-d.z)*f)}}return o.computeVertexNormals(),Sn(o,t,i,7)},on=(n,e,t,i)=>Sn(new Hi(1,Bi<.85?6:Bi<1.2?8:12,Bi<.85?4:Bi<1.2?6:9).scale(e,n/2,e*.28).translate(0,n/2,0),t,i,1),Pt=n=>lg(n),Eh=Math.PI*2,yt=(n,e)=>Array.from({length:n},(t,i)=>e(i/n*Eh,i)).flat();function Ub(n){let e=[_n([[1.15,0],[.62,.22],[.42,.7],[.36,1.2],[.5,1.7],[0,1.8]],"#8A4B6B","#E08A7A")];e.push(...yt(5,s=>[kt([[Math.cos(s)*.3,.3,Math.sin(s)*.3],[Math.cos(s)*.9,.2,Math.sin(s)*.9],[Math.cos(s)*1.45,.02,Math.sin(s)*1.45]],.16,"#8A4B6B")]));let t=4+n*2,i=.75+n*.13;e.push(Z(ye(.95+n*.07,"#1F9E7A","#7BE39A",16),0,2.2,0,[1,.85,1])),e.push(...yt(t,(s,r)=>[Z(ye(.52+n*.03,r%2?"#2BB389":"#1B8F86",r%2?"#B6F27C":"#6FE0B0"),Math.cos(s)*i,1.95+r%3*.22,Math.sin(s)*i)])),e.push(...yt(3+n*2,s=>[Z(ye(.17,"#FF4D7E","#FFC2A8",8),Math.cos(s+.4)*(i+.5),2+Math.sin(s*3)*.35,Math.sin(s+.4)*(i+.5))]));for(let s=0;s<30+n*10;s++){let r=.95-1.5*(s+.5)/(30+n*10),a=Math.sqrt(1-r*r),l=s*2.4,o=i+.47+n*.02;e.push(Z(on(.26+s%3*.05,.12,["#17876F","#2BB389","#5FCB7A"][s%3],"#D8F77A"),Math.cos(l)*a*o,2.12+r*.92,Math.sin(l)*a*o,1,0,-l,-1.1-r*.4))}return e.push(...yt(10,s=>[kt([[Math.cos(s)*.62,.24,Math.sin(s)*.62],[Math.cos(s+.15)*.44,.8,Math.sin(s+.15)*.44],[Math.cos(s+.1)*.42,1.45,Math.sin(s+.1)*.42]],.045,"#5E2F4A","#C9786E",!1)]),...yt(5,(s,r)=>[Z(_n([[.05,0],[.06,.16],[.17,.17],[.13,.27],[0,.31]],"#FFE9C9",r%2?"#FFB45C":"#FF7A9C",10),Math.cos(s+.6)*1.18,.02,Math.sin(s+.6)*1.18,1+r%2*.4)])),n>1&&e.push(...yt(6,s=>[Z(on(1,.3,"#FF7A9C","#FFE1C4"),Math.cos(s)*.25,2.95,Math.sin(s)*.25,1,0,-s,-.95)]),Z(ye(.32,"#FFC83D","#FFF2A8"),0,3.08,0)),n>2&&e.push(...yt(4,s=>[kt([[Math.cos(s)*.7,2.3,Math.sin(s)*.7],[Math.cos(s)*1.7,2.9,Math.sin(s)*1.7],[Math.cos(s)*1.75,3.6,Math.sin(s)*1.75]],.13,"#1B8F86","#B6F27C"),Z(ye(.24,"#FFC83D","#FFF6C9"),Math.cos(s)*1.75,3.65,Math.sin(s)*1.75)])),n>3&&e.push(...yt(8,s=>[Z(on(1.35,.34,"#7C4DE0","#FF9BD2"),Math.cos(s)*.3,3.05,Math.sin(s)*.3,1,0,-s,-.5)]),Z(ye(.42,"#FFF2A8","#FFFFFF"),0,3.7,0)),Pt(e)}function bh(n,e,t,i,s,r){n.push(kt([[e*.3,0,t*.3],[e*.8,i*.5,t*.8],[e,i,t]],.1*s,"#1B8F6A","#7BE05A",!1)),n.push(Z(on(.7*s,.22*s,"#2BB36B","#B6F27C"),e*.55,i*.35,t*.55,1,0,r,1),Z(on(.7*s,.22*s,"#2BB36B","#B6F27C"),e*.55,i*.42,t*.55,1,0,r+2.6,1)),[...yt(9,l=>[Z(on(.78,.24,"#FF9F1C","#FFE45C"),Math.cos(l)*.22,0,Math.sin(l)*.22,1,0,-l,-1.25)]),Z(ye(.34,"#B5462E","#FF8A4C"),0,.08,0,[1,.55,1])].forEach(l=>n.push(Z(l,e,i,t,s,.35,r,0)))}function Bb(n){let e=[];return bh(e,0,0,1.5,1.05,0),n>1&&bh(e,.85,.35,1.05,.74,1.6),n>2&&(bh(e,-.75,.55,1.2,.78,4),bh(e,-.1,-.95,.85,.66,5.4)),Pt(e)}function Ob(n){let e=[],t=(i,s,r)=>{[_n([[.35,0],[.78,.25],[.92,.75],[.72,1.3],[.36,1.62],[.42,1.78],[.3,1.74],[.2,1.5]],"#E0487C","#FFB59E",16),Z(ye(.27,"#4A1740"),0,.72,.78,[1,1.15,.45]),Z(_n([[.27,-.05],[.36,0],[.27,.06]],"#FFE3C2"),0,.72,.83,[1,1,1.15],Math.PI/2),...yt(6,a=>[Z(on(.75,.28,"#159179","#8FEA8B"),Math.cos(a)*.55,.02,Math.sin(a)*.55,1,0,-a,-1.05)]),...yt(5,(a,l)=>[Z(ye(.1,"#FFE3C2","#FFF",6),Math.cos(a+.9)*.85,.8+l%2*.3,Math.sin(a+.9)*.85)])].forEach(a=>e.push(Z(a,i,0,s,r)))};return t(0,0,n>1?.95:1.05),n>1&&t(1,.5,.62),n>2&&t(-.95,.55,.68),Pt(e)}function zb(n){let e=[],t=1.7+n*.35;e.push(kt([[0,0,0],[.22,t*.33,.1],[-.16,t*.66,-.08],[0,t,0]],.4,"#126E72","#4FD0A5"));for(let i=0;i<7+n*3;i++){let s=i*2.4,r=.25+i/(7+n*3)*(t-.6);e.push(Z(gn(.09,.5,"#F6E7B8","#FFFFFF",6),Math.cos(s)*.2,r,Math.sin(s)*.2,1,0,-s,-1.1))}return e.push(...yt(5,i=>[Z(on(.62,.17,"#7C4DE0","#E59BFF"),Math.cos(i)*.12,t-.05,Math.sin(i)*.12,1,0,-i,-.65)]),Z(ye(.27+n*.04,"#C56BFF","#FFE3FF"),0,t+.25,0)),Pt(e)}var hn="#4A1E1C",Jt="#A8412A",Zi="#FF8A2B",Wn="#FFD45E",ug=(n,e,t,i)=>kt([[Math.cos(n)*e,0,Math.sin(n)*e],[Math.cos(n)*e*1.5,t*.5,Math.sin(n)*e*1.5],[Math.cos(n)*e*.55,t,Math.sin(n)*e*.55]],i,hn,Jt);function kb(n){let e=[_n([[1.5,0],[1.2,.35],[.6,.55],[.75,1],[.4,1.3]],hn,Jt,9),Z(ye(.8+n*.06,"#FF5A1F",Wn,14),0,1.75,0),...yt(5+n,t=>[ug(t,.95,2.5+n*.35,.27)])];return e.push(...yt(9,(t,i)=>[Z(ye(.34,hn,Jt,8),Math.cos(t)*1.02,.3+i%2*.16,Math.sin(t)*1.02,[.5,.9,1],0,-t,.5),Z(ye(.065,Wn,"#FFFFFF",6),Math.cos(t)*1.2,.42+i%2*.16,Math.sin(t)*1.2)]),...yt(7,t=>[kt([[Math.cos(t)*.84,1.45,Math.sin(t)*.84],[Math.cos(t+.25)*.9,1.8,Math.sin(t+.25)*.9],[Math.cos(t)*.6,2.35,Math.sin(t)*.6]],.05,Wn,"#FFFFFF",!1)])),n>1&&e.push(...yt(7,t=>[Z(gn(.16,.9,Jt,Zi,6),Math.cos(t)*1.25,.2,Math.sin(t)*1.25,1,0,-t,-.9)])),n>2&&e.push(...yt(4,t=>[ug(t+.4,1.4,2+n*.4,.2)])),Pt(e)}function Gb(n){let e=[],t=(i,s,r)=>{[_n([[.85,0],[.5,.35],[.34,1.1],[.62,1.7],[.5,1.72],[.25,1.3]],hn,Jt,9),Z(ye(.42,"#FF6A1F",Wn,9),0,1.6,0,[1,.4,1]),...yt(3,a=>[kt([[Math.cos(a)*.45,1,Math.sin(a)*.45],[Math.cos(a)*1.05,.8,Math.sin(a)*1.05],[Math.cos(a)*1.05,0,Math.sin(a)*1.05]],.12,Jt,hn,!1)])].forEach(a=>e.push(Z(a,i,0,s,r)))};return t(0,0,1),n>1&&t(1.05,.4,.65),n>2&&t(-.9,.65,.7),Pt(e)}function Vb(n){return Pt([_n([[.6,0],[1,.5],[.85,1.1],[.4,1.35],[0,1.4]],hn,Jt,9),...yt(3,e=>[Z(ye(.24,"#FF6A1F",Wn,8),Math.cos(e)*.82,.65,Math.sin(e)*.82,1)]),...yt(5+n*2,(e,t)=>[Z(gn(.17,.75+t%2*.35,Jt,Zi,6),Math.cos(e)*.55,1,Math.sin(e)*.55,1,0,-e,-.55)])])}function Hb(n){let e=1.9+n*.3;return Pt([_n([[.65,0],[.3,.4],[.2,1]],hn,Jt,8),kt([[0,.4,0],[.1,e*.7,0],[.55,e,0],[.95,e*.82,0]],.24,hn,Jt),Z(ye(.23,"#FF5A1F",Wn,9),.55,e*.74,0),...yt(4,t=>[Z(gn(.12,.7,Jt,Zi,6),Math.cos(t)*.4,.1,Math.sin(t)*.4,1,0,-t,-.8)])])}var yi={1:{corazon:Ub,flor:Bb,nido:Ob,espino:zb},2:{corazon:kb,flor:Gb,nido:Vb,espino:Hb}},Cl=(n,e,t)=>Fl(()=>$n(4,()=>uo(n,e,t))),fg=n=>Fl(()=>$n(6,()=>Xb(n)));function Wb(n){let e=[],t=i=>$n(0,i);if(n===1&&e.push(...$n(3,()=>[Z(ye(.47,"#6B4A3A","#D9A066",18),0,.5,-.08,[1.04,.88,.98]),...yt(8,(i,s)=>[Z(gn(.07,.2,"#FFE9B0","#FFFFFF",6),Math.cos(i)*.38,.66,Math.sin(i)*.36-.08,1,0,-i,-.9)]),Z(ye(.17,"#C98A4A","#FFE0A0",12),0,.93,-.08,[1,.5,1])])),n===2){for(let i of[-1,1])e.push(Z(on(.85,.16,"#1F9E7A","#F4FF9A"),i*.14,.72,-.12,1,-.95,0,-i*.3),Z(on(.5,.14,"#FFC83D","#FFF6C9"),i*.36,.35,-.2,1,-1.5,i*.5,-i*.7),Z(ye(.13,"#FFC83D","#FFE98A",8),i*.22,.06,.16,[.9,.55,1.9]));e.push(Z(on(.6,.13,"#FFC83D","#FFF6C9"),0,.5,-.38,1,-1.75))}if(n===3&&e.push(kt([[0,.4,.36],[0,.42,.56],[0,.47,.72]],.13,"#7C4DE0","#E59BFF",!1),Z(Sn(new os(.13,.045,8,14),"#C56BFF","#FFE3FF"),0,.475,.73,1,-.2),Z(ye(.2,"#7C4DE0","#E59BFF",12),.33,.3,.16),Z(ye(.2,"#7C4DE0","#E59BFF",12),-.33,.3,.16),...t(()=>[Z(ye(.075,"#B8FF5A","#F4FFD0",8),0,.48,.76)])),n===4&&$n(0,()=>{e.push(Z(gn(.2,.62,"#8A93A8","#F4F8FF",14),0,.42,.36,1,Math.PI/2));for(let i=0;i<3;i++)e.push(Z(Sn(new os(.17-i*.05,.028,6,14),"#5A6478","#C9D4E8"),0,.42,.46+i*.16,1,0,0,i));for(let i of[-1,1])e.push(Z(ye(.15,"#FFB03A","#FFE45C",10),i*.4,.28,.22));e.push(Z(ye(.3,"#FFB03A","#FFE98A",14),0,.72,-.02,[1.1,.5,1.1]))}),n===5){e.push(...yt(8,i=>[Z(on(.36,.12,"#FFFFFF","#FFD0E0"),Math.cos(i)*.1,.84,Math.sin(i)*.1-.02,1,0,-i,-1.05)]),Z(ye(.12,"#FFC83D","#FFF2A8",9),0,.9,-.02),Z(Sn(new as(.24,.08,.05),"#FF5E8E","#FF9BB8"),0,.3,.5),Z(Sn(new as(.08,.24,.05),"#FF5E8E","#FF9BB8"),0,.3,.5));for(let i of[-1,1])e.push(Z(on(.4,.16,"#8FEAC0","#F4FFF0"),i*.36,.42,-.05,1,0,0,-i*1.1))}return e}function uo(n,e,t=0){let i=[Z(ye(.42,"#17A088","#9CF08A",26),0,.42,0,[1,.92,1.08]),Z(ye(.3,"#FFE7C7","#FFF6E0",18),0,.3,.235,[.95,.78,.85])];for(let s of[-1,1])i.push(Z(ye(.135,"#FFFFFF","#FFFFFF",15),s*.16,.56,.33),Z(ye(.082,"#1B2540","#1B2540",14),s*.165,.57,.43),Z(ye(.03,"#FFFFFF","#FFFFFF",5),s*.165+.025,.605,.5),Z(ye(.06,"#FF8FA8","#FFB9B0",6),s*.27,.43,.36,[1,.7,.5]),Z(ye(.085,"#17A088","#7BE39A",6),s*.4,.33,.12,[.8,1.1,.8]),Z(ye(.05,"#0F8F7C","#2BB389",5),s*.22,.74,-.2,[1,.5,1]),Z(ye(.12,"#0F7F74","#0F7F74",7),s*.2,.07,.1,[1,.6,1.4]),Z(on(.5,.15,"#2BB36B","#D8F77A"),s*.1,.76,0,1,-.25,0,-s*.55));if(i.push(Z(ye(.055,"#7A2440","#B5405E",8),0,.44,.455,[1.4,.6,.5]),Z(ye(.05,"#0F8F7C","#2BB389",5),0,.8,-.12,[1,.5,1])),e.includes("caparazon")&&i.push(Z(ye(.42,"#7A3FA8","#E07AD0",12),0,.5,-.14,[1.08,.92,.95]),...yt(5,s=>[Z(ye(.075,"#FFD9F2","#FFF",6),Math.cos(s)*.28,.72+Math.sin(s)*.1,-.42+Math.abs(Math.cos(s))*.13)])),e.includes("alas"))for(let s of[-1,1])i.push(Z(on(.95,.3,"#5CD6FF","#EAFBFF"),s*.22,.55,-.2,1,-.5,s*.5,-s*1),Z(on(.6,.2,"#9B8CFF","#EAFBFF"),s*.22,.45,-.25,1,-.7,s*.5,-s*1.7));if(n>2&&i.push(...yt(6,s=>[Z(on(.3,.1,"#FF5E8E","#FFD0B0"),Math.cos(s)*.07,.82,Math.sin(s)*.07,1,0,-s,-1)]),Z(ye(.09,"#FFC83D","#FFF2A8",7),0,.87,0)),n>3)for(let s of[-1,1])i.push(Z(gn(.09,.5,"#FFF2C9","#FFFFFF",6),s*.3,.62,.1,1,.2,0,-s*.8),Z(ye(.16,"#FF8A5C","#FFC2A8",8),s*.42,.3,.2));return i.push(...Wb(t)),Pt(i)}function Xb(n){let e=[Z(ye(.36,hn,Jt,16),0,.45,0,[1,.85,1.1]),$n(0,()=>Z(ye(.2,"#FFFFFF","#FFFFFF",15),0,.5,.3)),Z(ye(.085,"#3A0D12","#3A0D12",12),0,.5,.47),Z(ye(.03,"#FFFFFF","#FFFFFF",5),.03,.54,.54),...[-.12,0,.12].map(t=>Z(gn(.03,.1,"#FFF0D0","#FFFFFF",4),t,.3,.36,1,Math.PI)),...[-1,1].map(t=>Z(ye(.05,Zi,Wn,5),t*.28,.52,-.12))];e.push(...yt(5+n,(t,i)=>[Z(gn(.1,.38+n*.05,Jt,Zi,5),Math.cos(t)*.2,.62,Math.sin(t)*.2-.08,1,0,-t,-.75)]));for(let t of[-1,1])for(let i of[-.2,.18])e.push(kt([[t*.2,.4,i],[t*.58,.5,i*1.4],[t*.62,0,i*1.7]],.07,Jt,hn));if(n>2)for(let t of[-1,1])e.push(kt([[t*.15,.5,.3],[t*.5,.6,.62],[t*.16,.55,.85]],.09,Jt,Wn));return Pt(e)}var jb=()=>Fl(()=>Pt([kt([[0,0,0],[.05,.3,0],[0,.6,0]],.08,"#8A4B6B","#C97B6E",!1),Z(ye(.32,"#1B9A7C","#A6F07C",14),0,.82,0,[1,1.1,1]),Z(ye(.21,"#25B08A","#C9F77F",10),.25,.62,.08),Z(ye(.2,"#1F9E7A","#B6F27C",10),-.22,.72,.1),Z(ye(.17,"#25B08A","#D8F77A",9),.05,.98,-.2),...[[.2,.92,.2],[-.12,.7,.3],[.33,.6,.2]].map(([n,e,t])=>Z(ye(.05,"#FF5E7E","#FFC2A8",5),n,e,t))])),Yb=()=>Pt([kt([[0,0,0],[.02,.2,0],[0,.42,0]],.035,"#2BB36B","#7BE05A",!1),...yt(5,n=>[Z(on(.25,.1,"#FFFFFF","#FFFFFF"),0,.42,0,1,0,-n,-1.2)]),Z(ye(.08,"#FFC83D","#FFF2A8",6),0,.45,0)]),qb=()=>$n(6,()=>Pt([Z(gn(.16,.95,hn,Zi,6),0,0,0,1,.1,0,.12),Z(gn(.11,.6,hn,Jt,6),.2,0,.1,1,.1,0,-.4),Z(gn(.09,.45,hn,Jt,6),-.15,0,-.1,1,-.4,0,.4)])),Zb=()=>Pt([Z(ye(.28,"#8E86B8","#D6CFF0",8),0,.1,0,[1.2,.7,1]),Z(ye(.17,"#7C74A8","#C9C1E8",7),.3,.06,.1,[1,.8,1.1])]),Th=()=>Pt([[0,0,0,.8],[.85,-.1,.1,.6],[-.8,-.12,-.05,.55],[.25,-.05,.6,.42],[.35,.4,-.1,.52],[-.4,.32,.12,.5],[1.35,-.2,-.05,.36],[-1.3,-.22,.05,.34],[-.35,-.1,.5,.4]].map(([n,e,t,i])=>Z(ye(i,"#D3E4FA","#FFFFFF",11),n,e,t))),$f=()=>{let n=[],e=[];for(let i=0;i<5;i++){let s=i*1.26,r=Math.cos(s)*.05,a=Math.sin(s)*.05,l=.2+i%3*.05,o=Math.cos(s)*.1,c=Math.sin(s)*.1,u=.042,d=[r-u*Math.sin(s),0,a+u*Math.cos(s)],f=[r+u*Math.sin(s),0,a-u*Math.cos(s)],g=[r+o,l,a+c],x=[.74,.78,.7],A=[1.12,1.12,1];n.push(...d,...f,...g,...f,...d,...g),e.push(...x,...x,...A,...x,...x,...A)}let t=new In;return t.setAttribute("position",new Mn(new Float32Array(n),3)),t.setAttribute("color",new Mn(new Float32Array(e),3)),t.setAttribute("normal",new Mn(new Float32Array(n.map((i,s)=>s%3===1?1:0)),3)),t},Kf=()=>Sn(new Yo(.13,1).scale(1,.5,1),"#D9BE98","#FFF8E6"),Qf=()=>{let n=t=>Array.from({length:73},(i,s)=>{let r=s/72*Eh,a=1.32+Math.cos(r*18+t)*.055;return Tl(Math.cos(r)*a,Math.sin(r*18+t)*.055,Math.sin(r)*a)}),e=(t,i)=>Sn(new yr(new $s(n(t),!0),150,.062,6,!0),i,"#FFFFFF");return Pt([e(0,"#D8D8D8"),e(Math.PI,"#A8A8A8"),...yt(9,(t,i)=>[Z(on(.24,.08,"#B0B0B0","#FFFFFF"),Math.cos(t)*1.36,.02,Math.sin(t)*1.36,1,0,-t+(i%2?.6:-.6),-1.05)])])},pg=(n,e)=>[[0,0,1],[1,.45,.62],[-.92,.55,.66]].slice(0,n).flatMap(([t,i,s])=>e().map(r=>Z(r,t,0,i,s))),sr=(n,e,t,i,s,r,a,l=0,o=0)=>yt(n,c=>[Z(on(t,i,s,r),Math.cos(c+o)*e,l,Math.sin(c+o)*e,1,0,-(c+o),-a)]);function Jb(n){let e=1.35+n*.2,t=[_n([[.95,0],[.5,.25],[.4,e*.6],[.52,e],[0,e+.1]],"#6B4A3A","#B98A5E"),...yt(5,i=>[kt([[Math.cos(i)*.3,.25,Math.sin(i)*.3],[Math.cos(i)*1.05,.02,Math.sin(i)*1.05]],.15,"#6B4A3A")]),Z(ye(.8+n*.08,"#2F7D3C","#9ED45A"),0,e+.5,0,[1.15,.72,1.15])];return t.push(...yt(3+n*2,(i,s)=>[Z(ye(.42+n*.03,s%2?"#3E9A45":"#2A7A4A","#B4E06A"),Math.cos(i)*.72,e+.42+s%2*.22,Math.sin(i)*.72)])),t.push(...yt(2+n,i=>[Z(ye(.42,"#C98A4A","#FFE0A0",12),Math.cos(i+.4)*1.02,.62,Math.sin(i+.4)*1.02,[.26,1.15,.9],0,-(i+.4),0),Z(ye(.13,"#FFF2C9","#FFFFFF",7),Math.cos(i+.4)*1.13,.68,Math.sin(i+.4)*1.13)])),Pt(t)}function $b(n){return Pt(pg(n,()=>[_n([[.34,0],[.24,.4],[.2,1],[.26,1.25],[0,1.3]],"#FFE9C9","#FFF9EA"),_n([[.02,1.95],[.55,1.78],[.95,1.38],[1.02,1.12],[.8,1.16],[.22,1.24],[0,1.24]].reverse(),"#FFD9B0","#E5486B",20),...yt(7,(e,t)=>[Z(ye(.13+t%3*.03,"#FFF6E0","#FFFFFF",8),Math.cos(e)*(.5+t%2*.25),1.76-t%2*.24,Math.sin(e)*(.5+t%2*.25),[1,.55,1])]),...yt(4,e=>[Z(ye(.15,"#9CF08A","#EFFFD0",8),Math.cos(e)*.62,.16,Math.sin(e)*.62)])]))}function Kb(n){let e=[];for(let t=0;t<4+n*2;t++){let i=t*2.4,s=1.1+t%3*.18+n*.08,r=1+t%2*.5+n*.08,a=[[0,.1,0],[Math.cos(i)*s*.45,r,Math.sin(i)*s*.45],[Math.cos(i)*s,r*.72,Math.sin(i)*s]];e.push(kt(a,.07,"#3C8FB8","#BFF4FF"));for(let l of[-1,1])for(let o of[.35,.55,.75,.92]){let c=Math.cos(i)*s*o,u=Math.sin(i)*s*o,d=r*(o<.5?o*1.9:1.02-(o-.5)*.5);e.push(Z(on(.42*(1.2-o*.75),.085,"#3FA6D0","#EFFFFF"),c,d,u,1,0,-i+l*1.1,-1.5))}}return e.push(...yt(4+n,t=>[Z(Sn(new Zr(.2),"#8FE3FF","#FFFFFF"),Math.cos(t)*.45,.55+n*.08,Math.sin(t)*.45,[.7,1.8,.7])]),Z(Sn(new Zr(.3+n*.04),"#A8EFFF","#FFFFFF"),0,1.55+n*.1,0,[.8,1.7,.8])),Pt(e)}function Qb(n){let e=[Z(ye(.72,"#4C8F3B","#A9D95B"),0,.5,0,[1.1,.72,1.1]),...sr(6,.55,.85,.3,"#2E7A43","#9EE06A",1.15),kt([[0,.6,-.1],[-.25,1.4,-.35],[.05,2.15,-.1],[.62,2.35,.25]],.24,"#4C8F3B","#C2EC6B",!1)];e.push(Z(_n([[.1,0],[.42,.15],[.55,.55],[.48,.62],[.3,.3],[0,.22]],"#B4532E","#FFB45C",14),.62,2.2,.25,1,.2,0,-.5),Z(ye(.36+n*.03,"#7A3FA8","#F08AD8",12),.85,2.62,.32));for(let t=0;t<n*2;t++){let i=.6+t*.95;e.push(Z(ye(.22+n*.02,"#7A3FA8","#F08AD8",10),Math.cos(i)*1.05,.24,Math.sin(i)*1.05))}return Pt(e)}function eS(n){let e=[_n([[.7,0],[.38,.2],[.28,.5],[0,.55]],"#2E7A43","#6BC45A")];for(let t=0;t<2+n;t++){let i=t/(2+n)*Eh,s=[];for(let a=0;a<=8;a++){let l=i+a*.75,o=.62-a*.045;s.push([Math.cos(l)*o,.1+a*(.22+n*.03),Math.sin(l)*o])}e.push(kt(s,.13,"#1E8F5E","#D8F77A"));for(let a of[2,4,6])e.push(Z(on(.6,.22,"#22A06B","#E6FF8F"),...s[a],1,0,-(i+a*.75),-.9));let r=s[8];e.push(Z(ye(.15,"#FF8A2B","#FFE45C",8),...r))}return e.push(Z(on(.95,.3,"#5CD6FF","#EAFBFF"),.1,2+n*.25,0,1,0,0,-.8),Z(on(.95,.3,"#5CD6FF","#EAFBFF"),-.1,2+n*.25,0,1,0,0,.8)),Pt(e)}function tS(n){let e=[_n([[1.05,0],[.85,.3],[.5,.85],[.42,1.05],[.3,.9]],"#4B3A45","#8A6470",12),Z(ye(.36,"#FF6A1F","#FFE45C",10),0,.95,0,[1,.5,1]),...yt(4,t=>[kt([[Math.cos(t)*.4,.95,Math.sin(t)*.4],[Math.cos(t)*.72,.55,Math.sin(t)*.72],[Math.cos(t)*1.02,.06,Math.sin(t)*1.02]],.09,"#FF7A1F","#FFD45E",!1)])];return e.push(kt([[0,.9,0],[.08,1.35,0],[0,1.75,0]],.13,"#B5342E","#FF8A4C",!1),...sr(7+n,.1,.75+n*.08,.24,"#E2402B","#FFD45E",.85,1.72),...sr(6,.06,.55+n*.06,.18,"#FF8A2B","#FFF2A8",.35,1.8),Z(ye(.2,"#FFE45C","#FFFFFF",10),0,1.95+n*.05,0)),n>1&&e.push(...yt(n+1,t=>[Z(ye(.24,"#3A2B35","#7A5560",8),Math.cos(t+1)*1.1,.14,Math.sin(t+1)*1.1),Z(ye(.1,"#FF8A2B","#FFE45C",6),Math.cos(t+1)*1.1,.36,Math.sin(t+1)*1.1)])),Pt(e)}function nS(n){let e=[...sr(8,.5,.95,.42,"#148F7C","#8FEAC0",1.42,.06),kt([[0,0,0],[0,.5,0],[0,.85,0]],.16,"#148F7C","#7BE05A",!1)];for(let t=0;t<2+n;t++)e.push(...sr(9-t,.16,1.05-t*.13,.27,["#F08A0C","#FFA51E","#FFC02E","#FFD648","#FFE98A"][t],["#FFC93E","#FFD85A","#FFE680","#FFF0A8","#FFFBE0"][t],1.12-t*.24,.85+t*.05,t*.35));return e.push(Z(ye(.24+n*.03,"#FF8A4C","#FFF2A8",12),0,1.15+n*.06,0)),e.push(...yt(n*2,t=>[Z(ye(.13,"#FFC83D","#FFF6C9",8),Math.cos(t+.3)*1.15,.55+Math.sin(t*2)*.15,Math.sin(t+.3)*1.15)])),Pt(e)}function iS(n){let e=[...sr(7,.35,.85,.3,"#1F7F4C","#8FE06A",1.2)],t=(i,s,r,a,l)=>{let o=[Z(_n([[0,-.5],[.4,-.42],[.62,-.12],[.6,.02],[.45,-.08],[0,-.3]],"#2BA05A","#B4EC6A",16),0,0,0),Z(_n([[0,.55],[.4,.46],[.62,.2],[.6,.06],[.45,.16],[0,.36]].reverse(),"#D8325E","#FF8AA8",16),-.12,.16,0,1,0,0,.5),...yt(9,c=>Math.cos(c)>-.6?[Z(gn(.07,.26,"#FFFFFF","#FFF6E0",6),Math.cos(c)*.55,-.02,Math.sin(c)*.55)]:[]),Z(on(.75,.16,"#FF5E8E","#FFC2D8"),.1,-.05,0,1,0,0,-1.35)];e.push(kt([[0,0,0],[i*.3-.3,r*.5,s*.5],[i,r-.35*a,s]],.16*a,"#1F7F4C","#8FE06A",!1)),o.forEach(c=>e.push(Z(c,i,r,s,a,0,l,0)))};return t(0,0,1.7+n*.1,.95+n*.05,-.9),n>1&&t(.8,.5,1.05,.6,-.3),n>2&&t(-.8,.5,1.15,.62,-2.4),Pt(e)}function sS(n){return Pt(pg(n,()=>[Z(ye(.8,"#1E7F55","#8FE07A",20),0,.82,0,[1,1.08,1]),...Array.from({length:26},(e,t)=>{let i=1-2*(t+.5)/26,s=Math.sqrt(1-i*i),r=t*2.4;return i<-.65?null:Z(gn(.05,.3,"#FFF2C9","#FF7A33",5),Math.cos(r)*s*.78,.82+i*.84,Math.sin(r)*s*.78,1,0,-r,-Math.acos(i))}).filter(Boolean),kt([[0,1.6,0],[.1,1.85,0],[.3,1.98,0]],.06,"#7A5236","#C99A5E",!1),Z(ye(.15,"#FF6A1F","#FFF2A8",8),.33,2.02,0),...sr(6,.06,.32,.12,"#FF5E8E","#FFD0B0",.95,1.62)]))}function rS(n){let e=t=>{let i=[kt([[0,0,0],[.08,.8,.04],[0,1.65,0]],.08,"#3E9A45","#B4E06A",!1),...sr(6,.12,.85,.2,"#2E8F4A","#A5E86A",1.2),Z(ye(.2,"#C99A5E","#FFE9B0",10),0,1.7,0)];for(let s=0;s<34;s++){let r=1-2*(s+.5)/34,a=Math.sqrt(1-r*r),l=s*2.4;i.push(Z(gn(.02,t*.9,"#FFFFFF","#FFFFFF",4),0,1.7,0,1,0,-l,-Math.acos(r)),Z(ye(.085,"#E8F6FF","#FFFFFF",6),Math.cos(l)*a*t,1.7+r*t,Math.sin(l)*a*t))}return i};return Pt([...e(.72),...n>1?e(.6).map(t=>Z(t,1,0,.4,.62)):[],...n>2?e(.6).map(t=>Z(t,-.9,0,.5,.68)):[]])}function aS(n){let e=(r,a,l,o)=>Sn(El(new _r(a,a*.8,r,6).translate(0,r/2,0)).toNonIndexed(),l,o),t=(r,a,l,o)=>Sn(new Js(a,r,6).translate(0,r/2,0),l,o),i=(r,a,l,o,c,u)=>[Z(e(l,o,"#7A4DE0","#8FD8FF"),r,0,a,1,c,0,u),Z(t(o*1.5,o,"#8FD8FF","#FFFFFF").translate(0,l,0),r,0,a,1,c,0,u)],s=[...i(0,0,1.6+n*.15,.36,0,0),...yt(4+n,(r,a)=>i(Math.cos(r)*.45,Math.sin(r)*.45,.75+a%3*.28,.2,Math.sin(r)*.42,-Math.cos(r)*.42)),...sr(7,.6,.7,.24,"#159179","#B6F27C",1.2)];return Pt(s)}function oS(n){let e=[_n([[1.2,0],[.6,.3],[.46,1],[.62,1.6],[0,1.7]],"#7A4A2E","#D9A066"),Z(ye(.2,"#4A1740"),.16,.85,.48,[.8,1.2,.4]),Z(ye(.2,"#4A1740"),-.2,.85,.47,[.8,1.2,.4]),...yt(5,t=>[kt([[Math.cos(t)*.35,1.2,Math.sin(t)*.35],[Math.cos(t)*1.05,1.6,Math.sin(t)*1.05],[Math.cos(t)*1.3,2.2,Math.sin(t)*1.3]],.15,"#7A4A2E","#C99A5E")])];return e.push(Z(ye(1,"#D85A8E","#FFD0E0"),0,2.4,0,[1.05,.8,1.05]),...yt(6+n*2,(t,i)=>[Z(ye(.46,i%2?"#F07AA8":"#E0608F","#FFE3EC"),Math.cos(t)*(.95+n*.05),2.2+i%3*.24,Math.sin(t)*(.95+n*.05))]),...yt(3+n*2,t=>[Z(ye(.17,"#FFC83D","#FFF6C9",8),Math.cos(t)*1.35,1.75+Math.sin(t*3)*.2,Math.sin(t)*1.35)])),Pt(e)}Object.assign(yi[1],{roble:Jb,hongo:$b,helecho:Kb,catapulta:Qb,liana:eS,magma:tS,loto:nS,carnivora:iS,bomba:sS,diente:rS,prisma:aS,madre:oS});var mg=(n,e)=>{let t=n.attributes.color,i=new ut;for(let s=0;s<t.count;s++)i.setRGB(t.getX(s),t.getY(s),t.getZ(s)),e(i),t.setXYZ(s,i.r,i.g,i.b);return n},lS=[hn,"#8A3422",Jt,Zi,Wn].map(n=>new ut(n)),Ah=n=>n.map(e=>new ut(e)),cS={4:Ah(["#4A1238","#8E1F5E","#D6337F","#FF7FB0","#FFD0E2"]),6:Ah(["#4A3A08","#8A6A0E","#D9A514","#FFD84A","#FFF3B8"])},co=(n,e)=>mg(n,t=>{let i=cS[e]||lS,s=Math.min(.999,Math.sqrt(.3*t.r+.55*t.g+.15*t.b))*4,r=Math.floor(s);t.copy(i[r]).lerp(i[Math.min(4,r+1)],s-r)}),uS={3:Ah(["#1746B8","#A6E6FF"]),5:Ah(["#5A22B0","#DCB8FF"])},wh=(n,e=3)=>mg(n,t=>{let i=uS[e];t.g>t.r*1.05&&t.g>t.b*.7&&t.copy(i[0]).lerp(i[1],Math.min(1,Math.pow(.25*t.r+.65*t.g+.1*t.b,.55)*1.1))}),ep=(n,e,t)=>n===3||n===5?wh(yi[1][e](t),n):n>3?co(yi[2][e]?$n(6,()=>yi[2][e](t)):$n(6,()=>yi[1][e](t)),n):yi[n][e]?n===2?$n(6,()=>yi[2][e](t)):yi[n][e](t):co($n(6,()=>yi[1][e](t))),tp=(n,e,t,i,s=0)=>n===1?Cl(e,t,s):n===3||n===5?wh(Cl(e,t,s),n):i||s||n>3?co(Fl(()=>$n(6,()=>uo(e,t,s))),n):fg(e);function hS(n,e){let t=[],r=()=>{for(let o=0;o<26;o++){let c=o/26*Eh,u=.55+n*.16+o%2*.08;n===1?t.push(Z(_n([[.17,0],[.15,u*.8],[0,u+.16]],"#7A4A2E","#E0B070",8),Math.cos(c)*1.62,0,Math.sin(c)*1.62,1,0,o)):(t.push(...[0,1,2].slice(0,n).map(d=>Z(Sn(new as(.4,.27,.28,2,2,2),["#7F8AA0","#949FB5","#6E7890"][(o+d)%3],"#E4EAF5"),Math.cos(c+d%2*.12)*1.62,.14+d*.27,Math.sin(c+d%2*.12)*1.62,1,0,-c-d%2*.12+Math.PI/2))),o%2&&t.push(Z(Sn(new as(.22,.2,.28),"#A9B4C9","#F4F8FF"),Math.cos(c)*1.62,.1+n*.27,Math.sin(c)*1.62,1,0,-c+Math.PI/2)),n===3&&t.push(Z(gn(.075,.42,"#C2480F","#FFD45E",6),Math.cos(c)*1.7600000000000002,.34,Math.sin(c)*1.7600000000000002,1,0,-c,-1.2)))}if(n===1)for(let o of[.24,.5])t.push(Z(Sn(new os(1.62,.045,6,48).rotateX(Math.PI/2),"#C99A5E","#FFE0A0"),0,o,0))},a=e%2===0;a?$n(6,r):r();let l=Pt(t);return a?co(l,e):l}function dS(n,e){let t=[],i=()=>yt(n,a=>{let l=a+.9,o=Math.cos(l)*1.68,c=Math.sin(l)*1.68;return t.push(Z(_n([[.34,0],[.24,.2],[.2,.95],[.32,1.15],[.34,1.32],[.24,1.28],[0,1.2]],"#7F8AA0","#EEF3FB",14),o,0,c),...yt(6,u=>[Z(on(.42,.15,"#7C4DE0","#E59BFF"),o+Math.cos(u)*.07,1.3,c+Math.sin(u)*.07,1,0,-u,-.7)]),Z($n(0,()=>ye(.16,"#FFE45C","#FFFFFF",10)),o,1.52,c)),[]}),s=e%2===0;s?$n(6,i):i();let r=Pt(t);return s?co(r,e):e>1?wh(r,e):r}var _i=n=>()=>Fl(n),Sh=(n,e,t)=>kt([[0,0,0],[.04,n*.5,0],[0,n,0]],.08,e,t,!1),np={pino:_i(()=>Pt([Sh(.4,"#7A4A3A","#A56B4E"),...[0,1,2].map(n=>Z(gn(.42-n*.1,.5,"#2E7A5E","#F4FCFF",7),0,.28+n*.27,0))])),hielo:_i(()=>Pt([[0,0,.9,0],[.2,.1,.6,-.35],[-.18,-.08,.5,.4]].map(([n,e,t,i])=>Z(Sn(new Js(.15,t,5).translate(0,t/2,0),"#6FC6EE","#FFFFFF"),n,0,e,1,0,0,i)))),seco:_i(()=>Pt([Sh(.85,"#3A2430","#6B4450"),...[[.3,.75,.5],[-.3,.95,-.4],[.1,1.1,.1]].map(([n,e,t])=>kt([[0,.45,0],[n*.6,e*.75,t*.4],[n,e,t*.6]],.05,"#4A2E3A","#8A5A5E")),Z(ye(.07,"#FF8A2B","#FFE45C",6),.3,.77,.3)])),brasa:_i(()=>Pt([Z(ye(.28,"#2E1E28","#6B4450",7),0,.1,0,[1.2,.7,1]),Z(ye(.13,"#FF6A1F","#FFD45E",6),.06,.26,.06),Z(ye(.16,"#3A2430","#7A5058",7),.3,.06,.1)])),cactus:_i(()=>Pt([Z(ye(.2,"#2E8F5E","#A5E07A",9),0,.45,0,[1,2.3,1]),kt([[.12,.4,0],[.42,.42,0],[.44,.8,0]],.1,"#2E8F5E","#A5E07A",!1),kt([[-.12,.55,0],[-.36,.58,0],[-.38,.86,0]],.09,"#2E8F5E","#A5E07A",!1),Z(ye(.09,"#FF5E8E","#FFD0B0",6),0,.92,0)])),arenisca:_i(()=>Pt([Z(ye(.32,"#B5743E","#FFD79A",7),0,.1,0,[1.3,.55,.9]),Z(ye(.2,"#C98A4E","#FFE3B0",7),.02,.32,0,[1.2,.55,.9])])),volcan:_i(()=>Pt([_n([[.55,0],[.36,.3],[.18,.66],[.12,.56]],"#33202A","#7A4A4E",9),Z(ye(.13,"#FF6A1F","#FFE45C",7),0,.6,0,[1,.6,1]),kt([[.13,.6,0],[.3,.34,.04],[.5,.03,.05]],.05,"#FF7A1F","#FFD45E",!1)])),seta:_i(()=>Pt([Sh(.6,"#E8DCC0","#FFF9EA"),Z(ye(.36,"#6B3FA8","#D88AF0",12),0,.62,0,[1,.6,1]),Z(ye(.07,"#C9FF7A","#F4FFD0",6),.16,.8,.12),Z(ye(.06,"#C9FF7A","#F4FFD0",6),-.14,.8,.14),Z(ye(.18,"#8A5AC0","#E8A0FF",8),.34,.22,0,[1,.6,1])])),bulbo:_i(()=>Pt([Z(ye(.2,"#5E9A2E","#D8F77A",9),0,.16,0),Z(ye(.13,"#7AB53E","#E8FF9A",8),.25,.1,.08),Z(ye(.09,"#5E9A2E","#D8F77A",7),-.2,.08,.1)])),crater:_i(()=>Pt([Sn(new os(.34,.12,6,12).rotateX(Math.PI/2),"#5E5470","#B8AECB"),Z(ye(.2,"#8A5AC0","#FFB0E0",7),0,.02,0,[1.2,.5,1.2])])),meteoro:_i(()=>Pt([Z(ye(.3,"#4E4458","#A89AB8",6),0,.2,0,[1.1,.9,1]),Z(ye(.12,"#FF8A2B","#FFE45C",6),.14,.32,.14)])),pluma:_i(()=>Pt([Sh(.75,"#A5743E","#E0B070"),...[0,1,2,3,4].map(n=>Z(on(.6,.13,"#4FC08A","#F0FFB0"),0,.7,0,1,0,n*.25-.5,-.9-n*.12))])),cristal:_i(()=>Pt([[0,0,.95,0,"#B06AF0"],[.2,.08,.6,-.45,"#5EC8FF"],[-.2,-.05,.55,.5,"#FF8AD8"]].map(([n,e,t,i,s])=>Z(Sn(new Zr(.18).scale(1,t*2.6,1).translate(0,t*.42,0),s,"#FFFFFF"),n,0,e,1,0,0,i)))),farol:_i(()=>Pt([kt([[0,0,0],[.05,.6,0],[.3,.85,0],[.4,.7,0]],.05,"#2E3A6B","#6B7AC0",!1),Z(ye(.15,"#8FF0FF","#FFFFFF",9),.41,.58,0,[1,1.2,1])]))},Ch=()=>{let n=Sn(new Ks(1,1),"#5E5068","#C9B8D0"),e=n.attributes.position;for(let t=0;t<e.count;t++){let i=.82+.3*Math.abs(Math.sin(e.getX(t)*5+e.getY(t)*7+e.getZ(t)*3));e.setXYZ(t,e.getX(t)*i,e.getY(t)*i,e.getZ(t)*i)}return n.computeVertexNormals(),n},qi=(n,e,t,i,s="#FFD45E")=>[$n(0,()=>Z(ye(i,"#FFFFFF","#FFFFFF",14),n,e,t)),Z(ye(i*.55,s,"#FFFFFF",10),n,e,t+i*.62),Z(ye(i*.3,"#2A0A0E","#2A0A0E",8),n,e,t+i*.98)],hg=(n,e,t,i,s=.13)=>kt([[n*.6,i,e],[n*t*.75,i*1.5,e*1.35],[n*t,0,e*1.6]],s,Jt,hn),fS=[()=>{let n=[Z(ye(1.15,"#7A2E22","#D9622F",22),0,1.25,-.15,[1.05,.82,1.2]),Z(kt([[0,0,-1.35],[0,.98,-.2],[0,.35,1.05]],.05,"#2A0F12","#2A0F12",!1),0,1.25,0),Z(ye(.62,hn,Jt,16),0,1.05,1.15,[1.1,.85,.9]),kt([[0,1.3,1.45],[0,2,2.05],[0,2.75,1.85]],.26,hn,Zi),...qi(-.36,1.25,1.55,.17),...qi(.36,1.25,1.55,.17)];for(let e of[-1,1]){for(let t of[-.75,.05,.8])n.push(hg(e,t,1.75,.85,.17));n.push(kt([[e*.3,.85,1.6],[e*.7,.75,2],[e*.2,.7,2.25]],.1,Jt,Wn));for(let t=0;t<4;t++)n.push(Z(ye(.17,"#FF8A2B",Wn,9),e*(.35+t%2*.4),2.05-t%2*.22,-.95+t*.42,[1,.5,1]))}return n},()=>{let n=[Z(ye(1.05,hn,"#C2480F",20),0,1.15,-.95,[1,.92,1.35]),Z(ye(.6,hn,Jt,16),0,1.5,.35),Z(ye(.5,"#5E2320",Zi,16),0,2.15,.75,[1,.9,.95]),...qi(-.24,2.25,1.12,.16),...qi(.24,2.25,1.12,.16),...yt(7,(e,t)=>[Z(gn(.1,.55+t%2*.2,Wn,"#FFFFFF",6),Math.cos(e)*.3,2.5,.7+Math.sin(e)*.3,1,0,-e,-.3)])];for(let e=0;e<3;e++)n.push(...yt(9,(t,i)=>[Z(ye(.17,"#FF6A1F",Wn,9),Math.cos(t)*(.98-e*.16),1.15+Math.sin(t)*(.9-e*.16),-.75-e*.45)]));for(let e of[-1,1]){for(let t of[0,.35,.7])n.push(hg(e,t,1.4,1.15,.1));n.push(Z(on(2.1,.5,"#FFB45C","#FFF2C9"),e*.3,1.85,.1,1,-1.1,0,-e*.85),kt([[e*.15,2.5,.95],[e*.45,3.1,1.3],[e*.75,3,1.7]],.06,Jt,Wn,!1))}return n},()=>{let n=[],e=r=>{let a=r/9;return[Math.sin(a*5)*.45,.3+Math.sin(a*Math.PI*.62)*2.7,-1.5+a*2.6]};for(let r=0;r<10;r++){let[a,l,o]=e(r),c=.5+Math.sin(r/9*2.6)*.28;n.push(Z(ye(c,r%2?"#7A2E22":hn,r%2?Zi:Jt,14),a,l,o,[1,.85,1]),...yt(6,u=>[Z(gn(.07,.28,Wn,"#FFF",5),a+Math.cos(u)*c*.9,l+Math.sin(u)*c*.75,o,1,0,0,u-Math.PI/2)]))}let[t,i,s]=e(9);return n.push(Z(gn(.62,1.5,"#8A93A8","#F2F6FF",9),t,i-.1,s+.3,1,1.35),...[0,1,2,3].map(r=>Z(_n([[.56-r*.13,0],[.66-r*.13,.06],[.54-r*.13,.12]],"#5E667A","#D6DEEE",12),t,i-.08+r*.06,s+.42+r*.27,1,1.35)),...qi(t-.42,i+.42,s+.15,.18),...qi(t+.42,i+.42,s+.15,.18),...yt(9,(r,a)=>[Z(ye(.3,"#6B4A3A","#C98A5E",7),Math.cos(r)*1.1,.08,-1.4+Math.sin(r)*.8,[1,.7,1])])),n},()=>{let n="#3E6FB8",e="#CFF4FF",t=[Z(Sn(new Ks(1,1),"#5A3FA8","#9AE4FF"),0,1.55,-.75,[1.05,.9,1.2]),Z(ye(.58,hn,Jt,14),0,1.3,.55),...qi(-.22,1.5,1,.17,"#7CF0FF"),...qi(.22,1.5,1,.17,"#7CF0FF"),...qi(-.45,1.72,.82,.1,"#7CF0FF"),...qi(.45,1.72,.82,.1,"#7CF0FF")];t.push(...yt(7,(i,s)=>[Z(gn(.2,.95+s%3*.3,n,e,5),Math.cos(i)*.55,2.1,-.75+Math.sin(i)*.55,1,0,-i,-.5)]),Z(gn(.26,1.5,n,"#FFFFFF",5),0,2.2,-.75));for(let i of[-1,1]){for(let[s,r]of[[-.9,2],[-.25,2.25],[.35,2.25],[.9,1.9]])t.push(kt([[i*.4,1.3,s*.4],[i*r*.55,2.35,s],[i*r*.85,1.2,s*1.45],[i*r,0,s*1.7]],.11,"#5A3FA8",e));t.push(Z(gn(.09,.42,Wn,"#FFFFFF",6),i*.17,1.05,1.02,1,Math.PI))}return t},()=>{let n=[_n([[.95,.7],[1.25,1.5],[1.35,2.3],[.95,2.95],[0,3.05]],hn,Jt,11),Z(ye(.52,"#FF5A1F","#FFF2A8",16),0,2,1.05,[1,1,.6]),Z(_n([[.5,-.06],[.66,0],[.5,.1]],"#8A93A8","#E4EAF5",14),0,2,1.12,1,Math.PI/2),Z(ye(.55,hn,Jt,14),0,3.25,.35,[1.15,.8,1]),...qi(-.25,3.35,.78,.15),...qi(.25,3.35,.78,.15),...yt(6,(e,t)=>[kt([[Math.cos(e)*1.05,1.15,Math.sin(e)*1.05],[Math.cos(e+.2)*1.38,1.8,Math.sin(e+.2)*1.38],[Math.cos(e)*1.1,2.7,Math.sin(e)*1.1]],.07,"#FF6A1F",Wn,!1)])];for(let e of[-1,1])n.push(Z(ye(.62,Jt,Zi,12),e*1.5,2.65,0,[1,.85,1]),kt([[e*1.5,2.5,0],[e*2.05,1.7,.35],[e*1.8,.75,.9]],.4,hn,Jt,!1),Z(ye(.52,hn,"#C2480F",12),e*1.8,.7,.95),...[-.25,0,.25].map(t=>Z(gn(.1,.4,Wn,"#FFF",5),e*1.8+t,.75,1.35,1,1.4)),Z(_n([[.62,0],[.55,.3],[.42,.9]],hn,Jt,9),e*.55,0,0),...[0,1,2].map(t=>Z(gn(.2,.8-t*.12,Jt,Zi,6),e*(1.25+t*.28),3-t*.12,-.15,1,-.2,0,-e*(.25+t*.25))),kt([[e*.3,3.6,.3],[e*.8,4.1,.2],[e*.65,4.6,.45]],.15,hn,Wn));return n}],ip=n=>$n(6,()=>Pt(fS[n]()));var en=8,fo=Math.PI*2,pS={coop:10.5,dos:11.3,tres:13.9},Il=[{cielo:["#8FE9D2","#1D7F97"],suelo:"#C9B6E4",vivo:["#4CC97A","#B9EE6B"],agua:"#36B6D9",luz:"#FFF1D0",deco:["canto","arbolito"]},{cielo:["#9FC6DC","#2E4F73"],suelo:"#9FB0C9",vivo:["#2FB58A","#A5EE8E"],agua:"#3F86D8",luz:"#DCEBFF",deco:["canto","arbolito"],aire:["lluvia","#DFF3FF",1.5,5]},{cielo:["#FFB46B","#A62A2E"],suelo:"#B87A66",vivo:["#4CBF6E","#D2EE62"],agua:"#F0672E",luz:"#FFD9A8",deco:["brasa","seco"],aire:["sube","#FFC24A",.35,7]},{cielo:["#EAF9FF","#5E9FD6"],suelo:"#E9F3FB",vivo:["#36B79A","#B4F0B0"],agua:"#7FD0F2",luz:"#F4FBFF",deco:["hielo","pino"],aire:["nieve","#FFFFFF",.22,8]},{cielo:["#6F68BE","#17133C"],suelo:"#8583B5",vivo:["#2FC4A0","#92F0A0"],agua:"#4668D8",luz:"#E3E0FF",deco:["canto","arbolito"],aire:["lluvia","#B9B4F5",1.9,4]},{cielo:["#FFE3A3","#D0863A"],suelo:"#EFC487",vivo:["#57B96A","#D2EE62"],agua:"#2FB5B0",luz:"#FFF0C0",deco:["arenisca","cactus"],aire:["arena","#FFE0A0",.8,5]},{cielo:["#FF8A5E","#4A1420"],suelo:"#5E4650",vivo:["#3FB56E","#C2F070"],agua:"#FF5A1F",brilla:"#C23A0A",luz:"#FFC9A0",deco:["brasa","volcan"],aire:["sube","#FF9A3A",.5,8]},{cielo:["#C9E88A","#3F6B3A"],suelo:"#9C8FB0",vivo:["#2FA98A","#A5EE8E"],agua:"#8FBF2E",luz:"#F4FFD0",deco:["bulbo","seta"],aire:["flota","#E4FF9A",.1,11]},{cielo:["#B08AD0","#1E1436"],suelo:"#8C7FA0",vivo:["#45C980","#C2F070"],agua:"#5A48A8",luz:"#FFE0D0",deco:["crater","meteoro"],anillo:!0,aire:["flota","#FFFFFF",.05,4]},{cielo:["#D8F4FF","#4FA8C9"],suelo:"#DCC9A8",vivo:["#4CC07A","#D8F56B"],agua:"#5FD0E0",luz:"#FFFBE8",deco:["arenisca","pluma"],aire:["viento","#FFFFFF",1.1,5]},{cielo:["#F7C9FF","#6B4FC0"],suelo:"#C9B0F0",vivo:["#2FC4A8","#B0F5C0"],agua:"#B07AF0",luz:"#FFF0FF",deco:["cristal","cristal"],aire:["flota","#FFFFFF",.07,9]},{cielo:["#5E6BC0","#0E1030"],suelo:"#6F78B0",vivo:["#28B59A","#7FE8B0"],agua:"#2E3F9E",luz:"#C9D4FF",deco:["canto","farol"],eclipse:!0,aire:["flota","#9FF0FF",.08,9]},{cielo:["#F0604E","#2A0A1E"],suelo:"#7A5560",vivo:["#45C980","#C2F070"],agua:"#A82E3A",brilla:"#5E0E14",luz:"#FFC9B0",deco:["brasa","seco"],anillo:!0,eclipse:!0,aire:["sube","#FF7A4A",.4,7]}],Ds=[["#F4EFFF"],["#B9F27C","#FFF2A8"],["#FF8A2B","#FFD45E"],["#8FD8FF","#E0F4FF"],["#FF5FA2","#FFD0E2"],["#C79BFF","#EFE0FF"],["#FFD84A","#FFF3B8"]],Jn=n=>new j(n[0],n[1],n[2]),rr=new j(0,1,0),ui=new kn,Ji=new qt,ln=new j,Dr=new j,da=new ut,sp={value:1},xg={value:0},mS=`
float rP=.5;if(uD>.5){float px=length(fwidth(vO)),fd=smoothstep(.07,.018,px),k=vT.x,u=vT.y,v=vT.z;vec3 C=diffuseColor.rgb;vec2 q=vec2(cos(u*6.2832),sin(u*6.2832));
if(k<.5){rP=.08;dN=.5;}
else if(k<1.5){float x=abs(q.x)*sin(v*3.1416),me=smoothstep(.13,.02,x),f=abs(fract(v*6.5-x*1.5)-.5),ve=smoothstep(.13,.02,f)*smoothstep(.95,.3,x)*smoothstep(.04,.16,v);C*=1.+fd*(.3*me+.2*ve-.16*smoothstep(.45,.95,x))+(v-.4)*.22;dN=mix(.5,dN*.3+me*.4+ve*.28,fd);rP=.36+.2*ve;}
else if(k<2.5){float a=n3(vec3(q*4.5,v*3.)),b=n3(vec3(q*10.,v*7.+3.)),s=1.-abs(2.*a-1.),g=smoothstep(.72,1.,s);C*=1.+fd*((b-.5)*.34-g*.36);dN=mix(.5,b*.5-g*.8,fd);rP=.72;}
else if(k<3.5){float a=n3(vO*13.),p=smoothstep(.64,.76,a),g=.5+.5*sin(u*62.8);C*=1.+fd*(p*.2-(1.-g)*.07);C=mix(C,C*C*1.25,fd*.3*smoothstep(.55,.2,n3(vO*3.+4.)));dN=mix(.5,dN*.45+p*.14+g*.1,fd);rP=.38;}
else if(k<4.5){float l=v*4.+n3(vec3(q*3.,v*4.))*1.6,a=n3(vec3(q*13.,l)),b=n3(vec3(q*24.,l*1.7+9.)),h=a*.6+b*.4,m=smoothstep(.56,.68,n3(vO*5.5+2.));C*=1.+fd*(h-.48)*1.05;C=mix(C,C*vec3(.62,.82,.72),m*.5);C+=fd*smoothstep(.62,.85,h)*.07;dN=mix(.5,h*1.3,fd);rP=.8;}
else if(k<5.5){float a=.5+.5*sin(v*46.+n3(vO*9.)*3.);C*=1.+fd*(a-.5)*.3;dN=mix(.5,a,fd);rP=.4;}
else{float a=n3(vO*4.2),b=n3(vO*15.),g=smoothstep(.05,.0,abs(a-.5));C*=1.+fd*((b-.5)*.8-.12);C=mix(C,vec3(.95,.36,.06),fd*smoothstep(.62,.8,n3(vO*7.+5.))*.35);C=mix(C,vec3(.05,.015,.012),g*fd*.8);dN=mix(.5,b*.6-g*.7,fd);rP=mix(.42,.85,b);}
diffuseColor.rgb=C;}`,Rl=(n,{esc:e=6,mancha:t=.3,relieve:i=.05,borde:s=.35,fibra:r=1,onda:a=0,piel:l=!1})=>(n.onBeforeCompile=o=>{o.uniforms.uD=sp,o.uniforms.uT=xg,o.vertexShader=(l?`attribute vec3 aT;varying vec3 vT;
`:"")+`varying vec3 vO;
`+o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vO=position;`+(l?"vT=aT;":"")),o.fragmentShader=`${l?"varying vec3 vT;":""}varying vec3 vO;uniform float uD,uT;float h3(vec3 p){p=fract(p*.3183+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float n3(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}
`+o.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
float dN=.5;if(uD>.5){vec3 pp=vO*${e.toFixed(2)}*vec3(1.,${(1/r).toFixed(3)},1.)${a?"+vec3(uT*.35,uT*.2,-uT*.28)":""};dN=n3(pp)*.62+n3(pp*2.7+7.)*.38;diffuseColor.rgb*=1.+(dN-.5)*${t.toFixed(2)}*2.;}${l?mS:""}`).replace("#include <roughnessmap_fragment>","#include <roughnessmap_fragment>"+(l?`
if(uD>.5)roughnessFactor=rP;`:"")).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
if(uD>.5){vec3 dx=dFdx(-vViewPosition),dy=dFdy(-vViewPosition);float hx=dFdx(dN),hy=dFdy(dN);vec3 r1=cross(dy,normal),r2=cross(normal,dx);float dt=dot(dx,r1);normal=normalize(abs(dt)*normal-${i.toFixed(3)}*sign(dt)*(hx*r1+hy*r2));}`).replace("#include <opaque_fragment>",`outgoingLight+=(diffuseColor.rgb*.75+.12)*pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),3.)*${s.toFixed(2)};
#include <opaque_fragment>`)},n.customProgramCacheKey=()=>[e,t,i,s,r,a,l].join(),n),gg=(n,e,t)=>Math.sin(n*1.7+e*2.3)+Math.sin(e*3.1-t*1.9+1.3)*.8+Math.sin(t*2.7+n*3.7+.6)*.6+Math.sin((n+e+t)*6.1)*.25,Fh=class{constructor(e){this.r=new Ya({canvas:e,antialias:!0,powerPreference:"high-performance"}),this.r.toneMapping=ea,this.r.toneMappingExposure=1.02,this.r.shadowMap.enabled=!0,this.r.shadowMap.type=$r,this.esc=new js,this.cam=new qn(32,1,1,200),this.dist=41,this.distMeta=41,this.g=new ys,this.esc.add(this.g),this.hem=new Ar("#FFFFFF","#6A4FB0",1.35),this.sol=new Er("#FFF1D0",3.1),this.sol.position.set(-9,15,17),this.sol.castShadow=!0;let t=this.sol.shadow;t.mapSize.set(1024,1024),t.camera.left=t.camera.bottom=-11.4,t.camera.right=t.camera.top=11.4,t.camera.near=5,t.camera.far=42,t.bias=-.002,t.normalBias=.05,this.esc.add(this.hem,this.sol),this.giro=new kn,this.vel=[0,0],this.metaGiro=null,this.t=0,this.temblor=0,this.alza=3.1,this.pr=Math.min(2,devicePixelRatio||1),this.nivel=2,this.ojo=new j(0,0,1),this.seVe=[],this.mat=Rl(new Ri({vertexColors:!0,roughness:.5,metalness:0,envMapIntensity:.55}),{esc:7,mancha:.17,relieve:.028,borde:.55,fibra:2.2,piel:!0});{let i=new js,s=new Hi(5,24,16),r=s.attributes.position,a=new Float32Array(r.count*3),l=new ut("#FFFFFF"),o=new ut("#3E5E7A"),c=new ut;for(let d=0;d<r.count;d++){let f=r.getY(d)/5;c.copy(o).lerp(l,Math.max(0,Math.min(1,f*.7+.4))),f>.75&&c.multiplyScalar(2.2),a.set([c.r,c.g,c.b],d*3)}s.setAttribute("color",new Mn(a,3)),i.add(new jt(s,new Gi({vertexColors:!0,side:Zn})));let u=new ja(this.r);this.esc.environment=u.fromScene(i,.02).texture,this.esc.environmentIntensity=.55,u.dispose(),s.dispose()}this.cache={},this.vc=new j,this.fondo(),this.particulas()}fondo(){this.fondoM=new mi({depthWrite:!1,depthTest:!1,uniforms:{a:{value:new ut},b:{value:new ut},t:{value:0},asp:{value:1},o:{value:0},l:{value:0},e:{value:0}},vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,1.,1.);}",fragmentShader:`varying vec2 u;uniform vec3 a,b;uniform float t,asp,o,l,e;float h(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5);}void main(){vec2 p=(u-vec2(.5,.55))*vec2(asp,1.);float d=length(p);vec3 c=mix(a,b,smoothstep(.12,.72,d));c+=(a-b)*.10*sin(p.x*7.+sin(p.y*5.+t*.1)*2.)*smoothstep(.2,.6,d);vec2 g=u*vec2(asp,1.)*26.;vec2 i=floor(g);float r=h(i);vec2 q=fract(g)-.5-(vec2(h(i+3.),h(i+7.))-.5)*.6;float s=step(.9,r)*smoothstep(.09*r,.0,length(q))*(.55+.45*sin(t*1.5+r*60.));c+=s*.8*smoothstep(.25,.5,d);c*=1.-o;c+=l;vec2 k=p-vec2(-.15,.2);float dk=length(k);c=mix(c,vec3(1.,.72,.35),e*smoothstep(.12,.05,dk)*.9);c=mix(c,vec3(.02,.02,.06),e*smoothstep(.053,.049,dk));gl_FragColor=vec4(c,1.);
#include <colorspace_fragment>
}`});let e=new jt(new Jr(2,2),this.fondoM);e.frustumCulled=!1,e.renderOrder=-10,this.esc.add(e),this.atmM=new mi({transparent:!0,depthWrite:!1,side:Zn,blending:tl,uniforms:{c:{value:new ut("#fff")}},vertexShader:"varying vec3 n,v;void main(){n=normalize(normalMatrix*normal);vec4 p=modelViewMatrix*vec4(position,1.);v=normalize(-p.xyz);gl_Position=projectionMatrix*p;}",fragmentShader:"varying vec3 n,v;uniform vec3 c;void main(){float f=pow(clamp(-dot(n,v)*1.9,0.,1.),2.2);gl_FragColor=vec4(c*f*.42,f);}"}),this.esc.add(this.atm=new jt(new Hi(8*1.23,64,40),this.atmM))}particulas(){this.maxP=260,this.pm=new As(new Hi(.12,6,5),new Gi({toneMapped:!1}),this.maxP),this.pm.frustumCulled=!1,this.ps=[],this.pm.count=0,this.pm.setColorAt(0,da.set("#fff")),this.g.add(this.pm),this.ondas=[]}altura(e){return this.hAt(e[0],e[1],e[2])}hAt(e,t,i){let s=this.fase,r=gg(e*1.5+s,t*1.5-s,i*1.5+s*.5)*.17,a=9;for(let o of this.N){let c=(e-o[0])**2+(t-o[1])**2+(i-o[2])**2;c<a&&(a=c)}let l=Math.min(1,Math.sqrt(a)*en/2.52);return en+r*l*l+.08}cargar(e){if(this.sucio){this.sucio=!1;for(let m in this.cache)this.cache[m].dispose();this.cache={},this.gAro=null}this.marcas=[],this.aire=null,en=e.pl.radio||pS[e.modo]||8;let t=this.escR=en/8,i=this.sol.shadow.camera;if(this.atm.scale.setScalar(t),i.left=i.bottom=-11.4*t,i.right=i.top=11.4*t,i.near=5,i.far=42*t,i.updateProjectionMatrix(),this.sol.position.set(-9,15,17).multiplyScalar(t),this.planeta){this.aire=null,this.marcas=[];for(let m of this.propios)this.g.remove(m),m.geometry&&!m.userData.comp&&m.geometry.dispose(),m.isInstancedMesh&&m.dispose()}this.propios=[];let s=this.pal=Il[e.pl.amb],r=m=>(this.g.add(m),this.propios.push(m),m);this.fondoM.uniforms.a.value.set(s.cielo[0]),this.fondoM.uniforms.b.value.set(s.cielo[1]),this.atmM.uniforms.c.value.set(s.cielo[0]),this.sol.color.set(s.luz),this.N=e.nodos.map(m=>m.p),this.fase=(e.pl.num||e.pl.amb)*2.7+1,this.S=e,this.vis=e.nodos.map(()=>({})),this.ondas.forEach(m=>this.g.remove(m.m)),this.ondas=[],this.ps=[];let a=new Ks(1,Math.round(38*t));a.deleteAttribute("uv"),a.deleteAttribute("normal"),a=El(a,1e-5);let l=a.attributes.position,o=l.count;this.dir=new Float32Array(l.array),this.pes=new Float32Array(o*3),this.idx=new Uint8Array(o*3),this.tono=new Float32Array(o),this.orilla=new Float32Array(o);for(let m=0;m<o;m++){let v=l.getX(m),b=l.getY(m),P=l.getZ(m),w=this.hAt(v,b,P),L=this.N.map((C,G)=>[v*C[0]+b*C[1]+P*C[2],G]).sort((C,G)=>G[0]-C[0]).slice(0,3),T=0,y=L.map(C=>{let G=Math.exp((C[0]-L[0][0])*38);return T+=G,G});for(let C=0;C<3;C++)this.pes[m*3+C]=y[C]/T,this.idx[m*3+C]=L[C][1];this.tono[m]=Math.max(0,Math.min(1,.5+(w-en-.08)*1.6+gg(v*5,b*5,P*5)*.1)),this.orilla[m]=Math.max(0,1-Math.abs(w-(en-.07))/.075),l.setXYZ(m,v*w,b*w,P*w)}a.setAttribute("color",new Mn(new Float32Array(o*3),3)),a.computeVertexNormals(),this.planeta=r(new jt(a,this.mSuelo||(this.mSuelo=Rl(new Ri({vertexColors:!0,roughness:.88,envMapIntensity:.4}),{esc:5.5,mancha:.26,relieve:.05,borde:.18})))),this.planeta.receiveShadow=!0,r(new jt(new Hi(en-.1,64,44),this.mAgua||(this.mAgua=Rl(new Ri({roughness:.1,metalness:.1,transparent:!0,opacity:.9}),{esc:3.2,mancha:.14,relieve:.05,borde:.6,onda:1})))),this.mAgua.color.set(s.agua),this.mAgua.emissive.set(s.brilla||"#000000"),this.dueno=e.nodos.map(m=>[0,1,2,3,4,5,6].map(v=>m.d===v?1:0)),this.pintar();let c=[];e.nodos.forEach((m,v)=>m.v.forEach(b=>{if(b<v)return;let P=Jn(m.p),w=Jn(e.nodos[b].p),L=Math.max(3,Math.round(Di(m.p,e.nodos[b].p)*12));for(let T=2;T<L-1;T++){let y=P.clone().lerp(w,T/L).normalize();c.push(y)}}));let u=r(new As(Kf(),this.mat,c.length));c.forEach((m,v)=>u.setMatrixAt(v,Ji.compose(ln.copy(m).multiplyScalar(this.altura([m.x,m.y,m.z])),ui.setFromUnitVectors(rr,m).multiply(new kn().setFromAxisAngle(rr,v*2.1)),Dr.set(.8+v*7%5*.11,1,.8+v*3%4*.12)))),u.receiveShadow=!0,this.nodo=e.nodos.map((m,v)=>{let b=new ys,P=Jn(m.p);b.position.copy(P).multiplyScalar(en+.06),b.quaternion.setFromUnitVectors(rr,P),b.rotateY(v*1.3),r(b);let w=new jt(this.gAro||(this.gAro=Qf()),Rl(new Ri({vertexColors:!0,roughness:.5}),{esc:9,mancha:.2,relieve:.02,borde:.4})),L=new jt(this.gDis||(this.gDis=new _r(1.3,1.42,.1,36)),Rl(new Ri({roughness:.85}),{esc:8,mancha:.3,relieve:.045,borde:.1}));return w.position.y=.08,L.receiveShadow=!0,b.add(w,L),{o:b,aro:w,dis:L,e:null,clave:"",esc:1,dir:P}});let d=[],f=o,g=7,x=()=>(g=g*16807%2147483647)/2147483647;for(let m=0;m<520*Math.min(2.2,t*t);m++){let v=1-2*x(),b=x()*fo,P=Math.sqrt(1-v*v),w=[Math.cos(b)*P,v,Math.sin(b)*P],L=this.altura(w),T=0,y=-2;this.N.forEach((C,G)=>{let R=C[0]*w[0]+C[1]*w[1]+C[2]*w[2];R>y&&(y=R,T=G)}),!(Math.acos(y)<1.68/en||L<en+.02||c.some(C=>C.x*w[0]+C.y*w[1]+C.z*w[2]>.9988))&&d.push({o:Jn(w),h:L,n:T,s:.55+x()*.75,g:x()*fo,tipo:x(),c:Math.floor(x()*4),e:[0,0,0]})}this.deco=d;let A=m=>{let v=r(new As(this.cache[m]||(this.cache[m]=(ho[m]||np[m])()),this.mat,d.length));return v.userData.comp=!0,v.castShadow=!0,v.frustumCulled=!1,v};this.dm=[A(s.deco[0]),A(s.deco[1]),A("pincho")],this.df=A("florcita"),this.cf=["#FF7AA8","#FFFFFF","#FFD23F","#B08CFF"],d.forEach((m,v)=>this.df.setColorAt(v,da.set(this.cf[m.c]))),this.decoViva=!0;{let m=[];for(let b=0;b<5200*Math.min(2,t*t);b++){let P=1-2*x(),w=x()*fo,L=Math.sqrt(1-P*P),T=[Math.cos(w)*L,P,Math.sin(w)*L],y=this.altura(T);if(y<en+.03)continue;let C=0,G=-2;this.N.forEach((R,H)=>{let X=R[0]*T[0]+R[1]*T[1]+R[2]*T[2];X>G&&(G=X,C=H)}),!(Math.acos(G)<1.365/en)&&m.push({o:Jn(T),h:y,n:C,s:.6+x()*.8,g:x()*fo})}this.pasto=m;let v=this.mp=r(new As(this.cache.mata||(this.cache.mata=$f()),this.mPasto||(this.mPasto=new Ri({vertexColors:!0,roughness:.8})),m.length));v.userData.comp=!0,v.frustumCulled=!1,v.receiveShadow=!0,v.count=0,v.setColorAt(0,da.set("#fff")),this.pastoCol=[s.vivo[0],s.vivo[1],"#5FA8FF","#B48CFF"].map(b=>new ut(b))}this.nubes=Array.from({length:5},(m,v)=>{let b=r(new jt(this.cache.nube||(this.cache.nube=Th()),this.mNube||(this.mNube=new Ri({vertexColors:!0,transparent:!0,opacity:.82,roughness:1}))));return b.userData.comp=!0,b.castShadow=!0,{m:b,a:v*1.26,inc:-.9+v*.45,v:.018+v*.004}}),this.ambiente(s,r),this.tropa={},this.muros={},this.mirar(e.nodos.findIndex(m=>m.d===1&&m.k==="corazon"),!0)}pintar(){let e=this.pal,t=this.planeta.geometry.attributes.color,i=this.C||(this.C=Array.from({length:14}).map(()=>new ut));i[0].set(e.suelo).multiplyScalar(.72),i[1].set(e.suelo),i[2].set(e.vivo[0]),i[3].set(e.vivo[1]),i[4].set("#5A2622"),i[5].set("#D9622F"),i[6].set("#2F6FD8"),i[7].set("#8FD8FF"),["#5A1240","#E0468E","#6A3FC8","#D3B4FF","#6A5208","#E8BC2E"].forEach((r,a)=>i[8+a].set(r));let s=t.array;for(let r=0;r<this.tono.length;r++){let a=0,l=0,o=0,c=this.tono[r];for(let u=0;u<3;u++){let d=this.pes[r*3+u];if(d<.01)continue;let f=this.dueno[this.idx[r*3+u]];for(let g=0;g<7;g++){let x=d*f[g];if(!x)continue;let A=i[g*2],m=i[g*2+1],v=g&&g%2===0?c*c:c;a+=(A.r+(m.r-A.r)*v)*x,l+=(A.g+(m.g-A.g)*v)*x,o+=(A.b+(m.b-A.b)*v)*x}}{let u=this.orilla[r]*.8;a+=(1-a)*u*.92,l+=(.86-l)*u*.92,o+=(.62-o)*u*.92}s[r*3]=a,s[r*3+1]=l,s[r*3+2]=o}t.needsUpdate=!0}mirar(e,t){if(e<0)return;let i=new kn().setFromUnitVectors(Jn(this.N[e]),new j(0,.62,1).normalize());t?(this.giro.copy(i),this.metaGiro=null):this.metaGiro=i,this.vel=[0,0]}arrastrar(e,t){this.metaGiro=null;let i=(this.dist-(en-8))/41*.0054/(en/8);this.vel=[e*i,t*i],this.rotar(this.vel[0],this.vel[1])}rotar(e,t){ui.setFromAxisAngle(ln.set(0,1,0),e),this.giro.premultiply(ui),ui.setFromAxisAngle(ln.set(1,0,0),t),this.giro.premultiply(ui).normalize()}girado(e){return ln.set(e[0],e[1],e[2]).applyQuaternion(this.giro),[ln.x,ln.y,ln.z]}get zoom(){return 41/(this.dist-(en-8))}get extra(){return en-8}proyectar(e,t=0){ln.set(e[0],e[1],e[2]).multiplyScalar(en+t).applyQuaternion(this.g.quaternion).add(this.g.position);let i=Dr.set(e[0],e[1],e[2]).applyQuaternion(this.g.quaternion),s=i.dot(this.vc.copy(this.cam.position).sub(ln).normalize());return s<.12?null:(ln.project(this.cam),{x:(ln.x+1)/2*this.w,y:(1-ln.y)/2*this.h,v:s})}medir(e,t,i=0,s=0){this.w=e,this.h=t,this.r.setPixelRatio(this.pr),this.r.setSize(e,t,!1),this.cam.aspect=e/t,this.corre=(s-i)/2,this.cam.setViewOffset(e,t,0,this.corre,e,t),this.cam.updateProjectionMatrix(),this.fondoM.uniforms.asp.value=e/t}chispas(e,t,i,s=1,r=.6){let a=Jn(e),l=en+r;for(let o=0;o<i&&this.ps.length<this.maxP;o++){let c=new j(Math.random()-.5,Math.random()-.5,Math.random()-.5).multiplyScalar(5*s).addScaledVector(a,2.6*s*Math.random()+1);this.ps.push({p:a.clone().multiplyScalar(l),v:c,o:a,t:.5+Math.random()*.7,s:.6+Math.random()*1.2,c:new ut(Array.isArray(t)?t[o%t.length]:t)})}}onda(e,t,i=3){let s=Jn(e),r=new jt(this.gO||(this.gO=new os(1,.07,6,44).rotateX(Math.PI/2)),new Gi({color:t,transparent:!0,toneMapped:!1}));r.position.copy(s).multiplyScalar(en+.35),r.quaternion.setFromUnitVectors(rr,s),this.g.add(r),this.ondas.push({m:r,t:0,tam:i})}tiro(e,t,i){let s=Jn(e).multiplyScalar(en+2.2),r=Jn(t).multiplyScalar(en+.5);for(let a=0;a<5&&this.ps.length<this.maxP;a++)this.ps.push({p:s.clone(),a:s,b:r,k:-a*.07,t:1,s:1.25-a*.18,c:new ut(i),o:Jn(t)})}rebote(e){this.nodo[e]&&(this.nodo[e].esc=.35)}tropas(e){let t=this.S,i=[0,0,0,0,0,0,0],s=t.modo==="coop"?[1,2,3]:t.eq.length>4?t.eq.map((c,u)=>u).slice(1):[1,2],r=(c,u)=>{let d=c+"-"+u,f=this.nivel+t.era[c]+t.mut[c].join(),g=this.tropa[d];if(g&&g.k!==f&&(this.g.remove(g.m),g.m.geometry.dispose(),g.m.dispose(),this.propios.splice(this.propios.indexOf(g.m),1),g=null),!g){let x=new As(tp(c,t.era[c],t.mut[c],t.modo==="duelo",u),this.mat,u?260:420);x.castShadow=this.nivel===2,x.frustumCulled=!1,x.count=0,this.g.add(x),this.propios.push(x),g=this.tropa[d]={m:x,k:f,n:0}}return g};for(let c in this.tropa)this.tropa[c].n=0;for(let c of s)r(c,0);let a=(c,u,d)=>{let f=0,g=(u+.5)/d;for(let x=0;x<c.length;x++)if(f+=c[x],g<f)return x;return 0},l=(c,u,d,f,g,x=0)=>{let A=r(c,x),m=A.m;if(++i[c]>420||A.n>=m.instanceMatrix.count)return;let v=d.clone().addScaledVector(u,-d.dot(u));v.lengthSq()<1e-6&&v.set(u.y,-u.x,.01),v.normalize();let b=new j().crossVectors(u,v);Ji.makeBasis(b,u,v),ui.setFromRotationMatrix(Ji),Ji.compose(ln.copy(u).multiplyScalar(this.hAt(u.x,u.y,u.z)+f),ui,Dr.set(g*(1+f*.25),g*(1-f*.2),g)),m.setMatrixAt(A.n++,Ji)},o=c=>(c!==2&&t.mut[c].includes("titanes")?1.16:1)*(.72+t.era[c]*.05);t.nodos.forEach((c,u)=>{if(!c.d||!this.seVe[u])return;let d=Math.min(this.nivel?12:8,Math.ceil(c.tr/2)),f=this.nodo[u],g=c.mu?.32:0,x=new j(1,0,0).applyQuaternion(f.o.quaternion),A=new j(0,0,1).applyQuaternion(f.o.quaternion);for(let m=0;m<d;m++){let v=m/d*fo+this.t*.12,b=(1.78+g+(d>7?m%2*.5:0))/en,P=f.dir.clone().addScaledVector(x,Math.cos(v)*b).addScaledVector(A,Math.sin(v)*b).normalize(),w=P.clone().sub(f.dir);l(c.d,P,w,Math.abs(Math.sin(this.t*2.5+m*1.9))*.1,o(c.d)*.82,a(c.mx,m,d))}});for(let c of t.esc){if(!c.pos)continue;let u=Jn(c.pos);if(u.dot(this.ojo)<-.12)continue;let d=o(c.d),f=Math.min(d>1?14:20,Math.ceil(c.n/1.5)),g=c.sitio?Jn(this.N[c.ruta[c.i]]):Jn(this.N[c.ruta[Math.min(c.i+1,c.ruta.length-1)]]),x=c.sitio?Jn(this.N[c.ruta[Math.max(0,c.i-1)]]).sub(u).negate():g.clone().sub(u);x.addScaledVector(u,-x.dot(u)).normalize();let A=new j().crossVectors(u,x);for(let m=0;m<f;m++){let v,b=x,P;if(c.sitio){let w=m*2.4+c.id,L=(1.45+m%3*.42*d+Math.sin(this.t*9+m*2)*.16)/en;v=u.clone().addScaledVector(x,Math.cos(w)*L).addScaledVector(A,Math.sin(w)*L).normalize(),b=u.clone().sub(v),P=Math.abs(Math.sin(this.t*10+m*1.3))*.45}else{let w=Math.floor(m/3),L=m%3-1;v=u.clone().addScaledVector(x,(-w*.8*d+Math.sin(m*7)*.12)/en).addScaledVector(A,(L*.74*d+Math.sin(m*3.3)*.1)/en).normalize(),P=Math.abs(Math.sin(this.t*(c.pelea?12:8)+m*1.1))*(c.pelea?.4:.3)}l(c.d,v,b,P,o(c.d),a(c.mx,m*7%f,f))}c.pelea&&Math.random()<e*7&&this.chispas(c.pos,Ds[c.d],3,.8,.5)}for(let c in this.tropa){let u=this.tropa[c];u.m.count=u.n,u.m.instanceMatrix.needsUpdate=!0}}cuadro(e,t,i){let s=this.S;if(this.t+=e,this.fondoM.uniforms.t.value=this.t,xg.value=this.t%500,this.metaGiro)this.giro.slerp(this.metaGiro,1-Math.exp(-e*6)),this.giro.angleTo(this.metaGiro)<.01&&(this.metaGiro=null);else if(i)this.rotar(e*.16,0);else if(!this.dedo){this.rotar(this.vel[0],this.vel[1]);let o=Math.exp(-e*4.5);this.vel[0]*=o,this.vel[1]*=o}this.g.quaternion.copy(this.giro),this.dist+=(this.distMeta-this.dist)*(1-Math.exp(-e*5)),this.temblor*=Math.exp(-e*4),this.cam.position.set(Math.sin(this.t*41)*this.temblor*.35,Math.cos(this.t*37)*this.temblor*.35+this.alza,this.dist),this.ojo.copy(this.cam.position).normalize().applyQuaternion(ui.copy(this.giro).invert()),this.nodo.forEach((o,c)=>{this.seVe[c]=o.o.visible=o.dir.dot(this.ojo)>-.12});let r=!1;if(s.nodos.forEach((o,c)=>{let u=this.dueno[c];for(let d=0;d<7;d++){let f=o.d===d?1:0;u[d]!==f&&(r=!0,u[d]=Math.abs(f-u[d])<.02?f:u[d]+(f-u[d])*(1-Math.exp(-e*3.2)))}}),r&&(this.pintar(),this.decoViva=!0),this.decoViva){this.decoViva=!1;let o=[0,0,0,0];this.deco.forEach(c=>{let u=this.dueno[c.n],d=u[1]+u[3]+u[5];ui.setFromUnitVectors(rr,c.o).multiply(new kn().setFromAxisAngle(rr,c.g)),ln.copy(c.o).multiplyScalar(c.h-.04);for(let g=0;g<3;g++){let x=(g===1?d:g?u[2]+u[4]+u[6]:u[0])*c.s*(g===0&&c.tipo>.45?0:1)*(g===1&&c.tipo>.6?0:1)*(g===2&&c.tipo>.7?0:1);x>.02&&this.dm[g].setMatrixAt(o[g]++,Ji.compose(ln,ui,Dr.setScalar(x)))}let f=c.tipo>.6?d*c.s*1.1:0;f>.02&&(this.df.setColorAt(o[3],da.set(this.cf[c.c])),this.df.setMatrixAt(o[3]++,Ji.compose(ln,ui,Dr.setScalar(f))))});{let c=0;sp.value&&this.pasto.forEach((u,d)=>{let f=this.dueno[u.n],g=Math.max(f[1],f[3],f[5])*u.s;g<.05||(ui.setFromUnitVectors(rr,u.o).multiply(new kn().setFromAxisAngle(rr,u.g)),this.mp.setMatrixAt(c,Ji.compose(ln.copy(u.o).multiplyScalar(u.h-.02),ui,Dr.setScalar(g))),this.mp.setColorAt(c++,f[5]>f[1]?da.copy(this.pastoCol[3]):f[3]>f[1]?da.copy(this.pastoCol[2]):da.copy(this.pastoCol[0]).lerp(this.pastoCol[1],d*37%100/100)))}),this.mp.count=c,this.mp.instanceMatrix.needsUpdate=!0,this.mp.instanceColor&&(this.mp.instanceColor.needsUpdate=!0)}[...this.dm,this.df].forEach((c,u)=>{c.count=o[u],c.instanceMatrix.needsUpdate=!0}),this.df.instanceColor.needsUpdate=!0}let a=["#F4EFFF","#7BF08A","#FF7A33","#6FC0FF","#FF5FA2","#B48CFF","#FFD84A"],l=["#C6BCE6","#9BE070","#8A3422","#7FB8F0","#8E2A5E","#B79BEA","#8A6A0E"];this.nodo.forEach((o,c)=>{let u=s.nodos[c],d=u.k==="corazon"?s.era[u.d]:u.n,f=u.k?u.d+u.k+d:"";if(o.clave!==f&&(o.e&&(o.o.remove(o.e),o.e=null),f&&(o.e=new jt(this.cache[f]||(this.cache[f]=ep(u.d,u.k,d)),this.mat),o.e.castShadow=o.e.receiveShadow=!0,o.o.add(o.e),o.esc=.1),o.clave=f),o.vr=(o.vr||0)+(1-o.esc)*e*130,o.vr*=Math.exp(-e*8),o.esc+=o.vr*e,o.e){let A=u.k==="corazon"?Math.sin(this.t*3)*.025:Math.sin(this.t*2+c)*.015,m=u.k==="corazon"?1.02:1;o.e.scale.set(m*o.esc*(1-A),m*o.esc*(1+A),m*o.esc*(1-A)),o.e.rotation.z=Math.sin(this.t*1.3+c)*.03}let g=t===c||this.apunta===c;o.aro.material.color.set(s.oro===c?"#FFC83D":a[u.d]),o.aro.material.emissive.set(g?"#FFFFFF":"#000000"),o.aro.material.emissiveIntensity=g?.28+.16*Math.sin(this.t*7):0;let x=g?1.12+Math.sin(this.t*7)*.04:1;o.aro.scale.set(x,g?1.8:1,x),o.dis.material.color.set(l[u.d])}),this.nubes.forEach(o=>{let c=o.a+this.t*o.v*3,u=Math.cos(o.inc);ln.set(Math.cos(c)*u,Math.sin(o.inc),Math.sin(c)*u),o.m.position.copy(ln).multiplyScalar(en+3.7),o.m.quaternion.setFromUnitVectors(rr,ln),o.m.scale.set(.95,.5,.8)}),this.tropas(e),this.vivoAmbiente(e),this.ps=this.ps.filter(o=>{if(o.a){if(o.k+=e*3.4,o.k>=1)return!1;let c=Math.max(0,o.k);return o.p.lerpVectors(o.a,o.b,c).addScaledVector(o.o,Math.sin(c*Math.PI)*1.4),o.z=o.k<0?0:o.s,!0}return o.t-=e,o.t<=0?!1:(o.v.addScaledVector(o.o,-9*e),o.p.addScaledVector(o.v,e),o.z=o.s*Math.min(1,o.t*2.5),!0)}),this.ps.forEach((o,c)=>{this.pm.setMatrixAt(c,Ji.compose(o.p,ui.identity(),Dr.setScalar(o.z))),this.pm.setColorAt(c,o.c)}),this.pm.count=this.ps.length,this.pm.instanceMatrix.needsUpdate=!0,this.pm.instanceColor.needsUpdate=!0,this.ondas=this.ondas.filter(o=>{if(o.t+=e*1.5,o.t>=1)return this.g.remove(o.m),o.m.material.dispose(),o.rayo&&o.m.geometry.dispose(),!1;if(o.rayo)return o.t+=e*1.6,o.m.material.opacity=Math.max(0,o.rayo*(1-o.t))*(Math.random()>.25?1:.3),!0;let c=.8+o.t*o.tam;return o.m.scale.set(c,1,c),o.m.material.opacity=1-o.t,!0}),this.r.render(this.esc,this.cam)}ambiente(e,t){if(this.oscuro=0,this.fuerza=.35,e.aire){let[i,s,r,a]=e.aire,l=260,o=new Float32Array(l*3);for(let g=0;g<o.length;g++)o[g]=Math.random();let c=new In;c.setAttribute("position",new Mn(o,3));let u={lluvia:0,sube:1,nieve:2,arena:3,viento:3,flota:4}[i],d=new mi({transparent:!0,depthWrite:!1,depthTest:!1,uniforms:{t:{value:0},c:{value:new ut(s)},f:{value:.35},z:{value:a*this.pr}},vertexShader:`uniform float t,f,z;varying float o;varying float s;void main(){vec3 p=position;s=p.z;float v=${r.toFixed(2)}*(.6+.8*p.z);${["p.y=fract(p.y-t*v);p.x=fract(p.x+t*v*.12);","p.y=fract(p.y+t*v);p.x=fract(p.x+sin(t*.7+p.z*30.)*.03);","p.y=fract(p.y-t*v);p.x=fract(p.x+sin(t*.6+p.z*40.)*.05);","p.x=fract(p.x+t*v);p.y=fract(p.y+sin(t+p.z*30.)*.02);","p.x=fract(p.x+sin(t*.2+p.z*30.)*.06);p.y=fract(p.y+t*v*(p.z-.4));"][u]}gl_Position=vec4(p.x*2.2-1.1,p.y*2.2-1.1,0.,1.);o=step(position.x,f)*(.35+.65*s);gl_PointSize=z*(.6+s)*${u===0||u===3?"3.":"1."};}`,fragmentShader:`uniform vec3 c;varying float o,s;void main(){vec2 q=gl_PointCoord-.5;${u===0?"float a=smoothstep(.07,.0,abs(q.x-q.y*-.12))*smoothstep(.5,.1,abs(q.y));":u===3?"float a=smoothstep(.07,.0,abs(q.y))*smoothstep(.5,.1,abs(q.x));":"float a=smoothstep(.5,.12,length(q));"}gl_FragColor=vec4(c,a*o*.85);
#include <colorspace_fragment>
}`}),f=new Ho(c,d);f.frustumCulled=!1,f.renderOrder=20,f.userData.esc=!0,t(f),this.aire=d}if(e.anillo){let s=t(new As(this.cache.ast||(this.cache.ast=Ch()),this.mat,70));s.userData.comp=!0,s.frustumCulled=!1;for(let r=0;r<70;r++){let a=r/70*fo+Math.random()*.1,l=en+4.6+Math.random()*1.7;s.setMatrixAt(r,Ji.compose(ln.set(Math.cos(a)*l,(Math.random()-.5)*.8,Math.sin(a)*l),ui.setFromEuler(new Fi(r,r*2,0)),Dr.setScalar(.1+Math.random()*.22)))}s.rotation.set(.5,0,.35),this.anillo=s}else this.anillo=null}marca(e,t){let i=this.marcas[e]||(this.marcas[e]={});if(i[t])return i[t];let s=this.nodo[e].o,r;return t==="aviso"?(r=new jt(this.gO||(this.gO=new os(1,.07,6,44).rotateX(Math.PI/2)),new Gi({color:"#FF2E4A",transparent:!0,toneMapped:!1})),r.position.y=.5):t==="hielo"?(r=new jt(this.gHielo||(this.gHielo=new Ks(1.45,1)),new Ri({color:"#BFEFFF",roughness:.08,transparent:!0,opacity:.5,flatShading:!0,emissive:"#3FA8E0",emissiveIntensity:.25})),r.position.y=.85,r.scale.y=1.15):t==="lava"?(r=new jt(this.gLava||(this.gLava=new Hi(1.45,24,8).scale(1,.16,1)),new Gi({color:"#FF7A1F",toneMapped:!1})),r.position.y=.12):t==="veneno"?(r=new jt(this.gNube||(this.gNube=Th()),new Ri({color:"#A8E03A",transparent:!0,opacity:.55,roughness:1})),r.position.y=1.5):r=new jt(this.gRoca||(this.gRoca=Ch()),this.mat),s.add(r),i[t]=r}rayo(e){let t=Jn(e),i=t.clone().multiplyScalar(en+.2),s=t.clone().multiplyScalar(en+9),r=[];for(let a=0;a<=9;a++){let l=i.clone().lerp(s,a/9);a&&a<9&&l.add(new j(Math.random()-.5,Math.random()-.5,Math.random()-.5).multiplyScalar(1.1)),r.push(l)}for(let[a,l,o]of[[.13,"#FFFFFF",1],[.36,"#C9B8FF",.5]]){let c=new jt(new yr(new $s(r,!1,"catmullrom",.05),40,a,5),new Gi({color:l,transparent:!0,opacity:o,toneMapped:!1}));this.g.add(c),this.ondas.push({m:c,t:0,tam:0,rayo:o})}this.destello=1}golpe(e,t){e==="rayo"?(this.rayo(t),this.chispas(t,["#FFFFFF","#B9A8FF","#FFF2A8"],26,1.4)):e==="meteorito"?(this.temblor=Math.max(this.temblor,1),this.onda(t,"#FFB03A",5),this.chispas(t,["#FF8A2B","#FFE45C","#6B5868"],60,1.7)):this.onda(t,{fuego:"#FF8A2B",hielo:"#DFF8FF",lava:"#FF6A1F",veneno:"#B8F03A"}[e],3)}obras(){this.S.nodos.forEach((t,i)=>{let s=t.mu||t.to?t.d+"-"+t.mu+"-"+t.to:"",r=this.muros[i];if(r?r.k!==s:s){if(r)for(let o of[r.m,r.t])o&&this.nodo[i].o.remove(o);if(!s){delete this.muros[i];return}let l=(o,c,u)=>{if(!c)return null;let d=u+t.d+c,f=new jt(this.cache[d]||(this.cache[d]=ho[o](c,t.d)),this.mat);return f.castShadow=f.receiveShadow=!0,this.nodo[i].o.add(f),f};this.muros[i]={k:s,m:l("muro",t.mu,"mu"),t:l("torres",t.to,"to")}}let a=this.muros[i];if(a&&a.m){let l=t.mv/[35,70,115][t.mu-1];a.m.visible=l>.01,a.m.scale.y=.35+.65*l}})}guia(e){this.gG===void 0&&(this.gG=new jt(new Js(.42,.85,5).rotateX(Math.PI),new Gi({color:"#FFC83D",toneMapped:!1})));let t=this.gG;if(e<0||!this.nodo[e]){t.parent&&t.parent.remove(t);return}t.parent!==this.nodo[e].o&&this.nodo[e].o.add(t),t.position.y=3.6+Math.sin(this.t*5)*.35,t.rotation.y=this.t*2}elJefe(e){let t=this.S.jefe;if(!t)return;let i="jefe"+t.c;(!this.gj||this.gj.userData.S!==this.S)&&(this.gj=new jt(this.cache[i]||(this.cache[i]=ip(t.c)),this.mat),this.gj.userData={S:this.S,comp:!0,salto:0,mira:new j(0,0,1)},this.gj.castShadow=!0,this.g.add(this.gj),this.propios.push(this.gj));let s=this.gj,r=s.userData,a=Jn(t.pos).normalize();if(s.visible=t.n>0&&a.dot(this.ojo)>-.2,r.salto=Math.max(0,r.salto-e*1.6),!s.visible)return;let l=t.a>=0?Jn(this.N[t.a]).sub(a):this.ojo.clone().sub(a);l.addScaledVector(a,-l.dot(a)),l.lengthSq()>1e-5&&r.mira.lerp(l.normalize(),1-Math.exp(-e*3)),r.mira.addScaledVector(a,-r.mira.dot(a)),r.mira.lengthSq()<1e-5&&r.mira.set(a.y,-a.x,.01),r.mira.normalize();let o=new j().crossVectors(a,r.mira);Ji.makeBasis(o,a,r.mira),s.quaternion.setFromRotationMatrix(Ji);let c=t.a>=0,u=Math.sin(this.t*(c?9:2.6))*(c?.05:.03),d=Math.sin(r.salto*Math.PI)*1.6;c&&s.rotateZ(Math.sin(this.t*6)*.07),s.position.copy(a).multiplyScalar(this.hAt(a.x,a.y,a.z)+(t.a<0&&this.S.nodos[t.i].k?.35:0)+d);let f=.95+t.c*.035;s.scale.set(f*(1-u),f*(1+u),f*(1-u)),c&&Math.random()<e*8&&this.chispas(t.pos,["#C2480F","#6B4A3A","#FF8A2B"],2,.5,.2)}saltaJefe(){this.gj&&(this.gj.userData.salto=1)}vivoAmbiente(e){this.obras(),this.elJefe(e);let t=this.S,i=this.pal,s=t.cl&&t.cl.on;if(this.aire){this.aire.uniforms.z.value=i.aire[3]*this.pr,this.aire.uniforms.t.value=(this.aire.uniforms.t.value+e)%1e3;let a=s&&s!=="cristal"&&s!=="eclipse"?1:i.aire[0]==="nieve"||i.aire[0]==="sube"||i.aire[0]==="flota"?.55:.1;this.fuerza+=(a-this.fuerza)*(1-Math.exp(-e*1.5)),this.aire.uniforms.f.value=this.fuerza}this.anillo&&(this.anillo.rotation.y+=e*.05);let r=s==="eclipse"?1:s==="arena"||s==="lluvia"?.35:0;this.oscuro+=(r-this.oscuro)*(1-Math.exp(-e*1.5)),this.destello=Math.max(0,(this.destello||0)-e*3.5),this.sol.intensity=3.1*(1-this.oscuro*.62)+this.destello*4,this.hem.intensity=1.35*(1-this.oscuro*.35)+this.destello*1.5,this.fondoM.uniforms.o.value=this.oscuro*.55,this.fondoM.uniforms.l.value=this.destello*.5,this.fondoM.uniforms.e.value=i.eclipse?this.oscuro:0,t.nodos.forEach((a,l)=>{let o=this.marcas[l];if(!a.ax&&!a.fx){if(o)for(let c in o)o[c].visible=!1;return}if(o)for(let c in o)o[c].visible=!1;if(a.ax){let c=this.marca(l,"aviso"),u=1.3+Math.abs(Math.sin(this.t*7))*.55;if(c.visible=!0,c.scale.set(u,2.2,u),a.ax==="meteorito"){let d=this.marca(l,"roca"),f=Math.min(1,Math.max(0,a.av/5));if(d.visible=!0,d.position.set(f*9,.6+f*13,f*4),d.rotation.set(this.t*3,this.t*2,0),d.scale.setScalar(.75),Math.random()<e*40){ln.copy(d.position),this.nodo[l].o.localToWorld(ln),this.g.worldToLocal(ln);let g=ln.length();this.chispas([ln.x/g,ln.y/g,ln.z/g],["#FF8A2B","#FFE45C"],2,.25,g-en)}}}if(a.fx&&a.fx!=="fuego"){let c=this.marca(l,a.fx),u=Math.min(1,a.ft);c.visible=!0,a.fx==="lava"?(c.scale.set(u*(1+Math.sin(this.t*4)*.04),1,u),c.material.color.setHSL(.05+Math.sin(this.t*5+l)*.015,1,.55)):a.fx==="veneno"?(c.rotation.y=this.t*.4,c.scale.setScalar(u*(1.15+Math.sin(this.t*2)*.06))):c.scale.set(u,1.15*u,u)}(a.fx==="fuego"||a.fx==="lava")&&Math.random()<e*16&&this.chispas(t.nodos[l].p,["#FF6A1F","#FFC83D","#FFE9A0"],2,.6,.5)})}calidad(e){this.nivel=e;let t=devicePixelRatio||1;this.pr=Math.min([1.1,1.5,2][e],t),sp.value=e?1:0,this.sombras=e>0,this.sol.castShadow=this.sombras,this.r.shadowMap.enabled=this.sombras,Jf([.8,1,1.5][e],[.5,.6,.8][e]),this.sucio=!0,this.decoViva=!0,this.r.setPixelRatio(this.pr),this.w&&this.r.setSize(this.w,this.h,!1)}aliviar(){return this.nivel>0?(this.calidad(this.nivel-1),!0):this.pr>.85?(this.pr=.85,this.r.setPixelRatio(this.pr),this.r.setSize(this.w,this.h,!1),!0):!1}};var cp={};qh(cp,{Grupo:()=>Pl,SERVIDORES:()=>yg,Sala:()=>po,leerCodigo:()=>lp,nuevoCodigo:()=>Ih,ranura:()=>Ph});var ar=Cx(_g(),1),yg=["wss://broker.emqx.io:8084/mqtt","wss://broker.hivemq.com:8884/mqtt"],gS=[{urls:["stun:stun.l.google.com:19302","stun:stun.cloudflare.com:3478"]}],xS="ABCDEFGHJKMNPQRSTUVWXYZ23456789",rp=new TextEncoder,vS=new TextDecoder,ap=n=>Array.from(n,e=>e.toString(16).padStart(2,"0")).join(""),Ih=()=>{let n="";for(;n.length<7;){let e=ar.default.randomBytes(1)[0];e<248&&(n+=xS[e%31])}return/[0-9]/.test(n)?n:Ih()},lp=n=>{let e=String(n).toUpperCase(),t=e.match(/(?:^|[^A-Z0-9])([A-HJKMNP-Z2-9]{7})(?![A-Z0-9])/g);if(t){let s=t.map(r=>r.slice(-7));return s.find(r=>/[0-9]/.test(r))||s[s.length-1]}let i=e.replace(/[^A-Z0-9]/g,"");return/^[A-HJKMNP-Z2-9]{7}$/.test(i)?i:null},op=class{constructor(e,t,i,s){Object.assign(this,{url:e,tema:t,alRecibir:i,alCambiar:s,lista:!1,espera:800,vivo:!0,buf:new Uint8Array(0)}),this.abrir()}abrir(){if(!this.vivo)return;let e;try{e=new WebSocket(this.url,"mqtt")}catch{return this.reintentar()}this.w=e,e.binaryType="arraybuffer",this.buf=new Uint8Array(0);let t=setTimeout(()=>{try{e.close()}catch{}},9e3);e.onopen=()=>{let i="br"+ap(ar.default.randomBytes(9));this.paquete(16,[...this.cad("MQTT"),4,2,0,45,...this.cad(i)])},e.onmessage=i=>{let s=new Uint8Array(i.data),r=new Uint8Array(this.buf.length+s.length);if(r.set(this.buf),r.set(s,this.buf.length),this.buf=r,r.length>4e5)return e.close();this.leer()},e.onclose=()=>{if(clearTimeout(t),clearInterval(this.latido),this.w!==e)return;let i=this.lista;this.lista=!1,i&&this.alCambiar(),this.reintentar()},e.onerror=()=>{},this.lim=t}reintentar(){this.vivo&&(setTimeout(()=>this.abrir(),this.espera),this.espera=Math.min(8e3,this.espera*1.7))}cad(e){let t=rp.encode(e);return[t.length>>8,t.length&255,...t]}paquete(e,t){let i=[],s=t.length;do{let a=s%128;s=Math.floor(s/128),s&&(a|=128),i.push(a)}while(s);let r=new Uint8Array(1+i.length+t.length);r[0]=e,r.set(i,1),r.set(t,1+i.length);try{this.w.send(r)}catch{}}leer(){for(;;){let e=this.buf;if(e.length<2)return;let t=0,i=1,s=1,r;do{if(s>=e.length)return;r=e[s++],t+=(r&127)*i,i*=128}while(r&128&&s<5);if(e.length<s+t)return;let a=e.subarray(s,s+t),l=e[0]>>4;if(this.buf=e.slice(s+t),l===2){if(a[1]!==0){this.w.close();return}this.paquete(130,[0,1,...this.cad(this.tema),0])}else if(l===9){if(a[2]>2){this.w.close();return}clearTimeout(this.lim),this.lista=!0,this.espera=800,this.latido=setInterval(()=>this.paquete(192,[]),2e4),this.alCambiar()}else if(l===3){let o=a[0]*256+a[1];this.alRecibir(a.slice(2+o+(e[0]>>1&3?2:0)))}}}publicar(e,t){if(!this.lista||this.w.bufferedAmount>2e5)return;let i=this.cad(e),s=new Uint8Array(i.length+t.length);s.set(i),s.set(t,i.length),this.paquete(48,s)}cerrar(){this.vivo=!1,clearInterval(this.latido),clearTimeout(this.lim);try{this.w.close()}catch{}}},po=class{constructor(e,t,i,s={}){Object.assign(this,{codigo:e,anfitrion:t,al:i,op:s,u:ap(ar.default.randomBytes(6)),otro:null,q:0,uq:0,rn:0,rv:0,pend:[],fuera:new Map,vivo:!0,visto:performance.now(),dc:null});let r=ar.default.hash(rp.encode("brotal-sala-1:"+e));for(let l=0;l<400;l++)r=ar.default.hash(r);this.clave=r.slice(0,32);let a="brotal/1/"+ap(r.slice(32,48))+"/";this.para=a+(t?"b":"a"),this.mq=(s.servidores||yg).map(l=>new op(l,a+(t?"a":"b"),o=>this.cifrado(o),()=>this.cambio())),this.reloj=setInterval(()=>this.tic(),700),this.inicio=performance.now()}get directo(){return!!this.dc&&this.dc.readyState==="open"}get silencio(){return(performance.now()-this.visto)/1e3}cambio(){this.al.estado(this.mq.some(e=>e.lista)?"lista":"conectando")}tic(){if(!this.vivo)return;let e=document.hidden;if(!this.otro){!this.anfitrion&&this.mq.some(t=>t.lista)&&this.crudo({k:"hola"}),!this.mq.some(t=>t.lista)&&performance.now()-this.inicio>14e3&&(this.inicio=performance.now(),this.al.error("sin-red"));return}e||this.crudo({k:"vivo"});for(let t of this.pend)this.crudo(t)}crudo(e,t){let i=JSON.stringify({u:this.u,q:++this.q,...e});if(!t&&this.directo&&this.dc.bufferedAmount<2e5)try{this.dc.send(i);return}catch{}let s=ar.default.randomBytes(24),r=ar.default.secretbox(rp.encode(i),s,this.clave),a=new Uint8Array(24+r.length);a.set(s),a.set(r,24);for(let l of this.mq)l.publicar(this.para,a)}enviar(e){this.otro&&this.crudo({k:"m",m:e})}seguro(e){if(!this.otro)return;let t={k:"s",r:++this.rn,m:e};this.pend.push(t),this.crudo(t)}cifrado(e){if(e.length<41||e.length>6e4)return;let t=ar.default.secretbox.open(e.subarray(24),e.subarray(0,24),this.clave);t&&this.texto(vS.decode(t))}texto(e){let t;try{t=JSON.parse(e)}catch{return}if(!(!t||typeof t.u!="string"||t.u===this.u||!this.vivo)){if(!this.otro&&!this.anfitrion&&t.k==="llena"&&t.a===this.u&&this.al.llena)return this.al.llena();if(!this.otro){if(this.anfitrion?t.k!=="hola":t.k!=="pasa"||t.a!==this.u)return;this.otro=t.u,this.visto=performance.now(),this.anfitrion&&this.crudo({k:"pasa",a:t.u}),this.al.junto(),this.anfitrion&&this.directoAbrir();return}if(t.u!==this.otro){this.anfitrion&&t.k==="hola"&&this.crudo({k:"llena",a:t.u},!0);return}if(this.visto=performance.now(),t.k==="hola"&&this.anfitrion)return this.crudo({k:"pasa",a:t.u});if(t.k==="c"){this.pend=this.pend.filter(i=>i.r>t.r);return}if(t.k==="s"){if(!Number.isInteger(t.r))return;for(t.r>this.rv&&this.fuera.size<200&&this.fuera.set(t.r,t.m);this.fuera.has(this.rv+1);){let i=this.fuera.get(++this.rv);this.fuera.delete(this.rv),this.recibido(i)}this.vivo&&this.crudo({k:"c",r:this.rv});return}if(t.k==="m"){if(!(t.q>this.uq))return;this.uq=t.q,this.al.mensaje(t.m)}}}recibido(e){e&&e.$==="sdp"?this.senal(e):this.al.mensaje(e)}par(){if(this.op.sinDirecto||typeof RTCPeerConnection>"u")return null;if(this.pc)return this.pc;let e;try{e=new RTCPeerConnection({iceServers:this.op.stun||gS})}catch{return null}return this.pc=e,e.onicecandidate=t=>{t.candidate&&this.seguro({$:"sdp",c:t.candidate.toJSON()})},e.ondatachannel=t=>this.canal(t.channel),e}canal(e){this.dc=e,e.onmessage=t=>{typeof t.data=="string"&&t.data.length<6e4&&this.texto(t.data)},e.onopen=e.onclose=()=>this.al.estado(this.directo?"directo":"lista")}async directoAbrir(){let e=this.par();if(e)try{this.canal(e.createDataChannel("b")),await e.setLocalDescription(await e.createOffer()),this.seguro({$:"sdp",d:e.localDescription.toJSON()})}catch{}}async senal(e){let t=this.par();if(t){this.cola=this.cola||[];try{if(e.d){await t.setRemoteDescription(e.d),e.d.type==="offer"&&(await t.setLocalDescription(await t.createAnswer()),this.seguro({$:"sdp",d:t.localDescription.toJSON()}));for(let i of this.cola.splice(0))await t.addIceCandidate(i)}else e.c&&(t.remoteDescription?await t.addIceCandidate(e.c):this.cola.push(e.c))}catch{}}}cerrar(e=!0){if(this.vivo){if(e&&this.otro)for(let t=0;t<2;t++)this.crudo({k:"m",m:{k:"chau"}});this.vivo=!1,clearInterval(this.reloj),setTimeout(()=>{for(let t of this.mq)t.cerrar();try{this.pc&&this.pc.close()}catch{}},250)}}},Ph=(n,e)=>e?n+"#"+(e+1):n,Pl=class{constructor(e,t,i,s){Object.assign(this,{codigo:e,n:t,al:i,op:s,salas:Array(t).fill(null),abierto:!0}),this.abrir(),this.reloj=setInterval(()=>this.salas.forEach((r,a)=>{r&&r.otro&&r.silencio>25&&this.soltar(a)}),1e3)}get silencio(){return 0}get directo(){return this.salas.every(e=>!e||!e.otro||e.directo)}abrir(){if(!this.abierto||this.salas.some(i=>i&&!i.otro))return;let e=this.salas.indexOf(null);if(e<0)return;let t=this.salas[e]=new po(Ph(this.codigo,e),!0,{estado:i=>{this.salas[e]===t&&this.al.estado(i)},error:()=>this.al.error(),junto:()=>{this.al.entro(e),this.abrir()},mensaje:i=>{this.salas[e]===t&&(i&&i.k==="chau"?this.soltar(e):this.al.mensaje(e,i))}},this.op)}soltar(e){let t=this.salas[e];t&&(this.salas[e]=null,t.cerrar(!1),this.al.salio(e),this.abrir())}empezar(){this.abierto=!1,this.salas.forEach((e,t)=>{e&&!e.otro&&(this.salas[t]=null,e.cerrar(!1))})}a(e,t,i){let s=this.salas[e];s&&s.otro&&(i?s.seguro(t):s.enviar(t))}cerrar(){this.abierto=!1,clearInterval(this.reloj),this.salas.forEach(e=>e&&e.cerrar())}};function Mg(n){let e=Math.PI*2,t=R=>()=>{R=R+1831565813|0;let H=Math.imul(R^R>>>15,1|R);return H=H+Math.imul(H^H>>>7,61|H)^H,((H^H>>>14)>>>0)/4294967296};function i(R){let H=t(77),X=()=>H()*2-1,W=(ie,le)=>{let Te=Math.floor(ie*R),Se=new Float32Array(Te);for(let xe=0;xe<Te;xe++)Se[xe]=le(xe/R,xe);return Se},Q=(ie,le=.9)=>{let Te=0;for(let xe of ie)Te=Math.max(Te,Math.abs(xe));if(Te)for(let xe=0;xe<ie.length;xe++)ie[xe]*=le/Te;let Se=Math.min(ie.length,Math.floor(R*.012));for(let xe=0;xe<Se;xe++)ie[ie.length-1-xe]*=xe/Se;return ie},Y=(ie,le,Te=le)=>{let Se=0,xe=0;for(let lt=0;lt<ie.length;lt++){let ht=le*Math.pow(Te/le,lt/ie.length),Yt=1-Math.exp(-e*ht/R);Se+=Yt*(ie[lt]-Se),xe+=Yt*(Se-xe),ie[lt]=xe}return ie},ce=(ie,le)=>{let Te=0,Se=1-Math.exp(-e*le/R);for(let xe=0;xe<ie.length;xe++)Te+=Se*(ie[xe]-Te),ie[xe]-=Te;return ie},K=(ie,le)=>W(ie,Te=>X()*le(Te)),ee=(...ie)=>{let le=new Float32Array(Math.max(...ie.map(([Te,,Se=0])=>Te.length+Math.floor(Se*R))));for(let[Te,Se,xe=0]of ie){let lt=Math.floor(xe*R);for(let ht=0;ht<Te.length;ht++)le[ht+lt]+=Te[ht]*Se}return le},te=(ie,le,Te,Se,xe=.002)=>W(Math.max(...le)*5,lt=>{let ht=0;for(let Yt=0;Yt<Se.length;Yt++)ht+=Te[Yt]*Math.exp(-lt/le[Yt])*Math.sin(e*ie*Se[Yt]*lt);return ht*Math.min(1,lt/xe)}),oe=(ie,le,Te,Se,xe=Math.sin)=>{let lt=0;return W(ie,ht=>(lt+=e*le*Math.pow(Te/le,ht/ie)/R,xe(lt)*Se(ht)))},ve=ie=>le=>Math.min(1,le/.004)*Math.exp(-le/ie),_e=ie=>le=>Math.sin(Math.PI*Math.min(1,le/ie))**1.5,We=(ie,le)=>oe(le,ie,ie*1.9,Te=>Math.min(1,Te/.004)*Math.exp(-Te/(le*.3))),q=(ie,le,Te=.5)=>{let Se=Math.round(R/ie),xe=Float32Array.from({length:Se},X);Y(xe,3400);let lt=0;return W(le,()=>{let ht=(lt+1)%Se,Yt=xe[lt];return xe[lt]=(xe[lt]*Te+xe[ht]*(1-Te))*.9965,lt=ht,Yt})},ue=(ie,le)=>{let Te=Math.floor(.5*R),Se=Math.floor(ie*R),xe=new Float32Array(Se);for(let lt=0;lt<Se;lt++){let ht=lt<Te?lt/Te:1;xe[lt]=le[lt]*Math.sqrt(ht)+(lt<Te?le[lt+Se]*Math.sqrt(1-ht):0)}return xe},Ie={marimba:()=>ee([te(261.63,[.34,.07,.028],[1,.32,.16],[1,3.93,9.4]),1],[Y(K(.03,ve(.006)),2600),.25]),kalimba:()=>ee([te(261.63,[.85,.3,.1,.05],[1,.22,.2,.1],[1,2.01,5.43,8.9],.0015),1],[ce(K(.02,ve(.004)),1800),.12]),arpa:()=>q(261.63,1.9),bajo:()=>Y(ee([q(65.41,1.5,.5),1],[te(65.41,[.6],[.8],[1],.006),1]),900),flauta:()=>{let ie=0,le=Y(K(1.5,Te=>1),2200);return W(1.5,(Te,Se)=>(ie+=e*261.63*(1+.0045*Math.sin(e*5.2*Te)*Math.min(1,Te*2.4))/R,Math.min(1,Te/.05)*Math.min(1,(1.5-Te)/.5)*(.85+.15*Math.exp(-Te*5))*(Math.sin(ie)+.28*Math.sin(2*ie)+.1*Math.sin(3*ie)+le[Se]*.5)))},bombo:()=>ee([oe(.55,130,44,ve(.16)),1],[Y(K(.05,ve(.01)),900),.5]),madera:()=>te(820,[.035,.02],[1,.5],[1,1.52]),maraca:()=>ce(K(.09,ie=>Math.min(1,ie/.012)*Math.exp(-ie/.022)),4200),parche:()=>ee([oe(.4,230,125,ve(.1)),1],[Y(K(.12,ve(.03)),1900),.45]),gota:()=>ee([We(560,.11),1],[Le(1250),.16]),no:()=>ee([te(150,[.07,.03],[1,.5],[1,2.4]),1],[te(112,[.08],[.8],[1]),1,.09]),brote:()=>ee([We(240,.2),.9],[We(380,.16),.7,.09],[We(610,.14),.55,.17],[Re(.42,.5),.55,.04]),marcha:()=>ee(...[0,.085,.17,.25].map((ie,le)=>[ee([te(135+le*14,[.045],[1],[1]),.8],[Re(.07,1),.6]),.7+le*.1,ie])),semilla:()=>ee([oe(.13,880,250,ve(.04)),.8],[ce(K(.06,ve(.014)),1500),.5]),soplo:()=>{let ie=K(.42,_e(.42));return Y(ce(ie,350),700,3800)},mordisco:()=>ee([oe(.1,420,130,ve(.03)),.9],[Y(K(.05,ve(.012)),3e3),.7],[oe(.1,340,110,ve(.03)),.8,.085],[Y(K(.06,ve(.014)),2400),.7,.085]),chispa:()=>ee(...[0,3,7,12,15,19].map((ie,le)=>[te(1046*Math.pow(2,ie/12),[.22,.06],[1,.25],[1,2.76]),.5-le*.05,le*.045])),trueno:()=>ee([ce(K(.25,ie=>Math.exp(-ie/.03)+.5*Math.exp(-((ie-.07)**2)/2e-4)),900),.7],[Y(K(1.9,ie=>Math.min(1,ie/.02)*Math.exp(-ie/.5)*(.7+.3*Math.sin(ie*31)*Math.sin(ie*13))),420,90),3.4]),explosion:()=>ee([oe(.8,120,30,ve(.22)),1],[Y(K(1.1,ve(.22)),2600,160),1.9]),piedra:()=>ee(...[0,.05,.09,.16,.22,.31,.42].map((ie,le)=>[ee([te(210-le*14,[.03,.02],[1,.6],[1,1.73]),.8],[Y(K(.12,ve(.028)),1700),1.1]),1-le*.1,ie])),hielo:()=>ee(...[1900,2540,3170,2210,3900].map((ie,le)=>[te(ie,[.25,.1],[1,.4],[1,1.41]),.4,le*.035]),[ce(K(.2,ve(.04)),4e3),.4]),fuego:()=>{let ie=Y(K(1,Te=>_e(1)(Te)*.8),900,1500),le=W(1,()=>H()<.0016?X()*3:0);return ee([ie,1.6],[Y(le,3800),1.1])},lava:()=>ee(...[0,.09,.17,.3,.38,.52].map((ie,le)=>[We(90+le*53%110,.2),.9,ie]),[Y(K(.8,_e(.8)),300),1.8]),gas:()=>Y(ce(K(.9,ie=>_e(.9)(ie)*(.8+.2*Math.sin(ie*60))),1100),3200,1300),meteorito:()=>ee([oe(.45,1500,260,ie=>(ie/.45)**2*.5),.5],[oe(.9,110,28,ve(.26)),1.1,.42],[Y(K(1.2,ve(.25)),2400,130),2,.42]),alerta:()=>{let ie=le=>W(.26,Te=>{let Se=0;for(let xe=1;xe<7;xe++)Se+=Math.sin(e*le*xe*Te)/xe**1.4;return Se*Math.min(1,Te/.02)*Math.min(1,(.26-Te)/.08)});return Y(ee([ie(392),.8],[ie(523.25),.8,.17]),2100)},mal:()=>Y(ee(...[330,294,247].map((ie,le)=>[W(.42,Te=>{let Se=0;for(let xe=1;xe<6;xe++)Se+=Math.sin(e*ie*xe*Te*(1-Te*.05))/xe**1.5;return Se*Math.min(1,Te/.02)*Math.exp(-Te/.2)}),.8,le*.16])),1500),pajaro:()=>ee(...[0,.13,.24].map((ie,le)=>[oe(.09,2500+le*260,3300-le*150,_e(.09)),.6,ie])),grillo:()=>W(.5,ie=>Math.sin(e*4300*ie)*Math.max(0,Math.sin(e*26*ie))**3*_e(.5)(ie)),ave:()=>oe(.7,520,390,ie=>_e(.7)(ie)*(.7+.3*Math.sin(ie*40))),aire:()=>{let ie=Y(K(8.5,le=>.55+.45*Math.sin(le*.74)*Math.sin(le*1.9)),420);return ue(8,ie)},lluvia:()=>{let ie=ce(K(6.5,()=>.22),1600),le=Y(W(6.5,()=>H()<.003?X():0),2600);return ue(6,ee([ie,1],[le,5]))},brasa:()=>{let ie=Y(K(6.5,()=>.5),260),le=Y(W(6.5,()=>H()<5e-4?X()*2:0),3600);return ue(6,ee([ie,1.2],[le,2]))}},Le=ie=>te(ie,[.02],[1],[1]),Re=(ie,le)=>ce(Y(K(ie,Te=>_e(ie)(Te)*(.55+.45*Math.sin(Te*90*le)*Math.sin(Te*37))),5200),1700);return{I:Ie,colchon:()=>{let le=Math.floor(4*R),Te=[1,.55,.38,.22,.15,.1,.06];return[0,1].map(Se=>{let xe=new Float32Array(le),lt=[-1.25,-.5,.25,1].map((ht,Yt)=>Math.round((261.63+ht+(Se?.25*(Yt%2?1:-1):0))*4)/4);for(let ht of lt){let Yt=H()*7;for(let Ut=0;Ut<Te.length;Ut++){let Tn=e*ht*(Ut+1)/R,wn=Te[Ut]*.25,Cn=Math.sin(Yt*(Ut+1)),Nn=Math.cos(Yt*(Ut+1)),Un=Math.sin(Tn),J=Math.cos(Tn);for(let Fn=0;Fn<le;Fn++){xe[Fn]+=Cn*wn;let $t=Cn*J+Nn*Un;Nn=Nn*J-Cn*Un,Cn=$t}}}return xe})},parejo:Q}}let s=[0,2,4,5,7,9,11],r=[0,2,3,5,7,8,10],a=[0,2,3,5,7,9,10],l=[0,2,4,6,7,9,11],o=[0,1,3,5,7,8,10],c={menu:[5,s,[0,4,5,3],92,"flauta","aire","pajaro"],tierra:[0,s,[0,4,5,3],104,"marimba","aire","pajaro"],lluvia:[-3,a,[0,3,5,4],96,"kalimba","lluvia"],fuego:[2,r,[0,5,6,4],116,"marimba","brasa"],hielo:[4,l,[0,1,5,4],88,"kalimba","aire"],rayo:[-1,r,[0,5,2,6],118,"arpa","lluvia"],arena:[2,o,[0,1,6,0],108,"flauta","aire"],lava:[-2,o,[0,5,1,0],112,"marimba","brasa"],esporas:[1,a,[0,3,0,6],98,"kalimba","aire","grillo"],meteoritos:[-4,r,[0,6,5,4],114,"arpa","aire"],viento:[7,s,[0,3,1,4],120,"flauta","aire","ave"],cristal:[6,l,[0,1,0,4],94,"kalimba","aire"],eclipse:[-5,r,[0,3,5,4],90,"flauta","aire","grillo"],origen:[-3,r,[0,5,6,4],120,"arpa","brasa"]},u=[[0,1.5,2,3],[0,1,1.5,2.5,3],[0,.5,1,2,3],[0,1,2,2.5,3.5],[0,2,3]];function d(R){let[H,X,W]=c[R],Q=t([...R].reduce((oe,ve)=>oe*31+ve.charCodeAt(0)|0,7)),Y=oe=>H+X[(oe%7+7)%7]+12*Math.floor(oe/7),ce=(oe,ve)=>{let _e=[],We=[4,2,7][Math.floor(Q()*3)];for(let q=0;q<2;q++){let ue=u[Math.floor(Q()*u.length)],Ie=W[(oe+q)%4];ue.forEach((Le,Re)=>{if(Re===0||Le===2){let ot=null;for(let ie=-7;ie<14;ie++)[0,2,4].includes(((ie-Ie)%7+7)%7)&&(ot===null||Math.abs(ie-We)<Math.abs(ot-We))&&(ot=ie);We=ot}else We+=[-2,-1,-1,1,1,2][Math.floor(Q()*6)];We=Math.max(-1,Math.min(10,We)),_e.push([q*4+Le,We,(ue[Re+1]??4)-Le])})}if(ve){_e.pop();let q=_e[_e.length-1][1],ue=W[3];_e.push([7,[ue-7,ue,ue+2,ue+4,ue-3,ue-5].filter(Ie=>Ie>-2&&Ie<9).sort((Ie,Le)=>Math.abs(Ie-q)-Math.abs(Le-q)||(Ie%7?1:-1))[0],1])}return _e},K=ce(0),ee=ce(2),te=ce(2,!0);return{nota:Y,ac:W,mel:[K,ee,K,te].flatMap((oe,ve)=>oe.map(([_e,We,q])=>[_e+ve*8,Y(We)+12,q]))}}function f(R,H,X,W,Q,Y){let[,,,ce,K]=c[H],ee=60/ce,{nota:te,ac:oe,mel:ve}=X,_e=Q%8,We=Math.floor(Q/8),q=oe[_e%4],ue=(ie,le,Te)=>R.toca(ie,W+le*ee,Te),Ie=H==="menu",Le=()=>1+(m()-.5)*.18;if([q,q+2,q+4].forEach((ie,le)=>ue("colchon",0,{semi:te(ie)-(te(ie)>7?12:0),v:Y?.05:.065,dur:4*ee-.12,eco:.35,pan:(le-1)*.3})),Y>=3){let ie=Se=>(te(Se)%12+12)%12-((te(q)%12+12)%12>7?12:0),le=ie(q),Te=((te(q+4)-te(q))%12+12)%12;if(Y===3){for(let Se=0;Se<4;Se+=2)ue("bombo",Se,{v:.3*Le(),eco:.15}),ue("bombo",Se+.34,{v:.17*Le(),semi:-2});for(let Se=0;Se<8;Se++)ue("bajo",Se/2,{semi:le,v:(.13+_e*.018)*Le(),dur:ee*.28}),ue("madera",Se/2+.25,{v:(.03+_e*.006)*Le(),semi:Se%2?-5:-8,pan:Se%2?.5:-.5});[0,1.5,3].forEach((Se,xe)=>ue("arpa",Se,{semi:te(q+[4,2,0][xe]),v:.16*Le(),eco:.5,pan:(xe-1)*.4})),_e%2&&ue("flauta",2,{semi:te(q+4)-12,v:.09,eco:.5,dur:1.8*ee})}else{for(let Se=0;Se<4;Se++)[0,.5,.75].forEach((xe,lt)=>ue("bajo",Se+xe,{semi:le+(lt===2&&Se%2?Te:0),v:.33*Le(),dur:ee*.22}));[0,.75,2,2.75].forEach(Se=>ue("bombo",Se,{v:.44*Le()})),[1,1.5,3,3.25,3.5].forEach((Se,xe)=>ue("parche",Se,{v:(xe%2?.2:.32)*Le(),semi:-2+xe,eco:.2,pan:(xe-2)*.2}));for(let Se=0;Se<16;Se++)ue("maraca",Se/4,{v:(Se%4?.05:.1)*Le(),pan:.4});[0,.5,1,2,2.5,3].forEach((Se,xe)=>ue("marimba",Se,{semi:te(q+[0,4,2,0,2,4][xe]),v:.2*Le(),eco:.2,pan:xe%2?.4:-.4})),_e%2===0&&[[0,4,.4],[.5,4,.4],[1,7,2.4]].forEach(([Se,xe,lt])=>ue("flauta",Se,{semi:te(q+xe)-12,v:.17,eco:.4,dur:lt*ee})),_e===7&&[2,2.25,2.5,2.75,3,3.25,3.5,3.75].forEach((Se,xe)=>ue("parche",Se,{v:.18+xe*.03,semi:6-xe,pan:-.35+xe*.1}))}return}if((Y?[0,.5,1.5,2,2.5,3.5]:Ie?[0,2.5]:[0,1.5,2.5]).forEach((ie,le)=>ue("bajo",ie,{semi:(te(ie===2.5||ie===3.5?q+4:q)%12+12)%12-((te(q)%12+12)%12>7?12:0),v:(Y?.34:.3)*Le(),dur:ee*(Y?.45:1.1)})),(Ie?[0,2,4,7,4,2,4,2]:[0,4,2,4,7,4,2,4]).forEach((ie,le)=>{!Ie&&!Y&&We%2===0&&le%2||ue(Ie||K==="marimba"?"arpa":"marimba",le/2+(le%2?.03:0),{semi:te(q+ie),v:(Ie?.15:.13)*Le(),eco:.25,pan:le%2?.35:-.35})}),We>0||Ie||Y)for(let[ie,le,Te]of ve)ie>=_e*4&&ie<_e*4+4&&(ue(K,ie-_e*4,{semi:le,v:{flauta:.17,marimba:.3,kalimba:.26,arpa:.3}[K]*Le(),eco:.4,pan:.08,...K==="flauta"?{dur:Math.max(.12,Te*ee*.85)}:{}}),Y>1&&ue("flauta",ie-_e*4,{semi:le-12,v:.09,eco:.3,dur:Math.max(.12,Te*ee*.8)}));for(let ie=0;ie<8;ie++)ue("maraca",ie/2+(ie%2?.04:0),{v:(ie%2?.085:.045)*(Y?1.5:1)*Le(),pan:.4});return Ie||[0,1.5,2.5].forEach(ie=>ue("madera",ie,{v:.07*Le(),pan:-.45,semi:ie?0:3})),Y?([0,1.5,2,...Y>1?[.5,3.5]:[]].forEach(ie=>ue("bombo",ie,{v:.42*Le()})),[1,3,...Y>1?[2.75,3.75]:[]].forEach(ie=>ue("parche",ie,{v:.3*Le(),eco:.2,pan:.15})),_e===7&&[2,2.5,3,3.25,3.5,3.75].forEach((ie,le)=>ue("parche",ie,{v:.16+le*.04,semi:5-le,pan:-.3+le*.12}))):Ie||ue("bombo",0,{v:.2}),W+4*ee}let g=32e3,x=i(g),A={},m=t(5),v=R=>A[R]||(A[R]=R==="colchon"?x.colchon():[x.parejo(x.I[R]())]);function b(R,H){let X=Math.floor(R*H),W=new Float32Array(X),Q=new Float32Array(X),Y=new Float32Array(X);return{L:W,R:Q,toca(ce,K,ee={}){let te=v(ce),oe=te[0],ve=te[1]||oe,_e=Math.pow(2,(ee.semi||0)/12)*g/H,We=ee.v??.5,q=((ee.pan||0)+1)*Math.PI/4,ue=We*Math.cos(q)*1.2,Ie=We*Math.sin(q)*1.2,Le=Math.floor(K*H),Re=ee.eco||0,ot=Math.min(X-Le,Math.floor((oe.length-2)/_e),ee.dur?Math.floor((ee.dur+.2)*H):1e9),ie=ee.dur?Math.floor(ee.dur*H):ot,le=ce==="colchon"?Math.floor(.09*H):0,Te=1,Se=Math.pow(.004,1/(.2*H));for(let xe=0,lt=0;xe<ot;xe++,lt+=_e){let ht=lt|0,Yt=lt-ht;xe>ie?Te*=Se:xe<le?Te=xe/le:xe===le&&(Te=1);let Ut=(oe[ht]+(oe[ht+1]-oe[ht])*Yt)*Te,Tn=ve===oe?Ut:(ve[ht]+(ve[ht+1]-ve[ht])*Yt)*Te;W[Le+xe]+=Ut*ue,Q[Le+xe]+=Tn*Ie,Re&&(Y[Le+xe]+=(Ut+Tn)*.5*We*Re)}},cerrar(ce){[[W,[.0297,.0371,.0411,.0437],[.005,.0017]],[Q,[.0307,.0359,.0423,.0451],[.0053,.0019]]].forEach(([K,ee,te])=>{let oe=new Float32Array(X);for(let ve of ee){let _e=Math.round(ve*H),We=new Float32Array(_e),q=0,ue=0;for(let Ie=0;Ie<X;Ie++){let Le=We[q];ue+=.55*(Le-ue),We[q]=Y[Ie]+ue*.78,++q===_e&&(q=0),oe[Ie]+=Le}}for(let ve of te){let _e=Math.round(ve*H),We=new Float32Array(_e),q=0;for(let ue=0;ue<X;ue++){let Ie=We[q],Le=oe[ue]+Ie*.6;We[q]=Le,oe[ue]=Ie-Le*.6,++q===_e&&(q=0)}}for(let ve=0;ve<X;ve++)K[ve]+=oe[ve]*.3});for(let K of[W,Q])for(let ee=0;ee<X;ee++){let te=K[ee],oe=te<0?-te:te;oe>.7&&(K[ee]=(te<0?-1:1)*(.7+.28*(1-Math.exp((.7-oe)/.28))))}return[W,Q]}}}let P=5,w=()=>P%12,L={gana:4.4,pierde:4,evo:2.6,toma:1.7,trueno:2.4,rayo:2.4,bum:1.7,meteorito:2.2,clima:1.3,mal:1.4,veneno:1,fuego:1.1,lava:1},T=R=>({toque:()=>R("gota",{v:.6}),no:()=>R("no",{v:.4}),planta:()=>R("brote",{v:.55,eco:.25}),marcha:()=>R("marcha",{v:.42}),tiro:()=>R("semilla",{v:.3}),lanza:()=>R("soplo",{v:.34,eco:.15}),mordida:()=>R("mordisco",{v:.45}),alerta:()=>R("alerta",{v:.3,eco:.3}),mal:()=>R("mal",{v:.5,eco:.35}),trueno:()=>R("trueno",{v:.7,eco:.4}),bum:()=>R("explosion",{v:.7,eco:.35}),muro:()=>R("piedra",{v:.65,eco:.25}),pisa:()=>R("explosion",{v:.5,semi:-5,eco:.2}),clima:()=>R("soplo",{v:.4,semi:-7,eco:.5}),hielo:()=>R("hielo",{v:.4,eco:.5}),fuego:()=>R("fuego",{v:.6}),lava:()=>R("lava",{v:.6}),veneno:()=>R("gas",{v:.35}),meteorito:()=>R("meteorito",{v:.75,eco:.4}),rayo:()=>R("trueno",{v:.75,semi:2,eco:.4}),toma:()=>{[0,4,7,12].forEach((H,X)=>{R("marimba",{v:.5,semi:w()+H,eco:.3},X*.07),R("kalimba",{v:.25,semi:w()+H+12,eco:.4},X*.07+.02)}),R("brote",{v:.3})},evo:()=>{[0,4,7,12,16,19,24].forEach((H,X)=>R("kalimba",{v:.42,semi:w()+H,eco:.5,pan:X%2?.4:-.4},X*.075)),R("chispa",{v:.3,eco:.5},.5),R("parche",{v:.5,semi:-5,eco:.3}),R("bombo",{v:.6},.5)},gana:()=>{let H=[[0,0],[.18,4],[.36,7],[.54,12],[.9,9],[1.08,11],[1.26,12],[1.8,16]];for(let[X,W]of H)R("marimba",{v:.5,semi:w()+W,eco:.35,pan:-.2},X),R("flauta",{v:.34,semi:w()+W,eco:.35,pan:.2,dur:X>1.7?1.2:.2},X),R("arpa",{v:.3,semi:w()+W-12,eco:.3},X);for(let X of[0,.54,.9,1.26,1.8])R("bombo",{v:.6},X);for(let X of[1.26,1.4,1.53,1.66])R("parche",{v:.4},X);for(let X of[0,4,7])R("colchon",{semi:w()+X,v:.16,dur:1.4,eco:.5},1.8);R("chispa",{v:.35,eco:.6},1.85)},pierde:()=>{[[0,7],[.35,5],[.7,3],[1.15,0]].forEach(([H,X])=>{R("flauta",{v:.4,semi:w()+X,eco:.5,dur:H>1?1:.28},H),R("arpa",{v:.35,semi:w()+X-12,eco:.4},H)}),R("bombo",{v:.6,eco:.3},1.15);for(let H of[-12,-9,-5])R("colchon",{semi:w()+H,v:.16,dur:1.3,eco:.5},1.15)}}),y=R=>{let H=b(L[R]||.8,g);T((Q,Y,ce=0)=>H.toca(Q,ce,Y))[R]();let X=H.cerrar(),W=Math.floor(.06*g);for(let Q of X)for(let Y=0;Y<W;Y++)Q[Q.length-1-Y]*=Y/W;n("e:"+R,X,g)};function C(R,H,X,W,Q){let ce=60/c[R][3],K=X*4*ce,ee=Math.round(K*24e3),te=b(K+2.5,24e3),oe=d(R),[,,,,,ve,_e]=c[R];for(let Re=0;Re<X;Re++)f(te,R,oe,Re*4*ce,Re+Q,W),_e&&m()<.3&&te.toca(_e,(Re*4+m()*3)*ce,{v:.035+m()*.04,semi:m()*4-2,pan:m()*1.4-.7,eco:.5});let We=v(ve)[0],q=g/24e3,[ue,Ie]=te.cerrar(),Le=[ue,Ie].map((Re,ot)=>{let ie=Re.slice(0,ee);for(let Se=ee;Se<Re.length;Se++)ie[Se-ee]+=Re[Se];let le=We.length,Te=Math.floor(24e3*.6);for(let Se=0;Se<ee;Se++){let xe=.055*Math.min(1,Se/Te,(ee-Se)/Te);ie[Se]+=We[Math.floor(Se*q+ot*le/2)%le]*xe}return ie});n("m:"+R+":"+H,Le,24e3)}let G=["toque","no","planta","marcha","tiro","lanza","mordida","alerta","mal","bum","trueno","muro","pisa","clima","hielo","fuego","lava","veneno","meteorito","rayo"].map(R=>()=>y(R));return{pedir(R){c[R]||(R="menu");for(let W=G.length;W--;)G[W].tema&&G.splice(W,1);let H=[()=>{P=c[R][0],C(R,0,16,0,0)},...R==="menu"?[]:[()=>C(R,3,8,3,0),()=>C(R,1,8,1,0),()=>C(R,4,8,4,0),...["toma","evo","gana","pierde"].map(W=>()=>{P=c[R][0],y(W)}),()=>C(R,2,8,2,0)]];H.forEach(W=>{W.tema=1});let X=G.length>14?G.splice(0,6):[];G.unshift(...X,...H)},paso(){let R=G.shift();return R&&R(),G.length>0}}}var _S="const E=("+Mg+")((n,c,sr)=>postMessage([n,c,sr],c.map(x=>x.buffer)));let v=0;const s=()=>{v=E.paso()?setTimeout(s,0):0};onmessage=e=>{E.pedir(e.data);if(!v)v=setTimeout(s,0)};v=setTimeout(s,0)",Lh=class{constructor(e){this.c=e,this.b={},this.ult={},this.vm=this.ve=1,this.id="",this.calla=0,this.capas=[];let t=a=>{let l=e.createGain();return l.gain.value=a,l},i=e.createDynamicsCompressor();i.threshold.value=-12,i.ratio.value=4,i.attack.value=.004,i.release.value=.18,this.mus=t(1),this.efe=t(1),this.baja=t(1),this.mus.connect(this.baja),this.baja.connect(i),this.efe.connect(i),i.connect(e.destination);let s=(a,l,o)=>{if(a[0]==="m"&&a.split(":")[1]!==this.id)return;let c=e.createBuffer(l.length,l[0].length,o);l.forEach((u,d)=>c.getChannelData(d).set(u)),this.b[a]=c},r=()=>{let a=Mg(s),l=0,o=()=>{l=!this.cerrado&&a.paso()?setTimeout(o,60):0};this.pide=c=>{a.pedir(c),l||(l=setTimeout(o,60))},this.pide(this.id||"menu")};try{let a=URL.createObjectURL(new Blob([_S],{type:"text/javascript"})),l=this.w=new Worker(a);l.onmessage=o=>{this.anda=!0,s(...o.data)},l.onerror=o=>{o.preventDefault&&o.preventDefault(),l.terminate(),this.w=null,this.anda||r()},this.pide=o=>l.postMessage(o)}catch{r()}}cerrar(){this.cerrado=!0,this.w&&this.w.terminate()}volumen(e,t){this.vm=e,this.ve=t;let i=this.c.currentTime;this.mus.gain.setTargetAtTime(e,i,.08),this.efe.gain.setTargetAtTime(t,i,.03)}son(e,t=0){let i=this.c,s=i.currentTime,r=this.b["e:"+e];if(!r||!this.ve||s-(this.ult[e]??-9)<({tiro:.08,lanza:.12,marcha:.12}[e]||.09))return;this.ult[e]=s;let a=i.createBufferSource();a.buffer=r,e==="toma"||e==="evo"||e==="gana"||e==="pierde"||e==="alerta"||(a.playbackRate.value=1+(Math.random()-.5)*(e==="toque"?.05:.16));let o=a,c=null;Math.abs(t)>.08&&i.createStereoPanner&&(c=i.createStereoPanner(),c.pan.value=Math.max(-.8,Math.min(.8,t)),a.connect(c),o=c),o.connect(this.efe),a.onended=()=>{o.disconnect()},a.start(),(e==="gana"||e==="pierde")&&(this.calla=s+4.5,this.baja.gain.cancelScheduledValues(s),this.baja.gain.setTargetAtTime(0,s,.12))}frena(e){let t=this.c.currentTime;for(let[i,s]of e)i&&(s.gain.cancelScheduledValues(t),s.gain.setTargetAtTime(0,t,.25),i.onended=()=>s.disconnect(),i.stop(t+1.6))}musica(e,t){let i=this.c,s=i.currentTime;if(s<this.calla)return;if(this.calla&&(this.calla=0,this.baja.gain.cancelScheduledValues(s),this.baja.gain.setTargetAtTime(1,s,.3)),e!==this.id){this.id=e,this.frena(this.capas),this.capas=[],this.t0=0,this.oye=-1;for(let a in this.b)a[0]==="m"&&delete this.b[a];this.pide(e)}if(!this.vm){this.t0&&(this.frena(this.capas),this.capas=[],this.t0=0,this.oye=-1);return}for(let a=0;a<5;a++){let l=this.b["m:"+e+":"+a];if(!l||this.capas[a])continue;this.t0||(this.t0=s+.05);let o=i.createBufferSource(),c=i.createGain();o.buffer=l,o.loop=!0,c.gain.value=0,o.connect(c),c.connect(this.mus);let u=Math.max(s+.03,this.t0);o.start(u,(u-this.t0)%l.duration),this.capas[a]=[o,c]}let r=t;this.capas[r]||(r=[r===2?4:1,1,0].find(a=>this.capas[a])??0),this.capas[r]&&r!==this.oye&&(this.capas.forEach((a,l)=>{a&&(a[1].gain.cancelScheduledValues(s),a[1].gain.setTargetAtTime(l===r?1:0,s,l===r?.12:.3))}),this.oye=r)}};jp();var fe=n=>document.getElementById(n),jn=window.Telefono,Dn=(n,e)=>{try{let t=jn&&jn.leer?jn.leer(n):null;return t==null&&(t=localStorage.getItem("brotal."+n)),t===null?e:JSON.parse(t)}catch{return e}},sn=(n,e)=>{let t=e===null?null:JSON.stringify(e);try{jn&&jn.guardar&&jn.guardar(n,t)}catch{}try{t===null?localStorage.removeItem("brotal."+n):localStorage.setItem("brotal."+n,t)}catch{}},dr=!0;function Tp(){if(!jn||!jn.leer)return location.reload();dr=!1,cancelAnimationFrame(Yl);try{kr&&kr.cerrar(),Si&&Si.close()}catch{}try{Ce.r.dispose(),Ce.r.forceContextLoss()}catch{}setTimeout(()=>{document.body.innerHTML=Xp;let n=document.createElement("script");n.src="juego.js",document.body.append(n)},60)}var Uh="",Bh="3.9";fe("ver").textContent=h("Versión ")+Bh;var va=Yi.length;var Vl=to.length,N=null,Ce=null,st="carga",Lt=-1,Ol=1,mo=!1,xo=0,Hl=0,zl=-1,bi="",nn=0,En=0,tn=[],Ns=0,Os=1,$i="coop",Dt=null,gt=null,lr=[],hr=0,wp=0,Vh=0,On=null,_o="",Mi=null,Pg=0,ds=Dn("sonido",!0),pp=[0,1,2,3].includes(Dn("volM",2))?Dn("volM",2):2,mp=[0,1,2,3].includes(Dn("volE",3))?Dn("volE",3):3,up={};{let n=Dn("mundo",null),e=Dn("abierto",0);nn=Math.max(0,Math.min(va,Number.isInteger(n)?n:e*4+(Dn("campeon",!1)?4:0))),sn("mundo",nn);for(let t of["partida","equipo","sonido"]){let i=Dn(t,null);i!==null&&sn(t,i)}}var Xn=Dn("estrellas",null),yn=Dn("mejoras",null),Xt=Dn("desafio",null);{let n=Array.isArray(Xn)?Xn:[];Xn=Array.from({length:va},(t,i)=>(Number.isInteger(n[i])?n[i]&7:0)|(i<nn?1:0)),yn=Array.from({length:dh.length},(t,i)=>Array.isArray(yn)&&Number.isInteger(yn[i])?Math.max(0,Math.min(Vl,yn[i])):0);let e=t=>Number.isInteger(t)&&t>0?t:0;Xt={n:e(Xt&&Xt.n),racha:e(Xt&&Xt.racha),mejor:e(Xt&&Xt.mejor),ultimo:Xt&&/^\d{4}-\d\d-\d\d$/.test(Xt.ultimo)?Xt.ultimo:""}}var Wl=n=>(n&1)+(n>>1&1)+(n>>2&1),bg=()=>Xn.reduce((n,e)=>n+Wl(e),0)+Xt.n,gp=()=>{let n=bg()-Tf(yn);return n<0?(yn=yn.map(()=>0),sn("mejoras",yn),bg()):n},Ur=(n=0)=>{let e=new Date;return e.setDate(e.getDate()+n),e.getFullYear()+"-"+String(e.getMonth()+1).padStart(2,"0")+"-"+String(e.getDate()).padStart(2,"0")},yS=()=>Xt.ultimo>=Ur(-1)?Xt.racha:0,Hh=(n,e="")=>'<svg viewBox="0 0 24 24" class="'+(n?"si ":"")+e+'"><path d="M12 1.800l3.100 6.500 7.100.900-5.200 4.900 1.300 7.100L12 17.700l-6.300 3.500 1.300-7.100L1.800 9.200l7.100-.900z" fill="'+(n?"#FFC83D":"rgba(140,165,150,.45)")+'"/></svg>',Cp=n=>[1,2,4].map(e=>Hh(n&e)).join(""),Lg=n=>n.tuto?h("Tutorial"):n.diario?h("Desafío del día"):n.num?Yi[n.num-1].nombre:mn[n.amb].nombre,bo=n=>{let e=n.meta||{t:"corazon"};return wf[e.t].nombre.replace("{v}",e.v).replace("{m}",hi(e.v)).replace("{j}",e.t==="jefe"?ji[n.jefe].nombre:"")},MS=n=>Cf(n).map(e=>({ganar:h("Ganar"),jefe:h("Derrotar al jefe"),rapido:h("Ganar en menos de ")+hi(n.par),tierra:h("Terminar con ")+fh(n)+h(" claros o más"),cuida:n.pierde===1?h("Perder 1 claro como mucho"):h("Perder ")+n.pierde+h(" claros como mucho")})[e]),Fp=(n,e)=>'<div class="metas">'+MS(n).map((t,i)=>"<div>"+Hh(e&1<<i)+"<span>"+t+"</span></div>").join("")+"</div>",Br=()=>vl(nn);_o=ha(Dn("apodo",""));tn=Dn("equipo",null);tn=(Array.isArray(tn)?tn:Br()).filter(n=>Br().includes(n)).slice(0,Xi);En=Math.min(va-1,nn);var Ki=n=>n==="corazon"?h("Corazón"):un[n].nombre,Sg={corazon:h("Corazón de Óxido"),flor:h("Pozo de Óxido"),nido:h("Criadero de Óxido"),espino:h("Garfio de Óxido")},bS={fuego:h("Se prende fuego un claro tuyo"),hielo:h("Se te va a congelar un claro"),rayo:h("Va a caer un rayo en un claro tuyo"),lava:h("Va a brotar lava en un claro tuyo"),veneno:h("Una nube tóxica va a un claro tuyo"),meteorito:h("Cae un meteorito en un claro tuyo")},Ag={lluvia:h("Llueve: 40% más savia, tropa más lenta"),arena:h("Tormenta de arena: tropa lenta, espinos ciegos"),viento:h("Ráfagas: todos corren 70% más"),eclipse:h("Eclipse: poca savia, 70% más crías")},SS={fuego:h("En llamas"),hielo:h("Congelado"),lava:h("Lava"),veneno:h("Nube tóxica")},AS='<svg viewBox="0 0 24 28"><path d="M12 1c5 8 10 12 10 17a10 10 0 0 1-20 0C2 13 7 9 12 1z" fill="#E8A200"/></svg>',cr=n=>'<span class="precio">'+AS+n+"</span>",Dh={vida:[h("Vida"),'<path d="M12 21C5 15 2 12 2 8a5 5 0 0 1 10-2 5 5 0 0 1 10 2c0 4-3 7-10 13z" fill="#E0355F"/>'],ataque:[h("Ataque"),'<path d="M20 2l2 2-9 11-4-4zM7 12l5 5-2 1-2-2-4 5-2-2 5-4-2-2z" fill="#C2480F"/>'],defensa:[h("Defensa"),'<path d="M12 2l9 3v7c0 5-4 8-9 10-5-2-9-5-9-10V5z" fill="#2C6FB5"/>'],cura:[h("Curación"),'<path d="M9 3h6v6h6v6h-6v6H9v-6H3V9h6z" fill="#1F8A4C"/>']},Dl=(n,e,t,i)=>{let s={...xi(n,e)},r=i?xi(n,e+1):null,a=o=>String(o).replace(".",Gr);t&&(s.vida=vi(N,t));let l={vida:s.vida,ataque:s.ataque,defensa:Math.round(s.defensa*100),cura:s.cura};return'<div class="rasgos">'+Object.keys(Dh).map(o=>{let c=o==="defensa"?l[o]+"%":a(l[o]),u=r?o==="defensa"?Math.round(r[o]*100)+"%":a(r[o]):"";return"<span"+(l[o]?"":' class="cero"')+' aria-label="'+Dh[o][0]+" "+c+'"><svg viewBox="0 0 24 24">'+Dh[o][1]+"</svg><b>"+(t&&o==="vida"?Math.ceil(Math.max(0,t.vida))+"/"+c:c)+"</b><small>"+Dh[o][0]+"</small></span>"}).join("")+"</div>"},Eo=(n,e=1)=>Xl(n+e,()=>yi[1][n](e),({espino:6.4,roble:6.8,catapulta:7.4,madre:8.2,diente:6.6,liana:7,carnivora:6.4,magma:6.4,helecho:6.4}[n]||5.6)*(1+(e-1)*.09),{catapulta:1.45,madre:1.6,espino:1.15,roble:1.15,diente:1.2,liana:1.2,carnivora:1.1,magma:1.05}[n]||.95);function Xl(n,e,t=6.2,i=1.1){if(up[n])return up[n];typeof e=="function"&&(e=e());let s=Ce.r,r=new js,a=new qn(32,1,.1,50),l=new jt(e,Ce.mat),o=192,c=document.createElement("canvas"),u=s.getPixelRatio();r.add(l,new Ar("#fff","#8A78C0",2.1));let d=new Er("#FFF1D0",3);return d.position.set(-3,5,5),r.add(d),l.rotation.y=.5,a.position.set(0,i+1.4,t),a.lookAt(0,i,0),s.setPixelRatio(1),s.setSize(o,o,!1),s.setClearColor("#E4F3D4",1),s.render(r,a),c.width=c.height=o,c.getContext("2d").drawImage(s.domElement,0,0),s.setPixelRatio(u),s.setSize(Ce.w,Ce.h,!1),up[n]=c.toDataURL()}var or=n=>N.nodos.findIndex(e=>e.d===1&&n(e)),Nh=n=>N.nodos.findIndex(e=>e.d===n&&e.k==="corazon"),ES=()=>{let n=-1,e=-1;return N.nodos.forEach((t,i)=>{if(t.d||!Lr(N,1,i).length)return;let s=lo(N,1,i,oo(N,1,i));s>e&&(e=s,n=i)}),n},So=[{t:h("Claro"),d:h("Cada círculo del planeta es un claro. Los verdes son tuyos, los grises son salvajes y los naranjas son del Óxido."),h:h("Tocá el claro verde vacío que señala la flecha."),donde:()=>or(n=>!n.k),listo:()=>Lt>=0&&N.nodos[Lt].d===1&&!N.nodos[Lt].k},{t:h("Savia"),d:h("La savia es tu moneda: con ella plantás y mejorás. Está arriba a la izquierda. La Flor solar te da más."),h:h("Plantá una Flor solar en un claro vacío."),da:40,donde:()=>or(n=>!n.k),listo:()=>or(n=>n.k==="flor")>=0},{t:h("Bichos"),d:h("Los bichos son tu tropa: defienden y atacan. El número de cada claro es cuántos hay. Nacen en los Nidos."),h:h("Plantá un Nido en el otro claro vacío."),da:60,donde:()=>or(n=>!n.k),listo:()=>or(n=>n.k==="nido")>=0},{t:h("Clases"),d:h("Hay seis clases de bichos: el blindado aguanta, el veloz llega antes, el taladro rompe muros. Cada Nido cría una."),h:h('Tocá el Nido, después "Cría bichos", y elegí otra clase.'),da:40,donde:()=>or(n=>n.k==="nido"),listo:()=>or(n=>n.cr>0)>=0},{t:h("Atacar"),d:h("Para crecer, tomá claros vecinos. El panel te dice antes si ganás, si está parejo o si perdés."),h:h("Tocá el claro gris que señala la flecha y atacalo."),da:0,donde:ES,listo:()=>N.nodos.filter(n=>n.d===1).length>3},{t:h("Rasgos"),d:h("Cada planta tiene vida, ataque, defensa y curación. Al mejorarla suben. Si no te sirve más, vendela por la mitad."),h:h("Tocá la Flor solar para ver sus rasgos."),donde:()=>or(n=>n.k==="flor"),listo:()=>Lt>=0&&N.nodos[Lt].d===1&&N.nodos[Lt].k==="flor"},{t:h("Etapa"),d:h("Evolucionar te pasa de etapa: tus bichos pegan y aguantan más, y se abren mejoras. Además elegís una mutación."),h:h('Tocá el botón amarillo "Evolucionar" de arriba.'),da:130,donde:()=>-1,listo:()=>N.era[1]>1},{t:h("Corazón"),d:h("Es tu planta principal: si cae, perdés. Podés rodearlo con un muro y sumarle torres que disparan."),h:h("Tocá tu Corazón y hacé un muro."),da:90,donde:()=>Nh(1),listo:()=>N.nodos[Nh(1)]&&N.nodos[Nh(1)].mu>0},{t:h("Reunir"),d:h("Reunir junta en un claro los bichos libres de todos los demás. También podés mandar solo la mitad."),h:h('Tocá un claro tuyo de la frontera y usá "Reunir".'),donde:()=>or(n=>n.k!=="corazon"&&n.k),listo:()=>Rp},{t:h("Ganar"),d:h("Ganás cuando tomás el Corazón de Óxido. Avanzá claro por claro y llegá con mucha tropa."),h:h("Tomá el Corazón de Óxido. Ya podés jugar solo."),da:150,donde:()=>Nh(2),listo:()=>!1}],ur=-1,Rp=!1;function Zl(){Rp=!1,ur=-1,zs(hs(Yf)),N.savia[1]=40,Dg()}function Dg(){ur++;let n=So[ur];n.da&&(N.savia[1]=Math.max(N.savia[1],n.da)),st="evo",n.listo()&&(Lt=-1),bi="",fi(),ni(h('<p class="nota2">Tutorial, ')+(ur+1)+h(" de ")+So.length+"</p><h2>"+n.t+"</h2><p>"+n.d+"</p><p><b>"+n.h+"</b></p>",[[h("Entendido"),()=>{ii();let e=n.donde();e>=0&&Ce.mirar(e)},"v"],[h("Salir del tutorial"),An,"c"]])}function TS(){if(!N||!N.pl.tuto||st!=="jugar")return;let n=So[ur];if(n.listo()){qe("toma"),Dg();return}n.da&&(N.savia[1]=Math.max(N.savia[1],n.da*.999))}var wS=[[h("Claro"),h("Cada círculo del planeta. Verde es tuyo, azul de tu aliado, gris salvaje y naranja del Óxido o de tu rival. En cada claro entra una planta.")],[h("Corazón"),h("La planta principal de cada bando. Quien pierde el suyo pierde la batalla. Siempre guarda una parte de su tropa.")],[h("Óxido"),h("Tu enemigo: oxida el planeta y maneja sus claros con la inteligencia del juego.")],[h("Savia"),h("La moneda. Sirve para plantar, mejorar, evolucionar y construir. El número verde es cuánta entra por segundo.")],[h("Bichos"),h("La tropa. El número de cada claro dice cuántos hay ahí. Defienden donde están y atacan los claros vecinos.")],[h("Clase de bicho"),()=>Ni.map(n=>n.nombre+": "+n.corto+".").join(" ")+h(" La elegís en cada Nido, Corazón, Hongo nodriza y Árbol madre.")],[h("Vida"),h("Lo que resiste una planta cuando se quedó sin bichos que la defiendan.")],[h("Ataque"),h("Cuántos bichos por segundo le saca una planta a quien la sitia.")],[h("Defensa"),h("Cuánto menos daño recibe la planta y su tropa.")],[h("Curación"),h("Cuánta vida recupera por segundo. También ayuda a las plantas vecinas.")],[h("Nivel"),h("Lo que mejora una planta: de 1 a 3. Para subirlo hace falta savia y una etapa igual o mayor.")],[h("Etapa"),h("Lo que evoluciona tu bando: de 1 a 4. Mejora a todos tus bichos y abre niveles y clases nuevas.")],[h("Mutación"),h("La ventaja que elegís al evolucionar. Dura toda la batalla.")],[h("Muro"),h("Protege al Corazón: hay que romperlo antes de tocar a la tropa o a la planta. Se repara solo cuando nadie ataca.")],[h("Torres"),h("Le disparan a los enemigos que se acercan al Corazón.")],[h("Reunir"),h("Junta en un claro los bichos libres de los demás: todos o la mitad.")],[h("Vender"),h("Saca una planta y devuelve la mitad de lo que costó, con mejoras incluidas. El claro queda libre.")],[h("Plantas especiales"),h("Ganás una cada 4 mundos y llevás hasta 3 a cada batalla.")],[h("Objetivo"),h("Casi siempre es tomar el Corazón de Óxido. En algunos mundos es otro: tener cierta cantidad de claros, aguantar un tiempo, cuidar el claro dorado o ganar sin Nidos.")],[h("Estrellas"),h("Hay tres por mundo: ganar, hacerlo rápido y perder pocos claros. Podés juntarlas en intentos distintos.")],[h("Mejoras"),h("Lo que comprás con estrellas. Quedan para siempre, menos en las partidas de a dos.")],[h("Jefe"),h("Un gigante cada 10 mundos. Camina hacia tus claros y protege el Corazón de Óxido: se gana derrotándolo a él. La vida que pierde no la recupera.")],[h("Orden automática"),h("Un claro manda solo su tropa a otro, o todos los que crían mandan al que elijas. Los puntos claros muestran el camino.")],[h("Desafío del día"),h("Un mundo nuevo por día con una regla rara y tres plantas prestadas. Si ganás días seguidos, sube tu racha.")],[h("Ambiente"),h("Cambia cada 4 mundos y trae su peligro: rayos, lava, hielo, eclipses. El círculo rojo avisa dónde va a golpear.")]];function Ng(){Ai(h("Cómo se juega"),n=>{n.append(Be("p","nota",h("Una batalla corta que explica cada concepto a medida que lo usás. Es opcional y no cambia tu avance.")),Bt(h("Empezar el tutorial"),"bot f grande",Zl),Be("h3","",h("Conceptos")));let e=Be("dl","conceptos");wS.forEach(([t,i])=>e.append(Be("dt","",t),Be("dd","",typeof i=="function"?i():i))),n.append(e)})}function An(){Dt&&ps(),st="menu",Lt=-1,fe("modal").hidden=fe("hoja").hidden=!0,fe("juego").hidden=!0,fe("menu").hidden=!1;let n=En<nn;N=hs(En),N.nodos.forEach((e,t)=>{if(!e.d&&t%3===0&&(e.d=n?1:2),n&&e.d===2&&(e.d=1,e.k&&(e.k="flor",e.n=1)),n&&e.d===1&&!e.k&&t%2){let i=[...la,...Br()];e.k=i[t%i.length],e.n=1+t%2}}),Ce.alza=.6,Ce.cargar(N),Ce.distMeta=51+Ce.extra*4.4,Kl(),Ug(),Ip()}var Oh=null;window.alVersion=n=>{Oh=n,st==="menu"&&Ip()};var xp=!1;function Ip(){Oh==="nueva"&&!xp&&fe("hoja").hidden&&(Oh=null,fe("carga").textContent=h("Actualizando Zarvia…"),fe("carga").hidden=!1,setTimeout(()=>jn.aplicar(),500)),fe("bNueva").hidden=Oh!=="instalar",Uh&&(fe("bNueva").hidden=!1,fe("bNueva").textContent=h("Zarvia se mudó: pasate"),fe("bNueva").onclick=Rg,Dn("mudanza","")!==Ur()&&fe("hoja").hidden&&fe("modal").hidden&&setTimeout(()=>{st==="menu"&&fe("hoja").hidden&&fe("modal").hidden&&Dn("mudanza","")!==Ur()&&(sn("mudanza",Ur()),Rg())},900))}function Ug(){let n=Yi[En],e=mn[n.amb],t=En<=nn;fe("pNom").textContent=n.num+". "+n.nombre,fe("pEst").innerHTML=t?Cp(Xn[En]):"",fe("pFra").textContent=t?n.regla?Ls[n.regla].nombre+". "+(n.meta.t==="corazon"?"":bo(n)+"."):n.meta.t==="corazon"?e.regla:bo(n)+".":h("Se abre al ganar el mundo ")+(n.num-1)+".",fe("jugar").textContent=t?En<nn?h("Volver a jugar"):h("A brotar"):h("Cerrado"),fe("jugar").classList.toggle("no",!t),fe("ant").classList.toggle("no",!En),fe("sig").classList.toggle("no",En===va-1),fe("seguir").hidden=!Og(),fe("bMejoras").innerHTML=h("Mejoras")+(CS()?'<span class="punto"></span>':""),fe("bDia").innerHTML=h("Desafío del día")+(Xt.ultimo===Ur()?"":'<span class="punto"></span>')}var CS=()=>{let n=gp();return yn.some(e=>e<Vl&&to[e]<=n)};function Bg(){if(En>nn)return qe("no");let n=Yi[En],e=mn[n.amb];qe("toque"),ni("<h2>"+n.num+". "+n.nombre+"</h2><p><b>"+bo(n)+".</b> "+(n.jefe>=0?ji[n.jefe].corto+" ":"")+e.nombre+": "+e.regla.charAt(0).toLowerCase()+e.regla.slice(1)+"</p>"+(n.regla?"<p><b>"+Ls[n.regla].nombre+".</b> "+Ls[n.regla].dato+"</p>":"")+Fp(n,Xn[En])+h('<p class="nota2">Podés juntar las estrellas en intentos distintos.</p>'),[[h("Jugar"),()=>$l(null),"v"],[h("Cerrar"),()=>{fe("modal").hidden=!0},"c"]])}function Og(){let n=Dn("partida",null);return n&&n.v===2&&!n.fin&&n.modo==="solo"&&n.pl&&Array.isArray(n.nodos)&&n.nodos.length===n.pl.n&&Array.isArray(n.esc)&&Array.isArray(n.mut)&&n.mut.length===4&&mn[n.pl.amb]?n:null}var Jl=()=>Date.now()%1e6+7;function $l(n){zs(n||hs(En,{semilla:Jl(),mazo:tn,mej:yn}))}function Pp(n){let e=ph(n||Ur());zs(hs(e,{mazo:e.presta,mej:yn}))}function zh(){if(N.pl.tuto)return Zl();if(N.pl.diario)return Pp(N.pl.diario);N.pl.num?(En=N.pl.num-1,$l(null)):zs(hs(ca(N.pl.amb,Os),{semilla:Jl(),mazo:tn,mej:yn}))}function zs(n){N=n,ga=-1,Ao=[],N.pl.num&&(En=N.pl.num-1),Lt=-1,xo=0,Ol=1,lr=[],hr=0,fe("vel").textContent="x1",fe("vel").hidden=!!gt,Hl=0,fe("aviso").className="",fe("hoja").hidden=!0,Ce.cargar(N),Ce.alza=3.1,Ce.dist=64+Ce.extra*2,Ce.distMeta=39+Ce.extra,st="jugar",fe("menu").hidden=!0,fe("modal").hidden=!0,fe("juego").hidden=!1,fe("panel").hidden=fe("aviso").hidden=fe("barra").hidden=!1,Bs=[],fe("voces").hidden=!0,fe("mini").hidden=N.nodos.length<24,fe("voz").hidden=!gt||!(N.modo==="coop"||di()),bi="",fi(),Kl()}function Kl(){Ce.medir(innerWidth,innerHeight,100,st==="menu"?fe("abajo").offsetHeight-20:fe("panel").offsetHeight+10);let n=fe("rotulos"),e=Math.min(2,devicePixelRatio||1);n.width=innerWidth*e,n.height=innerHeight*e}function ni(n,e){fe("caja").innerHTML=n;let t=document.createElement("div");t.style.cssText="display:flex;flex-direction:column;gap:8px",e.forEach(([i,s,r])=>{let a=document.createElement("button");a.className="bot "+(r||""),a.textContent=i,a.onclick=s,t.appendChild(a)}),fe("caja").appendChild(t),fe("modal").hidden=!1}function Lp(){if(st!=="jugar")return;st="pausa";let n=[ds?h("Sonido: sí"):h("Sonido: no"),t=>{Vg(),t.target.textContent=ds?h("Sonido: sí"):h("Sonido: no")},"c"],e=[h("Gráficos ")+zg[Qi],FS,"c"];if(gt)return ni("<h2>"+(di()?h("Partida en equipo"):h("Partida de a dos"))+h("</h2><p>La batalla sigue mientras mirás esto.</p>"),[[h("Seguir"),ii,"v"],n,e,[h("Abandonar la partida"),An,"c"]]);N.pl.tuto||sn("partida",N),ni(h("<h2>Pausa</h2><p>")+(N.pl.num?h("Mundo ")+N.pl.num+", ":"")+Lg(N.pl)+". "+hi(N.t)+h(" de batalla.</p>")+(N.pl.par?"<p><b>"+bo(N.pl)+".</b></p>"+(N.pl.num?Fp(N.pl,Xn[N.pl.num-1]):""):""),[[h("Seguir"),ii,"v"],n,e,[h("Empezar de nuevo"),zh,"c"],[h("Salir al menú"),An,"c"]])}var ii=()=>{fe("modal").hidden=!0,st="jugar"},hi=n=>Math.floor(n/60)+":"+String(Math.floor(n%60)).padStart(2,"0"),yo=["auto",2,1,0],zg={auto:h("automáticos"),2:h("altos"),1:h("medios"),0:h("bajos")},Qi=Dn("graf","auto");yo.includes(Qi)||(Qi="auto");var kg=()=>{if(Qi!=="auto")return Qi;let n=Dn("grafAuto",null);return[0,1,2].includes(n)?n:/iPhone|iPad|iPod/.test(navigator.userAgent)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1?1:2};function FS(n){Gg(yo[(yo.indexOf(Qi)+1)%yo.length]),qe("toque"),n.currentTarget.textContent=h("Gráficos ")+zg[Qi]}function Gg(n){Qi=n,sn("graf",Qi),Qi==="auto"&&sn("grafAuto",null),Ce.calidad(kg()),Bl=Ul=0,st==="menu"&&Ce.cargar(N)}function Vg(){ds=!ds,sn("sonido",ds),!ds&&Si?Si.suspend():qe("toque")}function Hg(n){st="fin",Lt=-1,Ce.temblor=1.4,qe(n===1?"gana":"pierde"),fs(250);let e=N.pl.num,t=nn,i=N.modo==="solo",s=i?Ff(N):0,r=i?rx():null;i&&sn("partida",null);let a=null,l=0;n===1&&e&&(l=Wl(s&~Xn[e-1]),Xn[e-1]|=s,sn("estrellas",Xn));let o=!1;if(n===1&&N.pl.diario&&N.pl.diario>Xt.ultimo){let u=new Date(N.pl.diario+"T12:00:00");u.setDate(u.getDate()-1);let d=u.getFullYear()+"-"+String(u.getMonth()+1).padStart(2,"0")+"-"+String(u.getDate()).padStart(2,"0");o=!0,Xt={n:Xt.n+1,racha:Xt.ultimo===d?Xt.racha+1:1,mejor:0,ultimo:N.pl.diario,m0:Xt.mejor},Xt.mejor=Math.max(Xt.m0,Xt.racha),delete Xt.m0,sn("desafio",Xt)}n===1&&(N.nodos.forEach((u,d)=>{u.d!==1&&!Ui(u.d)&&(u.d=N.modo==="coop"&&d%2?3:1,u.k=null,u.n=0),u.fx=u.ax=null}),e&&e>nn&&(nn=e,sn("mundo",nn),a=Br().find(u=>!vl(t).includes(u)),a&&tn.length<Xi&&(tn.push(a),sn("equipo",tn)))),N.esc=[],N.cl.on=null,fe("barra").hidden=fe("panel").hidden=fe("aviso").hidden=fe("modal").hidden=!0,fe("panel").hidden=fe("aviso").hidden=!0;let c=N;setTimeout(()=>{if(N!==c||st!=="fin")return;if(!i)return KS(n);if(N.pl.tuto)return ni(n===1?h('<h2>Ya sabés jugar</h2><p>Terminaste el tutorial. Los conceptos quedan en "Cómo se juega".</p>'):h("<h2>Tu Corazón se oxidó</h2><p>Pasa. Probá de nuevo o andá directo al primer mundo.</p>"),[...n===1?[]:[[h("Repetir el tutorial"),Zl,"v"]],[h("Ir a los mundos"),An,n===1?"v":"c"]]);let u=[h("Ver el resumen"),()=>ox(r),"c"],d=n===1?"":ax(r);if(N.pl.diario)return ni(n===1?h("<h2>Desafío ganado</h2><p>")+hi(N.t)+h(" de batalla.")+(o?h(" Sumaste una estrella. Racha: ")+(Xt.racha===1?h("1 día"):Xt.racha+h(" días"))+".":"")+h(" Mañana hay otro.</p>"):h("<h2>Tu Corazón se oxidó</h2><p>Aguantaste ")+hi(N.t)+". "+d+h(" Podés probar de nuevo las veces que quieras.</p>"),[...n===1?[[h("Salir al menú"),An,"v"],u]:[[h("Otra vez"),zh,"v"],u,[h("Salir al menú"),An,"c"]]]);if(!e)return ni(n===1?h("<h2>Ganaste</h2><p>")+hi(N.t)+h(" de batalla.</p>"):h("<h2>Tu Corazón se oxidó</h2><p>Aguantaste ")+hi(N.t)+". "+d+"</p>",[[h("Otra vez"),zh,"v"],u,[h("Salir al menú"),An,"c"]]);if(n!==1)return ni(h("<h2>Tu Corazón se oxidó</h2><p>Aguantaste ")+hi(N.t)+". "+d+"</p>",[[h("Otra vez"),zh,"v"],u,...Br().length?[[h("Cambiar mis plantas"),()=>{An(),Xh()},"c"]]:[],[h("Salir al menú"),An,"c"]]);let f=e===va,g=!f&&Yi[e].amb!==N.pl.amb?mn[Yi[e].amb]:null,x=[f?h("Volver al menú"):h("Mundo ")+(e+1),()=>{f?An():(En=e,$l(null))},"v"];ni("<h2>"+(f?h("El Óxido se terminó"):Lg(N.pl)+h(" volvió a brotar"))+'</h2><div class="grandes">'+Cp(s)+h("</div><p>Ganaste en ")+hi(N.t)+"."+(l?l===1?h(" Una estrella nueva."):" "+l+h(" estrellas nuevas."):"")+(f?h(" Completaste los 102 mundos."):e===50?h(" Empieza la segunda vuelta: planetas más grandes y reglas especiales."):"")+(g?h(" Ahora viene ")+g.nombre+": "+g.regla.charAt(0).toLowerCase()+g.regla.slice(1):"")+"</p>"+(s<7?Fp(N.pl,Xn[e-1]):"")+(a?'<div class="premio"><img alt="" src="'+Eo(a,2)+h('"><div><b>Planta nueva: ')+Ki(a)+"</b><span>"+Wh(un[a].dato(1))+h(".</span><span>Plantarla cuesta ")+cr(un[a].costo)+"</span></div></div>":""),[x,u,...a&&!tn.includes(a)?[[h("Elegir qué plantas llevo"),()=>{An(),Xh()},"c"]]:[],...f?[]:[[h("Salir al menú"),An,"c"]]])},3400)}var Wh=n=>n.charAt(0).toUpperCase()+n.slice(1),RS=()=>({fuego:h("Cuando un claro titila en rojo, sacá la tropa: se está por prender."),hielo:h("No dejes toda la tropa en un solo claro: si se congela, no sale."),rayo:h("Repartí la tropa: un rayo mata la mitad de la que encuentre."),arena:h("Atacá entre una tormenta de arena y la siguiente."),lava:h("Corré la tropa apenas veas el aviso de lava."),esporas:h("Repartí los nidos: la nube tóxica frena las crías."),meteoritos:h("Tenés 5 segundos para vaciar el claro donde va a caer."),viento:h("Aprovechá la ráfaga para atacar lejos y volver."),cristal:h("Los espinos llegan más lejos: poné uno cerca de cada frontera."),eclipse:h("Juntá savia antes del eclipse y criá tropa mientras dura."),origen:h("Repartí la tropa y guardá savia para el eclipse.")})[mn[N.pl.amb].id]||h("Plantá espinos en la frontera y no dejes claros sin tropa.");function Wg(){let n=N.era[1];if(st!=="jugar")return;if(n>=4)return rn(h("Ya estás en la última etapa."));if(N.savia[1]<Ps[n])return rn(h("Te faltan ")+Math.ceil(Ps[n]-N.savia[1])+h(" de savia para evolucionar."));st="evo";let e=no[n+1];fe("caja").innerHTML=h("<h2>Etapa ")+(n+1)+h("</h2><p>Todos tus bichos pegan y aguantan más")+(n<3?h(", y tus plantas pueden subir a nivel ")+(n+1):"")+h(". Cuesta ")+cr(Ps[n])+h('. Elegí una mutación:</p><div class="fila"></div><button class="bot c">Ahora no</button>');let t=fe("caja").querySelector(".fila");e.forEach(([i,s,r])=>{let a=document.createElement("button"),l=[...N.mut[1],i],o=i==="espinas"?Xl("espino3",yi[1].espino(3),7.4,1.4):Xl("b"+(n+1)+l.join(),Cl(n+1,l),i==="titanes"?2.5:3,.42);a.className="carta",a.innerHTML='<img alt="" src="'+o+'">'+s+"<small>"+r+"</small>",a.onclick=()=>{Oi("evolucionar",i)&&(gt==="anfitrion"&&lr.push({e:"evoluciona",d:1}),ii(),Dp(1),bi="",fi())},t.appendChild(a)}),fe("caja").querySelector(".bot").onclick=ii,fe("modal").hidden=!1,qe("toque")}function Dp(n){N.nodos.forEach((e,t)=>{e.d===n&&e.k&&(Ce.rebote(t),Ce.chispas(e.p,n===1?["#FFF2A8","#B9F27C","#FF9BD2"]:Ds[n],e.k==="corazon"?50:9,1.3,2),e.k==="corazon"&&(Ce.onda(e.p,n===1?"#FFF2A8":Ds[n][0],6),n===1&&Ce.mirar(t)))}),n===1?(Ce.temblor=.7,qe("evo"),fs(80)):(rn(Or(n)+h(" evolucionó a la etapa ")+N.era[n]+".",ci(n)),qe(ci(n)?"mal":"toma"))}var di=()=>!!oi[N.modo],kh=()=>N.modo==="duelo"||di(),Or=n=>N.nom&&N.nom[n]?N.nom[n]:Ui(n)?h("Tu aliado"):kh()?h("Tu rival"):h("El Óxido");function Oi(n,e,t){let i=Al(N,1,[n,e,t]);return i&&n==="reunir"&&(Rp=!0),i&&gt==="invitado"&&(Pg=performance.now(),Dt.seguro({k:"o",n:++wp,o:[n,e,t??null]})),i}function rn(n,e,t=-1){fe("aviso").textContent=n,fe("aviso").className=e?"mal":"",Hl=3.6,zl=t}function IS(){if(N.pl.tuto)return ur>=0?So[ur].h:"";let n=e=>N.nodos.some(t=>t.d===1&&t.k===e);if(N.cl.on&&Ag[N.cl.on])return Ag[N.cl.on];if(N.modo==="coop"&&N.t<12)return h("Los azules son de tu amigo y los dirige él. Si cae cualquiera de los dos Corazones, pierden.");if(N.modo==="duelo"&&N.t<12)return h("Tomá el Corazón de tu rival antes de que tome el tuyo.");if(di()){if(N.t<12)return h("Gana el equipo que toma todos los Corazones del otro.");if(!N.nodos.some(e=>e.d===1))return h("Te quedaste sin claros. Tu equipo sigue jugando.");if(N.t>200)return""}return N.t<10&&N.pl.meta&&N.pl.meta.t!=="corazon"?bo(N.pl)+".":N.pl.diario&&N.t<18?Ls[N.pl.regla].dato:N.pl.num&&N.pl.regla&&N.t<26?N.t<10?bo(N.pl)+".":Ls[N.pl.regla].nombre+". "+Ls[N.pl.regla].dato:N.pl.num!==1?N.t<(N.pl.meta&&N.pl.meta.t!=="corazon"?18:9)?mn[N.pl.amb].regla:"":n("flor")?n("nido")?N.nodos.filter(e=>e.d===1).length<4?h("Tocá un claro vecino y atacalo cuando diga que ganás."):N.era[1]<2?h("Juntá ")+Ps[1]+h(" de savia y tocá Evolucionar."):N.t<200?h("Buscá el Corazón de Óxido y tomalo."):"":h("Bien. Ahora un Nido, que cría bichos."):h("Tocá un claro verde vacío y plantá una Flor solar.")}var Eg=0;function fi(){if(!N||st==="fin"||fe("juego").hidden)return;let n=N.era[1],e=Ps[n];fe("sav").textContent=Math.floor(N.savia[1]),fe("ren").textContent="+"+Sl(N,1).toFixed(1).replace(".",Gr),fe("evo").style.setProperty("--p",n<4?Math.min(1,N.savia[1]/e):1),fe("evo").classList.toggle("lista",n<4&&N.savia[1]>=e),fe("evoT").textContent=n<4?N.savia[1]>=e?h("Evolucionar"):h("Etapa ")+n+": "+Math.floor(N.savia[1])+"/"+e:h("Etapa 4");let t=fe("estadoRed");if(gt){let i=Dt.silencio>4?"corte":Dt.directo?"directo":"servidor";t.hidden=i!=="corte",i==="corte"&&(t.textContent=h("Se cortó con ")+(di()?h("la partida"):N.modo==="coop"?h("tu aliado"):h("tu rival"))+h(". Esperando ")+Math.max(0,Math.ceil(25-Dt.silencio))+" s…")}else t.hidden=!0;{let i=N.nodos.find(s=>s.d===1&&s.k==="corazon");if(i){let s=i.vida/vi(N,i);s<.5&&Eg>=.5&&(rn(h("¡Tu Corazón va por la mitad de vida!"),!0,N.nodos.indexOf(i)),qe("alerta")),Eg=s}}if(PS(),Hl<=0){let i=IS();fe("aviso").textContent=i,fe("aviso").className="",fe("aviso").hidden=!i,zl=-1}else fe("aviso").hidden=!1;DS()}function PS(){let n=fe("metaHud"),e=N.pl.meta,t=N.jefe,i=e&&e.t;if(n.hidden=!i||i==="corazon",n.hidden)return;let s="",r=0,a=N.nodos.filter(l=>l.d===1).length;n.className=i==="rescate"?"oro":"",i==="sinnido"?s=h("Mundo sin Nidos"):i==="jefe"?(s=ji[t.c].nombre+" "+Math.ceil(t.n)+"/"+t.max,r=t.n/t.max):i==="conquista"?(s=h("Tus claros: ")+a+h(" de ")+e.v,r=a/e.v):i==="aguante"?(s=h("Aguantá ")+hi(Math.max(0,e.v-N.t)),r=N.t/e.v):(s=N.mt?h("Aguantá el claro dorado: ")+Math.floor(N.mt)+h(" de ")+e.v+" s":h("Tomá el claro dorado"),r=N.mt/e.v),(i==="conquista"||i==="aguante")&&(n.className="oro"),n.lastChild.textContent=s,n.firstChild.style.setProperty("--p",Math.max(0,Math.min(1,r)))}var ga=-1,Ao=[],LS=n=>n.auto>=0?h("manda a otro claro"):h("ninguna");function vp(){if(st!=="jugar"||Lt<0)return;let n=Lt,e=N.nodos[n],t=Ir(e.k)||bl(N,e)>0,i=N.nodos.filter(s=>s.d===1&&s.auto===n).length;st="evo",qe("toque"),ni(h("<h2>Orden automática</h2><p>La tropa que se junta en un claro sale sola hacia otro, sin que la toques. Dura hasta que la quites o pierdas el destino.")+(i?h(" Ahora ")+(i===1?h("1 claro manda"):i+h(" claros mandan"))+h(" acá."):"")+"</p>",[...t?[[e.auto>=0?h("Cambiar adónde manda este claro"):h("Que este claro mande a otro"),()=>{ii(),ga=n,fi()},"v"]]:[],[h("Que todos los que crían manden acá"),()=>{ii();let s=Oi("todos",n);rn(s?(s===1?h("1 claro va a mandar"):s+h(" claros van a mandar"))+h(" su tropa acá."):h("Todavía no tenés otros claros que críen.")),qe(s?"marcha":"no"),xa(),bi="",fi()},t?"c":"v"],...e.auto>=0?[[h("Quitar la orden de este claro"),()=>{ii(),Oi("auto",n,-1),xa(),bi="",fi()},"c"]]:[],...N.nodos.some(s=>s.d===1&&s.auto>=0)?[[h("Quitar todas las órdenes"),()=>{ii(),N.nodos.forEach((s,r)=>{s.d===1&&s.auto>=0&&Oi("auto",r,-1)}),xa(),bi="",fi()},"c"]]:[],[h("Cerrar"),ii,"c"]])}function xa(){Ao=[],!(!N||st==="menu")&&N.nodos.forEach((n,e)=>{if(n.d!==1||!(n.auto>=0))return;let t=ro(N,1,e,n.auto);t&&Ao.push(t)})}function Bt(n,e,t,i){let s=document.createElement("button");return s.className=e+(i?" no":""),s.innerHTML=n,s.onclick=t,s}var _p=n=>fr?{comun:"basic",blindado:"armored",veloz:"fast",escupidor:"spitters",taladro:"drillers",sanador:"healers"}[n.id]:{comun:"comunes",veloz:"veloces"}[n.id]||n.nombre.toLowerCase()+(/[rn]$/.test(n.nombre)?"es":"s"),go=n=>{let e=n.map((t,i)=>[t,i]).filter(t=>t[0]>.05).sort((t,i)=>i[0]-t[0]);return e.length===1?e[0][1]?_p(Ni[e[0][1]]):"":e.slice(0,3).map(([t,i])=>Math.round(t*100)+"% "+_p(Ni[i])).join(", ")},pa=-1;function DS(){let n=fe("panel"),e=Lt>=0?N.nodos[Lt]:null,t=N.savia[1],i,s,r=e?N.nodos.reduce((x,A,m)=>x+(A.d===1&&m!==Lt?ua(N,A):0),0):0,a=e&&(e.ax?h("Aviso: ")+{fuego:h("Fuego"),hielo:h("Hielo"),rayo:h("Rayo"),lava:h("Lava"),veneno:h("Nube tóxica"),meteorito:h("Meteorito")}[e.ax]:SS[e.fx]),l=x=>x+(x===1?h(" bicho"):h(" bichos")),o=()=>Bt(pa===Lt?h("¿Seguro? <b>+")+xl(e)+"</b>":h("Vender ")+cr("+"+xl(e)),"bot "+(pa===Lt?"f":"c"),()=>{if(pa!==Lt){pa=Lt,bi="",fi();return}pa=-1;let x=Oi("vender",Lt);x&&(rn(h("Vendida por ")+x+h(" de savia. El claro quedó libre.")),Ce.chispas(e.p,["#FFC83D","#FFF2A8"],20,1),qe("planta"),bi="",fi())}),c=()=>{let x=Ni[e.cr];return Bt(h("Cría bichos<b>")+_p(x)+"</b>","",Xg)},u=(x,A)=>Bt(x,"bot c",()=>{let m=Oi("reunir",Lt,A);rn(m?h("Marchan ")+m+h(" bichos."):h("No hay bichos libres para mover.")),qe(m?"marcha":"no")},!r),d=()=>Ui(e.d)?[u(h("Ayudar con la mitad de mis bichos"),.5)]:[u(h("Reunir todos"),1),u(h("Reunir mitad"),.5)],f=()=>Bt(h("Orden automática<b>")+LS(e)+"</b>","",vp),g=(...x)=>{let A=document.createElement("div");return A.className="duo",A.append(...x),A};if(ga>=0)i="eligiendo",s=()=>n.append(Nr(h("¿Adónde manda?"),""),vo(h("Tocá en el planeta uno de tus claros.")),fa(Bt(h("Cancelar"),"bot c",()=>{ga=-1,bi="",fi()})));else if(!e)i="nada"+N.modo+(N.jefe?"j":""),s=()=>{n.append(Nr(h("Tocá un claro del planeta"),""),fa(Bt(h("Mi Corazón"),"bot c",()=>kl(1)),...N.modo==="coop"?[Bt(h("Mi amigo"),"bot c",()=>kl(3))]:di()?[Bt(h("Mi equipo"),"bot c",()=>Tg(Ui))]:[],N.jefe?Bt(h("Ver al jefe"),"bot c",()=>{let x=N.jefe.i;Ql(x),Ce.mirar(x)}):Bt(N.modo==="coop"||di()?h("Enemigo"):h("Corazón enemigo"),"bot c",()=>di()?Tg(ci):kl(2))))};else if(e.d===1){let x=e.k==="corazon"?N.era[1]:e.n,A=Ml(N,1),m=e.k&&e.k!=="corazon"&&e.n<3?yl(e):0,v=[...la,...N.mazo[1]].filter(w=>Fr(N,1,w)||w==="nido"),b=so(N,1),P=Pr(N,Lt);i=["mio",Lt,e.auto,P,pa,e.cr,e.mu,e.to,Math.ceil(e.mv),N.era[1],t>=Ka,t>=(ra.costo[e.mu]||0),t>=(ir.costo[e.to]||0),go(e.mx),e.k,x,A,Math.floor(e.tr),Math.ceil(e.vida),r>0,t>=m,a,v.map(w=>t>=un[w].costo).join()].join(),s=()=>{let w=(P?h("¡Está el jefe! "):"")+(a?a+" · ":"")+l(Math.floor(e.tr))+(e.tr>=1&&go(e.mx)?": "+go(e.mx):"");if(e.k)if(e.k==="corazon")n.append(Nr(h("Corazón, etapa ")+x,w),Nl(Dl("corazon",x,e)),g(c(),f()),NS(e),fa(...d()));else{let L=un[e.k].dato;if(n.append(Nr(Ki(e.k)+h(", nivel ")+e.n,w),Nl(Dl(e.k,e.n,e)),Ir(e.k)?g(c(),f()):vo(Wh(L(e.n))+"."),...Ir(e.k)?[]:[g(f())]),e.n<3){let T=document.createElement("p"),y=xi(e.k,e.n+1);T.className="prox",T.innerHTML=h("<b>Nivel ")+(e.n+1)+"</b> "+cr(m)+" "+L(e.n+1)+h(". Vida ")+y.vida+".",n.append(T)}n.append(fa(...e.n>=3?[]:[e.n>=A?Bt(h("Falta evolucionar"),"bot c",Wg):Bt(h("Subir ")+cr(m),"bot v",()=>{Oi("subir",Lt)?(Ce.rebote(Lt),Ce.chispas(e.p,["#FFF2A8","#B9F27C"],24,1.1,1.5),qe("planta")):(rn(h("Te falta savia.")),qe("no"))},t<m)],...d(),o()))}else{let L=document.createElement("div");L.className="plantar"+(v.length>3?" seis":""),L.append(...v.map(T=>Bt('<img alt="" src="'+Eo(T)+'"><span>'+Ki(T)+"<small>"+(b&&T==="nido"?h("no va en este mundo"):un[T].corto)+"</small>"+cr(un[T].costo)+"</span>","carta",()=>{if(b&&T==="nido"){rn(h("En este mundo se gana sin Nidos. Tu Corazón cría bichos más rápido.")),qe("no");return}Oi("construir",Lt,T)?(Ce.chispas(e.p,["#B9F27C","#FFF2A8"],18,1),qe("planta"),fs(15)):(rn(h("Te falta savia: ")+Ki(T)+h(" cuesta ")+un[T].costo+"."),qe("no"))},t<un[T].costo||b&&T==="nido"))),n.append(Nr(h("Claro libre"),w),L,fa(...d(),Bt(h("Que vengan solos"),"bot c",vp)))}}}else if(Ui(e.d))i=["ali",Lt,e.d,e.k,e.n,Math.floor(e.tr),Math.ceil(e.vida),r>0,a].join(),s=()=>n.append(Nr(e.k?Ki(e.k)+h(" de tu amigo"):h("Claro de tu amigo"),(di()?Or(e.d)+" · ":"")+(a?a+" · ":"")+l(Math.floor(e.tr))),...e.k?[Nl(Dl(e.k,Is(N,e),e))]:[],vo(h("Lo dirige tu amigo: vos no le das órdenes. Si lo atacan, podés mandarle bichos tuyos, que pasan a ser de él.")),fa(...d()));else{let x=oo(N,1,Lt,mo?.5:1),A=Lr(N,1,Lt).length,m=A?lo(N,1,Lt,x):0,v=A?x<1?1:m>1.35?4:m>.8?3:2:0,b=kh()||!Sg[e.k],P=ci(e.d);jf=Pr(N,Lt),pro=ao(N,1,Lt),i=["otro",Lt,jf?Math.ceil(N.jefe.n):0,pro,e.d,e.k,e.n,Math.ceil(e.tr),x,v,mo,a,Math.ceil(e.vida),Math.ceil(e.mv),e.to,go(e.mx)].join(),s=()=>{var w;if(jf){let L=N.jefe,T=ji[L.c];n.append(Nr(T.nombre,Math.ceil(L.n)+h(" de vida")),vo(T.corto+" "+[h("Está lejos: acercate tomando claros."),h("No tenés bichos libres al lado."),h("Con ")+x+h(" bichos no alcanza, pero la vida que le saques no la recupera."),h("Con ")+x+h(" bichos está parejo."),h("Con ")+x+h(" bichos lo derrotás.")][v]))}else n.append(Nr(P?e.k?b?Ki(e.k)+(kh()?h(" rival"):h(" de Óxido")):Sg[e.k]:kh()?h("Claro rival"):h("Claro oxidado"):h("Claro salvaje"),(P&&di()?Or(e.d)+" · ":"")+(a?a+" · ":"")+Math.ceil(e.tr)+h(" defienden")+(go(e.mx)?": "+go(e.mx):"")),...P&&e.k?[Nl(Dl(e.k,Is(N,e),e))]:[],vo(pro?h("El jefe protege este Corazón. Derrotalo a él para ganar."):[h("Está lejos: primero tomá un claro vecino."),h("No tenés bichos libres al lado."),h("Con ")+x+h(" bichos perdés."),h("Con ")+x+h(" bichos está parejo."),h("Con ")+x+h(" bichos ganás.")][v]+(e.mu?h(" Tiene un muro de ")+Math.ceil(e.mv)+h(": los taladros lo rompen el triple de rápido."):"")+(P&&e.k&&b?" "+Wh(((w=un[e.k])==null?void 0:w.dato(e.n))||"")+".":"")));A&&!pro&&n.append(fa(Bt(h("Atacar con ")+x,"bot f",()=>{Oi("atacar",Lt,mo?.5:1)?(rn(h("¡Al ataque!")),qe("marcha"),fs(20)):qe("no")},x<1),Bt(mo?h("Va la mitad"):h("Van todos"),"bot c",()=>{mo=!mo,qe("toque")})))}}if(i!==bi){let x=n.offsetHeight;bi=i,n.textContent="",s(),Math.abs(n.offsetHeight-x)>4&&Kl()}}function NS(n){let e=N.savia[1],t=document.createElement("div");t.className="obras";let i=(s,r,a,l,o,c)=>{let u=a.costo[r],d=Bt("<b>"+s+(r?" "+r:"")+"</b><small>"+(r?c:l)+"</small>"+(r<3?"<span>"+(r?h("Mejorar "):h("Hacer "))+cr(u)+"</span>":h("<span>Al máximo</span>")),"obra",()=>{r>=3||(Oi(o,Lt)?(Ce.rebote(Lt),Ce.onda(n.p,"#FFF2A8",3),qe("planta"),fs(30),bi="",fi()):(rn(h("Te falta savia: cuesta ")+u+"."),qe("no")))},r<3&&e<u);t.append(d)};return i(h("Muro"),n.mu,ra,h("Protege al Corazón y su tropa"),"muro",h("Resiste ")+Math.ceil(n.mv)+"/"+aa(n)),i(h("Torres"),n.to,ir,h("Disparan al que se acerca"),"torre",h("Sacan ")+String(ir.pega[n.to-1]).replace(".",Gr)+h(" por segundo")),t}var US=n=>Xl("cl"+n+N.era[1]+N.mut[1].join(),()=>uo(N.era[1],N.mut[1],n),2.5,.5);function Xg(){if(st!=="jugar")return;st="evo";let n=Lt,e=N.nodos[n];fe("caja").innerHTML=h("<h2>¿Qué bichos cría?</h2><p>Cambiar cuesta ")+cr(Ka)+h('. Los que ya nacieron no cambian.</p><div class="clases"></div><button class="bot c">Cerrar</button>');let t=fe("caja").querySelector(".clases");Ni.forEach((i,s)=>{let r=i.era>N.era[1],a=Bt('<img alt="" src="'+US(s)+'"><b>'+i.nombre+"</b><small>"+(r?h("Se abre en la etapa ")+i.era:i.corto)+"</small>","carta"+(e.cr===s?" puesta":""),()=>{if(r){qe("no");return}if(e.cr===s)return ii();Oi("clase",n,s)?(qe("planta"),ii(),bi="",fi()):(qe("no"),a.querySelector("small").textContent=h("Te falta savia"))},r);t.append(a)}),fe("caja").querySelector(".bot").onclick=ii,fe("modal").hidden=!1,qe("toque")}var Nr=(n,e)=>{let t=document.createElement("div");t.className="cab";let i=document.createElement("h2"),s=document.createElement("p");return i.textContent=n,s.textContent=e,t.append(i,s),t},vo=n=>{let e=document.createElement("p");return e.textContent=n,e},Nl=n=>{let e=document.createElement("div");return e.innerHTML=n,e.firstChild},fa=(...n)=>{let e=document.createElement("div");return e.className="fila",e.append(...n),e},kl=n=>{let e=N.nodos.findIndex(t=>t.d===n&&t.k==="corazon");if(e<0&&(e=N.nodos.findIndex(t=>t.d===n)),e<0){rn(h("No le quedan claros.")),qe("no");return}Ql(e),Ce.mirar(e)},BS=0,Tg=n=>{let e=N.eq.map((t,i)=>i).filter(t=>n(t)&&N.nodos.some(i=>i.d===t));e.length&&kl(e[BS++%e.length])};function Ql(n){if(ga>=0){let e=ga;if(n===e||n>=0&&N.nodos[n].d!==1){rn(h("Elegí otro de tus claros.")),qe("no");return}ga=-1,bi="",n>=0&&Oi("auto",e,n)&&(rn(h("Listo: ese claro manda solo su tropa.")),qe("marcha"),xa(),n=e)}if(Lt=n,pa=-1,n>=0&&qe("toque"),fi(),n>=0){let e=Ce.proyectar(N.nodos[n].p,.5);(!e||e.x<innerWidth*.14||e.x>innerWidth*.86||e.y>fe("panel").getBoundingClientRect().top-40||e.y<130)&&Ce.mirar(n)}}function Mo(n){for(let e of n){if(e.e==="captura"){let t=N.nodos[e.i].p,i=e.d===1;Ce.onda(t,Ds[e.d][0],3.4),Ce.chispas(t,i?["#B9F27C","#FF9BD2","#FFF2A8"]:Ds[e.d],34,1.3),i?(qe("toma",e.i),fs(35),Ce.temblor=Math.max(Ce.temblor,.3)):e.antes===1&&(rn(h("Perdiste un claro. Tocá para verlo."),!0,e.i),qe("mal",e.i),fs(90))}if(e.e==="sitio"&&ci(e.d)&&e.contra===1&&(rn(N.nodos[e.i].k?h("¡Atacan tu ")+Ki(N.nodos[e.i].k)+h("! Tocá para verlo."):h("¡Te atacan! Tocá para verlo."),!0,e.i),qe("alerta")),e.e==="cayo"){let t=N.nodos[e.i].p,i=e.d;Ce.chispas(t,Ds[i],60,1.8),Ce.onda(t,Ds[i][0],6),Ce.temblor=Math.max(Ce.temblor,.8),qe("bum",e.i),rn(i===1?h("Cayó tu Corazón. Seguí con los claros que te quedan."):h("Cayó el Corazón de ")+Or(i)+".",!ci(i),e.i)}if(e.e==="sitio"&&ci(e.d)&&Ui(e.contra)&&N.nodos[e.i].k==="corazon"&&(rn(di()?h("¡Atacan el Corazón de ")+Or(e.contra)+"!":h("¡Atacan el Corazón de tu aliado!"),!0,e.i),qe("alerta")),(e.e==="tiro"||e.e==="mordida"||e.e==="lanza")&&(Ce.tiro(N.nodos[e.i].p,e.a,e.e==="mordida"?"#FF5E8E":e.d===1?e.e==="lanza"?"#FFF2A8":"#E9A6FF":Ds[e.d][0]),qe(e.e,e.i),e.e==="mordida"&&Ce.rebote(e.i)),e.e==="bum"&&(Ce.chispas(N.nodos[e.i].p,["#FFE45C","#FF7A33","#FFFFFF"],50,1.7),Ce.onda(N.nodos[e.i].p,"#FFC83D",5),Ce.temblor=Math.max(Ce.temblor,.7),qe("bum",e.i)),e.e==="aviso"&&e.d===1&&(rn(bS[Pi[e.x]]+h(". Tocá para verlo."),!0,e.i),qe("alerta")),e.e==="golpe"){let t=Pi[e.x];Ce.golpe(t,N.nodos[e.i].p),qe(t,e.i),e.d===1&&fs(60)}if(e.e==="muro"){let t=N.nodos[e.i].p;Ce.chispas(t,["#C9D4E8","#8A93A8","#FFE0A0"],40,1.4),Ce.temblor=Math.max(Ce.temblor,.6),qe("muro",e.i),e.d===1&&rn(h("¡Rompieron tu muro!"),!0,e.i)}if(e.e==="sinauto"&&e.d===1&&(rn(h("Se cortó una orden automática: perdiste el destino."),!0,e.i),xa()),e.e==="jefe"){Ce.saltaJefe();let t=N.nodos[e.i].p;Ce.onda(t,["#FF8A2B","#FFD45E","#C98A5E","#9AE4FF"][e.x],6),Ce.chispas(t,["#FF8A2B","#FFD45E","#FFFFFF"],40,1.5),Ce.temblor=Math.max(Ce.temblor,.6),qe("pisa",e.i),rn([h("¡El jefe pisó fuerte!"),h("¡El jefe mandó bichos nuevos!"),h("¡El jefe salió de abajo de la tierra! Tocá para verlo."),h("¡El jefe congeló claros tuyos! Tocá para verlos.")][e.x],!0,e.i)}e.e==="pisa"&&(Ce.temblor=Math.max(Ce.temblor,.35),Ce.chispas(N.nodos[e.i].p,["#C2480F","#6B4A3A"],18,1),qe("pisa",e.i),e.d===1&&(rn(h("¡El jefe llegó a un claro tuyo! Tocá para verlo."),!0,e.i),qe("alerta"),fs(80))),e.e==="cae"&&(Ce.chispas(e.p,["#FFE45C","#FF7A33","#FFFFFF","#B9F27C"],120,2.4),Ce.onda(e.p,"#FFF2A8",8),Ce.temblor=1.4,qe("bum")),e.e==="clima"&&qe("clima"),e.e==="baja"&&e.p&&Ce.chispas(e.p,Ds[e.d],8,.9),e.e==="evoluciona"&&Dp(e.d),e.e==="fin"&&Hg(e.d)}}var jg=["#FFFFFF","#C9F77F","#FF8A4A","#9ADBFF","#FF8CC0","#D3B4FF","#FFE27A"],wg=.85,Cg=.527,Gh=null;function Gl(n){let e=Ce.girado(N.nodos[n].p),t=e[1]*Cg+e[2]*wg,i=e[0],s=e[1]*wg-e[2]*Cg,r=Math.sqrt(Math.max(0,(1-t)/2))*41/(Math.hypot(i,s)||1);return[46+i*r,46-s*r,t]}function OS(){if(st==="menu"||st==="fin"||fe("mini").hidden||fe("juego").hidden)return;let n=fe("mini").firstChild,e=Math.min(3,devicePixelRatio||1);n.width!==Math.round(92*e)&&(n.width=n.height=Math.round(92*e));let t=n.getContext("2d");t.setTransform(e,0,0,e,0,0),t.clearRect(0,0,92,92);let i=new Set(N.esc.filter(a=>a.sitio&&ci(a.d)&&N.nodos[a.ruta[a.i]].d%2===1).map(a=>a.ruta[a.i])),s=.5+.5*Math.sin(Ce.t*8),r=N.nodos.length>60?2.6:3.4;if(t.fillStyle="rgba(255,255,255,.1)",t.beginPath(),t.arc(46,46,25,0,7),t.fill(),N.nodos.forEach((a,l)=>{let[o,c]=Gl(l),u=a.k==="corazon";t.globalAlpha=a.d?1:.38,t.fillStyle=jg[a.d],t.beginPath(),t.arc(o,c,u?r+2.2:r,0,7),t.fill(),t.globalAlpha=1,u&&(t.lineWidth=1.5,t.strokeStyle="#123B3A",t.stroke()),l===N.oro&&(t.lineWidth=2,t.strokeStyle="#FFC83D",t.stroke()),i.has(l)&&(t.lineWidth=2,t.strokeStyle="rgba(255,60,70,"+(.5+s/2)+")",t.beginPath(),t.arc(o,c,r+3+s*2,0,7),t.stroke())}),N.jefe&&N.jefe.n>0){let[a,l]=Gl(N.jefe.i);t.fillStyle="#FF3C46",t.beginPath(),t.arc(a,l,6,0,7),t.fill()}for(let a of Bs){let[l,o]=Gl(a.i);t.lineWidth=2.5,t.strokeStyle="#FFFFFF",t.beginPath(),t.arc(l,o,5+s*5,0,7),t.stroke()}}fe("mini").addEventListener("pointerdown",n=>{let e=fe("mini").getBoundingClientRect();Gh=[n.clientX-e.left,n.clientY-e.top]});fe("mini").onclick=()=>{if(st!=="jugar")return;if(!Gh)return kl(1);let n=0,e=1e9;N.nodos.forEach((t,i)=>{let s=Gl(i),r=Math.hypot(s[0]-Gh[0],s[1]-Gh[1]);r<e&&(e=r,n=i)}),Ce.mirar(n),qe("toque")};var jh=[h("¡Ayudame!"),h("¡Ataquemos acá!"),h("¡Defendé acá!")],Bs=[],Fg=-1e9,Yg=(n,e,t)=>{Bs=Bs.filter(i=>i.d!==n),Bs.push({d:n,i:e,x:t,t:performance.now()})},qg=(n,e)=>Number.isInteger(n)&&n>=0&&n<N.nodos.length&&[0,1,2].includes(e);fe("voz").onclick=()=>{let n=fe("voces");if(!n.hidden){n.hidden=!0;return}if(st!=="jugar")return;n.textContent="";let e=Lt>=0?N.nodos[Lt]:null,t=Lt,i=e&&e.d===1?Lt:Math.max(N.nodos.findIndex(r=>r.d===1&&r.k==="corazon"),N.nodos.findIndex(r=>r.d===1)),s=(r,a)=>n.append(Bt(jh[r],"bot",()=>{n.hidden=!0,zS(a,r)}));i>=0&&s(0,i),e&&e.d!==1&&s(e.d%2===1?2:1,t),(!e||e.d===1)&&n.append(vo(h("Para señalar otro lugar, tocá antes ese claro."))),n.hidden=!1,qe("toque")};function zS(n,e){if(!gt||st!=="jugar")return;let t=performance.now();if(t-Fg<2500){rn(h("Esperá un momento para avisar otra vez."));return}Fg=t,Yg(1,n,e),qe("marcha",n),rn(h("Aviso enviado: ")+jh[e]),On?Zg(1,n,e):Dt.seguro({k:"v",i:n,x:e})}function Zg(n,e,t){for(let i of On.gente)i&&i.p!==n&&i.p%2===n%2&&Dt.a(i.i,{k:"v",i:e,x:t,d:oa(N,i.p)[n]},!0);for(let i of N.cpu)i%2===n%2&&Hf(N,i,e,t)}function Jg(n,e,t){!qg(e,t)||!Ui(n)||n>=N.eq.length||st==="fin"||(Yg(n,e,t),rn(Or(n)+": "+jh[t]+h(" Tocá para verlo."),t!==1,e),qe("alerta",e),fs(40))}function kS(){let n=fe("rotulos"),e=Math.min(2,devicePixelRatio||1),t=n.getContext("2d");if(t.setTransform(e,0,0,e,0,0),t.clearRect(0,0,innerWidth,innerHeight),st==="menu"||st==="fin")return;let i=jg,s=(r,a,l,o,c)=>{t.font="800 "+c+"px Baloo,sans-serif";let u=Math.max(c*1.55,t.measureText(l).width+c*.9),d=c*1.4;t.fillStyle="rgba(18,59,58,.9)",t.beginPath(),t.arc(r-u/2+d/2,a,d/2,Math.PI/2,Math.PI*1.5),t.arc(r+u/2-d/2,a,d/2,-Math.PI/2,Math.PI/2),t.fill(),t.fillStyle=o,t.textAlign="center",t.textBaseline="middle",t.fillText(l,r,a+c*.08)};N.nodos.forEach((r,a)=>{let l=Ce.proyectar(r.p,.3);if(!l)return;let o=r.d?Math.floor(r.tr):Math.ceil(r.tr);if(N.cl.on==="arena"&&r.d!==1&&!Ui(r.d))return t.globalAlpha=Math.min(1,(l.v-.12)*5),s(l.x,l.y+30*Ce.zoom*innerWidth/412,"?",i[r.d],16);let c=r.d===1&&!r.k;o<1&&r.d&&!c||(t.globalAlpha=Math.min(1,(l.v-.12)*5),s(l.x,l.y+30*Ce.zoom*innerWidth/412,o<1?"+":String(o),o<1?"#FFC83D":i[r.d],Lt===a||o<1?20:16))}),N.nodos.forEach((r,a)=>{if(!r.k||!r.d)return;let l=vi(N,r),o=r.k==="corazon";if(!o&&r.vida>l-.6)return;let c=Ce.proyectar(r.p,.3);if(!c)return;let u=Ce.zoom*innerWidth/412,d=(o?62:40)*u,f=c.y+(o?48:46)*u,g=Math.max(0,Math.min(1,r.vida/l));t.globalAlpha=Math.min(1,(c.v-.12)*5);let x=(A,m,v)=>{t.fillStyle=v,t.beginPath(),t.arc(c.x-d/2,f,m,Math.PI/2,Math.PI*1.5),t.arc(c.x-d/2+A,f,m,-Math.PI/2,Math.PI/2),t.fill()};x(d,5,"rgba(18,59,58,.92)"),r.mu&&r.mv>0&&(t.fillStyle="#E4EAF5",t.fillRect(c.x-d/2,f+7,d*r.mv/aa(r),3.5)),g>0&&x(d*g,3,g<.35?"#FF4D5E":["","#8BF07A","#FFA04A","#7CC8FF","#FF8CC0","#C79BFF","#FFD84A"][r.d]),o&&r.d>1&&N.nom&&N.nom[r.d]&&s(c.x,f+20*u,N.nom[r.d],i[r.d],14)});for(let r of Ao){let a=r.length-1;for(let l=0;l<a;l++){let o=N.nodos[r[l]].p,c=N.nodos[r[l+1]].p;for(let u=0;u<6;u++){let d=(u+Ce.t*1.2%1)/6,f=[0,1,2].map(A=>o[A]*(1-d)+c[A]*d),g=Math.hypot(...f),x=Ce.proyectar(f.map(A=>A/g),.5);x&&(t.globalAlpha=Math.min(.95,(x.v-.12)*5),t.fillStyle="#FFF2A8",t.strokeStyle="rgba(18,59,58,.8)",t.lineWidth=1.5,t.beginPath(),t.arc(x.x,x.y,3.4*Ce.zoom*innerWidth/412,0,7),t.fill(),t.stroke())}}}if(N.oro>=0){let r=Ce.proyectar(N.nodos[N.oro].p,1.7);r&&(t.globalAlpha=Math.min(1,(r.v-.12)*5),s(r.x,r.y,"★","#FFC83D",22))}if(N.jefe&&N.jefe.n>0){let r=Ce.proyectar(N.jefe.pos,4.6);if(r){let a=N.jefe.n/N.jefe.max,l=84;t.globalAlpha=Math.min(1,(r.v-.12)*5);let o=(c,u,d)=>{t.lineCap="round",t.lineWidth=u,t.strokeStyle=d,t.beginPath(),t.moveTo(r.x-l/2,r.y),t.lineTo(r.x-l/2+c,r.y),t.stroke()};o(l,16,"rgba(18,59,58,.92)"),o(Math.max(.1,l*a),9,a<.35?"#FFC83D":"#FF5A2B")}}for(let r of N.esc){if(!r.pos)continue;let a=Ce.proyectar(r.pos,1.5);a&&(t.globalAlpha=Math.min(1,(a.v-.12)*5),s(a.x,a.y-(r.sitio?34:6),String(Math.ceil(r.n)),i[r.d],15))}if(t.globalAlpha=1,Bs.length){let r=performance.now();Bs=Bs.filter(a=>r-a.t<8e3);for(let a of Bs){let l=Ce.proyectar(N.nodos[a.i].p,.3);if(!l)continue;let o=Ce.zoom*innerWidth/412,c=(r-a.t)%900/900;t.globalAlpha=Math.min(1,(l.v-.12)*5)*(1-c),t.lineWidth=5,t.strokeStyle=i[a.d],t.beginPath(),t.ellipse(l.x,l.y,(40+46*c)*o,(30+34*c)*o,0,0,7),t.stroke(),t.globalAlpha=Math.min(1,(l.v-.12)*5),s(l.x,l.y-62*o,jh[a.x],i[a.d],16)}t.globalAlpha=1}}var Us=new Map,jl=0,yp=0,zr=fe("lienzo");zr.addEventListener("pointerdown",n=>{Us.set(n.pointerId,[n.clientX,n.clientY]);try{zr.setPointerCapture(n.pointerId)}catch{}if(Us.size===1)jl=0,Ce.dedo=!0,Ce.vel=[0,0];else{jl=99;let[e,t]=[...Us.values()];yp=Math.hypot(e[0]-t[0],e[1]-t[1])}});zr.addEventListener("pointermove",n=>{let e=Us.get(n.pointerId);if(!e)return;let t=n.clientX-e[0],i=n.clientY-e[1];if(Us.set(n.pointerId,[n.clientX,n.clientY]),Us.size===1)jl+=Math.hypot(t,i),jl>8&&Ce.arrastrar(t,i);else if(Us.size===2){let[s,r]=[...Us.values()],a=Math.hypot(s[0]-r[0],s[1]-r[1]);a>10&&(Ce.distMeta=Math.max(28+Ce.extra,Math.min(64+Ce.extra*3,Ce.distMeta*yp/a))),yp=a}});var $g=n=>{if(Us.delete(n.pointerId)&&(Us.size||(Ce.dedo=!1),n.type==="pointerup"&&jl<=8&&st==="jugar")){let e=-1,t=52;N.nodos.forEach((i,s)=>{let r=Ce.proyectar(i.p,.8);if(r){let a=Math.hypot(r.x-n.clientX,r.y-n.clientY);a<t&&(t=a,e=s)}}),Ql(e)}};zr.addEventListener("pointerup",$g);zr.addEventListener("pointercancel",$g);var Si=null,kr=null,GS=[0,.4,.7,1],Kg=()=>[pp,mp].map(n=>GS[n]);function Qg(){Si||(Si=new(window.AudioContext||window.webkitAudioContext),kr=new Lh(Si),kr.volumen(...Kg())),Si.state!=="running"&&Si.resume()}function qe(n,e=-1){if(!(!ds||!dr))try{Qg();let t=0;if(e>=0&&N&&N.nodos[e]&&Ce){let i=Ce.proyectar(N.nodos[e].p,.5);t=i?(i.x/innerWidth-.5)*1.3:0}kr.son(n,t)}catch{}}function VS(){let n=0,e=[0,2,4,1,3],t=s=>s&&s.d%2===1,i=s=>{e[s]>e[n]&&(n=s)};for(let s of N.esc){let r=N.nodos[s.ruta[Math.min(s.i,s.ruta.length-1)]],a=N.nodos[s.ruta[s.ruta.length-1]];s.pelea?ci(s.d)&&t(r)?i(r.d===1&&r.k==="corazon"?2:4):ci(s.d)||i(N.jefe?2:1):(ci(s.d)&&t(a)||s.d===1&&!t(a))&&i(3)}return N.jefe&&!n?3:n}var Ll=0,hp=0;(function n(){if(dr){try{if(ds&&Si&&Si.state==="running"&&!document.hidden&&st!=="fin"){let e=N&&st!=="menu",t=e?VS():0,i=[0,2,4,1,3],s=performance.now();!e||i[t]>=i[Ll]?((t!==Ll||t)&&(hp=s),Ll=t):s-hp>2600&&(Ll=t,hp=s),kr.musica(e?mn[N.pl.amb].id:"menu",Ll)}}catch{}setTimeout(n,120)}})();var fs=n=>{if(navigator.vibrate)try{navigator.vibrate(n)}catch{}},Mp=0,Yl=0,Ul=0,Bl=0,dp=0;function ex(n){let e=st==="jugar"||gt&&(st==="evo"||st==="pausa"),t=gt&&Dt.silencio>4;if(gt&&e){if(Dt.silencio>25)return Mx();if(gt==="invitado"&&Mi&&(Mi.a>=wp||performance.now()-Pg>1500)){let i=Mi;Mi=null;let s=N.fin,r=Vf(N,i);if(r&&(Mo(r.filter(a=>a.e!=="fin"&&!(a.e==="evoluciona"&&a.d===1))),N.fin&&!s)){Mo([{e:"fin",d:N.fin}]);return}}}if(e&&!t){xo+=n*Ol;let i=0;for(;xo>=.05&&i++<12;){xo-=.05;let s=Gf(N,.05);if(gt==="anfitrion"&&lr.push(...s),Mo(gt==="invitado"?s.filter(r=>r.e==="tiro"||r.e==="baja"):s),st==="fin")break}xo>.5&&(xo=0)}gt==="anfitrion"&&(e||st==="fin")&&!t&&(hr-=n,hr<=0&&!(st==="fin"&&ql)&&tx()),Hl>0&&(Hl-=n),dp+=n,dp>.15&&(dp=0,st==="jugar"&&((N.nodos.some(i=>i.auto>=0)||Ao.length)&&xa(),Ce.apunta=-1,fi(),TS()),Ce.guia(N&&N.pl.tuto&&st==="jugar"?So[ur].donde():-1))}var ql=!1;function tx(){if(On){hr=Dt.directo?.2:.4;let e=!!N.fin;for(let t of On.gente)t&&Dt.a(t.i,{k:"f",f:yh(N,lr,t.ack,t.p)},e);lr=[],e&&(ql=!0);return}let n=yh(N,lr,Vh);lr=[],hr=Dt.directo?.13:.3,N.fin?(ql=!0,Dt.seguro({k:"f",f:n})):Dt.enviar({k:"f",f:n})}function Np(n){if(!dr)return;Yl=requestAnimationFrame(Np);let e=n-Mp,t=!fe("hoja").hidden&&st!=="jugar"&&!gt,i=st!=="jugar";if(e<(t?200:i?30:14))return;Mp=n;let s=Math.min(.06,e/1e3);if(ex(s),t){Bl=Ul=0;return}Ce.cuadro(!gt&&(st==="pausa"||st==="evo")?s*.25:s,Lt,st==="menu"||st==="fin"),kS(),OS(),e<400&&(Bl++,e>(i?52:36)&&Ul++,Bl>=45&&(Ul>20&&!window.sinAlivio&&Qi==="auto"&&Ce.aliviar()&&sn("grafAuto",Ce.nivel),Bl=Ul=0))}window.atras=()=>fe("hoja").hidden?st==="menu"&&!fe("modal").hidden?(fe("modal").hidden=!0,!0):st==="menu"||st==="carga"?!1:(st==="jugar"?Lp():st==="pausa"||st==="evo"?ii():An(),!0):(Bp(),!0);window.pausarApp=()=>{gt||(st==="evo"&&ii(),Lp()),Si&&Si.state==="running"&&Si.suspend()};document.addEventListener("visibilitychange",()=>{dr&&(cancelAnimationFrame(Yl),document.hidden?window.pausarApp():(Mp=performance.now(),Yl=requestAnimationFrame(Np)))});document.addEventListener("contextmenu",n=>n.preventDefault());window.addEventListener("resize",()=>{Ce&&dr&&Kl()});document.addEventListener("pointerdown",()=>{if(ds&&dr)try{Qg()}catch{}},!0);fe("ant").onclick=()=>{En&&(En--,qe("toque"),An())};fe("sig").onclick=()=>{En<va-1&&(En++,qe("toque"),An())};fe("jugar").onclick=()=>{En<=nn?$l(null):qe("no")};fe("seguir").onclick=()=>{let n=Og();n&&zs(Xf(n))};fe("bAyuda").onclick=Ng;fe("bNueva").onclick=()=>jn.instalar();fe("bMapa").onclick=nx;fe("bPlantas").onclick=()=>Xh();fe("bIA").onclick=sx;fe("bDos").onclick=ec;fe("tarjeta").onclick=Bg;fe("bMejoras").onclick=lx;fe("bDia").onclick=cx;fe("bAjustes").onclick=Op;fe("evo").onclick=Wg;fe("pau").onclick=Lp;fe("vel").onclick=()=>{Ol=Ol===1?2:1,fe("vel").textContent="x"+Ol,qe("toque")};fe("aviso").onclick=()=>{zl>=0&&(Ce.mirar(zl),Ql(zl))};zr.addEventListener("webglcontextlost",n=>{dr&&(n.preventDefault(),st==="jugar"&&!gt&&sn("partida",N),fe("carga").hidden=!1)});zr.addEventListener("webglcontextrestored",()=>{dr&&Tp()});function HS(){let n=new Ya({alpha:!0,antialias:!0,preserveDrawingBuffer:!0}),e=new js,t=new qn(28,1,.1,50),i=new jt(uo(2,["alas"]),Ce.mat),s=new Er("#FFF1D0",3);return n.toneMapping=ea,n.setSize(512,512,!1),s.position.set(-3,5,5),i.rotation.y=.35,e.add(i,s,new Ar("#fff","#8A78C0",2)),t.position.set(0,1.1,3.4),t.lookAt(0,.56,0),n.render(e,t),n.domElement.toDataURL()}var bp=null,Up="linear-gradient(rgba(18,40,58,.38),rgba(18,40,58,.38)),";function Ai(n,e,t){bp=t||null,fe("hTit").textContent=n;let i=fe("hCuerpo");i.textContent="",fe("hoja").hidden=!1,i.scrollTop=0,e(i),qe("toque")}function Bp(){let n=bp;bp=null,fe("hoja").hidden=!0,n&&n(),st==="menu"&&(Ug(),Ip())}fe("hCerrar").onclick=Bp;var Be=(n,e,t)=>{let i=document.createElement(n);return e&&(i.className=e),t!==void 0&&(i.innerHTML=t),i};function nx(){Ai(h("102 mundos"),n=>{let e=null;n.append(Be("p","nota",h("Juntaste ")+Xn.reduce((t,i)=>t+Wl(i),0)+h(" de 306 estrellas. Cada 10 mundos hay un jefe, y el último espera en el 102.")));for(let t of[0,1])t&&n.append(Be("h3","corte",h("Segunda vuelta")),Be("p","nota",h("Planetas más grandes, un Óxido más fuerte y reglas especiales."))),mn.forEach((i,s)=>{let r=Il[s],a=Yi.filter(u=>u.amb===s&&u.num>50==!!t),l=Be("section","zona");l.style.background=Up+r.cielo[1],l.append(Be("h3","",i.nombre),Be("p","",i.regla));let o=Be("div","mundos");a.forEach(u=>{let d=u.num-1,f=Bt("<b>"+u.num+"</b>"+u.nombre+(d<=nn?'<span class="est">'+Cp(Xn[d])+"</span>":u.meta.t==="jefe"?h("<br>Jefe"):""),d<nn?"hecho":d===nn?"actual":"cerrado",()=>{if(d>nn){qe("no");return}En=d,fe("hoja").hidden=!0,An(),qe("toque")});f.disabled=d>nn,d===nn&&(e=l),o.append(f)}),l.append(o);let c=li[s];c&&a.length===4&&!t&&l.append(Be("p","gana",(nn>=a[3].num?h("Ganaste: "):h("Premio: "))+Ki(c))),n.append(l)});e&&setTimeout(()=>e.scrollIntoView({block:"center"}),0)})}function Xh(n){Ai(h("Mis plantas"),e=>{let t=Be("p","nota"),i=()=>{t.textContent=Br().length?h("Llevás ")+tn.length+h(" de ")+Xi+h(" especiales a la batalla, además de las 3 básicas."):h("Ganás una planta nueva cada 4 mundos. Podés llevar hasta 3 a cada batalla.")};i(),e.append(t),Object.keys(un).forEach(s=>{let r=un[s],a=la.includes(s),l=li.indexOf(s),o=a||Br().includes(s),c=Be("article","planta"+(o?"":" falta")),u=Be("img");u.alt="",u.src=Eo(s,o?2:1);let d=Be("div");if(d.append(Be("h3","",r.nombre),Nl(Dl(s,1)),Be("table","",[1,2,3].map(f=>"<tr><th>"+(f===1?h("Plantar"):h("Nivel ")+f)+'</th><td class="pr">'+cr(mh(s,f))+"</td><td>"+Wh(r.dato(f))+h(". Vida ")+xi(s,f).vida+"</td></tr>").join(""))),!o)d.append(Be("p","gana",h("Se gana en el mundo ")+(l+1)*4));else if(!a){let f=Bt("","bot",()=>{if(tn.includes(s))tn=tn.filter(x=>x!==s);else if(tn.length>=Xi){t.textContent=h("Ya llevás ")+Xi+h(". Sacá una para sumar ")+r.nombre+".",fe("hCuerpo").scrollTop=0,qe("no");return}else tn=[...tn,s];sn("equipo",tn),qe("toque"),i(),g()}),g=()=>{let x=tn.includes(s);f.textContent=x?h("La llevás. Tocá para sacarla"):h("Llevar a la batalla"),f.className="bot "+(x?"v":"c")};g(),d.append(f)}c.append(u,d),e.append(c)})},n)}function ix(n){let e=Be("div","ambs"),t=nn>49?mn.length-1:Yi[nn].amb;Ns>t&&(Ns=0);let i=Be("p","nota");mn.forEach((r,a)=>{let l=Bt(r.nombre,"",()=>{Ns=a,s(),qe("toque")});l.style.background=Up+Il[a].cielo[1],l.disabled=a>t,e.append(l)});let s=()=>{[...e.children].forEach((r,a)=>r.setAttribute("aria-pressed",a===Ns)),i.textContent=mn[Ns].regla};s(),n.append(Be("h3","",h("Ambiente")),e,i),t<mn.length-1&&i.after(Be("p","nota",h("Los demás se abren al avanzar en los mundos.")))}function ma(n,e,t,i,s){let r=Be("div","fila");t.length>3&&(r.style.cssText="grid-auto-flow:row;grid-template-columns:1fr 1fr"),t.forEach((l,o)=>r.append(Bt(l,"bot c",()=>{s(o),a(o),qe("toque")})));let a=l=>[...r.children].forEach((o,c)=>{o.className="bot "+(c===l?"v":"c"),o.setAttribute("aria-pressed",c===l)});a(i),n.append(Be("h3","",e),r)}var WS=n=>{Br().length&&n.append(Be("p","nota",h("Plantas especiales que llevás: ")+(tn.map(Ki).join(", ")||h("ninguna"))+"."))};function sx(){Ai(h("Contra la IA"),n=>{n.append(Be("p","nota",h("Una batalla suelta, sin internet. No cambia tu avance en los mundos."))),ix(n),ma(n,h("Dificultad"),_l.map(e=>e[0]),Os,e=>{Os=e}),WS(n),n.append(Bt(h("Jugar"),"bot f grande",()=>zs(hs(ca(Ns,Os),{semilla:Jl(),mazo:tn,mej:yn}))))})}var fp=n=>n.s/3+n.b+n.m*1.5;function rx(){let n=N.cta,e=Object.entries(n.pl).filter(([t,i])=>fp(i)>=1).sort((t,i)=>fp(i[1])-fp(t[1]));return{t:N.t,c:n,pl:e,e1:N.era[1],e2:N.era[2],gano:N.fin===1}}function ax(n){let e=n.c,t=Math.max(1,n.t),i=e.sa/t,s=e.cr/t;if(n.t>60){if(n.e2>n.e1)return h("El Óxido llegó a la etapa ")+n.e2+h(" y vos a la ")+n.e1+h(": evolucioná antes.");if(i<4.5)return h("Te entró poca savia, ")+XS(i)+h(" por segundo: plantá más Flores solares al principio.");if(s<.5)return h("Criaste pocos bichos, ")+Math.round(e.cr)+h(" en toda la batalla: sumá Nidos y subilos de nivel.");if(e.pe>6)return h("Perdiste ")+e.pe+h(" claros: poné Espinos o Robles en la frontera.")}return RS()}var XS=n=>String(Math.round(n*10)/10).replace(".",Gr);function ox(n){fe("modal").hidden=!0,Ai(h("Resumen"),e=>{let t=n.c,i=Be("div","datos");[[hi(n.t),h("duró la batalla")],[Math.round(t.cr),h("bichos criaste")],[Math.round(t.ma),h("enemigos sacaste")],[t.to,h("claros tomaste")],[t.pe,h("claros perdiste")],[Math.round(t.sa),h("de savia juntaste")]].forEach(([r,a])=>i.append(Be("div","","<b>"+r+"</b>"+a))),e.append(i);let s=t.his;if(s.length>3){let l=Math.max(6,...s.flat()),o=x=>24+x/(s.length-1)*230,c=x=>10+(1-x/l)*90,u=x=>s.map((A,m)=>(m?"L":"M")+o(m).toFixed(1)+" "+c(A[x]).toFixed(1)).join(""),d=s[s.length-1],f=c(d[0]),g=c(d[1]);if(Math.abs(f-g)<15){let x=(f+g)/2;[f,g]=f<=g?[x-8,x+8]:[x+8,x-8]}e.append(Be("h3","",h("Claros de cada uno")),Be("div","grafico",'<svg viewBox="0 0 320 120'+h('" role="img" aria-label="Vos terminaste con ')+d[0]+h(" claros y el Óxido con ")+d[1]+'"><path d="M24 '+c(0)+"H254M24 "+c(l)+'H254" stroke="#3F726B" fill="none"/><text x="18" y="'+(c(l)+4)+'" text-anchor="end">'+l+'</text><text x="18" y="'+(c(0)+4)+'" text-anchor="end">0</text><text x="24" y="117">0:00</text><text x="254" y="117" text-anchor="end">'+hi(n.t)+'</text><path d="'+u(1)+'" stroke="#FF8A4A" stroke-width="2.500" fill="none" stroke-linejoin="round"/><path d="'+u(0)+'" stroke="#8BF07A" stroke-width="2.500" fill="none" stroke-linejoin="round"/><text x="260" y="'+(f+4)+h('" style="fill:#8BF07A">Vos ')+d[0]+'</text><text x="260" y="'+(g+4)+h('" style="fill:#FF9A62">Óxido ')+d[1]+"</text></svg>"))}n.pl.length&&(e.append(Be("h3","",h("Lo que más rindió"))),n.pl.slice(0,5).forEach(([r,a])=>{let l=[a.s>=1?Math.round(a.s)+h(" de savia"):"",a.b>=1?Math.round(a.b)+h(" bichos criados"):"",a.m>=1?h("sacó ")+Math.round(a.m)+h(" enemigos"):""].filter(Boolean);e.append(Be("div","rinde",'<img alt="" src="'+(r==="corazon"?Xl("cor",yi[1].corazon(1),9.4,1.8):Eo(r,2))+'"><div><b>'+Ki(r)+"</b>"+l.join(", ")+"</div>"))})),n.gano||e.append(Be("h3","",h("Para la próxima")),Be("p","nota",ax(n))),e.append(Bt(h("Volver"),"bot v grande",Bp))},()=>{fe("modal").hidden=!1})}function lx(){Ai(h("Mejoras"),n=>{let e=()=>{n.textContent="";let t=gp();n.append(Be("div","monedas",Hh(1)+"<b>"+t+h("</b><span>para gastar. Se ganan 3 en cada mundo y 1 en cada desafío del día.</span>")),Be("p","nota",h("Quedan para siempre en los mundos, en el desafío y contra la IA. De a dos no se usan, para que sea parejo."))),dh.forEach((i,s)=>{let r=yn[s],a=Be("article","mejora"),l=to[r];a.append(Be("h3","","<span>"+i.nombre+'</span><i aria-label="'+r+"/"+Vl+'">'+[0,1,2,3,4].map(o=>"<u"+(o<r?' class="si"':"")+"></u>").join("")+"</i>")),r&&a.append(Be("div","",h("<b>Ahora:</b> ")+i.dato(r)+".")),r<Vl?a.append(Be("div","",(r?h("<b>Después:</b> "):"")+i.dato(r+1)+"."),Bt(h("Mejorar por ")+Hh(1)+" "+l,"bot "+(t>=l?"v":"c"),()=>{if(gp()<l){qe("no");return}yn[s]++,sn("mejoras",yn),qe("evo"),fs(30);let o=n.scrollTop;e(),n.scrollTop=o},t<l)):a.append(Be("div","",h("<b>Al máximo.</b>"))),n.append(a)}),yn.some(i=>i)&&n.append(Bt(h("Recuperar todas las estrellas gastadas"),"bot c",()=>{yn=yn.map(()=>0),sn("mejoras",yn),qe("planta"),e()}))};e()})}function cx(){Ai(h("Desafío del día"),n=>{let e=ph(Ur()),t=Ls[e.regla],i=mn[e.amb],s=Xt.ultimo===Ur(),r=yS(),a=Be("section","dia");a.style.background=Up+Il[e.amb].cielo[1],a.append(Be("h3","",t.nombre),Be("div","",t.dato),...e.jefe>=0?[Be("div","",ji[e.jefe].nombre+". "+ji[e.jefe].corto)]:[],Be("div","",i.nombre+": "+i.regla.charAt(0).toLowerCase()+i.regla.slice(1)));let l=Be("div","prest");e.presta.forEach(c=>l.append(Be("div","",'<img alt="" src="'+Eo(c,1)+'">'+Ki(c)+"<br><small>"+un[c].corto+"</small>"))),n.append(a,Be("h3","",h("Hoy te prestan estas plantas")),l,Be("p","nota",s?h("Ya lo ganaste. Mañana hay uno nuevo."):h("Es el mismo mundo para todos y cambia cada día. Ganarlo da una estrella.")));let o=Be("div","datos");[[r,r===1?h("día seguido"):h("días seguidos")],[Xt.mejor,h("mejor racha")],[Xt.n,Xt.n===1?h("desafío ganado"):h("desafíos ganados")]].forEach(([c,u])=>o.append(Be("div","","<b>"+c+"</b>"+u))),n.append(o,Bt(s?h("Jugarlo otra vez"):h("Jugar"),"bot f grande",()=>Pp()))})}function Op(){Ai(h("Ajustes"),n=>{ma(n,fr?"Language":"Idioma (language)",["Español","English"],fr?1:0,e=>{!!e!==fr&&(sn("idioma",e?"en":"es"),Tp())}),ma(n,h("Sonido"),[h("Sí"),h("No")],ds?0:1,e=>{ds===!!e&&Vg()}),[h("Música"),h("Efectos")].forEach((e,t)=>ma(n,e,[h("No"),h("Baja"),h("Media"),h("Alta")],t?mp:pp,i=>{t?sn("volE",mp=i):sn("volM",pp=i),kr&&kr.volumen(...Kg()),qe("toque")})),ma(n,h("Gráficos"),[h("Automáticos"),h("Altos"),h("Medios"),h("Bajos")],yo.indexOf(Qi),e=>{Gg(yo[e])}),n.append(Be("p","nota",h("En automático el juego los baja solo si el teléfono no llega.")),Be("h3","",h("Tu avance")),Be("p","nota",h("Se guarda en este teléfono. Si lo cambiás o borrás la app, lo recuperás con un código.")),Bt(h("Guardar o recuperar mi avance"),"bot c grande",fx))})}var Sp="0123456789ABCDEFGHJKMNPQRSTVWXYZ",ux=Date.UTC(2020,0,1),jS=n=>n?Math.round((Date.parse(n+"T00:00:00Z")-ux)/864e5):0,hx=n=>{let e=65535;for(let t of n){e^=t<<8;for(let i=0;i<8;i++)e=e&32768?(e<<1^4129)&65535:e<<1&65535}return e};function zp(){let n="",e=(r,a)=>{n+=Math.min(2**a-1,Math.max(0,r)).toString(2).padStart(a,"0")};nn<=50&&yn.every(r=>r<=3)?(e(1,4),e(nn,6),Xn.slice(0,50).forEach(r=>e(r,3)),yn.forEach(r=>e(r,2))):(e(2,4),e(nn,7),Xn.forEach(r=>e(r>>1,2)),yn.forEach(r=>e(r,3))),e(Xt.n,12),e(Xt.racha,12),e(Xt.mejor,12),e(jS(Xt.ultimo),14);for(let r=0;r<Xi;r++)e(tn[r]?li.indexOf(tn[r])+1:0,4);for(;n.length%8;)n+="0";let t=n.match(/.{8}/g).map(r=>parseInt(r,2)),i=hx(t);t.push(i>>8,i&255);let s=t.map(r=>r.toString(2).padStart(8,"0")).join("");for(;s.length%5;)s+="0";return s.match(/.{5}/g).map(r=>Sp[parseInt(r,2)]).join("").replace(/(.{4})(?=.)/g,"$1-")}function dx(n){n=String(n).toUpperCase();let e=n.match(/(?:[0-9A-Z]{4}[\s-]+){6,}[0-9A-Z]{1,4}/);if(n=(e?e[0]:n).replace(/O/g,"0").replace(/[IL]/g,"1").replace(/[^0-9A-Z]/g,""),[...n].some(d=>!Sp.includes(d)))return null;let t=[...n].map(d=>Sp.indexOf(d).toString(2).padStart(5,"0")).join(""),i=(t.match(/.{8}/g)||[]).map(d=>parseInt(d,2));if(i.length!==31&&i.length!==38&&i.length!==39)return null;let s=i.splice(-2);if(hx(i)!==(s[0]<<8|s[1]))return null;let r=i.map(d=>d.toString(2).padStart(8,"0")).join(""),a=0,l=d=>{let f=parseInt(r.slice(a,a+d),2);return a+=d,f},o=l(4)===2;if(o!==i.length>30||!o&&i[0]>>4!==1)return null;let c={abierto:Math.min(va,l(o?7:6))};c.ests=Xn.map((d,f)=>{if(f>(o?i.length===36?99:101:49))return 0;let g=o?l(2)<<1:l(3);return f<c.abierto?g|1:0}),c.mej=yn.map(()=>Math.min(Vl,l(o?3:2))),c.dias={n:l(12),racha:l(12),mejor:l(12)};let u=l(14);return c.dias.ultimo=u?new Date(ux+u*864e5).toISOString().slice(0,10):"",c.equipo=Array.from({length:Xi},()=>li[l(4)-1]).filter((d,f,g)=>d&&g.indexOf(d)===f&&vl(c.abierto).includes(d)),c}function fx(){Ai(h("Copia del avance"),n=>{let e=zp(),t=h("Mi avance en Zarvia: ")+e,i=Be("div","clave",e);n.append(Be("h3","",h("Guardar")),Be("p","nota",h("Este código tiene tus mundos, estrellas, mejoras y plantas. Mandátelo por WhatsApp o sacale una foto. Cambia a medida que avanzás.")),i,Bt(h("Mandarme el código"),"bot v grande",()=>{try{jn&&jn.compartir?jn.compartir(t):navigator.share&&navigator.share({text:t})}catch{}}));let s=Be("textarea"),r=Be("p","nota mal");s.placeholder=h("Pegá o escribí el código"),s.setAttribute("aria-label",h("Código del avance")),s.autocomplete="off",s.maxLength=400,r.hidden=!0,n.append(Be("h3","corte",h("Recuperar")),s,r,Bt(h("Recuperar"),"bot f grande",()=>{let a=dx(s.value);if(!a){r.textContent=h("Ese código no es válido. Fijate que esté completo."),r.hidden=!1,qe("no");return}s.blur();let l=a.ests.reduce((o,c)=>o+Wl(c),0);ni(h("<h2>¿Reemplazar tu avance?</h2><p>El código tiene ")+a.abierto+h(" mundos ganados y ")+l+h(" estrellas. En este teléfono hay ")+nn+h(" mundos y ")+Xn.reduce((o,c)=>o+Wl(c),0)+h(" estrellas, que se van a perder.</p>"),[[h("Reemplazar"),()=>{sn("mundo",a.abierto),sn("estrellas",a.ests),sn("mejoras",a.mej),sn("desafio",a.dias),sn("equipo",a.equipo),sn("partida",null),Tp()},"f"],[h("Cancelar"),()=>{fe("modal").hidden=!0},"c"]])}))},()=>{st==="menu"&&setTimeout(Op,0)})}function Rg(){Ai(h("Zarvia se mudó"),n=>{let e=zp(),t=h("Mi avance en Zarvia: ")+e+`
`+Uh,i=r=>n.append(Be("p","nota",r));n.append(Be("p","nota",h("El juego tiene una dirección nueva. Esta deja de recibir mejoras. Pasarte lleva un minuto y no perdés tu avance.")),Be("h3","corte",h("1. Guardá tu código")),Be("div","clave",e),Bt(h("Mandarme el código y el link"),"bot v grande",()=>{try{jn&&jn.compartir&&jn.compartir(t)}catch{}})),n.append(Be("h3","corte",h("2. Abrí el link nuevo en Safari")));let s=Bt(h("Copiar el link"),"bot v grande",()=>{let r=()=>{s.textContent=Uh,s.style.overflowWrap="anywhere"};try{navigator.clipboard.writeText(Uh).then(()=>{s.textContent=h("Copiado. Pegalo en Safari")},r)}catch{r()}});n.append(s),i(h("Ahí tocá Compartir y Agregar a inicio.")),n.append(Be("h3","corte",h("3. Recuperá tu avance"))),i(h('En el Zarvia nuevo entrá a Ajustes, tocá "Guardar o recuperar mi avance" y pegá el código. Cuando veas tus mundos, borrá este ícono.'))})}var Ig=["coop","duelo","dos","tres"],YS=[h("Juntos contra la IA"),h("Uno contra uno"),h("Dos contra dos"),h("Tres contra tres")];function ec(){Ai(h("Multijugador"),n=>{n.append(Be("p","nota",h("Cada uno en su teléfono, con internet y la misma versión de Zarvia.")));let e=Be("input");e.placeholder=h("Código de tu amigo");let t=Be("input");t.placeholder=h("Como te ven los demás"),t.maxLength=12,t.style.cssText="text-transform:none;letter-spacing:0",t.autocomplete="off",t.value=_o,t.setAttribute("aria-label",h("Tu nombre")),t.oninput=()=>{_o=ha(t.value),sn("apodo",_o)},e.maxLength=200,e.autocomplete="off",e.setAttribute("autocapitalize","characters"),e.setAttribute("aria-label",h("Código de tu amigo"));let i=Be("p","nota mal");i.hidden=!0;let s=()=>{let l=lp(e.value);if(!l){i.textContent=h("Ese código no está completo. Son 7 letras y números."),i.hidden=!1,qe("no");return}e.blur(),Ap(l,!1)};e.onkeydown=l=>{l.key==="Enter"&&s()},n.append(Be("h3","",h("Tu nombre")),t,Be("h3","",h("Tengo un código")),e,i,Bt(h("Entrar a la partida"),"bot v grande",s),Be("h3","corte",h("Quiero invitar")));let r=Be("div","bloque");ma(n,h("Cómo juegan"),YS,Ig.indexOf($i),l=>{$i=Ig[l],a()}),n.append(r);let a=()=>{r.textContent="",ix(r),$i!=="duelo"&&ma(r,oi[$i]?h("Dificultad de la IA"):h("Dificultad"),_l.map(l=>l[0]),Os,l=>{Os=l}),r.append(Be("p","nota",oi[$i]?h("Cada uno dirige lo suyo, con sus plantas. Gana el equipo que toma todos los Corazones del otro. Si falta gente, juega la IA."):$i==="coop"?h("Un planeta más grande. Cada uno dirige solo su Corazón, sus plantas y su tropa. Si cae uno de los dos Corazones, pierden."):h("Para que sea parejo, los dos juegan con tus plantas especiales")+(tn.length?": "+tn.map(Ki).join(", "):h(": por ahora ninguna"))+"."))};a(),n.append(Bt(h("Crear partida"),"bot f grande",()=>{t.blur(),(oi[$i]?ZS:Ap)(Ih(),!0)}))})}function ps(){let n=Dt;Dt=null,gt=null,Mi=null,On=null,n&&n.cerrar()}function Ap(n,e,t=0){Dt&&ps();let i,s,r=h('Jugá conmigo a Zarvia. Abrí "Multijugador" y poné este código: ')+n;Ai(e?h("Tu partida"):h("Entrando"),o=>{s=Be("p","nota",e?h("Pasale este código a tu amigo. No cierres Zarvia por mucho rato mientras lo esperás."):h("Buscando la partida ")+n+h(". Tu amigo tiene que tener Zarvia abierto.")),o.append(s),e&&(o.append(Be("div","codigo",n)),o.append(Bt(h("Mandar por WhatsApp u otra app"),"bot v grande",()=>{try{window.Telefono?window.Telefono.compartir(r):navigator.share&&navigator.share({text:r})}catch{}}))),i=Be("p","nota"),i.setAttribute("aria-live","polite"),i.textContent=h("Conectando…"),o.append(i,Bt(h("Cancelar"),"bot c",()=>{ps(),ec()}))},()=>{Dt&&!gt&&ps()});let a=t?setTimeout(()=>{Dt===l&&!l.otro&&(i.textContent=h("La partida está llena o ya empezó."))},9e3):0,l=Dt=new po(Ph(n,t),e,{llena:()=>{if(Dt===l){if(t>=4){i.textContent=h("La partida está llena o ya empezó."),l.cerrar(!1);return}clearTimeout(a),Ap(n,!1,t+1)}},estado:o=>{Dt===l&&!gt&&(i.textContent=o==="conectando"?h("Conectando…"):l.otro?h("Conectados. Preparando la batalla…"):e?h("Listo. Esperando a tu amigo…"):h("Buscando a tu amigo…"))},error:()=>{Dt===l&&!gt&&(i.textContent=h("No se puede conectar. Fijate si tenés internet; sigo intentando."))},junto:()=>{Dt===l&&(i.textContent=h("Conectados. Preparando la batalla…"),qe("toma"),e||l.seguro({k:"mazo",v:ml,mazo:tn,nom:_o}))},mensaje:o=>{Dt===l&&qS(o,e,i)}},window.SALA||{})}var px=[];function qS(n,e,t){if(!(!n||typeof n!="object")){if(n.k==="chau"){if(gt&&st!=="fin")return Mx(!0);if(gt){let i=fe("caja");return ps(),fe("modal").hidden||ni(h("<h2>Tu amigo salió</h2><p>La partida de a dos terminó.</p>"),[[h("Salir al menú"),An,"v"]]),i}return}if(n.k==="v"&&gt&&!On&&N.modo!=="duelo")return Jg(di()?n.d:3,n.i,n.x);if(n.k==="version"){t.textContent=Ep;return}if(e){if(n.k==="mazo"&&!gt){if(n.v!==ml){Dt.seguro({k:"version"}),t.textContent=Ep;return}px=(Array.isArray(n.mazo)?n.mazo:[]).filter(i=>li.includes(i)).slice(0,Xi),mx()}if(n.k==="o"&&gt&&Number.isInteger(n.n)&&n.n>Vh&&(Vh=n.n,st!=="fin")){let i=N.modo==="duelo"?2:3,s=N.era[i];if(Al(N,i,n.o),N.era[i]>s){let r={e:"evoluciona",d:i};lr.push(r),Mo([r])}hr=Math.min(hr,.05)}}else{if(n.k==="sala"&&(!gt||st==="fin"))return gt&&_x(),$S(n);if(n.k==="sale"&&gt&&Number.isInteger(n.d)){st!=="fin"&&n.d>1&&n.d<N.eq.length&&rn(Or(n.d)+h(" salió. Sigue la IA en su lugar."),Ui(n.d)),N.nom&&(N.nom[n.d]=h("IA"));return}if(n.k==="ini"){let i=Wf(n.g);if(!i)return;gt="invitado",wp=0,Mi=null,zs(i)}n.k==="f"&&gt&&(Mi=Mi&&Array.isArray(Mi.v)&&n.f&&Array.isArray(n.f.v)?{...n.f,v:[...Mi.v,...n.f.v].slice(-60)}:n.f,(!Mi||!Number.isInteger(Mi.a))&&(Mi=null))}}}function mx(){let n=hs(ca(Ns,Os,$i),{modo:$i,semilla:Jl(),mazo:tn,mazo2:$i==="duelo"?tn:px});gt="anfitrion",Vh=0,ql=!1,Dt.seguro({k:"ini",g:Mh(n,Ns,Os)}),zs(n)}var gx=n=>h("IA ")+n,Ep=h("Tienen versiones distintas de Zarvia. Instalen la misma en todos los teléfonos.");function xx(){let n=Array(oi[On.modo]*2+1).fill("");for(let e=1;e<n.length;e++){let t=On.gente.find(i=>i&&i.p===e);n[e]=e===1?_o||h("Jugador 1"):t?t.nom:gx(e)}return n}function vx(n,e,t){let i=Be("div","equipos");for(let s of[1,0]){let r=Be("div","lado");r.append(Be("b","",e%2===s?h("Tu equipo"):h("Rivales")));for(let a=1;a<n.length;a++){if(a%2!==s)continue;let l=On&&On.gente.find(c=>c&&c.p===a),o=Be(t&&l?"button":"div","puesto"+(a===e?" yo":/^(IA|AI) \d$/.test(n[a])?" ia":""),n[a]);t&&l&&(o.setAttribute("aria-label",h("Pasar a ")+n[a]+h(" al otro equipo")),o.onclick=()=>t(l)),r.append(o)}e%2===s?i.prepend(r):i.append(r)}return i}function ZS(n){Dt&&ps();let e=oi[$i],t=h('Jugá conmigo a Zarvia. Abrí "Multijugador" y poné este código: ')+n,i,s,r;On={modo:$i,gente:Array(e*2-1).fill(null)};let a=On;a.mostrar=()=>{Ai(h("Tu partida"),u=>{u.append(Be("p","nota",h("Pasales este código a todos. Se puede empezar aunque falte gente.")),Be("div","codigo",n),Bt(h("Mandar por WhatsApp u otra app"),"bot v grande",()=>{try{window.Telefono?window.Telefono.compartir(t):navigator.share&&navigator.share({text:t})}catch{}})),s=Be("div"),i=Be("p","nota",h("Conectando…")),i.setAttribute("aria-live","polite"),r=Bt(h("Empezar"),"bot f grande",()=>{if(!a.gente.some(Boolean)){i.textContent=h("Todavía no entró nadie."),qe("no");return}o.empezar(),o.salas.forEach((d,f)=>{d&&!a.gente[f]&&o.soltar(f)}),yx()}),u.append(s,i,r,Bt(h("Cancelar"),"bot c",()=>{ps(),ec()}))},()=>{Dt&&!gt&&ps()}),l()};let l=()=>{if(Dt!==o||gt)return;let u=xx(),d=a.gente.filter(Boolean).length;s.textContent="",s.append(vx(u,1,f=>{let g=[...Array(e*2).keys()].map(v=>v+1).filter(v=>v>1&&v%2!==f.p%2),x=g.find(v=>!a.gente.some(b=>b&&b.p===v)),A=x??g[0],m=a.gente.find(v=>v&&v.p===A);m&&(m.p=f.p),f.p=A,qe("toque"),l()})),i.textContent=d?h("Tocá a un jugador para pasarlo al otro equipo. Donde falta gente juega la IA."):h("Esperando a tus amigos…"),r.classList.toggle("no",!d);for(let f of a.gente)f&&o.a(f.i,{k:"sala",p:f.p,l:u},!0)},o=Dt=new Pl(n,e*2-1,{estado:u=>{Dt===o&&!gt&&!a.gente.some(Boolean)&&(i.textContent=u==="conectando"?h("Conectando…"):h("Esperando a tus amigos…"))},error:()=>{Dt===o&&!gt&&!a.gente.some(Boolean)&&(i.textContent=h("No se puede conectar. Fijate si tenés internet; sigo intentando."))},entro:()=>{Dt===o&&qe("toma")},salio:u=>{let d=a.gente[u];if(a.gente[u]=null,!(Dt!==o||!d)){if(!gt)return l();if(st!=="fin"){N.cpu.push(d.p),N.fac[d.p]=N.pl.ia,N.nom[d.p]=gx(d.p),rn(d.nom+h(" salió. Sigue la IA en su lugar."),Ui(d.p));for(let f of a.gente)f&&o.a(f.i,{k:"sale",d:oa(N,f.p)[d.p]},!0)}}},mensaje:(u,d)=>{if(Dt!==o||!d||typeof d!="object")return;if(d.k==="mazo"&&!gt&&!a.gente[u]){if(d.v!==ml){o.a(u,{k:"version"},!0),i.textContent=Ep,setTimeout(()=>o.soltar(u),3e3);return}let g=[3,2,4,5,6].filter(x=>x<=e*2).sort((x,A)=>c(x)-c(A)).find(x=>!a.gente.some(A=>A&&A.p===x));a.gente[u]={i:u,p:g,ack:0,nom:ha(d.nom)||h("Jugador ")+(u+2),mazo:(Array.isArray(d.mazo)?d.mazo:[]).filter(x=>li.includes(x)).slice(0,Xi)},l()}let f=a.gente[u];if(d.k==="v"&&gt&&f&&qg(d.i,d.x)){let g=performance.now();if(g-(f.tv||-1e9)<1500||(f.tv=g,st==="fin"))return;Ui(f.p)&&Jg(f.p,d.i,d.x),Zg(f.p,d.i,d.x);return}if(d.k==="o"&&gt&&f&&Number.isInteger(d.n)&&d.n>f.ack&&(f.ack=d.n,st!=="fin")){let g=N.era[f.p];if(Al(N,f.p,d.o),N.era[f.p]>g){let x={e:"evoluciona",d:f.p};lr.push(x),Mo([x])}hr=Math.min(hr,.08)}}},window.SALA||{}),c=u=>a.gente.filter(d=>d&&d.p%2===u%2).length+u%2;a.mostrar()}function _x(){let n=Dt,e=On;Dt=null,gt=null,Mi=null,xp=!0,An(),xp=!1,Dt=n,On=e}function JS(){_x(),Dt.abierto=!0,Dt.abrir(),On.mostrar()}function $S(n){if(!Array.isArray(n.l)||![5,7].includes(n.l.length)||!(n.p>1&&n.p<n.l.length))return;let e=n.l.map(ha),t=Dt,i=fe("hoja").hidden?null:fe("hCuerpo").querySelector(".espera");i||(Ai(h("Tu partida"),s=>{i=Be("div","espera bloque"),s.append(i,Be("p","nota",h("Estás adentro. La batalla arranca cuando el que invitó toque Empezar.")),Bt(h("Salir"),"bot c",()=>{ps(),ec()}))},()=>{Dt===t&&!gt&&ps()}),qe("toma")),i.textContent="",i.append(vx(e,n.p))}function yx(){let n=oi[On.modo]*2,e=[],t=[],i=xx();for(let r=1;r<=n;r++){let a=On.gente.find(l=>l&&l.p===r);r===1?e[r]=tn:a?e[r]=a.mazo:t.push(r)}let s=hs(ca(Ns,Os,On.modo),{modo:On.modo,semilla:Jl(),mazos:e,cpu:t});s.nom=i,gt="anfitrion",ql=!1;for(let r of On.gente)r&&(r.ack=0,Dt.a(r.i,{k:"ini",g:Mh(s,Ns,Os,r.p,i)},!0));zs(s)}function KS(n){if(di())return QS(n);let e=N.modo==="coop";ni(n===1?"<h2>"+(e?h("Ganaron juntos"):h("Le ganaste"))+"</h2><p>"+hi(N.t)+h(" de batalla.</p>"):"<h2>"+(e?h("Cayó un Corazón"):h("Ganó tu rival"))+"</h2><p>"+hi(N.t)+h(" de batalla.")+(e?h(" Mándense bichos cuando ataquen al otro."):"")+"</p>",[...gt==="anfitrion"?[[h("Jugar otra"),mx,"v"]]:[],[h("Salir al menú"),An,gt==="anfitrion"?"c":"v"]]),gt==="invitado"&&fe("caja").querySelector("p").append(h(' Si tu amigo toca "Jugar otra", arranca sola.'))}function QS(n){let e=t=>N.eq.map((i,s)=>s).filter(t).map(Or).join(", ");ni("<h2>"+(n===1?h("Ganó tu equipo"):h("Ganó el otro equipo"))+"</h2><p>"+hi(N.t)+h(" de batalla.</p><p>")+e(n===1?t=>t%2===1:ci)+"</p>",[...gt==="anfitrion"?[[h("Jugar otra"),yx,"v"],[h("Cambiar equipos"),JS,"c"]]:[],[h("Salir al menú"),An,gt==="anfitrion"?"c":"v"]]),gt==="invitado"&&fe("caja").querySelector("p").append(h(' Si el que invitó toca "Jugar otra", arranca sola.'))}function Mx(n){let e=gt==="anfitrion",t=N.modo==="coop";ps(),st="corte",fe("estadoRed").hidden=!0;let i=di()?n?h("El que invitó salió, así que la partida terminó."):h("Se perdió la conexión con la partida."):n?h("Tu amigo salió de la partida."):h("Se perdió la conexión con tu amigo.");ni("<h2>"+(di()?h("Partida cortada"):h("Quedaste solo"))+"</h2><p>"+i+(e?h(" Podés terminarla: la IA maneja ")+(t?h("a tu aliado."):h("a tu rival.")):"")+"</p>",[...e?[[h("Seguir contra la IA"),()=>{t?N.cpu=[2,3]:(N.cpu=[2],N.fac[2]=.9),ii()},"v"]]:[],[h("Salir al menú"),An,e?"c":"v"]])}window.B={get marcas(){return Bs},enMini:Gl,desafio:cx,mejoras:lx,ajustes:Op,copia:fx,hacerCodigo:zp,leerAvance:dx,resumen:rx,verResumen:ox,jugarDia:Pp,detalle:Bg,abreAuto:vp,trazar:xa,get lineas(){return Ao},get ests(){return Xn},set ests(n){Xn=n},get dias(){return Xt},tutorial:Zl,ayuda:Ng,eligeClase:Xg,get paso(){return ur},PASOS:So,M:qf,Red:cp,X:ho,plantita:Eo,mandar:Oi,menu:An,arrancar:zs,empezar:$l,final:Hg,vivero:Xh,mapa:nx,contraIA:sx,dosJugadores:ec,get sala(){return Dt},get rol(){return gt},get abierto(){return nn},set abierto(n){nn=n},set equipo(n){tn=n},set cual(n){En=n},mandarFoto:tx,icono:HS,get S(){return N},set S(n){N=n},get w(){return Ce},get modo(){return st},elegir:Ql,avanzar:ex,eventos:Mo,hud:fi,evolucion:Dp,get sel(){return Lt}};setTimeout(()=>{try{Ce=new Fh(zr),Ce.calidad(kg())}catch(e){console.error(e),fe("carga").textContent=/Android/.test(navigator.userAgent)?h('Este teléfono no puede mostrar gráficos 3D. Probá actualizar "Android System WebView" en Play Store.'):h("Este teléfono no puede mostrar gráficos 3D. Probá actualizar el sistema.");return}Ce.medir(innerWidth,innerHeight),An(),Kl(),fe("carga").hidden=!0,Yl=requestAnimationFrame(Np);let n=Dn("version",null);n!==Bh&&(sn("version",Bh),n&&(fe("ver").textContent=h("Actualizado a la ")+Bh)),jn&&jn.listo&&jn.listo(),!nn&&!Dn("visto",!1)&&(sn("visto",!0),ni(h('<h2>Bienvenido a Zarvia</h2><p>¿Querés un tutorial corto? Explica cada concepto mientras jugás. Lo podés hacer cuando quieras desde "Cómo se juega".</p>'),[[h("Hacer el tutorial"),Zl,"v"],[h("Ahora no"),()=>{fe("modal").hidden=!0},"c"]]))},40);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
