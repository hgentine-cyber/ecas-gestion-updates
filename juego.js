(()=>{var Og=Object.create;var Mh=Object.defineProperty;var zg=Object.getOwnPropertyDescriptor;var kg=Object.getOwnPropertyNames;var Gg=Object.getPrototypeOf,Vg=Object.prototype.hasOwnProperty;var gp=(n=>typeof require<"u"?require:typeof Proxy<"u"?new Proxy(n,{get:(e,t)=>(typeof require<"u"?require:e)[t]}):n)(function(n){if(typeof require<"u")return require.apply(this,arguments);throw Error('Dynamic require of "'+n+'" is not supported')});var xp=(n,e)=>()=>{try{return e||n((e={exports:{}}).exports,e),e.exports}catch(t){throw e=0,t}},bh=(n,e)=>{for(var t in e)Mh(n,t,{get:e[t],enumerable:!0})},Hg=(n,e,t,i)=>{if(e&&typeof e=="object"||typeof e=="function")for(let s of kg(e))!Vg.call(n,s)&&s!==t&&Mh(n,s,{get:()=>e[s],enumerable:!(i=zg(e,s))||i.enumerable});return n};var Wg=(n,e,t)=>(t=n!=null?Og(Gg(n)):{},Hg(e||!n||!n.__esModule?Mh(t,"default",{value:n,enumerable:!0}):t,n));var q0=xp(()=>{});var Z0=xp((AE,oh)=>{(function(n){"use strict";var e=function(_){var S,E=new Float64Array(16);if(_)for(S=0;S<_.length;S++)E[S]=_[S];return E},t=function(){throw new Error("no PRNG")},i=new Uint8Array(16),s=new Uint8Array(32);s[0]=9;var r=e(),a=e([1]),l=e([56129,1]),o=e([30883,4953,19914,30187,55467,16705,2637,112,59544,30585,16505,36039,65139,11119,27886,20995]),c=e([61785,9906,39828,60374,45398,33411,5274,224,53552,61171,33010,6542,64743,22239,55772,9222]),u=e([54554,36645,11616,51542,42930,38181,51040,26924,56412,64982,57905,49316,21502,52590,14035,8553]),f=e([26200,26214,26214,26214,26214,26214,26214,26214,26214,26214,26214,26214,26214,26214,26214,26214]),d=e([41136,18958,6951,50414,58488,44335,6150,12099,55207,15867,153,11085,57099,20417,9344,11139]);function g(_,S,E,p){_[S]=E>>24&255,_[S+1]=E>>16&255,_[S+2]=E>>8&255,_[S+3]=E&255,_[S+4]=p>>24&255,_[S+5]=p>>16&255,_[S+6]=p>>8&255,_[S+7]=p&255}function m(_,S,E,p,L){var ne,re=0;for(ne=0;ne<L;ne++)re|=_[S+ne]^E[p+ne];return(1&re-1>>>8)-1}function M(_,S,E,p){return m(_,S,E,p,16)}function x(_,S,E,p){return m(_,S,E,p,32)}function v(_,S,E,p){for(var L=p[0]&255|(p[1]&255)<<8|(p[2]&255)<<16|(p[3]&255)<<24,ne=E[0]&255|(E[1]&255)<<8|(E[2]&255)<<16|(E[3]&255)<<24,re=E[4]&255|(E[5]&255)<<8|(E[6]&255)<<16|(E[7]&255)<<24,Se=E[8]&255|(E[9]&255)<<8|(E[10]&255)<<16|(E[11]&255)<<24,De=E[12]&255|(E[13]&255)<<8|(E[14]&255)<<16|(E[15]&255)<<24,it=p[4]&255|(p[5]&255)<<8|(p[6]&255)<<16|(p[7]&255)<<24,We=S[0]&255|(S[1]&255)<<8|(S[2]&255)<<16|(S[3]&255)<<24,kt=S[4]&255|(S[5]&255)<<8|(S[6]&255)<<16|(S[7]&255)<<24,Je=S[8]&255|(S[9]&255)<<8|(S[10]&255)<<16|(S[11]&255)<<24,yt=S[12]&255|(S[13]&255)<<8|(S[14]&255)<<16|(S[15]&255)<<24,xt=p[8]&255|(p[9]&255)<<8|(p[10]&255)<<16|(p[11]&255)<<24,Ft=E[16]&255|(E[17]&255)<<8|(E[18]&255)<<16|(E[19]&255)<<24,wt=E[20]&255|(E[21]&255)<<8|(E[22]&255)<<16|(E[23]&255)<<24,mt=E[24]&255|(E[25]&255)<<8|(E[26]&255)<<16|(E[27]&255)<<24,Tt=E[28]&255|(E[29]&255)<<8|(E[30]&255)<<16|(E[31]&255)<<24,St=p[12]&255|(p[13]&255)<<8|(p[14]&255)<<16|(p[15]&255)<<24,$e=L,lt=ne,je=re,et=Se,nt=De,b=it,I=We,U=kt,z=Je,B=yt,$=xt,ae=Ft,de=wt,Me=mt,Ie=Tt,Ne=St,O,Ce=0;Ce<20;Ce+=2)O=$e+de|0,nt^=O<<7|O>>>25,O=nt+$e|0,z^=O<<9|O>>>23,O=z+nt|0,de^=O<<13|O>>>19,O=de+z|0,$e^=O<<18|O>>>14,O=b+lt|0,B^=O<<7|O>>>25,O=B+b|0,Me^=O<<9|O>>>23,O=Me+B|0,lt^=O<<13|O>>>19,O=lt+Me|0,b^=O<<18|O>>>14,O=$+I|0,Ie^=O<<7|O>>>25,O=Ie+$|0,je^=O<<9|O>>>23,O=je+Ie|0,I^=O<<13|O>>>19,O=I+je|0,$^=O<<18|O>>>14,O=Ne+ae|0,et^=O<<7|O>>>25,O=et+Ne|0,U^=O<<9|O>>>23,O=U+et|0,ae^=O<<13|O>>>19,O=ae+U|0,Ne^=O<<18|O>>>14,O=$e+et|0,lt^=O<<7|O>>>25,O=lt+$e|0,je^=O<<9|O>>>23,O=je+lt|0,et^=O<<13|O>>>19,O=et+je|0,$e^=O<<18|O>>>14,O=b+nt|0,I^=O<<7|O>>>25,O=I+b|0,U^=O<<9|O>>>23,O=U+I|0,nt^=O<<13|O>>>19,O=nt+U|0,b^=O<<18|O>>>14,O=$+B|0,ae^=O<<7|O>>>25,O=ae+$|0,z^=O<<9|O>>>23,O=z+ae|0,B^=O<<13|O>>>19,O=B+z|0,$^=O<<18|O>>>14,O=Ne+Ie|0,de^=O<<7|O>>>25,O=de+Ne|0,Me^=O<<9|O>>>23,O=Me+de|0,Ie^=O<<13|O>>>19,O=Ie+Me|0,Ne^=O<<18|O>>>14;$e=$e+L|0,lt=lt+ne|0,je=je+re|0,et=et+Se|0,nt=nt+De|0,b=b+it|0,I=I+We|0,U=U+kt|0,z=z+Je|0,B=B+yt|0,$=$+xt|0,ae=ae+Ft|0,de=de+wt|0,Me=Me+mt|0,Ie=Ie+Tt|0,Ne=Ne+St|0,_[0]=$e>>>0&255,_[1]=$e>>>8&255,_[2]=$e>>>16&255,_[3]=$e>>>24&255,_[4]=lt>>>0&255,_[5]=lt>>>8&255,_[6]=lt>>>16&255,_[7]=lt>>>24&255,_[8]=je>>>0&255,_[9]=je>>>8&255,_[10]=je>>>16&255,_[11]=je>>>24&255,_[12]=et>>>0&255,_[13]=et>>>8&255,_[14]=et>>>16&255,_[15]=et>>>24&255,_[16]=nt>>>0&255,_[17]=nt>>>8&255,_[18]=nt>>>16&255,_[19]=nt>>>24&255,_[20]=b>>>0&255,_[21]=b>>>8&255,_[22]=b>>>16&255,_[23]=b>>>24&255,_[24]=I>>>0&255,_[25]=I>>>8&255,_[26]=I>>>16&255,_[27]=I>>>24&255,_[28]=U>>>0&255,_[29]=U>>>8&255,_[30]=U>>>16&255,_[31]=U>>>24&255,_[32]=z>>>0&255,_[33]=z>>>8&255,_[34]=z>>>16&255,_[35]=z>>>24&255,_[36]=B>>>0&255,_[37]=B>>>8&255,_[38]=B>>>16&255,_[39]=B>>>24&255,_[40]=$>>>0&255,_[41]=$>>>8&255,_[42]=$>>>16&255,_[43]=$>>>24&255,_[44]=ae>>>0&255,_[45]=ae>>>8&255,_[46]=ae>>>16&255,_[47]=ae>>>24&255,_[48]=de>>>0&255,_[49]=de>>>8&255,_[50]=de>>>16&255,_[51]=de>>>24&255,_[52]=Me>>>0&255,_[53]=Me>>>8&255,_[54]=Me>>>16&255,_[55]=Me>>>24&255,_[56]=Ie>>>0&255,_[57]=Ie>>>8&255,_[58]=Ie>>>16&255,_[59]=Ie>>>24&255,_[60]=Ne>>>0&255,_[61]=Ne>>>8&255,_[62]=Ne>>>16&255,_[63]=Ne>>>24&255}function A(_,S,E,p){for(var L=p[0]&255|(p[1]&255)<<8|(p[2]&255)<<16|(p[3]&255)<<24,ne=E[0]&255|(E[1]&255)<<8|(E[2]&255)<<16|(E[3]&255)<<24,re=E[4]&255|(E[5]&255)<<8|(E[6]&255)<<16|(E[7]&255)<<24,Se=E[8]&255|(E[9]&255)<<8|(E[10]&255)<<16|(E[11]&255)<<24,De=E[12]&255|(E[13]&255)<<8|(E[14]&255)<<16|(E[15]&255)<<24,it=p[4]&255|(p[5]&255)<<8|(p[6]&255)<<16|(p[7]&255)<<24,We=S[0]&255|(S[1]&255)<<8|(S[2]&255)<<16|(S[3]&255)<<24,kt=S[4]&255|(S[5]&255)<<8|(S[6]&255)<<16|(S[7]&255)<<24,Je=S[8]&255|(S[9]&255)<<8|(S[10]&255)<<16|(S[11]&255)<<24,yt=S[12]&255|(S[13]&255)<<8|(S[14]&255)<<16|(S[15]&255)<<24,xt=p[8]&255|(p[9]&255)<<8|(p[10]&255)<<16|(p[11]&255)<<24,Ft=E[16]&255|(E[17]&255)<<8|(E[18]&255)<<16|(E[19]&255)<<24,wt=E[20]&255|(E[21]&255)<<8|(E[22]&255)<<16|(E[23]&255)<<24,mt=E[24]&255|(E[25]&255)<<8|(E[26]&255)<<16|(E[27]&255)<<24,Tt=E[28]&255|(E[29]&255)<<8|(E[30]&255)<<16|(E[31]&255)<<24,St=p[12]&255|(p[13]&255)<<8|(p[14]&255)<<16|(p[15]&255)<<24,$e=L,lt=ne,je=re,et=Se,nt=De,b=it,I=We,U=kt,z=Je,B=yt,$=xt,ae=Ft,de=wt,Me=mt,Ie=Tt,Ne=St,O,Ce=0;Ce<20;Ce+=2)O=$e+de|0,nt^=O<<7|O>>>25,O=nt+$e|0,z^=O<<9|O>>>23,O=z+nt|0,de^=O<<13|O>>>19,O=de+z|0,$e^=O<<18|O>>>14,O=b+lt|0,B^=O<<7|O>>>25,O=B+b|0,Me^=O<<9|O>>>23,O=Me+B|0,lt^=O<<13|O>>>19,O=lt+Me|0,b^=O<<18|O>>>14,O=$+I|0,Ie^=O<<7|O>>>25,O=Ie+$|0,je^=O<<9|O>>>23,O=je+Ie|0,I^=O<<13|O>>>19,O=I+je|0,$^=O<<18|O>>>14,O=Ne+ae|0,et^=O<<7|O>>>25,O=et+Ne|0,U^=O<<9|O>>>23,O=U+et|0,ae^=O<<13|O>>>19,O=ae+U|0,Ne^=O<<18|O>>>14,O=$e+et|0,lt^=O<<7|O>>>25,O=lt+$e|0,je^=O<<9|O>>>23,O=je+lt|0,et^=O<<13|O>>>19,O=et+je|0,$e^=O<<18|O>>>14,O=b+nt|0,I^=O<<7|O>>>25,O=I+b|0,U^=O<<9|O>>>23,O=U+I|0,nt^=O<<13|O>>>19,O=nt+U|0,b^=O<<18|O>>>14,O=$+B|0,ae^=O<<7|O>>>25,O=ae+$|0,z^=O<<9|O>>>23,O=z+ae|0,B^=O<<13|O>>>19,O=B+z|0,$^=O<<18|O>>>14,O=Ne+Ie|0,de^=O<<7|O>>>25,O=de+Ne|0,Me^=O<<9|O>>>23,O=Me+de|0,Ie^=O<<13|O>>>19,O=Ie+Me|0,Ne^=O<<18|O>>>14;_[0]=$e>>>0&255,_[1]=$e>>>8&255,_[2]=$e>>>16&255,_[3]=$e>>>24&255,_[4]=b>>>0&255,_[5]=b>>>8&255,_[6]=b>>>16&255,_[7]=b>>>24&255,_[8]=$>>>0&255,_[9]=$>>>8&255,_[10]=$>>>16&255,_[11]=$>>>24&255,_[12]=Ne>>>0&255,_[13]=Ne>>>8&255,_[14]=Ne>>>16&255,_[15]=Ne>>>24&255,_[16]=I>>>0&255,_[17]=I>>>8&255,_[18]=I>>>16&255,_[19]=I>>>24&255,_[20]=U>>>0&255,_[21]=U>>>8&255,_[22]=U>>>16&255,_[23]=U>>>24&255,_[24]=z>>>0&255,_[25]=z>>>8&255,_[26]=z>>>16&255,_[27]=z>>>24&255,_[28]=B>>>0&255,_[29]=B>>>8&255,_[30]=B>>>16&255,_[31]=B>>>24&255}function P(_,S,E,p){v(_,S,E,p)}function C(_,S,E,p){A(_,S,E,p)}var D=new Uint8Array([101,120,112,97,110,100,32,51,50,45,98,121,116,101,32,107]);function T(_,S,E,p,L,ne,re){var Se=new Uint8Array(16),De=new Uint8Array(64),it,We;for(We=0;We<16;We++)Se[We]=0;for(We=0;We<8;We++)Se[We]=ne[We];for(;L>=64;){for(P(De,Se,re,D),We=0;We<64;We++)_[S+We]=E[p+We]^De[We];for(it=1,We=8;We<16;We++)it=it+(Se[We]&255)|0,Se[We]=it&255,it>>>=8;L-=64,S+=64,p+=64}if(L>0)for(P(De,Se,re,D),We=0;We<L;We++)_[S+We]=E[p+We]^De[We];return 0}function y(_,S,E,p,L){var ne=new Uint8Array(16),re=new Uint8Array(64),Se,De;for(De=0;De<16;De++)ne[De]=0;for(De=0;De<8;De++)ne[De]=p[De];for(;E>=64;){for(P(re,ne,L,D),De=0;De<64;De++)_[S+De]=re[De];for(Se=1,De=8;De<16;De++)Se=Se+(ne[De]&255)|0,ne[De]=Se&255,Se>>>=8;E-=64,S+=64}if(E>0)for(P(re,ne,L,D),De=0;De<E;De++)_[S+De]=re[De];return 0}function R(_,S,E,p,L){var ne=new Uint8Array(32);C(ne,p,L,D);for(var re=new Uint8Array(8),Se=0;Se<8;Se++)re[Se]=p[Se+16];return y(_,S,E,re,ne)}function W(_,S,E,p,L,ne,re){var Se=new Uint8Array(32);C(Se,ne,re,D);for(var De=new Uint8Array(8),it=0;it<8;it++)De[it]=ne[it+16];return T(_,S,E,p,L,De,Se)}var F=function(_){this.buffer=new Uint8Array(16),this.r=new Uint16Array(10),this.h=new Uint16Array(10),this.pad=new Uint16Array(8),this.leftover=0,this.fin=0;var S,E,p,L,ne,re,Se,De;S=_[0]&255|(_[1]&255)<<8,this.r[0]=S&8191,E=_[2]&255|(_[3]&255)<<8,this.r[1]=(S>>>13|E<<3)&8191,p=_[4]&255|(_[5]&255)<<8,this.r[2]=(E>>>10|p<<6)&7939,L=_[6]&255|(_[7]&255)<<8,this.r[3]=(p>>>7|L<<9)&8191,ne=_[8]&255|(_[9]&255)<<8,this.r[4]=(L>>>4|ne<<12)&255,this.r[5]=ne>>>1&8190,re=_[10]&255|(_[11]&255)<<8,this.r[6]=(ne>>>14|re<<2)&8191,Se=_[12]&255|(_[13]&255)<<8,this.r[7]=(re>>>11|Se<<5)&8065,De=_[14]&255|(_[15]&255)<<8,this.r[8]=(Se>>>8|De<<8)&8191,this.r[9]=De>>>5&127,this.pad[0]=_[16]&255|(_[17]&255)<<8,this.pad[1]=_[18]&255|(_[19]&255)<<8,this.pad[2]=_[20]&255|(_[21]&255)<<8,this.pad[3]=_[22]&255|(_[23]&255)<<8,this.pad[4]=_[24]&255|(_[25]&255)<<8,this.pad[5]=_[26]&255|(_[27]&255)<<8,this.pad[6]=_[28]&255|(_[29]&255)<<8,this.pad[7]=_[30]&255|(_[31]&255)<<8};F.prototype.blocks=function(_,S,E){for(var p=this.fin?0:2048,L,ne,re,Se,De,it,We,kt,Je,yt,xt,Ft,wt,mt,Tt,St,$e,lt,je,et=this.h[0],nt=this.h[1],b=this.h[2],I=this.h[3],U=this.h[4],z=this.h[5],B=this.h[6],$=this.h[7],ae=this.h[8],de=this.h[9],Me=this.r[0],Ie=this.r[1],Ne=this.r[2],O=this.r[3],Ce=this.r[4],qe=this.r[5],ht=this.r[6],Ke=this.r[7],st=this.r[8],vt=this.r[9];E>=16;)L=_[S+0]&255|(_[S+1]&255)<<8,et+=L&8191,ne=_[S+2]&255|(_[S+3]&255)<<8,nt+=(L>>>13|ne<<3)&8191,re=_[S+4]&255|(_[S+5]&255)<<8,b+=(ne>>>10|re<<6)&8191,Se=_[S+6]&255|(_[S+7]&255)<<8,I+=(re>>>7|Se<<9)&8191,De=_[S+8]&255|(_[S+9]&255)<<8,U+=(Se>>>4|De<<12)&8191,z+=De>>>1&8191,it=_[S+10]&255|(_[S+11]&255)<<8,B+=(De>>>14|it<<2)&8191,We=_[S+12]&255|(_[S+13]&255)<<8,$+=(it>>>11|We<<5)&8191,kt=_[S+14]&255|(_[S+15]&255)<<8,ae+=(We>>>8|kt<<8)&8191,de+=kt>>>5|p,Je=0,yt=Je,yt+=et*Me,yt+=nt*(5*vt),yt+=b*(5*st),yt+=I*(5*Ke),yt+=U*(5*ht),Je=yt>>>13,yt&=8191,yt+=z*(5*qe),yt+=B*(5*Ce),yt+=$*(5*O),yt+=ae*(5*Ne),yt+=de*(5*Ie),Je+=yt>>>13,yt&=8191,xt=Je,xt+=et*Ie,xt+=nt*Me,xt+=b*(5*vt),xt+=I*(5*st),xt+=U*(5*Ke),Je=xt>>>13,xt&=8191,xt+=z*(5*ht),xt+=B*(5*qe),xt+=$*(5*Ce),xt+=ae*(5*O),xt+=de*(5*Ne),Je+=xt>>>13,xt&=8191,Ft=Je,Ft+=et*Ne,Ft+=nt*Ie,Ft+=b*Me,Ft+=I*(5*vt),Ft+=U*(5*st),Je=Ft>>>13,Ft&=8191,Ft+=z*(5*Ke),Ft+=B*(5*ht),Ft+=$*(5*qe),Ft+=ae*(5*Ce),Ft+=de*(5*O),Je+=Ft>>>13,Ft&=8191,wt=Je,wt+=et*O,wt+=nt*Ne,wt+=b*Ie,wt+=I*Me,wt+=U*(5*vt),Je=wt>>>13,wt&=8191,wt+=z*(5*st),wt+=B*(5*Ke),wt+=$*(5*ht),wt+=ae*(5*qe),wt+=de*(5*Ce),Je+=wt>>>13,wt&=8191,mt=Je,mt+=et*Ce,mt+=nt*O,mt+=b*Ne,mt+=I*Ie,mt+=U*Me,Je=mt>>>13,mt&=8191,mt+=z*(5*vt),mt+=B*(5*st),mt+=$*(5*Ke),mt+=ae*(5*ht),mt+=de*(5*qe),Je+=mt>>>13,mt&=8191,Tt=Je,Tt+=et*qe,Tt+=nt*Ce,Tt+=b*O,Tt+=I*Ne,Tt+=U*Ie,Je=Tt>>>13,Tt&=8191,Tt+=z*Me,Tt+=B*(5*vt),Tt+=$*(5*st),Tt+=ae*(5*Ke),Tt+=de*(5*ht),Je+=Tt>>>13,Tt&=8191,St=Je,St+=et*ht,St+=nt*qe,St+=b*Ce,St+=I*O,St+=U*Ne,Je=St>>>13,St&=8191,St+=z*Ie,St+=B*Me,St+=$*(5*vt),St+=ae*(5*st),St+=de*(5*Ke),Je+=St>>>13,St&=8191,$e=Je,$e+=et*Ke,$e+=nt*ht,$e+=b*qe,$e+=I*Ce,$e+=U*O,Je=$e>>>13,$e&=8191,$e+=z*Ne,$e+=B*Ie,$e+=$*Me,$e+=ae*(5*vt),$e+=de*(5*st),Je+=$e>>>13,$e&=8191,lt=Je,lt+=et*st,lt+=nt*Ke,lt+=b*ht,lt+=I*qe,lt+=U*Ce,Je=lt>>>13,lt&=8191,lt+=z*O,lt+=B*Ne,lt+=$*Ie,lt+=ae*Me,lt+=de*(5*vt),Je+=lt>>>13,lt&=8191,je=Je,je+=et*vt,je+=nt*st,je+=b*Ke,je+=I*ht,je+=U*qe,Je=je>>>13,je&=8191,je+=z*Ce,je+=B*O,je+=$*Ne,je+=ae*Ie,je+=de*Me,Je+=je>>>13,je&=8191,Je=(Je<<2)+Je|0,Je=Je+yt|0,yt=Je&8191,Je=Je>>>13,xt+=Je,et=yt,nt=xt,b=Ft,I=wt,U=mt,z=Tt,B=St,$=$e,ae=lt,de=je,S+=16,E-=16;this.h[0]=et,this.h[1]=nt,this.h[2]=b,this.h[3]=I,this.h[4]=U,this.h[5]=z,this.h[6]=B,this.h[7]=$,this.h[8]=ae,this.h[9]=de},F.prototype.finish=function(_,S){var E=new Uint16Array(10),p,L,ne,re;if(this.leftover){for(re=this.leftover,this.buffer[re++]=1;re<16;re++)this.buffer[re]=0;this.fin=1,this.blocks(this.buffer,0,16)}for(p=this.h[1]>>>13,this.h[1]&=8191,re=2;re<10;re++)this.h[re]+=p,p=this.h[re]>>>13,this.h[re]&=8191;for(this.h[0]+=p*5,p=this.h[0]>>>13,this.h[0]&=8191,this.h[1]+=p,p=this.h[1]>>>13,this.h[1]&=8191,this.h[2]+=p,E[0]=this.h[0]+5,p=E[0]>>>13,E[0]&=8191,re=1;re<10;re++)E[re]=this.h[re]+p,p=E[re]>>>13,E[re]&=8191;for(E[9]-=8192,L=(p^1)-1,re=0;re<10;re++)E[re]&=L;for(L=~L,re=0;re<10;re++)this.h[re]=this.h[re]&L|E[re];for(this.h[0]=(this.h[0]|this.h[1]<<13)&65535,this.h[1]=(this.h[1]>>>3|this.h[2]<<10)&65535,this.h[2]=(this.h[2]>>>6|this.h[3]<<7)&65535,this.h[3]=(this.h[3]>>>9|this.h[4]<<4)&65535,this.h[4]=(this.h[4]>>>12|this.h[5]<<1|this.h[6]<<14)&65535,this.h[5]=(this.h[6]>>>2|this.h[7]<<11)&65535,this.h[6]=(this.h[7]>>>5|this.h[8]<<8)&65535,this.h[7]=(this.h[8]>>>8|this.h[9]<<5)&65535,ne=this.h[0]+this.pad[0],this.h[0]=ne&65535,re=1;re<8;re++)ne=(this.h[re]+this.pad[re]|0)+(ne>>>16)|0,this.h[re]=ne&65535;_[S+0]=this.h[0]>>>0&255,_[S+1]=this.h[0]>>>8&255,_[S+2]=this.h[1]>>>0&255,_[S+3]=this.h[1]>>>8&255,_[S+4]=this.h[2]>>>0&255,_[S+5]=this.h[2]>>>8&255,_[S+6]=this.h[3]>>>0&255,_[S+7]=this.h[3]>>>8&255,_[S+8]=this.h[4]>>>0&255,_[S+9]=this.h[4]>>>8&255,_[S+10]=this.h[5]>>>0&255,_[S+11]=this.h[5]>>>8&255,_[S+12]=this.h[6]>>>0&255,_[S+13]=this.h[6]>>>8&255,_[S+14]=this.h[7]>>>0&255,_[S+15]=this.h[7]>>>8&255},F.prototype.update=function(_,S,E){var p,L;if(this.leftover){for(L=16-this.leftover,L>E&&(L=E),p=0;p<L;p++)this.buffer[this.leftover+p]=_[S+p];if(E-=L,S+=L,this.leftover+=L,this.leftover<16)return;this.blocks(this.buffer,0,16),this.leftover=0}if(E>=16&&(L=E-E%16,this.blocks(_,S,L),S+=L,E-=L),E){for(p=0;p<E;p++)this.buffer[this.leftover+p]=_[S+p];this.leftover+=E}};function V(_,S,E,p,L,ne){var re=new F(ne);return re.update(E,p,L),re.finish(_,S),0}function X(_,S,E,p,L,ne){var re=new Uint8Array(16);return V(re,0,E,p,L,ne),M(_,S,re,0)}function G(_,S,E,p,L){var ne;if(E<32)return-1;for(W(_,0,S,0,E,p,L),V(_,16,_,32,E-32,_),ne=0;ne<16;ne++)_[ne]=0;return 0}function Q(_,S,E,p,L){var ne,re=new Uint8Array(32);if(E<32||(R(re,0,32,p,L),X(S,16,S,32,E-32,re)!==0))return-1;for(W(_,0,S,0,E,p,L),ne=0;ne<32;ne++)_[ne]=0;return 0}function j(_,S){var E;for(E=0;E<16;E++)_[E]=S[E]|0}function ce(_){var S,E,p=1;for(S=0;S<16;S++)E=_[S]+p+65535,p=Math.floor(E/65536),_[S]=E-p*65536;_[0]+=p-1+37*(p-1)}function K(_,S,E){for(var p,L=~(E-1),ne=0;ne<16;ne++)p=L&(_[ne]^S[ne]),_[ne]^=p,S[ne]^=p}function ee(_,S){var E,p,L,ne=e(),re=e();for(E=0;E<16;E++)re[E]=S[E];for(ce(re),ce(re),ce(re),p=0;p<2;p++){for(ne[0]=re[0]-65517,E=1;E<15;E++)ne[E]=re[E]-65535-(ne[E-1]>>16&1),ne[E-1]&=65535;ne[15]=re[15]-32767-(ne[14]>>16&1),L=ne[15]>>16&1,ne[14]&=65535,K(re,ne,1-L)}for(E=0;E<16;E++)_[2*E]=re[E]&255,_[2*E+1]=re[E]>>8}function te(_,S){var E=new Uint8Array(32),p=new Uint8Array(32);return ee(E,_),ee(p,S),x(E,0,p,0)}function oe(_){var S=new Uint8Array(32);return ee(S,_),S[0]&1}function xe(_,S){var E;for(E=0;E<16;E++)_[E]=S[2*E]+(S[2*E+1]<<8);_[15]&=32767}function ve(_,S,E){for(var p=0;p<16;p++)_[p]=S[p]+E[p]}function He(_,S,E){for(var p=0;p<16;p++)_[p]=S[p]-E[p]}function q(_,S,E){var p,L,ne=0,re=0,Se=0,De=0,it=0,We=0,kt=0,Je=0,yt=0,xt=0,Ft=0,wt=0,mt=0,Tt=0,St=0,$e=0,lt=0,je=0,et=0,nt=0,b=0,I=0,U=0,z=0,B=0,$=0,ae=0,de=0,Me=0,Ie=0,Ne=0,O=E[0],Ce=E[1],qe=E[2],ht=E[3],Ke=E[4],st=E[5],vt=E[6],ke=E[7],Rt=E[8],dt=E[9],$t=E[10],Ot=E[11],fn=E[12],ln=E[13],pn=E[14],Mt=E[15];p=S[0],ne+=p*O,re+=p*Ce,Se+=p*qe,De+=p*ht,it+=p*Ke,We+=p*st,kt+=p*vt,Je+=p*ke,yt+=p*Rt,xt+=p*dt,Ft+=p*$t,wt+=p*Ot,mt+=p*fn,Tt+=p*ln,St+=p*pn,$e+=p*Mt,p=S[1],re+=p*O,Se+=p*Ce,De+=p*qe,it+=p*ht,We+=p*Ke,kt+=p*st,Je+=p*vt,yt+=p*ke,xt+=p*Rt,Ft+=p*dt,wt+=p*$t,mt+=p*Ot,Tt+=p*fn,St+=p*ln,$e+=p*pn,lt+=p*Mt,p=S[2],Se+=p*O,De+=p*Ce,it+=p*qe,We+=p*ht,kt+=p*Ke,Je+=p*st,yt+=p*vt,xt+=p*ke,Ft+=p*Rt,wt+=p*dt,mt+=p*$t,Tt+=p*Ot,St+=p*fn,$e+=p*ln,lt+=p*pn,je+=p*Mt,p=S[3],De+=p*O,it+=p*Ce,We+=p*qe,kt+=p*ht,Je+=p*Ke,yt+=p*st,xt+=p*vt,Ft+=p*ke,wt+=p*Rt,mt+=p*dt,Tt+=p*$t,St+=p*Ot,$e+=p*fn,lt+=p*ln,je+=p*pn,et+=p*Mt,p=S[4],it+=p*O,We+=p*Ce,kt+=p*qe,Je+=p*ht,yt+=p*Ke,xt+=p*st,Ft+=p*vt,wt+=p*ke,mt+=p*Rt,Tt+=p*dt,St+=p*$t,$e+=p*Ot,lt+=p*fn,je+=p*ln,et+=p*pn,nt+=p*Mt,p=S[5],We+=p*O,kt+=p*Ce,Je+=p*qe,yt+=p*ht,xt+=p*Ke,Ft+=p*st,wt+=p*vt,mt+=p*ke,Tt+=p*Rt,St+=p*dt,$e+=p*$t,lt+=p*Ot,je+=p*fn,et+=p*ln,nt+=p*pn,b+=p*Mt,p=S[6],kt+=p*O,Je+=p*Ce,yt+=p*qe,xt+=p*ht,Ft+=p*Ke,wt+=p*st,mt+=p*vt,Tt+=p*ke,St+=p*Rt,$e+=p*dt,lt+=p*$t,je+=p*Ot,et+=p*fn,nt+=p*ln,b+=p*pn,I+=p*Mt,p=S[7],Je+=p*O,yt+=p*Ce,xt+=p*qe,Ft+=p*ht,wt+=p*Ke,mt+=p*st,Tt+=p*vt,St+=p*ke,$e+=p*Rt,lt+=p*dt,je+=p*$t,et+=p*Ot,nt+=p*fn,b+=p*ln,I+=p*pn,U+=p*Mt,p=S[8],yt+=p*O,xt+=p*Ce,Ft+=p*qe,wt+=p*ht,mt+=p*Ke,Tt+=p*st,St+=p*vt,$e+=p*ke,lt+=p*Rt,je+=p*dt,et+=p*$t,nt+=p*Ot,b+=p*fn,I+=p*ln,U+=p*pn,z+=p*Mt,p=S[9],xt+=p*O,Ft+=p*Ce,wt+=p*qe,mt+=p*ht,Tt+=p*Ke,St+=p*st,$e+=p*vt,lt+=p*ke,je+=p*Rt,et+=p*dt,nt+=p*$t,b+=p*Ot,I+=p*fn,U+=p*ln,z+=p*pn,B+=p*Mt,p=S[10],Ft+=p*O,wt+=p*Ce,mt+=p*qe,Tt+=p*ht,St+=p*Ke,$e+=p*st,lt+=p*vt,je+=p*ke,et+=p*Rt,nt+=p*dt,b+=p*$t,I+=p*Ot,U+=p*fn,z+=p*ln,B+=p*pn,$+=p*Mt,p=S[11],wt+=p*O,mt+=p*Ce,Tt+=p*qe,St+=p*ht,$e+=p*Ke,lt+=p*st,je+=p*vt,et+=p*ke,nt+=p*Rt,b+=p*dt,I+=p*$t,U+=p*Ot,z+=p*fn,B+=p*ln,$+=p*pn,ae+=p*Mt,p=S[12],mt+=p*O,Tt+=p*Ce,St+=p*qe,$e+=p*ht,lt+=p*Ke,je+=p*st,et+=p*vt,nt+=p*ke,b+=p*Rt,I+=p*dt,U+=p*$t,z+=p*Ot,B+=p*fn,$+=p*ln,ae+=p*pn,de+=p*Mt,p=S[13],Tt+=p*O,St+=p*Ce,$e+=p*qe,lt+=p*ht,je+=p*Ke,et+=p*st,nt+=p*vt,b+=p*ke,I+=p*Rt,U+=p*dt,z+=p*$t,B+=p*Ot,$+=p*fn,ae+=p*ln,de+=p*pn,Me+=p*Mt,p=S[14],St+=p*O,$e+=p*Ce,lt+=p*qe,je+=p*ht,et+=p*Ke,nt+=p*st,b+=p*vt,I+=p*ke,U+=p*Rt,z+=p*dt,B+=p*$t,$+=p*Ot,ae+=p*fn,de+=p*ln,Me+=p*pn,Ie+=p*Mt,p=S[15],$e+=p*O,lt+=p*Ce,je+=p*qe,et+=p*ht,nt+=p*Ke,b+=p*st,I+=p*vt,U+=p*ke,z+=p*Rt,B+=p*dt,$+=p*$t,ae+=p*Ot,de+=p*fn,Me+=p*ln,Ie+=p*pn,Ne+=p*Mt,ne+=38*lt,re+=38*je,Se+=38*et,De+=38*nt,it+=38*b,We+=38*I,kt+=38*U,Je+=38*z,yt+=38*B,xt+=38*$,Ft+=38*ae,wt+=38*de,mt+=38*Me,Tt+=38*Ie,St+=38*Ne,L=1,p=ne+L+65535,L=Math.floor(p/65536),ne=p-L*65536,p=re+L+65535,L=Math.floor(p/65536),re=p-L*65536,p=Se+L+65535,L=Math.floor(p/65536),Se=p-L*65536,p=De+L+65535,L=Math.floor(p/65536),De=p-L*65536,p=it+L+65535,L=Math.floor(p/65536),it=p-L*65536,p=We+L+65535,L=Math.floor(p/65536),We=p-L*65536,p=kt+L+65535,L=Math.floor(p/65536),kt=p-L*65536,p=Je+L+65535,L=Math.floor(p/65536),Je=p-L*65536,p=yt+L+65535,L=Math.floor(p/65536),yt=p-L*65536,p=xt+L+65535,L=Math.floor(p/65536),xt=p-L*65536,p=Ft+L+65535,L=Math.floor(p/65536),Ft=p-L*65536,p=wt+L+65535,L=Math.floor(p/65536),wt=p-L*65536,p=mt+L+65535,L=Math.floor(p/65536),mt=p-L*65536,p=Tt+L+65535,L=Math.floor(p/65536),Tt=p-L*65536,p=St+L+65535,L=Math.floor(p/65536),St=p-L*65536,p=$e+L+65535,L=Math.floor(p/65536),$e=p-L*65536,ne+=L-1+37*(L-1),L=1,p=ne+L+65535,L=Math.floor(p/65536),ne=p-L*65536,p=re+L+65535,L=Math.floor(p/65536),re=p-L*65536,p=Se+L+65535,L=Math.floor(p/65536),Se=p-L*65536,p=De+L+65535,L=Math.floor(p/65536),De=p-L*65536,p=it+L+65535,L=Math.floor(p/65536),it=p-L*65536,p=We+L+65535,L=Math.floor(p/65536),We=p-L*65536,p=kt+L+65535,L=Math.floor(p/65536),kt=p-L*65536,p=Je+L+65535,L=Math.floor(p/65536),Je=p-L*65536,p=yt+L+65535,L=Math.floor(p/65536),yt=p-L*65536,p=xt+L+65535,L=Math.floor(p/65536),xt=p-L*65536,p=Ft+L+65535,L=Math.floor(p/65536),Ft=p-L*65536,p=wt+L+65535,L=Math.floor(p/65536),wt=p-L*65536,p=mt+L+65535,L=Math.floor(p/65536),mt=p-L*65536,p=Tt+L+65535,L=Math.floor(p/65536),Tt=p-L*65536,p=St+L+65535,L=Math.floor(p/65536),St=p-L*65536,p=$e+L+65535,L=Math.floor(p/65536),$e=p-L*65536,ne+=L-1+37*(L-1),_[0]=ne,_[1]=re,_[2]=Se,_[3]=De,_[4]=it,_[5]=We,_[6]=kt,_[7]=Je,_[8]=yt,_[9]=xt,_[10]=Ft,_[11]=wt,_[12]=mt,_[13]=Tt,_[14]=St,_[15]=$e}function ue(_,S){q(_,S,S)}function Re(_,S){var E=e(),p;for(p=0;p<16;p++)E[p]=S[p];for(p=253;p>=0;p--)ue(E,E),p!==2&&p!==4&&q(E,E,S);for(p=0;p<16;p++)_[p]=E[p]}function Pe(_,S){var E=e(),p;for(p=0;p<16;p++)E[p]=S[p];for(p=250;p>=0;p--)ue(E,E),p!==1&&q(E,E,S);for(p=0;p<16;p++)_[p]=E[p]}function Fe(_,S,E){var p=new Uint8Array(32),L=new Float64Array(80),ne,re,Se=e(),De=e(),it=e(),We=e(),kt=e(),Je=e();for(re=0;re<31;re++)p[re]=S[re];for(p[31]=S[31]&127|64,p[0]&=248,xe(L,E),re=0;re<16;re++)De[re]=L[re],We[re]=Se[re]=it[re]=0;for(Se[0]=We[0]=1,re=254;re>=0;--re)ne=p[re>>>3]>>>(re&7)&1,K(Se,De,ne),K(it,We,ne),ve(kt,Se,it),He(Se,Se,it),ve(it,De,We),He(De,De,We),ue(We,kt),ue(Je,Se),q(Se,it,Se),q(it,De,kt),ve(kt,Se,it),He(Se,Se,it),ue(De,Se),He(it,We,Je),q(Se,it,l),ve(Se,Se,We),q(it,it,Se),q(Se,We,Je),q(We,De,L),ue(De,kt),K(Se,De,ne),K(it,We,ne);for(re=0;re<16;re++)L[re+16]=Se[re],L[re+32]=it[re],L[re+48]=De[re],L[re+64]=We[re];var yt=L.subarray(32),xt=L.subarray(16);return Re(yt,yt),q(xt,xt,yt),ee(_,xt),0}function at(_,S){return Fe(_,S,s)}function ie(_,S){return t(S,32),at(_,S)}function le(_,S,E){var p=new Uint8Array(32);return Fe(p,E,S),C(_,i,p,D)}var Te=G,be=Q;function ge(_,S,E,p,L,ne){var re=new Uint8Array(32);return le(re,L,ne),Te(_,S,E,p,re)}function ot(_,S,E,p,L,ne){var re=new Uint8Array(32);return le(re,L,ne),be(_,S,E,p,re)}var ut=[1116352408,3609767458,1899447441,602891725,3049323471,3964484399,3921009573,2173295548,961987163,4081628472,1508970993,3053834265,2453635748,2937671579,2870763221,3664609560,3624381080,2734883394,310598401,1164996542,607225278,1323610764,1426881987,3590304994,1925078388,4068182383,2162078206,991336113,2614888103,633803317,3248222580,3479774868,3835390401,2666613458,4022224774,944711139,264347078,2341262773,604807628,2007800933,770255983,1495990901,1249150122,1856431235,1555081692,3175218132,1996064986,2198950837,2554220882,3999719339,2821834349,766784016,2952996808,2566594879,3210313671,3203337956,3336571891,1034457026,3584528711,2466948901,113926993,3758326383,338241895,168717936,666307205,1188179964,773529912,1546045734,1294757372,1522805485,1396182291,2643833823,1695183700,2343527390,1986661051,1014477480,2177026350,1206759142,2456956037,344077627,2730485921,1290863460,2820302411,3158454273,3259730800,3505952657,3345764771,106217008,3516065817,3606008344,3600352804,1432725776,4094571909,1467031594,275423344,851169720,430227734,3100823752,506948616,1363258195,659060556,3750685593,883997877,3785050280,958139571,3318307427,1322822218,3812723403,1537002063,2003034995,1747873779,3602036899,1955562222,1575990012,2024104815,1125592928,2227730452,2716904306,2361852424,442776044,2428436474,593698344,2756734187,3733110249,3204031479,2999351573,3329325298,3815920427,3391569614,3928383900,3515267271,566280711,3940187606,3454069534,4118630271,4000239992,116418474,1914138554,174292421,2731055270,289380356,3203993006,460393269,320620315,685471733,587496836,852142971,1086792851,1017036298,365543100,1126000580,2618297676,1288033470,3409855158,1501505948,4234509866,1607167915,987167468,1816402316,1246189591];function Wt(_,S,E,p){for(var L=new Int32Array(16),ne=new Int32Array(16),re,Se,De,it,We,kt,Je,yt,xt,Ft,wt,mt,Tt,St,$e,lt,je,et,nt,b,I,U,z,B,$,ae,de=_[0],Me=_[1],Ie=_[2],Ne=_[3],O=_[4],Ce=_[5],qe=_[6],ht=_[7],Ke=S[0],st=S[1],vt=S[2],ke=S[3],Rt=S[4],dt=S[5],$t=S[6],Ot=S[7],fn=0;p>=128;){for(nt=0;nt<16;nt++)b=8*nt+fn,L[nt]=E[b+0]<<24|E[b+1]<<16|E[b+2]<<8|E[b+3],ne[nt]=E[b+4]<<24|E[b+5]<<16|E[b+6]<<8|E[b+7];for(nt=0;nt<80;nt++)if(re=de,Se=Me,De=Ie,it=Ne,We=O,kt=Ce,Je=qe,yt=ht,xt=Ke,Ft=st,wt=vt,mt=ke,Tt=Rt,St=dt,$e=$t,lt=Ot,I=ht,U=Ot,z=U&65535,B=U>>>16,$=I&65535,ae=I>>>16,I=(O>>>14|Rt<<18)^(O>>>18|Rt<<14)^(Rt>>>9|O<<23),U=(Rt>>>14|O<<18)^(Rt>>>18|O<<14)^(O>>>9|Rt<<23),z+=U&65535,B+=U>>>16,$+=I&65535,ae+=I>>>16,I=O&Ce^~O&qe,U=Rt&dt^~Rt&$t,z+=U&65535,B+=U>>>16,$+=I&65535,ae+=I>>>16,I=ut[nt*2],U=ut[nt*2+1],z+=U&65535,B+=U>>>16,$+=I&65535,ae+=I>>>16,I=L[nt%16],U=ne[nt%16],z+=U&65535,B+=U>>>16,$+=I&65535,ae+=I>>>16,B+=z>>>16,$+=B>>>16,ae+=$>>>16,je=$&65535|ae<<16,et=z&65535|B<<16,I=je,U=et,z=U&65535,B=U>>>16,$=I&65535,ae=I>>>16,I=(de>>>28|Ke<<4)^(Ke>>>2|de<<30)^(Ke>>>7|de<<25),U=(Ke>>>28|de<<4)^(de>>>2|Ke<<30)^(de>>>7|Ke<<25),z+=U&65535,B+=U>>>16,$+=I&65535,ae+=I>>>16,I=de&Me^de&Ie^Me&Ie,U=Ke&st^Ke&vt^st&vt,z+=U&65535,B+=U>>>16,$+=I&65535,ae+=I>>>16,B+=z>>>16,$+=B>>>16,ae+=$>>>16,yt=$&65535|ae<<16,lt=z&65535|B<<16,I=it,U=mt,z=U&65535,B=U>>>16,$=I&65535,ae=I>>>16,I=je,U=et,z+=U&65535,B+=U>>>16,$+=I&65535,ae+=I>>>16,B+=z>>>16,$+=B>>>16,ae+=$>>>16,it=$&65535|ae<<16,mt=z&65535|B<<16,Me=re,Ie=Se,Ne=De,O=it,Ce=We,qe=kt,ht=Je,de=yt,st=xt,vt=Ft,ke=wt,Rt=mt,dt=Tt,$t=St,Ot=$e,Ke=lt,nt%16===15)for(b=0;b<16;b++)I=L[b],U=ne[b],z=U&65535,B=U>>>16,$=I&65535,ae=I>>>16,I=L[(b+9)%16],U=ne[(b+9)%16],z+=U&65535,B+=U>>>16,$+=I&65535,ae+=I>>>16,je=L[(b+1)%16],et=ne[(b+1)%16],I=(je>>>1|et<<31)^(je>>>8|et<<24)^je>>>7,U=(et>>>1|je<<31)^(et>>>8|je<<24)^(et>>>7|je<<25),z+=U&65535,B+=U>>>16,$+=I&65535,ae+=I>>>16,je=L[(b+14)%16],et=ne[(b+14)%16],I=(je>>>19|et<<13)^(et>>>29|je<<3)^je>>>6,U=(et>>>19|je<<13)^(je>>>29|et<<3)^(et>>>6|je<<26),z+=U&65535,B+=U>>>16,$+=I&65535,ae+=I>>>16,B+=z>>>16,$+=B>>>16,ae+=$>>>16,L[b]=$&65535|ae<<16,ne[b]=z&65535|B<<16;I=de,U=Ke,z=U&65535,B=U>>>16,$=I&65535,ae=I>>>16,I=_[0],U=S[0],z+=U&65535,B+=U>>>16,$+=I&65535,ae+=I>>>16,B+=z>>>16,$+=B>>>16,ae+=$>>>16,_[0]=de=$&65535|ae<<16,S[0]=Ke=z&65535|B<<16,I=Me,U=st,z=U&65535,B=U>>>16,$=I&65535,ae=I>>>16,I=_[1],U=S[1],z+=U&65535,B+=U>>>16,$+=I&65535,ae+=I>>>16,B+=z>>>16,$+=B>>>16,ae+=$>>>16,_[1]=Me=$&65535|ae<<16,S[1]=st=z&65535|B<<16,I=Ie,U=vt,z=U&65535,B=U>>>16,$=I&65535,ae=I>>>16,I=_[2],U=S[2],z+=U&65535,B+=U>>>16,$+=I&65535,ae+=I>>>16,B+=z>>>16,$+=B>>>16,ae+=$>>>16,_[2]=Ie=$&65535|ae<<16,S[2]=vt=z&65535|B<<16,I=Ne,U=ke,z=U&65535,B=U>>>16,$=I&65535,ae=I>>>16,I=_[3],U=S[3],z+=U&65535,B+=U>>>16,$+=I&65535,ae+=I>>>16,B+=z>>>16,$+=B>>>16,ae+=$>>>16,_[3]=Ne=$&65535|ae<<16,S[3]=ke=z&65535|B<<16,I=O,U=Rt,z=U&65535,B=U>>>16,$=I&65535,ae=I>>>16,I=_[4],U=S[4],z+=U&65535,B+=U>>>16,$+=I&65535,ae+=I>>>16,B+=z>>>16,$+=B>>>16,ae+=$>>>16,_[4]=O=$&65535|ae<<16,S[4]=Rt=z&65535|B<<16,I=Ce,U=dt,z=U&65535,B=U>>>16,$=I&65535,ae=I>>>16,I=_[5],U=S[5],z+=U&65535,B+=U>>>16,$+=I&65535,ae+=I>>>16,B+=z>>>16,$+=B>>>16,ae+=$>>>16,_[5]=Ce=$&65535|ae<<16,S[5]=dt=z&65535|B<<16,I=qe,U=$t,z=U&65535,B=U>>>16,$=I&65535,ae=I>>>16,I=_[6],U=S[6],z+=U&65535,B+=U>>>16,$+=I&65535,ae+=I>>>16,B+=z>>>16,$+=B>>>16,ae+=$>>>16,_[6]=qe=$&65535|ae<<16,S[6]=$t=z&65535|B<<16,I=ht,U=Ot,z=U&65535,B=U>>>16,$=I&65535,ae=I>>>16,I=_[7],U=S[7],z+=U&65535,B+=U>>>16,$+=I&65535,ae+=I>>>16,B+=z>>>16,$+=B>>>16,ae+=$>>>16,_[7]=ht=$&65535|ae<<16,S[7]=Ot=z&65535|B<<16,fn+=128,p-=128}return p}function Lt(_,S,E){var p=new Int32Array(8),L=new Int32Array(8),ne=new Uint8Array(256),re,Se=E;for(p[0]=1779033703,p[1]=3144134277,p[2]=1013904242,p[3]=2773480762,p[4]=1359893119,p[5]=2600822924,p[6]=528734635,p[7]=1541459225,L[0]=4089235720,L[1]=2227873595,L[2]=4271175723,L[3]=1595750129,L[4]=2917565137,L[5]=725511199,L[6]=4215389547,L[7]=327033209,Wt(p,L,S,E),E%=128,re=0;re<E;re++)ne[re]=S[Se-E+re];for(ne[E]=128,E=256-128*(E<112?1:0),ne[E-9]=0,g(ne,E-8,Se/536870912|0,Se<<3),Wt(p,L,ne,E),re=0;re<8;re++)g(_,8*re,p[re],L[re]);return 0}function bn(_,S){var E=e(),p=e(),L=e(),ne=e(),re=e(),Se=e(),De=e(),it=e(),We=e();He(E,_[1],_[0]),He(We,S[1],S[0]),q(E,E,We),ve(p,_[0],_[1]),ve(We,S[0],S[1]),q(p,p,We),q(L,_[3],S[3]),q(L,L,c),q(ne,_[2],S[2]),ve(ne,ne,ne),He(re,p,E),He(Se,ne,L),ve(De,ne,L),ve(it,p,E),q(_[0],re,Se),q(_[1],it,De),q(_[2],De,Se),q(_[3],re,it)}function Sn(_,S,E){var p;for(p=0;p<4;p++)K(_[p],S[p],E)}function An(_,S){var E=e(),p=e(),L=e();Re(L,S[2]),q(E,S[0],L),q(p,S[1],L),ee(_,p),_[31]^=oe(E)<<7}function Dn(_,S,E){var p,L;for(j(_[0],r),j(_[1],a),j(_[2],a),j(_[3],r),L=255;L>=0;--L)p=E[L/8|0]>>(L&7)&1,Sn(_,S,p),bn(S,_),bn(_,_),Sn(_,S,p)}function Nn(_,S){var E=[e(),e(),e(),e()];j(E[0],u),j(E[1],f),j(E[2],a),q(E[3],u,f),Dn(_,E,S)}function J(_,S,E){var p=new Uint8Array(64),L=[e(),e(),e(),e()],ne;for(E||t(S,32),Lt(p,S,32),p[0]&=248,p[31]&=127,p[31]|=64,Nn(L,p),An(_,L),ne=0;ne<32;ne++)S[ne+32]=_[ne];return 0}var Cn=new Float64Array([237,211,245,92,26,99,18,88,214,156,247,162,222,249,222,20,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,16]);function Jt(_,S){var E,p,L,ne;for(p=63;p>=32;--p){for(E=0,L=p-32,ne=p-12;L<ne;++L)S[L]+=E-16*S[p]*Cn[L-(p-32)],E=Math.floor((S[L]+128)/256),S[L]-=E*256;S[L]+=E,S[p]=0}for(E=0,L=0;L<32;L++)S[L]+=E-(S[31]>>4)*Cn[L],E=S[L]>>8,S[L]&=255;for(L=0;L<32;L++)S[L]-=E*Cn[L];for(p=0;p<32;p++)S[p+1]+=S[p]>>8,_[p]=S[p]&255}function en(_){var S=new Float64Array(64),E;for(E=0;E<64;E++)S[E]=_[E];for(E=0;E<64;E++)_[E]=0;Jt(_,S)}function Ge(_,S,E,p){var L=new Uint8Array(64),ne=new Uint8Array(64),re=new Uint8Array(64),Se,De,it=new Float64Array(64),We=[e(),e(),e(),e()];Lt(L,p,32),L[0]&=248,L[31]&=127,L[31]|=64;var kt=E+64;for(Se=0;Se<E;Se++)_[64+Se]=S[Se];for(Se=0;Se<32;Se++)_[32+Se]=L[32+Se];for(Lt(re,_.subarray(32),E+32),en(re),Nn(We,re),An(_,We),Se=32;Se<64;Se++)_[Se]=p[Se];for(Lt(ne,_,E+64),en(ne),Se=0;Se<64;Se++)it[Se]=0;for(Se=0;Se<32;Se++)it[Se]=re[Se];for(Se=0;Se<32;Se++)for(De=0;De<32;De++)it[Se+De]+=ne[Se]*L[De];return Jt(_.subarray(32),it),kt}function Fn(_,S){var E=e(),p=e(),L=e(),ne=e(),re=e(),Se=e(),De=e();return j(_[2],a),xe(_[1],S),ue(L,_[1]),q(ne,L,o),He(L,L,_[2]),ve(ne,_[2],ne),ue(re,ne),ue(Se,re),q(De,Se,re),q(E,De,L),q(E,E,ne),Pe(E,E),q(E,E,L),q(E,E,ne),q(E,E,ne),q(_[0],E,ne),ue(p,_[0]),q(p,p,ne),te(p,L)&&q(_[0],_[0],d),ue(p,_[0]),q(p,p,ne),te(p,L)?-1:(oe(_[0])===S[31]>>7&&He(_[0],r,_[0]),q(_[3],_[0],_[1]),0)}function ft(_,S,E,p){var L,ne=new Uint8Array(32),re=new Uint8Array(64),Se=[e(),e(),e(),e()],De=[e(),e(),e(),e()];if(E<64||Fn(De,p))return-1;for(L=0;L<E;L++)_[L]=S[L];for(L=0;L<32;L++)_[L+32]=p[L];if(Lt(re,_,E),en(re),Dn(Se,De,re),Nn(De,S.subarray(32)),bn(Se,De),An(ne,Se),E-=64,x(S,0,ne,0)){for(L=0;L<E;L++)_[L]=0;return-1}for(L=0;L<E;L++)_[L]=S[L+64];return E}var bt=32,N=24,w=32,se=16,we=32,me=32,Be=32,Oe=32,fe=32,pe=N,ze=w,Qe=se,k=64,he=32,Ae=64,Le=32,Ve=64;n.lowlevel={crypto_core_hsalsa20:C,crypto_stream_xor:W,crypto_stream:R,crypto_stream_salsa20_xor:T,crypto_stream_salsa20:y,crypto_onetimeauth:V,crypto_onetimeauth_verify:X,crypto_verify_16:M,crypto_verify_32:x,crypto_secretbox:G,crypto_secretbox_open:Q,crypto_scalarmult:Fe,crypto_scalarmult_base:at,crypto_box_beforenm:le,crypto_box_afternm:Te,crypto_box:ge,crypto_box_open:ot,crypto_box_keypair:ie,crypto_hash:Lt,crypto_sign:Ge,crypto_sign_keypair:J,crypto_sign_open:ft,crypto_secretbox_KEYBYTES:bt,crypto_secretbox_NONCEBYTES:N,crypto_secretbox_ZEROBYTES:w,crypto_secretbox_BOXZEROBYTES:se,crypto_scalarmult_BYTES:we,crypto_scalarmult_SCALARBYTES:me,crypto_box_PUBLICKEYBYTES:Be,crypto_box_SECRETKEYBYTES:Oe,crypto_box_BEFORENMBYTES:fe,crypto_box_NONCEBYTES:pe,crypto_box_ZEROBYTES:ze,crypto_box_BOXZEROBYTES:Qe,crypto_sign_BYTES:k,crypto_sign_PUBLICKEYBYTES:he,crypto_sign_SECRETKEYBYTES:Ae,crypto_sign_SEEDBYTES:Le,crypto_hash_BYTES:Ve,gf:e,D:o,L:Cn,pack25519:ee,unpack25519:xe,M:q,A:ve,S:ue,Z:He,pow2523:Pe,add:bn,set25519:j,modL:Jt,scalarmult:Dn,scalarbase:Nn};function Xe(_,S){if(_.length!==bt)throw new Error("bad key size");if(S.length!==N)throw new Error("bad nonce size")}function gt(_,S){if(_.length!==Be)throw new Error("bad public key size");if(S.length!==Oe)throw new Error("bad secret key size")}function ye(){for(var _=0;_<arguments.length;_++)if(!(arguments[_]instanceof Uint8Array))throw new TypeError("unexpected type, use Uint8Array")}function Pt(_){for(var S=0;S<_.length;S++)_[S]=0}n.randomBytes=function(_){var S=new Uint8Array(_);return t(S,_),S},n.secretbox=function(_,S,E){ye(_,S,E),Xe(E,S);for(var p=new Uint8Array(w+_.length),L=new Uint8Array(p.length),ne=0;ne<_.length;ne++)p[ne+w]=_[ne];return G(L,p,p.length,S,E),L.subarray(se)},n.secretbox.open=function(_,S,E){ye(_,S,E),Xe(E,S);for(var p=new Uint8Array(se+_.length),L=new Uint8Array(p.length),ne=0;ne<_.length;ne++)p[ne+se]=_[ne];return p.length<32||Q(L,p,p.length,S,E)!==0?null:L.subarray(w)},n.secretbox.keyLength=bt,n.secretbox.nonceLength=N,n.secretbox.overheadLength=se,n.scalarMult=function(_,S){if(ye(_,S),_.length!==me)throw new Error("bad n size");if(S.length!==we)throw new Error("bad p size");var E=new Uint8Array(we);return Fe(E,_,S),E},n.scalarMult.base=function(_){if(ye(_),_.length!==me)throw new Error("bad n size");var S=new Uint8Array(we);return at(S,_),S},n.scalarMult.scalarLength=me,n.scalarMult.groupElementLength=we,n.box=function(_,S,E,p){var L=n.box.before(E,p);return n.secretbox(_,S,L)},n.box.before=function(_,S){ye(_,S),gt(_,S);var E=new Uint8Array(fe);return le(E,_,S),E},n.box.after=n.secretbox,n.box.open=function(_,S,E,p){var L=n.box.before(E,p);return n.secretbox.open(_,S,L)},n.box.open.after=n.secretbox.open,n.box.keyPair=function(){var _=new Uint8Array(Be),S=new Uint8Array(Oe);return ie(_,S),{publicKey:_,secretKey:S}},n.box.keyPair.fromSecretKey=function(_){if(ye(_),_.length!==Oe)throw new Error("bad secret key size");var S=new Uint8Array(Be);return at(S,_),{publicKey:S,secretKey:new Uint8Array(_)}},n.box.publicKeyLength=Be,n.box.secretKeyLength=Oe,n.box.sharedKeyLength=fe,n.box.nonceLength=pe,n.box.overheadLength=n.secretbox.overheadLength,n.sign=function(_,S){if(ye(_,S),S.length!==Ae)throw new Error("bad secret key size");var E=new Uint8Array(k+_.length);return Ge(E,_,_.length,S),E},n.sign.open=function(_,S){if(ye(_,S),S.length!==he)throw new Error("bad public key size");var E=new Uint8Array(_.length),p=ft(E,_,_.length,S);if(p<0)return null;for(var L=new Uint8Array(p),ne=0;ne<L.length;ne++)L[ne]=E[ne];return L},n.sign.detached=function(_,S){for(var E=n.sign(_,S),p=new Uint8Array(k),L=0;L<p.length;L++)p[L]=E[L];return p},n.sign.detached.verify=function(_,S,E){if(ye(_,S,E),S.length!==k)throw new Error("bad signature size");if(E.length!==he)throw new Error("bad public key size");var p=new Uint8Array(k+_.length),L=new Uint8Array(k+_.length),ne;for(ne=0;ne<k;ne++)p[ne]=S[ne];for(ne=0;ne<_.length;ne++)p[ne+k]=_[ne];return ft(L,p,p.length,E)>=0},n.sign.keyPair=function(){var _=new Uint8Array(he),S=new Uint8Array(Ae);return J(_,S),{publicKey:_,secretKey:S}},n.sign.keyPair.fromSecretKey=function(_){if(ye(_),_.length!==Ae)throw new Error("bad secret key size");for(var S=new Uint8Array(he),E=0;E<S.length;E++)S[E]=_[32+E];return{publicKey:S,secretKey:new Uint8Array(_)}},n.sign.keyPair.fromSeed=function(_){if(ye(_),_.length!==Le)throw new Error("bad seed size");for(var S=new Uint8Array(he),E=new Uint8Array(Ae),p=0;p<32;p++)E[p]=_[p];return J(S,E,!0),{publicKey:S,secretKey:E}},n.sign.publicKeyLength=he,n.sign.secretKeyLength=Ae,n.sign.seedLength=Le,n.sign.signatureLength=k,n.hash=function(_){ye(_);var S=new Uint8Array(Ve);return Lt(S,_,_.length),S},n.hash.hashLength=Ve,n.verify=function(_,S){return ye(_,S),_.length===0||S.length===0||_.length!==S.length?!1:m(_,0,S,0,_.length)===0},n.setPRNG=function(_){t=_},(function(){var _=typeof self<"u"?self.crypto||self.msCrypto:null;if(_&&_.getRandomValues){var S=65536;n.setPRNG(function(E,p){var L,ne=new Uint8Array(p);for(L=0;L<p;L+=S)_.getRandomValues(ne.subarray(L,L+Math.min(p-L,S)));for(L=0;L<p;L++)E[L]=ne[L];Pt(ne)})}else typeof gp<"u"&&(_=q0(),_&&_.randomBytes&&n.setPRNG(function(E,p){var L,ne=_.randomBytes(p);for(L=0;L<p;L++)E[L]=ne[L];Pt(ne)}))})()})(typeof oh<"u"&&oh.exports?oh.exports:self.nacl=self.nacl||{})});var vp={"Flor solar":"Sunflower","da savia":"gives sap"," de savia por segundo":" sap per second",Nido:"Nest","cría bichos":"breeds critters","un bicho cada ":"a critter every "," s, hasta ":" s, up to ",Espino:"Thornbush",dispara:"shoots","saca ":"takes out "," bichos por segundo al que pasa cerca":" critters per second from anyone nearby","Roble escudo":"Shield Oak",aguanta:"holds the line","da +":"gives +","% de defensa a los claros vecinos":"% defense to neighboring glades","Hongo nodriza":"Nurse Mushroom","cría al lado":"breeds next door","cría acá y en cada claro vecino, hasta ":"breeds here and in each neighboring glade, up to "," bichos":" critters","Helecho escarcha":"Frost Fern",frena:"slows down","los enemigos cercanos van ":"nearby enemies move ","% más lento":"% slower",Lanzasemillas:"Seed Launcher",bombardea:"bombards","cada 6 s saca ":"every 6 s takes out "," bichos de un claro enemigo a distancia":" critters from a distant enemy glade","Liana veloz":"Swift Vine",acelera:"speeds up","la tropa que sale de acá va ":"troops leaving from here move ","% más rápido":"% faster","Flor de magma":"Magma Flower",quema:"burns","quema ":"burns "," por segundo a quien ataque acá o al lado":" per second on anyone attacking here or next door","Loto dorado":"Golden Lotus","mucha savia":"lots of sap"," de savia por segundo, pero se defiende mal":" sap per second, but defends poorly",Carnívora:"Flytrap",devora:"devours","cada 7 s se come ":"every 7 s eats "," enemigos de un bocado":" enemies in one bite","Cactus bomba":"Bomb Cactus",explota:"explodes","si la toman, explota y mata ":"if captured, explodes and kills ","Diente de león":"Dandelion","cada ":"every "," s saca ":" s takes out "," de un claro vecino, y si queda vacío es tuyo":" from a neighboring glade, and if it empties, it is yours",Prisma:"Prism",potencia:"boosts","las plantas vecinas rinden ":"neighboring plants yield ","% más":"% more","Árbol madre":"Mother Tree","savia y bichos":"sap and critters"," de savia y cría, hasta ":" sap and breeds, up to ","Raíces hondas":"Deep roots","Empezás cada batalla con ":"You start every battle with "," de savia extra":" extra sap","Savia espesa":"Thick sap","Entra ":"You get ","% más de savia":"% more sap","Crías sanas":"Healthy broods","Tus bichos nacen ":"Your critters are born ","Corteza dura":"Tough bark","Tus plantas tienen ":"Your plants have ","% más de vida":"% more health",Colmillos:"Fangs","Tus bichos pegan ":"Your critters hit ","% más fuerte":"% harder",Común:"Basic","parejo en todo":"balanced at everything",Blindado:"Armored","aguanta mucho, camina lento":"very tough, walks slowly",Veloz:"Fast","llega antes, aguanta menos":"gets there first, less tough",Escupidor:"Spitter","pega fuerte, es frágil":"hits hard, is fragile",Taladro:"Driller","rompe plantas y muros":"breaks plants and walls",Sanador:"Healer","cura a su grupo en la pelea":"heals its group in a fight",Tierra:"Earth","Sin sorpresas: ideal para aprender.":"No surprises: ideal for learning.",Musgo:"Moss",Pradera:"Meadow",Arcilla:"Clay",Raíz:"Root",Lluvia:"Rain","Cuando llueve, la savia rinde 40% más y todos caminan más lento.":"When it rains, sap yields 40% more and everyone walks slower.",Llovizna:"Drizzle",Charco:"Puddle",Aguacero:"Downpour",Diluvio:"Deluge",Fuego:"Fire","Se prenden claros. Sacá la tropa cuando veas el aviso.":"Glades catch fire. Move your troops out when you see the warning.",Chispa:"Spark",Brasa:"Ember",Hoguera:"Bonfire",Incendio:"Blaze",Hielo:"Ice","Algunos claros se congelan: ni crían ni dejan salir tropa.":"Some glades freeze: they stop breeding and troops can't leave.",Escarcha:"Frost",Nevada:"Snowfall",Glaciar:"Glacier",Ventisca:"Blizzard",Rayo:"Lightning","Caen rayos que matan media tropa. El aviso dura poco.":"Lightning kills half the troops it hits. The warning is short.",Nubarrón:"Storm Cloud",Relámpago:"Flash",Trueno:"Thunder",Tormenta:"Storm",Arena:"Sand","La tormenta de arena frena la tropa y ciega a los espinos.":"Sandstorms slow troops and blind Thornbushes.",Duna:"Dune",Espejismo:"Mirage",Oasis:"Oasis",Simún:"Simoom",Lava:"Lava","La lava brota en los claros y quema a quien esté ahí.":"Lava erupts in glades and burns whoever is there.",Fumarola:"Fumarole",Basalto:"Basalt",Cráter:"Crater",Erupción:"Eruption",Esporas:"Spores","Nubes tóxicas frenan las crías y enferman la tropa.":"Toxic clouds slow breeding and sicken troops.",Ciénaga:"Swamp",Moho:"Mold",Bruma:"Mist",Pantano:"Marsh",Meteoritos:"Meteorites","Un meteorito mata casi toda la tropa y baja un nivel la planta.":"A meteorite kills almost all the troops and lowers the plant one level.",Cometa:"Comet",Impacto:"Impact",Enjambre:"Swarm",Cinturón:"Belt",Viento:"Wind","Con las ráfagas todos corren 70% más: atacá y defendé rápido.":"During gusts everyone runs 70% faster: attack and defend quickly.",Brisa:"Breeze",Ráfaga:"Gust",Vendaval:"Gale",Ciclón:"Cyclone",Cristal:"Crystal","La luz rebota: todo lo que dispara llega 40% más lejos.":"Light bounces: everything that shoots reaches 40% farther.",Cuarzo:"Quartz",Amatista:"Amethyst",Geoda:"Geode",Espectro:"Spectrum",Eclipse:"Eclipse","Durante el eclipse casi no hay savia, pero se cría 70% más.":"During an eclipse there is almost no sap, but breeding is 70% faster.",Penumbra:"Penumbra",Ocaso:"Sunset",Umbra:"Umbra",Medianoche:"Midnight","Origen del Óxido":"Origin of the Rust","Rayos, meteoritos y eclipses, todo junto.":"Lightning, meteorites and eclipses, all at once.",Ceniza:"Ash",Núcleo:"Core","Tomá el Corazón de Óxido":"Capture the Rust Heart","Llegá a tener {v} claros":"Hold {v} glades","Tomá el claro dorado y aguantalo {v} segundos":"Capture the golden glade and hold it for {v} seconds","Aguantá {m} sin perder tu Corazón":"Survive {m} without losing your Heart","Tomá el Corazón de Óxido sin plantar Nidos":"Capture the Rust Heart without planting Nests","Derrotá al jefe: {j}":"Defeat the boss: {j}","Escarabajo Herrumbre":"Rust Beetle","Pisa fuerte: los claros vecinos pierden parte de la tropa.":"It stomps hard: neighboring glades lose part of their troops.","Reina Colmena":"Hive Queen","Pare bichos y los manda a tus claros.":"Spawns critters and sends them to your glades.","Gusano Taladro":"Drill Worm","Se entierra y aparece en tu frontera.":"Burrows and pops up at your border.","Araña de Cristal":"Crystal Spider","Teje telarañas que congelan tus claros.":"Spins webs that freeze your glades.","Coloso del Núcleo":"Core Colossus","Usa los golpes de todos los demás jefes.":"Uses every other boss's attack.","Lluvia de savia":"Sap shower","Entra 80% más de savia para los dos.":"Both sides get 80% more sap.",Sequía:"Drought","Entra 40% menos de savia, pero los dos arrancan con 140.":"Both sides get 40% less sap, but start with 140.","Todos corren":"Everybody runs","La tropa camina 60% más rápido.":"Troops walk 60% faster.","Sin infancia":"No childhood","Los dos arrancan en la etapa 2.":"Both sides start at stage 2.","Plantas de papel":"Paper plants","Todas las plantas tienen la mitad de vida.":"All plants have half their health.","Cielo enojado":"Angry sky","Caen rayos, lava, hielo y meteoritos sin parar.":"Nonstop lightning, lava, ice and meteorites.",Superpoblación:"Overpopulation","Los bichos nacen 60% más rápido.":"Critters are born 60% faster.","Visita del jefe":"The boss drops by","Un jefe camina por el planeta. Derrotalo para ganar.":"A boss walks around the planet. Defeat it to win.",Fácil:"Easy",Normal:"Normal",Difícil:"Hard",Caparazón:"Shell","+30% de vida para tus bichos":"+30% health for your critters",Alas:"Wings","Tus bichos se mueven 50% más rápido":"Your critters move 50% faster",Cosecha:"Harvest","+35% de savia en todo el planeta":"+35% sap across the planet","Espinas vivas":"Living thorns","Tus espinos pegan el doble":"Your Thornbushes hit twice as hard",Marea:"Tide","Tus nidos crían 50% más rápido":"Your Nests breed 50% faster",Titanes:"Titans","+40% de ataque: bichos gigantes":"+40% attack: giant critters",Tutorial:"Tutorial","Versión ":"Version ","Desafío del día":"Daily challenge",Ganar:"Win","Derrotar al jefe":"Defeat the boss","Ganar en menos de ":"Win in under ","Terminar con ":"Finish with "," claros o más":" glades or more","Perder 1 claro como mucho":"Lose 1 glade at most","Perder ":"Lose "," claros como mucho":" glades at most",Corazón:"Heart","Corazón de Óxido":"Rust Heart","Pozo de Óxido":"Rust Well","Criadero de Óxido":"Rust Hatchery","Garfio de Óxido":"Rust Hook","Se prende fuego un claro tuyo":"One of your glades is catching fire","Se te va a congelar un claro":"One of your glades is about to freeze","Va a caer un rayo en un claro tuyo":"Lightning is about to hit your glade","Va a brotar lava en un claro tuyo":"Lava is about to erupt in your glade","Una nube tóxica va a un claro tuyo":"A toxic cloud is heading for your glade","Cae un meteorito en un claro tuyo":"A meteorite is falling on your glade","Llueve: 40% más savia, tropa más lenta":"Rain: 40% more sap, slower troops","Tormenta de arena: tropa lenta, espinos ciegos":"Sandstorm: slow troops, blind Thornbushes","Ráfagas: todos corren 70% más":"Gusts: everyone runs 70% faster","Eclipse: poca savia, 70% más crías":"Eclipse: little sap, 70% more breeding","En llamas":"On fire",Congelado:"Frozen","Nube tóxica":"Toxic cloud",Vida:"Health",Ataque:"Attack",Defensa:"Defense",Curación:"Healing",Claro:"Glade","Cada círculo del planeta es un claro. Los verdes son tuyos, los grises son salvajes y los naranjas son del Óxido.":"Each circle on the planet is a glade. Green ones are yours, gray ones are wild and orange ones belong to the Rust.","Tocá el claro verde vacío que señala la flecha.":"Tap the empty green glade the arrow points to.",Savia:"Sap","La savia es tu moneda: con ella plantás y mejorás. Está arriba a la izquierda. La Flor solar te da más.":"Sap is your currency: you use it to plant and upgrade. It's at the top left. Sunflowers give you more.","Plantá una Flor solar en un claro vacío.":"Plant a Sunflower in an empty glade.",Bichos:"Critters","Los bichos son tu tropa: defienden y atacan. El número de cada claro es cuántos hay. Nacen en los Nidos.":"Critters are your troops: they defend and attack. The number on each glade is how many there are. They are born in Nests.","Plantá un Nido en el otro claro vacío.":"Plant a Nest in the other empty glade.",Clases:"Types","Hay seis clases de bichos: el blindado aguanta, el veloz llega antes, el taladro rompe muros. Cada Nido cría una.":"There are six types of critters: armored ones are tough, fast ones arrive first, drillers break walls. Each Nest breeds one type.",Atacar:"Attack","Para crecer, tomá claros vecinos. El panel te dice antes si ganás, si está parejo o si perdés.":"To grow, capture neighboring glades. The panel tells you beforehand if you win, if it's even or if you lose.","Tocá el claro gris que señala la flecha y atacalo.":"Tap the gray glade the arrow points to and attack it.",Rasgos:"Traits","Cada planta tiene vida, ataque, defensa y curación. Al mejorarla suben. Si no te sirve más, vendela por la mitad.":"Each plant has health, attack, defense and healing. They go up when you upgrade it. If you no longer need it, sell it for half.","Tocá la Flor solar para ver sus rasgos.":"Tap the Sunflower to see its traits.",Etapa:"Stage","Evolucionar te pasa de etapa: tus bichos pegan y aguantan más, y se abren mejoras. Además elegís una mutación.":"Evolving takes you to the next stage: your critters hit harder and last longer, and upgrades unlock. You also pick a mutation.",'Tocá el botón amarillo "Evolucionar" de arriba.':'Tap the yellow "Evolve" button at the top.',"Es tu planta principal: si cae, perdés. Podés rodearlo con un muro y sumarle torres que disparan.":"It's your main plant: if it falls, you lose. You can surround it with a wall and add towers that shoot.","Tocá tu Corazón y hacé un muro.":"Tap your Heart and build a wall.",Reunir:"Gather","Reunir junta en un claro los bichos libres de todos los demás. También podés mandar solo la mitad.":"Gathering brings the free critters from all your other glades into one. You can also send just half.",'Tocá un claro tuyo de la frontera y usá "Reunir".':'Tap one of your border glades and use "Gather".',"Ganás cuando tomás el Corazón de Óxido. Avanzá claro por claro y llegá con mucha tropa.":"You win by capturing the Rust Heart. Advance glade by glade and arrive with plenty of troops.","Tomá el Corazón de Óxido. Ya podés jugar solo.":"Capture the Rust Heart. You're ready to play on your own.",'<p class="nota2">Tutorial, ':'<p class="nota2">Tutorial, '," de ":" of ",Entendido:"Got it","Salir del tutorial":"Leave the tutorial","Cada círculo del planeta. Verde es tuyo, azul de tu aliado, gris salvaje y naranja del Óxido o de tu rival. En cada claro entra una planta.":"Each circle on the planet. Green is yours, blue is your ally's, gray is wild and orange is the Rust's or your rival's. Each glade fits one plant.","La planta principal de cada bando. Quien pierde el suyo pierde la batalla. Siempre guarda una parte de su tropa.":"Each side's main plant. Whoever loses theirs loses the battle. It always keeps some troops back.",Óxido:"Rust","Tu enemigo: oxida el planeta y maneja sus claros con la inteligencia del juego.":"Your enemy: it rusts the planet and runs its glades with the game's AI.","La moneda. Sirve para plantar, mejorar, evolucionar y construir. El número verde es cuánta entra por segundo.":"The currency. Used to plant, upgrade, evolve and build. The green number is how much comes in per second.","La tropa. El número de cada claro dice cuántos hay ahí. Defienden donde están y atacan los claros vecinos.":"Your troops. The number on each glade says how many are there. They defend where they stand and attack neighboring glades.","Clase de bicho":"Critter type"," La elegís en cada Nido, Corazón, Hongo nodriza y Árbol madre.":" You choose it in each Nest, Heart, Nurse Mushroom and Mother Tree.","Lo que resiste una planta cuando se quedó sin bichos que la defiendan.":"How much a plant can take once it has no critters left to defend it.","Cuántos bichos por segundo le saca una planta a quien la sitia.":"How many critters per second a plant takes from whoever besieges it.","Cuánto menos daño recibe la planta y su tropa.":"How much less damage the plant and its troops take.","Cuánta vida recupera por segundo. También ayuda a las plantas vecinas.":"How much health it recovers per second. It also helps neighboring plants.",Nivel:"Level","Lo que mejora una planta: de 1 a 3. Para subirlo hace falta savia y una etapa igual o mayor.":"What a plant upgrades: from 1 to 3. You need sap and a stage equal or higher.","Lo que evoluciona tu bando: de 1 a 4. Mejora a todos tus bichos y abre niveles y clases nuevas.":"What your side evolves: from 1 to 4. It improves all your critters and unlocks new levels and types.",Mutación:"Mutation","La ventaja que elegís al evolucionar. Dura toda la batalla.":"The perk you pick when evolving. It lasts the whole battle.",Muro:"Wall","Protege al Corazón: hay que romperlo antes de tocar a la tropa o a la planta. Se repara solo cuando nadie ataca.":"Protects the Heart: it must be broken before touching the troops or the plant. It repairs itself when nobody attacks.",Torres:"Towers","Le disparan a los enemigos que se acercan al Corazón.":"They shoot enemies that come near the Heart.","Junta en un claro los bichos libres de los demás: todos o la mitad.":"Brings the free critters from your other glades into one: all or half.",Vender:"Sell","Saca una planta y devuelve la mitad de lo que costó, con mejoras incluidas. El claro queda libre.":"Removes a plant and returns half of what it cost, upgrades included. The glade becomes free.","Plantas especiales":"Special plants","Ganás una cada 4 mundos y llevás hasta 3 a cada batalla.":"You win one every 4 worlds and carry up to 3 into each battle.",Objetivo:"Goal","Casi siempre es tomar el Corazón de Óxido. En algunos mundos es otro: tener cierta cantidad de claros, aguantar un tiempo, cuidar el claro dorado o ganar sin Nidos.":"Usually it's capturing the Rust Heart. In some worlds it's different: holding a number of glades, surviving for a while, keeping the golden glade or winning without Nests.",Estrellas:"Stars","Hay tres por mundo: ganar, hacerlo rápido y perder pocos claros. Podés juntarlas en intentos distintos.":"Three per world: win, win fast and lose few glades. You can collect them in separate attempts.",Mejoras:"Upgrades","Lo que comprás con estrellas. Quedan para siempre, menos en las partidas de a dos.":"What you buy with stars. They last forever, except in two-player games.",Jefe:"Boss","Un gigante cada 10 mundos. Camina hacia tus claros y protege el Corazón de Óxido: se gana derrotándolo a él. La vida que pierde no la recupera.":"A giant every 10 worlds. It walks toward your glades and protects the Rust Heart: you win by defeating it. It never recovers lost health.","Orden automática":"Auto order","Un claro manda solo su tropa a otro, o todos los que crían mandan al que elijas. Los puntos claros muestran el camino.":"A glade sends its troops to another by itself, or all breeding glades send to the one you pick. The light dots show the path.","Un mundo nuevo por día con una regla rara y tres plantas prestadas. Si ganás días seguidos, sube tu racha.":"A new world every day with an odd rule and three borrowed plants. Win several days in a row to grow your streak.",Ambiente:"Environment","Cambia cada 4 mundos y trae su peligro: rayos, lava, hielo, eclipses. El círculo rojo avisa dónde va a golpear.":"Changes every 4 worlds and brings its own danger: lightning, lava, ice, eclipses. The red circle warns where it will hit.","Cómo se juega":"How to play","Una batalla corta que explica cada concepto a medida que lo usás. Es opcional y no cambia tu avance.":"A short battle that explains each concept as you use it. It's optional and doesn't change your progress.","Empezar el tutorial":"Start the tutorial",Conceptos:"Concepts","Actualizando Zarvia…":"Updating Zarvia…","Se abre al ganar el mundo ":"Unlocks when you win world ","Volver a jugar":"Play again","A brotar":"Bloom!",Cerrado:"Locked",'<p class="nota2">Podés juntar las estrellas en intentos distintos.</p>':'<p class="nota2">You can collect the stars in separate attempts.</p>',Jugar:"Play",Cerrar:"Close","Gráficos ":"Graphics: ","<h2>Partida de a dos</h2><p>La batalla sigue mientras mirás esto.</p>":"<h2>Two-player game</h2><p>The battle goes on while you read this.</p>",Seguir:"Resume","Abandonar la partida":"Leave the game","<h2>Pausa</h2><p>":"<h2>Paused</h2><p>","Mundo ":"World "," de batalla.</p>":" of battle.</p>","Empezar de nuevo":"Start over","Salir al menú":"Exit to menu",automáticos:"auto",altos:"high",medios:"medium",bajos:"low",'<h2>Ya sabés jugar</h2><p>Terminaste el tutorial. Los conceptos quedan en "Cómo se juega".</p>':'<h2>You know how to play</h2><p>You finished the tutorial. The concepts stay under "How to play".</p>',"<h2>Tu Corazón se oxidó</h2><p>Pasa. Probá de nuevo o andá directo al primer mundo.</p>":"<h2>Your Heart rusted</h2><p>It happens. Try again or go straight to the first world.</p>","Repetir el tutorial":"Repeat the tutorial","Ir a los mundos":"Go to the worlds","Ver el resumen":"See the summary","<h2>Desafío ganado</h2><p>":"<h2>Challenge won</h2><p>"," de batalla.":" of battle."," Sumaste una estrella. Racha: ":" You earned a star. Streak: ","1 día":"1 day"," días":" days"," Mañana hay otro.</p>":" There's another one tomorrow.</p>","<h2>Tu Corazón se oxidó</h2><p>Aguantaste ":"<h2>Your Heart rusted</h2><p>You lasted "," Podés probar de nuevo las veces que quieras.</p>":" You can try again as many times as you like.</p>","Otra vez":"Try again","<h2>Ganaste</h2><p>":"<h2>You won</h2><p>","Cambiar mis plantas":"Change my plants","Volver al menú":"Back to menu","El Óxido se terminó":"The Rust is over"," volvió a brotar":" is blooming again","</div><p>Ganaste en ":"</div><p>You won in "," Una estrella nueva.":" One new star."," estrellas nuevas.":" new stars."," Completaste los 50 mundos.":" You completed all 50 worlds."," Ahora viene ":" Next up, ",'"><div><b>Planta nueva: ':'"><div><b>New plant: ',".</span><span>Plantarla cuesta ":".</span><span>Planting it costs ","Elegir qué plantas llevo":"Choose which plants I carry","Cuando un claro titila en rojo, sacá la tropa: se está por prender.":"When a glade blinks red, move the troops out: it's about to catch fire.","No dejes toda la tropa en un solo claro: si se congela, no sale.":"Don't keep all your troops in one glade: if it freezes, they can't leave.","Repartí la tropa: un rayo mata la mitad de la que encuentre.":"Spread your troops: lightning kills half of what it hits.","Atacá entre una tormenta de arena y la siguiente.":"Attack between one sandstorm and the next.","Corré la tropa apenas veas el aviso de lava.":"Move your troops as soon as you see the lava warning.","Repartí los nidos: la nube tóxica frena las crías.":"Spread your Nests: the toxic cloud slows breeding.","Tenés 5 segundos para vaciar el claro donde va a caer.":"You have 5 seconds to empty the glade where it will land.","Aprovechá la ráfaga para atacar lejos y volver.":"Use the gusts to attack far away and come back.","Los espinos llegan más lejos: poné uno cerca de cada frontera.":"Thornbushes reach farther: put one near each border.","Juntá savia antes del eclipse y criá tropa mientras dura.":"Save sap before the eclipse and breed troops while it lasts.","Repartí la tropa y guardá savia para el eclipse.":"Spread your troops and save sap for the eclipse.","Plantá espinos en la frontera y no dejes claros sin tropa.":"Plant Thornbushes at the border and don't leave glades without troops.","Ya estás en la última etapa.":"You're already at the last stage.","Te faltan ":"You need "," de savia para evolucionar.":" more sap to evolve.","<h2>Etapa ":"<h2>Stage ","</h2><p>Todos tus bichos pegan y aguantan más":"</h2><p>All your critters hit harder and last longer",", y tus plantas pueden subir a nivel ":", and your plants can reach level ",". Cuesta ":". Costs ",'. Elegí una mutación:</p><div class="fila"></div><button class="bot c">Ahora no</button>':'. Pick a mutation:</p><div class="fila"></div><button class="bot c">Not now</button>'," evolucionó a la etapa ":" evolved to stage ","Tu aliado":"Your ally","Tu rival":"Your rival","El Óxido":"The Rust","Los azules son de tu aliado. Si cae cualquiera de los dos Corazones, pierden.":"Blue ones are your ally's. If either Heart falls, you both lose.","Tomá el Corazón de tu rival antes de que tome el tuyo.":"Capture your rival's Heart before they capture yours.","Tocá un claro verde vacío y plantá una Flor solar.":"Tap an empty green glade and plant a Sunflower.","Bien. Ahora un Nido, que cría bichos.":"Good. Now a Nest, which breeds critters.","Tocá un claro vecino y atacalo cuando diga que ganás.":"Tap a neighboring glade and attack when it says you win.","Juntá ":"Gather "," de savia y tocá Evolucionar.":" sap and tap Evolve.","Buscá el Corazón de Óxido y tomalo.":"Find the Rust Heart and capture it.",Evolucionar:"Evolve","Etapa ":"Stage ","Etapa 4":"Stage 4","Se cortó con ":"Lost connection with ","tu aliado":"your ally","tu rival":"your rival",". Esperando ":". Waiting ","¡Tu Corazón va por la mitad de vida!":"Your Heart is down to half its health!","Tus claros: ":"Your glades: ","Aguantá ":"Survive ","Aguantá el claro dorado: ":"Hold the golden glade: ","Tomá el claro dorado":"Capture the golden glade","manda a otro claro":"sends to a glade","<h2>Orden automática</h2><p>La tropa que se junta en un claro sale sola hacia otro, sin que la toques. Dura hasta que la quites o pierdas el destino.":"<h2>Auto order</h2><p>Troops that build up in a glade leave for another one by themselves, without a tap. It lasts until you remove it or lose the destination."," Ahora ":" Right now ","1 claro manda":"1 glade sends"," claros mandan":" glades send"," acá.":" here.","Cambiar adónde manda este claro":"Change where this glade sends","Que este claro mande a otro":"This glade sends to another","Que todos los que crían manden acá":"All breeding glades send here","1 claro va a mandar":"1 glade will send"," claros van a mandar":" glades will send"," su tropa acá.":" its troops here.","Todavía no tenés otros claros que críen.":"You don't have other breeding glades yet.","Quitar la orden de este claro":"Remove this glade's order","Quitar todas las órdenes":"Remove all orders","Aviso: ":"Warning: "," bicho":" critter","¿Seguro? <b>+":"Sure? <b>+","Vender ":"Sell ","Vendida por ":"Sold for "," de savia. El claro quedó libre.":" sap. The glade is free.","Cría bichos<b>":"Breeds<b>","Marchan ":"Marching: "," bichos.":" critters.","No hay bichos libres para mover.":"No free critters to move.","Mandar todos":"Send all","Reunir todos":"Gather all","Mandar la mitad":"Send half","Reunir mitad":"Gather half","Orden automática<b>":"Auto order<b>","¿Adónde manda?":"Where should it send?","Tocá en el planeta uno de tus claros.":"Tap one of your glades on the planet.",Cancelar:"Cancel","Tocá un claro del planeta":"Tap a glade on the planet","Mi Corazón":"My Heart",Aliado:"Ally","Ver al jefe":"See the boss",Enemigo:"Enemy","Corazón enemigo":"Enemy Heart","¡Está el jefe! ":"The boss is here! ","Te falta savia: ":"Not enough sap: "," cuesta ":" costs ","Claro libre":"Free glade","Que vengan solos":"Auto-send here","Corazón, etapa ":"Heart, stage ",", nivel ":", level ","<b>Nivel ":"<b>Level ",". Vida ":". Health ","Falta evolucionar":"Evolve first","Subir ":"Upgrade ","Te falta savia.":"Not enough sap."," de tu aliado":", your ally's","Claro de tu aliado":"Your ally's glade","Podés cruzar por acá y mandarle bichos para defender.":"You can cross here and send critters to defend it."," de vida":" health","Está lejos: acercate tomando claros.":"It's far: get closer by capturing glades.","No tenés bichos libres al lado.":"You have no free critters next to it.","Con ":"With "," bichos no alcanza, pero la vida que le saques no la recupera.":" critters it's not enough, but it never recovers the health you take."," bichos está parejo.":" critters it's even."," bichos lo derrotás.":" critters you defeat it."," rival":" (rival)"," de Óxido":" of Rust","Claro rival":"Rival glade","Claro oxidado":"Rusted glade","Claro salvaje":"Wild glade"," defienden":" defending","El jefe protege este Corazón. Derrotalo a él para ganar.":"The boss protects this Heart. Defeat the boss to win.","Está lejos: primero tomá un claro vecino.":"It's far: capture a neighboring glade first."," bichos perdés.":" critters you lose."," bichos ganás.":" critters you win."," Tiene un muro de ":" It has a wall of ",": los taladros lo rompen el triple de rápido.":": drillers break it three times as fast.","Atacar con ":"Attack with ","¡Al ataque!":"Charge!","Va la mitad":"Sending half","Van todos":"Sending all","Mejorar ":"Upgrade ","Hacer ":"Build ","<span>Al máximo</span>":"<span>Maxed out</span>","Te falta savia: cuesta ":"Not enough sap: it costs ","Protege al Corazón y su tropa":"Protects the Heart and its troops","Resiste ":"Holds ","Disparan al que se acerca":"Shoot whoever comes near","Sacan ":"Take out "," por segundo":" per second","<h2>¿Qué bichos cría?</h2><p>Cambiar cuesta ":"<h2>Which critters?</h2><p>Changing costs ",'. Los que ya nacieron no cambian.</p><div class="clases"></div><button class="bot c">Cerrar</button>':`. The ones already born don't change.</p><div class="clases"></div><button class="bot c">Close</button>`,"Se abre en la etapa ":"Unlocks at stage ","Te falta savia":"Not enough sap","Elegí otro de tus claros.":"Pick another one of your glades.","Listo: ese claro manda solo su tropa.":"Done: that glade sends its troops by itself.","Perdiste un claro. Tocá para verlo.":"You lost a glade. Tap to see it.","¡Atacan tu ":"Under attack: your ","! Tocá para verlo.":"! Tap to see it.","¡Te atacan! Tocá para verlo.":"You're under attack! Tap to see it.","¡Atacan el Corazón de tu aliado!":"Your ally's Heart is under attack!",". Tocá para verlo.":". Tap to see it.","¡Rompieron tu muro!":"They broke your wall!","Se cortó una orden automática: perdiste el destino.":"An auto order stopped: you lost the destination.","¡El jefe pisó fuerte!":"The boss stomped!","¡El jefe mandó bichos nuevos!":"The boss sent new critters!","¡El jefe salió de abajo de la tierra! Tocá para verlo.":"The boss came up from underground! Tap to see it.","¡El jefe congeló claros tuyos! Tocá para verlos.":"The boss froze your glades! Tap to see them.","¡El jefe llegó a un claro tuyo! Tocá para verlo.":"The boss reached one of your glades! Tap to see it.","50 mundos":"50 worlds","Juntaste ":"You have "," de 150 estrellas. En los mundos 10, 20, 30, 40 y 50 hay un jefe.":" of 150 stars. There's a boss in worlds 10, 20, 30, 40 and 50.","<br>Jefe":"<br>Boss","Ganaste: ":"You won: ","Premio: ":"Prize: ","Mis plantas":"My plants","Llevás ":"You carry "," especiales a la batalla, además de las 3 básicas.":" special plants into battle, plus the 3 basic ones.","Ganás una planta nueva cada 4 mundos. Podés llevar hasta 3 a cada batalla.":"You win a new plant every 4 worlds. You can carry up to 3 into each battle.",Plantar:"Plant","Nivel ":"Level ","Se gana en el mundo ":"Won in world ","Ya llevás ":"You already carry ",". Sacá una para sumar ":". Remove one to add ","La llevás. Tocá para sacarla":"Carrying it. Tap to remove","Llevar a la batalla":"Carry into battle","Los demás se abren al avanzar en los mundos.":"The rest unlock as you advance through the worlds.","Plantas especiales que llevás: ":"Special plants you carry: ",ninguna:"none","Contra la IA":"Versus AI","Una batalla suelta, sin internet. No cambia tu avance en los mundos.":"A single battle, no internet needed. It doesn't change your progress in the worlds.",Dificultad:"Difficulty","El Óxido llegó a la etapa ":"The Rust reached stage "," y vos a la ":" and you reached stage ",": evolucioná antes.":": evolve sooner.","Te entró poca savia, ":"You got little sap, "," por segundo: plantá más Flores solares al principio.":" per second: plant more Sunflowers early on.","Criaste pocos bichos, ":"You bred few critters, "," en toda la batalla: sumá Nidos y subilos de nivel.":" in the whole battle: add Nests and level them up.","Perdiste ":"You lost "," claros: poné Espinos o Robles en la frontera.":" glades: put Thornbushes or Oaks at the border.",Resumen:"Summary","duró la batalla":"battle length","bichos criaste":"critters bred","enemigos sacaste":"enemies taken out","claros tomaste":"glades captured","claros perdiste":"glades lost","de savia juntaste":"sap collected","Claros de cada uno":"Glades per side",'" role="img" aria-label="Vos terminaste con ':'" role="img" aria-label="You ended with '," claros y el Óxido con ":" glades and the Rust with ",'" style="fill:#8BF07A">Vos ':'" style="fill:#8BF07A">You ','" style="fill:#FF9A62">Óxido ':'" style="fill:#FF9A62">Rust ',"Lo que más rindió":"What worked best"," de savia":" sap"," bichos criados":" critters bred","sacó ":"took out "," enemigos":" enemies","Para la próxima":"For next time",Volver:"Back","</b><span>para gastar. Se ganan 3 en cada mundo y 1 en cada desafío del día.</span>":"</b><span>to spend. Earn 3 in each world and 1 in each daily challenge.</span>","Quedan para siempre en los mundos, en el desafío y contra la IA. De a dos no se usan, para que sea parejo.":"They last forever in the worlds, the daily challenge and versus AI. Two-player games don't use them, to keep it fair.","<b>Ahora:</b> ":"<b>Now:</b> ","<b>Después:</b> ":"<b>Next:</b> ","Mejorar por ":"Upgrade for ","<b>Al máximo.</b>":"<b>Maxed out.</b>","Recuperar todas las estrellas gastadas":"Get back all spent stars","Hoy te prestan estas plantas":"Today you borrow these plants","Ya lo ganaste. Mañana hay uno nuevo.":"You already won it. There's a new one tomorrow.","Es el mismo mundo para todos y cambia cada día. Ganarlo da una estrella.":"It's the same world for everyone and changes daily. Winning it gives a star.","día seguido":"day in a row","días seguidos":"days in a row","mejor racha":"best streak","desafío ganado":"challenge won","desafíos ganados":"challenges won","Jugarlo otra vez":"Play it again",Ajustes:"Settings",Sonido:"Sound",Alta:"High",Media:"Medium",Baja:"Low",Efectos:"Effects",Música:"Music",Sí:"On",No:"Off",Gráficos:"Graphics",Automáticos:"Auto",Altos:"High",Medios:"Medium",Bajos:"Low","En automático el juego los baja solo si el teléfono no llega.":"On auto, the game lowers them by itself if the phone can't keep up.","Tu avance":"Your progress","Se guarda en este teléfono. Si lo cambiás o borrás la app, lo recuperás con un código.":"It's saved on this phone. If you change phones or delete the app, you can get it back with a code.","Guardar o recuperar mi avance":"Save or restore my progress","Copia del avance":"Progress backup","Mi avance en Zarvia: ":"My Zarvia progress: ",Guardar:"Save","Este código tiene tus mundos, estrellas, mejoras y plantas. Mandátelo por WhatsApp o sacale una foto. Cambia a medida que avanzás.":"This code holds your worlds, stars, upgrades and plants. Send it to yourself or take a photo. It changes as you advance.","Mandarme el código":"Send me the code","Pegá o escribí el código":"Paste or type the code","Código del avance":"Progress code",Recuperar:"Restore","Ese código no es válido. Fijate que esté completo.":"That code isn't valid. Check that it's complete.","<h2>¿Reemplazar tu avance?</h2><p>El código tiene ":"<h2>Replace your progress?</h2><p>The code has "," mundos ganados y ":" worlds won and "," estrellas. En este teléfono hay ":" stars. This phone has "," mundos y ":" worlds and "," estrellas, que se van a perder.</p>":" stars, which will be lost.</p>",Reemplazar:"Replace","Dos jugadores":"Two players","Cada uno en su teléfono, con internet y la misma versión de Zarvia.":"Each on their own phone, with internet and the same version of Zarvia.","Código de tu amigo":"Your friend's code","Ese código no está completo. Son 7 letras y números.":"That code isn't complete. It has 7 letters and numbers.","Tengo un código":"I have a code","Entrar a la partida":"Join the game","Quiero invitar":"I want to invite","Cómo juegan":"How to play","Juntos contra la IA":"Together versus AI","Uno contra uno":"One on one","Cada uno tiene su Corazón y usa sus propias plantas especiales. Si cae uno de los dos, pierden.":"Each has their own Heart and uses their own special plants. If either falls, you both lose.","Para que sea parejo, los dos juegan con tus plantas especiales":"To keep it fair, both play with your special plants",": por ahora ninguna":": none for now","Crear partida":"Create game",'Jugá conmigo a Zarvia. Abrí "Dos jugadores" y poné este código: ':'Play Zarvia with me. Open "Two players" and enter this code: ',"Tu partida":"Your game",Entrando:"Joining","Pasale este código a tu amigo. No cierres Zarvia por mucho rato mientras lo esperás.":"Give this code to your friend. Don't close Zarvia for long while you wait.","Buscando la partida ":"Looking for game ",". Tu amigo tiene que tener Zarvia abierto.":". Your friend needs to have Zarvia open.","Mandar por WhatsApp u otra app":"Send with WhatsApp or another app","Conectando…":"Connecting…","Conectados. Preparando la batalla…":"Connected. Preparing the battle…","Listo. Esperando a tu amigo…":"Ready. Waiting for your friend…","Buscando a tu amigo…":"Looking for your friend…","No se puede conectar. Fijate si tenés internet; sigo intentando.":"Can't connect. Check your internet; I'll keep trying.","<h2>Tu amigo salió</h2><p>La partida de a dos terminó.</p>":"<h2>Your friend left</h2><p>The two-player game is over.</p>","Tienen versiones distintas de Zarvia. Instalen la misma en los dos teléfonos.":"You have different versions of Zarvia. Install the same one on both phones.","Ganaron juntos":"You won together","Le ganaste":"You beat them","Cayó un Corazón":"A Heart fell","Ganó tu rival":"Your rival won"," Mándense bichos cuando ataquen al otro.":" Send each other critters when one is attacked.","Jugar otra":"Play another",' Si tu amigo toca "Jugar otra", arranca sola.':' If your friend taps "Play another", it starts by itself.',"Tu amigo salió de la partida.":"Your friend left the game.","Se perdió la conexión con tu amigo.":"The connection with your friend was lost.","<h2>Quedaste solo</h2><p>":"<h2>You're on your own</h2><p>"," Podés terminarla: la IA maneja ":" You can finish it: the AI plays ","a tu aliado.":"for your ally.","a tu rival.":"for your rival.","Seguir contra la IA":"Continue versus AI",'Este teléfono no puede mostrar gráficos 3D. Probá actualizar "Android System WebView" en Play Store.':`This phone can't show 3D graphics. Try updating "Android System WebView" in the Play Store.`,"Este teléfono no puede mostrar gráficos 3D. Probá actualizar el sistema.":"This phone can't show 3D graphics. Try updating the system.","Actualizado a la ":"Updated to ",'<h2>Bienvenido a Zarvia</h2><p>¿Querés un tutorial corto? Explica cada concepto mientras jugás. Lo podés hacer cuando quieras desde "Cómo se juega".</p>':'<h2>Welcome to Zarvia</h2><p>Want a short tutorial? It explains each concept while you play. You can do it any time from "How to play".</p>',"Hacer el tutorial":"Play the tutorial","Ahora no":"Not now",Meteorito:"Meteorite","Sonido: sí":"Sound: on","Sonido: no":"Sound: off",'Tocá el Nido, después "Cría bichos", y elegí otra clase.':'Tap the Nest, then "Breeds", and pick another type.',"Seguir la batalla guardada":"Resume the saved battle","Instalar la versión nueva":"Install the new version","Planeta anterior":"Previous planet","Planeta siguiente":"Next planet",Velocidad:"Speed",Pausa:"Pause","Brotando…":"Sprouting…","toma claros":"takes glades"};var _p=n=>{try{let e=globalThis.Telefono;return(e&&e.leer?e.leer(n):null)??localStorage.getItem("brotal."+n)}catch{return null}},Yg=()=>{if(typeof document>"u")return"es";let n=(_p("idioma")||"").replace(/"/g,"");return n==="es"||n==="en"?n:_p("mundo")!==null||/^es/i.test(navigator.language||"es")?"es":"en"},yp=typeof document>"u"?"":document.body.innerHTML.replace(/<script[^]*?<\/script>/g,""),Qs=Yg()==="en",Fr=Qs?".":",",h=n=>Qs?vp[n]??n:n;function Mp(){if(!Qs)return;document.documentElement.lang="en";let n=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT),e=[];for(;n.nextNode();)e.push(n.currentNode);for(let t of e){let i=t.nodeValue.trim();i&&t.parentNode.nodeName!=="SCRIPT"&&(t.nodeValue=h(i))}for(let t of document.querySelectorAll("[aria-label]"))t.setAttribute("aria-label",h(t.getAttribute("aria-label")))}var tm=0,sd=1,nm=2;var zr=1,im=2,Ta=3,dr=0,Xn=1,gs=2,kr=0,wa=1,Do=2,rd=3,ad=4,sm=5;var Gr=100,rm=101,am=102,om=103,lm=104,cm=200,um=201,hm=202,dm=203,od=204,ld=205,fm=206,pm=207,mm=208,gm=209,xm=210,vm=211,_m=212,ym=213,Mm=214,uc=0,hc=1,dc=2,va=3,fc=4,pc=5,mc=6,gc=7,cd=0,bm=1,Sm=2,xs=0,ud=1,hd=2,dd=3,fd=4,pd=5,md=6,Vr=7;var gd=300,ks=301,fr=302,No=303,Uo=304,xc=1e3,cs=1001,vc=1002,_n=1003,Zc=1004;var xd=1005;var ei=1006,Am=1007;var Hr=1008;var ui=1009,vd=1010,_d=1011,Ca=1012,Jc=1013,Ki=1014,ni=1015,Qi=1016,$c=1017,Kc=1018,Wr=1020,yd=35902,Md=35899,bd=1021,Sd=1022,es=1023,ds=1026,vs=1027,Qc=1028,eu=1029,pr=1030,tu=1031;var nu=1033,Bo=33776,Oo=33777,zo=33778,ko=33779,iu=35840,su=35841,ru=35842,au=35843,ou=36196,lu=37492,cu=37496,uu=37488,hu=37489,Go=37490,du=37491,fu=37808,pu=37809,mu=37810,gu=37811,xu=37812,vu=37813,_u=37814,yu=37815,Mu=37816,bu=37817,Su=37818,Au=37819,Eu=37820,Tu=37821,wu=36492,Cu=36494,Fu=36495,Ru=36283,Iu=36284,Vo=36285,Pu=36286;var fo=2300,_c=2301,lc=2302,Jh=2303,$h=2400,Kh=2401,Qh=2402;var Em=3200;var Lu=0,Tm=1,Gs="",vi="srgb",po="srgb-linear",mo="linear",Kt="srgb";var cc=7680;var wm=519,Cm=512,Fm=513,Rm=514,Ad=515,Im=516,Pm=517,Ed=518,Td=519,Lm=35044;var wd="300 es",Ii=2e3,_a=2001;function jg(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}var qg={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(qg.Float16Array=Float16Array);function Zg(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function go(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Dm(){let n=go("canvas");return n.style.display="block",n}var bp={},ya=null;function Cd(...n){let e="THREE."+n.shift();ya?ya("log",e,...n):console.log(e,...n)}function Nm(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Et(...n){n=Nm(n);let e="THREE."+n.shift();if(ya)ya("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function At(...n){n=Nm(n);let e="THREE."+n.shift();if(ya)ya("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function us(...n){let e=n.join(" ");e in bp||(bp[e]=!0,Et(...n))}function Um(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var Bm={[uc]:uc,[dc]:mc,[fc]:fc,[va]:pc,[hc]:hc,[mc]:dc,[gc]:gc,[pc]:va},fs=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Zn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Sh=Math.PI/180,yc=180/Math.PI;function Ho(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Zn[n&255]+Zn[n>>8&255]+Zn[n>>16&255]+Zn[n>>24&255]+"-"+Zn[e&255]+Zn[e>>8&255]+"-"+Zn[e>>16&15|64]+Zn[e>>24&255]+"-"+Zn[t&63|128]+Zn[t>>8&255]+"-"+Zn[t>>16&255]+Zn[t>>24&255]+Zn[i&255]+Zn[i>>8&255]+Zn[i>>16&255]+Zn[i>>24&255]).toLowerCase()}function zt(n,e,t){return Math.max(e,Math.min(t,n))}function Jg(n,e){return(n%e+e)%e}function Ah(n,e,t){return(1-t)*n+t*e}function Du(n){return Math.pow(2,Math.floor(Math.log2(n)))}function Fd(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function $g(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=Fd(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function Kg(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=Fd(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var Nd=class Nd{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=zt(this.x,e.x,t.x),this.y=zt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=zt(this.x,e,t),this.y=zt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(zt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(zt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Nd.prototype.isVector2=!0;var tt=Nd,On=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,l){let o=i[s+0],c=i[s+1],u=i[s+2],f=i[s+3],d=r[a+0],g=r[a+1],m=r[a+2],M=r[a+3];if(f!==M||o!==d||c!==g||u!==m){let x=o*d+c*g+u*m+f*M;x<0&&(d=-d,g=-g,m=-m,M=-M,x=-x);let v=1-l;if(x<.9995){let A=Math.acos(x),P=Math.sin(A);v=Math.sin(v*A)/P,l=Math.sin(l*A)/P,o=o*v+d*l,c=c*v+g*l,u=u*v+m*l,f=f*v+M*l}else{o=o*v+d*l,c=c*v+g*l,u=u*v+m*l,f=f*v+M*l;let A=1/Math.sqrt(o*o+c*c+u*u+f*f);o*=A,c*=A,u*=A,f*=A}}e[t]=o,e[t+1]=c,e[t+2]=u,e[t+3]=f}static multiplyQuaternionsFlat(e,t,i,s,r,a){let l=i[s],o=i[s+1],c=i[s+2],u=i[s+3],f=r[a],d=r[a+1],g=r[a+2],m=r[a+3];return e[t]=l*m+u*f+o*g-c*d,e[t+1]=o*m+u*d+c*f-l*g,e[t+2]=c*m+u*g+l*d-o*f,e[t+3]=u*m-l*f-o*d-c*g,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,a=e._order,l=Math.cos,o=Math.sin,c=l(i/2),u=l(s/2),f=l(r/2),d=o(i/2),g=o(s/2),m=o(r/2);switch(a){case"XYZ":this._x=d*u*f+c*g*m,this._y=c*g*f-d*u*m,this._z=c*u*m+d*g*f,this._w=c*u*f-d*g*m;break;case"YXZ":this._x=d*u*f+c*g*m,this._y=c*g*f-d*u*m,this._z=c*u*m-d*g*f,this._w=c*u*f+d*g*m;break;case"ZXY":this._x=d*u*f-c*g*m,this._y=c*g*f+d*u*m,this._z=c*u*m+d*g*f,this._w=c*u*f-d*g*m;break;case"ZYX":this._x=d*u*f-c*g*m,this._y=c*g*f+d*u*m,this._z=c*u*m-d*g*f,this._w=c*u*f+d*g*m;break;case"YZX":this._x=d*u*f+c*g*m,this._y=c*g*f+d*u*m,this._z=c*u*m-d*g*f,this._w=c*u*f-d*g*m;break;case"XZY":this._x=d*u*f-c*g*m,this._y=c*g*f-d*u*m,this._z=c*u*m+d*g*f,this._w=c*u*f+d*g*m;break;default:Et("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],l=t[5],o=t[9],c=t[2],u=t[6],f=t[10],d=i+l+f;if(d>0){let g=.5/Math.sqrt(d+1);this._w=.25/g,this._x=(u-o)*g,this._y=(r-c)*g,this._z=(a-s)*g}else if(i>l&&i>f){let g=2*Math.sqrt(1+i-l-f);this._w=(u-o)/g,this._x=.25*g,this._y=(s+a)/g,this._z=(r+c)/g}else if(l>f){let g=2*Math.sqrt(1+l-i-f);this._w=(r-c)/g,this._x=(s+a)/g,this._y=.25*g,this._z=(o+u)/g}else{let g=2*Math.sqrt(1+f-i-l);this._w=(a-s)/g,this._x=(r+c)/g,this._y=(o+u)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(zt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,l=t._x,o=t._y,c=t._z,u=t._w;return this._x=i*u+a*l+s*c-r*o,this._y=s*u+a*o+r*l-i*c,this._z=r*u+a*c+i*o-s*l,this._w=a*u-i*l-s*o-r*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,l=this.dot(e);l<0&&(i=-i,s=-s,r=-r,a=-a,l=-l);let o=1-t;if(l<.9995){let c=Math.acos(l),u=Math.sin(c);o=Math.sin(o*c)/u,t=Math.sin(t*c)/u,this._x=this._x*o+i*t,this._y=this._y*o+s*t,this._z=this._z*o+r*t,this._w=this._w*o+a*t,this._onChangeCallback()}else this._x=this._x*o+i*t,this._y=this._y*o+s*t,this._z=this._z*o+r*t,this._w=this._w*o+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Ud=class Ud{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Sp.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Sp.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,l=e.z,o=e.w,c=2*(a*s-l*i),u=2*(l*t-r*s),f=2*(r*i-a*t);return this.x=t+o*c+a*f-l*u,this.y=i+o*u+l*c-r*f,this.z=s+o*f+r*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=zt(this.x,e.x,t.x),this.y=zt(this.y,e.y,t.y),this.z=zt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=zt(this.x,e,t),this.y=zt(this.y,e,t),this.z=zt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(zt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,a=t.x,l=t.y,o=t.z;return this.x=s*o-r*l,this.y=r*a-i*o,this.z=i*l-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Eh.copy(this).projectOnVector(e),this.sub(Eh)}reflect(e){return this.sub(Eh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(zt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Ud.prototype.isVector3=!0;var Y=Ud,Eh=new Y,Sp=new On,Bd=class Bd{constructor(e,t,i,s,r,a,l,o,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,l,o,c)}set(e,t,i,s,r,a,l,o,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=l,u[3]=t,u[4]=r,u[5]=o,u[6]=i,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],l=i[3],o=i[6],c=i[1],u=i[4],f=i[7],d=i[2],g=i[5],m=i[8],M=s[0],x=s[3],v=s[6],A=s[1],P=s[4],C=s[7],D=s[2],T=s[5],y=s[8];return r[0]=a*M+l*A+o*D,r[3]=a*x+l*P+o*T,r[6]=a*v+l*C+o*y,r[1]=c*M+u*A+f*D,r[4]=c*x+u*P+f*T,r[7]=c*v+u*C+f*y,r[2]=d*M+g*A+m*D,r[5]=d*x+g*P+m*T,r[8]=d*v+g*C+m*y,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],l=e[5],o=e[6],c=e[7],u=e[8];return t*a*u-t*l*c-i*r*u+i*l*o+s*r*c-s*a*o}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],l=e[5],o=e[6],c=e[7],u=e[8],f=u*a-l*c,d=l*o-u*r,g=c*r-a*o,m=t*f+i*d+s*g;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let M=1/m;return e[0]=f*M,e[1]=(s*c-u*i)*M,e[2]=(l*i-s*a)*M,e[3]=d*M,e[4]=(u*t-s*o)*M,e[5]=(s*r-l*t)*M,e[6]=g*M,e[7]=(i*o-c*t)*M,e[8]=(a*t-i*r)*M,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,l){let o=Math.cos(r),c=Math.sin(r);return this.set(i*o,i*c,-i*(o*a+c*l)+a+e,-s*c,s*o,-s*(-c*a+o*l)+l+t,0,0,1),this}scale(e,t){return us("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Th.makeScale(e,t)),this}rotate(e){return us("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Th.makeRotation(-e)),this}translate(e,t){return us("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Th.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Bd.prototype.isMatrix3=!0;var Ct=Bd,Th=new Ct,Ap=new Ct().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ep=new Ct().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Qg(){let n={enabled:!0,workingColorSpace:po,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Kt&&(s.r=Ps(s.r),s.g=Ps(s.g),s.b=Ps(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Kt&&(s.r=xa(s.r),s.g=xa(s.g),s.b=xa(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Gs?mo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[po]:{primaries:e,whitePoint:i,transfer:mo,toXYZ:Ap,fromXYZ:Ep,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:vi},outputColorSpaceConfig:{drawingBufferColorSpace:vi}},[vi]:{primaries:e,whitePoint:i,transfer:Kt,toXYZ:Ap,fromXYZ:Ep,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:vi}}}),n}var Gt=Qg();function Ps(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function xa(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var ia,Mc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{ia===void 0&&(ia=go("canvas")),ia.width=e.width,ia.height=e.height;let s=ia.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=ia}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=go("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ps(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Ps(t[i]/255)*255):t[i]=Ps(t[i]);return{data:t,width:e.width,height:e.height}}else return Et("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},ex=0,Ma=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:ex++}),this.uuid=Ho(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,l=s.length;a<l;a++)s[a].isDataTexture?r.push(wh(s[a].image)):r.push(wh(s[a]))}else r=wh(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function wh(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Mc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Et("Texture: Unable to serialize Texture."),{})}var tx=0,Ch=new Y,li=class n extends fs{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=cs,s=cs,r=ei,a=Hr,l=es,o=ui,c=n.DEFAULT_ANISOTROPY,u=Gs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:tx++}),this.uuid=Ho(),this.name="",this.source=new Ma(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=l,this.internalFormat=null,this.type=o,this.offset=new tt(0,0),this.repeat=new tt(1,1),this.center=new tt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ct,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ch).x}get height(){return this.source.getSize(Ch).y}get depth(){return this.source.getSize(Ch).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){Et(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Et(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==gd)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case xc:e.x=e.x-Math.floor(e.x);break;case cs:e.x=e.x<0?0:1;break;case vc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case xc:e.y=e.y-Math.floor(e.y);break;case cs:e.y=e.y<0?0:1;break;case vc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};li.DEFAULT_IMAGE=null;li.DEFAULT_MAPPING=gd;li.DEFAULT_ANISOTROPY=1;var Od=class Od{constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=zt(e.w,-1,1);this.w=2*Math.acos(t);let i=Math.sqrt(1-t*t);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,o=e.elements,c=o[0],u=o[4],f=o[8],d=o[1],g=o[5],m=o[9],M=o[2],x=o[6],v=o[10];if(Math.abs(u-d)<.01&&Math.abs(f-M)<.01&&Math.abs(m-x)<.01){if(Math.abs(u+d)<.1&&Math.abs(f+M)<.1&&Math.abs(m+x)<.1&&Math.abs(c+g+v-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let P=(c+1)/2,C=(g+1)/2,D=(v+1)/2,T=(u+d)/4,y=(f+M)/4,R=(m+x)/4;return P>C&&P>D?P<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(P),s=T/i,r=y/i):C>D?C<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(C),i=T/s,r=R/s):D<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(D),i=y/r,s=R/r),this.set(i,s,r,t),this}let A=Math.sqrt((x-m)*(x-m)+(f-M)*(f-M)+(d-u)*(d-u));return Math.abs(A)<.001&&(A=1),this.x=(x-m)/A,this.y=(f-M)/A,this.z=(d-u)/A,this.w=Math.acos((c+g+v-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=zt(this.x,e.x,t.x),this.y=zt(this.y,e.y,t.y),this.z=zt(this.z,e.z,t.z),this.w=zt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=zt(this.x,e,t),this.y=zt(this.y,e,t),this.z=zt(this.z,e,t),this.w=zt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(zt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Od.prototype.isVector4=!0;var sn=Od,bc=class extends fs{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ei,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new sn(0,0,e,t),this.scissorTest=!1,this.viewport=new sn(0,0,e,t),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new li({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:ei,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){let l=this.textures[r],o=l.images?l.images[0]:l.image;o.width=e,o.height=t,o.depth=i,l.isData3DTexture!==!0&&(l.isArrayTexture=o.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=i),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Ma(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},_i=class extends bc{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},xo=class extends li{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=_n,this.minFilter=_n,this.wrapR=cs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Sc=class extends li{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=_n,this.minFilter=_n,this.wrapR=cs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var qc=class qc{constructor(e,t,i,s,r,a,l,o,c,u,f,d,g,m,M,x){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,l,o,c,u,f,d,g,m,M,x)}set(e,t,i,s,r,a,l,o,c,u,f,d,g,m,M,x){let v=this.elements;return v[0]=e,v[4]=t,v[8]=i,v[12]=s,v[1]=r,v[5]=a,v[9]=l,v[13]=o,v[2]=c,v[6]=u,v[10]=f,v[14]=d,v[3]=g,v[7]=m,v[11]=M,v[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new qc().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/sa.setFromMatrixColumn(e,0).length(),r=1/sa.setFromMatrixColumn(e,1).length(),a=1/sa.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),l=Math.sin(i),o=Math.cos(s),c=Math.sin(s),u=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let d=a*u,g=a*f,m=l*u,M=l*f;t[0]=o*u,t[4]=-o*f,t[8]=c,t[1]=g+m*c,t[5]=d-M*c,t[9]=-l*o,t[2]=M-d*c,t[6]=m+g*c,t[10]=a*o}else if(e.order==="YXZ"){let d=o*u,g=o*f,m=c*u,M=c*f;t[0]=d+M*l,t[4]=m*l-g,t[8]=a*c,t[1]=a*f,t[5]=a*u,t[9]=-l,t[2]=g*l-m,t[6]=M+d*l,t[10]=a*o}else if(e.order==="ZXY"){let d=o*u,g=o*f,m=c*u,M=c*f;t[0]=d-M*l,t[4]=-a*f,t[8]=m+g*l,t[1]=g+m*l,t[5]=a*u,t[9]=M-d*l,t[2]=-a*c,t[6]=l,t[10]=a*o}else if(e.order==="ZYX"){let d=a*u,g=a*f,m=l*u,M=l*f;t[0]=o*u,t[4]=m*c-g,t[8]=d*c+M,t[1]=o*f,t[5]=M*c+d,t[9]=g*c-m,t[2]=-c,t[6]=l*o,t[10]=a*o}else if(e.order==="YZX"){let d=a*o,g=a*c,m=l*o,M=l*c;t[0]=o*u,t[4]=M-d*f,t[8]=m*f+g,t[1]=f,t[5]=a*u,t[9]=-l*u,t[2]=-c*u,t[6]=g*f+m,t[10]=d-M*f}else if(e.order==="XZY"){let d=a*o,g=a*c,m=l*o,M=l*c;t[0]=o*u,t[4]=-f,t[8]=c*u,t[1]=d*f+M,t[5]=a*u,t[9]=g*f-m,t[2]=m*f-g,t[6]=l*u,t[10]=M*f+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(nx,e,ix)}lookAt(e,t,i){let s=this.elements;return gi.subVectors(e,t),gi.lengthSq()===0&&(gi.z=1),gi.normalize(),er.crossVectors(i,gi),er.lengthSq()===0&&(Math.abs(i.z)===1?gi.x+=1e-4:gi.z+=1e-4,gi.normalize(),er.crossVectors(i,gi)),er.normalize(),Dl.crossVectors(gi,er),s[0]=er.x,s[4]=Dl.x,s[8]=gi.x,s[1]=er.y,s[5]=Dl.y,s[9]=gi.y,s[2]=er.z,s[6]=Dl.z,s[10]=gi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],l=i[4],o=i[8],c=i[12],u=i[1],f=i[5],d=i[9],g=i[13],m=i[2],M=i[6],x=i[10],v=i[14],A=i[3],P=i[7],C=i[11],D=i[15],T=s[0],y=s[4],R=s[8],W=s[12],F=s[1],V=s[5],X=s[9],G=s[13],Q=s[2],j=s[6],ce=s[10],K=s[14],ee=s[3],te=s[7],oe=s[11],xe=s[15];return r[0]=a*T+l*F+o*Q+c*ee,r[4]=a*y+l*V+o*j+c*te,r[8]=a*R+l*X+o*ce+c*oe,r[12]=a*W+l*G+o*K+c*xe,r[1]=u*T+f*F+d*Q+g*ee,r[5]=u*y+f*V+d*j+g*te,r[9]=u*R+f*X+d*ce+g*oe,r[13]=u*W+f*G+d*K+g*xe,r[2]=m*T+M*F+x*Q+v*ee,r[6]=m*y+M*V+x*j+v*te,r[10]=m*R+M*X+x*ce+v*oe,r[14]=m*W+M*G+x*K+v*xe,r[3]=A*T+P*F+C*Q+D*ee,r[7]=A*y+P*V+C*j+D*te,r[11]=A*R+P*X+C*ce+D*oe,r[15]=A*W+P*G+C*K+D*xe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],l=e[5],o=e[9],c=e[13],u=e[2],f=e[6],d=e[10],g=e[14],m=e[3],M=e[7],x=e[11],v=e[15],A=o*g-c*d,P=l*g-c*f,C=l*d-o*f,D=a*g-c*u,T=a*d-o*u,y=a*f-l*u;return t*(M*A-x*P+v*C)-i*(m*A-x*D+v*T)+s*(m*P-M*D+v*y)-r*(m*C-M*T+x*y)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],a=e[5],l=e[9],o=e[2],c=e[6],u=e[10];return t*(a*u-l*c)-i*(r*u-l*o)+s*(r*c-a*o)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],l=e[5],o=e[6],c=e[7],u=e[8],f=e[9],d=e[10],g=e[11],m=e[12],M=e[13],x=e[14],v=e[15],A=t*l-i*a,P=t*o-s*a,C=t*c-r*a,D=i*o-s*l,T=i*c-r*l,y=s*c-r*o,R=u*M-f*m,W=u*x-d*m,F=u*v-g*m,V=f*x-d*M,X=f*v-g*M,G=d*v-g*x,Q=A*G-P*X+C*V+D*F-T*W+y*R;if(Q===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let j=1/Q;return e[0]=(l*G-o*X+c*V)*j,e[1]=(s*X-i*G-r*V)*j,e[2]=(M*y-x*T+v*D)*j,e[3]=(d*T-f*y-g*D)*j,e[4]=(o*F-a*G-c*W)*j,e[5]=(t*G-s*F+r*W)*j,e[6]=(x*C-m*y-v*P)*j,e[7]=(u*y-d*C+g*P)*j,e[8]=(a*X-l*F+c*R)*j,e[9]=(i*F-t*X-r*R)*j,e[10]=(m*T-M*C+v*A)*j,e[11]=(f*C-u*T-g*A)*j,e[12]=(l*W-a*V-o*R)*j,e[13]=(t*V-i*W+s*R)*j,e[14]=(M*P-m*D-x*A)*j,e[15]=(u*D-f*P+d*A)*j,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,l=e.y,o=e.z,c=r*a,u=r*l;return this.set(c*a+i,c*l-s*o,c*o+s*l,0,c*l+s*o,u*l+i,u*o-s*a,0,c*o-s*l,u*o+s*a,r*o*o+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,a=t._y,l=t._z,o=t._w,c=r+r,u=a+a,f=l+l,d=r*c,g=r*u,m=r*f,M=a*u,x=a*f,v=l*f,A=o*c,P=o*u,C=o*f,D=i.x,T=i.y,y=i.z;return s[0]=(1-(M+v))*D,s[1]=(g+C)*D,s[2]=(m-P)*D,s[3]=0,s[4]=(g-C)*T,s[5]=(1-(d+v))*T,s[6]=(x+A)*T,s[7]=0,s[8]=(m+P)*y,s[9]=(x-A)*y,s[10]=(1-(d+M))*y,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let a=sa.set(s[0],s[1],s[2]).length(),l=sa.set(s[4],s[5],s[6]).length(),o=sa.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Xi.copy(this);let c=1/a,u=1/l,f=1/o;return Xi.elements[0]*=c,Xi.elements[1]*=c,Xi.elements[2]*=c,Xi.elements[4]*=u,Xi.elements[5]*=u,Xi.elements[6]*=u,Xi.elements[8]*=f,Xi.elements[9]*=f,Xi.elements[10]*=f,t.setFromRotationMatrix(Xi),i.x=a,i.y=l,i.z=o,this}makePerspective(e,t,i,s,r,a,l=Ii,o=!1){let c=this.elements,u=2*r/(t-e),f=2*r/(i-s),d=(t+e)/(t-e),g=(i+s)/(i-s),m,M;if(o)m=r/(a-r),M=a*r/(a-r);else if(l===Ii)m=-(a+r)/(a-r),M=-2*a*r/(a-r);else if(l===_a)m=-a/(a-r),M=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return c[0]=u,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=f,c[9]=g,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=M,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,a,l=Ii,o=!1){let c=this.elements,u=2/(t-e),f=2/(i-s),d=-(t+e)/(t-e),g=-(i+s)/(i-s),m,M;if(o)m=1/(a-r),M=a/(a-r);else if(l===Ii)m=-2/(a-r),M=-(a+r)/(a-r);else if(l===_a)m=-1/(a-r),M=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return c[0]=u,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=f,c[9]=0,c[13]=g,c[2]=0,c[6]=0,c[10]=m,c[14]=M,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};qc.prototype.isMatrix4=!0;var Yt=qc,sa=new Y,Xi=new Yt,nx=new Y(0,0,0),ix=new Y(1,1,1),er=new Y,Dl=new Y,gi=new Y,Tp=new Yt,wp=new On,yi=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],l=s[8],o=s[1],c=s[5],u=s[9],f=s[2],d=s[6],g=s[10];switch(t){case"XYZ":this._y=Math.asin(zt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,g),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-zt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(l,g),this._z=Math.atan2(o,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(zt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,g),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(o,r));break;case"ZYX":this._y=Math.asin(-zt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,g),this._z=Math.atan2(o,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(zt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(l,g));break;case"XZY":this._z=Math.asin(-zt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(l,r)):(this._x=Math.atan2(-u,g),this._y=0);break;default:Et("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Tp.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Tp,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return wp.setFromEuler(this),this.setFromQuaternion(wp,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};yi.DEFAULT_ORDER="XYZ";var vo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},sx=0,Cp=new Y,ra=new On,ws=new Yt,Nl=new Y,so=new Y,rx=new Y,ax=new On,Fp=new Y(1,0,0),Rp=new Y(0,1,0),Ip=new Y(0,0,1),Pp={type:"added"},ox={type:"removed"},aa={type:"childadded",child:null},Fh={type:"childremoved",child:null},Rh=!0,Ih=!0,ti=class n extends fs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:sx++}),this.uuid=Ho(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new Y,t=new yi,i=new On,s=new Y(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Yt},normalMatrix:{value:new Ct}}),this.matrix=new Yt,this.matrixWorld=new Yt,this.matrixAutoUpdate=Rh,this.matrixWorldAutoUpdate=Ih,this.matrixWorldNeedsUpdate=!1,this.layers=new vo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ra.setFromAxisAngle(e,t),this.quaternion.multiply(ra),this}rotateOnWorldAxis(e,t){return ra.setFromAxisAngle(e,t),this.quaternion.premultiply(ra),this}rotateX(e){return this.rotateOnAxis(Fp,e)}rotateY(e){return this.rotateOnAxis(Rp,e)}rotateZ(e){return this.rotateOnAxis(Ip,e)}translateOnAxis(e,t){return Cp.copy(e).applyQuaternion(this.quaternion),this.position.add(Cp.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Fp,e)}translateY(e){return this.translateOnAxis(Rp,e)}translateZ(e){return this.translateOnAxis(Ip,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ws.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Nl.copy(e):Nl.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),so.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ws.lookAt(so,Nl,this.up):ws.lookAt(Nl,so,this.up),this.quaternion.setFromRotationMatrix(ws),s&&(ws.extractRotation(s.matrixWorld),ra.setFromRotationMatrix(ws),this.quaternion.premultiply(ra.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(At("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Pp),aa.child=e,this.dispatchEvent(aa),aa.child=null):At("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ox),Fh.child=e,this.dispatchEvent(Fh),Fh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ws.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ws.multiply(e.parent.matrixWorld)),e.applyMatrix4(ws),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Pp),aa.child=e,this.dispatchEvent(aa),aa.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(so,e,rx),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(so,ax,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let a=0,l=r.length;a<l;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(l=>({...l})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(l,o){return l[o.uuid]===void 0&&(l[o.uuid]=o.toJSON(e)),o.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let o=l.shapes;if(Array.isArray(o))for(let c=0,u=o.length;c<u;c++){let f=o[c];r(e.shapes,f)}else r(e.shapes,o)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let o=0,c=this.material.length;o<c;o++)l.push(r(e.materials,this.material[o]));s.material=l}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let l=0;l<this.children.length;l++)s.children.push(this.children[l].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let l=0;l<this.animations.length;l++){let o=this.animations[l];s.animations.push(r(e.animations,o))}}if(t){let l=a(e.geometries),o=a(e.materials),c=a(e.textures),u=a(e.images),f=a(e.shapes),d=a(e.skeletons),g=a(e.animations),m=a(e.nodes);l.length>0&&(i.geometries=l),o.length>0&&(i.materials=o),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),f.length>0&&(i.shapes=f),d.length>0&&(i.skeletons=d),g.length>0&&(i.animations=g),m.length>0&&(i.nodes=m)}return i.object=s,i;function a(l){let o=[];for(let c in l){let u=l[c];delete u.metadata,o.push(u)}return o}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return us('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Rh}static set DEFAULT_MATRIX_AUTO_UPDATE(e){us('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Rh=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return us('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ih}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){us('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ih=e}};ti.DEFAULT_UP=new Y(0,1,0);var hs=class extends ti{constructor(){super(),this.isGroup=!0,this.type="Group"}},lx={type:"move"},ba=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new hs,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new hs,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Y,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Y),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new hs,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Y,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Y,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null,l=this._targetRay,o=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let M of e.hand.values()){let x=t.getJointPose(M,i),v=this._getHandJoint(c,M);x!==null&&(v.matrix.fromArray(x.transform.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale),v.matrixWorldNeedsUpdate=!0,v.jointRadius=x.radius),v.visible=x!==null}let u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],d=u.position.distanceTo(f.position),g=.02,m=.005;c.inputState.pinching&&d>g+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=g-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else o!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,o.eventsEnabled&&o.dispatchEvent({type:"gripUpdated",data:e,target:this})));l!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(lx)))}return l!==null&&(l.visible=s!==null),o!==null&&(o.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new hs;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Om={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Yi={h:0,s:0,l:0},Rr={h:0,s:0,l:0};function Ph(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var ct=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=vi){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Gt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=Gt.workingColorSpace){return this.r=e,this.g=t,this.b=i,Gt.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=Gt.workingColorSpace){if(e=Jg(e,1),t=zt(t,0,1),i=zt(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=Ph(a,r,e+1/3),this.g=Ph(a,r,e),this.b=Ph(a,r,e-1/3)}return Gt.colorSpaceToWorking(this,s),this}setStyle(e,t=vi){function i(r){r!==void 0&&parseFloat(r)<1&&Et("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],l=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Et("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Et("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=vi){let i=Om[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Et("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ps(e.r),this.g=Ps(e.g),this.b=Ps(e.b),this}copyLinearToSRGB(e){return this.r=xa(e.r),this.g=xa(e.g),this.b=xa(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=vi){return Gt.workingToColorSpace(Jn.copy(this),e),Math.round(zt(Jn.r*255,0,255))*65536+Math.round(zt(Jn.g*255,0,255))*256+Math.round(zt(Jn.b*255,0,255))}getHexString(e=vi){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Gt.workingColorSpace){Gt.workingToColorSpace(Jn.copy(this),t);let i=Jn.r,s=Jn.g,r=Jn.b,a=Math.max(i,s,r),l=Math.min(i,s,r),o,c,u=(l+a)/2;if(l===a)o=0,c=0;else{let f=a-l;switch(c=u<=.5?f/(a+l):f/(2-a-l),a){case i:o=(s-r)/f+(s<r?6:0);break;case s:o=(r-i)/f+2;break;case r:o=(i-s)/f+4;break}o/=6}return e.h=o,e.s=c,e.l=u,e}getRGB(e,t=Gt.workingColorSpace){return Gt.workingToColorSpace(Jn.copy(this),t),e.r=Jn.r,e.g=Jn.g,e.b=Jn.b,e}getStyle(e=vi){Gt.workingToColorSpace(Jn.copy(this),e);let t=Jn.r,i=Jn.g,s=Jn.b;return e!==vi?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Yi),this.setHSL(Yi.h+e,Yi.s+t,Yi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Yi),e.getHSL(Rr),Yi.s===0&&(Yi.h=Rr.h),Rr.s===0&&(Rr.h=Yi.h);let i=Ah(Yi.h,Rr.h,t),s=Ah(Yi.s,Rr.s,t),r=Ah(Yi.l,Rr.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Jn=new ct;ct.NAMES=Om;var Ls=class extends ti{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new yi,this.environmentIntensity=1,this.environmentRotation=new yi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},ji=new Y,Cs=new Y,Lh=new Y,Fs=new Y,oa=new Y,la=new Y,Lp=new Y,Dh=new Y,Nh=new Y,Uh=new Y,Bh=new sn,Oh=new sn,zh=new sn,_o=class n{constructor(e=new Y,t=new Y,i=new Y){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),ji.subVectors(e,t),s.cross(ji);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){ji.subVectors(s,t),Cs.subVectors(i,t),Lh.subVectors(e,t);let a=ji.dot(ji),l=ji.dot(Cs),o=ji.dot(Lh),c=Cs.dot(Cs),u=Cs.dot(Lh),f=a*c-l*l;if(f===0)return r.set(0,0,0),null;let d=1/f,g=(c*o-l*u)*d,m=(a*u-l*o)*d;return r.set(1-g-m,m,g)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Fs)===null?!1:Fs.x>=0&&Fs.y>=0&&Fs.x+Fs.y<=1}static getInterpolation(e,t,i,s,r,a,l,o){return this.getBarycoord(e,t,i,s,Fs)===null?(o.x=0,o.y=0,"z"in o&&(o.z=0),"w"in o&&(o.w=0),null):(o.setScalar(0),o.addScaledVector(r,Fs.x),o.addScaledVector(a,Fs.y),o.addScaledVector(l,Fs.z),o)}static getInterpolatedAttribute(e,t,i,s,r,a){return Bh.setScalar(0),Oh.setScalar(0),zh.setScalar(0),Bh.fromBufferAttribute(e,t),Oh.fromBufferAttribute(e,i),zh.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Bh,r.x),a.addScaledVector(Oh,r.y),a.addScaledVector(zh,r.z),a}static isFrontFacing(e,t,i,s){return ji.subVectors(i,t),Cs.subVectors(e,t),ji.cross(Cs).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ji.subVectors(this.c,this.b),Cs.subVectors(this.a,this.b),ji.cross(Cs).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,a,l;oa.subVectors(s,i),la.subVectors(r,i),Dh.subVectors(e,i);let o=oa.dot(Dh),c=la.dot(Dh);if(o<=0&&c<=0)return t.copy(i);Nh.subVectors(e,s);let u=oa.dot(Nh),f=la.dot(Nh);if(u>=0&&f<=u)return t.copy(s);let d=o*f-u*c;if(d<=0&&o>=0&&u<=0&&o-u>0)return a=o/(o-u),t.copy(i).addScaledVector(oa,a);Uh.subVectors(e,r);let g=oa.dot(Uh),m=la.dot(Uh);if(m>=0&&g<=m)return t.copy(r);let M=g*c-o*m;if(M<=0&&c>=0&&m<=0)return l=c/(c-m),t.copy(i).addScaledVector(la,l);let x=u*m-g*f;if(x<=0&&f-u>=0&&g-m>=0)return Lp.subVectors(r,s),l=(f-u)/(f-u+(g-m)),t.copy(s).addScaledVector(Lp,l);let v=1/(x+M+d);return a=M*v,l=d*v,t.copy(i).addScaledVector(oa,a).addScaledVector(la,l)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ps=class{constructor(e=new Y(1/0,1/0,1/0),t=new Y(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(qi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(qi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=qi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,l=r.count;a<l;a++)e.isMesh===!0?e.getVertexPosition(a,qi):qi.fromBufferAttribute(r,a),qi.applyMatrix4(e.matrixWorld),this.expandByPoint(qi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ul.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ul.copy(i.boundingBox)),Ul.applyMatrix4(e.matrixWorld),this.union(Ul)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,qi),qi.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(ro),Bl.subVectors(this.max,ro),ca.subVectors(e.a,ro),ua.subVectors(e.b,ro),ha.subVectors(e.c,ro),!kh(cx,ca,ua,ha,Bl)))return!1;tr.subVectors(ua,ca),nr.subVectors(ha,ua),Ir.subVectors(ca,ha);let t=[0,-tr.z,tr.y,0,-nr.z,nr.y,0,-Ir.z,Ir.y,tr.z,0,-tr.x,nr.z,0,-nr.x,Ir.z,0,-Ir.x,-tr.y,tr.x,0,-nr.y,nr.x,0,-Ir.y,Ir.x,0];return kh(t,ca,ua,ha,Bl)?(Ol.crossVectors(tr,nr),t=[Ol.x,Ol.y,Ol.z],kh(t,ca,ua,ha,Bl)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,qi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(qi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Rs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Rs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Rs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Rs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Rs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Rs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Rs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Rs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Rs),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Rs=[new Y,new Y,new Y,new Y,new Y,new Y,new Y,new Y],qi=new Y,Ul=new ps,ca=new Y,ua=new Y,ha=new Y,tr=new Y,nr=new Y,Ir=new Y,ro=new Y,Bl=new Y,Ol=new Y,Pr=new Y,cx=[1,0,0,0,1,0,0,0,1];function kh(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Pr.fromArray(n,r);let l=s.x*Math.abs(Pr.x)+s.y*Math.abs(Pr.y)+s.z*Math.abs(Pr.z),o=e.dot(Pr),c=t.dot(Pr),u=i.dot(Pr);if(Math.max(-Math.max(o,c,u),Math.min(o,c,u))>l)return!1}return!0}var Un=new Y,zl=new tt,ux=0,vn=class extends fs{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ux++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Lm,this.updateRanges=[],this.gpuType=ni,this.version=0,this._normalizationScale=e!==void 0?Fd(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)zl.fromBufferAttribute(this,t),zl.applyMatrix3(e),this.setXY(t,zl.x,zl.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Un.fromBufferAttribute(this,t),Un.applyMatrix3(e),this.setXYZ(t,Un.x,Un.y,Un.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Un.fromBufferAttribute(this,t),Un.applyMatrix4(e),this.setXYZ(t,Un.x,Un.y,Un.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Un.fromBufferAttribute(this,t),Un.applyNormalMatrix(e),this.setXYZ(t,Un.x,Un.y,Un.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Un.fromBufferAttribute(this,t),Un.transformDirection(e),this.setXYZ(t,Un.x,Un.y,Un.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):$g(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Kg(e,this.array)}};var Nr=class extends vn{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Ur=class extends vn{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var qt=class extends vn{constructor(e,t,i){super(new Float32Array(e),t,i)}},hx=new ps,ao=new Y,Gh=new Y,Ds=class{constructor(e=new Y,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):hx.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ao.subVectors(e,this.center);let t=ao.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(ao,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Gh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ao.copy(e.center).add(Gh)),this.expandByPoint(ao.copy(e.center).sub(Gh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},dx=0,Ri=new Yt,Vh=new ti,da=new Y,xi=new ps,oo=new ps,os=new Y,kl=new Y,Gl=new Y,Rn=class n extends fs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:dx++}),this.uuid=Ho(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(jg(e)?Ur:Nr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Ct().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Ri.makeRotationFromQuaternion(e),this.applyMatrix4(Ri),this}rotateX(e){return Ri.makeRotationX(e),this.applyMatrix4(Ri),this}rotateY(e){return Ri.makeRotationY(e),this.applyMatrix4(Ri),this}rotateZ(e){return Ri.makeRotationZ(e),this.applyMatrix4(Ri),this}translate(e,t,i){return Ri.makeTranslation(e,t,i),this.applyMatrix4(Ri),this}scale(e,t,i){return Ri.makeScale(e,t,i),this.applyMatrix4(Ri),this}lookAt(e){return Vh.lookAt(e),Vh.updateMatrix(),this.applyMatrix4(Vh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(da).negate(),this.translate(da.x,da.y,da.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new qt(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Et("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ps);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){At("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Y(-1/0,-1/0,-1/0),new Y(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];xi.setFromBufferAttribute(r),this.morphTargetsRelative?(kl.addVectors(this.boundingBox.min,xi.min),Gl.addVectors(this.boundingBox.max,xi.max),this.boundingBox.expandByPoint(kl),this.boundingBox.expandByPoint(Gl)):(this.boundingBox.expandByPoint(xi.min),this.boundingBox.expandByPoint(xi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&At('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ds);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){At("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Y,1/0);return}if(e){let i=this.boundingSphere.center;if(xi.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let l=t[r];oo.setFromBufferAttribute(l),this.morphTargetsRelative?(kl.addVectors(xi.min,oo.min),Gl.addVectors(xi.max,oo.max),xi.expandByPoint(kl),xi.expandByPoint(Gl)):(xi.expandByPoint(oo.min),xi.expandByPoint(oo.max))}xi.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)os.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(os));if(t)for(let r=0,a=t.length;r<a;r++){let l=t[r],o=this.morphTargetsRelative;for(let c=0,u=l.count;c<u;c++)os.fromBufferAttribute(l,c),o&&(da.fromBufferAttribute(e,c),os.add(da)),s=Math.max(s,i.distanceToSquared(os))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&At('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){At("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new vn(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let l=[],o=[],c=new Uint8Array(i.count);for(let W=0;W<i.count;W++)l[W]=new Y,o[W]=new Y;let u=new Y,f=new Y,d=new Y,g=new tt,m=new tt,M=new tt,x=new Y,v=new Y;function A(W,F,V){c[W]=c[F]=c[V]=1,u.fromBufferAttribute(i,W),f.fromBufferAttribute(i,F),d.fromBufferAttribute(i,V),g.fromBufferAttribute(r,W),m.fromBufferAttribute(r,F),M.fromBufferAttribute(r,V),f.sub(u),d.sub(u),m.sub(g),M.sub(g);let X=1/(m.x*M.y-M.x*m.y);isFinite(X)&&(x.copy(f).multiplyScalar(M.y).addScaledVector(d,-m.y).multiplyScalar(X),v.copy(d).multiplyScalar(m.x).addScaledVector(f,-M.x).multiplyScalar(X),l[W].add(x),l[F].add(x),l[V].add(x),o[W].add(v),o[F].add(v),o[V].add(v))}let P=this.groups;P.length===0&&(P=[{start:0,count:e.count}]);for(let W=0,F=P.length;W<F;++W){let V=P[W],X=V.start,G=V.count;for(let Q=X,j=Math.min(e.count,X+G);Q<j;Q+=3)A(e.getX(Q+0),e.getX(Q+1),e.getX(Q+2))}let C=new Y,D=new Y,T=new Y,y=new Y;function R(W){T.fromBufferAttribute(s,W),y.copy(T);let F=l[W];C.copy(F),C.sub(T.multiplyScalar(T.dot(F))).normalize(),C.lengthSq()===0&&(Math.abs(y.x)<.9?C.set(1,0,0):C.set(0,1,0),C.crossVectors(y,C).normalize()),D.crossVectors(y,F);let X=D.dot(o[W])<0?-1:1;a.setXYZW(W,C.x,C.y,C.z,X)}for(let W=0,F=i.count;W<F;++W)c[W]&&R(W);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new vn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,g=i.count;d<g;d++)i.setXYZ(d,0,0,0);let s=new Y,r=new Y,a=new Y,l=new Y,o=new Y,c=new Y,u=new Y,f=new Y;if(e)for(let d=0,g=e.count;d<g;d+=3){let m=e.getX(d+0),M=e.getX(d+1),x=e.getX(d+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,M),a.fromBufferAttribute(t,x),u.subVectors(a,r),f.subVectors(s,r),u.cross(f),l.fromBufferAttribute(i,m),o.fromBufferAttribute(i,M),c.fromBufferAttribute(i,x),l.add(u),o.add(u),c.add(u),i.setXYZ(m,l.x,l.y,l.z),i.setXYZ(M,o.x,o.y,o.z),i.setXYZ(x,c.x,c.y,c.z)}else for(let d=0,g=t.count;d<g;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),u.subVectors(a,r),f.subVectors(s,r),u.cross(f),i.setXYZ(d+0,u.x,u.y,u.z),i.setXYZ(d+1,u.x,u.y,u.z),i.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)os.fromBufferAttribute(e,t),os.normalize(),e.setXYZ(t,os.x,os.y,os.z)}toNonIndexed(){function e(l,o){let c=l.array,u=l.itemSize,f=l.normalized,d=new c.constructor(o.length*u),g=0,m=0;for(let M=0,x=o.length;M<x;M++){l.isInterleavedBufferAttribute?g=o[M]*l.data.stride+l.offset:g=o[M]*u;for(let v=0;v<u;v++)d[m++]=c[g++]}return new vn(d,u,f)}if(this.index===null)return Et("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let l in s){let o=s[l],c=e(o,i);t.setAttribute(l,c)}let r=this.morphAttributes;for(let l in r){let o=[],c=r[l];for(let u=0,f=c.length;u<f;u++){let d=c[u],g=e(d,i);o.push(g)}t.morphAttributes[l]=o}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let l=0,o=a.length;l<o;l++){let c=a[l];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let o=this.parameters;for(let c in o)o[c]!==void 0&&(e[c]=o[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let o in i){let c=i[o];e.data.attributes[o]=c.toJSON(e.data)}let s={},r=!1;for(let o in this.morphAttributes){let c=this.morphAttributes[o],u=[];for(let f=0,d=c.length;f<d;f++){let g=c[f];u.push(g.toJSON(e.data))}u.length>0&&(s[o]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let l=this.boundingSphere;return l!==null&&(e.data.boundingSphere=l.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],f=r[c];for(let d=0,g=f.length;d<g;d++)u.push(f[d].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,u=a.length;c<u;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let l=e.boundingBox;l!==null&&(this.boundingBox=l.clone());let o=e.boundingSphere;return o!==null&&(this.boundingSphere=o.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Hh=new Y,fx=new Y,px=new Ct,Zi=class{constructor(e=new Y(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Hh.subVectors(i,t).cross(fx.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(Hh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||px.getNormalMatrix(e),s=this.coplanarPoint(Hh).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},mx=0,Ns=class extends fs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:mx++}),this.uuid=Ho(),this.name="",this.type="Material",this.blending=wa,this.side=dr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=od,this.blendDst=ld,this.blendEquation=Gr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ct(0,0,0),this.blendAlpha=0,this.depthFunc=va,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=wm,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=cc,this.stencilZFail=cc,this.stencilZPass=cc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){Et(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Et(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let l in r){let o=r[l];delete o.metadata,a.push(o)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new ct().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Zi().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new tt().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new tt().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Is=new Y,Wh=new Y,Vl=new Y,Hl=new Y,yo=class{constructor(e=new Y,t=new Y(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Is)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Is.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Is.copy(this.origin).addScaledVector(this.direction,t),Is.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Wh.copy(e).add(t).multiplyScalar(.5),Vl.copy(t).sub(e).normalize(),Hl.copy(this.origin).sub(Wh);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Vl),l=Hl.dot(this.direction),o=-Hl.dot(Vl),c=Hl.lengthSq(),u=Math.abs(1-a*a),f,d,g,m;if(u>0)if(f=a*o-l,d=a*l-o,m=r*u,f>=0)if(d>=-m)if(d<=m){let M=1/u;f*=M,d*=M,g=f*(f+a*d+2*l)+d*(a*f+d+2*o)+c}else d=r,f=Math.max(0,-(a*d+l)),g=-f*f+d*(d+2*o)+c;else d=-r,f=Math.max(0,-(a*d+l)),g=-f*f+d*(d+2*o)+c;else d<=-m?(f=Math.max(0,-(-a*r+l)),d=f>0?-r:Math.min(Math.max(-r,-o),r),g=-f*f+d*(d+2*o)+c):d<=m?(f=0,d=Math.min(Math.max(-r,-o),r),g=d*(d+2*o)+c):(f=Math.max(0,-(a*r+l)),d=f>0?r:Math.min(Math.max(-r,-o),r),g=-f*f+d*(d+2*o)+c);else d=a>0?-r:r,f=Math.max(0,-(a*d+l)),g=-f*f+d*(d+2*o)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Wh).addScaledVector(Vl,d),g}intersectSphere(e,t){if(e.radius<0)return null;Is.subVectors(e.center,this.origin);let i=Is.dot(this.direction),s=Is.dot(Is)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),l=i-a,o=i+a;return o<0?null:l<0?this.at(o,t):this.at(l,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,l,o,c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),u>=0?(r=(e.min.y-d.y)*u,a=(e.max.y-d.y)*u):(r=(e.max.y-d.y)*u,a=(e.min.y-d.y)*u),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),f>=0?(l=(e.min.z-d.z)*f,o=(e.max.z-d.z)*f):(l=(e.max.z-d.z)*f,o=(e.min.z-d.z)*f),i>o||l>s)||((l>i||i!==i)&&(i=l),(o<s||s!==s)&&(s=o),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Is)!==null}intersectTriangle(e,t,i,s,r){let a=this.origin,l=this.direction,o=l.x,c=l.y,u=l.z,f=e.x-a.x,d=e.y-a.y,g=e.z-a.z,m=t.x-a.x,M=t.y-a.y,x=t.z-a.z,v=i.x-a.x,A=i.y-a.y,P=i.z-a.z,C=Math.abs(o),D=Math.abs(c),T=Math.abs(u),y,R,W,F,V,X,G,Q,j,ce,K,ee;if(C>=D&&C>=T?(W=o,X=f,j=m,ee=v,o>=0?(y=c,R=u,F=d,V=g,G=M,Q=x,ce=A,K=P):(y=u,R=c,F=g,V=d,G=x,Q=M,ce=P,K=A)):D>=T?(W=c,X=d,j=M,ee=A,c>=0?(y=u,R=o,F=g,V=f,G=x,Q=m,ce=P,K=v):(y=o,R=u,F=f,V=g,G=m,Q=x,ce=v,K=P)):(W=u,X=g,j=x,ee=P,u>=0?(y=o,R=c,F=f,V=d,G=m,Q=M,ce=v,K=A):(y=c,R=o,F=d,V=f,G=M,Q=m,ce=A,K=v)),W===0)return null;let te=y/W,oe=R/W,xe=1/W,ve=F-te*X,He=V-oe*X,q=G-te*j,ue=Q-oe*j,Re=ce-te*ee,Pe=K-oe*ee,Fe=Re*ue-Pe*q,at=ve*Pe-He*Re,ie=q*He-ue*ve;if(s){if(Fe<0||at<0||ie<0)return null}else if((Fe<0||at<0||ie<0)&&(Fe>0||at>0||ie>0))return null;let le=Fe+at+ie;if(le===0)return null;let Te=xe*(Fe*X+at*j+ie*ee);return(le>0?Te<0:Te>0)?null:this.at(Te/le,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Pi=class extends Ns{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ct(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yi,this.combine=cd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Dp=new Yt,Lr=new yo,Wl=new Ds,Np=new Y,Xl=new Y,Yl=new Y,jl=new Y,Up=new Y,Bp=new Y,Op=new Y,ql=new tt,Zl=new tt,Jl=new tt,Xh=new sn,$l=new sn,zp=new Y,Kl=new Y,Ht=class extends ti{constructor(e=new Rn,t=new Pi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,i){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],l=s.morphTargetsRelative;i.fromBufferAttribute(r,t);let o=this.morphTargetInfluences;if(a&&o){$l.setScalar(0);for(let c=0,u=a.length;c<u;c++){let f=o[c];f!==0&&(Xh.fromBufferAttribute(a[c],t),l?$l.addScaledVector(Xh,f):$l.addScaledVector(Xh.sub(i),f))}i.add($l)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Wl.copy(i.boundingSphere),Wl.applyMatrix4(r),Lr.copy(e.ray).recast(e.near),!(Wl.containsPoint(Lr.origin)===!1&&(Lr.intersectSphere(Wl,Np)===null||Lr.origin.distanceToSquared(Np)>(e.far-e.near)**2))&&(Dp.copy(r).invert(),Lr.copy(e.ray).applyMatrix4(Dp),!(i.boundingBox!==null&&Lr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Lr)))}_computeIntersections(e,t,i){let s,r=this.geometry,a=this.material,l=r.index,o=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,d=r.groups,g=r.drawRange;if(l!==null)if(Array.isArray(a))for(let m=0,M=d.length;m<M;m++){let x=d[m],v=a[x.materialIndex],A=Math.max(x.start,g.start),P=Math.min(l.count,Math.min(x.start+x.count,g.start+g.count));for(let C=A,D=P;C<D;C+=3){let T=l.getX(C),y=l.getX(C+1),R=l.getX(C+2);s=Ql(this,v,e,i,c,u,f,T,y,R),s&&(s.faceIndex=Math.floor(C/3),s.face.materialIndex=x.materialIndex,t.push(s))}}else{let m=Math.max(0,g.start),M=Math.min(l.count,g.start+g.count);for(let x=m,v=M;x<v;x+=3){let A=l.getX(x),P=l.getX(x+1),C=l.getX(x+2);s=Ql(this,a,e,i,c,u,f,A,P,C),s&&(s.faceIndex=Math.floor(x/3),t.push(s))}}else if(o!==void 0)if(Array.isArray(a))for(let m=0,M=d.length;m<M;m++){let x=d[m],v=a[x.materialIndex],A=Math.max(x.start,g.start),P=Math.min(o.count,Math.min(x.start+x.count,g.start+g.count));for(let C=A,D=P;C<D;C+=3){let T=C,y=C+1,R=C+2;s=Ql(this,v,e,i,c,u,f,T,y,R),s&&(s.faceIndex=Math.floor(C/3),s.face.materialIndex=x.materialIndex,t.push(s))}}else{let m=Math.max(0,g.start),M=Math.min(o.count,g.start+g.count);for(let x=m,v=M;x<v;x+=3){let A=x,P=x+1,C=x+2;s=Ql(this,a,e,i,c,u,f,A,P,C),s&&(s.faceIndex=Math.floor(x/3),t.push(s))}}}};function gx(n,e,t,i,s,r,a,l){let o;if(e.side===Xn?o=i.intersectTriangle(a,r,s,!0,l):o=i.intersectTriangle(s,r,a,e.side===dr,l),o===null)return null;Kl.copy(l),Kl.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Kl);return c<t.near||c>t.far?null:{distance:c,point:Kl.clone(),object:n}}function Ql(n,e,t,i,s,r,a,l,o,c){n.getVertexAttribute("position",l,Xl),n.getVertexAttribute("position",o,Yl),n.getVertexAttribute("position",c,jl);let u=gx(n,e,t,i,Xl,Yl,jl,zp);if(u){let f=new Y;_o.getBarycoord(zp,Xl,Yl,jl,f),s&&(n.getVertexAttribute("uv",l,ql),n.getVertexAttribute("uv",o,Zl),n.getVertexAttribute("uv",c,Jl),u.uv=new tt().addScaledVector(ql,f.x).addScaledVector(Zl,f.y).addScaledVector(Jl,f.z)),r&&(n.getVertexAttribute("uv1",l,ql),n.getVertexAttribute("uv1",o,Zl),n.getVertexAttribute("uv1",c,Jl),u.uv1=new tt().addScaledVector(ql,f.x).addScaledVector(Zl,f.y).addScaledVector(Jl,f.z)),a&&(n.getVertexAttribute("normal",l,Up),n.getVertexAttribute("normal",o,Bp),n.getVertexAttribute("normal",c,Op),u.normal=new Y().addScaledVector(Up,f.x).addScaledVector(Bp,f.y).addScaledVector(Op,f.z),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let d={a:l,b:o,c,normal:new Y,materialIndex:0};_o.getNormal(Xl,Yl,jl,d.normal),u.face=d,u.barycoord=f}return u}var Mo=class extends li{constructor(e=null,t=1,i=1,s,r,a,l,o,c=_n,u=_n,f,d){super(null,a,l,o,c,u,s,r,f,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Sa=class extends vn{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},fa=new Yt,kp=new Yt,ec=[],Gp=new ps,xx=new Yt,lo=new Ht,co=new Ds,ms=class extends Ht{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Sa(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,xx)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ps),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,fa),Gp.copy(e.boundingBox).applyMatrix4(fa),this.boundingBox.union(Gp)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ds),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,fa),co.copy(e.boundingSphere).applyMatrix4(fa),this.boundingSphere.union(co)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=e*r+1;for(let l=0;l<i.length;l++)i[l]=s[a+l]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(lo.geometry=this.geometry,lo.material=this.material,lo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),co.copy(this.boundingSphere),co.applyMatrix4(i),e.ray.intersectsSphere(co)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,fa),kp.multiplyMatrices(i,fa),lo.matrixWorld=kp,lo.raycast(e,ec);for(let a=0,l=ec.length;a<l;a++){let o=ec[a];o.instanceId=r,o.object=this,t.push(o)}ec.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Sa(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Mo(new Float32Array(s*this.count),s,this.count,Qc,ni));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let l=this.geometry.morphTargetsRelative?1:1-a,o=s*e;return r[o]=l,r.set(i,o+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Dr=new Ds,vx=new tt(.5,.5),tc=new Y,sr=class{constructor(e=new Zi,t=new Zi,i=new Zi,s=new Zi,r=new Zi,a=new Zi){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){let l=this.planes;return l[0].copy(e),l[1].copy(t),l[2].copy(i),l[3].copy(s),l[4].copy(r),l[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Ii,i=!1){let s=this.planes,r=e.elements,a=r[0],l=r[1],o=r[2],c=r[3],u=r[4],f=r[5],d=r[6],g=r[7],m=r[8],M=r[9],x=r[10],v=r[11],A=r[12],P=r[13],C=r[14],D=r[15];if(s[0].setComponents(c-a,g-u,v-m,D-A).normalize(),s[1].setComponents(c+a,g+u,v+m,D+A).normalize(),s[2].setComponents(c+l,g+f,v+M,D+P).normalize(),s[3].setComponents(c-l,g-f,v-M,D-P).normalize(),i)s[4].setComponents(o,d,x,C).normalize(),s[5].setComponents(c-o,g-d,v-x,D-C).normalize();else if(s[4].setComponents(c-o,g-d,v-x,D-C).normalize(),t===Ii)s[5].setComponents(c+o,g+d,v+x,D+C).normalize();else if(t===_a)s[5].setComponents(o,d,x,C).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Dr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Dr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Dr)}intersectsSprite(e){Dr.center.set(0,0,0);let t=vx.distanceTo(e.center);return Dr.radius=.7071067811865476+t,Dr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Dr)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(tc.x=s.normal.x>0?e.max.x:e.min.x,tc.y=s.normal.y>0?e.max.y:e.min.y,tc.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(tc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Vp=new Yt,Ac=class n{constructor(){this.coordinateSystem=Ii,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Vp.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new sr),i[s].setFromProjectionMatrix(Vp,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new sr),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new n().copy(this)}};var Ec=class extends Ns{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ct(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Hp=new Yt,ed=new yo,nc=new Ds,ic=new Y,bo=class extends ti{constructor(e=new Rn,t=new Ec){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),nc.copy(i.boundingSphere),nc.applyMatrix4(s),nc.radius+=r,e.ray.intersectsSphere(nc)===!1)return;Hp.copy(s).invert(),ed.copy(e.ray).applyMatrix4(Hp);let l=r/s.getMaxScaleOnAxis(),o=l*l,c=i.index,f=i.attributes.position;if(c!==null){let d=Math.max(0,a.start),g=Math.min(c.count,a.start+a.count);for(let m=d,M=g;m<M;m++){let x=c.getX(m);ic.fromBufferAttribute(f,x),Wp(ic,x,o,s,e,t,this)}}else{let d=Math.max(0,a.start),g=Math.min(f.count,a.start+a.count);for(let m=d,M=g;m<M;m++)ic.fromBufferAttribute(f,m),Wp(ic,m,o,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}};function Wp(n,e,t,i,s,r,a){let l=ed.distanceSqToPoint(n);if(l<t){let o=new Y;ed.closestPointToPoint(n,o),o.applyMatrix4(i);let c=s.ray.origin.distanceTo(o);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(l),point:o,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var So=class extends li{constructor(e=[],t=ks,i,s,r,a,l,o,c,u){super(e,t,i,s,r,a,l,o,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};var Us=class extends li{constructor(e,t,i=Ki,s,r,a,l=_n,o=_n,c,u=ds,f=1){if(u!==ds&&u!==vs)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:f};super(d,s,r,a,l,o,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ma(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Ao=class extends Us{constructor(e,t=Ki,i=ks,s,r,a=_n,l=_n,o,c=ds){let u={width:e,height:e,depth:1},f=[u,u,u,u,u,u];super(e,e,t,i,s,r,a,l,o,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Eo=class extends li{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Ji=class n extends Rn{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let l=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let o=[],c=[],u=[],f=[],d=0,g=0;m("z","y","x",-1,-1,i,t,e,a,r,0),m("z","y","x",1,-1,i,t,-e,a,r,1),m("x","z","y",1,1,e,i,t,s,a,2),m("x","z","y",1,-1,e,i,-t,s,a,3),m("x","y","z",1,-1,e,t,i,s,r,4),m("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(o),this.setAttribute("position",new qt(c,3)),this.setAttribute("normal",new qt(u,3)),this.setAttribute("uv",new qt(f,2));function m(M,x,v,A,P,C,D,T,y,R,W){let F=C/y,V=D/R,X=C/2,G=D/2,Q=T/2,j=y+1,ce=R+1,K=0,ee=0,te=new Y;for(let oe=0;oe<ce;oe++){let xe=oe*V-G;for(let ve=0;ve<j;ve++){let He=ve*F-X;te[M]=He*A,te[x]=xe*P,te[v]=Q,c.push(te.x,te.y,te.z),te[M]=0,te[x]=0,te[v]=T>0?1:-1,u.push(te.x,te.y,te.z),f.push(ve/y),f.push(1-oe/R),K+=1}}for(let oe=0;oe<R;oe++)for(let xe=0;xe<y;xe++){let ve=d+xe+j*oe,He=d+xe+j*(oe+1),q=d+(xe+1)+j*(oe+1),ue=d+(xe+1)+j*oe;o.push(ve,He,ue),o.push(He,q,ue),ee+=6}l.addGroup(g,ee,W),g+=ee,d+=K}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var rr=class n extends Rn{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,l=0,o=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:l,thetaLength:o};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],f=[],d=[],g=[],m=0,M=[],x=i/2,v=0;A(),a===!1&&(e>0&&P(!0),t>0&&P(!1)),this.setIndex(u),this.setAttribute("position",new qt(f,3)),this.setAttribute("normal",new qt(d,3)),this.setAttribute("uv",new qt(g,2));function A(){let C=new Y,D=new Y,T=0,y=(t-e)/i;for(let R=0;R<=r;R++){let W=[],F=R/r,V=F*(t-e)+e;for(let X=0;X<=s;X++){let G=X/s,Q=G*o+l,j=Math.sin(Q),ce=Math.cos(Q);D.x=V*j,D.y=-F*i+x,D.z=V*ce,f.push(D.x,D.y,D.z),C.set(j,y,ce).normalize(),d.push(C.x,C.y,C.z),g.push(G,1-F),W.push(m++)}M.push(W)}for(let R=0;R<s;R++)for(let W=0;W<r;W++){let F=M[W][R],V=M[W+1][R],X=M[W+1][R+1],G=M[W][R+1];(e>0||W!==0)&&(u.push(F,V,G),T+=3),(t>0||W!==r-1)&&(u.push(V,X,G),T+=3)}c.addGroup(v,T,0),v+=T}function P(C){let D=m,T=new tt,y=new Y,R=0,W=C===!0?e:t,F=C===!0?1:-1;for(let X=1;X<=s;X++)f.push(0,x*F,0),d.push(0,F,0),g.push(.5,.5),m++;let V=m;for(let X=0;X<=s;X++){let Q=X/s*o+l,j=Math.cos(Q),ce=Math.sin(Q);y.x=W*ce,y.y=x*F,y.z=W*j,f.push(y.x,y.y,y.z),d.push(0,F,0),T.x=j*.5+.5,T.y=ce*.5*F+.5,g.push(T.x,T.y),m++}for(let X=0;X<s;X++){let G=D+X,Q=V+X;C===!0?u.push(Q,Q+1,G):u.push(Q+1,Q,G),R+=3}c.addGroup(v,R,C===!0?1:2),v+=R}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Bs=class n extends rr{constructor(e=1,t=1,i=32,s=1,r=!1,a=0,l=Math.PI*2){super(0,e,t,i,s,r,a,l),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:l}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Aa=class n extends Rn{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],a=[];l(s),c(i),u(),this.setAttribute("position",new qt(r,3)),this.setAttribute("normal",new qt(r.slice(),3)),this.setAttribute("uv",new qt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function l(A){let P=new Y,C=new Y,D=new Y;for(let T=0;T<t.length;T+=3)g(t[T+0],P),g(t[T+1],C),g(t[T+2],D),o(P,C,D,A)}function o(A,P,C,D){let T=D+1,y=[];for(let R=0;R<=T;R++){y[R]=[];let W=A.clone().lerp(C,R/T),F=P.clone().lerp(C,R/T),V=T-R;for(let X=0;X<=V;X++)X===0&&R===T?y[R][X]=W:y[R][X]=W.clone().lerp(F,X/V)}for(let R=0;R<T;R++)for(let W=0;W<2*(T-R)-1;W++){let F=Math.floor(W/2);W%2===0?(d(y[R][F+1]),d(y[R+1][F]),d(y[R][F])):(d(y[R][F+1]),d(y[R+1][F+1]),d(y[R+1][F]))}}function c(A){let P=new Y;for(let C=0;C<r.length;C+=3)P.x=r[C+0],P.y=r[C+1],P.z=r[C+2],P.normalize().multiplyScalar(A),r[C+0]=P.x,r[C+1]=P.y,r[C+2]=P.z}function u(){let A=new Y;for(let P=0;P<r.length;P+=3){A.x=r[P+0],A.y=r[P+1],A.z=r[P+2];let C=x(A)/2/Math.PI+.5,D=v(A)/Math.PI+.5;a.push(C,1-D)}m(),f()}function f(){for(let A=0;A<a.length;A+=6){let P=a[A+0],C=a[A+2],D=a[A+4],T=Math.max(P,C,D),y=Math.min(P,C,D);T>.9&&y<.1&&(P<.2&&(a[A+0]+=1),C<.2&&(a[A+2]+=1),D<.2&&(a[A+4]+=1))}}function d(A){r.push(A.x,A.y,A.z)}function g(A,P){let C=A*3;P.x=e[C+0],P.y=e[C+1],P.z=e[C+2]}function m(){let A=new Y,P=new Y,C=new Y,D=new Y,T=new tt,y=new tt,R=new tt;for(let W=0,F=0;W<r.length;W+=9,F+=6){A.set(r[W+0],r[W+1],r[W+2]),P.set(r[W+3],r[W+4],r[W+5]),C.set(r[W+6],r[W+7],r[W+8]),T.set(a[F+0],a[F+1]),y.set(a[F+2],a[F+3]),R.set(a[F+4],a[F+5]),D.copy(A).add(P).add(C).divideScalar(3);let V=x(D);M(T,F+0,A,V),M(y,F+2,P,V),M(R,F+4,C,V)}}function M(A,P,C,D){D<0&&A.x===1&&(a[P]=A.x-1),C.x===0&&C.z===0&&(a[P]=D/2/Math.PI+.5)}function x(A){return Math.atan2(A.z,-A.x)}function v(A){return Math.atan2(-A.y,Math.sqrt(A.x*A.x+A.z*A.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.detail)}},To=class n extends Aa{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=1/i,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-i,0,-s,i,0,s,-i,0,s,i,-s,-i,0,-s,i,0,s,-i,0,s,i,0,-i,0,-s,i,0,-s,-i,0,s,i,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}};var Li=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Et("Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),s=0,r=i.length,a;t?a=t:a=e*i[r-1];let l=0,o=r-1,c;for(;l<=o;)if(s=Math.floor(l+(o-l)/2),c=i[s]-a,c<0)l=s+1;else if(c>0)o=s-1;else{o=s;break}if(s=o,i[s]===a)return s/(r-1);let u=i[s],d=i[s+1]-u,g=(a-u)/d;return(s+g)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),l=this.getPoint(r),o=t||(a.isVector2?new tt:new Y);return o.copy(l).sub(a).normalize(),o}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new Y,s=[],r=[],a=[],l=new Y,o=new Yt;for(let g=0;g<=e;g++){let m=g/e;s[g]=this.getTangentAt(m,new Y)}r[0]=new Y,a[0]=new Y;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),f=Math.abs(s[0].y),d=Math.abs(s[0].z);u<=c&&(c=u,i.set(1,0,0)),f<=c&&(c=f,i.set(0,1,0)),d<=c&&i.set(0,0,1),l.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],l),a[0].crossVectors(s[0],r[0]);for(let g=1;g<=e;g++){if(r[g]=r[g-1].clone(),a[g]=a[g-1].clone(),l.crossVectors(s[g-1],s[g]),l.length()>Number.EPSILON){l.normalize();let m=Math.acos(zt(s[g-1].dot(s[g]),-1,1));r[g].applyMatrix4(o.makeRotationAxis(l,m))}a[g].crossVectors(s[g],r[g])}if(t===!0){let g=Math.acos(zt(r[0].dot(r[e]),-1,1));g/=e,s[0].dot(l.crossVectors(r[0],r[e]))>0&&(g=-g);for(let m=1;m<=e;m++)r[m].applyMatrix4(o.makeRotationAxis(s[m],g*m)),a[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},wo=class extends Li{constructor(e=0,t=0,i=1,s=1,r=0,a=Math.PI*2,l=!1,o=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=l,this.aRotation=o}getPoint(e,t=new tt){let i=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let l=this.aStartAngle+e*r,o=this.aX+this.xRadius*Math.cos(l),c=this.aY+this.yRadius*Math.sin(l);if(this.aRotation!==0){let u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),d=o-this.aX,g=c-this.aY;o=d*u-g*f+this.aX,c=d*f+g*u+this.aY}return i.set(o,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Tc=class extends wo{constructor(e,t,i,s,r,a){super(e,t,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Rd(){let n=0,e=0,t=0,i=0;function s(r,a,l,o){n=r,e=l,t=-3*r+3*a-2*l-o,i=2*r-2*a+l+o}return{initCatmullRom:function(r,a,l,o,c){s(a,l,c*(l-r),c*(o-a))},initNonuniformCatmullRom:function(r,a,l,o,c,u,f){let d=(a-r)/c-(l-r)/(c+u)+(l-a)/u,g=(l-a)/u-(o-a)/(u+f)+(o-l)/f;d*=u,g*=u,s(a,l,d,g)},calc:function(r){let a=r*r,l=a*r;return n+e*r+t*a+i*l}}}var Xp=new Y,Yp=new Y,Yh=new Rd,jh=new Rd,qh=new Rd,Os=class extends Li{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new Y){let i=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,l=Math.floor(a),o=a-l;this.closed?l+=l>0?0:(Math.floor(Math.abs(l)/r)+1)*r:o===0&&l===r-1&&(l=r-2,o=1);let c,u;this.closed||l>0?c=s[(l-1)%r]:(Yp.subVectors(s[0],s[1]).add(s[0]),c=Yp);let f=s[l%r],d=s[(l+1)%r];if(this.closed||l+2<r?u=s[(l+2)%r]:(Xp.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Xp),this.curveType==="centripetal"||this.curveType==="chordal"){let g=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(f),g),M=Math.pow(f.distanceToSquared(d),g),x=Math.pow(d.distanceToSquared(u),g);M<1e-4&&(M=1),m<1e-4&&(m=M),x<1e-4&&(x=M),Yh.initNonuniformCatmullRom(c.x,f.x,d.x,u.x,m,M,x),jh.initNonuniformCatmullRom(c.y,f.y,d.y,u.y,m,M,x),qh.initNonuniformCatmullRom(c.z,f.z,d.z,u.z,m,M,x)}else this.curveType==="catmullrom"&&(Yh.initCatmullRom(c.x,f.x,d.x,u.x,this.tension),jh.initCatmullRom(c.y,f.y,d.y,u.y,this.tension),qh.initCatmullRom(c.z,f.z,d.z,u.z,this.tension));return i.set(Yh.calc(o),jh.calc(o),qh.calc(o)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new Y().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function jp(n,e,t,i,s){let r=(i-e)*.5,a=(s-t)*.5,l=n*n,o=n*l;return(2*t-2*i+r+a)*o+(-3*t+3*i-2*r-a)*l+r*n+t}function _x(n,e){let t=1-n;return t*t*e}function yx(n,e){return 2*(1-n)*n*e}function Mx(n,e){return n*n*e}function uo(n,e,t,i){return _x(n,e)+yx(n,t)+Mx(n,i)}function bx(n,e){let t=1-n;return t*t*t*e}function Sx(n,e){let t=1-n;return 3*t*t*n*e}function Ax(n,e){return 3*(1-n)*n*n*e}function Ex(n,e){return n*n*n*e}function ho(n,e,t,i,s){return bx(n,e)+Sx(n,t)+Ax(n,i)+Ex(n,s)}var wc=class extends Li{constructor(e=new tt,t=new tt,i=new tt,s=new tt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new tt){let i=t,s=this.v0,r=this.v1,a=this.v2,l=this.v3;return i.set(ho(e,s.x,r.x,a.x,l.x),ho(e,s.y,r.y,a.y,l.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Cc=class extends Li{constructor(e=new Y,t=new Y,i=new Y,s=new Y){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new Y){let i=t,s=this.v0,r=this.v1,a=this.v2,l=this.v3;return i.set(ho(e,s.x,r.x,a.x,l.x),ho(e,s.y,r.y,a.y,l.y),ho(e,s.z,r.z,a.z,l.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Fc=class extends Li{constructor(e=new tt,t=new tt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new tt){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new tt){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Rc=class extends Li{constructor(e=new Y,t=new Y){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new Y){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Y){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ic=class extends Li{constructor(e=new tt,t=new tt,i=new tt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new tt){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(uo(e,s.x,r.x,a.x),uo(e,s.y,r.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Co=class extends Li{constructor(e=new Y,t=new Y,i=new Y){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new Y){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(uo(e,s.x,r.x,a.x),uo(e,s.y,r.y,a.y),uo(e,s.z,r.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Pc=class extends Li{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new tt){let i=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),l=r-a,o=s[a===0?a:a-1],c=s[a],u=s[a>s.length-2?s.length-1:a+1],f=s[a>s.length-3?s.length-1:a+2];return i.set(jp(l,o.x,c.x,u.x,f.x),jp(l,o.y,c.y,u.y,f.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new tt().fromArray(s))}return this}},Tx=Object.freeze({__proto__:null,ArcCurve:Tc,CatmullRomCurve3:Os,CubicBezierCurve:wc,CubicBezierCurve3:Cc,EllipseCurve:wo,LineCurve:Fc,LineCurve3:Rc,QuadraticBezierCurve:Ic,QuadraticBezierCurve3:Co,SplineCurve:Pc});var zs=class n extends Aa{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},Fo=class n extends Rn{constructor(e=[new tt(0,-.5),new tt(.5,0),new tt(0,.5)],t=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:s},t=Math.floor(t),s=zt(s,0,Math.PI*2);let r=[],a=[],l=[],o=[],c=[],u=1/t,f=new Y,d=new tt,g=new Y,m=new Y,M=new Y,x=0,v=0;for(let A=0;A<=e.length-1;A++)switch(A){case 0:x=e[A+1].x-e[A].x,v=e[A+1].y-e[A].y,g.x=v*1,g.y=-x,g.z=v*0,M.copy(g),g.normalize(),o.push(g.x,g.y,g.z);break;case e.length-1:M.normalize(),o.push(M.x,M.y,M.z);break;default:x=e[A+1].x-e[A].x,v=e[A+1].y-e[A].y,g.x=v*1,g.y=-x,g.z=v*0,m.copy(g),g.x+=M.x,g.y+=M.y,g.z+=M.z,g.normalize(),o.push(g.x,g.y,g.z),M.copy(m)}for(let A=0;A<=t;A++){let P=i+A*u*s,C=Math.sin(P),D=Math.cos(P);for(let T=0;T<=e.length-1;T++){f.x=e[T].x*C,f.y=e[T].y,f.z=e[T].x*D,a.push(f.x,f.y,f.z),d.x=A/t,d.y=T/(e.length-1),l.push(d.x,d.y);let y=o[3*T+0]*C,R=o[3*T+1],W=o[3*T+0]*D;c.push(y,R,W)}}for(let A=0;A<t;A++)for(let P=0;P<e.length-1;P++){let C=P+A*e.length,D=C,T=C+e.length,y=C+e.length+1,R=C+1;r.push(D,T,R),r.push(y,R,T)}this.setIndex(r),this.setAttribute("position",new qt(a,3)),this.setAttribute("uv",new qt(l,2)),this.setAttribute("normal",new qt(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}},Br=class n extends Aa{constructor(e=1,t=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},Or=class n extends Rn{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,a=t/2,l=Math.floor(i),o=Math.floor(s),c=l+1,u=o+1,f=e/l,d=t/o,g=[],m=[],M=[],x=[];for(let v=0;v<u;v++){let A=v*d-a;for(let P=0;P<c;P++){let C=P*f-r;m.push(C,-A,0),M.push(0,0,1),x.push(P/l),x.push(1-v/o)}}for(let v=0;v<o;v++)for(let A=0;A<l;A++){let P=A+c*v,C=A+c*(v+1),D=A+1+c*(v+1),T=A+1+c*v;g.push(P,C,T),g.push(C,D,T)}this.setIndex(g),this.setAttribute("position",new qt(m,3)),this.setAttribute("normal",new qt(M,3)),this.setAttribute("uv",new qt(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var Di=class n extends Rn{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,a=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:l},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let o=Math.min(a+l,Math.PI),c=0,u=[],f=new Y,d=new Y,g=[],m=[],M=[],x=[];for(let v=0;v<=i;v++){let A=[],P=v/i,C=a+P*l,D=e*Math.cos(C),T=Math.sqrt(e*e-D*D),y=0;v===0&&a===0?y=.5/t:v===i&&o===Math.PI&&(y=-.5/t);for(let R=0;R<=t;R++){let W=R/t,F=s+W*r;f.x=-T*Math.cos(F),f.y=D,f.z=T*Math.sin(F),m.push(f.x,f.y,f.z),d.copy(f).normalize(),M.push(d.x,d.y,d.z),x.push(W+y,1-P),A.push(c++)}u.push(A)}for(let v=0;v<i;v++)for(let A=0;A<t;A++){let P=u[v][A+1],C=u[v][A],D=u[v+1][A],T=u[v+1][A+1];(v!==0||a>0)&&g.push(P,C,T),(v!==i-1||o<Math.PI)&&g.push(C,D,T)}this.setIndex(g),this.setAttribute("position",new qt(m,3)),this.setAttribute("normal",new qt(M,3)),this.setAttribute("uv",new qt(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var $i=class n extends Rn{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2,a=0,l=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r,thetaStart:a,thetaLength:l},i=Math.floor(i),s=Math.floor(s);let o=[],c=[],u=[],f=[],d=new Y,g=new Y,m=new Y;for(let M=0;M<=i;M++){let x=a+M/i*l;for(let v=0;v<=s;v++){let A=v/s*r;g.x=(e+t*Math.cos(x))*Math.cos(A),g.y=(e+t*Math.cos(x))*Math.sin(A),g.z=t*Math.sin(x),c.push(g.x,g.y,g.z),d.x=e*Math.cos(A),d.y=e*Math.sin(A),m.subVectors(g,d).normalize(),u.push(m.x,m.y,m.z),f.push(v/s),f.push(M/i)}}for(let M=1;M<=i;M++)for(let x=1;x<=s;x++){let v=(s+1)*M+x-1,A=(s+1)*(M-1)+x-1,P=(s+1)*(M-1)+x,C=(s+1)*M+x;o.push(v,A,C),o.push(A,P,C)}this.setIndex(o),this.setAttribute("position",new qt(c,3)),this.setAttribute("normal",new qt(u,3)),this.setAttribute("uv",new qt(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var ar=class n extends Rn{constructor(e=new Co(new Y(-1,-1,0),new Y(-1,1,0),new Y(1,1,0)),t=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let l=new Y,o=new Y,c=new tt,u=new Y,f=[],d=[],g=[],m=[];M(),this.setIndex(m),this.setAttribute("position",new qt(f,3)),this.setAttribute("normal",new qt(d,3)),this.setAttribute("uv",new qt(g,2));function M(){for(let P=0;P<t;P++)x(P);x(r===!1?t:0),A(),v()}function x(P){u=e.getPointAt(P/t,u);let C=a.normals[P],D=a.binormals[P];for(let T=0;T<=s;T++){let y=T/s*Math.PI*2,R=Math.sin(y),W=-Math.cos(y);o.x=W*C.x+R*D.x,o.y=W*C.y+R*D.y,o.z=W*C.z+R*D.z,o.normalize(),d.push(o.x,o.y,o.z),l.x=u.x+i*o.x,l.y=u.y+i*o.y,l.z=u.z+i*o.z,f.push(l.x,l.y,l.z)}}function v(){for(let P=1;P<=t;P++)for(let C=1;C<=s;C++){let D=(s+1)*(P-1)+(C-1),T=(s+1)*P+(C-1),y=(s+1)*P+C,R=(s+1)*(P-1)+C;m.push(D,T,R),m.push(T,y,R)}}function A(){for(let P=0;P<=t;P++)for(let C=0;C<=s;C++)c.x=P/t,c.y=C/s,g.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new Tx[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function Xr(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(qp(s))s.isRenderTargetTexture?(Et("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(qp(s[0])){let r=[];for(let a=0,l=s.length;a<l;a++)r[a]=s[a].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function $n(n){let e={};for(let t=0;t<n.length;t++){let i=Xr(n[t]);for(let s in i)e[s]=i[s]}return e}function qp(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function wx(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Id(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Gt.workingColorSpace}var zm={clone:Xr,merge:$n},Cx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Fx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ci=class extends Ns{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Cx,this.fragmentShader=Fx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Xr(e.uniforms),this.uniformsGroups=wx(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new ct().setHex(s.value);break;case"v2":this.uniforms[i].value=new tt().fromArray(s.value);break;case"v3":this.uniforms[i].value=new Y().fromArray(s.value);break;case"v4":this.uniforms[i].value=new sn().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Ct().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Yt().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Lc=class extends ci{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Mi=class extends Ns{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ct(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ct(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Lu,this.normalScale=new tt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Dc=class extends Ns{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Em,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Nc=class extends Ns{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function pa(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function sc(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var or=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let a;t:{i:if(!(e<s)){for(let l=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===l)break;if(r=s,s=t[++i],e<s)break e}a=t.length;break t}if(!(e>=r)){let l=t[1];e<l&&(i=2,r=l);for(let o=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===o)break;if(s=r,r=t[--i-1],e>=r)break e}a=i,i=0;break t}break n}for(;i<a;){let l=i+a>>>1;e<t[l]?a=l:i=l+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Uc=class extends or{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:$h,endingEnd:$h}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,a=e+1,l=s[r],o=s[a];if(l===void 0)switch(this.getSettings_().endingStart){case Kh:r=e,l=2*t-i;break;case Qh:r=s.length-2,l=t+s[r]-s[r+1];break;default:r=e,l=i}if(o===void 0)switch(this.getSettings_().endingEnd){case Kh:a=e,o=2*i-t;break;case Qh:a=1,o=i+s[1]-s[0];break;default:a=e-1,o=t}let c=(i-t)*.5,u=this.valueSize;this._weightPrev=c/(t-l),this._weightNext=c/(o-i),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=e*l,c=o-l,u=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,g=this._weightNext,m=(i-t)/(s-t),M=m*m,x=M*m,v=-d*x+2*d*M-d*m,A=(1+d)*x+(-1.5-2*d)*M+(-.5+d)*m+1,P=(-1-g)*x+(1.5+g)*M+.5*m,C=g*x-g*M;for(let D=0;D!==l;++D)r[D]=v*a[u+D]+A*a[c+D]+P*a[o+D]+C*a[f+D];return r}},Bc=class extends or{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=e*l,c=o-l,u=(i-t)/(s-t),f=1-u;for(let d=0;d!==l;++d)r[d]=a[c+d]*f+a[o+d]*u;return r}},Oc=class extends or{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},zc=class extends or{interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=e*l,c=o-l,u=this.inTangents,f=this.outTangents;if(!u||!f){let m=(i-t)/(s-t),M=1-m;for(let x=0;x!==l;++x)r[x]=a[c+x]*M+a[o+x]*m;return r}let d=l*2,g=e-1;for(let m=0;m!==l;++m){let M=a[c+m],x=a[o+m],v=g*d+m*2,A=f[v],P=f[v+1],C=e*d+m*2,D=u[C],T=u[C+1],y=Ix(i,t,A,D,s);r[m]=km(y,M,P,T,x)}return r}};function km(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function Rx(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function Ix(n,e,t,i,s){let r=(n-e)/(s-e);for(let a=0;a<8;a++){let l=km(r,e,t,i,s)-n;if(Math.abs(l)<1e-10)break;let o=Rx(r,e,t,i,s);if(Math.abs(o)<1e-10)break;r=Math.max(0,Math.min(1,r-l/o))}return r}var bi=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=pa(t,this.TimeBufferType),this.values=pa(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:pa(e.times,Array),values:pa(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),sc(e.settings)&&(i.settings={inTangents:pa(e.settings.inTangents,Array),outTangents:pa(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Oc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Bc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Uc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new zc(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case fo:t=this.InterpolantFactoryMethodDiscrete;break;case _c:t=this.InterpolantFactoryMethodLinear;break;case lc:t=this.InterpolantFactoryMethodSmooth;break;case Jh:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Et("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return fo;case this.InterpolantFactoryMethodLinear:return _c;case this.InterpolantFactoryMethodSmooth:return lc;case this.InterpolantFactoryMethodBezier:return Jh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;sc(this.settings)&&(Zp(this.settings.inTangents,e),Zp(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;sc(this.settings)&&(Jp(this.settings.inTangents,e),Jp(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let l=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*l,a*l)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(At("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(At("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let l=0;l!==r;l++){let o=i[l];if(typeof o=="number"&&isNaN(o)){At("KeyframeTrack: Time is not a valid number.",this,l,o),e=!1;break}if(a!==null&&a>o){At("KeyframeTrack: Out of order keys.",this,l,o,a),e=!1;break}a=o}if(s!==void 0&&Zg(s))for(let l=0,o=s.length;l!==o;++l){let c=s[l];if(isNaN(c)){At("KeyframeTrack: Value is not a valid number.",this,l,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===lc,r=e.length-1,a=1;for(let l=1;l<r;++l){let o=!1,c=e[l],u=e[l+1];if(c!==u&&(l!==1||c!==e[0]))if(s)o=!0;else{let f=l*i,d=f-i,g=f+i;for(let m=0;m!==i;++m){let M=t[f+m];if(M!==t[d+m]||M!==t[g+m]){o=!0;break}}}if(o){if(l!==a){e[a]=e[l];let f=l*i,d=a*i;for(let g=0;g!==i;++g)t[d+g]=t[f+g]}++a}}if(r>0){e[a]=e[r];for(let l=r*i,o=a*i,c=0;c!==i;++c)t[o+c]=t[l+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,sc(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Zp(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function Jp(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}bi.prototype.ValueTypeName="";bi.prototype.TimeBufferType=Float32Array;bi.prototype.ValueBufferType=Float32Array;bi.prototype.DefaultInterpolation=_c;var lr=class extends bi{constructor(e,t,i){super(e,t,i)}};lr.prototype.ValueTypeName="bool";lr.prototype.ValueBufferType=Array;lr.prototype.DefaultInterpolation=fo;lr.prototype.InterpolantFactoryMethodLinear=void 0;lr.prototype.InterpolantFactoryMethodSmooth=void 0;var kc=class extends bi{constructor(e,t,i,s){super(e,t,i,s)}};kc.prototype.ValueTypeName="color";var Gc=class extends bi{constructor(e,t,i,s){super(e,t,i,s)}};Gc.prototype.ValueTypeName="number";var Vc=class extends or{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=(i-t)/(s-t),c=e*l;for(let u=c+l;c!==u;c+=4)On.slerpFlat(r,0,a,c-l,a,c,o);return r}},Ro=class extends bi{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new Vc(this.times,this.values,this.getValueSize(),e)}};Ro.prototype.ValueTypeName="quaternion";Ro.prototype.InterpolantFactoryMethodSmooth=void 0;var cr=class extends bi{constructor(e,t,i){super(e,t,i)}};cr.prototype.ValueTypeName="string";cr.prototype.ValueBufferType=Array;cr.prototype.DefaultInterpolation=fo;cr.prototype.InterpolantFactoryMethodLinear=void 0;cr.prototype.InterpolantFactoryMethodSmooth=void 0;var Hc=class extends bi{constructor(e,t,i,s){super(e,t,i,s)}};Hc.prototype.ValueTypeName="vector";var Wc=class{constructor(e,t,i){let s=this,r=!1,a=0,l=0,o,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(u){l++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,l),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,l),a===l&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),o?o(u):u},this.setURLModifier=function(u){return o=u,this},this.addHandler=function(u,f){return c.push(u,f),this},this.removeHandler=function(u){let f=c.indexOf(u);return f!==-1&&c.splice(f,2),this},this.getHandler=function(u){for(let f=0,d=c.length;f<d;f+=2){let g=c[f],m=c[f+1];if(g.global&&(g.lastIndex=0),g.test(u))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Gm=new Wc,Xc=class{constructor(e){this.manager=e!==void 0?e:Gm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Xc.DEFAULT_MATERIAL_NAME="__DEFAULT";var Io=class extends ti{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ct(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},ur=class extends Io{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ti.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ct(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Zh=new Yt,$p=new Y,Kp=new Y,Yc=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new tt(512,512),this.mapType=ui,this.map=null,this.mapPass=null,this.matrix=new Yt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new sr,this._frameExtents=new tt(1,1),this._viewportCount=1,this._viewports=[new sn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;$p.setFromMatrixPosition(e.matrixWorld),t.position.copy($p),Kp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Kp),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){Zh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Zh,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,l=s?s.w/r.y:1,o=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===_a||e.reversedDepth?t.set(.5*a,0,0,.5*a+o,0,.5*l,0,.5*l+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+o,0,.5*l,0,.5*l+c,0,0,.5,.5,0,0,0,1),t.multiply(Zh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},rc=new Y,ac=new On,ls=new Y,Po=class extends ti{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Yt,this.projectionMatrix=new Yt,this.projectionMatrixInverse=new Yt,this.coordinateSystem=Ii,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(rc,ac,ls),ls.x===1&&ls.y===1&&ls.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(rc,ac,ls.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){let s=super.updateWorldMatrix(e,t,i);return this.matrixWorld.decompose(rc,ac,ls),ls.x===1&&ls.y===1&&ls.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(rc,ac,ls.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},ir=new Y,Qp=new tt,em=new tt,Wn=class extends Po{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=yc*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Sh*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return yc*2*Math.atan(Math.tan(Sh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){ir.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ir.x,ir.y).multiplyScalar(-e/ir.z),ir.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ir.x,ir.y).multiplyScalar(-e/ir.z)}getViewSize(e,t){return this.getViewBounds(e,Qp,em),t.subVectors(em,Qp)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Sh*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let o=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/o,t-=a.offsetY*i/c,s*=a.width/o,i*=a.height/c}let l=this.filmOffset;l!==0&&(r+=e*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Lo=class extends Po{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,l=s+t,o=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,l-=u*this.view.offsetY,o=l-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,l,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},td=class extends Yc{constructor(){super(new Lo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},hr=class extends Io{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ti.DEFAULT_UP),this.updateMatrix(),this.target=new ti,this.shadow=new td}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var ma=-90,ga=1,Ea=class extends ti{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Wn(ma,ga,e,t);s.layers=this.layers,this.add(s);let r=new Wn(ma,ga,e,t);r.layers=this.layers,this.add(r);let a=new Wn(ma,ga,e,t);a.layers=this.layers,this.add(a);let l=new Wn(ma,ga,e,t);l.layers=this.layers,this.add(l);let o=new Wn(ma,ga,e,t);o.layers=this.layers,this.add(o);let c=new Wn(ma,ga,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,l,o]=t;for(let c of t)this.remove(c);if(e===Ii)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(e===_a)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,l,o,c,u]=this.children,f=e.getRenderTarget(),d=e.getActiveCubeFace(),g=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let M=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let x=!1;e.isWebGLRenderer===!0?x=e.state.buffers.depth.getReversed():x=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,3,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,4,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=M,e.setRenderTarget(i,5,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(f,d,g),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},jc=class extends Wn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Pd="\\[\\]\\.:\\/",Px=new RegExp("["+Pd+"]","g"),Ld="[^"+Pd+"]",Lx="[^"+Pd.replace("\\.","")+"]",Dx=/((?:WC+[\/:])*)/.source.replace("WC",Ld),Nx=/(WCOD+)?/.source.replace("WCOD",Lx),Ux=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ld),Bx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ld),Ox=new RegExp("^"+Dx+Nx+Ux+Bx+"$"),zx=["material","materials","bones","map"],oc=["__proto__","constructor","prototype"],nd=class{constructor(e,t,i){let s=i||un.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},un=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Px,"")}static parseTrackName(e){let t=Ox.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);zx.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let l=r[a];if(l.name===t||l.uuid===t)return l;let o=i(l.children);if(o)return o}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Et("PropertyBinding: No target node found for track: "+this.path+".");return}if(oc.includes(i)||oc.includes(t.objectIndex)||oc.includes(s)||oc.includes(r)){At("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){At("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){At("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){At("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){At("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){At("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){At("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){At("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;At("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let l=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?l=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let o=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){At("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){At("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){At("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}o=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(o=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(o=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[o],this.setValue=this.SetterByBindingTypeAndVersioning[o][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};un.Composite=nd;un.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};un.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};un.prototype.GetterByBindingType=[un.prototype._getValue_direct,un.prototype._getValue_array,un.prototype._getValue_arrayElement,un.prototype._getValue_toArray];un.prototype.SetterByBindingTypeAndVersioning=[[un.prototype._setValue_direct,un.prototype._setValue_direct_setNeedsUpdate,un.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[un.prototype._setValue_array,un.prototype._setValue_array_setNeedsUpdate,un.prototype._setValue_array_setMatrixWorldNeedsUpdate],[un.prototype._setValue_arrayElement,un.prototype._setValue_arrayElement_setNeedsUpdate,un.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[un.prototype._setValue_fromArray,un.prototype._setValue_fromArray_setNeedsUpdate,un.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var aS=new Float32Array(1);var zd=class zd{constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};zd.prototype.isMatrix2=!0;var id=zd;function Dd(n,e,t,i){let s=kx(i);switch(t){case bd:return n*e;case Qc:return n*e/s.components*s.byteLength;case eu:return n*e/s.components*s.byteLength;case pr:return n*e*2/s.components*s.byteLength;case tu:return n*e*2/s.components*s.byteLength;case Sd:return n*e*3/s.components*s.byteLength;case es:return n*e*4/s.components*s.byteLength;case nu:return n*e*4/s.components*s.byteLength;case Bo:case Oo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case zo:case ko:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case su:case au:return Math.max(n,16)*Math.max(e,8)/4;case iu:case ru:return Math.max(n,8)*Math.max(e,8)/2;case ou:case lu:case uu:case hu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case cu:case Go:case du:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case fu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case pu:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case mu:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case gu:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case xu:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case vu:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case _u:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case yu:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Mu:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case bu:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Su:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Au:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Eu:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Tu:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case wu:case Cu:case Fu:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Ru:case Iu:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Vo:case Pu:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function kx(n){switch(n){case ui:case vd:return{byteLength:1,components:1};case Ca:case _d:case Qi:return{byteLength:2,components:1};case $c:case Kc:return{byteLength:2,components:4};case Ki:case Jc:case ni:return{byteLength:4,components:1};case yd:case Md:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Et("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function c0(){let n=null,e=!1,t=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function qx(n){let e=new WeakMap;function t(o,c){let u=o.array,f=o.usage,d=u.byteLength,g=n.createBuffer();n.bindBuffer(c,g),n.bufferData(c,u,f),o.onUploadCallback();let m;if(u instanceof Float32Array)m=n.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)m=n.HALF_FLOAT;else if(u instanceof Uint16Array)m=n.UNSIGNED_SHORT;else if(u instanceof Int16Array)m=n.SHORT;else if(u instanceof Uint32Array)m=n.UNSIGNED_INT;else if(u instanceof Int32Array)m=n.INT;else if(u instanceof Int8Array)m=n.BYTE;else if(u instanceof Uint8Array)m=n.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)m=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:g,type:m,bytesPerElement:u.BYTES_PER_ELEMENT,version:o.version,size:d}}function i(o,c,u){let f=c.array,d=c.updateRanges;if(n.bindBuffer(u,o),d.length===0)n.bufferSubData(u,0,f);else{d.sort(s);let g=0;for(let m=1;m<d.length;m++){let M=d[g],x=d[m];x.start<=M.start+M.count+1?M.count=Math.max(M.count,x.start+x.count-M.start):(++g,d[g]=x)}d.length=g+1;for(let m=0,M=d.length;m<M;m++){let x=d[m];n.bufferSubData(u,x.start*f.BYTES_PER_ELEMENT,f,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o,c){return o.start-c.start}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(n.deleteBuffer(c.buffer),e.delete(o))}function l(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let f=e.get(o);(!f||f.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let u=e.get(o);if(u===void 0)e.set(o,t(o,c));else if(u.version<o.version){if(u.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,o,c),u.version=o.version}}return{get:r,remove:a,update:l}}var Zx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Jx=`#ifdef USE_ALPHAHASH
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
#endif`,$x=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Kx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Qx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ev=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,tv=`#ifdef USE_AOMAP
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
#endif`,nv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,iv=`#ifdef USE_BATCHING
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
#endif`,sv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,rv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,av=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ov=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,lv=`#ifdef USE_IRIDESCENCE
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
#endif`,cv=`#ifdef USE_BUMPMAP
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
#endif`,uv=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,hv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,dv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,fv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,pv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,mv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,gv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,xv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,vv=`#define PI 3.141592653589793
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
} // validated`,_v=`vec3 transformedNormal = objectNormal;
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
#endif`,yv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Mv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,bv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Sv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Av="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ev=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Tv=`#ifdef USE_ENVMAP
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
#endif`,wv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Cv=`#ifdef USE_ENVMAP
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
#endif`,Fv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Rv=`#ifdef USE_ENVMAP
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
#endif`,Iv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Pv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Lv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Dv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Nv=`#ifdef USE_GRADIENTMAP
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
}`,Uv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Bv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ov=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,zv=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,kv=`#ifdef USE_ANISOTROPY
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
#endif`,Gv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Vv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Hv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Wv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Xv=`PhysicalMaterial material;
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
#endif`,Yv=`uniform sampler2D dfgLUT;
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
}`,jv=`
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
#endif`,qv=`#if defined( RE_IndirectDiffuse )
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
#endif`,Zv=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Jv=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,$v=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Kv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Qv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,e1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,t1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,n1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,i1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,s1=`#if defined( USE_POINTS_UV )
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
#endif`,r1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,a1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,o1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,l1=`#if defined( USE_MORPHCOLORS )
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
#endif`,c1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,u1=`#ifdef USE_MORPHTARGETS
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
#endif`,h1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,d1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,f1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,p1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,m1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,g1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,x1=`#ifdef USE_NORMALMAP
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
#endif`,v1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,_1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,y1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,M1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,b1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,S1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,A1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,E1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,T1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,w1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,C1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,F1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,R1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,I1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,P1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,L1=`float getShadowMask() {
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
}`,D1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,N1=`#ifdef USE_SKINNING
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
#endif`,U1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,B1=`#ifdef USE_SKINNING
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
#endif`,O1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,z1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,k1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,G1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,V1=`#ifdef USE_TRANSMISSION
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
#endif`,H1=`#ifdef USE_TRANSMISSION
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
#endif`,W1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,X1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Y1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,j1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,q1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Z1=`uniform sampler2D t2D;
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
}`,J1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$1=`uniform float backgroundBlurriness;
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
}`,K1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Q1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,e_=`#include <common>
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
}`,t_=`#if DEPTH_PACKING == 3200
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
}`,n_=`#define DISTANCE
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
}`,i_=`#define DISTANCE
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
}`,s_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,r_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,a_=`uniform float scale;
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
}`,o_=`uniform vec3 diffuse;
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
}`,l_=`#include <common>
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
}`,c_=`uniform vec3 diffuse;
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
}`,u_=`#define LAMBERT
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
}`,h_=`#define LAMBERT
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
}`,d_=`#define MATCAP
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
}`,f_=`#define MATCAP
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
}`,p_=`#define NORMAL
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
}`,m_=`#define NORMAL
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
}`,g_=`#define PHONG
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
}`,x_=`#define PHONG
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
}`,v_=`#define STANDARD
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
}`,__=`#define STANDARD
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
}`,y_=`#define TOON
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
}`,M_=`#define TOON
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
}`,b_=`uniform float size;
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
}`,S_=`uniform vec3 diffuse;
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
}`,A_=`#include <common>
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
}`,E_=`uniform vec3 color;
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
}`,T_=`uniform float rotation;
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
}`,w_=`uniform vec3 diffuse;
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
}`,Nt={alphahash_fragment:Zx,alphahash_pars_fragment:Jx,alphamap_fragment:$x,alphamap_pars_fragment:Kx,alphatest_fragment:Qx,alphatest_pars_fragment:ev,aomap_fragment:tv,aomap_pars_fragment:nv,batching_pars_vertex:iv,batching_vertex:sv,begin_vertex:rv,beginnormal_vertex:av,bsdfs:ov,iridescence_fragment:lv,bumpmap_pars_fragment:cv,clipping_planes_fragment:uv,clipping_planes_pars_fragment:hv,clipping_planes_pars_vertex:dv,clipping_planes_vertex:fv,color_fragment:pv,color_pars_fragment:mv,color_pars_vertex:gv,color_vertex:xv,common:vv,defaultnormal_vertex:_v,displacementmap_pars_vertex:yv,displacementmap_vertex:Mv,emissivemap_fragment:bv,emissivemap_pars_fragment:Sv,colorspace_fragment:Av,colorspace_pars_fragment:Ev,envmap_fragment:Tv,envmap_common_pars_fragment:wv,envmap_pars_fragment:Cv,envmap_pars_vertex:Fv,envmap_physical_pars_fragment:kv,envmap_vertex:Rv,fog_vertex:Iv,fog_pars_vertex:Pv,fog_fragment:Lv,fog_pars_fragment:Dv,gradientmap_pars_fragment:Nv,lightmap_pars_fragment:Uv,lights_lambert_fragment:Bv,lights_lambert_pars_fragment:Ov,lights_pars_begin:zv,lights_toon_fragment:Gv,lights_toon_pars_fragment:Vv,lights_phong_fragment:Hv,lights_phong_pars_fragment:Wv,lights_physical_fragment:Xv,lights_physical_pars_fragment:Yv,lights_fragment_begin:jv,lights_fragment_maps:qv,lights_fragment_end:Zv,lightprobes_pars_fragment:Jv,logdepthbuf_fragment:$v,logdepthbuf_pars_fragment:Kv,logdepthbuf_pars_vertex:Qv,logdepthbuf_vertex:e1,map_fragment:t1,map_pars_fragment:n1,map_particle_fragment:i1,map_particle_pars_fragment:s1,metalnessmap_fragment:r1,metalnessmap_pars_fragment:a1,morphinstance_vertex:o1,morphcolor_vertex:l1,morphnormal_vertex:c1,morphtarget_pars_vertex:u1,morphtarget_vertex:h1,normal_fragment_begin:d1,normal_fragment_maps:f1,normal_pars_fragment:p1,normal_pars_vertex:m1,normal_vertex:g1,normalmap_pars_fragment:x1,clearcoat_normal_fragment_begin:v1,clearcoat_normal_fragment_maps:_1,clearcoat_pars_fragment:y1,iridescence_pars_fragment:M1,opaque_fragment:b1,packing:S1,premultiplied_alpha_fragment:A1,project_vertex:E1,dithering_fragment:T1,dithering_pars_fragment:w1,roughnessmap_fragment:C1,roughnessmap_pars_fragment:F1,shadowmap_pars_fragment:R1,shadowmap_pars_vertex:I1,shadowmap_vertex:P1,shadowmask_pars_fragment:L1,skinbase_vertex:D1,skinning_pars_vertex:N1,skinning_vertex:U1,skinnormal_vertex:B1,specularmap_fragment:O1,specularmap_pars_fragment:z1,tonemapping_fragment:k1,tonemapping_pars_fragment:G1,transmission_fragment:V1,transmission_pars_fragment:H1,uv_pars_fragment:W1,uv_pars_vertex:X1,uv_vertex:Y1,worldpos_vertex:j1,background_vert:q1,background_frag:Z1,backgroundCube_vert:J1,backgroundCube_frag:$1,cube_vert:K1,cube_frag:Q1,depth_vert:e_,depth_frag:t_,distance_vert:n_,distance_frag:i_,equirect_vert:s_,equirect_frag:r_,linedashed_vert:a_,linedashed_frag:o_,meshbasic_vert:l_,meshbasic_frag:c_,meshlambert_vert:u_,meshlambert_frag:h_,meshmatcap_vert:d_,meshmatcap_frag:f_,meshnormal_vert:p_,meshnormal_frag:m_,meshphong_vert:g_,meshphong_frag:x_,meshphysical_vert:v_,meshphysical_frag:__,meshtoon_vert:y_,meshtoon_frag:M_,points_vert:b_,points_frag:S_,shadow_vert:A_,shadow_frag:E_,sprite_vert:T_,sprite_frag:w_},Yo=class extends _i{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new So(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ji(5,5,5),r=new ci({name:"CubemapFromEquirect",uniforms:Xr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Xn,blending:kr});r.uniforms.tEquirect.value=t;let a=new Ht(s,r),l=t.minFilter;return t.minFilter===Hr&&(t.minFilter=ei),new Ea(1,10,this).update(e,a),t.minFilter=l,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}},Bu=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Ea(1,10,null),this._boxMesh=new Ht(new Ji(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let i;return e.mapping===ks||e.mapping===fr?(this._cubemapMaterial===null&&(this._cubemapMaterial=Hm(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Vm(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(t,0,i),t}render(e,t,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Hm(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Vm(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Ou(n,e,t){return new Yo(n,{minFilter:Hr,generateMipmaps:e,type:Qi,colorSpace:po,depthBuffer:t})}function Pa(n,e,t){return new ci({name:n,uniforms:e,vertexShader:Nt.cube_vert,fragmentShader:t,side:Xn,blending:kr,depthTest:!1,depthWrite:!1})}function Vm(n){return Pa(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Hm(n){return Pa(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var C_=256,Wm=256,F_=512,Vd=class{constructor(e){this._cubeMapGenerator=new Bu(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,i=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Du(6/r),16),C_),l=Math.min(2*a,Wm),o=2/l,c=2/a,u=Math.max(Math.sqrt(Math.max(r*r-c*c/3-o*o/6,0)),.25*c);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=Ou(a,!1,!1),i.texture.minFilter=ei);let f=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=R_());let d=this._blurMaterial.uniforms;return d.envMap.value=f.texture,d.falloff.value=-.5/(u*u),d.level.value=Math.log2(f.width/l),d.sourceSize.value=l,d.radius.value=a>16?Math.ceil(4*u/o):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===ks||e.mapping===fr?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Du(s),Wm),F_);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Ou(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function R_(){return Pa("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Ye={common:{diffuse:{value:new ct(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ct},alphaMap:{value:null},alphaMapTransform:{value:new Ct},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ct}},envmap:{envMap:{value:null},envMapRotation:{value:new Ct},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ct}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ct}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ct},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ct},normalScale:{value:new tt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ct},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ct}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ct}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ct}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ct(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new ct(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ct},alphaTest:{value:0},uvTransform:{value:new Ct}},sprite:{diffuse:{value:new ct(16777215)},opacity:{value:1},center:{value:new tt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ct},alphaMap:{value:null},alphaMapTransform:{value:new Ct},alphaTest:{value:0}}},ys={basic:{uniforms:$n([Ye.common,Ye.specularmap,Ye.envmap,Ye.aomap,Ye.lightmap,Ye.fog]),vertexShader:Nt.meshbasic_vert,fragmentShader:Nt.meshbasic_frag},lambert:{uniforms:$n([Ye.common,Ye.specularmap,Ye.envmap,Ye.aomap,Ye.lightmap,Ye.emissivemap,Ye.bumpmap,Ye.normalmap,Ye.displacementmap,Ye.fog,Ye.lights,{emissive:{value:new ct(0)},envMapIntensity:{value:1}}]),vertexShader:Nt.meshlambert_vert,fragmentShader:Nt.meshlambert_frag},phong:{uniforms:$n([Ye.common,Ye.specularmap,Ye.envmap,Ye.aomap,Ye.lightmap,Ye.emissivemap,Ye.bumpmap,Ye.normalmap,Ye.displacementmap,Ye.fog,Ye.lights,{emissive:{value:new ct(0)},specular:{value:new ct(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Nt.meshphong_vert,fragmentShader:Nt.meshphong_frag},standard:{uniforms:$n([Ye.common,Ye.envmap,Ye.aomap,Ye.lightmap,Ye.emissivemap,Ye.bumpmap,Ye.normalmap,Ye.displacementmap,Ye.roughnessmap,Ye.metalnessmap,Ye.fog,Ye.lights,{emissive:{value:new ct(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Nt.meshphysical_vert,fragmentShader:Nt.meshphysical_frag},toon:{uniforms:$n([Ye.common,Ye.aomap,Ye.lightmap,Ye.emissivemap,Ye.bumpmap,Ye.normalmap,Ye.displacementmap,Ye.gradientmap,Ye.fog,Ye.lights,{emissive:{value:new ct(0)}}]),vertexShader:Nt.meshtoon_vert,fragmentShader:Nt.meshtoon_frag},matcap:{uniforms:$n([Ye.common,Ye.bumpmap,Ye.normalmap,Ye.displacementmap,Ye.fog,{matcap:{value:null}}]),vertexShader:Nt.meshmatcap_vert,fragmentShader:Nt.meshmatcap_frag},points:{uniforms:$n([Ye.points,Ye.fog]),vertexShader:Nt.points_vert,fragmentShader:Nt.points_frag},dashed:{uniforms:$n([Ye.common,Ye.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Nt.linedashed_vert,fragmentShader:Nt.linedashed_frag},depth:{uniforms:$n([Ye.common,Ye.displacementmap]),vertexShader:Nt.depth_vert,fragmentShader:Nt.depth_frag},normal:{uniforms:$n([Ye.common,Ye.bumpmap,Ye.normalmap,Ye.displacementmap,{opacity:{value:1}}]),vertexShader:Nt.meshnormal_vert,fragmentShader:Nt.meshnormal_frag},sprite:{uniforms:$n([Ye.sprite,Ye.fog]),vertexShader:Nt.sprite_vert,fragmentShader:Nt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ct},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Nt.background_vert,fragmentShader:Nt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ct}},vertexShader:Nt.backgroundCube_vert,fragmentShader:Nt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Nt.cube_vert,fragmentShader:Nt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Nt.equirect_vert,fragmentShader:Nt.equirect_frag},distance:{uniforms:$n([Ye.common,Ye.displacementmap,{referencePosition:{value:new Y},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Nt.distance_vert,fragmentShader:Nt.distance_frag},shadow:{uniforms:$n([Ye.lights,Ye.fog,{color:{value:new ct(0)},opacity:{value:1}}]),vertexShader:Nt.shadow_vert,fragmentShader:Nt.shadow_frag}};ys.physical={uniforms:$n([ys.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ct},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ct},clearcoatNormalScale:{value:new tt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ct},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ct},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ct},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ct},sheen:{value:0},sheenColor:{value:new ct(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ct},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ct},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ct},transmissionSamplerSize:{value:new tt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ct},attenuationDistance:{value:0},attenuationColor:{value:new ct(0)},specularColor:{value:new ct(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ct},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ct},anisotropyVector:{value:new tt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ct}}]),vertexShader:Nt.meshphysical_vert,fragmentShader:Nt.meshphysical_frag};var Nu={r:0,b:0,g:0},I_=new Yt,u0=new Ct;u0.set(-1,0,0,0,1,0,0,0,1);function P_(n,e,t,i,s,r){let a=new ct(0),l=s===!0?0:1,o,c,u=null,f=0,d=null,g=new WeakMap,m=null;function M(D){let T=D.isScene===!0?D.background:null;if(T&&T.isTexture){let y=T.mapping;(y===ks||y===fr||y===No||y===Uo)&&D.backgroundBlurriness>0&&T.isPMREMTexture===!1?T=x(D):T=e.get(T)}return T}function x(D){let T=D.background,y=g.get(D);y===void 0&&(y={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){y.texture.removeEventListener("dispose",y.onTextureDispose),y.texture=null,y.renderTarget.dispose(),y.renderTarget=null}},g.set(D,y));let R=D.backgroundBlurriness;if(y.texture!==T||y.version!==T.pmremVersion||y.blurriness!==R){let W=T.image;if(!(W&&(T.isCubeTexture===!0?W.length===6&&W.includes(void 0)===!1:W.height>0)))return null;m===null&&(m=new Vd(n)),y.renderTarget=m.fromTexture(T,R,y.renderTarget),y.texture!==T&&(y.texture!==null&&y.texture.removeEventListener("dispose",y.onTextureDispose),T.addEventListener("dispose",y.onTextureDispose),y.texture=T),y.version=T.pmremVersion,y.blurriness=R}return y.renderTarget.texture}function v(D){let T=!1,y=M(D);y===null?P(a,l):y&&y.isColor&&(P(y,1),T=!0);let R=n.xr.getEnvironmentBlendMode();R==="additive"?t.buffers.color.setClear(0,0,0,1,r):R==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||T)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function A(D,T){let y=M(T);y&&y.isCubeTexture?(c===void 0&&(c=new Ht(new Ji(1,1,1),new ci({name:"BackgroundCubeMaterial",uniforms:Xr(ys.backgroundCube.uniforms),vertexShader:ys.backgroundCube.vertexShader,fragmentShader:ys.backgroundCube.fragmentShader,side:Xn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(R,W,F){this.matrixWorld.copyPosition(F.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=y,c.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(I_.makeRotationFromEuler(T.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(u0),c.material.toneMapped=Gt.getTransfer(y.colorSpace)!==Kt,(u!==y||f!==y.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,u=y,f=y.version,d=n.toneMapping),c.layers.enableAll(),D.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(o===void 0&&(o=new Ht(new Or(2,2),new ci({name:"BackgroundMaterial",uniforms:Xr(ys.background.uniforms),vertexShader:ys.background.vertexShader,fragmentShader:ys.background.fragmentShader,side:dr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),o.geometry.deleteAttribute("normal"),Object.defineProperty(o.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(o)),o.material.uniforms.t2D.value=y,o.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,o.material.toneMapped=Gt.getTransfer(y.colorSpace)!==Kt,y.matrixAutoUpdate===!0&&y.updateMatrix(),o.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||f!==y.version||d!==n.toneMapping)&&(o.material.needsUpdate=!0,u=y,f=y.version,d=n.toneMapping),o.layers.enableAll(),D.unshift(o,o.geometry,o.material,0,0,null))}function P(D,T){D.getRGB(Nu,Id(n)),t.buffers.color.setClear(Nu.r,Nu.g,Nu.b,T,r)}function C(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),o!==void 0&&(o.geometry.dispose(),o.material.dispose(),o=void 0),g=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return a},setClearColor:function(D,T=1){a.set(D),l=T,P(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(D){l=D,P(a,l)},render:v,addToRenderList:A,dispose:C}}function L_(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,a=!1;function l(V,X,G,Q,j){let ce=!1,K=f(V,Q,G,X);r!==K&&(r=K,c(r.object)),ce=g(V,Q,G,j),ce&&m(V,Q,G,j),j!==null&&e.update(j,n.ELEMENT_ARRAY_BUFFER),(ce||a)&&(a=!1,C(V,X,G,Q),j!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(j).buffer))}function o(){return n.createVertexArray()}function c(V){return n.bindVertexArray(V)}function u(V){return n.deleteVertexArray(V)}function f(V,X,G,Q){let j=Q.wireframe===!0,ce=i[X.id];ce===void 0&&(ce={},i[X.id]=ce);let K=V.isInstancedMesh===!0?V.id:0,ee=ce[K];ee===void 0&&(ee={},ce[K]=ee);let te=ee[G.id];te===void 0&&(te={},ee[G.id]=te);let oe=te[j];return oe===void 0&&(oe=d(o()),te[j]=oe),oe}function d(V){let X=[],G=[],Q=[];for(let j=0;j<t;j++)X[j]=0,G[j]=0,Q[j]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:X,enabledAttributes:G,attributeDivisors:Q,object:V,attributes:{},index:null}}function g(V,X,G,Q){let j=r.attributes,ce=X.attributes,K=0,ee=G.getAttributes();for(let te in ee)if(ee[te].location>=0){let xe=j[te],ve=ce[te];if(ve===void 0&&(te==="instanceMatrix"&&V.instanceMatrix&&(ve=V.instanceMatrix),te==="instanceColor"&&V.instanceColor&&(ve=V.instanceColor)),xe===void 0||xe.attribute!==ve||ve&&xe.data!==ve.data)return!0;K++}return r.attributesNum!==K||r.index!==Q}function m(V,X,G,Q){let j={},ce=X.attributes,K=0,ee=G.getAttributes();for(let te in ee)if(ee[te].location>=0){let xe=ce[te];xe===void 0&&(te==="instanceMatrix"&&V.instanceMatrix&&(xe=V.instanceMatrix),te==="instanceColor"&&V.instanceColor&&(xe=V.instanceColor));let ve={};ve.attribute=xe,xe&&xe.data&&(ve.data=xe.data),j[te]=ve,K++}r.attributes=j,r.attributesNum=K,r.index=Q}function M(){let V=r.newAttributes;for(let X=0,G=V.length;X<G;X++)V[X]=0}function x(V){v(V,0)}function v(V,X){let G=r.newAttributes,Q=r.enabledAttributes,j=r.attributeDivisors;G[V]=1,Q[V]===0&&(n.enableVertexAttribArray(V),Q[V]=1),j[V]!==X&&(n.vertexAttribDivisor(V,X),j[V]=X)}function A(){let V=r.newAttributes,X=r.enabledAttributes;for(let G=0,Q=X.length;G<Q;G++)X[G]!==V[G]&&(n.disableVertexAttribArray(G),X[G]=0)}function P(V,X,G,Q,j,ce,K){K===!0?n.vertexAttribIPointer(V,X,G,j,ce):n.vertexAttribPointer(V,X,G,Q,j,ce)}function C(V,X,G,Q){M();let j=Q.attributes,ce=G.getAttributes(),K=X.defaultAttributeValues;for(let ee in ce){let te=ce[ee];if(te.location>=0){let oe=j[ee];if(oe===void 0&&(ee==="instanceMatrix"&&V.instanceMatrix&&(oe=V.instanceMatrix),ee==="instanceColor"&&V.instanceColor&&(oe=V.instanceColor)),oe!==void 0){let xe=oe.normalized,ve=oe.itemSize,He=e.get(oe);if(He===void 0)continue;let q=He.buffer,ue=He.type,Re=He.bytesPerElement,Pe=ue===n.INT||ue===n.UNSIGNED_INT||oe.gpuType===Jc;if(oe.isInterleavedBufferAttribute){let Fe=oe.data,at=Fe.isInterleavedBuffer===!0?Fe.stride:Fe.itemSize,ie=oe.offset;if(Fe.isInstancedInterleavedBuffer||Fe.isInstancedBufferAttribute){for(let le=0;le<te.locationSize;le++)v(te.location+le,Fe.meshPerAttribute);V.isInstancedMesh!==!0&&Q._maxInstanceCount===void 0&&(Q._maxInstanceCount=Fe.meshPerAttribute*Fe.count)}else for(let le=0;le<te.locationSize;le++)x(te.location+le);n.bindBuffer(n.ARRAY_BUFFER,q);for(let le=0;le<te.locationSize;le++)P(te.location+le,ve/te.locationSize,ue,xe,at*Re,(ie+ve/te.locationSize*le)*Re,Pe)}else{if(oe.isInstancedBufferAttribute){for(let Fe=0;Fe<te.locationSize;Fe++)v(te.location+Fe,oe.meshPerAttribute);V.isInstancedMesh!==!0&&Q._maxInstanceCount===void 0&&(Q._maxInstanceCount=oe.meshPerAttribute*oe.count)}else for(let Fe=0;Fe<te.locationSize;Fe++)x(te.location+Fe);n.bindBuffer(n.ARRAY_BUFFER,q);for(let Fe=0;Fe<te.locationSize;Fe++)P(te.location+Fe,ve/te.locationSize,ue,xe,ve*Re,ve/te.locationSize*Fe*Re,Pe)}}else if(K!==void 0){let xe=K[ee];if(xe!==void 0)switch(xe.length){case 2:n.vertexAttrib2fv(te.location,xe);break;case 3:n.vertexAttrib3fv(te.location,xe);break;case 4:n.vertexAttrib4fv(te.location,xe);break;default:n.vertexAttrib1fv(te.location,xe)}}}}A()}function D(){W();for(let V in i){let X=i[V];for(let G in X){let Q=X[G];for(let j in Q){let ce=Q[j];for(let K in ce)u(ce[K].object),delete ce[K];delete Q[j]}}delete i[V]}}function T(V){if(i[V.id]===void 0)return;let X=i[V.id];for(let G in X){let Q=X[G];for(let j in Q){let ce=Q[j];for(let K in ce)u(ce[K].object),delete ce[K];delete Q[j]}}delete i[V.id]}function y(V){for(let X in i){let G=i[X];for(let Q in G){let j=G[Q];if(j[V.id]===void 0)continue;let ce=j[V.id];for(let K in ce)u(ce[K].object),delete ce[K];delete j[V.id]}}}function R(V){for(let X in i){let G=i[X],Q=V.isInstancedMesh===!0?V.id:0,j=G[Q];if(j!==void 0){for(let ce in j){let K=j[ce];for(let ee in K)u(K[ee].object),delete K[ee];delete j[ce]}delete G[Q],Object.keys(G).length===0&&delete i[X]}}}function W(){F(),a=!0,r!==s&&(r=s,c(r.object))}function F(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:l,reset:W,resetDefaultState:F,dispose:D,releaseStatesOfGeometry:T,releaseStatesOfObject:R,releaseStatesOfProgram:y,initAttributes:M,enableAttribute:x,disableUnusedAttributes:A}}function D_(n,e,t){let i;function s(o){i=o}function r(o,c){n.drawArrays(i,o,c),t.update(c,i,1)}function a(o,c,u){u!==0&&(n.drawArraysInstanced(i,o,c,u),t.update(c,i,u))}function l(o,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,o,0,c,0,u);let d=0;for(let g=0;g<u;g++)d+=c[g];t.update(d,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=l}function N_(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let y=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(y){return!(y!==es&&i.convert(y)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(y){let R=y===Qi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(y!==ui&&y!==ni&&!R&&i.convert(y)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function o(y){if(y==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=o(c);u!==c&&(Et("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&Et("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&Et("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let g=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=n.getParameter(n.MAX_TEXTURE_SIZE),x=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),v=n.getParameter(n.MAX_VERTEX_ATTRIBS),A=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),P=n.getParameter(n.MAX_VARYING_VECTORS),C=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),D=n.getParameter(n.MAX_SAMPLES),T=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:o,textureFormatReadable:a,textureTypeReadable:l,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:g,maxVertexTextures:m,maxTextureSize:M,maxCubemapSize:x,maxAttributes:v,maxVertexUniforms:A,maxVaryings:P,maxFragmentUniforms:C,maxSamples:D,samples:T}}function U_(n){let e=this,t=null,i=0,s=!1,r=!1,a=new Zi,l=new Ct,o={value:null,needsUpdate:!1};this.uniform=o,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let g=f.length!==0||d||i!==0||s;return s=d,i=f.length,g},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,d){t=u(f,d,0)},this.setState=function(f,d,g){let m=f.clippingPlanes,M=f.clipIntersection,x=f.clipShadows,v=n.get(f);if(!s||m===null||m.length===0||r&&!x)r?u(null):c();else{let A=r?0:i,P=A*4,C=v.clippingState||null;o.value=C,C=u(m,d,P,g);for(let D=0;D!==P;++D)C[D]=t[D];v.clippingState=C,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=A}};function c(){o.value!==t&&(o.value=t,o.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(f,d,g,m){let M=f!==null?f.length:0,x=null;if(M!==0){if(x=o.value,m!==!0||x===null){let v=g+M*4,A=d.matrixWorldInverse;l.getNormalMatrix(A),(x===null||x.length<v)&&(x=new Float32Array(v));for(let P=0,C=g;P!==M;++P,C+=4)a.copy(f[P]).applyMatrix4(A,l),a.normal.toArray(x,C),x[C+3]=a.constant}o.value=x,o.needsUpdate=!0}return e.numPlanes=M,e.numIntersection=0,x}}var Xm=256,B_=3,O_=20,h0=256,d0=16,z_=3,k_=new Y,G_=new ct,Ra=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Bu(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:a=256,position:l=k_}=r,o=this._renderer;this._setSize(a);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let f=o.autoClear,d=o.autoClearColor,g=o.autoClearDepth,m=o.autoClearStencil,M=e.background;o.autoClear=!0,o.autoClearColor=!0,o.autoClearDepth=!0,o.autoClearStencil=!0,M===null&&(e.background=o.getClearColor(G_));let x=new Ea(i,s,u);return x.position.copy(l),x.update(o,e),o.autoClear=f,o.autoClearColor=d,o.autoClearDepth=g,o.autoClearStencil=m,e.background=M,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Xm,Du(e))}_fromTexture(e,t){e.mapping===ks||e.mapping===fr?this._setSize(e.image.length===0?Xm:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=Ou(e,!1,!1),i=Math.log2(e)-B_;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Ou(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=V_(),this._integrationMaterial=H_());let t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/d0);for(let a=0;a<=i;a++){let l=n.lodToRoughness(a,i);if(a>i-z_)r.roughness.value=l,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let o=l>0?Math.log2(t)+.5*Math.log2(6/(h0*Math.pow(l,4)))+.5:0;s.roughness.value=l,s.lodBias.value=o,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=W_());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,i),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,i)}};function V_(){return Pa("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${h0}u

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
	`)}function H_(){return Pa("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:d0}},`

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
	`)}function W_(){return Pa("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${O_}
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
	`)}function X_(n){let e=new WeakMap,t=new WeakMap,i=null;function s(d,g=!1){return d==null?null:g?a(d):r(d)}function r(d){if(d&&d.isTexture){let g=d.mapping;if(g===No||g===Uo)if(e.has(d)){let m=e.get(d).texture;return l(m,d.mapping)}else{let m=d.image;if(m&&m.height>0){let M=new Yo(m.height);return M.fromEquirectangularTexture(n,d),e.set(d,M),d.addEventListener("dispose",c),l(M.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let g=d.mapping,m=g===No||g===Uo,M=g===ks||g===fr;if(m||M){let x=t.get(d),v=x!==void 0?x.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==v)return i===null&&(i=new Ra(n)),x=m?i.fromEquirectangular(d,x):i.fromCubemap(d,x),x.texture.pmremVersion=d.pmremVersion,t.set(d,x),x.texture;if(x!==void 0)return x.texture;{let A=d.image;return m&&A&&A.height>0||M&&A&&o(A)?(i===null&&(i=new Ra(n)),x=m?i.fromEquirectangular(d):i.fromCubemap(d),x.texture.pmremVersion=d.pmremVersion,t.set(d,x),d.addEventListener("dispose",u),x.texture):null}}}return d}function l(d,g){return g===No?d.mapping=ks:g===Uo&&(d.mapping=fr),d}function o(d){let g=0,m=6;for(let M=0;M<m;M++)d[M]!==void 0&&g++;return g===m}function c(d){let g=d.target;g.removeEventListener("dispose",c);let m=e.get(g);m!==void 0&&(e.delete(g),m.dispose())}function u(d){let g=d.target;g.removeEventListener("dispose",u);let m=t.get(g);m!==void 0&&(t.delete(g),m.dispose())}function f(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:f}}function Y_(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&us("WebGLRenderer: "+i+" extension not supported."),s}}}function j_(n,e,t,i){let s={},r=new WeakMap,a=new FinalizationRegistry(m=>delete s[m]);function l(m){o(m.target)}function o(m){m.index!==null&&e.remove(m.index);for(let x in m.attributes)e.remove(m.attributes[x]);m.removeEventListener("dispose",l),delete s[m.id],a.unregister(m);let M=r.get(m);M&&(e.remove(M),r.delete(m)),i.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function c(m,M){return s[M.id]!==void 0||(M.addEventListener("dispose",l),s[M.id]=new WeakRef(M),a.register(M,M.id,M),t.memory.geometries++),M}function u(m){let M=m.attributes;for(let x in M)e.update(M[x],n.ARRAY_BUFFER)}function f(m){let M=m.index,x=m.attributes.position,v=0;if(x===void 0)return;let A=M!==null?M.count:x.count-1,P=x.count>=65535?Ur:Nr,C=new P(Math.ceil(A/3)*6,1),D=C.array;if(M!==null){let y=M.array;v=M.version;for(let R=0,W=0;R<A;R+=3){let F=y[R+0],V=y[R+1],X=y[R+2];D[W++]=F,D[W++]=V,D[W++]=V,D[W++]=X,D[W++]=X,D[W++]=F}}else{v=x.version;for(let y=0,R=0;y<A;y+=3){let W=y+0,F=y+1,V=y+2;D[R++]=W,D[R++]=F,D[R++]=F,D[R++]=V,D[R++]=V,D[R++]=W}}C.version=v;let T=r.get(m);T&&e.remove(T),r.set(m,C)}function d(m){let M=r.get(m);if(M){let x=m.index;x!==null&&M.version<x.version&&f(m)}else f(m);return r.get(m)}function g(){for(let m in s){let M=s[m].deref();M!==void 0&&o(M)}}return{get:c,update:u,getWireframeAttribute:d,dispose:g}}function q_(n,e,t){let i;function s(f){i=f}let r,a;function l(f){r=f.type,a=f.bytesPerElement}function o(f,d){n.drawElements(i,d,r,f*a),t.update(d,i,1)}function c(f,d,g){g!==0&&(n.drawElementsInstanced(i,d,r,f*a,g),t.update(d,i,g))}function u(f,d,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,f,0,g);let M=0;for(let x=0;x<g;x++)M+=d[x];t.update(M,i,1)}this.setMode=s,this.setIndex=l,this.render=o,this.renderInstances=c,this.renderMultiDraw=u}function Z_(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,l){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=l*(r/3);break;case n.LINES:t.lines+=l*(r/2);break;case n.LINE_STRIP:t.lines+=l*(r-1);break;case n.LINE_LOOP:t.lines+=l*r;break;case n.POINTS:t.points+=l*r;break;default:At("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function J_(n,e,t){let i=new WeakMap,s=new sn;function r(a,l,o){let c=a.morphTargetInfluences,u=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,f=u!==void 0?u.length:0,d=i.get(l);if(d===void 0||d.count!==f){let W=function(){y.dispose(),i.delete(l),l.removeEventListener("dispose",W)};d!==void 0&&d.texture.dispose();let g=l.morphAttributes.position!==void 0,m=l.morphAttributes.normal!==void 0,M=l.morphAttributes.color!==void 0,x=l.morphAttributes.position||[],v=l.morphAttributes.normal||[],A=l.morphAttributes.color||[],P=0;g===!0&&(P=1),m===!0&&(P=2),M===!0&&(P=3);let C=l.attributes.position.count*P,D=1;C>e.maxTextureSize&&(D=Math.ceil(C/e.maxTextureSize),C=e.maxTextureSize);let T=new Float32Array(C*D*4*f),y=new xo(T,C,D,f);y.type=ni,y.needsUpdate=!0;let R=P*4;for(let F=0;F<f;F++){let V=x[F],X=v[F],G=A[F],Q=C*D*4*F;for(let j=0;j<V.count;j++){let ce=j*R;g===!0&&(s.fromBufferAttribute(V,j),T[Q+ce+0]=s.x,T[Q+ce+1]=s.y,T[Q+ce+2]=s.z,T[Q+ce+3]=0),m===!0&&(s.fromBufferAttribute(X,j),T[Q+ce+4]=s.x,T[Q+ce+5]=s.y,T[Q+ce+6]=s.z,T[Q+ce+7]=0),M===!0&&(s.fromBufferAttribute(G,j),T[Q+ce+8]=s.x,T[Q+ce+9]=s.y,T[Q+ce+10]=s.z,T[Q+ce+11]=G.itemSize===4?s.w:1)}}d={count:f,texture:y,size:new tt(C,D)},i.set(l,d),l.addEventListener("dispose",W)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)o.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let g=0;for(let M=0;M<c.length;M++)g+=c[M];let m=l.morphTargetsRelative?1:1-g;o.getUniforms().setValue(n,"morphTargetBaseInfluence",m),o.getUniforms().setValue(n,"morphTargetInfluences",c)}o.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),o.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function $_(n,e,t,i,s){let r=new WeakMap;function a(c){let u=s.render.frame,f=c.geometry,d=e.get(c,f);if(r.get(d)!==u&&(e.update(d),r.set(d,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),r.get(c)!==u&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let g=c.skeleton;r.get(g)!==u&&(g.update(),r.set(g,u))}return d}function l(){r=new WeakMap}function o(c){let u=c.target;u.removeEventListener("dispose",o),i.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:l}}var K_={[ud]:"LINEAR_TONE_MAPPING",[hd]:"REINHARD_TONE_MAPPING",[dd]:"CINEON_TONE_MAPPING",[fd]:"ACES_FILMIC_TONE_MAPPING",[md]:"AGX_TONE_MAPPING",[Vr]:"NEUTRAL_TONE_MAPPING",[pd]:"CUSTOM_TONE_MAPPING"};function Q_(n,e,t,i,s,r){let a=new _i(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),l=null,o=null,c=null,u=new Rn;u.setAttribute("position",new qt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new qt([0,2,0,0,2,0],2));let f=new Lc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Ht(u,f),g=new Lo(-1,1,1,-1,0,1),m=null,M=null,x=!1,v,A=null,P=[],C=!1,D=performance.now();this.setSize=function(T,y){a.setSize(T,y),l!==null&&l.setSize(T,y),o!==null&&o.setSize(T,y);for(let R=0;R<P.length;R++){let W=P[R];W.setSize&&W.setSize(T,y)}},this.setEffects=function(T){P=T,C=P.length>0&&P[0].isRenderPass===!0;let y=a.width,R=a.height;P.length>0&&l===null&&(l=new _i(y,R,{type:Qi,depthBuffer:!1,stencilBuffer:!1}),o=new _i(y,R,{type:Qi,depthBuffer:!1,stencilBuffer:!1}));let W=s===!0&&P.some(F=>F.needsDepthTexture===!0);W!==(a.depthTexture!==null)&&(W===!0&&c===null&&(c=new Us(y,R),r===!0&&(c.format=vs,c.type=Wr)),a.dispose(),a.depthTexture=W?c:null,a.resolveDepthBuffer=W,a.storeMultisampledDepthBuffer=W);for(let F=0;F<P.length;F++){let V=P[F];V.setSize&&V.setSize(y,R),W&&V.needsDepthTexture===!0&&V.setDepthTexture&&V.setDepthTexture(c)}},this.begin=function(T,y){if(x||T.toneMapping===xs&&P.length===0)return!1;if(A=y,y!==null){let R=y.width,W=y.height;(a.width!==R||a.height!==W)&&this.setSize(R,W)}return C===!1&&T.setRenderTarget(a),v=T.toneMapping,T.toneMapping=xs,!0},this.hasRenderPass=function(){return C},this.end=function(T){T.toneMapping=v,x=!0;let y=performance.now(),R=(y-D)/1e3;D=y;let W=a,F=l;for(let V=0;V<P.length;V++){let X=P[V];X.enabled!==!1&&(X.render(T,F,W,R),X.needsSwap!==!1&&(W=F,F=F===l?o:l))}if(m!==T.outputColorSpace||M!==T.toneMapping){m=T.outputColorSpace,M=T.toneMapping,f.defines={},Gt.getTransfer(m)===Kt&&(f.defines.SRGB_TRANSFER="");let V=K_[M];V&&(f.defines[V]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=W.texture,T.setRenderTarget(A),T.render(d,g),A=null,x=!1},this.isCompositing=function(){return x},this.dispose=function(){a.dispose(),l!==null&&l.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),u.dispose(),f.dispose()}}var f0=new li,p0=new Us(1,1),m0=new Ao(1),g0=new xo,x0=new Sc,v0=new So,Ym=[],jm=[],qm=new Float32Array(16),Zm=new Float32Array(9),Jm=new Float32Array(4);function La(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=Ym[s];if(r===void 0&&(r=new Float32Array(s),Ym[s]=r),e!==0){i.toArray(r,0);for(let a=1,l=0;a!==e;++a)l+=t,n[a].toArray(r,l)}return r}function zn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function kn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function zu(n,e){let t=jm[e];t===void 0&&(t=new Int32Array(e),jm[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function ey(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function ty(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(zn(t,e))return;n.uniform2fv(this.addr,e),kn(t,e)}}function ny(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(zn(t,e))return;n.uniform3fv(this.addr,e),kn(t,e)}}function iy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(zn(t,e))return;n.uniform4fv(this.addr,e),kn(t,e)}}function sy(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(zn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),kn(t,e)}else{if(zn(t,i))return;Jm.set(i),n.uniformMatrix2fv(this.addr,!1,Jm),kn(t,i)}}function ry(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(zn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),kn(t,e)}else{if(zn(t,i))return;Zm.set(i),n.uniformMatrix3fv(this.addr,!1,Zm),kn(t,i)}}function ay(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(zn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),kn(t,e)}else{if(zn(t,i))return;qm.set(i),n.uniformMatrix4fv(this.addr,!1,qm),kn(t,i)}}function oy(n,e){let t=this.cache;e=Number(e),t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function ly(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(zn(t,e))return;n.uniform2iv(this.addr,e),kn(t,e)}}function cy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(zn(t,e))return;n.uniform3iv(this.addr,e),kn(t,e)}}function uy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(zn(t,e))return;n.uniform4iv(this.addr,e),kn(t,e)}}function hy(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function dy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(zn(t,e))return;n.uniform2uiv(this.addr,e),kn(t,e)}}function fy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(zn(t,e))return;n.uniform3uiv(this.addr,e),kn(t,e)}}function py(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(zn(t,e))return;n.uniform4uiv(this.addr,e),kn(t,e)}}function ku(n){return n.version===0&&(n.compareFunction=Td,n.needsUpdate=!0),n}function my(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=ku(p0):r=f0,t.setTexture2D(e||r,s)}function gy(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||x0,s)}function xy(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=ku(m0):r=v0,t.setTextureCube(e||r,s)}function vy(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||g0,s)}function _y(n){switch(n){case 5126:return ey;case 35664:return ty;case 35665:return ny;case 35666:return iy;case 35674:return sy;case 35675:return ry;case 35676:return ay;case 5124:case 35670:return oy;case 35667:case 35671:return ly;case 35668:case 35672:return cy;case 35669:case 35673:return uy;case 5125:return hy;case 36294:return dy;case 36295:return fy;case 36296:return py;case 35678:case 36198:case 36298:case 36306:case 35682:return my;case 35679:case 36299:case 36307:return gy;case 35680:case 36300:case 36308:case 36293:return xy;case 36289:case 36303:case 36311:case 36292:return vy}}function yy(n,e){n.uniform1fv(this.addr,e)}function My(n,e){let t=La(e,this.size,2);n.uniform2fv(this.addr,t)}function by(n,e){let t=La(e,this.size,3);n.uniform3fv(this.addr,t)}function Sy(n,e){let t=La(e,this.size,4);n.uniform4fv(this.addr,t)}function Ay(n,e){let t=La(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Ey(n,e){let t=La(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Ty(n,e){let t=La(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function wy(n,e){n.uniform1iv(this.addr,e)}function Cy(n,e){n.uniform2iv(this.addr,e)}function Fy(n,e){n.uniform3iv(this.addr,e)}function Ry(n,e){n.uniform4iv(this.addr,e)}function Iy(n,e){n.uniform1uiv(this.addr,e)}function Py(n,e){n.uniform2uiv(this.addr,e)}function Ly(n,e){n.uniform3uiv(this.addr,e)}function Dy(n,e){n.uniform4uiv(this.addr,e)}function Ny(n,e,t){let i=this.cache,s=e.length,r=zu(t,s);zn(i,r)||(n.uniform1iv(this.addr,r),kn(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=ku(p0):a=f0;for(let l=0;l!==s;++l)t.setTexture2D(e[l]||a,r[l])}function Uy(n,e,t){let i=this.cache,s=e.length,r=zu(t,s);zn(i,r)||(n.uniform1iv(this.addr,r),kn(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||x0,r[a])}function By(n,e,t){let i=this.cache,s=e.length,r=zu(t,s);zn(i,r)||(n.uniform1iv(this.addr,r),kn(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=ku(m0):a=v0;for(let l=0;l!==s;++l)t.setTextureCube(e[l]||a,r[l])}function Oy(n,e,t){let i=this.cache,s=e.length,r=zu(t,s);zn(i,r)||(n.uniform1iv(this.addr,r),kn(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||g0,r[a])}function zy(n){switch(n){case 5126:return yy;case 35664:return My;case 35665:return by;case 35666:return Sy;case 35674:return Ay;case 35675:return Ey;case 35676:return Ty;case 5124:case 35670:return wy;case 35667:case 35671:return Cy;case 35668:case 35672:return Fy;case 35669:case 35673:return Ry;case 5125:return Iy;case 36294:return Py;case 36295:return Ly;case 36296:return Dy;case 35678:case 36198:case 36298:case 36306:case 35682:return Ny;case 35679:case 36299:case 36307:return Uy;case 35680:case 36300:case 36308:case 36293:return By;case 36289:case 36303:case 36311:case 36292:return Oy}}var Hd=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=_y(t.type)}},Wd=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=zy(t.type)}},Xd=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let l=s[r];l.setValue(e,t[l.id],i)}}},kd=/(\w+)(\])?(\[|\.)?/g;function $m(n,e){n.seq.push(e),n.map[e.id]=e}function ky(n,e,t){let i=n.name,s=i.length;for(kd.lastIndex=0;;){let r=kd.exec(i),a=kd.lastIndex,l=r[1],o=r[2]==="]",c=r[3];if(o&&(l=l|0),c===void 0||c==="["&&a+2===s){$m(t,c===void 0?new Hd(l,n,e):new Wd(l,n,e));break}else{let f=t.map[l];f===void 0&&(f=new Xd(l),$m(t,f)),t=f}}}var Fa=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let l=e.getActiveUniform(t,a),o=e.getUniformLocation(t,l.name);ky(l,o,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){let l=t[r],o=i[l.id];o.needsUpdate!==!1&&l.setValue(e,o.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&i.push(a)}return i}};function Km(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var Gy=37297,Vy=0;function Hy(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let l=a+1;i.push(`${l===e?">":" "} ${l}: ${t[a]}`)}return i.join(`
`)}var Qm=new Ct;function Wy(n){Gt._getMatrix(Qm,Gt.workingColorSpace,n);let e=`mat3( ${Qm.elements.map(t=>t.toFixed(4))} )`;switch(Gt.getTransfer(n)){case mo:return[e,"LinearTransferOETF"];case Kt:return[e,"sRGBTransferOETF"];default:return Et("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function e0(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let l=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Hy(n.getShaderSource(e),l)}else return r}function Xy(n,e){let t=Wy(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Yy={[ud]:"Linear",[hd]:"Reinhard",[dd]:"Cineon",[fd]:"ACESFilmic",[md]:"AgX",[Vr]:"Neutral",[pd]:"Custom"};function jy(n,e){let t=Yy[e];return t===void 0?(Et("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Uu=new Y;function qy(){Gt.getLuminanceCoefficients(Uu);let n=Uu.x.toFixed(4),e=Uu.y.toFixed(4),t=Uu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Zy(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Xo).join(`
`)}function Jy(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function $y(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),a=r.name,l=1;r.type===n.FLOAT_MAT2&&(l=2),r.type===n.FLOAT_MAT3&&(l=3),r.type===n.FLOAT_MAT4&&(l=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:l}}return t}function Xo(n){return n!==""}function t0(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function n0(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Ky=/^[ \t]*#include +<([\w\d./]+)>/gm;function Yd(n){return n.replace(Ky,Qy)}function Qy(n,e){let t=Nt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Yd(t)}var eM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function i0(n){return n.replace(eM,tM)}function tM(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function s0(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}var nM={[zr]:"SHADOWMAP_TYPE_PCF",[Ta]:"SHADOWMAP_TYPE_VSM"};function iM(n){return nM[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var sM={[fr]:"ENVMAP_MODE_REFRACTION"};function rM(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":sM[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var aM={[cd]:"ENVMAP_BLENDING_MULTIPLY",[bm]:"ENVMAP_BLENDING_MIX",[Sm]:"ENVMAP_BLENDING_ADD"};function oM(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":aM[n.combine]||"ENVMAP_BLENDING_NONE"}function lM(n,e,t,i){let s=n.getContext(),r=t.defines,a=t.vertexShader,l=t.fragmentShader,o=iM(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=rM(t),f=oM(t),d=Zy(t),g=Jy(r),m=s.createProgram(),M,x,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(M=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Xo).join(`
`),M.length>0&&(M+=`
`),x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Xo).join(`
`),x.length>0&&(x+=`
`)):(M=[s0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+o:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Xo).join(`
`),x=[s0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+o:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==xs?"#define TONE_MAPPING":"",t.toneMapping!==xs?Nt.tonemapping_pars_fragment:"",t.toneMapping!==xs?jy("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Nt.colorspace_pars_fragment,Xy("linearToOutputTexel",t.outputColorSpace),qy(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Xo).join(`
`)),a=Yd(a),a=t0(a,t),a=n0(a,t),l=Yd(l),l=t0(l,t),l=n0(l,t),a=i0(a),l=i0(l),t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,M=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,x=["#define varying in",t.glslVersion===wd?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===wd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);let A=v+M+a,P=v+x+l,C=Km(s,s.VERTEX_SHADER,A),D=Km(s,s.FRAGMENT_SHADER,P);s.attachShader(m,C),s.attachShader(m,D),t.index0AttributeName!==void 0?s.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function T(F){if(n.debug.checkShaderErrors){let V=s.getProgramInfoLog(m)||"",X=s.getShaderInfoLog(C)||"",G=s.getShaderInfoLog(D)||"",Q=V.trim(),j=X.trim(),ce=G.trim(),K=!0,ee=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(K=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,m,C,D);else{let te=e0(s,C,"vertex"),oe=e0(s,D,"fragment");At("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+F.name+`
Material Type: `+F.type+`

Program Info Log: `+Q+`
`+te+`
`+oe)}else Q!==""?Et("WebGLProgram: Program Info Log:",Q):(j===""||ce==="")&&(ee=!1);ee&&(F.diagnostics={runnable:K,programLog:Q,vertexShader:{log:j,prefix:M},fragmentShader:{log:ce,prefix:x}})}s.deleteShader(C),s.deleteShader(D),y=new Fa(s,m),R=$y(s,m)}let y;this.getUniforms=function(){return y===void 0&&T(this),y};let R;this.getAttributes=function(){return R===void 0&&T(this),R};let W=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return W===!1&&(W=s.getProgramParameter(m,Gy)),W},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Vy++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=C,this.fragmentShader=D,this}var cM=0,jd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new qd(e),t.set(e,i)),i}},qd=class{constructor(e){this.id=cM++,this.code=e,this.usedTimes=0}};function uM(n){return n===pr||n===Go||n===Vo}function hM(n,e,t,i,s,r){let a=new vo,l=new jd,o=new Set,c=[],u=new Map,f=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(y){return o.add(y),y===0?"uv":`uv${y}`}function m(y,R,W,F,V,X){let G=F.fog,Q=V.geometry,j=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?F.environment:null,ce=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,K=e.get(y.envMap||j,ce),ee=d[y.type],te=i.precision;y.precision!==null&&(te=i.getMaxPrecision(y.precision),te!==y.precision&&Et("WebGLProgram.getParameters:",y.precision,"not supported, using",te,"instead."));let oe=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,xe=oe!==void 0?oe.length:0,ve=0;Q.morphAttributes.position!==void 0&&(ve=1),Q.morphAttributes.normal!==void 0&&(ve=2),Q.morphAttributes.color!==void 0&&(ve=3);let He,q,ue,Re;if(ee){let S=ys[ee];He=S.vertexShader,q=S.fragmentShader}else{He=y.vertexShader,q=y.fragmentShader;let S=l.getVertexShaderStage(y),E=l.getFragmentShaderStage(y);l.update(y,S,E),ue=S.id,Re=E.id}let Pe=n.getRenderTarget(),Fe=n.state.buffers.depth.getReversed(),at=V.isInstancedMesh===!0,ie=V.isBatchedMesh===!0,le=!!y.map,Te=!!y.matcap,be=!!K,ge=be&&K.isPMREMTexture===!0,ot=!!y.aoMap,ut=!!y.lightMap,Wt=!!y.bumpMap&&y.wireframe===!1,Lt=!!y.normalMap,bn=!!y.displacementMap,Sn=!!y.emissiveMap,An=!!y.metalnessMap,Dn=!!y.roughnessMap,Nn=y.anisotropy>0,J=y.clearcoat>0,Cn=y.diffuseRoughness>0,Jt=y.dispersion>0,en=y.retroreflectivity>0,Ge=y.iridescence>0,Fn=y.sheen>0,ft=y.transmission>0,bt=Nn&&!!y.anisotropyMap,N=J&&!!y.clearcoatMap,w=J&&!!y.clearcoatNormalMap,se=J&&!!y.clearcoatRoughnessMap,we=Cn&&!!y.diffuseRoughnessMap,me=Ge&&!!y.iridescenceMap,Be=Ge&&!!y.iridescenceThicknessMap,Oe=Fn&&!!y.sheenColorMap,fe=Fn&&!!y.sheenRoughnessMap,pe=!!y.specularMap,ze=!!y.specularColorMap,Qe=!!y.specularIntensityMap,k=ft&&!!y.transmissionMap,he=ft&&!!y.thicknessMap,Ae=!!y.gradientMap,Le=!!y.alphaMap,Ve=y.alphaTest>0,Xe=!!y.alphaHash,gt=!!y.extensions,ye=xs;y.toneMapped&&(Pe===null||Pe.isXRRenderTarget===!0)&&(ye=n.toneMapping);let Pt=ge?K.isCompressedCubeTexture?K.image[0].mipmaps:K.mipmaps:null,_={shaderID:ee,shaderType:y.type,shaderName:y.name,vertexShader:He,fragmentShader:q,defines:y.defines,customVertexShaderID:ue,customFragmentShaderID:Re,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:te,batching:ie,batchingColor:ie&&V._colorsTexture!==null,instancing:at,instancingColor:at&&V.instanceColor!==null,instancingMorph:at&&V.morphTexture!==null,outputColorSpace:Pe===null?n.outputColorSpace:Pe.isXRRenderTarget===!0?Pe.texture.colorSpace:Gt.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:le,matcap:Te,envMap:be,envMapMode:be&&K.mapping,envMapPMREM:ge,envMapMaxLod:ge?Pt.length-1:null,envMapSize:ge?Pt[0].width:null,aoMap:ot,lightMap:ut,bumpMap:Wt,normalMap:Lt,displacementMap:bn,emissiveMap:Sn,normalMapObjectSpace:Lt&&y.normalMapType===Tm,normalMapTangentSpace:Lt&&y.normalMapType===Lu,packedNormalMap:Lt&&y.normalMapType===Lu&&uM(y.normalMap.format),metalnessMap:An,roughnessMap:Dn,anisotropy:Nn,anisotropyMap:bt,clearcoat:J,clearcoatMap:N,clearcoatNormalMap:w,clearcoatRoughnessMap:se,diffuseRoughness:Cn,diffuseRoughnessMap:we,dispersion:Jt,retroreflection:en,iridescence:Ge,iridescenceMap:me,iridescenceThicknessMap:Be,sheen:Fn,sheenColorMap:Oe,sheenRoughnessMap:fe,specularMap:pe,specularColorMap:ze,specularIntensityMap:Qe,transmission:ft,transmissionMap:k,thicknessMap:he,gradientMap:Ae,opaque:y.transparent===!1&&y.blending===wa&&y.alphaToCoverage===!1,alphaMap:Le,alphaTest:Ve,alphaHash:Xe,combine:y.combine,mapUv:le&&g(y.map.channel),aoMapUv:ot&&g(y.aoMap.channel),lightMapUv:ut&&g(y.lightMap.channel),bumpMapUv:Wt&&g(y.bumpMap.channel),normalMapUv:Lt&&g(y.normalMap.channel),displacementMapUv:bn&&g(y.displacementMap.channel),emissiveMapUv:Sn&&g(y.emissiveMap.channel),metalnessMapUv:An&&g(y.metalnessMap.channel),roughnessMapUv:Dn&&g(y.roughnessMap.channel),anisotropyMapUv:bt&&g(y.anisotropyMap.channel),clearcoatMapUv:N&&g(y.clearcoatMap.channel),clearcoatNormalMapUv:w&&g(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:se&&g(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:we&&g(y.diffuseRoughnessMap.channel),iridescenceMapUv:me&&g(y.iridescenceMap.channel),iridescenceThicknessMapUv:Be&&g(y.iridescenceThicknessMap.channel),sheenColorMapUv:Oe&&g(y.sheenColorMap.channel),sheenRoughnessMapUv:fe&&g(y.sheenRoughnessMap.channel),specularMapUv:pe&&g(y.specularMap.channel),specularColorMapUv:ze&&g(y.specularColorMap.channel),specularIntensityMapUv:Qe&&g(y.specularIntensityMap.channel),transmissionMapUv:k&&g(y.transmissionMap.channel),thicknessMapUv:he&&g(y.thicknessMap.channel),alphaMapUv:Le&&g(y.alphaMap.channel),vertexTangents:!!Q.attributes.tangent&&(Lt||Nn),vertexNormals:!!Q.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,pointsUvs:V.isPoints===!0&&!!Q.attributes.uv&&(le||Le),fog:!!G,useFog:y.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||Q.attributes.normal===void 0&&Lt===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:Fe,skinning:V.isSkinnedMesh===!0,hasPositionAttribute:Q.attributes.position!==void 0,morphTargets:Q.morphAttributes.position!==void 0,morphNormals:Q.morphAttributes.normal!==void 0,morphColors:Q.morphAttributes.color!==void 0,morphTargetsCount:xe,morphTextureStride:ve,numSunLights:R.sun.length,numDirLights:R.directional.length,numPointLights:R.point.length,numSpotLights:R.spot.length,numSpotLightMaps:R.spotLightMap.length,numRectAreaLights:R.rectArea.length,numHemiLights:R.hemi.length,numSunLightShadows:R.sunShadowMap.length,numDirLightShadows:R.directionalShadowMap.length,numPointLightShadows:R.pointShadowMap.length,numSpotLightShadows:R.spotShadowMap.length,numSpotLightShadowsWithMaps:R.numSpotLightShadowsWithMaps,numLightProbeGrids:X.filter(S=>S.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:y.dithering,shadowMapEnabled:n.shadowMap.enabled&&W.length>0,shadowMapType:n.shadowMap.type,toneMapping:ye,decodeVideoTexture:le&&y.map.isVideoTexture===!0&&Gt.getTransfer(y.map.colorSpace)===Kt,decodeVideoTextureEmissive:Sn&&y.emissiveMap.isVideoTexture===!0&&Gt.getTransfer(y.emissiveMap.colorSpace)===Kt,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===gs,flipSided:y.side===Xn,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:gt&&y.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(gt&&y.extensions.multiDraw===!0||ie)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return _.vertexUv1s=o.has(1),_.vertexUv2s=o.has(2),_.vertexUv3s=o.has(3),o.clear(),_}function M(y){let R=[];if(y.shaderID?R.push(y.shaderID):(R.push(y.customVertexShaderID),R.push(y.customFragmentShaderID)),y.defines!==void 0)for(let W in y.defines)R.push(W),R.push(y.defines[W]);return y.isRawShaderMaterial===!1&&(x(R,y),v(R,y)),R.push(y.customProgramCacheKey),R.join()}function x(y,R){y.push(R.precision),y.push(R.outputColorSpace),y.push(R.envMapMode),y.push(R.envMapPMREM),y.push(R.envMapMaxLod),y.push(R.envMapSize),y.push(R.mapUv),y.push(R.alphaMapUv),y.push(R.lightMapUv),y.push(R.aoMapUv),y.push(R.bumpMapUv),y.push(R.normalMapUv),y.push(R.displacementMapUv),y.push(R.emissiveMapUv),y.push(R.metalnessMapUv),y.push(R.roughnessMapUv),y.push(R.anisotropyMapUv),y.push(R.clearcoatMapUv),y.push(R.clearcoatNormalMapUv),y.push(R.clearcoatRoughnessMapUv),y.push(R.diffuseRoughnessMapUv),y.push(R.iridescenceMapUv),y.push(R.iridescenceThicknessMapUv),y.push(R.sheenColorMapUv),y.push(R.sheenRoughnessMapUv),y.push(R.specularMapUv),y.push(R.specularColorMapUv),y.push(R.specularIntensityMapUv),y.push(R.transmissionMapUv),y.push(R.thicknessMapUv),y.push(R.combine),y.push(R.fogExp2),y.push(R.sizeAttenuation),y.push(R.morphTargetsCount),y.push(R.numSunLights),y.push(R.numDirLights),y.push(R.numPointLights),y.push(R.numSpotLights),y.push(R.numSpotLightMaps),y.push(R.numHemiLights),y.push(R.numRectAreaLights),y.push(R.numSunLightShadows),y.push(R.numDirLightShadows),y.push(R.numPointLightShadows),y.push(R.numSpotLightShadows),y.push(R.numSpotLightShadowsWithMaps),y.push(R.numLightProbeGrids),y.push(R.shadowMapType),y.push(R.toneMapping),y.push(R.numClippingPlanes),y.push(R.numClipIntersection),y.push(R.depthPacking)}function v(y,R){a.disableAll(),R.instancing&&a.enable(0),R.instancingColor&&a.enable(1),R.instancingMorph&&a.enable(2),R.matcap&&a.enable(3),R.envMap&&a.enable(4),R.normalMapObjectSpace&&a.enable(5),R.normalMapTangentSpace&&a.enable(6),R.clearcoat&&a.enable(7),R.iridescence&&a.enable(8),R.alphaTest&&a.enable(9),R.vertexColors&&a.enable(10),R.vertexAlphas&&a.enable(11),R.vertexUv1s&&a.enable(12),R.vertexUv2s&&a.enable(13),R.vertexUv3s&&a.enable(14),R.vertexTangents&&a.enable(15),R.anisotropy&&a.enable(16),R.alphaHash&&a.enable(17),R.batching&&a.enable(18),R.dispersion&&a.enable(19),R.retroreflection&&a.enable(24),R.diffuseRoughness&&a.enable(25),R.batchingColor&&a.enable(20),R.gradientMap&&a.enable(21),R.packedNormalMap&&a.enable(22),R.vertexNormals&&a.enable(23),y.push(a.mask),a.disableAll(),R.fog&&a.enable(0),R.useFog&&a.enable(1),R.flatShading&&a.enable(2),R.logarithmicDepthBuffer&&a.enable(3),R.reversedDepthBuffer&&a.enable(4),R.skinning&&a.enable(5),R.morphTargets&&a.enable(6),R.morphNormals&&a.enable(7),R.morphColors&&a.enable(8),R.premultipliedAlpha&&a.enable(9),R.shadowMapEnabled&&a.enable(10),R.doubleSided&&a.enable(11),R.flipSided&&a.enable(12),R.useDepthPacking&&a.enable(13),R.dithering&&a.enable(14),R.transmission&&a.enable(15),R.sheen&&a.enable(16),R.opaque&&a.enable(17),R.pointsUvs&&a.enable(18),R.decodeVideoTexture&&a.enable(19),R.decodeVideoTextureEmissive&&a.enable(20),R.alphaToCoverage&&a.enable(21),R.numLightProbeGrids>0&&a.enable(22),R.hasPositionAttribute&&a.enable(23),y.push(a.mask)}function A(y){let R=d[y.type],W;if(R){let F=ys[R];W=zm.clone(F.uniforms)}else W=y.uniforms;return W}function P(y,R){let W=u.get(R);return W!==void 0?++W.usedTimes:(W=new lM(n,R,y,s),c.push(W),u.set(R,W)),W}function C(y){if(--y.usedTimes===0){let R=c.indexOf(y);c[R]=c[c.length-1],c.pop(),u.delete(y.cacheKey),y.destroy()}}function D(y){l.remove(y)}function T(){l.dispose()}return{getParameters:m,getProgramCacheKey:M,getUniforms:A,acquireProgram:P,releaseProgram:C,releaseShaderCache:D,programs:c,dispose:T}}function dM(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let l=n.get(a);return l===void 0&&(l={},n.set(a,l)),l}function i(a){n.delete(a)}function s(a,l,o){n.get(a)[l]=o}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function fM(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function r0(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function a0(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(d){let g=0;return d.isInstancedMesh&&(g+=2),d.isSkinnedMesh&&(g+=1),g}function l(d,g,m,M,x,v){let A=n[e];return A===void 0?(A={id:d.id,object:d,geometry:g,material:m,materialVariant:a(d),groupOrder:M,renderOrder:d.renderOrder,z:x,group:v},n[e]=A):(A.id=d.id,A.object=d,A.geometry=g,A.material=m,A.materialVariant=a(d),A.groupOrder=M,A.renderOrder=d.renderOrder,A.z=x,A.group=v),e++,A}function o(d,g,m,M,x,v,A){A.reversedDepth===!0&&(x=-x);let P=l(d,g,m,M,x,v);m.transmission>0?i.push(P):m.transparent===!0?s.push(P):t.push(P)}function c(d,g,m,M,x,v){let A=l(d,g,m,M,x,v);m.transmission>0?i.unshift(A):m.transparent===!0?s.unshift(A):t.unshift(A)}function u(d,g){t.length>1&&t.sort(d||fM),i.length>1&&i.sort(g||r0),s.length>1&&s.sort(g||r0)}function f(){for(let d=e,g=n.length;d<g;d++){let m=n[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:o,unshift:c,finish:f,sort:u}}function pM(){let n=new WeakMap;function e(i,s){let r=n.get(i),a;return r===void 0?(a=new a0,n.set(i,[a])):s>=r.length?(a=new a0,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function mM(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new Y,color:new ct};break;case"SpotLight":t={position:new Y,direction:new Y,color:new ct,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new Y,color:new ct,distance:0,decay:0};break;case"HemisphereLight":t={direction:new Y,skyColor:new ct,groundColor:new ct};break;case"RectAreaLight":t={color:new ct,position:new Y,halfWidth:new Y,halfHeight:new Y};break}return n[e.id]=t,t}}}function gM(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new tt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var xM=0;function vM(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function _M(n){let e=new mM,t=gM(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new Y,r=new Yt,a=new Yt;function l(c){let u=0,f=0,d=0,g=0,m=0,M=0,x=0,v=0,A=0,P=0,C=0,D=0,T=0,y=0,R=0,W=0;c.sort(vM);for(let V=0,X=c.length;V<X;V++){let G=c[V],Q=G.color,j=G.intensity,ce=G.distance,K=null;if(G.shadow&&G.shadow.map&&(G.shadow.map.texture.format===pr?K=G.shadow.map.texture:K=G.shadow.map.depthTexture||G.shadow.map.texture),G.isAmbientLight)u+=Q.r*j,f+=Q.g*j,d+=Q.b*j;else if(G.isSunLight){let ee=e.get(G);if(ee.color.copy(G.color).multiplyScalar(G.intensity),G.castShadow){let te=G.shadow,oe=t.get(G);oe.shadowIntensity=te.intensity,oe.shadowBias=te.bias,oe.shadowNormalBias=te.normalBias,oe.shadowRadius=te.radius,oe.shadowMapSize.copy(te.mapSize).multiply(te.getFrameExtents()),i.sunShadow[m]=oe,i.sunShadowMap[m]=K;let xe=te.getViewportCount();for(let ve=0;ve<xe;ve++)i.sunShadowMatrix[M+ve]=te.getMatrix(ve),i.sunShadowCascade[M+ve]=te._cascadeData[ve];M+=xe,m++}i.sun[g]=ee,g++}else if(G.isDirectionalLight){let ee=e.get(G);if(ee.color.copy(G.color).multiplyScalar(G.intensity),G.castShadow){let te=G.shadow,oe=t.get(G);oe.shadowIntensity=te.intensity,oe.shadowBias=te.bias,oe.shadowNormalBias=te.normalBias,oe.shadowRadius=te.radius,oe.shadowMapSize=te.mapSize,i.directionalShadow[x]=oe,i.directionalShadowMap[x]=K,i.directionalShadowMatrix[x]=G.shadow.matrix,D++}i.directional[x]=ee,x++}else if(G.isSpotLight){let ee=e.get(G);ee.position.setFromMatrixPosition(G.matrixWorld),ee.color.copy(Q).multiplyScalar(j),ee.distance=ce,ee.coneCos=Math.cos(G.angle),ee.penumbraCos=Math.cos(G.angle*(1-G.penumbra)),ee.decay=G.decay,i.spot[A]=ee;let te=G.shadow;if(G.map&&(i.spotLightMap[R]=G.map,R++,te.updateMatrices(G),G.castShadow&&W++),i.spotLightMatrix[A]=te.matrix,G.castShadow){let oe=t.get(G);oe.shadowIntensity=te.intensity,oe.shadowBias=te.bias,oe.shadowNormalBias=te.normalBias,oe.shadowRadius=te.radius,oe.shadowMapSize=te.mapSize,i.spotShadow[A]=oe,i.spotShadowMap[A]=K,y++}A++}else if(G.isRectAreaLight){let ee=e.get(G);ee.color.copy(Q).multiplyScalar(j),ee.halfWidth.set(G.width*.5,0,0),ee.halfHeight.set(0,G.height*.5,0),i.rectArea[P]=ee,P++}else if(G.isPointLight){let ee=e.get(G);if(ee.color.copy(G.color).multiplyScalar(G.intensity),ee.distance=G.distance,ee.decay=G.decay,G.castShadow){let te=G.shadow,oe=t.get(G);oe.shadowIntensity=te.intensity,oe.shadowBias=te.bias,oe.shadowNormalBias=te.normalBias,oe.shadowRadius=te.radius,oe.shadowMapSize=te.mapSize,oe.shadowCameraNear=te.camera.near,oe.shadowCameraFar=te.camera.far,i.pointShadow[v]=oe,i.pointShadowMap[v]=K,i.pointShadowMatrix[v]=G.shadow.matrix,T++}i.point[v]=ee,v++}else if(G.isHemisphereLight){let ee=e.get(G);ee.skyColor.copy(G.color).multiplyScalar(j),ee.groundColor.copy(G.groundColor).multiplyScalar(j),i.hemi[C]=ee,C++}}P>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ye.LTC_FLOAT_1,i.rectAreaLTC2=Ye.LTC_FLOAT_2):(i.rectAreaLTC1=Ye.LTC_HALF_1,i.rectAreaLTC2=Ye.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=f,i.ambient[2]=d;let F=i.hash;(F.sunLength!==g||F.directionalLength!==x||F.pointLength!==v||F.spotLength!==A||F.rectAreaLength!==P||F.hemiLength!==C||F.numSunShadows!==m||F.numDirectionalShadows!==D||F.numPointShadows!==T||F.numSpotShadows!==y||F.numSpotMaps!==R)&&(i.sun.length=g,i.directional.length=x,i.spot.length=A,i.rectArea.length=P,i.point.length=v,i.hemi.length=C,i.sunShadow.length=m,i.sunShadowMap.length=m,i.sunShadowMatrix.length=M,i.sunShadowCascade.length=M,i.directionalShadow.length=D,i.directionalShadowMap.length=D,i.directionalShadowMatrix.length=D,i.pointShadow.length=T,i.pointShadowMap.length=T,i.pointShadowMatrix.length=T,i.spotShadow.length=y,i.spotShadowMap.length=y,i.spotLightMatrix.length=y+R-W,i.spotLightMap.length=R,i.numSpotLightShadowsWithMaps=W,F.sunLength=g,F.directionalLength=x,F.pointLength=v,F.spotLength=A,F.rectAreaLength=P,F.hemiLength=C,F.numSunShadows=m,F.numDirectionalShadows=D,F.numPointShadows=T,F.numSpotShadows=y,F.numSpotMaps=R,i.version=xM++)}function o(c,u){let f=0,d=0,g=0,m=0,M=0,x=0,v=u.matrixWorldInverse;for(let A=0,P=c.length;A<P;A++){let C=c[A];if(C.isSunLight){let D=i.sun[f];D.direction.setFromMatrixPosition(C.matrixWorld),D.direction.transformDirection(v),f++}else if(C.isDirectionalLight){let D=i.directional[d];D.direction.setFromMatrixPosition(C.matrixWorld),s.setFromMatrixPosition(C.target.matrixWorld),D.direction.sub(s),D.direction.transformDirection(v),d++}else if(C.isSpotLight){let D=i.spot[m];D.position.setFromMatrixPosition(C.matrixWorld),D.position.applyMatrix4(v),D.direction.setFromMatrixPosition(C.matrixWorld),s.setFromMatrixPosition(C.target.matrixWorld),D.direction.sub(s),D.direction.transformDirection(v),m++}else if(C.isRectAreaLight){let D=i.rectArea[M];D.position.setFromMatrixPosition(C.matrixWorld),D.position.applyMatrix4(v),a.identity(),r.copy(C.matrixWorld),r.premultiply(v),a.extractRotation(r),D.halfWidth.set(C.width*.5,0,0),D.halfHeight.set(0,C.height*.5,0),D.halfWidth.applyMatrix4(a),D.halfHeight.applyMatrix4(a),M++}else if(C.isPointLight){let D=i.point[g];D.position.setFromMatrixPosition(C.matrixWorld),D.position.applyMatrix4(v),g++}else if(C.isHemisphereLight){let D=i.hemi[x];D.direction.setFromMatrixPosition(C.matrixWorld),D.direction.transformDirection(v),x++}}}return{setup:l,setupView:o,state:i}}function o0(n){let e=new _M(n),t=[],i=[],s=[];function r(f){u.camera=f,t.length=0,i.length=0,s.length=0}function a(f){f.isLightProbeGrid?s.push(f):t.push(f)}function l(f){i.push(f)}function o(){e.setup(t),s.sort((f,d)=>f.priority-d.priority||f.id-d.id)}function c(f){e.setupView(t,f)}let u={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:o,setupLightsView:c,pushLight:a,pushShadow:l}}function yM(n){let e=new WeakMap;function t(s,r=0){let a=e.get(s),l;return a===void 0?(l=new o0(n),e.set(s,[l])):r>=a.length?(l=new o0(n),a.push(l)):l=a[r],l}function i(){e=new WeakMap}return{get:t,dispose:i}}var MM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,bM=`uniform sampler2D shadow_pass;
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
}`,SM=[new Y(1,0,0),new Y(-1,0,0),new Y(0,1,0),new Y(0,-1,0),new Y(0,0,1),new Y(0,0,-1)],AM=[new Y(0,-1,0),new Y(0,-1,0),new Y(0,0,1),new Y(0,0,-1),new Y(0,-1,0),new Y(0,-1,0)],l0=new Yt,Wo=new Y,Gd=new Y;function EM(n,e,t){let i=new sr,s=new tt,r=new tt,a=new sn,l=new Dc,o=new Nc,c={},u=t.maxTextureSize,f={[dr]:Xn,[Xn]:dr,[gs]:gs},d=new ci({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new tt},radius:{value:4}},vertexShader:MM,fragmentShader:bM}),g=d.clone();g.defines.HORIZONTAL_PASS=1;let m=new Rn;m.setAttribute("position",new vn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let M=new Ht(m,d),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=zr;let v=this.type;this.render=function(T,y,R){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||T.length===0)return;this.type===im&&(Et("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=zr);let W=n.getRenderTarget(),F=n.getActiveCubeFace(),V=n.getActiveMipmapLevel(),X=n.state;X.setBlending(kr),X.buffers.depth.getReversed()===!0?X.buffers.color.setClear(0,0,0,0):X.buffers.color.setClear(1,1,1,1),X.buffers.depth.setTest(!0),X.setScissorTest(!1);let G=v!==this.type;G&&y.traverse(function(Q){Q.material&&(Array.isArray(Q.material)?Q.material.forEach(j=>j.needsUpdate=!0):Q.material.needsUpdate=!0)});for(let Q=0,j=T.length;Q<j;Q++){let ce=T[Q],K=ce.shadow;if(K===void 0){Et("WebGLShadowMap:",ce,"has no shadow.");continue}if(K.autoUpdate===!1&&K.needsUpdate===!1)continue;s.copy(K.mapSize);let ee=K.getFrameExtents();s.multiply(ee),r.copy(K.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/ee.x),s.x=r.x*ee.x,K.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/ee.y),s.y=r.y*ee.y,K.mapSize.y=r.y));let te=n.state.buffers.depth.getReversed();if(K.camera._reversedDepth=te,K.map===null||G===!0){if(K.map!==null&&(K.map.depthTexture!==null&&(K.map.depthTexture.dispose(),K.map.depthTexture=null),K.map.dispose()),this.type===Ta){if(ce.isPointLight){Et("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}K.map=new _i(s.x,s.y,{format:pr,type:Qi,minFilter:ei,magFilter:ei,generateMipmaps:!1}),K.map.texture.name=ce.name+".shadowMap",K.map.depthTexture=new Us(s.x,s.y,ni),K.map.depthTexture.name=ce.name+".shadowMapDepth",K.map.depthTexture.format=ds,K.map.depthTexture.compareFunction=null,K.map.depthTexture.minFilter=_n,K.map.depthTexture.magFilter=_n}else ce.isPointLight?(K.map=new Yo(s.x),K.map.depthTexture=new Ao(s.x,Ki)):(K.map=new _i(s.x,s.y),K.map.depthTexture=new Us(s.x,s.y,Ki)),K.map.depthTexture.name=ce.name+".shadowMap",K.map.depthTexture.format=ds,this.type===zr?(K.map.depthTexture.compareFunction=te?Ed:Ad,K.map.depthTexture.minFilter=ei,K.map.depthTexture.magFilter=ei):(K.map.depthTexture.compareFunction=null,K.map.depthTexture.minFilter=_n,K.map.depthTexture.magFilter=_n);K.camera.updateProjectionMatrix()}K.map.isWebGLCubeRenderTarget!==!0&&(K.map.width!==s.x||K.map.height!==s.y)&&K.map.setSize(s.x,s.y);let oe=K.map.isWebGLCubeRenderTarget?6:K.getViewportCount();ce.isPointLight!==!0&&K.updateMatrices(ce,R);let xe=(K.camera.layers.mask&4294967294)!==0?K.camera.layers:R.layers;for(let ve=0;ve<oe;ve++){let He=K.getCamera(ve);if(ce.isPointLight){let q=K.camera,ue=K.matrix,Re=ce.distance||q.far;Re!==q.far&&(q.far=Re,q.updateProjectionMatrix()),Wo.setFromMatrixPosition(ce.matrixWorld),q.position.copy(Wo),Gd.copy(q.position),Gd.add(SM[ve]),q.up.copy(AM[ve]),q.lookAt(Gd),q.updateMatrixWorld(),ue.makeTranslation(-Wo.x,-Wo.y,-Wo.z),l0.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),K._frustum.setFromProjectionMatrix(l0,q.coordinateSystem,q.reversedDepth)}if(K.map.isWebGLCubeRenderTarget)n.setRenderTarget(K.map,ve),n.clear();else{ve===0&&(n.setRenderTarget(K.map),n.clear());let q=K.getViewport(ve);a.set(r.x*q.x,r.y*q.y,r.x*q.z,r.y*q.w),X.viewport(a)}i=K.getFrustum(ve),C(y,R,He,ce,xe,this.type)}K.isPointLightShadow!==!0&&this.type===Ta&&A(K,R),K.needsUpdate=!1}v=this.type,x.needsUpdate=!1,n.setRenderTarget(W,F,V)};function A(T,y){let R=e.update(M);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,g.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,g.needsUpdate=!0),T.mapPass===null?T.mapPass=new _i(s.x,s.y,{format:pr,type:Qi}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),d.uniforms.shadow_pass.value=T.map.depthTexture,d.uniforms.resolution.value.set(T.map.width,T.map.height),d.uniforms.radius.value=T.radius,n.setRenderTarget(T.mapPass),n.clear(),n.renderBufferDirect(y,null,R,d,M,null),g.uniforms.shadow_pass.value=T.mapPass.texture,g.uniforms.resolution.value.set(T.map.width,T.map.height),g.uniforms.radius.value=T.radius,n.setRenderTarget(T.map),n.clear(),n.renderBufferDirect(y,null,R,g,M,null)}function P(T,y,R,W){let F=null,V=R.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(V!==void 0)F=V;else if(F=R.isPointLight===!0?o:l,n.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){let X=F.uuid,G=y.uuid,Q=c[X];Q===void 0&&(Q={},c[X]=Q);let j=Q[G];j===void 0&&(j=F.clone(),Q[G]=j,y.addEventListener("dispose",D)),F=j}if(F.visible=y.visible,F.wireframe=y.wireframe,W===Ta?F.side=y.shadowSide!==null?y.shadowSide:y.side:F.side=y.shadowSide!==null?y.shadowSide:f[y.side],F.alphaMap=y.alphaMap,F.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,F.map=y.map,F.clipShadows=y.clipShadows,F.clippingPlanes=y.clippingPlanes,F.clipIntersection=y.clipIntersection,F.displacementMap=y.displacementMap,F.displacementScale=y.displacementScale,F.displacementBias=y.displacementBias,F.wireframeLinewidth=y.wireframeLinewidth,F.linewidth=y.linewidth,R.isPointLight===!0&&F.isMeshDistanceMaterial===!0){let X=n.properties.get(F);X.light=R}return F}function C(T,y,R,W,F,V){if(T.visible===!1)return;if(T.layers.test(F)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&V===Ta)&&(!T.frustumCulled||T.intersectsFrustum(i))){T.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,T.matrixWorld);let Q=e.update(T),j=T.material;if(Array.isArray(j)){let ce=Q.groups;for(let K=0,ee=ce.length;K<ee;K++){let te=ce[K],oe=j[te.materialIndex];if(oe&&oe.visible){let xe=P(T,oe,W,V);T.onBeforeShadow(n,T,y,R,Q,xe,te),n.renderBufferDirect(R,null,Q,xe,T,te),T.onAfterShadow(n,T,y,R,Q,xe,te)}}}else if(j.visible){let ce=P(T,j,W,V);T.onBeforeShadow(n,T,y,R,Q,ce,null),n.renderBufferDirect(R,null,Q,ce,T,null),T.onAfterShadow(n,T,y,R,Q,ce,null)}}let G=T.children;for(let Q=0,j=G.length;Q<j;Q++)C(G[Q],y,R,W,F,V)}function D(T){T.target.removeEventListener("dispose",D);for(let R in c){let W=c[R],F=T.target.uuid;F in W&&(W[F].dispose(),delete W[F])}}}function TM(n,e){function t(){let k=!1,he=new sn,Ae=null,Le=new sn(0,0,0,0);return{setMask:function(Ve){Ae!==Ve&&!k&&(n.colorMask(Ve,Ve,Ve,Ve),Ae=Ve)},setLocked:function(Ve){k=Ve},setClear:function(Ve,Xe,gt,ye,Pt){Pt===!0&&(Ve*=ye,Xe*=ye,gt*=ye),he.set(Ve,Xe,gt,ye),Le.equals(he)===!1&&(n.clearColor(Ve,Xe,gt,ye),Le.copy(he))},reset:function(){k=!1,Ae=null,Le.set(-1,0,0,0)}}}function i(){let k=!1,he=!1,Ae=null,Le=null,Ve=null;return{setReversed:function(Xe){if(he!==Xe){let gt=e.get("EXT_clip_control");Xe?gt.clipControlEXT(gt.LOWER_LEFT_EXT,gt.ZERO_TO_ONE_EXT):gt.clipControlEXT(gt.LOWER_LEFT_EXT,gt.NEGATIVE_ONE_TO_ONE_EXT),he=Xe;let ye=Ve;Ve=null,this.setClear(ye)}},getReversed:function(){return he},setTest:function(Xe){Xe?Fe(n.DEPTH_TEST):at(n.DEPTH_TEST)},setMask:function(Xe){Ae!==Xe&&!k&&(n.depthMask(Xe),Ae=Xe)},setFunc:function(Xe){if(he&&(Xe=Bm[Xe]),Le!==Xe){switch(Xe){case uc:n.depthFunc(n.NEVER);break;case hc:n.depthFunc(n.ALWAYS);break;case dc:n.depthFunc(n.LESS);break;case va:n.depthFunc(n.LEQUAL);break;case fc:n.depthFunc(n.EQUAL);break;case pc:n.depthFunc(n.GEQUAL);break;case mc:n.depthFunc(n.GREATER);break;case gc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Le=Xe}},setLocked:function(Xe){k=Xe},setClear:function(Xe){Ve!==Xe&&(Ve=Xe,he&&(Xe=1-Xe),n.clearDepth(Xe))},reset:function(){k=!1,Ae=null,Le=null,Ve=null,he=!1}}}function s(){let k=!1,he=null,Ae=null,Le=null,Ve=null,Xe=null,gt=null,ye=null,Pt=null;return{setTest:function(_){k||(_?Fe(n.STENCIL_TEST):at(n.STENCIL_TEST))},setMask:function(_){he!==_&&!k&&(n.stencilMask(_),he=_)},setFunc:function(_,S,E){(Ae!==_||Le!==S||Ve!==E)&&(n.stencilFunc(_,S,E),Ae=_,Le=S,Ve=E)},setOp:function(_,S,E){(Xe!==_||gt!==S||ye!==E)&&(n.stencilOp(_,S,E),Xe=_,gt=S,ye=E)},setLocked:function(_){k=_},setClear:function(_){Pt!==_&&(n.clearStencil(_),Pt=_)},reset:function(){k=!1,he=null,Ae=null,Le=null,Ve=null,Xe=null,gt=null,ye=null,Pt=null}}}let r=new t,a=new i,l=new s,o={},c=new WeakMap,u={},f={},d={},g=new WeakMap,m=[],M=null,x=!1,v=null,A=null,P=null,C=null,D=null,T=null,y=null,R=new ct(0,0,0),W=0,F=!1,V=null,X=null,G=null,Q=null,j=null,ce=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),K=!1,ee=0,te=n.getParameter(n.VERSION);te.indexOf("WebGL")!==-1?(ee=parseFloat(/^WebGL (\d)/.exec(te)[1]),K=ee>=1):te.indexOf("OpenGL ES")!==-1&&(ee=parseFloat(/^OpenGL ES (\d)/.exec(te)[1]),K=ee>=2);let oe=null,xe={},ve=n.getParameter(n.SCISSOR_BOX),He=n.getParameter(n.VIEWPORT),q=new sn().fromArray(ve),ue=new sn().fromArray(He);function Re(k,he,Ae,Le){let Ve=new Uint8Array(4),Xe=n.createTexture();n.bindTexture(k,Xe),n.texParameteri(k,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(k,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let gt=0;gt<Ae;gt++)k===n.TEXTURE_3D||k===n.TEXTURE_2D_ARRAY?n.texImage3D(he,0,n.RGBA,1,1,Le,0,n.RGBA,n.UNSIGNED_BYTE,Ve):n.texImage2D(he+gt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Ve);return Xe}let Pe={};Pe[n.TEXTURE_2D]=Re(n.TEXTURE_2D,n.TEXTURE_2D,1),Pe[n.TEXTURE_CUBE_MAP]=Re(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Pe[n.TEXTURE_2D_ARRAY]=Re(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Pe[n.TEXTURE_3D]=Re(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),l.setClear(0),Fe(n.DEPTH_TEST),a.setFunc(va),Lt(!1),bn(sd),Fe(n.CULL_FACE),ut(kr);function Fe(k){u[k]!==!0&&(n.enable(k),u[k]=!0)}function at(k){u[k]!==!1&&(n.disable(k),u[k]=!1)}function ie(k,he){return k===n.FRAMEBUFFER?d[n.DRAW_FRAMEBUFFER]===he&&d[n.READ_FRAMEBUFFER]===he?!1:(n.bindFramebuffer(n.FRAMEBUFFER,he),d[n.DRAW_FRAMEBUFFER]=he,d[n.READ_FRAMEBUFFER]=he,!0):d[k]===he?!1:(n.bindFramebuffer(k,he),d[k]=he,!0)}function le(k){return k===n.FRAMEBUFFER&&(k=n.DRAW_FRAMEBUFFER),d[k]||null}function Te(k,he){let Ae=m,Le=!1;if(k){Ae=g.get(he),Ae===void 0&&(Ae=[],g.set(he,Ae));let Ve=k.textures;if(Ae.length!==Ve.length||Ae[0]!==n.COLOR_ATTACHMENT0){for(let Xe=0,gt=Ve.length;Xe<gt;Xe++)Ae[Xe]=n.COLOR_ATTACHMENT0+Xe;Ae.length=Ve.length,Le=!0}}else Ae[0]!==n.BACK&&(Ae[0]=n.BACK,Le=!0);Le&&n.drawBuffers(Ae)}function be(k){return M!==k?(n.useProgram(k),M=k,!0):!1}let ge={[Gr]:n.FUNC_ADD,[rm]:n.FUNC_SUBTRACT,[am]:n.FUNC_REVERSE_SUBTRACT};ge[om]=n.MIN,ge[lm]=n.MAX;let ot={[cm]:n.ZERO,[um]:n.ONE,[hm]:n.SRC_COLOR,[od]:n.SRC_ALPHA,[xm]:n.SRC_ALPHA_SATURATE,[mm]:n.DST_COLOR,[fm]:n.DST_ALPHA,[dm]:n.ONE_MINUS_SRC_COLOR,[ld]:n.ONE_MINUS_SRC_ALPHA,[gm]:n.ONE_MINUS_DST_COLOR,[pm]:n.ONE_MINUS_DST_ALPHA,[vm]:n.CONSTANT_COLOR,[_m]:n.ONE_MINUS_CONSTANT_COLOR,[ym]:n.CONSTANT_ALPHA,[Mm]:n.ONE_MINUS_CONSTANT_ALPHA};function ut(k,he,Ae,Le,Ve,Xe,gt,ye,Pt,_){if(k===kr){x===!0&&(at(n.BLEND),x=!1);return}if(x===!1&&(Fe(n.BLEND),x=!0),k!==sm){if(k!==v||_!==F){if((A!==Gr||D!==Gr)&&(n.blendEquation(n.FUNC_ADD),A=Gr,D=Gr),_)switch(k){case wa:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Do:n.blendFunc(n.ONE,n.ONE);break;case rd:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case ad:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:At("WebGLState: Invalid blending: ",k);break}else switch(k){case wa:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Do:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case rd:At("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ad:At("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:At("WebGLState: Invalid blending: ",k);break}P=null,C=null,T=null,y=null,R.set(0,0,0),W=0,v=k,F=_}return}Ve=Ve||he,Xe=Xe||Ae,gt=gt||Le,(he!==A||Ve!==D)&&(n.blendEquationSeparate(ge[he],ge[Ve]),A=he,D=Ve),(Ae!==P||Le!==C||Xe!==T||gt!==y)&&(n.blendFuncSeparate(ot[Ae],ot[Le],ot[Xe],ot[gt]),P=Ae,C=Le,T=Xe,y=gt),(ye.equals(R)===!1||Pt!==W)&&(n.blendColor(ye.r,ye.g,ye.b,Pt),R.copy(ye),W=Pt),v=k,F=!1}function Wt(k,he){k.side===gs?at(n.CULL_FACE):Fe(n.CULL_FACE);let Ae=k.side===Xn;he&&(Ae=!Ae),Lt(Ae),k.blending===wa&&k.transparent===!1?ut(kr):ut(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),a.setFunc(k.depthFunc),a.setTest(k.depthTest),a.setMask(k.depthWrite),r.setMask(k.colorWrite);let Le=k.stencilWrite;l.setTest(Le),Le&&(l.setMask(k.stencilWriteMask),l.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),l.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),An(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?Fe(n.SAMPLE_ALPHA_TO_COVERAGE):at(n.SAMPLE_ALPHA_TO_COVERAGE)}function Lt(k){V!==k&&(k?n.frontFace(n.CW):n.frontFace(n.CCW),V=k)}function bn(k){k!==tm?(Fe(n.CULL_FACE),k!==X&&(k===sd?n.cullFace(n.BACK):k===nm?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):at(n.CULL_FACE),X=k}function Sn(k){k!==G&&(K&&n.lineWidth(k),G=k)}function An(k,he,Ae){k?(Fe(n.POLYGON_OFFSET_FILL),(Q!==he||j!==Ae)&&(Q=he,j=Ae,a.getReversed()&&(he=-he,Ae=-Ae),n.polygonOffset(he,Ae))):at(n.POLYGON_OFFSET_FILL)}function Dn(k){k?Fe(n.SCISSOR_TEST):at(n.SCISSOR_TEST)}function Nn(k){k===void 0&&(k=n.TEXTURE0+ce-1),oe!==k&&(n.activeTexture(k),oe=k)}function J(k,he,Ae){Ae===void 0&&(oe===null?Ae=n.TEXTURE0+ce-1:Ae=oe);let Le=xe[Ae];Le===void 0&&(Le={type:void 0,texture:void 0},xe[Ae]=Le),(Le.type!==k||Le.texture!==he)&&(oe!==Ae&&(n.activeTexture(Ae),oe=Ae),n.bindTexture(k,he||Pe[k]),Le.type=k,Le.texture=he)}function Cn(){let k=xe[oe];k!==void 0&&k.type!==void 0&&(n.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function Jt(){try{n.compressedTexImage2D(...arguments)}catch(k){At("WebGLState:",k)}}function en(){try{n.compressedTexImage3D(...arguments)}catch(k){At("WebGLState:",k)}}function Ge(){try{n.texSubImage2D(...arguments)}catch(k){At("WebGLState:",k)}}function Fn(){try{n.texSubImage3D(...arguments)}catch(k){At("WebGLState:",k)}}function ft(){try{n.compressedTexSubImage2D(...arguments)}catch(k){At("WebGLState:",k)}}function bt(){try{n.compressedTexSubImage3D(...arguments)}catch(k){At("WebGLState:",k)}}function N(){try{n.texStorage2D(...arguments)}catch(k){At("WebGLState:",k)}}function w(){try{n.texStorage3D(...arguments)}catch(k){At("WebGLState:",k)}}function se(){try{n.texImage2D(...arguments)}catch(k){At("WebGLState:",k)}}function we(){try{n.texImage3D(...arguments)}catch(k){At("WebGLState:",k)}}function me(k){return f[k]!==void 0?f[k]:n.getParameter(k)}function Be(k,he){f[k]!==he&&(n.pixelStorei(k,he),f[k]=he)}function Oe(k){q.equals(k)===!1&&(n.scissor(k.x,k.y,k.z,k.w),q.copy(k))}function fe(k){ue.equals(k)===!1&&(n.viewport(k.x,k.y,k.z,k.w),ue.copy(k))}function pe(k,he){let Ae=c.get(he);Ae===void 0&&(Ae=new WeakMap,c.set(he,Ae));let Le=Ae.get(k);Le===void 0&&(Le=n.getUniformBlockIndex(he,k.name),n.uniformBlockBinding(he,Le,Le),Ae.set(k,Le))}function ze(k,he,Ae){let Ve=c.get(he).get(k);o[Ve]!==Ae&&(n.bindBufferBase(n.UNIFORM_BUFFER,Ve,Ae),o[Ve]=Ae)}function Qe(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},f={},oe=null,xe={},d={},o={},g=new WeakMap,m=[],M=null,x=!1,v=null,A=null,P=null,C=null,D=null,T=null,y=null,R=new ct(0,0,0),W=0,F=!1,V=null,X=null,G=null,Q=null,j=null,q.set(0,0,n.canvas.width,n.canvas.height),ue.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),l.reset()}return{buffers:{color:r,depth:a,stencil:l},enable:Fe,disable:at,bindFramebuffer:ie,getBoundFramebuffer:le,drawBuffers:Te,useProgram:be,setBlending:ut,setMaterial:Wt,setFlipSided:Lt,setCullFace:bn,setLineWidth:Sn,setPolygonOffset:An,setScissorTest:Dn,activeTexture:Nn,bindTexture:J,unbindTexture:Cn,compressedTexImage2D:Jt,compressedTexImage3D:en,texImage2D:se,texImage3D:we,pixelStorei:Be,getParameter:me,updateUBOMapping:pe,uniformBlockBinding:ze,texStorage2D:N,texStorage3D:w,texSubImage2D:Ge,texSubImage3D:Fn,compressedTexSubImage2D:ft,compressedTexSubImage3D:bt,scissor:Oe,viewport:fe,reset:Qe}}function wM(n,e,t,i,s,r,a){let l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,o=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new tt,u=new WeakMap,f=new Set,d,g=new WeakMap,m=new Set,M=new FinalizationRegistry(N=>m.delete(N)),x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(N,w){return x?new OffscreenCanvas(N,w):go("canvas")}function A(N,w,se){let we=1,me=bt(N);if((me.width>se||me.height>se)&&(we=se/Math.max(me.width,me.height)),we<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){let Be=Math.floor(we*me.width),Oe=Math.floor(we*me.height);d===void 0&&(d=v(Be,Oe));let fe=w?v(Be,Oe):d;return fe.width=Be,fe.height=Oe,fe.getContext("2d").drawImage(N,0,0,Be,Oe),Et("WebGLRenderer: Texture has been resized from ("+me.width+"x"+me.height+") to ("+Be+"x"+Oe+")."),fe}else return"data"in N&&Et("WebGLRenderer: Image in DataTexture is too big ("+me.width+"x"+me.height+")."),N;return N}function P(N){return N.type===ni&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:N.generateMipmaps}function C(N){n.generateMipmap(N)}function D(N){return N.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?n.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function T(N,w,se,we,me,Be=!1){if(N!==null){if(n[N]!==void 0)return n[N];Et("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let Oe;we&&(Oe=e.get("EXT_texture_norm16"),Oe||Et("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let fe=w;if(w===n.RED&&(se===n.FLOAT&&(fe=n.R32F),se===n.HALF_FLOAT&&(fe=n.R16F),se===n.UNSIGNED_BYTE&&(fe=n.R8),se===n.UNSIGNED_SHORT&&Oe&&(fe=Oe.R16_EXT),se===n.SHORT&&Oe&&(fe=Oe.R16_SNORM_EXT)),w===n.RED_INTEGER&&(se===n.UNSIGNED_BYTE&&(fe=n.R8UI),se===n.UNSIGNED_SHORT&&(fe=n.R16UI),se===n.UNSIGNED_INT&&(fe=n.R32UI),se===n.BYTE&&(fe=n.R8I),se===n.SHORT&&(fe=n.R16I),se===n.INT&&(fe=n.R32I)),w===n.RG&&(se===n.FLOAT&&(fe=n.RG32F),se===n.HALF_FLOAT&&(fe=n.RG16F),se===n.UNSIGNED_BYTE&&(fe=n.RG8),se===n.UNSIGNED_SHORT&&Oe&&(fe=Oe.RG16_EXT),se===n.SHORT&&Oe&&(fe=Oe.RG16_SNORM_EXT)),w===n.RG_INTEGER&&(se===n.UNSIGNED_BYTE&&(fe=n.RG8UI),se===n.UNSIGNED_SHORT&&(fe=n.RG16UI),se===n.UNSIGNED_INT&&(fe=n.RG32UI),se===n.BYTE&&(fe=n.RG8I),se===n.SHORT&&(fe=n.RG16I),se===n.INT&&(fe=n.RG32I)),w===n.RGB_INTEGER&&(se===n.UNSIGNED_BYTE&&(fe=n.RGB8UI),se===n.UNSIGNED_SHORT&&(fe=n.RGB16UI),se===n.UNSIGNED_INT&&(fe=n.RGB32UI),se===n.BYTE&&(fe=n.RGB8I),se===n.SHORT&&(fe=n.RGB16I),se===n.INT&&(fe=n.RGB32I)),w===n.RGBA_INTEGER&&(se===n.UNSIGNED_BYTE&&(fe=n.RGBA8UI),se===n.UNSIGNED_SHORT&&(fe=n.RGBA16UI),se===n.UNSIGNED_INT&&(fe=n.RGBA32UI),se===n.BYTE&&(fe=n.RGBA8I),se===n.SHORT&&(fe=n.RGBA16I),se===n.INT&&(fe=n.RGBA32I)),w===n.RGB&&(se===n.UNSIGNED_SHORT&&Oe&&(fe=Oe.RGB16_EXT),se===n.SHORT&&Oe&&(fe=Oe.RGB16_SNORM_EXT),se===n.UNSIGNED_INT_5_9_9_9_REV&&(fe=n.RGB9_E5),se===n.UNSIGNED_INT_10F_11F_11F_REV&&(fe=n.R11F_G11F_B10F)),w===n.RGBA){let pe=Be?mo:Gt.getTransfer(me);se===n.FLOAT&&(fe=n.RGBA32F),se===n.HALF_FLOAT&&(fe=n.RGBA16F),se===n.UNSIGNED_BYTE&&(fe=pe===Kt?n.SRGB8_ALPHA8:n.RGBA8),se===n.UNSIGNED_SHORT&&Oe&&(fe=Oe.RGBA16_EXT),se===n.SHORT&&Oe&&(fe=Oe.RGBA16_SNORM_EXT),se===n.UNSIGNED_SHORT_4_4_4_4&&(fe=n.RGBA4),se===n.UNSIGNED_SHORT_5_5_5_1&&(fe=n.RGB5_A1)}return(fe===n.R16F||fe===n.R32F||fe===n.RG16F||fe===n.RG32F||fe===n.RGBA16F||fe===n.RGBA32F)&&e.get("EXT_color_buffer_float"),fe}function y(N,w){let se;return N?w===null||w===Ki||w===Wr?se=n.DEPTH24_STENCIL8:w===ni?se=n.DEPTH32F_STENCIL8:w===Ca&&(se=n.DEPTH24_STENCIL8,Et("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Ki||w===Wr?se=n.DEPTH_COMPONENT24:w===ni?se=n.DEPTH_COMPONENT32F:w===Ca&&(se=n.DEPTH_COMPONENT16),se}function R(N,w){return P(N)===!0||N.isFramebufferTexture&&N.minFilter!==_n&&N.minFilter!==ei?Math.log2(Math.max(w.width,w.height))+1:N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?w.mipmaps.length:1}function W(N){let w=new WeakRef(N);i.get(N).__ref=w,m.add(w),M.register(N,w,w)}function F(N){let w=i.get(N).__ref;w!==void 0&&(m.delete(w),M.unregister(w))}function V(N){G(N.target)}function X(N){Q(N.target)}function G(N){N.removeEventListener("dispose",V),F(N),ce(N),N.isVideoTexture&&u.delete(N),N.isHTMLTexture&&f.delete(N)}function Q(N){N.removeEventListener("dispose",X),F(N),ee(N)}function j(){for(let N of m){let w=N.deref();w!==void 0&&(w.isRenderTarget===!0?Q(w):G(w))}m.clear(),f.clear()}function ce(N){let w=i.get(N);if(w.__webglInit===void 0)return;let se=N.source,we=g.get(se);if(we){let me=we[w.__cacheKey];me.usedTimes--,me.usedTimes===0&&K(N),Object.keys(we).length===0&&g.delete(se)}i.remove(N)}function K(N){let w=i.get(N);n.deleteTexture(w.__webglTexture);let se=N.source,we=g.get(se);delete we[w.__cacheKey],a.memory.textures--}function ee(N){let w=i.get(N);w.__depthDisposeCallback&&w.__depthDisposeCallback();let se=N.depthTexture;if(se&&se.renderTarget===N&&G(se),N.isWebGLCubeRenderTarget)for(let me=0;me<6;me++){if(Array.isArray(w.__webglFramebuffer[me]))for(let Be=0;Be<w.__webglFramebuffer[me].length;Be++)n.deleteFramebuffer(w.__webglFramebuffer[me][Be]);else n.deleteFramebuffer(w.__webglFramebuffer[me]);w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer[me])}else{if(Array.isArray(w.__webglFramebuffer))for(let me=0;me<w.__webglFramebuffer.length;me++)n.deleteFramebuffer(w.__webglFramebuffer[me]);else n.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&n.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let me=0;me<w.__webglColorRenderbuffer.length;me++)w.__webglColorRenderbuffer[me]&&n.deleteRenderbuffer(w.__webglColorRenderbuffer[me]);w.__webglDepthRenderbuffer&&n.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let we=N.textures;for(let me=0,Be=we.length;me<Be;me++){let Oe=i.get(we[me]);Oe.__webglTexture&&(n.deleteTexture(Oe.__webglTexture),a.memory.textures--),i.remove(we[me])}i.remove(N)}let te=0;function oe(){te=0}function xe(){return te}function ve(N){te=N}function He(){let N=te;return N>=s.maxTextures&&Et("WebGLTextures: Trying to use "+(N+1)+" texture units while this GPU supports only "+s.maxTextures),te+=1,N}function q(N){let w=[];return w.push(N.wrapS),w.push(N.wrapT),w.push(N.wrapR||0),w.push(N.magFilter),w.push(N.minFilter),w.push(N.anisotropy),w.push(N.internalFormat),w.push(N.format),w.push(N.type),w.push(N.generateMipmaps),w.push(N.mipmapsAutoUpdate),w.push(N.premultiplyAlpha),w.push(N.flipY),w.push(N.unpackAlignment),w.push(N.colorSpace),w.join()}function ue(N,w){let se=i.get(N);if(N.isVideoTexture&&Fn(N),N.isRenderTargetTexture===!1&&N.isExternalTexture!==!0&&N.version>0&&se.__version!==N.version){let we=N.image;if(we===null)Et("WebGLRenderer: Texture marked for update but no image data found.");else if(we.complete===!1)Et("WebGLRenderer: Texture marked for update but image is incomplete");else{ut(se,N,w);return}}else N.isExternalTexture&&(se.__webglTexture=N.sourceTexture?N.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,se.__webglTexture,n.TEXTURE0+w)}function Re(N,w){let se=i.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&se.__version!==N.version){ut(se,N,w);return}else N.isExternalTexture&&(se.__webglTexture=N.sourceTexture?N.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,se.__webglTexture,n.TEXTURE0+w)}function Pe(N,w){let se=i.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&se.__version!==N.version){ut(se,N,w);return}t.bindTexture(n.TEXTURE_3D,se.__webglTexture,n.TEXTURE0+w)}function Fe(N,w){let se=i.get(N);if(N.version>0&&se.__version!==N.version){Wt(se,N,w);return}t.bindTexture(n.TEXTURE_CUBE_MAP,se.__webglTexture,n.TEXTURE0+w)}let at={[xc]:n.REPEAT,[cs]:n.CLAMP_TO_EDGE,[vc]:n.MIRRORED_REPEAT},ie={[_n]:n.NEAREST,[Zc]:n.NEAREST_MIPMAP_NEAREST,[xd]:n.NEAREST_MIPMAP_LINEAR,[ei]:n.LINEAR,[Am]:n.LINEAR_MIPMAP_NEAREST,[Hr]:n.LINEAR_MIPMAP_LINEAR},le={[Cm]:n.NEVER,[Td]:n.ALWAYS,[Fm]:n.LESS,[Ad]:n.LEQUAL,[Rm]:n.EQUAL,[Ed]:n.GEQUAL,[Im]:n.GREATER,[Pm]:n.NOTEQUAL};function Te(N,w){let se=w.magFilter,we=w.minFilter;if(w.type===ni&&w.format!==ds&&w.format!==vs&&e.has("OES_texture_float_linear")===!1&&((se!==_n||we!==_n&&we!==Zc)&&us("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),se=_n,we=we!==_n&&we!==ei&&w.mipmaps.length>0?Zc:_n),n.texParameteri(N,n.TEXTURE_WRAP_S,at[w.wrapS]),n.texParameteri(N,n.TEXTURE_WRAP_T,at[w.wrapT]),(N===n.TEXTURE_3D||N===n.TEXTURE_2D_ARRAY)&&n.texParameteri(N,n.TEXTURE_WRAP_R,at[w.wrapR]),n.texParameteri(N,n.TEXTURE_MAG_FILTER,ie[se]),n.texParameteri(N,n.TEXTURE_MIN_FILTER,ie[we]),w.compareFunction&&(n.texParameteri(N,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(N,n.TEXTURE_COMPARE_FUNC,le[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===_n||w.minFilter!==xd&&w.minFilter!==Hr||w.type===ni&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||i.get(w).__currentAnisotropy){let me=e.get("EXT_texture_filter_anisotropic");n.texParameterf(N,me.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),i.get(w).__currentAnisotropy=w.anisotropy}}}function be(N,w){let se=!1;N.__webglInit===void 0&&(N.__webglInit=!0,w.addEventListener("dispose",V),W(w));let we=w.source,me=g.get(we);me===void 0&&(me={},g.set(we,me));let Be=q(w);if(Be!==N.__cacheKey){me[Be]===void 0&&(me[Be]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,se=!0),me[Be].usedTimes++;let Oe=me[N.__cacheKey];Oe!==void 0&&(me[N.__cacheKey].usedTimes--,Oe.usedTimes===0&&K(w)),N.__cacheKey=Be,N.__webglTexture=me[Be].texture}return se}function ge(N,w,se){return Math.floor(Math.floor(N/se)/w)}function ot(N,w,se,we){let Be=N.updateRanges;if(Be.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,w.width,w.height,se,we,w.data);else{Be.sort((Qe,k)=>Qe.start-k.start);let Oe=0;for(let Qe=1;Qe<Be.length;Qe++){let k=Be[Oe],he=Be[Qe],Ae=k.start+k.count,Le=ge(he.start,w.width,4),Ve=ge(k.start,w.width,4);he.start<=Ae+1&&Le===Ve&&ge(he.start+he.count-1,w.width,4)===Le?k.count=Math.max(k.count,he.start+he.count-k.start):(++Oe,Be[Oe]=he)}Be.length=Oe+1;let fe=t.getParameter(n.UNPACK_ROW_LENGTH),pe=t.getParameter(n.UNPACK_SKIP_PIXELS),ze=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,w.width);for(let Qe=0,k=Be.length;Qe<k;Qe++){let he=Be[Qe],Ae=Math.floor(he.start/4),Le=Math.ceil(he.count/4),Ve=Ae%w.width,Xe=Math.floor(Ae/w.width),gt=Le,ye=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,Ve),t.pixelStorei(n.UNPACK_SKIP_ROWS,Xe),t.texSubImage2D(n.TEXTURE_2D,0,Ve,Xe,gt,ye,se,we,w.data)}N.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,fe),t.pixelStorei(n.UNPACK_SKIP_PIXELS,pe),t.pixelStorei(n.UNPACK_SKIP_ROWS,ze)}}function ut(N,w,se){let we=n.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(we=n.TEXTURE_2D_ARRAY),w.isData3DTexture&&(we=n.TEXTURE_3D);let me=be(N,w),Be=w.source;t.bindTexture(we,N.__webglTexture,n.TEXTURE0+se);let Oe=i.get(Be);if(Be.version!==Oe.__version||me===!0){if(t.activeTexture(n.TEXTURE0+se),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){let ye=Gt.getPrimaries(Gt.workingColorSpace),Pt=w.colorSpace===Gs?null:Gt.getPrimaries(w.colorSpace),_=w.colorSpace===Gs||ye===Pt?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,_)}t.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment);let pe=A(w.image,!1,s.maxTextureSize);pe=ft(w,pe);let ze=r.convert(w.format,w.colorSpace),Qe=r.convert(w.type),k=T(w.internalFormat,ze,Qe,w.normalized,w.colorSpace,w.isVideoTexture);Te(we,w);let he,Ae=w.mipmaps,Le=w.isVideoTexture!==!0,Ve=Oe.__version===void 0||me===!0,Xe=Be.dataReady,gt=R(w,pe);if(w.isDepthTexture)k=y(w.format===vs,w.type),Ve&&(Le?t.texStorage2D(n.TEXTURE_2D,1,k,pe.width,pe.height):t.texImage2D(n.TEXTURE_2D,0,k,pe.width,pe.height,0,ze,Qe,null));else if(w.isDataTexture)if(Ae.length>0){Le&&Ve&&t.texStorage2D(n.TEXTURE_2D,gt,k,Ae[0].width,Ae[0].height);for(let ye=0,Pt=Ae.length;ye<Pt;ye++)he=Ae[ye],Le?Xe&&t.texSubImage2D(n.TEXTURE_2D,ye,0,0,he.width,he.height,ze,Qe,he.data):t.texImage2D(n.TEXTURE_2D,ye,k,he.width,he.height,0,ze,Qe,he.data);w.generateMipmaps=!1}else Le?(Ve&&t.texStorage2D(n.TEXTURE_2D,gt,k,pe.width,pe.height),Xe&&ot(w,pe,ze,Qe)):t.texImage2D(n.TEXTURE_2D,0,k,pe.width,pe.height,0,ze,Qe,pe.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){Le&&Ve&&t.texStorage3D(n.TEXTURE_2D_ARRAY,gt,k,Ae[0].width,Ae[0].height,pe.depth);for(let ye=0,Pt=Ae.length;ye<Pt;ye++)if(he=Ae[ye],w.format!==es)if(ze!==null)if(Le){if(Xe)if(w.layerUpdates.size>0){let _=Dd(he.width,he.height,w.format,w.type);for(let S of w.layerUpdates){let E=he.data.subarray(S*_/he.data.BYTES_PER_ELEMENT,(S+1)*_/he.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ye,0,0,S,he.width,he.height,1,ze,E)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ye,0,0,0,he.width,he.height,pe.depth,ze,he.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ye,k,he.width,he.height,pe.depth,0,he.data,0,0);else Et("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Le?Xe&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ye,0,0,0,he.width,he.height,pe.depth,ze,Qe,he.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ye,k,he.width,he.height,pe.depth,0,ze,Qe,he.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{Le&&Ve&&t.texStorage2D(n.TEXTURE_2D,gt,k,Ae[0].width,Ae[0].height);for(let ye=0,Pt=Ae.length;ye<Pt;ye++)he=Ae[ye],w.format!==es?ze!==null?Le?Xe&&t.compressedTexSubImage2D(n.TEXTURE_2D,ye,0,0,he.width,he.height,ze,he.data):t.compressedTexImage2D(n.TEXTURE_2D,ye,k,he.width,he.height,0,he.data):Et("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Le?Xe&&t.texSubImage2D(n.TEXTURE_2D,ye,0,0,he.width,he.height,ze,Qe,he.data):t.texImage2D(n.TEXTURE_2D,ye,k,he.width,he.height,0,ze,Qe,he.data)}else if(w.isDataArrayTexture)if(Le){if(Ve&&t.texStorage3D(n.TEXTURE_2D_ARRAY,gt,k,pe.width,pe.height,pe.depth),Xe)if(w.layerUpdates.size>0){let ye=Dd(pe.width,pe.height,w.format,w.type);for(let Pt of w.layerUpdates){let _=pe.data.subarray(Pt*ye/pe.data.BYTES_PER_ELEMENT,(Pt+1)*ye/pe.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Pt,pe.width,pe.height,1,ze,Qe,_)}w.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,pe.width,pe.height,pe.depth,ze,Qe,pe.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,k,pe.width,pe.height,pe.depth,0,ze,Qe,pe.data);else if(w.isData3DTexture)Le?(Ve&&t.texStorage3D(n.TEXTURE_3D,gt,k,pe.width,pe.height,pe.depth),Xe&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,pe.width,pe.height,pe.depth,ze,Qe,pe.data)):t.texImage3D(n.TEXTURE_3D,0,k,pe.width,pe.height,pe.depth,0,ze,Qe,pe.data);else if(w.isFramebufferTexture){if(Ve)if(Le)t.texStorage2D(n.TEXTURE_2D,gt,k,pe.width,pe.height);else{let ye=pe.width,Pt=pe.height;for(let _=0;_<gt;_++)t.texImage2D(n.TEXTURE_2D,_,k,ye,Pt,0,ze,Qe,null),ye>>=1,Pt>>=1}}else if(w.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let ye=n.canvas;if(ye.getAttribute("content")!=="drawable"&&ye.setAttribute("content","drawable"),pe.hasAttribute("drawable")||pe.setAttribute("drawable",""),pe.parentNode!==ye){ye.appendChild(pe),f.add(w),ye.onpaint=E=>{let p=E.changedElements;for(let L of f)p.includes(L.image)&&(L.needsUpdate=!0)},ye.requestPaint();return}let Pt;try{Pt=ye.getElementImageDefaultSize(pe)}catch(E){if(E.name!=="InvalidStateError")throw E;ye.requestPaint();return}let _=Math.ceil(Pt.width),S=Math.ceil(Pt.height);if(_===0||S===0)return;(Ve||N.__width!==_||N.__height!==S)&&(t.texImage2D(n.TEXTURE_2D,0,n.RGBA8,_,S,0,n.RGBA,n.UNSIGNED_BYTE,null),N.__width=_,N.__height=S),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,pe,{width:_,height:S}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(Ae.length>0){if(Le&&Ve){let ye=bt(Ae[0]);t.texStorage2D(n.TEXTURE_2D,gt,k,ye.width,ye.height)}for(let ye=0,Pt=Ae.length;ye<Pt;ye++)he=Ae[ye],Le?Xe&&t.texSubImage2D(n.TEXTURE_2D,ye,0,0,ze,Qe,he):t.texImage2D(n.TEXTURE_2D,ye,k,ze,Qe,he);w.generateMipmaps=!1}else if(Le){if(Ve){let ye=bt(pe);t.texStorage2D(n.TEXTURE_2D,gt,k,ye.width,ye.height)}Xe&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ze,Qe,pe)}else t.texImage2D(n.TEXTURE_2D,0,k,ze,Qe,pe);P(w)&&w.mipmapsAutoUpdate===!0&&C(we),Oe.__version=Be.version,w.onUpdate&&w.onUpdate(w)}N.__version=w.version}function Wt(N,w,se){if(w.image.length!==6)return;let we=be(N,w),me=w.source;t.bindTexture(n.TEXTURE_CUBE_MAP,N.__webglTexture,n.TEXTURE0+se);let Be=i.get(me);if(me.version!==Be.__version||we===!0){t.activeTexture(n.TEXTURE0+se);let Oe=Gt.getPrimaries(Gt.workingColorSpace),fe=w.colorSpace===Gs?null:Gt.getPrimaries(w.colorSpace),pe=w.colorSpace===Gs||Oe===fe?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,pe);let ze=w.isCompressedTexture||w.image[0].isCompressedTexture,Qe=w.image[0]&&w.image[0].isDataTexture,k=[];for(let S=0;S<6;S++)!ze&&!Qe?k[S]=A(w.image[S],!0,s.maxCubemapSize):k[S]=Qe?w.image[S].image:w.image[S],k[S]=ft(w,k[S]);let he=k[0],Ae=r.convert(w.format,w.colorSpace),Le=r.convert(w.type),Ve=T(w.internalFormat,Ae,Le,w.normalized,w.colorSpace),Xe=w.isVideoTexture!==!0,gt=Be.__version===void 0||we===!0,ye=me.dataReady,Pt=R(w,he);Te(n.TEXTURE_CUBE_MAP,w);let _;if(w.isDepthTexture){if(Ve=y(w.format===vs,w.type),gt)if(Xe)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,Ve,he.width,he.height);else for(let S=0;S<6;S++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+S,0,Ve,he.width,he.height,0,Ae,Le,null)}else if(ze){Xe&&gt&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Pt,Ve,he.width,he.height);for(let S=0;S<6;S++){_=k[S].mipmaps;for(let E=0;E<_.length;E++){let p=_[E];w.format!==es?Ae!==null?Xe?ye&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+S,E,0,0,p.width,p.height,Ae,p.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+S,E,Ve,p.width,p.height,0,p.data):Et("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Xe?ye&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+S,E,0,0,p.width,p.height,Ae,Le,p.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+S,E,Ve,p.width,p.height,0,Ae,Le,p.data)}}}else{if(_=w.mipmaps,Xe&&gt){_.length>0&&Pt++;let S=bt(k[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Pt,Ve,S.width,S.height)}for(let S=0;S<6;S++)if(Qe){Xe?ye&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+S,0,0,0,k[S].width,k[S].height,Ae,Le,k[S].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+S,0,Ve,k[S].width,k[S].height,0,Ae,Le,k[S].data);for(let E=0;E<_.length;E++){let L=_[E].image[S].image;Xe?ye&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+S,E+1,0,0,L.width,L.height,Ae,Le,L.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+S,E+1,Ve,L.width,L.height,0,Ae,Le,L.data)}}else{Xe?ye&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+S,0,0,0,Ae,Le,k[S]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+S,0,Ve,Ae,Le,k[S]);for(let E=0;E<_.length;E++){let p=_[E];Xe?ye&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+S,E+1,0,0,Ae,Le,p.image[S]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+S,E+1,Ve,Ae,Le,p.image[S])}}}P(w)&&w.mipmapsAutoUpdate===!0&&C(n.TEXTURE_CUBE_MAP),Be.__version=me.version,w.onUpdate&&w.onUpdate(w)}N.__version=w.version}function Lt(N,w,se,we,me,Be){let Oe=r.convert(se.format,se.colorSpace),fe=r.convert(se.type),pe=T(se.internalFormat,Oe,fe,se.normalized,se.colorSpace),ze=i.get(w),Qe=i.get(se);if(Qe.__renderTarget=w,!ze.__hasExternalTextures){let k=Math.max(1,w.width>>Be),he=Math.max(1,w.height>>Be);me===n.TEXTURE_3D||me===n.TEXTURE_2D_ARRAY?t.texImage3D(me,Be,pe,k,he,w.depth,0,Oe,fe,null):t.texImage2D(me,Be,pe,k,he,0,Oe,fe,null)}t.bindFramebuffer(n.FRAMEBUFFER,N),Ge(w)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,we,me,Qe.__webglTexture,0,en(w)):(me===n.TEXTURE_2D||me>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&me<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,we,me,Qe.__webglTexture,Be),t.bindFramebuffer(n.FRAMEBUFFER,null)}function bn(N,w,se){if(n.bindRenderbuffer(n.RENDERBUFFER,N),w.depthBuffer){let we=w.depthTexture,me=we&&we.isDepthTexture?we.type:null,Be=y(w.stencilBuffer,me),Oe=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Ge(w)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,en(w),Be,w.width,w.height):se?n.renderbufferStorageMultisample(n.RENDERBUFFER,en(w),Be,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,Be,w.width,w.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Oe,n.RENDERBUFFER,N)}else{let we=w.textures;for(let me=0;me<we.length;me++){let Be=we[me],Oe=r.convert(Be.format,Be.colorSpace),fe=r.convert(Be.type),pe=T(Be.internalFormat,Oe,fe,Be.normalized,Be.colorSpace);Ge(w)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,en(w),pe,w.width,w.height):se?n.renderbufferStorageMultisample(n.RENDERBUFFER,en(w),pe,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,pe,w.width,w.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Sn(N,w,se){let we=w.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,N),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let me=i.get(w.depthTexture);me.__renderTarget=w;let Be=we?w.depthTexture.image[0]:w.depthTexture.image;(!me.__webglTexture||Be.width!==w.width||Be.height!==w.height)&&(Be.width=w.width,Be.height=w.height,w.depthTexture.needsUpdate=!0),we?Fe(w.depthTexture,0):ue(w.depthTexture,0);let Oe=me.__webglTexture,fe=en(w),pe=we?n.TEXTURE_CUBE_MAP_POSITIVE_X+se:n.TEXTURE_2D,ze=w.depthTexture.format===vs?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(w.depthTexture.format===ds)Ge(w)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ze,pe,Oe,0,fe):n.framebufferTexture2D(n.FRAMEBUFFER,ze,pe,Oe,0);else if(w.depthTexture.format===vs)Ge(w)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ze,pe,Oe,0,fe):n.framebufferTexture2D(n.FRAMEBUFFER,ze,pe,Oe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function An(N){let w=i.get(N),se=N.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==N.depthTexture){let we=N.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),we){let me=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,we.removeEventListener("dispose",me)};we.addEventListener("dispose",me),w.__depthDisposeCallback=me}w.__boundDepthTexture=we}if(N.depthTexture&&!w.__autoAllocateDepthBuffer)if(se)for(let we=0;we<6;we++)Sn(w.__webglFramebuffer[we],N,we);else N.texture.mipmaps.length>0?Sn(w.__webglFramebuffer[0],N,0):Sn(w.__webglFramebuffer,N,0);else if(se){w.__webglDepthbuffer=[];for(let we=0;we<6;we++)if(t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[we]),w.__webglDepthbuffer[we]===void 0)w.__webglDepthbuffer[we]=n.createRenderbuffer(),bn(w.__webglDepthbuffer[we],N,!1);else{let me=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Be=w.__webglDepthbuffer[we];n.bindRenderbuffer(n.RENDERBUFFER,Be),n.framebufferRenderbuffer(n.FRAMEBUFFER,me,n.RENDERBUFFER,Be)}}else if(N.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=n.createRenderbuffer(),bn(w.__webglDepthbuffer,N,!1);else{let me=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Be=w.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Be),n.framebufferRenderbuffer(n.FRAMEBUFFER,me,n.RENDERBUFFER,Be)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Dn(N,w,se){let we=i.get(N);w!==void 0&&Lt(we.__webglFramebuffer,N,N.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),se!==void 0&&An(N)}function Nn(N){let w=N.texture,se=i.get(N),we=i.get(w);N.addEventListener("dispose",X),W(N);let me=N.textures,Be=N.isWebGLCubeRenderTarget===!0,Oe=me.length>1;if(Oe||(we.__webglTexture===void 0&&(we.__webglTexture=n.createTexture()),we.__version=w.version,a.memory.textures++),Be){se.__webglFramebuffer=[];for(let fe=0;fe<6;fe++)if(w.mipmaps.length>0){se.__webglFramebuffer[fe]=[];for(let pe=0;pe<w.mipmaps.length;pe++)se.__webglFramebuffer[fe][pe]=n.createFramebuffer()}else se.__webglFramebuffer[fe]=n.createFramebuffer()}else{if(w.mipmaps.length>0){se.__webglFramebuffer=[];for(let fe=0;fe<w.mipmaps.length;fe++)se.__webglFramebuffer[fe]=n.createFramebuffer()}else se.__webglFramebuffer=n.createFramebuffer();if(Oe)for(let fe=0,pe=me.length;fe<pe;fe++){let ze=i.get(me[fe]);ze.__webglTexture===void 0&&(ze.__webglTexture=n.createTexture(),a.memory.textures++)}if(N.samples>0&&Ge(N)===!1){se.__webglMultisampledFramebuffer=n.createFramebuffer(),se.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,se.__webglMultisampledFramebuffer);for(let fe=0;fe<me.length;fe++){let pe=me[fe];se.__webglColorRenderbuffer[fe]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,se.__webglColorRenderbuffer[fe]);let ze=r.convert(pe.format,pe.colorSpace),Qe=r.convert(pe.type),k=T(pe.internalFormat,ze,Qe,pe.normalized,pe.colorSpace,N.isXRRenderTarget===!0),he=en(N);n.renderbufferStorageMultisample(n.RENDERBUFFER,he,k,N.width,N.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+fe,n.RENDERBUFFER,se.__webglColorRenderbuffer[fe])}n.bindRenderbuffer(n.RENDERBUFFER,null),N.depthBuffer&&(se.__webglDepthRenderbuffer=n.createRenderbuffer(),bn(se.__webglDepthRenderbuffer,N,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Be){t.bindTexture(n.TEXTURE_CUBE_MAP,we.__webglTexture),Te(n.TEXTURE_CUBE_MAP,w);for(let fe=0;fe<6;fe++)if(w.mipmaps.length>0)for(let pe=0;pe<w.mipmaps.length;pe++)Lt(se.__webglFramebuffer[fe][pe],N,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,pe);else Lt(se.__webglFramebuffer[fe],N,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0);P(w)?C(n.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}else if(Oe){for(let fe=0,pe=me.length;fe<pe;fe++){let ze=me[fe],Qe=i.get(ze),k=n.TEXTURE_2D;(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(k=N.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(k,Qe.__webglTexture),Te(k,ze),Lt(se.__webglFramebuffer,N,ze,n.COLOR_ATTACHMENT0+fe,k,0),P(ze)&&C(k)}t.unbindTexture()}else{let fe=n.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(fe=N.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(fe,we.__webglTexture),Te(fe,w),w.mipmaps.length>0)for(let pe=0;pe<w.mipmaps.length;pe++)Lt(se.__webglFramebuffer[pe],N,w,n.COLOR_ATTACHMENT0,fe,pe);else Lt(se.__webglFramebuffer,N,w,n.COLOR_ATTACHMENT0,fe,0);P(w)?C(fe):w.mipmaps.length>0&&n.texParameteri(fe,n.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}N.depthBuffer&&An(N)}function J(N){let w=N.textures;for(let se=0,we=w.length;se<we;se++){let me=w[se];if(P(me)&&me.mipmapsAutoUpdate===!0){let Be=D(N),Oe=i.get(me).__webglTexture;t.bindTexture(Be,Oe),C(Be),t.unbindTexture()}}}let Cn=[];function Jt(N){if(N.samples>0){if(Ge(N)===!1){let w=N.textures,se=N.width,we=N.height,me=n.COLOR_BUFFER_BIT,Be=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Oe=i.get(N),fe=w.length>1;if(fe)for(let ze=0;ze<w.length;ze++)t.bindFramebuffer(n.FRAMEBUFFER,Oe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ze,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Oe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ze,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Oe.__webglMultisampledFramebuffer),N.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Oe.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Oe.__webglFramebuffer);for(let ze=0;ze<w.length;ze++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(me|=n.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(me|=n.STENCIL_BUFFER_BIT)),fe){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Oe.__webglColorRenderbuffer[ze]);let Qe=i.get(w[ze]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Qe,0)}n.blitFramebuffer(0,0,se,we,0,0,se,we,me,n.NEAREST),o===!0&&(Cn.length=0,Cn.push(n.COLOR_ATTACHMENT0+ze),N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&Cn.push(Be),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Cn))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),fe)for(let ze=0;ze<w.length;ze++){t.bindFramebuffer(n.FRAMEBUFFER,Oe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ze,n.RENDERBUFFER,Oe.__webglColorRenderbuffer[ze]);let Qe=i.get(w[ze]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Oe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ze,n.TEXTURE_2D,Qe,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Oe.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&o){let w=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[w])}}}function en(N){return Math.min(s.maxSamples,N.samples)}function Ge(N){let w=i.get(N);return N.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Fn(N){let w=a.render.frame;u.get(N)!==w&&(u.set(N,w),N.update())}function ft(N,w){let se=N.colorSpace,we=N.format,me=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||se!==po&&se!==Gs&&(Gt.getTransfer(se)===Kt?(we!==es||me!==ui)&&Et("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):At("WebGLTextures: Unsupported texture color space:",se)),w}function bt(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(c.width=N.naturalWidth||N.width,c.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(c.width=N.displayWidth,c.height=N.displayHeight):(c.width=N.width,c.height=N.height),c}this.allocateTextureUnit=He,this.resetTextureUnits=oe,this.getTextureUnits=xe,this.setTextureUnits=ve,this.setTexture2D=ue,this.setTexture2DArray=Re,this.setTexture3D=Pe,this.setTextureCube=Fe,this.rebindTextures=Dn,this.setupRenderTarget=Nn,this.updateRenderTargetMipmap=J,this.updateMultisampleRenderTarget=Jt,this.setupDepthRenderbuffer=An,this.setupFrameBufferTexture=Lt,this.useMultisampledRTT=Ge,this.dispose=j}function CM(n,e){function t(i,s=Gs){let r,a=Gt.getTransfer(s);if(i===ui)return n.UNSIGNED_BYTE;if(i===$c)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Kc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===yd)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Md)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===vd)return n.BYTE;if(i===_d)return n.SHORT;if(i===Ca)return n.UNSIGNED_SHORT;if(i===Jc)return n.INT;if(i===Ki)return n.UNSIGNED_INT;if(i===ni)return n.FLOAT;if(i===Qi)return n.HALF_FLOAT;if(i===bd)return n.ALPHA;if(i===Sd)return n.RGB;if(i===es)return n.RGBA;if(i===ds)return n.DEPTH_COMPONENT;if(i===vs)return n.DEPTH_STENCIL;if(i===Qc)return n.RED;if(i===eu)return n.RED_INTEGER;if(i===pr)return n.RG;if(i===tu)return n.RG_INTEGER;if(i===nu)return n.RGBA_INTEGER;if(i===Bo||i===Oo||i===zo||i===ko)if(a===Kt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Bo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Oo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===zo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ko)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Bo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Oo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===zo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ko)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===iu||i===su||i===ru||i===au)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===iu)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===su)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===ru)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===au)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===ou||i===lu||i===cu||i===uu||i===hu||i===Go||i===du)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===ou||i===lu)return a===Kt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===cu)return a===Kt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===uu)return r.COMPRESSED_R11_EAC;if(i===hu)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Go)return r.COMPRESSED_RG11_EAC;if(i===du)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===fu||i===pu||i===mu||i===gu||i===xu||i===vu||i===_u||i===yu||i===Mu||i===bu||i===Su||i===Au||i===Eu||i===Tu)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===fu)return a===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===pu)return a===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===mu)return a===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===gu)return a===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===xu)return a===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===vu)return a===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===_u)return a===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===yu)return a===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Mu)return a===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===bu)return a===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Su)return a===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Au)return a===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Eu)return a===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Tu)return a===Kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===wu||i===Cu||i===Fu)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===wu)return a===Kt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Cu)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Fu)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Ru||i===Iu||i===Vo||i===Pu)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Ru)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Iu)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Vo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Pu)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Wr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var FM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,RM=`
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

}`,Zd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Eo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new ci({vertexShader:FM,fragmentShader:RM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ht(new Or(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Jd=class extends fs{constructor(e,t){super();let i=this,s=null,r=1,a=null,l="local-floor",o=1,c=null,u=null,f=null,d=null,g=null,m=null,M=typeof XRWebGLBinding<"u",x=new Zd,v={},A=t.getContextAttributes(),P=null,C=null,D=[],T=[],y=new tt,R=null,W=null,F=new Wn;F.viewport=new sn;let V=new Wn;V.viewport=new sn;let X=[F,V],G=new jc,Q=null,j=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let ue=D[q];return ue===void 0&&(ue=new ba,D[q]=ue),ue.getTargetRaySpace()},this.getControllerGrip=function(q){let ue=D[q];return ue===void 0&&(ue=new ba,D[q]=ue),ue.getGripSpace()},this.getHand=function(q){let ue=D[q];return ue===void 0&&(ue=new ba,D[q]=ue),ue.getHandSpace()};function ce(q){let ue=T.indexOf(q.inputSource);if(ue===-1)return;let Re=D[ue];Re!==void 0&&(Re.update(q.inputSource,q.frame,c||a),Re.dispatchEvent({type:q.type,data:q.inputSource}))}function K(){s.removeEventListener("select",ce),s.removeEventListener("selectstart",ce),s.removeEventListener("selectend",ce),s.removeEventListener("squeeze",ce),s.removeEventListener("squeezestart",ce),s.removeEventListener("squeezeend",ce),s.removeEventListener("end",K),s.removeEventListener("inputsourceschange",ee);for(let q=0;q<D.length;q++){let ue=T[q];ue!==null&&(T[q]=null,D[q].disconnect(ue))}Q=null,j=null,x.reset();for(let q in v)delete v[q];if(e.setRenderTarget(P),g=null,d=null,f=null,s=null,C=null,He.stop(),i.isPresenting=!1,e.setPixelRatio(R),e.setSize(y.width,y.height,!1),W!==null){let q=W.camera;q.fov=W.fov,q.zoom=W.zoom,q.updateProjectionMatrix(),W=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,i.isPresenting===!0&&Et("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){l=q,i.isPresenting===!0&&Et("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return d!==null?d:g},this.getBinding=function(){return f===null&&M&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(q){if(s=q,s!==null){if(P=e.getRenderTarget(),s.addEventListener("select",ce),s.addEventListener("selectstart",ce),s.addEventListener("selectend",ce),s.addEventListener("squeeze",ce),s.addEventListener("squeezestart",ce),s.addEventListener("squeezeend",ce),s.addEventListener("end",K),s.addEventListener("inputsourceschange",ee),A.xrCompatible!==!0&&await t.makeXRCompatible(),R=e.getPixelRatio(),e.getSize(y),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let Re=null,Pe=null,Fe=null;A.depth&&(Fe=A.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Re=A.stencil?vs:ds,Pe=A.stencil?Wr:Ki);let at={colorFormat:t.RGBA8,depthFormat:Fe,scaleFactor:r};f=this.getBinding(),d=f.createProjectionLayer(at),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),C=new _i(d.textureWidth,d.textureHeight,{format:es,type:ui,depthTexture:new Us(d.textureWidth,d.textureHeight,Pe,void 0,void 0,void 0,void 0,void 0,void 0,Re),stencilBuffer:A.stencil,colorSpace:e.outputColorSpace,samples:A.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Re={antialias:A.antialias,alpha:!0,depth:A.depth,stencil:A.stencil,framebufferScaleFactor:r};g=new XRWebGLLayer(s,t,Re),s.updateRenderState({baseLayer:g}),e.setPixelRatio(1),e.setSize(g.framebufferWidth,g.framebufferHeight,!1),C=new _i(g.framebufferWidth,g.framebufferHeight,{format:es,type:ui,colorSpace:e.outputColorSpace,stencilBuffer:A.stencil,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1,storeMultisampledDepthBuffer:g.ignoreDepthValues===!1,storeMultisampledStencilBuffer:g.ignoreDepthValues===!1})}C.isXRRenderTarget=!0,this.setFoveation(o),c=null,a=await s.requestReferenceSpace(l),He.setContext(s),He.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function ee(q){for(let ue=0;ue<q.removed.length;ue++){let Re=q.removed[ue],Pe=T.indexOf(Re);Pe>=0&&(T[Pe]=null,D[Pe].disconnect(Re))}for(let ue=0;ue<q.added.length;ue++){let Re=q.added[ue],Pe=T.indexOf(Re);if(Pe===-1){for(let at=0;at<D.length;at++)if(at>=T.length){T.push(Re),Pe=at;break}else if(T[at]===null){T[at]=Re,Pe=at;break}if(Pe===-1)break}let Fe=D[Pe];Fe&&Fe.connect(Re)}}function te(q,ue){ue===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(ue.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(s===null)return;let ue=q.near,Re=q.far;x.texture!==null&&(x.depthNear>0&&(ue=x.depthNear),x.depthFar>0&&(Re=x.depthFar)),G.near=V.near=F.near=ue,G.far=V.far=F.far=Re,(Q!==G.near||j!==G.far)&&(s.updateRenderState({depthNear:G.near,depthFar:G.far}),Q=G.near,j=G.far),G.layers.mask=q.layers.mask|6,F.layers.mask=G.layers.mask&-5,V.layers.mask=G.layers.mask&-3;let Pe=q.parent,Fe=G.cameras;te(G,Pe);for(let at=0;at<Fe.length;at++)te(Fe[at],Pe);G.projectionMatrix.copy(F.projectionMatrix),G.projectionMatrixInverse.copy(F.projectionMatrixInverse),W===null&&q.isPerspectiveCamera&&(W={camera:q,fov:q.fov,zoom:q.zoom}),oe(q,G,Pe)};function oe(q,ue,Re){Re===null?q.matrix.copy(ue.matrixWorld):(q.matrix.copy(Re.matrixWorld),q.matrix.invert(),q.matrix.multiply(ue.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(ue.projectionMatrix),q.projectionMatrixInverse.copy(ue.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=yc*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return G},this.getFoveation=function(){if(!(d===null&&g===null))return o},this.setFoveation=function(q){o=q,d!==null&&(d.fixedFoveation=q),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=q)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(G)},this.getCameraTexture=function(q){return v[q]};let xe=null;function ve(q,ue){if(u=ue.getViewerPose(c||a),m=ue,u!==null){let Re=u.views;g!==null&&(e.setRenderTargetFramebuffer(C,g.framebuffer),e.setRenderTarget(C));let Pe=!1;Re.length!==G.cameras.length&&(G.cameras.length=0,Pe=!0);for(let le=0;le<Re.length;le++){let Te=Re[le],be=null;if(g!==null)be=g.getViewport(Te);else{let ot=f.getViewSubImage(d,Te);be=ot.viewport,le===0&&(e.setRenderTargetTextures(C,ot.colorTexture,ot.depthStencilTexture),e.setRenderTarget(C))}let ge=X[le];ge===void 0&&(ge=new Wn,ge.layers.enable(le),ge.viewport=new sn,X[le]=ge),ge.matrix.fromArray(Te.transform.matrix),ge.matrix.decompose(ge.position,ge.quaternion,ge.scale),ge.projectionMatrix.fromArray(Te.projectionMatrix),ge.projectionMatrixInverse.copy(ge.projectionMatrix).invert(),ge.viewport.set(be.x,be.y,be.width,be.height),le===0&&(G.matrix.copy(ge.matrix),G.matrix.decompose(G.position,G.quaternion,G.scale)),Pe===!0&&G.cameras.push(ge)}let Fe=s.enabledFeatures;if(Fe&&Fe.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&M){f=i.getBinding();let le=f.getDepthInformation(Re[0]);le&&le.isValid&&le.texture&&x.init(le,s.renderState)}if(Fe&&Fe.includes("camera-access")&&M){e.state.unbindTexture(),f=i.getBinding();for(let le=0;le<Re.length;le++){let Te=Re[le].camera;if(Te){let be=v[Te];be||(be=new Eo,v[Te]=be);let ge=f.getCameraImage(Te);be.sourceTexture=ge}}}}for(let Re=0;Re<D.length;Re++){let Pe=T[Re],Fe=D[Re];Pe!==null&&Fe!==void 0&&Fe.update(Pe,ue,c||a)}xe&&xe(q,ue),ue.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ue}),m=null}let He=new c0;He.setAnimationLoop(ve),this.setAnimationLoop=function(q){xe=q},this.dispose=function(){}}},IM=new Yt,_0=new Ct;_0.set(-1,0,0,0,1,0,0,0,1);function PM(n,e){function t(x,v){x.matrixAutoUpdate===!0&&x.updateMatrix(),v.value.copy(x.matrix)}function i(x,v){v.color.getRGB(x.fogColor.value,Id(n)),v.isFog?(x.fogNear.value=v.near,x.fogFar.value=v.far):v.isFogExp2&&(x.fogDensity.value=v.density)}function s(x,v,A,P,C){v.isNodeMaterial?v.uniformsNeedUpdate=!1:v.isMeshBasicMaterial?r(x,v):v.isMeshLambertMaterial?(r(x,v),v.envMap&&(x.envMapIntensity.value=v.envMapIntensity)):v.isMeshToonMaterial?(r(x,v),f(x,v)):v.isMeshPhongMaterial?(r(x,v),u(x,v),v.envMap&&(x.envMapIntensity.value=v.envMapIntensity)):v.isMeshStandardMaterial?(r(x,v),d(x,v),v.isMeshPhysicalMaterial&&g(x,v,C)):v.isMeshMatcapMaterial?(r(x,v),m(x,v)):v.isMeshDepthMaterial?r(x,v):v.isMeshDistanceMaterial?(r(x,v),M(x,v)):v.isMeshNormalMaterial?r(x,v):v.isLineBasicMaterial?(a(x,v),v.isLineDashedMaterial&&l(x,v)):v.isPointsMaterial?o(x,v,A,P):v.isSpriteMaterial?c(x,v):v.isShadowMaterial?(x.color.value.copy(v.color),x.opacity.value=v.opacity):v.isShaderMaterial&&(v.uniformsNeedUpdate=!1)}function r(x,v){x.opacity.value=v.opacity,v.color&&x.diffuse.value.copy(v.color),v.emissive&&x.emissive.value.copy(v.emissive).multiplyScalar(v.emissiveIntensity),v.map&&(x.map.value=v.map,t(v.map,x.mapTransform)),v.alphaMap&&(x.alphaMap.value=v.alphaMap,t(v.alphaMap,x.alphaMapTransform)),v.bumpMap&&(x.bumpMap.value=v.bumpMap,t(v.bumpMap,x.bumpMapTransform),x.bumpScale.value=v.bumpScale,v.side===Xn&&(x.bumpScale.value*=-1)),v.normalMap&&(x.normalMap.value=v.normalMap,t(v.normalMap,x.normalMapTransform),x.normalScale.value.copy(v.normalScale),v.side===Xn&&x.normalScale.value.negate()),v.displacementMap&&(x.displacementMap.value=v.displacementMap,t(v.displacementMap,x.displacementMapTransform),x.displacementScale.value=v.displacementScale,x.displacementBias.value=v.displacementBias),v.emissiveMap&&(x.emissiveMap.value=v.emissiveMap,t(v.emissiveMap,x.emissiveMapTransform)),v.specularMap&&(x.specularMap.value=v.specularMap,t(v.specularMap,x.specularMapTransform)),v.alphaTest>0&&(x.alphaTest.value=v.alphaTest);let A=e.get(v),P=A.envMap,C=A.envMapRotation;P&&(x.envMap.value=P,x.envMapRotation.value.setFromMatrix4(IM.makeRotationFromEuler(C)).transpose(),P.isCubeTexture&&P.isRenderTargetTexture===!1&&x.envMapRotation.value.premultiply(_0),x.reflectivity.value=v.reflectivity,x.ior.value=v.ior,x.refractionRatio.value=v.refractionRatio),v.lightMap&&(x.lightMap.value=v.lightMap,x.lightMapIntensity.value=v.lightMapIntensity,t(v.lightMap,x.lightMapTransform)),v.aoMap&&(x.aoMap.value=v.aoMap,x.aoMapIntensity.value=v.aoMapIntensity,t(v.aoMap,x.aoMapTransform))}function a(x,v){x.diffuse.value.copy(v.color),x.opacity.value=v.opacity,v.map&&(x.map.value=v.map,t(v.map,x.mapTransform))}function l(x,v){x.dashSize.value=v.dashSize,x.totalSize.value=v.dashSize+v.gapSize,x.scale.value=v.scale}function o(x,v,A,P){x.diffuse.value.copy(v.color),x.opacity.value=v.opacity,x.size.value=v.size*A,x.scale.value=P*.5,v.map&&(x.map.value=v.map,t(v.map,x.uvTransform)),v.alphaMap&&(x.alphaMap.value=v.alphaMap,t(v.alphaMap,x.alphaMapTransform)),v.alphaTest>0&&(x.alphaTest.value=v.alphaTest)}function c(x,v){x.diffuse.value.copy(v.color),x.opacity.value=v.opacity,x.rotation.value=v.rotation,v.map&&(x.map.value=v.map,t(v.map,x.mapTransform)),v.alphaMap&&(x.alphaMap.value=v.alphaMap,t(v.alphaMap,x.alphaMapTransform)),v.alphaTest>0&&(x.alphaTest.value=v.alphaTest)}function u(x,v){x.specular.value.copy(v.specular),x.shininess.value=Math.max(v.shininess,1e-4)}function f(x,v){v.gradientMap&&(x.gradientMap.value=v.gradientMap)}function d(x,v){x.metalness.value=v.metalness,v.metalnessMap&&(x.metalnessMap.value=v.metalnessMap,t(v.metalnessMap,x.metalnessMapTransform)),x.roughness.value=v.roughness,v.roughnessMap&&(x.roughnessMap.value=v.roughnessMap,t(v.roughnessMap,x.roughnessMapTransform)),v.envMap&&(x.envMapIntensity.value=v.envMapIntensity)}function g(x,v,A){x.ior.value=v.ior,v.diffuseRoughness>0&&(x.diffuseRoughness.value=v.diffuseRoughness,v.diffuseRoughnessMap&&(x.diffuseRoughnessMap.value=v.diffuseRoughnessMap,t(v.diffuseRoughnessMap,x.diffuseRoughnessMapTransform))),v.sheen>0&&(x.sheenColor.value.copy(v.sheenColor).multiplyScalar(v.sheen),x.sheenRoughness.value=v.sheenRoughness,v.sheenColorMap&&(x.sheenColorMap.value=v.sheenColorMap,t(v.sheenColorMap,x.sheenColorMapTransform)),v.sheenRoughnessMap&&(x.sheenRoughnessMap.value=v.sheenRoughnessMap,t(v.sheenRoughnessMap,x.sheenRoughnessMapTransform))),v.clearcoat>0&&(x.clearcoat.value=v.clearcoat,x.clearcoatRoughness.value=v.clearcoatRoughness,v.clearcoatMap&&(x.clearcoatMap.value=v.clearcoatMap,t(v.clearcoatMap,x.clearcoatMapTransform)),v.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=v.clearcoatRoughnessMap,t(v.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),v.clearcoatNormalMap&&(x.clearcoatNormalMap.value=v.clearcoatNormalMap,t(v.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(v.clearcoatNormalScale),v.side===Xn&&x.clearcoatNormalScale.value.negate())),v.dispersion>0&&(x.dispersion.value=v.dispersion),v.retroreflectivity>0&&(x.retroreflectivity.value=v.retroreflectivity),v.iridescence>0&&(x.iridescence.value=v.iridescence,x.iridescenceIOR.value=v.iridescenceIOR,x.iridescenceThicknessMinimum.value=v.iridescenceThicknessMinimum,x.iridescenceThicknessMaximum.value=v.iridescenceThicknessMaximum,v.iridescenceMap&&(x.iridescenceMap.value=v.iridescenceMap,t(v.iridescenceMap,x.iridescenceMapTransform)),v.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=v.iridescenceThicknessMap,t(v.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),v.transmission>0&&(x.transmission.value=v.transmission,x.transmissionSamplerMap.value=A.texture,x.transmissionSamplerSize.value.set(A.width,A.height),v.transmissionMap&&(x.transmissionMap.value=v.transmissionMap,t(v.transmissionMap,x.transmissionMapTransform)),x.thickness.value=v.thickness,v.thicknessMap&&(x.thicknessMap.value=v.thicknessMap,t(v.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=v.attenuationDistance,x.attenuationColor.value.copy(v.attenuationColor)),v.anisotropy>0&&(x.anisotropyVector.value.set(v.anisotropy*Math.cos(v.anisotropyRotation),v.anisotropy*Math.sin(v.anisotropyRotation)),v.anisotropyMap&&(x.anisotropyMap.value=v.anisotropyMap,t(v.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=v.specularIntensity,x.specularColor.value.copy(v.specularColor),v.specularColorMap&&(x.specularColorMap.value=v.specularColorMap,t(v.specularColorMap,x.specularColorMapTransform)),v.specularIntensityMap&&(x.specularIntensityMap.value=v.specularIntensityMap,t(v.specularIntensityMap,x.specularIntensityMapTransform))}function m(x,v){v.matcap&&(x.matcap.value=v.matcap)}function M(x,v){let A=e.get(v).light;x.referencePosition.value.setFromMatrixPosition(A.matrixWorld),x.nearDistance.value=A.shadow.camera.near,x.farDistance.value=A.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function LM(n,e,t,i){let s={},r={};function a(A,P){let C=P.program;i.uniformBlockBinding(A,C,s[A.id])}function l(A,P){let C=s[A.id];C===void 0&&(m(A),C=o(A),s[A.id]=C,A.addEventListener("dispose",x));let D=P.program;i.updateUBOMapping(A,D);let T=e.render.frame;r[A.id]!==T&&(c(A),r[A.id]=T)}function o(A){let P=n.createBuffer(),C=A.__size,D=A.usage;return n.bindBuffer(n.UNIFORM_BUFFER,P),n.bufferData(n.UNIFORM_BUFFER,C,D),n.bindBuffer(n.UNIFORM_BUFFER,null),P}function c(A){let P=s[A.id],C=A.uniforms,D=A.__cache;n.bindBuffer(n.UNIFORM_BUFFER,P);for(let T=0,y=C.length;T<y;T++){let R=C[T];if(Array.isArray(R))for(let W=0,F=R.length;W<F;W++)u(R[W],T,W,D);else u(R,T,0,D)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(A,P,C,D){if(d(A,P,C,D)===!0){let T=A.__offset,y=A.value;if(Array.isArray(y)){let R=0;for(let W=0;W<y.length;W++){let F=y[W],V=M(F,!0);f(F,A.__data,R),R+=V.storage/Float32Array.BYTES_PER_ELEMENT}}else f(y,A.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,T,A.__data)}}function f(A,P,C){typeof A=="number"||typeof A=="boolean"?P[C]=A:A.isMatrix3?(P[C]=A.elements[0],P[C+1]=A.elements[1],P[C+2]=A.elements[2],P[C+3]=0,P[C+4]=A.elements[3],P[C+5]=A.elements[4],P[C+6]=A.elements[5],P[C+7]=0,P[C+8]=A.elements[6],P[C+9]=A.elements[7],P[C+10]=A.elements[8],P[C+11]=0):ArrayBuffer.isView(A)?P.set(A.subarray(0,P.length-C),C):A.toArray(P,C)}function d(A,P,C,D){let T=A.value,y=P+"_"+C;if(Array.isArray(T)){D[y]===void 0&&(D[y]=[]);let R=D[y],W=!1;for(let F=0;F<T.length;F++)g(T[F],R,F)===!0&&(W=!0);return W}return g(T,D,y)}function g(A,P,C){if(P[C]===void 0)return typeof A=="number"||typeof A=="boolean"?P[C]=A:ArrayBuffer.isView(A)?P[C]=A.slice():P[C]=A.clone(),!0;{let D=P[C];if(typeof A=="number"||typeof A=="boolean"){if(D!==A)return P[C]=A,!0}else{if(ArrayBuffer.isView(A))return!0;if(D.equals(A)===!1)return D.copy(A),!0}}return!1}function m(A){let P=A.uniforms,C=0,D=16;for(let y=0,R=P.length;y<R;y++){let W=Array.isArray(P[y])?P[y]:[P[y]];for(let F=0,V=W.length;F<V;F++){let X=W[F],G=Array.isArray(X.value)?X.value:[X.value],Q=Array.isArray(P[y])||Array.isArray(X.value),j=C;for(let K=0,ee=G.length;K<ee;K++){let te=G[K],oe=M(te,Q),xe=C%D,ve=xe%oe.boundary,He=xe+ve;C+=ve,He!==0&&D-He<oe.storage&&(C+=D-He),K===0&&(j=C),C+=oe.storage}let ce=X.type==="int"?Int32Array:X.type==="uint"?Uint32Array:Float32Array;X.__data=new ce((C-j)/Float32Array.BYTES_PER_ELEMENT),X.__offset=j}}let T=C%D;return T>0&&(C+=D-T),A.__size=C,A.__cache={},this}function M(A,P){let C={boundary:0,storage:0};return typeof A=="number"||typeof A=="boolean"?(C.boundary=4,C.storage=4):A.isVector2?(C.boundary=8,C.storage=8):A.isVector3||A.isColor?(C.boundary=16,C.storage=12):A.isVector4?(C.boundary=16,C.storage=16):A.isMatrix3?(C.boundary=16,C.storage=48):A.isMatrix4?(C.boundary=16,C.storage=64):A.isTexture?Et("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(A)?(C.boundary=16,C.storage=A.byteLength):Et("WebGLRenderer: Unsupported uniform value type.",A),P===!0&&(C.boundary=16,C.storage=Math.ceil(C.storage/16)*16),C}function x(A){let P=A.target;P.removeEventListener("dispose",x),n.deleteBuffer(s[P.id]),delete s[P.id],delete r[P.id]}function v(){for(let A in s)n.deleteBuffer(s[A]);s={},r={}}return{bind:a,update:l,dispose:v}}var DM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),_s=null;function NM(){return _s===null&&(_s=new Mo(DM,16,16,pr,Qi),_s.name="DFG_LUT",_s.minFilter=ei,_s.magFilter=ei,_s.wrapS=cs,_s.wrapT=cs,_s.generateMipmaps=!1,_s.needsUpdate=!0),_s}var Ia=class{constructor(e={}){let{canvas:t=Dm(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:l=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:d=!1,outputBufferType:g=ui}=e;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=a;let M=g,x=new Set([nu,tu,eu]),v=new Set([ui,Ki,Ca,Wr,$c,Kc]),A=new Uint32Array(4),P=new Int32Array(4),C={textures:[],min:[],max:[],resolution:[],intensity:[]},D=null,T=null,y=[],R=[],W=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=xs,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let F=this,V=!1,X=null,G=null,Q=null,j=null;this._outputColorSpace=vi;let ce=0,K=0,ee=null,te=-1,oe=null,xe=new sn,ve=new sn,He=null,q=new ct(0),ue=0,Re=t.width,Pe=t.height,Fe=1,at=null,ie=null,le=new sn(0,0,Re,Pe),Te=new sn(0,0,Re,Pe),be=!1,ge=new sr,ot=new Ac,ut=!1,Wt=!1,Lt=new Yt,bn=new Y,Sn=new sn,An={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Dn=!1;function Nn(){return ee===null?Fe:1}let J=i;function Cn(b,I){return t.getContext(b,I)}let Jt,en,Ge,Fn,ft,bt,N,w,se,we,me,Be,Oe,fe,pe,ze,Qe,k,he,Ae,Le,Ve,Xe;try{let b={alpha:!0,depth:s,stencil:r,antialias:l,premultipliedAlpha:o,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",Pt,!1),t.addEventListener("webglcontextrestored",_,!1),t.addEventListener("webglcontextcreationerror",S,!1),J===null){let I="webgl2";if(J=Cn(I,b),J===null)throw Cn(I)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}gt()}catch(b){throw t.removeEventListener("webglcontextlost",Pt,!1),t.removeEventListener("webglcontextrestored",_,!1),t.removeEventListener("webglcontextcreationerror",S,!1),At("WebGLRenderer: "+b.message),b}function gt(){Jt=new Y_(J),Jt.init(),Le=new CM(J,Jt),en=new N_(J,Jt,e,Le),Ge=new TM(J,Jt),en.reversedDepthBuffer&&d&&Ge.buffers.depth.setReversed(!0),G=J.createFramebuffer(),Q=J.createFramebuffer(),j=J.createFramebuffer(),Fn=new Z_(J),ft=new dM,bt=new wM(J,Jt,Ge,ft,en,Le,Fn),N=new X_(F),w=new qx(J),Ve=new L_(J,w),se=new j_(J,w,Fn,Ve),we=new $_(J,se,w,Ve,Fn),k=new J_(J,en,bt),pe=new U_(ft),me=new hM(F,N,Jt,en,Ve,pe),Be=new PM(F,ft),Oe=new pM,fe=new yM(Jt),Qe=new P_(F,N,Ge,we,m,o),ze=new EM(F,we,en),Xe=new LM(J,Fn,en,Ge),he=new D_(J,Jt,Fn),Ae=new q_(J,Jt,Fn),Fn.programs=me.programs,F.capabilities=en,F.extensions=Jt,F.properties=ft,F.renderLists=Oe,F.shadowMap=ze,F.state=Ge,F.info=Fn}M!==ui&&(W=new Q_(M,t.width,t.height,l,s,r));let ye=new Jd(F,J);this.xr=ye,this.getContext=function(){return J},this.getContextAttributes=function(){return J.getContextAttributes()},this.forceContextLoss=function(){let b=Jt.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=Jt.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return Fe},this.setPixelRatio=function(b){b===void 0||b===Fe||(Fe=b,this.setSize(Re,Pe,!1))},this.getSize=function(b){return b.set(Re,Pe)},this.setSize=function(b,I,U=!0){if(ye.isPresenting){Et("WebGLRenderer: Can't change size while VR device is presenting.");return}Re=b,Pe=I,t.width=Math.floor(b*Fe),t.height=Math.floor(I*Fe),U===!0&&(t.style.width=b+"px",t.style.height=I+"px"),W!==null&&W.setSize(t.width,t.height),this.setViewport(0,0,b,I)},this.getDrawingBufferSize=function(b){return b.set(Re*Fe,Pe*Fe).floor()},this.setDrawingBufferSize=function(b,I,U){Re=b,Pe=I,Fe=U,t.width=Math.floor(b*U),t.height=Math.floor(I*U),W!==null&&W.setSize(t.width,t.height),this.setViewport(0,0,b,I)},this.setEffects=function(b){if(M===ui){At("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(b){for(let I=0;I<b.length;I++)if(b[I].isOutputPass===!0){Et("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}W.setEffects(b||[])},this.getCurrentViewport=function(b){return b.copy(xe)},this.getViewport=function(b){return b.copy(le)},this.setViewport=function(b,I,U,z){b.isVector4?le.set(b.x,b.y,b.z,b.w):le.set(b,I,U,z),Ge.viewport(xe.copy(le).multiplyScalar(Nn()).round())},this.getScissor=function(b){return b.copy(Te)},this.setScissor=function(b,I,U,z){b.isVector4?Te.set(b.x,b.y,b.z,b.w):Te.set(b,I,U,z),Ge.scissor(ve.copy(Te).multiplyScalar(Nn()).round())},this.getScissorTest=function(){return be},this.setScissorTest=function(b){Ge.setScissorTest(be=b)},this.setOpaqueSort=function(b){at=b},this.setTransparentSort=function(b){ie=b},this.getClearColor=function(b){return b.copy(Qe.getClearColor())},this.setClearColor=function(){Qe.setClearColor(...arguments)},this.getClearAlpha=function(){return Qe.getClearAlpha()},this.setClearAlpha=function(){Qe.setClearAlpha(...arguments)},this.clear=function(b=!0,I=!0,U=!0){let z=0;if(b){let B=!1;if(ee!==null){let $=ee.texture.format;B=x.has($)}if(B){let $=ee.texture.type,ae=v.has($),de=Qe.getClearColor(),Me=Qe.getClearAlpha(),Ie=de.r,Ne=de.g,O=de.b;ae?(A[0]=Ie,A[1]=Ne,A[2]=O,A[3]=Me,J.clearBufferuiv(J.COLOR,0,A)):(P[0]=Ie,P[1]=Ne,P[2]=O,P[3]=Me,J.clearBufferiv(J.COLOR,0,P))}else z|=J.COLOR_BUFFER_BIT}I&&(z|=J.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),U&&(z|=J.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z!==0&&J.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(b){b.setRenderer(this),X=b},this.dispose=function(){t.removeEventListener("webglcontextlost",Pt,!1),t.removeEventListener("webglcontextrestored",_,!1),t.removeEventListener("webglcontextcreationerror",S,!1),W!==null&&W.dispose(),Qe.dispose(),Oe.dispose(),fe.dispose(),bt.dispose(),ft.dispose(),N.dispose(),we.dispose(),se.dispose(),Ve.dispose(),Xe.dispose(),me.dispose(),ye.dispose(),ye.removeEventListener("sessionstart",De),ye.removeEventListener("sessionend",it),We.stop()};function Pt(b){b.preventDefault(),Cd("WebGLRenderer: Context Lost."),V=!0}function _(){Cd("WebGLRenderer: Context Restored."),V=!1;let b=Fn.autoReset,I=ze.enabled,U=ze.autoUpdate,z=ze.needsUpdate,B=ze.type;gt(),Fn.autoReset=b,ze.enabled=I,ze.autoUpdate=U,ze.needsUpdate=z,ze.type=B}function S(b){At("WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function E(b){let I=b.target;I.removeEventListener("dispose",E),p(I)}function p(b){L(b),ft.remove(b)}function L(b){let I=ft.get(b).programs;I!==void 0&&(I.forEach(function(U){me.releaseProgram(U)}),(b.isShaderMaterial||b.isNodeMaterial)&&me.releaseShaderCache(b))}this.renderBufferDirect=function(b,I,U,z,B,$){I===null&&(I=An);let ae=B.isMesh&&B.matrixWorld.determinantAffine()<0,de=lt(b,I,U,z,B);Ge.setMaterial(z,ae);let Me=U.index,Ie=1;if(z.wireframe===!0){if(Me=se.getWireframeAttribute(U),Me===void 0)return;Ie=2}let Ne=U.drawRange,O=U.attributes.position,Ce=Ne.start*Ie,qe=(Ne.start+Ne.count)*Ie;$!==null&&(Ce=Math.max(Ce,$.start*Ie),qe=Math.min(qe,($.start+$.count)*Ie)),Me!==null?(Ce=Math.max(Ce,0),qe=Math.min(qe,Me.count)):O!=null&&(Ce=Math.max(Ce,0),qe=Math.min(qe,O.count));let ht=qe-Ce;if(ht<0||ht===1/0)return;Ve.setup(B,z,de,U,Me);let Ke,st=he;if(Me!==null&&(Ke=w.get(Me),st=Ae,st.setIndex(Ke)),B.isMesh)z.wireframe===!0?(Ge.setLineWidth(z.wireframeLinewidth*Nn()),st.setMode(J.LINES)):st.setMode(J.TRIANGLES);else if(B.isLine){let vt=z.linewidth;vt===void 0&&(vt=1),Ge.setLineWidth(vt*Nn()),B.isLineSegments?st.setMode(J.LINES):B.isLineLoop?st.setMode(J.LINE_LOOP):st.setMode(J.LINE_STRIP)}else B.isPoints?st.setMode(J.POINTS):B.isSprite&&st.setMode(J.TRIANGLES);if(B.isBatchedMesh)if(Jt.get("WEBGL_multi_draw"))st.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{let vt=B._multiDrawStarts,ke=B._multiDrawCounts,Rt=B._multiDrawCount,dt=Me?w.get(Me).bytesPerElement:1,$t=ft.get(z).currentProgram.getUniforms();for(let Ot=0;Ot<Rt;Ot++)$t.setValue(J,"_gl_DrawID",Ot),st.render(vt[Ot]/dt,ke[Ot])}else if(B.isInstancedMesh)st.renderInstances(Ce,ht,B.count);else if(U.isInstancedBufferGeometry){let vt=U._maxInstanceCount!==void 0?U._maxInstanceCount:1/0,ke=Math.min(U.instanceCount,vt);st.renderInstances(Ce,ht,ke)}else st.render(Ce,ht)};function ne(b,I,U,z){X!==null&&b.isNodeMaterial&&X.setObject(z,b),ut===!0&&pe.setState(b,U,!1),b.transparent===!0&&b.side===gs&&b.forceSinglePass===!1?(b.side=Xn,b.needsUpdate=!0,mt(b,I,z),b.side=dr,b.needsUpdate=!0,mt(b,I,z),b.side=gs):mt(b,I,z)}this.compile=function(b,I,U=null){U===null&&(U=b),X!==null&&X.renderStart(b,I,U),T=fe.get(U),T.init(I),R.push(T),U.traverseVisible(function(B){B.isLight&&B.layers.test(I.layers)&&(T.pushLight(B),B.castShadow&&T.pushShadow(B))}),b!==U&&b.traverseVisible(function(B){B.isLight&&B.layers.test(I.layers)&&(T.pushLight(B),B.castShadow&&T.pushShadow(B))}),T.setupLights(),X!==null&&X.updateLights(T.state.lightsArray),Wt=this.localClippingEnabled,ut=pe.init(this.clippingPlanes,Wt),ut===!0&&pe.setGlobalState(this.clippingPlanes,I),X!==null&&ze.render(T.state.shadowsArray,U,I);let z=new Set;return b.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;let $=B.material;if($)if(Array.isArray($))for(let ae=0;ae<$.length;ae++){let de=$[ae];ne(de,U,I,B),z.add(de)}else ne($,U,I,B),z.add($)}),T=R.pop(),X!==null&&X.renderEnd(),z},this.compileAsync=function(b,I,U=null){let z=this.compile(b,I,U);return new Promise(B=>{function $(){if(z.forEach(function(ae){let Me=ft.get(ae).currentProgram;(Me===void 0||Me.isReady())&&z.delete(ae)}),z.size===0){B(b);return}setTimeout($,10)}Jt.get("KHR_parallel_shader_compile")!==null?$():setTimeout($,10)})};let re=null;function Se(b){re&&re(b)}function De(){We.stop()}function it(){We.start()}let We=new c0;We.setAnimationLoop(Se),typeof self<"u"&&We.setContext(self),this.setAnimationLoop=function(b){re=b,ye.setAnimationLoop(b),b===null?We.stop():We.start()},ye.addEventListener("sessionstart",De),ye.addEventListener("sessionend",it),this.render=function(b,I){if(I!==void 0&&I.isCamera!==!0){At("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(V===!0)return;X!==null&&X.renderStart(b,I);let U=ye.enabled===!0&&ye.isPresenting===!0,z=W!==null&&(ee===null||U)&&W.begin(F,ee);if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),I.parent===null&&I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),ye.enabled===!0&&ye.isPresenting===!0&&(W===null||W.isCompositing()===!1)&&(ye.cameraAutoUpdate===!0&&ye.updateCamera(I),I=ye.getCamera()),b.isScene===!0&&b.onBeforeRender(F,b,I,ee),T=fe.get(b,R.length),T.init(I),T.state.textureUnits=bt.getTextureUnits(),R.push(T),Lt.multiplyMatrices(I.projectionMatrix,I.matrixWorldInverse),I.isArrayCamera?ot.setFromArrayCamera(I):ge.setFromProjectionMatrix(Lt,Ii,I.reversedDepth),Wt=this.localClippingEnabled,ut=pe.init(this.clippingPlanes,Wt),D=Oe.get(b,y.length),D.init(),y.push(D),this.info.render.frame++,ye.enabled===!0&&ye.isPresenting===!0){let ae=F.xr.getDepthSensingMesh();ae!==null&&kt(ae,I,-1/0,F.sortObjects)}kt(b,I,0,F.sortObjects),D.finish(),X!==null&&X.updateLights(T.state.lightsArray),F.sortObjects===!0&&D.sort(at,ie),Dn=ye.enabled===!1||ye.isPresenting===!1||ye.hasDepthSensing()===!1,Dn&&Qe.addToRenderList(D,b),this.info.autoReset===!0&&this.info.reset(),ut===!0&&pe.beginShadows();let B=T.state.shadowsArray;if(ze.render(B,b,I),ut===!0&&pe.endShadows(),(z&&W.hasRenderPass())===!1){let ae=D.opaque,de=D.transmissive;if(T.setupLights(),I.isArrayCamera){let Me=I.cameras;if(de.length>0)for(let Ie=0,Ne=Me.length;Ie<Ne;Ie++){let O=Me[Ie];yt(ae,de,b,O)}Dn&&Qe.render(b);for(let Ie=0,Ne=Me.length;Ie<Ne;Ie++){let O=Me[Ie];Je(D,b,O,O.viewport)}}else de.length>0&&yt(ae,de,b,I),Dn&&Qe.render(b),Je(D,b,I)}ee!==null&&K===0&&(bt.updateMultisampleRenderTarget(ee),bt.updateRenderTargetMipmap(ee)),z&&W.end(F),b.isScene===!0&&b.onAfterRender(F,b,I),Ve.resetDefaultState(),te=-1,oe=null,R.pop(),R.length>0?(T=R[R.length-1],bt.setTextureUnits(T.state.textureUnits),ut===!0&&pe.setGlobalState(F.clippingPlanes,T.state.camera)):T=null,y.pop(),y.length>0?D=y[y.length-1]:D=null,X!==null&&X.renderEnd()};function kt(b,I,U,z){if(b.visible===!1)return;if(b.layers.test(I.layers)){if(b.isGroup)U=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(I);else if(b.isLight)T.pushLight(b),b.castShadow&&T.pushShadow(b);else if(b.isSprite){let ae=I.isArrayCamera?ot:ge;if(!b.frustumCulled||b.intersectsFrustum(ae)){z&&Sn.setFromMatrixPosition(b.matrixWorld).applyMatrix4(Lt);let de=we.update(b),Me=b.material;Me.visible&&D.push(b,de,Me,U,Sn.z,null,I)}}else if(b.isMesh||b.isLine||b.isPoints){let ae=I.isArrayCamera?ot:ge;if(!b.frustumCulled||b.intersectsFrustum(ae)){let de=we.update(b),Me=b.material;if(z&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Sn.copy(b.boundingSphere.center)):(de.boundingSphere===null&&de.computeBoundingSphere(),Sn.copy(de.boundingSphere.center)),Sn.applyMatrix4(b.matrixWorld).applyMatrix4(Lt)),Array.isArray(Me)){let Ie=de.groups;for(let Ne=0,O=Ie.length;Ne<O;Ne++){let Ce=Ie[Ne],qe=Me[Ce.materialIndex];qe&&qe.visible&&D.push(b,de,qe,U,Sn.z,Ce,I)}}else Me.visible&&D.push(b,de,Me,U,Sn.z,null,I)}}}let $=b.children;for(let ae=0,de=$.length;ae<de;ae++)kt($[ae],I,U,z)}function Je(b,I,U,z){let{opaque:B,transmissive:$,transparent:ae}=b;T.setupLightsView(U),ut===!0&&pe.setGlobalState(F.clippingPlanes,U),z&&Ge.viewport(xe.copy(z)),B.length>0&&xt(B,I,U),$.length>0&&xt($,I,U),ae.length>0&&xt(ae,I,U),Ge.buffers.depth.setTest(!0),Ge.buffers.depth.setMask(!0),Ge.buffers.color.setMask(!0),Ge.setPolygonOffset(!1)}function yt(b,I,U,z){if((U.isScene===!0?U.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[z.id]===void 0){let Ce=Jt.has("EXT_color_buffer_half_float")||Jt.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[z.id]=new _i(1,1,{generateMipmaps:!0,type:Ce?Qi:ui,minFilter:Hr,samples:Math.max(4,en.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Gt.workingColorSpace})}let $=T.state.transmissionRenderTarget[z.id],ae=z.viewport||xe;$.setSize(ae.z*F.transmissionResolutionScale,ae.w*F.transmissionResolutionScale);let de=F.getRenderTarget(),Me=F.getActiveCubeFace(),Ie=F.getActiveMipmapLevel();F.setRenderTarget($),F.getClearColor(q),ue=F.getClearAlpha(),ue<1&&F.setClearColor(16777215,.5),F.clear(),Dn&&Qe.render(U);let Ne=F.toneMapping;F.toneMapping=xs;let O=z.viewport;if(z.viewport!==void 0&&(z.viewport=void 0),T.setupLightsView(z),ut===!0&&pe.setGlobalState(F.clippingPlanes,z),xt(b,U,z),bt.updateMultisampleRenderTarget($),bt.updateRenderTargetMipmap($),Jt.has("WEBGL_multisampled_render_to_texture")===!1){let Ce=!1;for(let qe=0,ht=I.length;qe<ht;qe++){let Ke=I[qe],{object:st,geometry:vt,material:ke,group:Rt}=Ke;if(ke.side===gs&&st.layers.test(z.layers)){let dt=ke.side;ke.side=Xn,ke.needsUpdate=!0,Ft(st,U,z,vt,ke,Rt),ke.side=dt,ke.needsUpdate=!0,Ce=!0}}Ce===!0&&(bt.updateMultisampleRenderTarget($),bt.updateRenderTargetMipmap($))}F.setRenderTarget(de,Me,Ie),F.setClearColor(q,ue),O!==void 0&&(z.viewport=O),F.toneMapping=Ne}function xt(b,I,U){let z=I.isScene===!0?I.overrideMaterial:null;for(let B=0,$=b.length;B<$;B++){let ae=b[B],{object:de,geometry:Me,group:Ie}=ae,Ne=ae.material;Ne.allowOverride===!0&&z!==null&&(Ne=z),de.layers.test(U.layers)&&Ft(de,I,U,Me,Ne,Ie)}}function Ft(b,I,U,z,B,$){X!==null&&B.isNodeMaterial&&X.setObject(b,B),b.onBeforeRender(F,I,U,z,B,$),b.modelViewMatrix.multiplyMatrices(U.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),B.onBeforeRender(F,I,U,z,b,$),B.transparent===!0&&B.side===gs&&B.forceSinglePass===!1?(B.side=Xn,B.needsUpdate=!0,F.renderBufferDirect(U,I,z,B,b,$),B.side=dr,B.needsUpdate=!0,F.renderBufferDirect(U,I,z,B,b,$),B.side=gs):F.renderBufferDirect(U,I,z,B,b,$),b.onAfterRender(F,I,U,z,B,$)}function wt(b){let I=0;for(let U of b)U.texture!==null&&I++;return I}function mt(b,I,U){I.isScene!==!0&&(I=An);let z=ft.get(b),B=T.state.lights,$=T.state.shadowsArray,ae=B.state.version,de=me.getParameters(b,B.state,$,I,U,T.state.lightProbeGridArray),Me=me.getProgramCacheKey(de),Ie=z.programs;z.environment=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?I.environment:null,z.fog=I.fog;let Ne=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap;z.envMap=N.get(b.envMap||z.environment,Ne),z.envMapRotation=z.environment!==null&&b.envMap===null?I.environmentRotation:b.envMapRotation,Ie===void 0&&(b.addEventListener("dispose",E),Ie=new Map,z.programs=Ie,z.programVariants=new Map);let O=Ie.get(Me);if(O!==void 0){if(z.currentProgram===O&&z.lightsStateVersion===ae)return $e(b,de),O}else de.uniforms=me.getUniforms(b),X!==null&&b.isNodeMaterial&&X.build(b,U,de),b.onBeforeCompile(de,F),O=me.acquireProgram(de,Me),Ie.set(Me,O),z.uniforms=de.uniforms;let Ce=z.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Ce.clippingPlanes=pe.uniform),$e(b,de),z.needsLights=et(b),z.lightsStateVersion=ae,z.needsLights&&(Ce.ambientLightColor.value=B.state.ambient,Ce.sunLights.value=B.state.sun,Ce.sunLightShadows.value=B.state.sunShadow,Ce.directionalLights.value=B.state.directional,Ce.directionalLightShadows.value=B.state.directionalShadow,Ce.spotLights.value=B.state.spot,Ce.spotLightShadows.value=B.state.spotShadow,Ce.rectAreaLights.value=B.state.rectArea,Ce.ltc_1.value=B.state.rectAreaLTC1,Ce.ltc_2.value=B.state.rectAreaLTC2,Ce.pointLights.value=B.state.point,Ce.pointLightShadows.value=B.state.pointShadow,Ce.hemisphereLights.value=B.state.hemi,Ce.sunShadowMatrix.value=B.state.sunShadowMatrix,Ce.sunShadowCascade.value=B.state.sunShadowCascade,Ce.directionalShadowMatrix.value=B.state.directionalShadowMatrix,Ce.spotLightMatrix.value=B.state.spotLightMatrix,Ce.spotLightMap.value=B.state.spotLightMap,Ce.pointShadowMatrix.value=B.state.pointShadowMatrix),z.numLightProbeGrids=wt(T.state.lightProbeGridArray),z.currentProgram=O,z.uniformsList=null,O}function Tt(b,I,U,z,B){let $=ft.get(b),ae=$.currentProgram.id+","+z+","+B,de=$.programVariants.get(ae);return de===void 0?(de=mt(b,I,U),$.programVariants.set(ae,de)):($.currentProgram=de,$.uniformsList=null,$.outputColorSpace=z,$.toneMapping=B),de}function St(b){if(b.uniformsList===null){let I=b.currentProgram.getUniforms();b.uniformsList=Fa.seqWithValue(I.seq,b.uniforms)}return b.uniformsList}function $e(b,I){let U=ft.get(b);U.outputColorSpace=I.outputColorSpace,U.batching=I.batching,U.batchingColor=I.batchingColor,U.instancing=I.instancing,U.instancingColor=I.instancingColor,U.instancingMorph=I.instancingMorph,U.skinning=I.skinning,U.morphTargets=I.morphTargets,U.morphNormals=I.morphNormals,U.morphColors=I.morphColors,U.morphTargetsCount=I.morphTargetsCount,U.numClippingPlanes=I.numClippingPlanes,U.numIntersection=I.numClipIntersection,U.vertexAlphas=I.vertexAlphas,U.vertexTangents=I.vertexTangents,U.toneMapping=I.toneMapping}function lt(b,I,U,z,B){I.isScene!==!0&&(I=An),bt.resetTextureUnits();let $=I.fog,ae=z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial?I.environment:null,de=ee===null?F.outputColorSpace:ee.isXRRenderTarget===!0?ee.texture.colorSpace:Gt.workingColorSpace,Me=z.isMeshStandardMaterial||z.isMeshLambertMaterial&&!z.envMap||z.isMeshPhongMaterial&&!z.envMap,Ie=N.get(z.envMap||ae,Me),Ne=z.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,O=!!U.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),Ce=!!U.morphAttributes.position,qe=!!U.morphAttributes.normal,ht=!!U.morphAttributes.color,Ke=xs;z.toneMapped&&(ee===null||ee.isXRRenderTarget===!0)&&(Ke=F.toneMapping);let st=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,vt=st!==void 0?st.length:0,ke=ft.get(z),Rt=T.state.lights;if(ut===!0&&(Wt===!0||b!==oe)){let cn=b===oe&&z.id===te;pe.setState(z,b,cn)}let dt=!1,$t=!1;z.version===ke.__version?ke.needsLights&&ke.lightsStateVersion!==Rt.state.version||B.isBatchedMesh&&ke.batching===!1||!B.isBatchedMesh&&ke.batching===!0||B.isBatchedMesh&&ke.batchingColor===!0&&B._colorsTexture===null||B.isBatchedMesh&&ke.batchingColor===!1&&B._colorsTexture!==null||B.isInstancedMesh&&ke.instancing===!1||!B.isInstancedMesh&&ke.instancing===!0||B.isSkinnedMesh&&ke.skinning===!1||!B.isSkinnedMesh&&ke.skinning===!0||B.isInstancedMesh&&ke.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&ke.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&ke.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&ke.instancingMorph===!1&&B.morphTexture!==null||ke.envMap!==Ie||z.fog===!0&&ke.fog!==$||ke.numClippingPlanes!==void 0&&(ke.numClippingPlanes!==pe.numPlanes||ke.numIntersection!==pe.numIntersection)||ke.vertexAlphas!==Ne||ke.vertexTangents!==O||ke.morphTargets!==Ce||ke.morphNormals!==qe||ke.morphColors!==ht||ke.morphTargetsCount!==vt||ke.numLightProbeGrids!==wt(T.state.lightProbeGridArray)?dt=!0:(ke.outputColorSpace!==de||ke.toneMapping!==Ke)&&($t=!0):(dt=!0,ke.__version=z.version);let Ot=ke.currentProgram;(dt===!0||$t===!0)&&(Ot=$t===!0?Tt(z,I,B,de,Ke):mt(z,I,B),X&&z.isNodeMaterial&&X.onUpdateProgram(z,Ot,ke));let fn=!1,ln=!1,pn=!1,Mt=Ot.getUniforms(),Hn=ke.uniforms;if(Ge.useProgram(Ot.program)&&(fn=!0,ln=!0,pn=!0),z.id!==te&&(te=z.id,ln=!0),fn||oe!==b){Ge.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),Mt.setValue(J,"projectionMatrix",b.projectionMatrix),Mt.setValue(J,"viewMatrix",b.matrixWorldInverse);let Bn=Mt.map.cameraPosition;Bn!==void 0&&Bn.setValue(J,bn.setFromMatrixPosition(b.matrixWorld)),en.logarithmicDepthBuffer&&Mt.setValue(J,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)&&Mt.setValue(J,"isOrthographic",b.isOrthographicCamera===!0),oe!==b&&(oe=b,ln=!0,pn=!0)}if(ke.needsLights&&(Rt.state.sunShadowMap.length>0&&Mt.setValue(J,"sunShadowMap",Rt.state.sunShadowMap,bt),Rt.state.directionalShadowMap.length>0&&Mt.setValue(J,"directionalShadowMap",Rt.state.directionalShadowMap,bt),Rt.state.spotShadowMap.length>0&&Mt.setValue(J,"spotShadowMap",Rt.state.spotShadowMap,bt),Rt.state.pointShadowMap.length>0&&Mt.setValue(J,"pointShadowMap",Rt.state.pointShadowMap,bt)),B.isSkinnedMesh){Mt.setOptional(J,B,"bindMatrix"),Mt.setOptional(J,B,"bindMatrixInverse");let cn=B.skeleton;cn&&(cn.boneTexture===null&&cn.computeBoneTexture(),Mt.setValue(J,"boneTexture",cn.boneTexture,bt))}B.isBatchedMesh&&(Mt.setOptional(J,B,"batchingTexture"),Mt.setValue(J,"batchingTexture",B._matricesTexture,bt),Mt.setOptional(J,B,"batchingIdTexture"),Mt.setValue(J,"batchingIdTexture",B._indirectTexture,bt),Mt.setOptional(J,B,"batchingColorTexture"),B._colorsTexture!==null&&Mt.setValue(J,"batchingColorTexture",B._colorsTexture,bt));let Wi=U.morphAttributes;if((Wi.position!==void 0||Wi.normal!==void 0||Wi.color!==void 0)&&k.update(B,U,Ot),(ln||ke.receiveShadow!==B.receiveShadow)&&(ke.receiveShadow=B.receiveShadow,Mt.setValue(J,"receiveShadow",B.receiveShadow)),(z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial)&&z.envMap===null&&I.environment!==null&&(Hn.envMapIntensity.value=I.environmentIntensity),Hn.dfgLUT!==void 0&&(Hn.dfgLUT.value=NM()),ln){if(Mt.setValue(J,"toneMappingExposure",F.toneMappingExposure),ke.needsLights&&je(Hn,pn),$&&z.fog===!0&&Be.refreshFogUniforms(Hn,$),Be.refreshMaterialUniforms(Hn,z,Fe,Pe,T.state.transmissionRenderTarget[b.id]),ke.needsLights&&ke.numLightProbeGrids>0){let cn=C,Bn=0;for(let as of T.state.lightProbeGridArray)as.texture!==null&&(cn.textures[Bn]=as.texture,cn.min[Bn]=as.boundingBox.min,cn.max[Bn]=as.boundingBox.max,cn.resolution[Bn]=as.resolution,cn.intensity[Bn]=as.intensity,Bn++);for(let as in cn)cn[as].length=Bn;Hn.probesSH.value=cn.textures,Hn.probesMin.value=cn.min,Hn.probesMax.value=cn.max,Hn.probesResolution.value=cn.resolution,Hn.probesIntensity.value=cn.intensity}Fa.upload(J,St(ke),Hn,bt)}if(z.isShaderMaterial&&z.uniformsNeedUpdate===!0&&(Fa.upload(J,St(ke),Hn,bt),z.uniformsNeedUpdate=!1),z.isSpriteMaterial&&Mt.setValue(J,"center",B.center),Mt.setValue(J,"modelViewMatrix",B.modelViewMatrix),Mt.setValue(J,"normalMatrix",B.normalMatrix),Mt.setValue(J,"modelMatrix",B.matrixWorld),z.uniformsGroups!==void 0){let cn=z.uniformsGroups;for(let Bn=0,as=cn.length;Bn<as;Bn++){let mp=cn[Bn];Xe.update(mp,Ot),Xe.bind(mp,Ot)}}return Ot}function je(b,I){b.ambientLightColor.needsUpdate=I,b.sunLights.needsUpdate=I,b.sunLightShadows.needsUpdate=I,b.directionalLights.needsUpdate=I,b.directionalLightShadows.needsUpdate=I,b.pointLights.needsUpdate=I,b.pointLightShadows.needsUpdate=I,b.spotLights.needsUpdate=I,b.spotLightShadows.needsUpdate=I,b.rectAreaLights.needsUpdate=I,b.hemisphereLights.needsUpdate=I}function et(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return ce},this.getActiveMipmapLevel=function(){return K},this.getRenderTarget=function(){return ee},this.setRenderTargetTextures=function(b,I,U){let z=ft.get(b);z.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,z.__autoAllocateDepthBuffer===!1&&(z.__useRenderToTexture=!1),ft.get(b.texture).__webglTexture=I,ft.get(b.depthTexture).__webglTexture=z.__autoAllocateDepthBuffer?void 0:U,z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,I){let U=ft.get(b);U.__webglFramebuffer=I,U.__useDefaultFramebuffer=I===void 0},this.setRenderTarget=function(b,I=0,U=0){ee=b,ce=I,K=U;let z=null,B=!1,$=!1;if(b){let de=ft.get(b);if(de.__useDefaultFramebuffer!==void 0){Ge.bindFramebuffer(J.FRAMEBUFFER,de.__webglFramebuffer),xe.copy(b.viewport),ve.copy(b.scissor),He=b.scissorTest,Ge.viewport(xe),Ge.scissor(ve),Ge.setScissorTest(He),te=-1;return}else if(de.__webglFramebuffer===void 0)bt.setupRenderTarget(b);else if(de.__hasExternalTextures)bt.rebindTextures(b,ft.get(b.texture).__webglTexture,ft.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let Ne=b.depthTexture;if(de.__boundDepthTexture!==Ne){if(Ne!==null&&ft.has(Ne)&&(b.width!==Ne.image.width||b.height!==Ne.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");bt.setupDepthRenderbuffer(b)}}let Me=b.texture;(Me.isData3DTexture||Me.isDataArrayTexture||Me.isCompressedArrayTexture)&&($=!0);let Ie=ft.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Ie[I])?z=Ie[I][U]:z=Ie[I],B=!0):b.samples>0&&bt.useMultisampledRTT(b)===!1?z=ft.get(b).__webglMultisampledFramebuffer:Array.isArray(Ie)?z=Ie[U]:z=Ie,xe.copy(b.viewport),ve.copy(b.scissor),He=b.scissorTest}else xe.copy(le).multiplyScalar(Fe).round(),ve.copy(Te).multiplyScalar(Fe).round(),He=be;if(U!==0&&(z=G),Ge.bindFramebuffer(J.FRAMEBUFFER,z)&&Ge.drawBuffers(b,z),Ge.viewport(xe),Ge.scissor(ve),Ge.setScissorTest(He),B){let de=ft.get(b.texture);J.framebufferTexture2D(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_CUBE_MAP_POSITIVE_X+I,de.__webglTexture,U)}else if($){let de=I;for(let Me=0;Me<b.textures.length;Me++){let Ie=ft.get(b.textures[Me]);J.framebufferTextureLayer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+Me,Ie.__webglTexture,U,de)}}else if(b!==null&&U!==0){let de=ft.get(b.texture);J.framebufferTexture2D(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,de.__webglTexture,U)}te=-1};function nt(b){let I=ft.get(b);return(I.__readFormat!==b.format||I.__readType!==b.type)&&(I.__readFormat=b.format,I.__readType=b.type,I.__formatReadable=en.textureFormatReadable(b.format),I.__typeReadable=en.textureTypeReadable(b.type)),I}this.readRenderTargetPixels=function(b,I,U,z,B,$,ae,de=0){if(!(b&&b.isWebGLRenderTarget)){At("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Me=ft.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&ae!==void 0&&(Me=Me[ae]),Array.isArray(Me)&&(Me=Me[0]),Me){let Ie=Ge.getBoundFramebuffer(J.READ_FRAMEBUFFER);Ge.bindFramebuffer(J.READ_FRAMEBUFFER,Me);try{let Ne=b.textures[de],O=Ne.format,Ce=Ne.type;b.textures.length>1&&J.readBuffer(J.COLOR_ATTACHMENT0+de);let qe=nt(Ne);if(qe.__formatReadable===!1){At("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(qe.__typeReadable===!1){At("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}I>=0&&I<=b.width-z&&U>=0&&U<=b.height-B&&J.readPixels(I,U,z,B,Le.convert(O),Le.convert(Ce),$)}finally{Ge.bindFramebuffer(J.READ_FRAMEBUFFER,Ie)}}},this.readRenderTargetPixelsAsync=async function(b,I,U,z,B,$,ae,de=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Me=ft.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&ae!==void 0&&(Me=Me[ae]),Array.isArray(Me)&&(Me=Me[0]),Me)if(I>=0&&I<=b.width-z&&U>=0&&U<=b.height-B){let Ie=Ge.getBoundFramebuffer(J.READ_FRAMEBUFFER);Ge.bindFramebuffer(J.READ_FRAMEBUFFER,Me);let Ne=b.textures[de],O=Ne.format,Ce=Ne.type;b.textures.length>1&&J.readBuffer(J.COLOR_ATTACHMENT0+de);let qe=nt(Ne);if(qe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(qe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ht=J.createBuffer();J.bindBuffer(J.PIXEL_PACK_BUFFER,ht),J.bufferData(J.PIXEL_PACK_BUFFER,$.byteLength,J.STREAM_READ),J.readPixels(I,U,z,B,Le.convert(O),Le.convert(Ce),0),J.bindBuffer(J.PIXEL_PACK_BUFFER,null),Ge.bindFramebuffer(J.READ_FRAMEBUFFER,Ie);let Ke=J.fenceSync(J.SYNC_GPU_COMMANDS_COMPLETE,0);return J.flush(),await Um(J,Ke,4),J.bindBuffer(J.PIXEL_PACK_BUFFER,ht),J.getBufferSubData(J.PIXEL_PACK_BUFFER,0,$),J.bindBuffer(J.PIXEL_PACK_BUFFER,null),J.deleteBuffer(ht),J.deleteSync(Ke),$}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,I=null,U=0){let z=Math.pow(2,-U),B=Math.floor(b.image.width*z),$=Math.floor(b.image.height*z),ae=I!==null?I.x:0,de=I!==null?I.y:0;bt.setTexture2D(b,0),Ge.activeTexture(J.TEXTURE0),J.copyTexSubImage2D(J.TEXTURE_2D,U,0,0,ae,de,B,$),Ge.unbindTexture()},this.copyTextureToTexture=function(b,I,U=null,z=null,B=0,$=0){let ae,de,Me,Ie,Ne,O,Ce,qe,ht,Ke=b.isCompressedTexture?b.mipmaps[$]:b.image;if(U!==null)ae=U.max.x-U.min.x,de=U.max.y-U.min.y,Me=U.isBox3?U.max.z-U.min.z:1,Ie=U.min.x,Ne=U.min.y,O=U.isBox3?U.min.z:0;else{let Mt=Math.pow(2,-B);ae=Math.floor(b.width*Mt),de=Math.floor(b.height*Mt),b.isDataArrayTexture?Me=Ke.depth:b.isData3DTexture?Me=Math.floor(Ke.depth*Mt):Me=1,Ie=0,Ne=0,O=0}z!==null?(Ce=z.x,qe=z.y,ht=z.z):(Ce=0,qe=0,ht=0);let st=Le.convert(I.format),vt=Le.convert(I.type),ke;I.isData3DTexture?(bt.setTexture3D(I,0),ke=J.TEXTURE_3D):I.isDataArrayTexture||I.isCompressedArrayTexture?(bt.setTexture2DArray(I,0),ke=J.TEXTURE_2D_ARRAY):(bt.setTexture2D(I,0),ke=J.TEXTURE_2D),Ge.activeTexture(J.TEXTURE0),Ge.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,I.flipY),Ge.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),Ge.pixelStorei(J.UNPACK_ALIGNMENT,I.unpackAlignment);let Rt=Ge.getParameter(J.UNPACK_ROW_LENGTH),dt=Ge.getParameter(J.UNPACK_IMAGE_HEIGHT),$t=Ge.getParameter(J.UNPACK_SKIP_PIXELS),Ot=Ge.getParameter(J.UNPACK_SKIP_ROWS),fn=Ge.getParameter(J.UNPACK_SKIP_IMAGES);Ge.pixelStorei(J.UNPACK_ROW_LENGTH,Ke.width),Ge.pixelStorei(J.UNPACK_IMAGE_HEIGHT,Ke.height),Ge.pixelStorei(J.UNPACK_SKIP_PIXELS,Ie),Ge.pixelStorei(J.UNPACK_SKIP_ROWS,Ne),Ge.pixelStorei(J.UNPACK_SKIP_IMAGES,O);let ln=b.isDataArrayTexture||b.isData3DTexture,pn=I.isDataArrayTexture||I.isData3DTexture;if(b.isDepthTexture){let Mt=ft.get(b),Hn=ft.get(I),Wi=ft.get(Mt.__renderTarget),cn=ft.get(Hn.__renderTarget);Ge.bindFramebuffer(J.READ_FRAMEBUFFER,Wi.__webglFramebuffer),Ge.bindFramebuffer(J.DRAW_FRAMEBUFFER,cn.__webglFramebuffer);for(let Bn=0;Bn<Me;Bn++)ln&&(J.framebufferTextureLayer(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,ft.get(b).__webglTexture,B,O+Bn),J.framebufferTextureLayer(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,ft.get(I).__webglTexture,$,ht+Bn)),J.blitFramebuffer(Ie,Ne,Ie+ae,Ne+de,Ce,qe,Ce+ae,qe+de,J.DEPTH_BUFFER_BIT,J.NEAREST);Ge.bindFramebuffer(J.READ_FRAMEBUFFER,null),Ge.bindFramebuffer(J.DRAW_FRAMEBUFFER,null)}else if(B!==0||b.isRenderTargetTexture||ft.has(b)){let Mt=ft.get(b),Hn=ft.get(I);Ge.bindFramebuffer(J.READ_FRAMEBUFFER,Q),Ge.bindFramebuffer(J.DRAW_FRAMEBUFFER,j);for(let Wi=0;Wi<Me;Wi++)ln?J.framebufferTextureLayer(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,Mt.__webglTexture,B,O+Wi):J.framebufferTexture2D(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,Mt.__webglTexture,B),pn?J.framebufferTextureLayer(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,Hn.__webglTexture,$,ht+Wi):J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,Hn.__webglTexture,$),B!==0?J.blitFramebuffer(Ie,Ne,Ie+ae,Ne+de,Ce,qe,Ce+ae,qe+de,J.COLOR_BUFFER_BIT,J.NEAREST):pn?J.copyTexSubImage3D(ke,$,Ce,qe,ht+Wi,Ie,Ne,ae,de):J.copyTexSubImage2D(ke,$,Ce,qe,Ie,Ne,ae,de);Ge.bindFramebuffer(J.READ_FRAMEBUFFER,null),Ge.bindFramebuffer(J.DRAW_FRAMEBUFFER,null)}else pn?b.isDataTexture||b.isData3DTexture?J.texSubImage3D(ke,$,Ce,qe,ht,ae,de,Me,st,vt,Ke.data):I.isCompressedArrayTexture?J.compressedTexSubImage3D(ke,$,Ce,qe,ht,Ke.width,Ke.height,Me,st,Ke.data):J.texSubImage3D(ke,$,Ce,qe,ht,ae,de,Me,st,vt,Ke):b.isDataTexture?J.texSubImage2D(J.TEXTURE_2D,$,Ce,qe,ae,de,st,vt,Ke.data):b.isCompressedTexture?J.compressedTexSubImage2D(J.TEXTURE_2D,$,Ce,qe,Ke.width,Ke.height,st,Ke.data):J.texSubImage2D(J.TEXTURE_2D,$,Ce,qe,ae,de,st,vt,Ke);Ge.pixelStorei(J.UNPACK_ROW_LENGTH,Rt),Ge.pixelStorei(J.UNPACK_IMAGE_HEIGHT,dt),Ge.pixelStorei(J.UNPACK_SKIP_PIXELS,$t),Ge.pixelStorei(J.UNPACK_SKIP_ROWS,Ot),Ge.pixelStorei(J.UNPACK_SKIP_IMAGES,fn),$===0&&I.generateMipmaps===!0&&I.mipmapsAutoUpdate===!0&&J.generateMipmap(ke),Ge.unbindTexture()},this.initRenderTarget=function(b){ft.get(b).__webglFramebuffer===void 0&&bt.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?bt.setTextureCube(b,0):b.isData3DTexture?bt.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?bt.setTexture2DArray(b,0):bt.setTexture2D(b,0),Ge.unbindTexture()},this.resetState=function(){ce=0,K=0,ee=null,Ge.reset(),Ve.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ii}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Gt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Gt._getUnpackColorSpace()}};var Sf={};bh(Sf,{AMBIENTES:()=>mn,BASICAS:()=>Zr,BICHOS:()=>Ti,CLASES:()=>Vu,COSTO_CLASE:()=>Ua,COSTO_MEJORA:()=>qo,DIFICULTAD:()=>Qo,ESPECIALES:()=>Ui,EVOLUCION:()=>Ss,GOLPES:()=>jo,JEFES:()=>Bi,LLEVA:()=>ns,MEJORAS:()=>Yu,METAS:()=>ef,MURO:()=>jr,MUTACIONES:()=>ka,MUTS:()=>rf,NB:()=>Ba,NIVELES:()=>Oi,PLANTAS:()=>rn,PURO:()=>Ai,REGLAS:()=>Ko,TIPOS:()=>Si,TORRE:()=>Ws,TUTORIAL:()=>bf,VERSION:()=>Xu,alcance:()=>A0,aliados:()=>En,amurallar:()=>uf,angulo:()=>Ei,aplicarFoto:()=>vf,armar:()=>hf,atacar:()=>pf,ataque:()=>Ms,automatica:()=>ff,chance:()=>rl,clase:()=>cf,completar:()=>Mf,construir:()=>of,costoNivel:()=>Zu,costoSubir:()=>el,crear:()=>As,cria:()=>E0,criaBichos:()=>xr,cuentas:()=>af,desdeInvitacion:()=>yf,diario:()=>qu,disponibles:()=>sl,enviar:()=>Oa,estrellas:()=>nf,evolucionar:()=>df,foto:()=>xf,ganadas:()=>$o,gastadas:()=>Qd,guardia:()=>sf,invitacion:()=>_f,jefeEn:()=>vr,libre:()=>za,libres:()=>Jr,media:()=>Gn,mezcla:()=>F0,muroMax:()=>qr,nivelDe:()=>bs,nivelMax:()=>tl,orden:()=>Ku,paso:()=>mf,pensar:()=>P0,posicion:()=>Qu,premios:()=>tf,protegido:()=>Ha,puede:()=>mr,rapidez:()=>S0,rasgos:()=>hi,renta:()=>il,reunir:()=>R0,ruta:()=>Va,sinNidos:()=>Ju,subir:()=>lf,tierra:()=>ju,todosA:()=>C0,tope:()=>nl,valorVenta:()=>Jo,vecinosDe:()=>_r,vender:()=>w0,vida:()=>Ni,vidaMax:()=>ii});var Ei=(n,e)=>Math.acos(Math.max(-1,Math.min(1,n[0]*e[0]+n[1]*e[1]+n[2]*e[2]))),Xu=6,ts=(n,e=2)=>Math.round(n*10**e)/10**e,Da=n=>String(ts(n,1)).replace(".",Fr),rn={flor:{nombre:h("Flor solar"),corto:h("da savia"),costo:30,v:14,a:0,f:0,c:2,lado:"fondo",dato:n=>Da(1.2*n)+h(" de savia por segundo")},nido:{nombre:h("Nido"),corto:h("cría bichos"),costo:40,v:20,a:1,f:1,c:1,lado:"fondo",dato:n=>h("un bicho cada ")+Da(5/n)+h(" s, hasta ")+(10+8*n)},espino:{nombre:h("Espino"),corto:h("dispara"),costo:35,v:18,a:3,f:1,c:0,lado:"frente",dato:n=>h("saca ")+Da(.42*n)+h(" bichos por segundo al que pasa cerca")},roble:{nombre:h("Roble escudo"),corto:h("aguanta"),costo:45,v:46,a:1,f:5,c:1,lado:"frente",dato:n=>h("da +")+12*n+h("% de defensa a los claros vecinos")},hongo:{nombre:h("Hongo nodriza"),corto:h("cría al lado"),costo:50,v:18,a:0,f:1,c:5,lado:"fondo",dato:n=>h("cría acá y en cada claro vecino, hasta ")+(4+4*n)+h(" bichos")},helecho:{nombre:h("Helecho escarcha"),corto:h("frena"),costo:45,v:20,a:2,f:2,c:1,lado:"frente",dato:n=>h("los enemigos cercanos van ")+(25+12*n)+h("% más lento")},catapulta:{nombre:h("Lanzasemillas"),corto:h("bombardea"),costo:70,v:20,a:3,f:0,c:0,lado:"frente",dato:n=>h("cada 6 s saca ")+2*n+h(" bichos de un claro enemigo a distancia")},liana:{nombre:h("Liana veloz"),corto:h("acelera"),costo:35,v:16,a:1,f:1,c:3,lado:"fondo",dato:n=>h("la tropa que sale de acá va ")+(35+25*n)+h("% más rápido")},magma:{nombre:h("Flor de magma"),corto:h("quema"),costo:55,v:24,a:5,f:2,c:0,lado:"frente",dato:n=>h("quema ")+Da(.8*n)+h(" por segundo a quien ataque acá o al lado")},loto:{nombre:h("Loto dorado"),corto:h("mucha savia"),costo:65,v:12,a:0,f:0,c:3,lado:"fondo",dato:n=>Da(2.4*n)+h(" de savia por segundo, pero se defiende mal")},carnivora:{nombre:h("Carnívora"),corto:h("devora"),costo:60,v:26,a:4,f:2,c:1,lado:"frente",dato:n=>h("cada 7 s se come ")+(2+2*n)+h(" enemigos de un bocado")},bomba:{nombre:h("Cactus bomba"),corto:h("explota"),costo:40,v:10,a:2,f:0,c:0,lado:"frente",dato:n=>h("si la toman, explota y mata ")+(6+6*n)},diente:{nombre:h("Diente de león"),corto:h("toma claros"),costo:60,v:14,a:2,f:0,c:2,lado:"frente",dato:n=>h("cada ")+(15-3*n)+h(" s saca ")+2*n+h(" de un claro vecino, y si queda vacío es tuyo")},prisma:{nombre:h("Prisma"),corto:h("potencia"),costo:55,v:30,a:1,f:3,c:2,lado:"fondo",dato:n=>h("las plantas vecinas rinden ")+20*n+h("% más")},madre:{nombre:h("Árbol madre"),corto:h("savia y bichos"),costo:120,v:40,a:1,f:3,c:4,lado:"fondo",dato:n=>Da(1*n)+h(" de savia y cría, hasta ")+(14+8*n)+h(" bichos")}},UM={a:4,f:3,c:4};function hi(n,e){let t=n==="corazon"?UM:rn[n];return{vida:n==="corazon"?60+25*e:Math.round(t.v*(1+.5*(e-1))),ataque:ts(t.a*.1*(.6+.4*e)),defensa:ts(t.f*.1*(.7+.3*e)),cura:ts(t.c*.12*(.6+.4*e))}}var bs=(n,e)=>e.k==="corazon"?n.era[e.d]:e.n,ii=(n,e)=>e.k?Math.round(hi(e.k,bs(n,e)).vida*(1+.1*Zo(n,e.d,3))*(gr(n,"fragil")?.5:1)):0,Yu=[{id:"raices",nombre:h("Raíces hondas"),dato:n=>h("Empezás cada batalla con ")+15*n+h(" de savia extra")},{id:"savia",nombre:h("Savia espesa"),dato:n=>h("Entra ")+5*n+h("% más de savia")},{id:"crias",nombre:h("Crías sanas"),dato:n=>h("Tus bichos nacen ")+5*n+h("% más rápido")},{id:"corteza",nombre:h("Corteza dura"),dato:n=>h("Tus plantas tienen ")+10*n+h("% más de vida")},{id:"colmillos",nombre:h("Colmillos"),dato:n=>h("Tus bichos pegan ")+3*n+h("% más fuerte")}],qo=[4,8,14],Qd=n=>n.reduce((e,t)=>e+qo.slice(0,t).reduce((i,s)=>i+s,0),0),Zo=(n,e,t)=>e===1&&n.mej&&n.mej[t]||0,gr=(n,e)=>n.pl.regla===e,Ti=[{id:"comun",nombre:h("Común"),corto:h("parejo en todo"),atq:1,vid:1,vel:1,rom:1,cur:0,cri:1,era:1},{id:"blindado",nombre:h("Blindado"),corto:h("aguanta mucho, camina lento"),atq:.9,vid:1.85,vel:.75,rom:.85,cur:0,cri:.84,era:1},{id:"veloz",nombre:h("Veloz"),corto:h("llega antes, aguanta menos"),atq:1,vid:.82,vel:1.7,rom:.8,cur:0,cri:1.05,era:1},{id:"escupidor",nombre:h("Escupidor"),corto:h("pega fuerte, es frágil"),atq:1.85,vid:.76,vel:.95,rom:1.1,cur:0,cri:.92,era:2},{id:"taladro",nombre:h("Taladro"),corto:h("rompe plantas y muros"),atq:.98,vid:1.08,vel:.92,rom:3,cur:0,cri:.93,era:2},{id:"sanador",nombre:h("Sanador"),corto:h("cura a su grupo en la pelea"),atq:.7,vid:1,vel:1,rom:.7,cur:1,cri:.8,era:3}],Ua=15,Ba=Ti.length,Ai=n=>Ti.map((e,t)=>t===n?1:0),Gn=(n,e)=>{let t=0;for(let i=0;i<Ba;i++)t+=n[i]*Ti[i][e];return t},Gu=(n,e,t)=>{let i=n.tr+e;if(i<=1e-6){n.mx=t.slice();return}n.mx=n.mx.map((s,r)=>(s*Math.max(0,n.tr)+t[r]*e)/i),n.tr=i},xr=n=>n==="corazon"||n==="nido"||n==="madre"||n==="hongo",jr={costo:[50,90,140],vida:[35,70,115]},Ws={costo:[60,100,150],pega:[.45,.9,1.4]},qr=n=>n.mu?jr.vida[n.mu-1]:0,Jo=n=>{let e=0;for(let t=1;t<=n.n;t++)e+=Zu(n.k,t);return Math.floor(e/2)},Zr=["flor","nido","espino"],Ui=Object.keys(rn).filter(n=>!Zr.includes(n)),Vu=[null,"corazon",...Object.keys(rn)],ns=3,$o=n=>Ui.slice(0,Math.min(Ui.length,Math.floor(n/4))),mn=[{id:"tierra",nombre:h("Tierra"),regla:h("Sin sorpresas: ideal para aprender."),mundos:[h("Musgo"),h("Pradera"),h("Arcilla"),h("Raíz")]},{id:"lluvia",nombre:h("Lluvia"),regla:h("Cuando llueve, la savia rinde 40% más y todos caminan más lento."),general:"lluvia",mundos:[h("Llovizna"),h("Charco"),h("Aguacero"),h("Diluvio")]},{id:"fuego",nombre:h("Fuego"),regla:h("Se prenden claros. Sacá la tropa cuando veas el aviso."),golpe:["fuego"],cada:11,mundos:[h("Chispa"),h("Brasa"),h("Hoguera"),h("Incendio")]},{id:"hielo",nombre:h("Hielo"),regla:h("Algunos claros se congelan: ni crían ni dejan salir tropa."),golpe:["hielo"],cada:9,mundos:[h("Escarcha"),h("Nevada"),h("Glaciar"),h("Ventisca")]},{id:"rayo",nombre:h("Rayo"),regla:h("Caen rayos que matan media tropa. El aviso dura poco."),golpe:["rayo"],cada:8,mundos:[h("Nubarrón"),h("Relámpago"),h("Trueno"),h("Tormenta")]},{id:"arena",nombre:h("Arena"),regla:h("La tormenta de arena frena la tropa y ciega a los espinos."),general:"arena",mundos:[h("Duna"),h("Espejismo"),h("Oasis"),h("Simún")]},{id:"lava",nombre:h("Lava"),regla:h("La lava brota en los claros y quema a quien esté ahí."),golpe:["lava"],cada:9,mundos:[h("Fumarola"),h("Basalto"),h("Cráter"),h("Erupción")]},{id:"esporas",nombre:h("Esporas"),regla:h("Nubes tóxicas frenan las crías y enferman la tropa."),golpe:["veneno"],cada:9,mundos:[h("Ciénaga"),h("Moho"),h("Bruma"),h("Pantano")]},{id:"meteoritos",nombre:h("Meteoritos"),regla:h("Un meteorito mata casi toda la tropa y baja un nivel la planta."),golpe:["meteorito"],cada:11,mundos:[h("Cometa"),h("Impacto"),h("Enjambre"),h("Cinturón")]},{id:"viento",nombre:h("Viento"),regla:h("Con las ráfagas todos corren 70% más: atacá y defendé rápido."),general:"viento",mundos:[h("Brisa"),h("Ráfaga"),h("Vendaval"),h("Ciclón")]},{id:"cristal",nombre:h("Cristal"),regla:h("La luz rebota: todo lo que dispara llega 40% más lejos."),general:"cristal",fijo:!0,mundos:[h("Cuarzo"),h("Amatista"),h("Geoda"),h("Espectro")]},{id:"eclipse",nombre:h("Eclipse"),regla:h("Durante el eclipse casi no hay savia, pero se cría 70% más."),general:"eclipse",mundos:[h("Penumbra"),h("Ocaso"),h("Umbra"),h("Medianoche")]},{id:"origen",nombre:h("Origen del Óxido"),regla:h("Rayos, meteoritos y eclipses, todo junto."),general:"eclipse",golpe:["rayo","meteorito"],cada:9,mundos:[h("Ceniza"),h("Núcleo")]}],jo={fuego:{aviso:4,dura:6,quema:.07},hielo:{aviso:2.5,dura:9},rayo:{aviso:2.5,dura:0,mata:.5},lava:{aviso:4,dura:8,quema:.09},veneno:{aviso:3,dura:10,quema:.035},meteorito:{aviso:5,dura:0,mata:.7}},Si=[null,...Object.keys(jo)],ef={corazon:{nombre:h("Tomá el Corazón de Óxido")},conquista:{nombre:h("Llegá a tener {v} claros")},rescate:{nombre:h("Tomá el claro dorado y aguantalo {v} segundos")},aguante:{nombre:h("Aguantá {m} sin perder tu Corazón")},sinnido:{nombre:h("Tomá el Corazón de Óxido sin plantar Nidos")},jefe:{nombre:h("Derrotá al jefe: {j}")}},Bi=[{id:"escarabajo",nombre:h("Escarabajo Herrumbre"),corto:h("Pisa fuerte: los claros vecinos pierden parte de la tropa."),n:130,pega:1.3,cada:13},{id:"reina",nombre:h("Reina Colmena"),corto:h("Pare bichos y los manda a tus claros."),n:160,pega:1.5,cada:15},{id:"gusano",nombre:h("Gusano Taladro"),corto:h("Se entierra y aparece en tu frontera."),n:190,pega:1.7,cada:21},{id:"arana",nombre:h("Araña de Cristal"),corto:h("Teje telarañas que congelan tus claros."),n:320,pega:2.4,cada:14},{id:"coloso",nombre:h("Coloso del Núcleo"),corto:h("Usa los golpes de todos los demás jefes."),n:230,pega:1.6,cada:16}],Ko={abundancia:{nombre:h("Lluvia de savia"),dato:h("Entra 80% más de savia para los dos.")},sequia:{nombre:h("Sequía"),dato:h("Entra 40% menos de savia, pero los dos arrancan con 140.")},veloces:{nombre:h("Todos corren"),dato:h("La tropa camina 60% más rápido.")},adultos:{nombre:h("Sin infancia"),dato:h("Los dos arrancan en la etapa 2.")},fragil:{nombre:h("Plantas de papel"),dato:h("Todas las plantas tienen la mitad de vida.")},bombardeo:{nombre:h("Cielo enojado"),dato:h("Caen rayos, lava, hielo y meteoritos sin parar.")},criadero:{nombre:h("Superpoblación"),dato:h("Los bichos nacen 60% más rápido.")},jefe:{nombre:h("Visita del jefe"),dato:h("Un jefe camina por el planeta. Derrotalo para ganar.")}},BM=30,y0=13,Oi=mn.flatMap((n,e)=>n.mundos.map(t=>({nombre:t,amb:e}))).map((n,e)=>{let t=e/49;return{...n,num:e+1,n:Math.round(18+24*t),ia:ts(.42+.72*t),cada:ts(5.8-4*Math.pow(t,.9)),espera:Math.round(85-73*Math.pow(t,.7)),salvaje:Math.round(4+9*t),base:Math.round(60+50*t),semilla:11+e*37,mazo:Ui.slice(0,Math.floor(e/4)).filter((i,s,r)=>s>=r.length-4)}}).map(n=>OM(n));function OM(n){let e=(n.num-1)/49,t=n.num%10,i=t===0?"jefe":t===3?"conquista":t===5?"rescate":t===7?"aguante":t===9?"sinnido":"corazon";return n.meta={t:i,v:i==="conquista"?Math.ceil(n.n*.65):i==="rescate"?25:i==="aguante"?210+Math.round(e*6)*15:0},i==="jefe"&&(n.jefe=n.num/10-1,n.ia=ts(n.ia*(n.num===50?.74:.85)),n.espera=Math.max(40,n.espera)),i==="aguante"&&(n.ia=ts(n.ia*1.15),n.espera=Math.round(n.espera*.4)),n.par=Math.round((4+5*e)*2)*30,n.pierde=(1+Math.round(4*e))*(i==="jefe"?3:1),n}var tf=n=>[n.meta&&n.meta.t==="jefe"?"jefe":"ganar",n.meta&&n.meta.t==="aguante"?"tierra":"rapido","cuida"],ju=n=>Math.ceil(n.n*.3),nf=n=>n.fin!==1?0:1|((n.pl.meta&&n.pl.meta.t==="aguante"?n.nodos.filter(e=>e.d===1).length>=ju(n.pl):n.t<=n.pl.par)?2:0)|((n.cta?n.cta.pe:99)<=n.pl.pierde?4:0);function qu(n){let e=2166136261;for(let c of"brotal"+n)e=Math.imul(e^c.charCodeAt(0),16777619)>>>0;let t=c=>(e=Math.imul(e^e>>>15,2246822519)>>>0,e=(e^e>>>13)>>>0,e%c),i=Object.keys(Ko),s=i[t(i.length)],r=Ui.slice(),a=c=>Array.from({length:c},()=>r.splice(t(r.length),1)[0]),l=a(3);return{nombre:"",amb:t(mn.length),num:0,diario:n,regla:s,presta:l,n:28,ia:s==="sequia"?.8:.72,cada:3.4,espera:45,salvaje:7,base:s==="sequia"?140:60,semilla:1+t(1e6),mazo:a(2),meta:{t:s==="jefe"?"jefe":"corazon",v:0},...s==="jefe"?{jefe:t(4)}:{},par:420,pierde:s==="jefe"?9:3}}var Qo=[[h("Fácil"),.55,4.8,60],[h("Normal"),.9,2.9,30],[h("Difícil"),1.25,1.8,14]],za=(n,e,t="solo")=>{let[,i,s,r]=Qo[e];return{nombre:mn[n].nombre,amb:n,num:0,n:t==="coop"?37:30,ia:t==="coop"?ts(i*1.36):i,cada:t==="coop"?ts(s*.8,1):s,espera:r,salvaje:7,base:60,semilla:1,mazo:e?["roble","catapulta","loto"].slice(0,e+1):[]}},sf=(n,e)=>e.k==="corazon"?10+5*n.era[e.d]:0,Jr=(n,e,t=1)=>e.fx==="hielo"?0:Math.max(0,Math.floor((e.tr-sf(n,e))*t+1e-6)),Ss=[0,110,260,460],ka={2:[["caparazon",h("Caparazón"),h("+30% de vida para tus bichos")],["alas",h("Alas"),h("Tus bichos se mueven 50% más rápido")]],3:[["cosecha",h("Cosecha"),h("+35% de savia en todo el planeta")],["espinas",h("Espinas vivas"),h("Tus espinos pegan el doble")]],4:[["marea",h("Marea"),h("Tus nidos crían 50% más rápido")],["titanes",h("Titanes"),h("+40% de ataque: bichos gigantes")]]},rf=[2,3,4].flatMap(n=>ka[n].map(e=>e[0])),In=n=>(n.sem=n.sem*1664525+1013904223>>>0,n.sem/4294967296),Ga=(n,e,t)=>n.mut[e].includes(t),En=(n,e,t)=>!!e&&!!t&&n.eq[e]===n.eq[t],Yr=(n,e)=>n.cl.on===e,Ms=(n,e)=>e?(1+.3*(n.era[e]-1))*(1+.03*Zo(n,e,4))*(Ga(n,e,"titanes")?1.4:1):.7,Ni=(n,e)=>e?(1+.3*(n.era[e]-1))*(Ga(n,e,"caparazon")?1.3:1):1,S0=(n,e)=>.15*(gr(n,"veloces")?1.6:1)*(Ga(n,e,"alas")?1.5:1)*(Yr(n,"lluvia")?.7:Yr(n,"arena")?.65:Yr(n,"viento")?1.7:1),A0=n=>Yr(n,"cristal")?1.4:1,el=n=>Math.round(rn[n.k].costo*(1+n.n*.9)),Zu=(n,e)=>e<2?rn[n].costo:el({k:n,n:e-1}),tl=(n,e)=>Math.min(3,n.era[e]),Ju=(n,e)=>e===1&&!!n.pl.meta&&n.pl.meta.t==="sinnido",mr=(n,e,t)=>!(t==="nido"&&Ju(n,e))&&(Zr.includes(t)||n.mazo[e].includes(t)),$u=(n,e,t)=>{let i=0;for(let s of e.v){let r=n.nodos[s];r.k===t&&En(n,r.d,e.d)&&(i+=r.n)}return i},Na=(n,e)=>1+.2*$u(n,e,"prisma"),nl=(n,e)=>{let t=$u(n,e,"hongo");return Math.max(e.k==="corazon"?(Ju(n,e.d)?44:30)+14*n.era[e.d]:e.k==="nido"?10+8*e.n:e.k==="madre"?14+8*e.n:e.k==="hongo"?4+4*e.n:0,t?4+4*t:0)};function E0(n,e){if(e.fx==="hielo"||e.fx==="veneno")return 0;let t=Na(n,e),i=(Ga(n,e.d,"marea")?1.5:1)*(Yr(n,"eclipse")?1.7:1);return((e.k==="corazon"?Ju(n,e.d)?.8:.32:0)+(e.k==="nido"?.2*e.n*t*i:e.k==="madre"?.22*e.n*t*i:e.k==="hongo"?.08*e.n*t*i:0)+.07*$u(n,e,"hongo")*i)*n.fac[e.d]*(1+.05*Zo(n,e.d,2))*(gr(n,"criadero")?1.6:1)}function il(n,e){let t=0;for(let i of n.nodos)i.d===e&&i.fx!=="hielo"&&(t+=i.k==="corazon"?2:i.k==="flor"?1.2*i.n*Na(n,i):i.k==="loto"?2.4*i.n*Na(n,i):i.k==="madre"?i.n*Na(n,i):0);return t*(Ga(n,e,"cosecha")?1.35:1)*(Yr(n,"lluvia")?1.4:Yr(n,"eclipse")?.35:1)*n.fac[e]*(1+.05*Zo(n,e,1))*(gr(n,"abundancia")?1.8:gr(n,"sequia")?.6:1)}var af=()=>({cr:0,to:0,pe:0,sa:0,ma:0,pl:{},his:[]}),Vs=(n,e,t,i)=>{if(!n.cta||!(i>0))return;let s=n.cta.pl[e]||(n.cta.pl[e]={s:0,b:0,m:0});s[t]+=i};function As(n,e={}){typeof n=="number"&&(n=Oi[n]);let t=e.modo||"solo",i={v:2,modo:t,pl:n,sem:(e.semilla||n.semilla)>>>0,t:0,nodos:[],esc:[],savia:[0,60,t==="duelo"?60:n.base,60],era:[0,1,1,1],mut:[[],[],[],[]],eq:[0,1,2,1],fac:[1,1,t==="duelo"?1:n.ia,1],mazo:[[],e.mazo||[],t==="duelo"?e.mazo2||[]:n.mazo||[],e.mazo2||[]],cpu:t==="duelo"?[]:[2],mej:t==="solo"?(e.mej||[0,0,0,0,0]).slice(0,5):null,cta:af(),tc:0,mt:0,fin:0,tIA:0,id:1,cl:{on:mn[n.amb].fijo?mn[n.amb].general:null,t:14,g:12}};for(let u=0;u<5;u++)In(i);let s=n.n,r=Math.PI*(3-Math.sqrt(5));for(let u=0;u<s;u++){let f=1-2*(u+.5)/s,d=Math.sqrt(1-f*f),g=u*r,m=.22/Math.sqrt(s/12),M=[Math.cos(g)*d+(In(i)-.5)*m,f+(In(i)-.5)*m,Math.sin(g)*d+(In(i)-.5)*m],x=Math.hypot(...M);i.nodos.push({p:M.map(v=>ts(v/x,5)),v:[],d:0,k:null,n:0,tr:n.salvaje+Math.floor(In(i)*4),rel:0,vida:0,mx:Ai(0),cr:0,mu:0,mv:0,to:0,fx:null,ft:0,ax:null,av:0,auto:-1,ao:0})}let a=1.22*Math.sqrt(4*Math.PI/s),l=(u,f)=>Ei(i.nodos[u].p,i.nodos[f].p);i.nodos.forEach((u,f)=>i.nodos.forEach((d,g)=>{g>f&&l(f,g)<a&&(u.v.push(g),d.v.push(f))}));let o=[0,0,0];i.nodos.forEach((u,f)=>i.nodos.forEach((d,g)=>{let m=l(f,g);g>f&&m>o[2]&&(o=[f,g,m])}));let c=[[1,o[0]],[2,o[1]]];if(t==="coop"){let u=[-9,0];i.nodos.forEach((f,d)=>{if(d===o[0]||d===o[1])return;let g=l(d,o[0]),m=Math.min(g,1.15)*2+l(d,o[1]);g>a*1.5&&m>u[0]&&(u=[m,d])}),c.push([3,u[1]])}for(let[u,f]of c)Object.assign(i.nodos[f],{d:u,k:"corazon",n:1,tr:24,vida:hi("corazon",1).vida});for(let[u,f]of c)i.nodos[f].v.filter(d=>!i.nodos[d].d).sort((d,g)=>l(d,f)-l(g,f)).slice(0,2).forEach(d=>Object.assign(i.nodos[d],{d:u,tr:0}));gr(i,"adultos")&&(i.era=[0,2,2,2]),gr(i,"sequia")&&(i.savia=[0,140,140,140]),i.savia[1]+=15*Zo(i,1,0);for(let[,u]of c)i.nodos[u].vida=ii(i,i.nodos[u]);if(n.meta&&n.meta.t==="rescate"){let u=[9,-1];i.nodos.forEach((f,d)=>{if(f.d)return;let g=Math.abs(l(d,o[0])-l(d,o[1]))+.15*Math.max(l(d,o[0]),l(d,o[1]));g<u[0]&&(u=[g,d])}),i.oro=u[1],i.nodos[i.oro].tr=n.salvaje+8}if(Number.isInteger(n.jefe)){let u=Bi[n.jefe];i.jefe={c:n.jefe,d:2,n:u.n,max:u.n,mx:Ai(0),i:o[1],a:-1,t:0,esp:6,hab:u.cada,pos:i.nodos[o[1]].p}}return i}function of(n,e,t,i){let s=n.nodos[t];return!s||s.d!==e||s.k||!rn[i]||!mr(n,e,i)||n.savia[e]<rn[i].costo?!1:(n.savia[e]-=rn[i].costo,s.k=i,s.n=1,s.rel=0,s.vida=ii(n,s),!0)}function lf(n,e,t){let i=n.nodos[t];if(!i||i.d!==e||!i.k||i.k==="corazon"||i.n>=tl(n,e))return!1;let s=el(i);return n.savia[e]<s?!1:(n.savia[e]-=s,i.n++,i.vida=ii(n,i),!0)}var T0=(n,e,t)=>{let i=n.nodos[t];return i&&i.d===e&&i.k==="corazon"?i:null};function w0(n,e,t){let i=n.nodos[t];if(!i||i.d!==e||!i.k||i.k==="corazon")return!1;let s=Jo(i);return n.savia[e]=Math.min(999,n.savia[e]+s),i.k=null,i.n=0,i.vida=0,i.cr=0,s||!0}function cf(n,e,t,i){let s=n.nodos[t];return!s||s.d!==e||!xr(s.k)||!Ti[i]||s.cr===i||Ti[i].era>n.era[e]||n.savia[e]<Ua?!1:(n.savia[e]-=Ua,s.cr=i,!0)}function uf(n,e,t){let i=T0(n,e,t);return!i||i.mu>=3||n.savia[e]<jr.costo[i.mu]?!1:(n.savia[e]-=jr.costo[i.mu],i.mu++,i.mv=qr(i),!0)}function hf(n,e,t){let i=T0(n,e,t);return!i||i.to>=3||n.savia[e]<Ws.costo[i.to]?!1:(n.savia[e]-=Ws.costo[i.to],i.to++,!0)}function df(n,e,t){let i=n.era[e];if(i>=4||n.savia[e]<Ss[i]||!ka[i+1].some(s=>s[0]===t))return!1;n.savia[e]-=Ss[i],n.era[e]++,n.mut[e].push(t);for(let s of n.nodos)s.d===e&&s.k==="corazon"&&(s.vida=Math.min(ii(n,s),s.vida+40));return!0}function Va(n,e,t,i){if(t===i)return null;let s={[t]:-1},r=[t];for(;r.length;){let a=r.shift();for(let l of n.nodos[a].v)if(!(l in s)){if(s[l]=a,l===i){let o=[i],c=a;for(;c!==-1;)o.unshift(c),c=s[c];return o}En(n,n.nodos[l].d,e)&&r.push(l)}}return null}var Ha=(n,e,t)=>!!n.jefe&&n.jefe.n>0&&n.nodos[t].k==="corazon"&&!En(n,n.nodos[t].d,e),vr=(n,e)=>!!n.jefe&&n.jefe.n>0&&n.jefe.a<0&&n.jefe.i===e;function ff(n,e,t,i){let s=n.nodos[t];return!s||s.d!==e||i===t||i>=0&&(!n.nodos[i]||!En(n,n.nodos[i].d,e))?!1:(s.auto=i,s.ao=e,!0)}function C0(n,e,t){let i=0;return n.nodos.forEach((s,r)=>{s.d===e&&r!==t&&(xr(s.k)||nl(n,s)>0)&&(i+=ff(n,e,r,t)?1:0)}),n.nodos[t]&&(n.nodos[t].auto=-1),i}function zM(n,e){n.nodos.forEach((t,i)=>{if(!(t.auto>=0))return;let s=n.nodos[t.auto];if(t.d!==t.ao||!s){t.auto=-1;return}if(!En(n,s.d,t.d)){e.push({e:"sinauto",i,d:t.d}),t.auto=-1;return}if(t.ax||vr(n,i))return;let r=Jr(n,t);r>=5&&Oa(n,t.d,i,t.auto,(r-1)/Math.max(1,t.tr-sf(n,t)))})}function Oa(n,e,t,i,s=1){let r=n.nodos[t];if(!r||!n.nodos[i]||r.d!==e||Ha(n,e,i)||n.esc.some(o=>o.sitio&&o.ruta[o.i]===t))return 0;let a=Jr(n,r,s);if(a<1)return 0;let l=Va(n,e,t,i);return l?(r.tr-=a,n.esc.push({id:n.id++,d:e,n:a,ruta:l,i:0,t:0,v:r.k==="liana"?1.35+.25*r.n:1,mx:r.mx.slice(),sitio:!1,pelea:!1}),a):0}var _r=(n,e,t)=>n.nodos[t].v.filter(i=>n.nodos[i].d===e),sl=(n,e,t,i=1)=>_r(n,e,t).reduce((s,r)=>s+Jr(n,n.nodos[r],i),0),F0=(n,e,t)=>{let i={tr:0,mx:Ai(0)};for(let s of _r(n,e,t))Gu(i,Jr(n,n.nodos[s]),n.nodos[s].mx);return i.mx};function pf(n,e,t,i=1){return _r(n,e,t).reduce((s,r)=>s+Oa(n,e,r,t,i),0)}function R0(n,e,t,i=1){return n.nodos.reduce((s,r,a)=>s+(r.d===e&&a!==t?Oa(n,e,a,t,i):0),0)}function Ku(n,e,t){if(!Array.isArray(t)||n.fin)return!1;let[i,s,r]=t,a=Number.isInteger(s)&&s>=0&&s<n.nodos.length;if(i==="evolucionar")return typeof s=="string"&&df(n,e,s);if(!a)return!1;if(i==="construir")return typeof r=="string"&&Object.hasOwn(rn,r)&&of(n,e,s,r);if(i==="subir")return lf(n,e,s);if(i==="vender")return w0(n,e,s);if(i==="muro")return uf(n,e,s);if(i==="torre")return hf(n,e,s);if(i==="auto")return Number.isInteger(r)&&r<n.nodos.length&&ff(n,e,s,Math.max(-1,r));if(i==="todos")return n.nodos[s].d===e&&C0(n,e,s);if(i==="clase")return Number.isInteger(r)&&cf(n,e,s,r);let l=r===.5?.5:1;return i==="atacar"?En(n,e,n.nodos[s].d)?!1:pf(n,e,s,l):i==="reunir"&&En(n,e,n.nodos[s].d)?R0(n,e,s,l):!1}var I0=(n,e)=>Math.max(.6,1.1+(e.k==="corazon"?1.4:e.k?hi(e.k,e.n).defensa:0)+(e.k==="roble"?.2*e.n:e.k==="loto"?-.35:0)+(e.d?.12*$u(n,e,"roble"):0)),Hu=.42;function rl(n,e,t,i,s=F0(n,e,t)){let r=n.nodos[t],a=Ms(n,e)*Gn(s,"atq"),l=Ni(n,e)*Gn(s,"vid"),o=Ms(n,e)*Gn(s,"rom"),c=Ms(n,r.d)*Gn(r.mx,"atq")*I0(n,r);if(vr(n,t)){let u=n.jefe;return i*i*a*Hs*l/(2*Bi[u.c].pega*u.n)}if(Ha(n,e,t))return 0;if(r.k==="bomba"&&(i-=Math.min(i,(6+6*r.n)*.5)),r.k&&r.d&&i>0){let u=hi(r.k,bs(n,r));r.mv>0&&(i=Math.max(0,i-(r.tr*c*Hs*.6+u.ataque)/l*r.mv/(i*o*Hu))),i>0&&(i=Math.max(0,i-u.ataque*r.vida*(1+u.defensa)/(i*o*Hu))),r.to&&(i=Math.max(0,i-Ws.pega[r.to-1]*9))}return r.tr<.5?i>0?9:0:i*i*a*l/(r.tr*r.tr*c*Ni(n,r.d)*Gn(r.mx,"vid"))}function Qu(n,e){let t=n.nodos[e.ruta[e.i]].p;if(e.sitio||e.i>=e.ruta.length-1)return t;let i=n.nodos[e.ruta[e.i+1]].p,s=Ei(t,i),r=Math.sin(s),a=Math.sin((1-e.t)*s)/r,l=Math.sin(e.t*s)/r;return[t[0]*a+i[0]*l,t[1]*a+i[1]*l,t[2]*a+i[2]*l]}function kM(n,e,t){let i=gr(n,"bombardeo")?{...mn[n.pl.amb],golpe:["rayo","lava","hielo","meteorito","fuego"],cada:4.5}:mn[n.pl.amb],s=n.cl;if(i.general&&!i.fijo&&(s.g-=e,s.g<=0&&(s.on=s.on?null:i.general,s.g=s.on?y0:BM-y0,t.push({e:"clima",on:s.on?1:0}))),i.golpe&&(s.t-=e,s.t<=0)){let r=n.nodos.map((o,c)=>c).filter(o=>n.nodos[o].k!=="corazon"&&!n.nodos[o].ax&&!n.nodos[o].fx),a=r.filter(o=>n.nodos[o].d),l=a.length&&In(n)<.7?a:r;if(s.t=i.cada*(.75+In(n)*.5),l.length){let o=l[Math.floor(In(n)*l.length)],c=n.nodos[o];c.ax=i.golpe[Math.floor(In(n)*i.golpe.length)],c.av=jo[c.ax].aviso,t.push({e:"aviso",i:o,x:Si.indexOf(c.ax),d:c.d})}}n.nodos.forEach((r,a)=>{if(!r.ax||(r.av-=e,r.av>0))return;let l=jo[r.ax];if(t.push({e:"golpe",i:a,x:Si.indexOf(r.ax),d:r.d}),l.dura&&(r.fx=r.ax,r.ft=l.dura),l.mata){r.tr*=1-l.mata;for(let o of n.esc)o.sitio&&o.ruta[o.i]===a&&(o.n*=1-l.mata)}r.ax==="meteorito"&&r.k&&(--r.n<1&&(r.k=null,r.n=0),r.vida=Math.min(r.vida,ii(n,r))),r.ax=null,r.av=0})}var Hs=.34;function mf(n,e){let t=WM(n,e);if(n.espejo||!n.cta)return t;for(let i of t)i.e==="captura"&&(i.d===1?n.cta.to++:i.antes===1&&n.cta.pe++);return t}function GM(n,e){n.cta&&(n.nodos.forEach(s=>{if(s.d!==1||s.fx==="hielo")return;let r=Na(n,s),a=s.k==="flor"?1.2*s.n*r:s.k==="loto"?2.4*s.n*r:s.k==="madre"?s.n*r:0;Vs(n,s.k,"s",a)}),n.cta.sa+=il(n,1),Math.round(n.t)%5===0&&n.cta.his.length<720&&n.cta.his.push([n.nodos.filter(s=>s.d===1).length,n.nodos.filter(s=>s.d===2).length])),zM(n,e);let t=n.pl.meta;if(!t||n.fin)return;let i=!1;t.t==="conquista"?i=n.nodos.filter(s=>s.d===1).length>=t.v:t.t==="aguante"?i=n.t>=t.v:t.t==="rescate"&&(n.mt=n.nodos[n.oro].d===1?n.mt+1:0,i=n.mt>=t.v),i&&(n.fin=1,e.push({e:"fin",d:1}))}function VM(n,e,t){let i=n.jefe,s=n.nodos,r=Bi[i.c];if(i.n<=0)return;let a=c=>s[c].d&&!En(n,s[c].d,2),l=n.t<75;if(i.a>=0){let c=s[i.i].p,u=s[i.a].p,f=Ei(c,u);if(i.t+=.06*e/f,i.t>=1)i.i=i.a,i.a=-1,i.t=0,i.esp=11,i.pos=s[i.i].p,t.push({e:"pisa",i:i.i,d:s[i.i].d}),s[i.i].d||(Object.assign(s[i.i],{d:2,tr:5,mx:Ai(0),cr:0}),t.push({e:"captura",i:i.i,d:2,antes:0}));else{let d=Math.sin(f),g=Math.sin((1-i.t)*f)/d,m=Math.sin(i.t*f)/d;i.pos=[0,1,2].map(M=>c[M]*g+u[M]*m)}return}let o=s[i.i];if(i.pos=o.p,a(i.i)){let c=o.tr*Ms(n,o.d)*Gn(o.mx,"atq")*Hs*e+(o.k?hi(o.k,bs(n,o)).ataque*2*e:0);if(i.n-=c,o.d===1&&n.cta&&(n.cta.ma+=c),o.mv>0)o.mv=Math.max(0,o.mv-r.pega*2.5*e);else if(o.tr=Math.max(0,o.tr-r.pega*e/(Ni(n,o.d)*Gn(o.mx,"vid"))),o.tr<=.4&&o.k&&(o.vida-=r.pega*2*e),o.tr<=.4&&(!o.k||o.vida<=0)){let u=o.d,f=o.k==="corazon";if(Object.assign(o,{d:2,tr:5,mx:Ai(0),cr:0,mu:0,mv:0,to:0}),(f||o.k&&--o.n<1)&&(o.k=null,o.n=0),o.vida=ii(n,o)*.4,t.push({e:"captura",i:i.i,d:2,antes:u}),f){n.fin=2,t.push({e:"fin",d:2});return}}}else if(!l&&(i.esp-=e,i.esp<=0&&!n.esc.some(c=>c.sitio&&c.ruta[c.i]===i.i))){let c=HM(n,i.i,a);c&&c.length>1?(i.a=c[1],i.t=0):i.esp=4}if(!l&&(i.hab-=e)<=0){i.hab=r.cada;let c=i.c===4?Math.floor(In(n)*4):i.c,u=s.map((f,d)=>d).filter(f=>s[f].d===1&&s[f].k!=="corazon").sort((f,d)=>Ei(s[f].p,i.pos)-Ei(s[d].p,i.pos));if(c===0){for(let f of[i.i,...o.v])a(f)&&(s[f].tr*=.7);t.push({e:"jefe",i:i.i,x:0})}else if(c===1&&o.d===2){let f=0;for(let d of u){if(f>1)break;let g=Va(n,2,i.i,d);g&&(f++,n.esc.push({id:n.id++,d:2,n:5+2*n.era[2]+i.c,ruta:g,i:0,t:0,v:1,mx:Ai(0),sitio:!1,pelea:!1}))}t.push({e:"jefe",i:i.i,x:1})}else if(c===2&&!a(i.i)){let f=s.map((d,g)=>g).filter(d=>d!==i.i&&!a(d)&&s[d].k!=="corazon"&&s[d].v.some(a));if(f.length){let d=i.i;i.i=f[Math.floor(In(n)*f.length)],i.pos=s[i.i].p,i.esp=5,s[i.i].d||(Object.assign(s[i.i],{d:2,tr:5,mx:Ai(0),cr:0}),t.push({e:"captura",i:i.i,d:2,antes:0})),t.push({e:"jefe",i:i.i,x:2,de:d})}}else if(c===3){let f=u.slice(0,2).filter(d=>!s[d].fx);for(let d of f)s[d].fx="hielo",s[d].ft=7;f.length&&t.push({e:"jefe",i:f[0],x:3})}}}function HM(n,e,t){let i={[e]:-1},s=[e];for(;s.length;){let r=s.shift();if(r!==e&&t(r)){let a=[],l=r;for(;l!==-1;)a.unshift(l),l=i[l];return a}for(let a of n.nodos[r].v)a in i||(i[a]=r,s.push(a))}return null}function WM(n,e){let t=[];if(n.fin)return t;n.t+=e;let i=n.nodos;n.espejo||kM(n,e,t);for(let a of[1,2,3])n.savia[a]=Math.min(999,n.savia[a]+il(n,a)*e);let s=new Set(n.esc.filter(a=>a.sitio).map(a=>a.ruta[a.i]));n.jefe&&n.jefe.n>0&&n.jefe.a<0&&s.add(n.jefe.i),i.forEach((a,l)=>{if(a.fx){let u=jo[a.fx];if(u.quema){a.tr*=1-u.quema*e;for(let f of n.esc)f.ruta[f.i]===l&&(f.sitio||f.t<.2)&&(f.n*=1-u.quema*e)}a.ft-=e,a.ft<=0&&!n.espejo&&(a.fx=null,a.ft=0)}if(!a.d)return;let o=s.has(l);if(a.k&&a.fx!=="hielo"){let u=hi(a.k,bs(n,a)).cura;for(let f of a.v){let d=i[f];d.k&&En(n,d.d,a.d)&&(u+=hi(d.k,bs(n,d)).cura*.3)}a.vida=Math.min(ii(n,a),a.vida+u*(o?.4:1)*e)}if(o)return;let c=nl(n,a);if(a.mu&&a.mv<qr(a)&&(a.mv=Math.min(qr(a),a.mv+.5*e)),a.tr<c){let u=E0(n,a);if(u>0){let f=Math.min(c-a.tr,u*Ti[a.cr].cri*e);Gu(a,f,Ai(a.cr)),a.d===1&&n.cta&&(n.cta.cr+=f,a.k&&Vs(n,a.k,"b",f))}}});for(let a of n.esc)a.pelea=a.sitio,a.pos=Qu(n,a);for(let a=0;a<n.esc.length;a++)for(let l=a+1;l<n.esc.length;l++){let o=n.esc[a],c=n.esc[l];if(En(n,o.d,c.d)||Ei(o.pos,c.pos)>.11)continue;o.pelea=c.pelea=!0;let u=o.n*Ms(n,o.d)*Gn(o.mx,"atq")*Hs*e/(Ni(n,c.d)*Gn(c.mx,"vid")),f=c.n*Ms(n,c.d)*Gn(c.mx,"atq")*Hs*e/(Ni(n,o.d)*Gn(o.mx,"vid"));c.n-=u,o.n-=f}let r=i.filter(a=>a.k==="helecho"&&a.fx!=="hielo");for(let a of n.esc)if(!(a.n<=.4)){if(a.max=Math.max(a.max||0,a.n),a.pelea&&a.mx[5]>0&&(a.n=Math.min(a.max,a.n+a.n*a.mx[5]*.07*e)),a.sitio){let l=a.ruta[a.i],o=i[l];if(En(n,o.d,a.d)){Gu(o,a.n,a.mx),a.n=0;continue}let c=Ni(n,a.d)*Gn(a.mx,"vid"),u=Ms(n,a.d)*Gn(a.mx,"atq"),f=Ms(n,a.d)*Gn(a.mx,"rom"),d=o.k&&o.d?hi(o.k,bs(n,o)):null,g=o.mv>0;if(vr(n,l)&&!En(n,a.d,2)){let x=n.jefe,v=n.esc.filter(A=>A.sitio&&A.ruta[A.i]===l).length;x.n-=a.n*u*Hs*e,a.d===1&&n.cta&&(n.cta.ma+=a.n*u*Hs*e),a.n-=Bi[x.c].pega*e/c/v;continue}let m=a.n*u*Hs*e/(Ni(n,o.d)*Gn(o.mx,"vid")),M=o.tr*Ms(n,o.d)*Gn(o.mx,"atq")*I0(n,o)*Hs*(g?.6:1)*e/c;if(g?(o.mv=Math.max(0,o.mv-a.n*f*Hu*e),o.mv||t.push({e:"muro",i:l,d:o.d})):(o.tr-=m,a.d===1&&n.cta&&(n.cta.ma+=m)),a.n-=M,o.d===1&&n.cta&&(n.cta.ma+=M),o.mx[5]>0&&o.tr>.4&&(o.tr+=o.tr*o.mx[5]*.05*e),d&&(a.n-=d.ataque*e/c,o.d===1&&Vs(n,o.k,"m",d.ataque*e/c),!g&&o.tr<=.4&&a.n>.4&&(o.tr=Math.max(0,o.tr),o.vida-=a.n*f*Hu*e/(1+d.defensa))),n.espejo){o.vida=Math.max(o.vida,.5),d||(o.tr=Math.max(o.tr,.5)),a.n=Math.max(a.n,.5);continue}if(o.tr<=.4&&a.n>.4&&!g&&(!d||o.vida<=0)){let x=o.d,v=o.k,A=v==="bomba"?6+6*o.n:0;if(o.d=a.d,o.tr=a.n,o.mx=a.mx.slice(),o.cr=0,o.mu=o.mv=o.to=0,a.n=0,A&&(o.tr=Math.max(1,o.tr-A),o.k=null,o.n=0,t.push({e:"bum",i:l,d:x})),v==="corazon"?(n.fin=n.eq[a.d],o.k=null,o.n=0):o.k&&--o.n<1&&(o.k=null,o.n=0),o.vida=ii(n,o)*.4,t.push({e:"captura",i:l,d:o.d,antes:x}),n.fin)return t.push({e:"fin",d:n.fin}),t}}else if(!a.pelea){let l=i[a.ruta[a.i]].p,o=i[a.ruta[a.i+1]].p,c=S0(n,a.d)*a.v*Gn(a.mx,"vel"),u=1;for(let f of r)f.d&&!En(n,f.d,a.d)&&Ei(f.p,a.pos)<.8&&(u=Math.min(u,.75-.12*f.n));if(a.t+=c*u*e/Ei(l,o),a.t>=1){a.t=0,a.i++;let f=i[a.ruta[a.i]];En(n,f.d,a.d)?a.i===a.ruta.length-1&&(Gu(f,a.n,a.mx),a.n=0):(a.sitio=!0,t.push({e:"sitio",i:a.ruta[a.i],d:a.d,contra:f.d}))}}}if(i.forEach((a,l)=>XM(n,a,l,e,t)),!n.espejo&&(n.jefe&&(VM(n,e,t),n.jefe.n<=0&&!n.fin&&(n.jefe.n=0,n.fin=1,t.push({e:"cae",p:n.jefe.pos,d:1},{e:"fin",d:1}))),!n.fin&&(n.tc+=e)>=1&&(n.tc-=1,GM(n,t)),n.fin))return t;for(let a of n.esc)a.n<=.4&&a.n!==0&&t.push({e:"baja",p:a.pos,d:a.d});if(n.esc=n.esc.filter(a=>a.n>.4),!n.espejo&&n.cpu.length&&(n.tIA+=e,n.tIA>=n.pl.cada)){n.tIA=0;for(let a of n.cpu)P0(n,a,t)}return t}var Kd=(n,e,t)=>{let i=null;for(let s of n.jefe&&n.jefe.n>0?[...n.esc,n.jefe]:n.esc)if(!En(n,s.d,e.d)&&s.n>.4){let r=Ei(e.p,s.pos||Qu(n,s));r<t&&(t=r,i=s)}return i};function XM(n,e,t,i,s){if(!e.k||!e.d||e.fx==="hielo")return;let r=Na(n,e),a=A0(n),l=o=>(e.rel+=i,e.rel<o?!1:(e.rel=0,!0));if(e.to){let o=Kd(n,e,.75*a);if(o){let c=Ws.pega[e.to-1]*i/(Ni(n,o.d)*Gn(o.mx,"vid"));o.n-=c,e.d===1&&Vs(n,"corazon","m",c),l(.5)&&s.push({e:"tiro",i:t,a:o.pos,d:e.d})}}if(e.k==="espino"){if(n.cl.on==="arena")return;let o=Kd(n,e,.72*a);if(o){let c=.42*e.n*r*(Ga(n,e.d,"espinas")?2:1)*i/Ni(n,o.d);o.n-=c,e.d===1&&Vs(n,e.k,"m",c),l(.55)&&s.push({e:"tiro",i:t,a:o.pos,d:e.d})}}else if(e.k==="magma"){let o=!1;for(let c of n.esc)c.sitio&&!En(n,c.d,e.d)&&(c.ruta[c.i]===t||e.v.includes(c.ruta[c.i]))&&(c.n-=.8*e.n*r*i/Ni(n,c.d),o=c,e.d===1&&Vs(n,e.k,"m",.8*e.n*r*i/Ni(n,c.d)));o&&l(.4)&&s.push({e:"tiro",i:t,a:o.pos,d:e.d})}else if(e.k==="carnivora"){if(e.rel=Math.min(7,e.rel+i),e.rel>=7){let o=Kd(n,e,.55*a);o&&(e.rel=0,e.d===1&&Vs(n,e.k,"m",Math.min(o.n,(2+2*e.n)*r)),o.n-=(2+2*e.n)*r,s.push({e:"mordida",i:t,a:o.pos,d:e.d}))}}else{if(n.espejo)return;if(e.k==="catapulta"){if(l(6)){let o=null,c=1.2*a;for(let u of n.nodos)if(u.d&&!En(n,u.d,e.d)&&(u.tr>=1||u.k)){let f=Ei(u.p,e.p);f<c&&(c=f,o=u)}o&&(o.tr<1&&(o.vida=Math.max(1,o.vida-4*e.n*r)),e.d===1&&Vs(n,e.k,"m",Math.min(o.tr,2*e.n*r)),o.tr=Math.max(0,o.tr-2*e.n*r),s.push({e:"lanza",i:t,a:o.p,d:e.d}))}}else if(e.k==="diente"&&l(15-3*e.n)){let o=e.v.filter(c=>!En(n,n.nodos[c].d,e.d)&&n.nodos[c].k!=="corazon").sort((c,u)=>n.nodos[c].tr-n.nodos[u].tr);if(o.length&&n.nodos[o[0]].k&&n.nodos[o[0]].tr<1&&n.nodos[o[0]].vida>8){let c=n.nodos[o[0]];s.push({e:"lanza",i:t,a:c.p,d:e.d}),c.vida-=5*e.n*r}else if(o.length){let c=n.nodos[o[0]];if(s.push({e:"lanza",i:t,a:c.p,d:e.d}),e.d===1&&Vs(n,e.k,"m",Math.min(c.tr,2*e.n*r)),c.tr-=2*e.n*r,c.tr<=.4){let u=c.d;c.d=e.d,c.tr=2,c.mx=Ai(0),c.cr=0,c.k&&--c.n<1&&(c.k=null,c.n=0),c.vida=ii(n,c)*.4,s.push({e:"captura",i:o[0],d:e.d,antes:u})}}}}}function P0(n,e,t=[]){let i=n.nodos,s=i.map((x,v)=>v).filter(x=>i[x].d===e),r=x=>i[x].v.some(v=>!En(n,i[v].d,e)),a=x=>s.filter(v=>i[v].k===x).length,l=x=>x&&!En(n,x,e);for(let x of n.esc){if(!l(x.d))continue;let v=x.ruta[x.ruta.length-1];if(i[v].d===e&&x.n>i[v].tr*.9&&(i[v].k||In(n)<.4)){let A=x.n*1.2-i[v].tr;for(let P of _r(n,e,v))A>0&&(A-=Oa(n,e,P,v,1))}}let o=n.era[e],c=a("flor")+a("loto"),u=a("nido")+a("hongo")+a("madre");if(o<4&&c>=o&&(u>=1||!mr(n,e,"nido"))&&n.savia[e]>=Ss[o]){let x=ka[o+1];df(n,e,x[In(n)<.5?0:1][0])&&t.push({e:"evoluciona",d:e})}let f=n.pl.num===0?!n.pl.tuto:n.pl.num>8,d=s.find(x=>i[x].k==="corazon");if(f&&d!==void 0&&c>2&&In(n)<.12){let x=i[d];x.mu<=x.to&&x.mu<o?uf(n,e,d):x.to<o-1&&hf(n,e,d)}if(n.pl.num!==0?n.pl.num>4:!n.pl.tuto){let x=s.filter(v=>xr(i[v].k)&&!i[v].cr);x.length&&n.savia[e]>70&&In(n)<.2&&cf(n,e,x[Math.floor(In(n)*x.length)],1+Math.floor(In(n)*(o<2?2:o<3?4:5)))}if(!(o<4&&c>=o+1&&u>=2&&In(n)<.6))for(let x=0;x<2;x++){let v=s.filter(A=>!i[A].k);if(v.length){let A=v.find(D=>r(D)),P=v.find(D=>!r(D)),C=c<=u||!mr(n,e,"nido")?mr(n,e,"nido")||c<s.length/2.5?"flor":"espino":"nido";if(a("espino")<s.length/6&&c>1&&A!==void 0&&(C="espino"),c>1&&(u>0||!mr(n,e,"nido"))&&In(n)<.4){let D=n.mazo[e].filter(T=>n.savia[e]>=rn[T].costo&&a(T)<=s.length/7&&(rn[T].lado==="frente"?A:P)!==void 0);D.length&&(C=D[Math.floor(In(n)*D.length)])}of(n,e,rn[C].lado==="frente"&&A!==void 0?A:P!==void 0?P:v[0],C)}else{let A=s.filter(P=>i[P].k!=="corazon"&&i[P].n<tl(n,e)).sort((P,C)=>i[P].n-i[C].n||(i[P].k==="nido"?-1:1))[0];A!==void 0&&lf(n,e,A)}}let m=n.cpu.includes(e)&&n.t<n.pl.espera,M=null;i.forEach((x,v)=>{if(En(n,x.d,e)||m&&x.d||Ha(n,e,v))return;let A=sl(n,e,v);if(A<3)return;let P=n.esc.some(T=>T.d===e&&T.ruta[T.ruta.length-1]===v),C=rl(n,e,v,A);if(C<1.5||P)return;let D=(vr(n,v)||n.oro===v&&e===1?10:x.k==="corazon"?9:x.k?3:1.5)+(x.d?1:0)+Math.min(3,C)*.4+In(n)-x.tr*.06;(!M||D>M[0])&&(M=[D,v])}),M&&pf(n,e,M[1]);for(let x of s)if(!r(x)&&i[x].tr>=5){let v=null;for(let A of s)if(r(A)&&A!==x){let P=Va(n,e,x,A);P&&(!v||P.length<v.length)&&(v=P)}v&&Oa(n,e,x,v[v.length-1])}}var gf={duelo:[0,2,1,3],coop:[0,3,2,1]},Wu=["captura","sitio","evoluciona","fin","clima","aviso","golpe","bum","lanza","mordida","muro","sinauto"];function xf(n,e=[],t=0){let i=gf[n.modo],s=a=>Math.round(a*10),r=a=>a.map(l=>Math.round(l*1e4));return{a:t,t:s(n.t),s:i.map(a=>s(n.savia[a])),e:i.map(a=>n.era[a]),m:i.map(a=>n.mut[a].map(l=>rf.indexOf(l))),f:n.fin?n.modo==="duelo"?3-n.fin:n.fin:0,c:[n.cl.on?1:0,s(n.cl.g)],n:n.nodos.map(a=>[i[a.d],Vu.indexOf(a.k),a.n,s(a.tr),Si.indexOf(a.fx),s(a.ft),Si.indexOf(a.ax),s(a.av),s(a.rel),s(a.vida),M0(a.mx),a.cr,a.mu,s(a.mv),a.to,a.auto??-1]),x:n.esc.map(a=>[a.id,i[a.d],s(a.n),a.i,Math.round(a.t*1e3),a.sitio?1:0,s(a.v),M0(a.mx),...a.ruta]),v:e.filter(a=>Wu.includes(a.e)).map(a=>[Wu.indexOf(a.e),a.i??0,a.e==="fin"?n.modo==="duelo"?3-a.d:a.d:a.e==="clima"?a.on:i[a.d]??0,a.x??i[a.antes??a.contra??0],...a.a?r(a.a):[]])}}var M0=n=>n.reduce((e,t)=>e*10+Math.min(9,Math.round(t*9)),0),b0=n=>{let e=[];n=Ut(n,0,999999);for(let i=0;i<Ba;i++)e.unshift(n%10),n=Math.floor(n/10);let t=e.reduce((i,s)=>i+s,0);return t?e.map(i=>i/t):Ai(0)},Ut=(n,e,t)=>Number.isFinite(n)?Math.max(e,Math.min(t,Math.round(n))):e;function vf(n,e){let t=n.nodos.length;if(!e||!Array.isArray(e.n)||e.n.length!==t||!Array.isArray(e.x)||!Array.isArray(e.s)||!Array.isArray(e.e)||!Array.isArray(e.m)||!Array.isArray(e.c))return null;n.t=Ut(e.t,0,1e6)/10;for(let s=1;s<4;s++)n.savia[s]=Ut(e.s[s],0,9990)/10,n.era[s]=Ut(e.e[s],1,4),n.mut[s]=(Array.isArray(e.m[s])?e.m[s]:[]).slice(0,3).map(r=>rf[Ut(r,0,5)]);n.cl.on=e.c[0]&&mn[n.pl.amb].general||null,n.cl.g=Ut(e.c[1],0,999)/10,e.n.forEach((s,r)=>{if(!Array.isArray(s))return;let a=n.nodos[r];a.d=Ut(s[0],0,3),a.k=Vu[Ut(s[1],0,Vu.length-1)],a.d||(a.k=null),a.n=a.k?Ut(s[2],1,3):0,a.tr=Ut(s[3],0,9999)/10,a.fx=Si[Ut(s[4],0,Si.length-1)],a.ft=Ut(s[5],0,999)/10,a.ax=Si[Ut(s[6],0,Si.length-1)],a.av=Ut(s[7],0,999)/10,a.rel=Ut(s[8],0,999)/10,a.vida=a.k?Ut(s[9],0,9999)/10:0,a.mx=b0(s[10]),a.cr=Ut(s[11],0,Ba-1),a.mu=Ut(s[12],0,3),a.mv=a.mu?Ut(s[13],0,9999)/10:0,a.to=Ut(s[14],0,3),a.auto=Ut(s[15],-1,t-1),a.ao=a.d}),n.esc=e.x.slice(0,200).filter(s=>Array.isArray(s)&&s.length>=10).map(s=>{let r=s.slice(8,8+t).map(o=>Ut(o,0,t-1)),a=Ut(s[3],0,r.length-1),l={id:Ut(s[0],0,1e9),d:Ut(s[1],1,3),n:Ut(s[2],1,9999)/10,ruta:r,i:a,t:Ut(s[4],0,1e3)/1e3,sitio:!!s[5]||a===r.length-1,v:Ut(s[6],5,30)/10,mx:b0(s[7])};return l.pelea=l.sitio,l.pos=Qu(n,l),l});let i=(Array.isArray(e.v)?e.v.slice(0,60):[]).filter(Array.isArray).map(s=>{let r=Wu[Ut(s[0],0,Wu.length-1)],a=Ut(s[3],0,9),l={e:r,i:Ut(s[1],0,t-1),d:Ut(s[2],0,3),on:s[2]?1:0,antes:Ut(s[3],0,3),contra:Ut(s[3],0,3),x:Math.min(a,Si.length-1)};return s.length>=7&&(l.a=s.slice(4,7).map(o=>Ut(o,-1e4,1e4)/1e4)),l});return n.fin=Ut(e.f,0,2),i}var _f=(n,e,t)=>({modo:n.modo,amb:e,dif:t,sem:n.semIni,mazo:n.mazo[gf[n.modo][1]],mazo2:n.mazo[1],p:n.nodos.flatMap(i=>i.p.map(s=>Math.round(s*1e4))),v:n.nodos.map(i=>i.v)});function yf(n){if(!n||!gf[n.modo]||!Array.isArray(n.p)||!Array.isArray(n.v))return null;let e=Ut(n.amb,0,mn.length-1),t=Ut(n.dif,0,2),i=a=>(Array.isArray(a)?a:[]).filter(l=>Ui.includes(l)).slice(0,ns),s=As(za(e,t,n.modo),{modo:n.modo,mazo:i(n.mazo),mazo2:i(n.mazo2)}),r=s.nodos.length;return n.p.length!==r*3||n.v.length!==r?null:(s.nodos.forEach((a,l)=>{let o=[0,1,2].map(u=>Ut(n.p[l*3+u],-1e4,1e4)/1e4),c=Math.hypot(...o)||1;a.p=o.map(u=>u/c),a.v=(Array.isArray(n.v[l])?n.v[l]:[]).slice(0,r).map(u=>Ut(u,0,r-1))}),s.espejo=!0,s.cpu=[],s)}var Mf=n=>{if(n.cta||(n.cta=af()),n.mej||(n.mej=[0,0,0,0,0]),Number.isFinite(n.tc)||(n.tc=n.mt=0),!n.pl.par){let e=Oi[n.pl.num-1];e&&(n.pl.par=e.par,n.pl.pierde=e.pierde),n.pl.meta={t:"corazon",v:0}}for(let e of n.nodos){(!Array.isArray(e.mx)||e.mx.length!==Ba)&&(e.mx=Ai(0));for(let t of["cr","mu","mv","to"])Number.isFinite(e[t])||(e[t]=0);Number.isInteger(e.auto)||(e.auto=-1,e.ao=0),Number.isFinite(e.vida)||(e.vida=e.d?ii(n,e):0)}for(let e of n.esc)(!Array.isArray(e.mx)||e.mx.length!==Ba)&&(e.mx=Ai(0));return n},bf={nombre:h("Tutorial"),amb:0,num:0,tuto:!0,n:12,ia:.35,cada:6,espera:1e6,salvaje:3,base:40,semilla:21,mazo:[]};var Xa={};bh(Xa,{DECO:()=>If,ESTRUCTURA:()=>is,arbolito:()=>rb,aro:()=>Cf,asteroide:()=>rh,azular:()=>sh,bicho:()=>cl,bichoG:()=>Wa,canto:()=>lb,detalle:()=>Ef,estructura:()=>Ff,florcita:()=>ab,jefe:()=>Pf,mata:()=>Tf,muro:()=>Mb,nube:()=>ih,oxidar:()=>hl,oxido:()=>H0,piedra:()=>wf,pincho:()=>ob,torres:()=>bb,tropa:()=>Rf});function U0(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},a={},l=n[0].morphTargetsRelative,o=new Rn;o.morphTargetsRelative=l;let c=0;for(let u=0;u<n.length;++u){let f=n[u],d=0,g=0;if(t!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let m in f.attributes){if(!i.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;r[m]===void 0&&(r[m]=[]),r[m].push(f.attributes[m]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(l!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let m in f.morphAttributes){if(!s.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[m].length!==n[0].morphAttributes[m].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+m+'" morph attribute.'),null;a[m]===void 0&&(a[m]=[]),a[m].push(f.morphAttributes[m]),g++}if(g!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(e){let m;if(t)m=f.index.count;else if(f.attributes.position!==void 0)m=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;o.addGroup(c,m,u),c+=m}}if(t){let u=0,f=[];for(let d=0;d<n.length;++d){let g=n[d].index;for(let m=0;m<g.count;++m)f.push(g.getX(m)+u);u+=n[d].attributes.position.count}o.setIndex(f)}for(let u in r){let f=L0(r[u]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;o.setAttribute(u,f)}for(let u in a){let f=a[u][0].length;if(f!==0){o.morphAttributes=o.morphAttributes||{},o.morphAttributes[u]=[];for(let d=0;d<f;++d){let g=[];for(let M=0;M<a[u].length;++M)g.push(a[u][M][d]);let m=L0(g);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;o.morphAttributes[u].push(m)}}}return o}function L0(n){let e,t,i,s=-1,r=0;for(let c=0;c<n.length;++c){let u=n[c];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=u.normalized),i!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let f=u.isInterleavedBufferAttribute?ni:u.gpuType;if(s===-1&&(s=f),s!==f)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}let a=new e(r),l=new vn(a,t,i),o=0;for(let c=0;c<n.length;++c){let u=n[c];if(u.isInterleavedBufferAttribute){let f=o/t;for(let d=0,g=u.count;d<g;d++)for(let m=0;m<t;m++){let M=u.getComponent(d,m);l.setComponent(d+f,m,M)}}else a.set(u.array,o);o+=u.count*t}return s!==void 0&&(l.gpuType=s),l}var B0=new Float64Array(1),D0=new Int32Array(B0.buffer);function al(n,e=1e-4){e=Math.max(e,Number.EPSILON);let t=n.getIndex(),i=Object.values(n.attributes),s=0;for(let T of i)s+=T.itemSize;let r=i.length>0?i[0].count:0,a=t?t.count:r,l=e*.5,o=Math.pow(10,Math.log10(1/e)),c=l*o,u=new Float64Array(r*s),f=0;for(let T of i){let y=T.itemSize;for(let R=0;R<r;R++)for(let W=0;W<y;W++){let F=Math.trunc(T.getComponent(R,W)*o+c)+0;u[R*s+f+W]=F===F?F:.5}f+=y}let d=1;for(;d<r*2;)d<<=1;let g=d-1,m=new Uint32Array(d).fill(4294967295),M=new Uint32Array(r).fill(4294967295),x=new Uint32Array(r),v=new Uint32Array(a),A=0;for(let T=0;T<a;T++){let y=t?t.getX(T):T,R=M[y];if(R===4294967295){let W=y*s,F=-2128831035;for(let X=0;X<s;X++)B0[0]=u[W+X],F^=D0[0]^D0[1],F=Math.imul(F,2654435761),F^=F>>>16;F=Math.imul(F,2246822507),F^=F>>>13,F=Math.imul(F,3266489909),F^=F>>>16;let V=F&g;for(;;){let X=m[V];if(X===4294967295){x[A]=y,R=A++,m[V]=y;break}let G=X*s,Q=!0;for(let j=0;j<s;j++)if(u[G+j]!==u[W+j]){Q=!1;break}if(Q){R=M[X];break}V=V+1&g}M[y]=R}v[T]=R}let P=x.subarray(0,A),C=new Map,D=n.clone();for(let T in n.attributes)D.setAttribute(T,N0(n.attributes[T],P,C));for(let T in n.morphAttributes)D.morphAttributes[T]=n.morphAttributes[T].map(y=>N0(y,P,C));return D.setIndex(A>65535?new Ur(v.buffer,1):new Nr(v,1)),D}function N0(n,e,t=new Map){let i=n.isInterleavedBufferAttribute,s=i?n.data:n,r=i?s.stride:n.itemSize,a=i?t.get(s):void 0;if(a===void 0){let o=new s.array.constructor(e.length*r);for(let c=0;c<e.length;c++)for(let u=0;u<r;u++)o[c*r+u]=s.array[e[c]*r+u];a=i?new s.constructor(o,r,s.meshPerAttribute):new n.constructor(o,n.itemSize,n.normalized,n.meshPerAttribute),a.setUsage(s.usage),i&&t.set(s,a)}let l=i?new n.constructor(a,n.itemSize,n.offset,n.normalized):a;return l.name=n.name,i||(l.gpuType=n.gpuType),l}var ol=(n,e,t)=>new Y(n,e,t),YM=new On,jM=new Yt,ll=0,si=(n,e)=>{let t=ll;ll=n;try{return e()}finally{ll=t}},qM=["#FFFFFF","#1B2540","#3A0D12","#4A1740"];function yn(n,e,t,i=3){if(n.attributes.uv){let f=n.attributes.uv,d=new Float32Array(f.count*3),g=i===7;qM.includes(e)&&i===3?i=0:ll===6?i=6:ll===4&&i===3&&(i=4),i===7&&(i=2);for(let m=0;m<f.count;m++)d[m*3]=i,d[m*3+1]=g?f.getY(m):f.getX(m),d[m*3+2]=g?f.getX(m):f.getY(m);n.setAttribute("aT",new vn(d,3))}n=n.index?n:al(n),n.attributes.uv&&n.deleteAttribute("uv"),n.computeBoundingBox();let s=n.attributes.position,r=new Float32Array(s.count*3),a=new ct(e),l=new ct(t||e),o=new ct,c=n.boundingBox.min.y,u=n.boundingBox.max.y-c||1;for(let f=0;f<s.count;f++)o.copy(a).lerp(l,(s.getY(f)-c)/u),r.set([o.r,o.g,o.b],f*3);return n.setAttribute("color",new vn(r,3)),n}var Z=(n,e=0,t=0,i=0,s=1,r=0,a=0,l=0)=>{let o=Array.isArray(s)?ol(...s):ol(s,s,s);return n.applyMatrix4(jM.compose(ol(e,t,i),YM.setFromEuler(new yi(r,a,l)),o))},Af=1.6,V0=.8,wi=Af,Ef=(n,e)=>{Af=wi=n,V0=e},ul=n=>{wi=V0;try{return n()}finally{wi=Af}},_e=(n,e,t,i=16)=>(i=Math.max(5,Math.round(i*wi)),yn(new Di(n,i,Math.max(4,Math.ceil(i*.7))),e,t)),hn=(n,e,t,i,s=8)=>yn(new Bs(n,e,s,3).translate(0,e/2,0),t,i,5),gn=(n,e,t,i=14)=>(i=wi>1.2&&i>12?Math.round(i*1.7):i,yn(new Fo(n.map(s=>new tt(...s)),i),e,t,2)),Bt=(n,e,t,i,s=!0)=>{let r=new Os(n.map(u=>ol(...u))),a=wi<.85?6:wi<1.2?11:18,l=wi<.85?5:wi<1.2?7:10,o=new ar(r,a,e,l,!1),c=o.attributes.position;if(s)for(let u=0;u<=a;u++){let f=r.getPointAt(u/a),d=1-u/a*.82;for(let g=0;g<=l;g++){let m=u*(l+1)+g;c.setXYZ(m,f.x+(c.getX(m)-f.x)*d,f.y+(c.getY(m)-f.y)*d,f.z+(c.getZ(m)-f.z)*d)}}return o.computeVertexNormals(),yn(o,t,i,7)},tn=(n,e,t,i)=>yn(new Di(1,wi<.85?6:wi<1.2?8:12,wi<.85?4:wi<1.2?6:9).scale(e,n/2,e*.28).translate(0,n/2,0),t,i,1),It=n=>U0(n),nh=Math.PI*2,_t=(n,e)=>Array.from({length:n},(t,i)=>e(i/n*nh,i)).flat();function ZM(n){let e=[gn([[1.15,0],[.62,.22],[.42,.7],[.36,1.2],[.5,1.7],[0,1.8]],"#8A4B6B","#E08A7A")];e.push(..._t(5,s=>[Bt([[Math.cos(s)*.3,.3,Math.sin(s)*.3],[Math.cos(s)*.9,.2,Math.sin(s)*.9],[Math.cos(s)*1.45,.02,Math.sin(s)*1.45]],.16,"#8A4B6B")]));let t=4+n*2,i=.75+n*.13;e.push(Z(_e(.95+n*.07,"#1F9E7A","#7BE39A",16),0,2.2,0,[1,.85,1])),e.push(..._t(t,(s,r)=>[Z(_e(.52+n*.03,r%2?"#2BB389":"#1B8F86",r%2?"#B6F27C":"#6FE0B0"),Math.cos(s)*i,1.95+r%3*.22,Math.sin(s)*i)])),e.push(..._t(3+n*2,s=>[Z(_e(.17,"#FF4D7E","#FFC2A8",8),Math.cos(s+.4)*(i+.5),2+Math.sin(s*3)*.35,Math.sin(s+.4)*(i+.5))]));for(let s=0;s<30+n*10;s++){let r=.95-1.5*(s+.5)/(30+n*10),a=Math.sqrt(1-r*r),l=s*2.4,o=i+.47+n*.02;e.push(Z(tn(.26+s%3*.05,.12,["#17876F","#2BB389","#5FCB7A"][s%3],"#D8F77A"),Math.cos(l)*a*o,2.12+r*.92,Math.sin(l)*a*o,1,0,-l,-1.1-r*.4))}return e.push(..._t(10,s=>[Bt([[Math.cos(s)*.62,.24,Math.sin(s)*.62],[Math.cos(s+.15)*.44,.8,Math.sin(s+.15)*.44],[Math.cos(s+.1)*.42,1.45,Math.sin(s+.1)*.42]],.045,"#5E2F4A","#C9786E",!1)]),..._t(5,(s,r)=>[Z(gn([[.05,0],[.06,.16],[.17,.17],[.13,.27],[0,.31]],"#FFE9C9",r%2?"#FFB45C":"#FF7A9C",10),Math.cos(s+.6)*1.18,.02,Math.sin(s+.6)*1.18,1+r%2*.4)])),n>1&&e.push(..._t(6,s=>[Z(tn(1,.3,"#FF7A9C","#FFE1C4"),Math.cos(s)*.25,2.95,Math.sin(s)*.25,1,0,-s,-.95)]),Z(_e(.32,"#FFC83D","#FFF2A8"),0,3.08,0)),n>2&&e.push(..._t(4,s=>[Bt([[Math.cos(s)*.7,2.3,Math.sin(s)*.7],[Math.cos(s)*1.7,2.9,Math.sin(s)*1.7],[Math.cos(s)*1.75,3.6,Math.sin(s)*1.75]],.13,"#1B8F86","#B6F27C"),Z(_e(.24,"#FFC83D","#FFF6C9"),Math.cos(s)*1.75,3.65,Math.sin(s)*1.75)])),n>3&&e.push(..._t(8,s=>[Z(tn(1.35,.34,"#7C4DE0","#FF9BD2"),Math.cos(s)*.3,3.05,Math.sin(s)*.3,1,0,-s,-.5)]),Z(_e(.42,"#FFF2A8","#FFFFFF"),0,3.7,0)),It(e)}function eh(n,e,t,i,s,r){n.push(Bt([[e*.3,0,t*.3],[e*.8,i*.5,t*.8],[e,i,t]],.1*s,"#1B8F6A","#7BE05A",!1)),n.push(Z(tn(.7*s,.22*s,"#2BB36B","#B6F27C"),e*.55,i*.35,t*.55,1,0,r,1),Z(tn(.7*s,.22*s,"#2BB36B","#B6F27C"),e*.55,i*.42,t*.55,1,0,r+2.6,1)),[..._t(9,l=>[Z(tn(.78,.24,"#FF9F1C","#FFE45C"),Math.cos(l)*.22,0,Math.sin(l)*.22,1,0,-l,-1.25)]),Z(_e(.34,"#B5462E","#FF8A4C"),0,.08,0,[1,.55,1])].forEach(l=>n.push(Z(l,e,i,t,s,.35,r,0)))}function JM(n){let e=[];return eh(e,0,0,1.5,1.05,0),n>1&&eh(e,.85,.35,1.05,.74,1.6),n>2&&(eh(e,-.75,.55,1.2,.78,4),eh(e,-.1,-.95,.85,.66,5.4)),It(e)}function $M(n){let e=[],t=(i,s,r)=>{[gn([[.35,0],[.78,.25],[.92,.75],[.72,1.3],[.36,1.62],[.42,1.78],[.3,1.74],[.2,1.5]],"#E0487C","#FFB59E",16),Z(_e(.27,"#4A1740"),0,.72,.78,[1,1.15,.45]),Z(gn([[.27,-.05],[.36,0],[.27,.06]],"#FFE3C2"),0,.72,.83,[1,1,1.15],Math.PI/2),..._t(6,a=>[Z(tn(.75,.28,"#159179","#8FEA8B"),Math.cos(a)*.55,.02,Math.sin(a)*.55,1,0,-a,-1.05)]),..._t(5,(a,l)=>[Z(_e(.1,"#FFE3C2","#FFF",6),Math.cos(a+.9)*.85,.8+l%2*.3,Math.sin(a+.9)*.85)])].forEach(a=>e.push(Z(a,i,0,s,r)))};return t(0,0,n>1?.95:1.05),n>1&&t(1,.5,.62),n>2&&t(-.95,.55,.68),It(e)}function KM(n){let e=[],t=1.7+n*.35;e.push(Bt([[0,0,0],[.22,t*.33,.1],[-.16,t*.66,-.08],[0,t,0]],.4,"#126E72","#4FD0A5"));for(let i=0;i<7+n*3;i++){let s=i*2.4,r=.25+i/(7+n*3)*(t-.6);e.push(Z(hn(.09,.5,"#F6E7B8","#FFFFFF",6),Math.cos(s)*.2,r,Math.sin(s)*.2,1,0,-s,-1.1))}return e.push(..._t(5,i=>[Z(tn(.62,.17,"#7C4DE0","#E59BFF"),Math.cos(i)*.12,t-.05,Math.sin(i)*.12,1,0,-i,-.65)]),Z(_e(.27+n*.04,"#C56BFF","#FFE3FF"),0,t+.25,0)),It(e)}var an="#4A1E1C",Zt="#A8412A",ki="#FF8A2B",Vn="#FFD45E",O0=(n,e,t,i)=>Bt([[Math.cos(n)*e,0,Math.sin(n)*e],[Math.cos(n)*e*1.5,t*.5,Math.sin(n)*e*1.5],[Math.cos(n)*e*.55,t,Math.sin(n)*e*.55]],i,an,Zt);function QM(n){let e=[gn([[1.5,0],[1.2,.35],[.6,.55],[.75,1],[.4,1.3]],an,Zt,9),Z(_e(.8+n*.06,"#FF5A1F",Vn,14),0,1.75,0),..._t(5+n,t=>[O0(t,.95,2.5+n*.35,.27)])];return e.push(..._t(9,(t,i)=>[Z(_e(.34,an,Zt,8),Math.cos(t)*1.02,.3+i%2*.16,Math.sin(t)*1.02,[.5,.9,1],0,-t,.5),Z(_e(.065,Vn,"#FFFFFF",6),Math.cos(t)*1.2,.42+i%2*.16,Math.sin(t)*1.2)]),..._t(7,t=>[Bt([[Math.cos(t)*.84,1.45,Math.sin(t)*.84],[Math.cos(t+.25)*.9,1.8,Math.sin(t+.25)*.9],[Math.cos(t)*.6,2.35,Math.sin(t)*.6]],.05,Vn,"#FFFFFF",!1)])),n>1&&e.push(..._t(7,t=>[Z(hn(.16,.9,Zt,ki,6),Math.cos(t)*1.25,.2,Math.sin(t)*1.25,1,0,-t,-.9)])),n>2&&e.push(..._t(4,t=>[O0(t+.4,1.4,2+n*.4,.2)])),It(e)}function eb(n){let e=[],t=(i,s,r)=>{[gn([[.85,0],[.5,.35],[.34,1.1],[.62,1.7],[.5,1.72],[.25,1.3]],an,Zt,9),Z(_e(.42,"#FF6A1F",Vn,9),0,1.6,0,[1,.4,1]),..._t(3,a=>[Bt([[Math.cos(a)*.45,1,Math.sin(a)*.45],[Math.cos(a)*1.05,.8,Math.sin(a)*1.05],[Math.cos(a)*1.05,0,Math.sin(a)*1.05]],.12,Zt,an,!1)])].forEach(a=>e.push(Z(a,i,0,s,r)))};return t(0,0,1),n>1&&t(1.05,.4,.65),n>2&&t(-.9,.65,.7),It(e)}function tb(n){return It([gn([[.6,0],[1,.5],[.85,1.1],[.4,1.35],[0,1.4]],an,Zt,9),..._t(3,e=>[Z(_e(.24,"#FF6A1F",Vn,8),Math.cos(e)*.82,.65,Math.sin(e)*.82,1)]),..._t(5+n*2,(e,t)=>[Z(hn(.17,.75+t%2*.35,Zt,ki,6),Math.cos(e)*.55,1,Math.sin(e)*.55,1,0,-e,-.55)])])}function nb(n){let e=1.9+n*.3;return It([gn([[.65,0],[.3,.4],[.2,1]],an,Zt,8),Bt([[0,.4,0],[.1,e*.7,0],[.55,e,0],[.95,e*.82,0]],.24,an,Zt),Z(_e(.23,"#FF5A1F",Vn,9),.55,e*.74,0),..._t(4,t=>[Z(hn(.12,.7,Zt,ki,6),Math.cos(t)*.4,.1,Math.sin(t)*.4,1,0,-t,-.8)])])}var is={1:{corazon:ZM,flor:JM,nido:$M,espino:KM},2:{corazon:QM,flor:eb,nido:tb,espino:nb}},cl=(n,e,t)=>ul(()=>si(4,()=>Wa(n,e,t))),H0=n=>ul(()=>si(6,()=>sb(n)));function ib(n){let e=[],t=i=>si(0,i);if(n===1&&e.push(...si(3,()=>[Z(_e(.47,"#6B4A3A","#D9A066",18),0,.5,-.08,[1.04,.88,.98]),..._t(8,(i,s)=>[Z(hn(.07,.2,"#FFE9B0","#FFFFFF",6),Math.cos(i)*.38,.66,Math.sin(i)*.36-.08,1,0,-i,-.9)]),Z(_e(.17,"#C98A4A","#FFE0A0",12),0,.93,-.08,[1,.5,1])])),n===2){for(let i of[-1,1])e.push(Z(tn(.85,.16,"#1F9E7A","#F4FF9A"),i*.14,.72,-.12,1,-.95,0,-i*.3),Z(tn(.5,.14,"#FFC83D","#FFF6C9"),i*.36,.35,-.2,1,-1.5,i*.5,-i*.7),Z(_e(.13,"#FFC83D","#FFE98A",8),i*.22,.06,.16,[.9,.55,1.9]));e.push(Z(tn(.6,.13,"#FFC83D","#FFF6C9"),0,.5,-.38,1,-1.75))}if(n===3&&e.push(Bt([[0,.4,.36],[0,.42,.56],[0,.47,.72]],.13,"#7C4DE0","#E59BFF",!1),Z(yn(new $i(.13,.045,8,14),"#C56BFF","#FFE3FF"),0,.475,.73,1,-.2),Z(_e(.2,"#7C4DE0","#E59BFF",12),.33,.3,.16),Z(_e(.2,"#7C4DE0","#E59BFF",12),-.33,.3,.16),...t(()=>[Z(_e(.075,"#B8FF5A","#F4FFD0",8),0,.48,.76)])),n===4&&si(0,()=>{e.push(Z(hn(.2,.62,"#8A93A8","#F4F8FF",14),0,.42,.36,1,Math.PI/2));for(let i=0;i<3;i++)e.push(Z(yn(new $i(.17-i*.05,.028,6,14),"#5A6478","#C9D4E8"),0,.42,.46+i*.16,1,0,0,i));for(let i of[-1,1])e.push(Z(_e(.15,"#FFB03A","#FFE45C",10),i*.4,.28,.22));e.push(Z(_e(.3,"#FFB03A","#FFE98A",14),0,.72,-.02,[1.1,.5,1.1]))}),n===5){e.push(..._t(8,i=>[Z(tn(.36,.12,"#FFFFFF","#FFD0E0"),Math.cos(i)*.1,.84,Math.sin(i)*.1-.02,1,0,-i,-1.05)]),Z(_e(.12,"#FFC83D","#FFF2A8",9),0,.9,-.02),Z(yn(new Ji(.24,.08,.05),"#FF5E8E","#FF9BB8"),0,.3,.5),Z(yn(new Ji(.08,.24,.05),"#FF5E8E","#FF9BB8"),0,.3,.5));for(let i of[-1,1])e.push(Z(tn(.4,.16,"#8FEAC0","#F4FFF0"),i*.36,.42,-.05,1,0,0,-i*1.1))}return e}function Wa(n,e,t=0){let i=[Z(_e(.42,"#17A088","#9CF08A",26),0,.42,0,[1,.92,1.08]),Z(_e(.3,"#FFE7C7","#FFF6E0",18),0,.3,.235,[.95,.78,.85])];for(let s of[-1,1])i.push(Z(_e(.135,"#FFFFFF","#FFFFFF",15),s*.16,.56,.33),Z(_e(.082,"#1B2540","#1B2540",14),s*.165,.57,.43),Z(_e(.03,"#FFFFFF","#FFFFFF",5),s*.165+.025,.605,.5),Z(_e(.06,"#FF8FA8","#FFB9B0",6),s*.27,.43,.36,[1,.7,.5]),Z(_e(.085,"#17A088","#7BE39A",6),s*.4,.33,.12,[.8,1.1,.8]),Z(_e(.05,"#0F8F7C","#2BB389",5),s*.22,.74,-.2,[1,.5,1]),Z(_e(.12,"#0F7F74","#0F7F74",7),s*.2,.07,.1,[1,.6,1.4]),Z(tn(.5,.15,"#2BB36B","#D8F77A"),s*.1,.76,0,1,-.25,0,-s*.55));if(i.push(Z(_e(.055,"#7A2440","#B5405E",8),0,.44,.455,[1.4,.6,.5]),Z(_e(.05,"#0F8F7C","#2BB389",5),0,.8,-.12,[1,.5,1])),e.includes("caparazon")&&i.push(Z(_e(.42,"#7A3FA8","#E07AD0",12),0,.5,-.14,[1.08,.92,.95]),..._t(5,s=>[Z(_e(.075,"#FFD9F2","#FFF",6),Math.cos(s)*.28,.72+Math.sin(s)*.1,-.42+Math.abs(Math.cos(s))*.13)])),e.includes("alas"))for(let s of[-1,1])i.push(Z(tn(.95,.3,"#5CD6FF","#EAFBFF"),s*.22,.55,-.2,1,-.5,s*.5,-s*1),Z(tn(.6,.2,"#9B8CFF","#EAFBFF"),s*.22,.45,-.25,1,-.7,s*.5,-s*1.7));if(n>2&&i.push(..._t(6,s=>[Z(tn(.3,.1,"#FF5E8E","#FFD0B0"),Math.cos(s)*.07,.82,Math.sin(s)*.07,1,0,-s,-1)]),Z(_e(.09,"#FFC83D","#FFF2A8",7),0,.87,0)),n>3)for(let s of[-1,1])i.push(Z(hn(.09,.5,"#FFF2C9","#FFFFFF",6),s*.3,.62,.1,1,.2,0,-s*.8),Z(_e(.16,"#FF8A5C","#FFC2A8",8),s*.42,.3,.2));return i.push(...ib(t)),It(i)}function sb(n){let e=[Z(_e(.36,an,Zt,16),0,.45,0,[1,.85,1.1]),si(0,()=>Z(_e(.2,"#FFFFFF","#FFFFFF",15),0,.5,.3)),Z(_e(.085,"#3A0D12","#3A0D12",12),0,.5,.47),Z(_e(.03,"#FFFFFF","#FFFFFF",5),.03,.54,.54),...[-.12,0,.12].map(t=>Z(hn(.03,.1,"#FFF0D0","#FFFFFF",4),t,.3,.36,1,Math.PI)),...[-1,1].map(t=>Z(_e(.05,ki,Vn,5),t*.28,.52,-.12))];e.push(..._t(5+n,(t,i)=>[Z(hn(.1,.38+n*.05,Zt,ki,5),Math.cos(t)*.2,.62,Math.sin(t)*.2-.08,1,0,-t,-.75)]));for(let t of[-1,1])for(let i of[-.2,.18])e.push(Bt([[t*.2,.4,i],[t*.58,.5,i*1.4],[t*.62,0,i*1.7]],.07,Zt,an));if(n>2)for(let t of[-1,1])e.push(Bt([[t*.15,.5,.3],[t*.5,.6,.62],[t*.16,.55,.85]],.09,Zt,Vn));return It(e)}var rb=()=>ul(()=>It([Bt([[0,0,0],[.05,.3,0],[0,.6,0]],.08,"#8A4B6B","#C97B6E",!1),Z(_e(.32,"#1B9A7C","#A6F07C",14),0,.82,0,[1,1.1,1]),Z(_e(.21,"#25B08A","#C9F77F",10),.25,.62,.08),Z(_e(.2,"#1F9E7A","#B6F27C",10),-.22,.72,.1),Z(_e(.17,"#25B08A","#D8F77A",9),.05,.98,-.2),...[[.2,.92,.2],[-.12,.7,.3],[.33,.6,.2]].map(([n,e,t])=>Z(_e(.05,"#FF5E7E","#FFC2A8",5),n,e,t))])),ab=()=>It([Bt([[0,0,0],[.02,.2,0],[0,.42,0]],.035,"#2BB36B","#7BE05A",!1),..._t(5,n=>[Z(tn(.25,.1,"#FFFFFF","#FFFFFF"),0,.42,0,1,0,-n,-1.2)]),Z(_e(.08,"#FFC83D","#FFF2A8",6),0,.45,0)]),ob=()=>si(6,()=>It([Z(hn(.16,.95,an,ki,6),0,0,0,1,.1,0,.12),Z(hn(.11,.6,an,Zt,6),.2,0,.1,1,.1,0,-.4),Z(hn(.09,.45,an,Zt,6),-.15,0,-.1,1,-.4,0,.4)])),lb=()=>It([Z(_e(.28,"#8E86B8","#D6CFF0",8),0,.1,0,[1.2,.7,1]),Z(_e(.17,"#7C74A8","#C9C1E8",7),.3,.06,.1,[1,.8,1.1])]),ih=()=>It([[0,0,0,.8],[.85,-.1,.1,.6],[-.8,-.12,-.05,.55],[.25,-.05,.6,.42],[.35,.4,-.1,.52],[-.4,.32,.12,.5],[1.35,-.2,-.05,.36],[-1.3,-.22,.05,.34],[-.35,-.1,.5,.4]].map(([n,e,t,i])=>Z(_e(i,"#D3E4FA","#FFFFFF",11),n,e,t))),Tf=()=>{let n=[],e=[];for(let i=0;i<5;i++){let s=i*1.26,r=Math.cos(s)*.05,a=Math.sin(s)*.05,l=.2+i%3*.05,o=Math.cos(s)*.1,c=Math.sin(s)*.1,u=.042,f=[r-u*Math.sin(s),0,a+u*Math.cos(s)],d=[r+u*Math.sin(s),0,a-u*Math.cos(s)],g=[r+o,l,a+c],m=[.74,.78,.7],M=[1.12,1.12,1];n.push(...f,...d,...g,...d,...f,...g),e.push(...m,...m,...M,...m,...m,...M)}let t=new Rn;return t.setAttribute("position",new vn(new Float32Array(n),3)),t.setAttribute("color",new vn(new Float32Array(e),3)),t.setAttribute("normal",new vn(new Float32Array(n.map((i,s)=>s%3===1?1:0)),3)),t},wf=()=>yn(new To(.13,1).scale(1,.5,1),"#D9BE98","#FFF8E6"),Cf=()=>{let n=t=>Array.from({length:73},(i,s)=>{let r=s/72*nh,a=1.32+Math.cos(r*18+t)*.055;return ol(Math.cos(r)*a,Math.sin(r*18+t)*.055,Math.sin(r)*a)}),e=(t,i)=>yn(new ar(new Os(n(t),!0),150,.062,6,!0),i,"#FFFFFF");return It([e(0,"#D8D8D8"),e(Math.PI,"#A8A8A8"),..._t(9,(t,i)=>[Z(tn(.24,.08,"#B0B0B0","#FFFFFF"),Math.cos(t)*1.36,.02,Math.sin(t)*1.36,1,0,-t+(i%2?.6:-.6),-1.05)])])},W0=(n,e)=>[[0,0,1],[1,.45,.62],[-.92,.55,.66]].slice(0,n).flatMap(([t,i,s])=>e().map(r=>Z(r,t,0,i,s))),Xs=(n,e,t,i,s,r,a,l=0,o=0)=>_t(n,c=>[Z(tn(t,i,s,r),Math.cos(c+o)*e,l,Math.sin(c+o)*e,1,0,-(c+o),-a)]);function cb(n){let e=1.35+n*.2,t=[gn([[.95,0],[.5,.25],[.4,e*.6],[.52,e],[0,e+.1]],"#6B4A3A","#B98A5E"),..._t(5,i=>[Bt([[Math.cos(i)*.3,.25,Math.sin(i)*.3],[Math.cos(i)*1.05,.02,Math.sin(i)*1.05]],.15,"#6B4A3A")]),Z(_e(.8+n*.08,"#2F7D3C","#9ED45A"),0,e+.5,0,[1.15,.72,1.15])];return t.push(..._t(3+n*2,(i,s)=>[Z(_e(.42+n*.03,s%2?"#3E9A45":"#2A7A4A","#B4E06A"),Math.cos(i)*.72,e+.42+s%2*.22,Math.sin(i)*.72)])),t.push(..._t(2+n,i=>[Z(_e(.42,"#C98A4A","#FFE0A0",12),Math.cos(i+.4)*1.02,.62,Math.sin(i+.4)*1.02,[.26,1.15,.9],0,-(i+.4),0),Z(_e(.13,"#FFF2C9","#FFFFFF",7),Math.cos(i+.4)*1.13,.68,Math.sin(i+.4)*1.13)])),It(t)}function ub(n){return It(W0(n,()=>[gn([[.34,0],[.24,.4],[.2,1],[.26,1.25],[0,1.3]],"#FFE9C9","#FFF9EA"),gn([[.02,1.95],[.55,1.78],[.95,1.38],[1.02,1.12],[.8,1.16],[.22,1.24],[0,1.24]].reverse(),"#FFD9B0","#E5486B",20),..._t(7,(e,t)=>[Z(_e(.13+t%3*.03,"#FFF6E0","#FFFFFF",8),Math.cos(e)*(.5+t%2*.25),1.76-t%2*.24,Math.sin(e)*(.5+t%2*.25),[1,.55,1])]),..._t(4,e=>[Z(_e(.15,"#9CF08A","#EFFFD0",8),Math.cos(e)*.62,.16,Math.sin(e)*.62)])]))}function hb(n){let e=[];for(let t=0;t<4+n*2;t++){let i=t*2.4,s=1.1+t%3*.18+n*.08,r=1+t%2*.5+n*.08,a=[[0,.1,0],[Math.cos(i)*s*.45,r,Math.sin(i)*s*.45],[Math.cos(i)*s,r*.72,Math.sin(i)*s]];e.push(Bt(a,.07,"#3C8FB8","#BFF4FF"));for(let l of[-1,1])for(let o of[.35,.55,.75,.92]){let c=Math.cos(i)*s*o,u=Math.sin(i)*s*o,f=r*(o<.5?o*1.9:1.02-(o-.5)*.5);e.push(Z(tn(.42*(1.2-o*.75),.085,"#3FA6D0","#EFFFFF"),c,f,u,1,0,-i+l*1.1,-1.5))}}return e.push(..._t(4+n,t=>[Z(yn(new Br(.2),"#8FE3FF","#FFFFFF"),Math.cos(t)*.45,.55+n*.08,Math.sin(t)*.45,[.7,1.8,.7])]),Z(yn(new Br(.3+n*.04),"#A8EFFF","#FFFFFF"),0,1.55+n*.1,0,[.8,1.7,.8])),It(e)}function db(n){let e=[Z(_e(.72,"#4C8F3B","#A9D95B"),0,.5,0,[1.1,.72,1.1]),...Xs(6,.55,.85,.3,"#2E7A43","#9EE06A",1.15),Bt([[0,.6,-.1],[-.25,1.4,-.35],[.05,2.15,-.1],[.62,2.35,.25]],.24,"#4C8F3B","#C2EC6B",!1)];e.push(Z(gn([[.1,0],[.42,.15],[.55,.55],[.48,.62],[.3,.3],[0,.22]],"#B4532E","#FFB45C",14),.62,2.2,.25,1,.2,0,-.5),Z(_e(.36+n*.03,"#7A3FA8","#F08AD8",12),.85,2.62,.32));for(let t=0;t<n*2;t++){let i=.6+t*.95;e.push(Z(_e(.22+n*.02,"#7A3FA8","#F08AD8",10),Math.cos(i)*1.05,.24,Math.sin(i)*1.05))}return It(e)}function fb(n){let e=[gn([[.7,0],[.38,.2],[.28,.5],[0,.55]],"#2E7A43","#6BC45A")];for(let t=0;t<2+n;t++){let i=t/(2+n)*nh,s=[];for(let a=0;a<=8;a++){let l=i+a*.75,o=.62-a*.045;s.push([Math.cos(l)*o,.1+a*(.22+n*.03),Math.sin(l)*o])}e.push(Bt(s,.13,"#1E8F5E","#D8F77A"));for(let a of[2,4,6])e.push(Z(tn(.6,.22,"#22A06B","#E6FF8F"),...s[a],1,0,-(i+a*.75),-.9));let r=s[8];e.push(Z(_e(.15,"#FF8A2B","#FFE45C",8),...r))}return e.push(Z(tn(.95,.3,"#5CD6FF","#EAFBFF"),.1,2+n*.25,0,1,0,0,-.8),Z(tn(.95,.3,"#5CD6FF","#EAFBFF"),-.1,2+n*.25,0,1,0,0,.8)),It(e)}function pb(n){let e=[gn([[1.05,0],[.85,.3],[.5,.85],[.42,1.05],[.3,.9]],"#4B3A45","#8A6470",12),Z(_e(.36,"#FF6A1F","#FFE45C",10),0,.95,0,[1,.5,1]),..._t(4,t=>[Bt([[Math.cos(t)*.4,.95,Math.sin(t)*.4],[Math.cos(t)*.72,.55,Math.sin(t)*.72],[Math.cos(t)*1.02,.06,Math.sin(t)*1.02]],.09,"#FF7A1F","#FFD45E",!1)])];return e.push(Bt([[0,.9,0],[.08,1.35,0],[0,1.75,0]],.13,"#B5342E","#FF8A4C",!1),...Xs(7+n,.1,.75+n*.08,.24,"#E2402B","#FFD45E",.85,1.72),...Xs(6,.06,.55+n*.06,.18,"#FF8A2B","#FFF2A8",.35,1.8),Z(_e(.2,"#FFE45C","#FFFFFF",10),0,1.95+n*.05,0)),n>1&&e.push(..._t(n+1,t=>[Z(_e(.24,"#3A2B35","#7A5560",8),Math.cos(t+1)*1.1,.14,Math.sin(t+1)*1.1),Z(_e(.1,"#FF8A2B","#FFE45C",6),Math.cos(t+1)*1.1,.36,Math.sin(t+1)*1.1)])),It(e)}function mb(n){let e=[...Xs(8,.5,.95,.42,"#148F7C","#8FEAC0",1.42,.06),Bt([[0,0,0],[0,.5,0],[0,.85,0]],.16,"#148F7C","#7BE05A",!1)];for(let t=0;t<2+n;t++)e.push(...Xs(9-t,.16,1.05-t*.13,.27,["#F08A0C","#FFA51E","#FFC02E","#FFD648","#FFE98A"][t],["#FFC93E","#FFD85A","#FFE680","#FFF0A8","#FFFBE0"][t],1.12-t*.24,.85+t*.05,t*.35));return e.push(Z(_e(.24+n*.03,"#FF8A4C","#FFF2A8",12),0,1.15+n*.06,0)),e.push(..._t(n*2,t=>[Z(_e(.13,"#FFC83D","#FFF6C9",8),Math.cos(t+.3)*1.15,.55+Math.sin(t*2)*.15,Math.sin(t+.3)*1.15)])),It(e)}function gb(n){let e=[...Xs(7,.35,.85,.3,"#1F7F4C","#8FE06A",1.2)],t=(i,s,r,a,l)=>{let o=[Z(gn([[0,-.5],[.4,-.42],[.62,-.12],[.6,.02],[.45,-.08],[0,-.3]],"#2BA05A","#B4EC6A",16),0,0,0),Z(gn([[0,.55],[.4,.46],[.62,.2],[.6,.06],[.45,.16],[0,.36]].reverse(),"#D8325E","#FF8AA8",16),-.12,.16,0,1,0,0,.5),..._t(9,c=>Math.cos(c)>-.6?[Z(hn(.07,.26,"#FFFFFF","#FFF6E0",6),Math.cos(c)*.55,-.02,Math.sin(c)*.55)]:[]),Z(tn(.75,.16,"#FF5E8E","#FFC2D8"),.1,-.05,0,1,0,0,-1.35)];e.push(Bt([[0,0,0],[i*.3-.3,r*.5,s*.5],[i,r-.35*a,s]],.16*a,"#1F7F4C","#8FE06A",!1)),o.forEach(c=>e.push(Z(c,i,r,s,a,0,l,0)))};return t(0,0,1.7+n*.1,.95+n*.05,-.9),n>1&&t(.8,.5,1.05,.6,-.3),n>2&&t(-.8,.5,1.15,.62,-2.4),It(e)}function xb(n){return It(W0(n,()=>[Z(_e(.8,"#1E7F55","#8FE07A",20),0,.82,0,[1,1.08,1]),...Array.from({length:26},(e,t)=>{let i=1-2*(t+.5)/26,s=Math.sqrt(1-i*i),r=t*2.4;return i<-.65?null:Z(hn(.05,.3,"#FFF2C9","#FF7A33",5),Math.cos(r)*s*.78,.82+i*.84,Math.sin(r)*s*.78,1,0,-r,-Math.acos(i))}).filter(Boolean),Bt([[0,1.6,0],[.1,1.85,0],[.3,1.98,0]],.06,"#7A5236","#C99A5E",!1),Z(_e(.15,"#FF6A1F","#FFF2A8",8),.33,2.02,0),...Xs(6,.06,.32,.12,"#FF5E8E","#FFD0B0",.95,1.62)]))}function vb(n){let e=t=>{let i=[Bt([[0,0,0],[.08,.8,.04],[0,1.65,0]],.08,"#3E9A45","#B4E06A",!1),...Xs(6,.12,.85,.2,"#2E8F4A","#A5E86A",1.2),Z(_e(.2,"#C99A5E","#FFE9B0",10),0,1.7,0)];for(let s=0;s<34;s++){let r=1-2*(s+.5)/34,a=Math.sqrt(1-r*r),l=s*2.4;i.push(Z(hn(.02,t*.9,"#FFFFFF","#FFFFFF",4),0,1.7,0,1,0,-l,-Math.acos(r)),Z(_e(.085,"#E8F6FF","#FFFFFF",6),Math.cos(l)*a*t,1.7+r*t,Math.sin(l)*a*t))}return i};return It([...e(.72),...n>1?e(.6).map(t=>Z(t,1,0,.4,.62)):[],...n>2?e(.6).map(t=>Z(t,-.9,0,.5,.68)):[]])}function _b(n){let e=(r,a,l,o)=>yn(al(new rr(a,a*.8,r,6).translate(0,r/2,0)).toNonIndexed(),l,o),t=(r,a,l,o)=>yn(new Bs(a,r,6).translate(0,r/2,0),l,o),i=(r,a,l,o,c,u)=>[Z(e(l,o,"#7A4DE0","#8FD8FF"),r,0,a,1,c,0,u),Z(t(o*1.5,o,"#8FD8FF","#FFFFFF").translate(0,l,0),r,0,a,1,c,0,u)],s=[...i(0,0,1.6+n*.15,.36,0,0),..._t(4+n,(r,a)=>i(Math.cos(r)*.45,Math.sin(r)*.45,.75+a%3*.28,.2,Math.sin(r)*.42,-Math.cos(r)*.42)),...Xs(7,.6,.7,.24,"#159179","#B6F27C",1.2)];return It(s)}function yb(n){let e=[gn([[1.2,0],[.6,.3],[.46,1],[.62,1.6],[0,1.7]],"#7A4A2E","#D9A066"),Z(_e(.2,"#4A1740"),.16,.85,.48,[.8,1.2,.4]),Z(_e(.2,"#4A1740"),-.2,.85,.47,[.8,1.2,.4]),..._t(5,t=>[Bt([[Math.cos(t)*.35,1.2,Math.sin(t)*.35],[Math.cos(t)*1.05,1.6,Math.sin(t)*1.05],[Math.cos(t)*1.3,2.2,Math.sin(t)*1.3]],.15,"#7A4A2E","#C99A5E")])];return e.push(Z(_e(1,"#D85A8E","#FFD0E0"),0,2.4,0,[1.05,.8,1.05]),..._t(6+n*2,(t,i)=>[Z(_e(.46,i%2?"#F07AA8":"#E0608F","#FFE3EC"),Math.cos(t)*(.95+n*.05),2.2+i%3*.24,Math.sin(t)*(.95+n*.05))]),..._t(3+n*2,t=>[Z(_e(.17,"#FFC83D","#FFF6C9",8),Math.cos(t)*1.35,1.75+Math.sin(t*3)*.2,Math.sin(t)*1.35)])),It(e)}Object.assign(is[1],{roble:cb,hongo:ub,helecho:hb,catapulta:db,liana:fb,magma:pb,loto:mb,carnivora:gb,bomba:xb,diente:vb,prisma:_b,madre:yb});var X0=(n,e)=>{let t=n.attributes.color,i=new ct;for(let s=0;s<t.count;s++)i.setRGB(t.getX(s),t.getY(s),t.getZ(s)),e(i),t.setXYZ(s,i.r,i.g,i.b);return n},z0=[an,"#8A3422",Zt,ki,Vn].map(n=>new ct(n)),hl=n=>X0(n,e=>{let t=Math.min(.999,Math.sqrt(.3*e.r+.55*e.g+.15*e.b))*4,i=Math.floor(t);e.copy(z0[i]).lerp(z0[Math.min(4,i+1)],t-i)}),k0=[new ct("#1746B8"),new ct("#A6E6FF")],sh=n=>X0(n,e=>{e.g>e.r*1.05&&e.g>e.b*.7&&e.copy(k0[0]).lerp(k0[1],Math.min(1,Math.pow(.25*e.r+.65*e.g+.1*e.b,.55)*1.1))}),Ff=(n,e,t)=>n===3?sh(is[1][e](t)):is[n][e]?n===2?si(6,()=>is[2][e](t)):is[n][e](t):hl(si(6,()=>is[1][e](t))),Rf=(n,e,t,i,s=0)=>n===1?cl(e,t,s):n===3?sh(cl(e,t,s)):i||s?hl(ul(()=>si(6,()=>Wa(e,t,s)))):H0(e);function Mb(n,e){let t=[],r=()=>{for(let l=0;l<26;l++){let o=l/26*nh,c=.55+n*.16+l%2*.08;n===1?t.push(Z(gn([[.17,0],[.15,c*.8],[0,c+.16]],"#7A4A2E","#E0B070",8),Math.cos(o)*1.62,0,Math.sin(o)*1.62,1,0,l)):(t.push(...[0,1,2].slice(0,n).map(u=>Z(yn(new Ji(.4,.27,.28,2,2,2),["#7F8AA0","#949FB5","#6E7890"][(l+u)%3],"#E4EAF5"),Math.cos(o+u%2*.12)*1.62,.14+u*.27,Math.sin(o+u%2*.12)*1.62,1,0,-o-u%2*.12+Math.PI/2))),l%2&&t.push(Z(yn(new Ji(.22,.2,.28),"#A9B4C9","#F4F8FF"),Math.cos(o)*1.62,.1+n*.27,Math.sin(o)*1.62,1,0,-o+Math.PI/2)),n===3&&t.push(Z(hn(.075,.42,"#C2480F","#FFD45E",6),Math.cos(o)*1.7600000000000002,.34,Math.sin(o)*1.7600000000000002,1,0,-o,-1.2)))}if(n===1)for(let l of[.24,.5])t.push(Z(yn(new $i(1.62,.045,6,48).rotateX(Math.PI/2),"#C99A5E","#FFE0A0"),0,l,0))};e===2?si(6,r):r();let a=It(t);return e===2?hl(a):a}function bb(n,e){let t=[],i=()=>_t(n,r=>{let a=r+.9,l=Math.cos(a)*1.68,o=Math.sin(a)*1.68;return t.push(Z(gn([[.34,0],[.24,.2],[.2,.95],[.32,1.15],[.34,1.32],[.24,1.28],[0,1.2]],"#7F8AA0","#EEF3FB",14),l,0,o),..._t(6,c=>[Z(tn(.42,.15,"#7C4DE0","#E59BFF"),l+Math.cos(c)*.07,1.3,o+Math.sin(c)*.07,1,0,-c,-.7)]),Z(si(0,()=>_e(.16,"#FFE45C","#FFFFFF",10)),l,1.52,o)),[]});e===2?si(6,i):i();let s=It(t);return e===2?hl(s):e===3?sh(s):s}var di=n=>()=>ul(n),th=(n,e,t)=>Bt([[0,0,0],[.04,n*.5,0],[0,n,0]],.08,e,t,!1),If={pino:di(()=>It([th(.4,"#7A4A3A","#A56B4E"),...[0,1,2].map(n=>Z(hn(.42-n*.1,.5,"#2E7A5E","#F4FCFF",7),0,.28+n*.27,0))])),hielo:di(()=>It([[0,0,.9,0],[.2,.1,.6,-.35],[-.18,-.08,.5,.4]].map(([n,e,t,i])=>Z(yn(new Bs(.15,t,5).translate(0,t/2,0),"#6FC6EE","#FFFFFF"),n,0,e,1,0,0,i)))),seco:di(()=>It([th(.85,"#3A2430","#6B4450"),...[[.3,.75,.5],[-.3,.95,-.4],[.1,1.1,.1]].map(([n,e,t])=>Bt([[0,.45,0],[n*.6,e*.75,t*.4],[n,e,t*.6]],.05,"#4A2E3A","#8A5A5E")),Z(_e(.07,"#FF8A2B","#FFE45C",6),.3,.77,.3)])),brasa:di(()=>It([Z(_e(.28,"#2E1E28","#6B4450",7),0,.1,0,[1.2,.7,1]),Z(_e(.13,"#FF6A1F","#FFD45E",6),.06,.26,.06),Z(_e(.16,"#3A2430","#7A5058",7),.3,.06,.1)])),cactus:di(()=>It([Z(_e(.2,"#2E8F5E","#A5E07A",9),0,.45,0,[1,2.3,1]),Bt([[.12,.4,0],[.42,.42,0],[.44,.8,0]],.1,"#2E8F5E","#A5E07A",!1),Bt([[-.12,.55,0],[-.36,.58,0],[-.38,.86,0]],.09,"#2E8F5E","#A5E07A",!1),Z(_e(.09,"#FF5E8E","#FFD0B0",6),0,.92,0)])),arenisca:di(()=>It([Z(_e(.32,"#B5743E","#FFD79A",7),0,.1,0,[1.3,.55,.9]),Z(_e(.2,"#C98A4E","#FFE3B0",7),.02,.32,0,[1.2,.55,.9])])),volcan:di(()=>It([gn([[.55,0],[.36,.3],[.18,.66],[.12,.56]],"#33202A","#7A4A4E",9),Z(_e(.13,"#FF6A1F","#FFE45C",7),0,.6,0,[1,.6,1]),Bt([[.13,.6,0],[.3,.34,.04],[.5,.03,.05]],.05,"#FF7A1F","#FFD45E",!1)])),seta:di(()=>It([th(.6,"#E8DCC0","#FFF9EA"),Z(_e(.36,"#6B3FA8","#D88AF0",12),0,.62,0,[1,.6,1]),Z(_e(.07,"#C9FF7A","#F4FFD0",6),.16,.8,.12),Z(_e(.06,"#C9FF7A","#F4FFD0",6),-.14,.8,.14),Z(_e(.18,"#8A5AC0","#E8A0FF",8),.34,.22,0,[1,.6,1])])),bulbo:di(()=>It([Z(_e(.2,"#5E9A2E","#D8F77A",9),0,.16,0),Z(_e(.13,"#7AB53E","#E8FF9A",8),.25,.1,.08),Z(_e(.09,"#5E9A2E","#D8F77A",7),-.2,.08,.1)])),crater:di(()=>It([yn(new $i(.34,.12,6,12).rotateX(Math.PI/2),"#5E5470","#B8AECB"),Z(_e(.2,"#8A5AC0","#FFB0E0",7),0,.02,0,[1.2,.5,1.2])])),meteoro:di(()=>It([Z(_e(.3,"#4E4458","#A89AB8",6),0,.2,0,[1.1,.9,1]),Z(_e(.12,"#FF8A2B","#FFE45C",6),.14,.32,.14)])),pluma:di(()=>It([th(.75,"#A5743E","#E0B070"),...[0,1,2,3,4].map(n=>Z(tn(.6,.13,"#4FC08A","#F0FFB0"),0,.7,0,1,0,n*.25-.5,-.9-n*.12))])),cristal:di(()=>It([[0,0,.95,0,"#B06AF0"],[.2,.08,.6,-.45,"#5EC8FF"],[-.2,-.05,.55,.5,"#FF8AD8"]].map(([n,e,t,i,s])=>Z(yn(new Br(.18).scale(1,t*2.6,1).translate(0,t*.42,0),s,"#FFFFFF"),n,0,e,1,0,0,i)))),farol:di(()=>It([Bt([[0,0,0],[.05,.6,0],[.3,.85,0],[.4,.7,0]],.05,"#2E3A6B","#6B7AC0",!1),Z(_e(.15,"#8FF0FF","#FFFFFF",9),.41,.58,0,[1,1.2,1])]))},rh=()=>{let n=yn(new zs(1,1),"#5E5068","#C9B8D0"),e=n.attributes.position;for(let t=0;t<e.count;t++){let i=.82+.3*Math.abs(Math.sin(e.getX(t)*5+e.getY(t)*7+e.getZ(t)*3));e.setXYZ(t,e.getX(t)*i,e.getY(t)*i,e.getZ(t)*i)}return n.computeVertexNormals(),n},zi=(n,e,t,i,s="#FFD45E")=>[si(0,()=>Z(_e(i,"#FFFFFF","#FFFFFF",14),n,e,t)),Z(_e(i*.55,s,"#FFFFFF",10),n,e,t+i*.62),Z(_e(i*.3,"#2A0A0E","#2A0A0E",8),n,e,t+i*.98)],G0=(n,e,t,i,s=.13)=>Bt([[n*.6,i,e],[n*t*.75,i*1.5,e*1.35],[n*t,0,e*1.6]],s,Zt,an),Sb=[()=>{let n=[Z(_e(1.15,"#7A2E22","#D9622F",22),0,1.25,-.15,[1.05,.82,1.2]),Z(Bt([[0,0,-1.35],[0,.98,-.2],[0,.35,1.05]],.05,"#2A0F12","#2A0F12",!1),0,1.25,0),Z(_e(.62,an,Zt,16),0,1.05,1.15,[1.1,.85,.9]),Bt([[0,1.3,1.45],[0,2,2.05],[0,2.75,1.85]],.26,an,ki),...zi(-.36,1.25,1.55,.17),...zi(.36,1.25,1.55,.17)];for(let e of[-1,1]){for(let t of[-.75,.05,.8])n.push(G0(e,t,1.75,.85,.17));n.push(Bt([[e*.3,.85,1.6],[e*.7,.75,2],[e*.2,.7,2.25]],.1,Zt,Vn));for(let t=0;t<4;t++)n.push(Z(_e(.17,"#FF8A2B",Vn,9),e*(.35+t%2*.4),2.05-t%2*.22,-.95+t*.42,[1,.5,1]))}return n},()=>{let n=[Z(_e(1.05,an,"#C2480F",20),0,1.15,-.95,[1,.92,1.35]),Z(_e(.6,an,Zt,16),0,1.5,.35),Z(_e(.5,"#5E2320",ki,16),0,2.15,.75,[1,.9,.95]),...zi(-.24,2.25,1.12,.16),...zi(.24,2.25,1.12,.16),..._t(7,(e,t)=>[Z(hn(.1,.55+t%2*.2,Vn,"#FFFFFF",6),Math.cos(e)*.3,2.5,.7+Math.sin(e)*.3,1,0,-e,-.3)])];for(let e=0;e<3;e++)n.push(..._t(9,(t,i)=>[Z(_e(.17,"#FF6A1F",Vn,9),Math.cos(t)*(.98-e*.16),1.15+Math.sin(t)*(.9-e*.16),-.75-e*.45)]));for(let e of[-1,1]){for(let t of[0,.35,.7])n.push(G0(e,t,1.4,1.15,.1));n.push(Z(tn(2.1,.5,"#FFB45C","#FFF2C9"),e*.3,1.85,.1,1,-1.1,0,-e*.85),Bt([[e*.15,2.5,.95],[e*.45,3.1,1.3],[e*.75,3,1.7]],.06,Zt,Vn,!1))}return n},()=>{let n=[],e=r=>{let a=r/9;return[Math.sin(a*5)*.45,.3+Math.sin(a*Math.PI*.62)*2.7,-1.5+a*2.6]};for(let r=0;r<10;r++){let[a,l,o]=e(r),c=.5+Math.sin(r/9*2.6)*.28;n.push(Z(_e(c,r%2?"#7A2E22":an,r%2?ki:Zt,14),a,l,o,[1,.85,1]),..._t(6,u=>[Z(hn(.07,.28,Vn,"#FFF",5),a+Math.cos(u)*c*.9,l+Math.sin(u)*c*.75,o,1,0,0,u-Math.PI/2)]))}let[t,i,s]=e(9);return n.push(Z(hn(.62,1.5,"#8A93A8","#F2F6FF",9),t,i-.1,s+.3,1,1.35),...[0,1,2,3].map(r=>Z(gn([[.56-r*.13,0],[.66-r*.13,.06],[.54-r*.13,.12]],"#5E667A","#D6DEEE",12),t,i-.08+r*.06,s+.42+r*.27,1,1.35)),...zi(t-.42,i+.42,s+.15,.18),...zi(t+.42,i+.42,s+.15,.18),..._t(9,(r,a)=>[Z(_e(.3,"#6B4A3A","#C98A5E",7),Math.cos(r)*1.1,.08,-1.4+Math.sin(r)*.8,[1,.7,1])])),n},()=>{let n="#3E6FB8",e="#CFF4FF",t=[Z(yn(new zs(1,1),"#5A3FA8","#9AE4FF"),0,1.55,-.75,[1.05,.9,1.2]),Z(_e(.58,an,Zt,14),0,1.3,.55),...zi(-.22,1.5,1,.17,"#7CF0FF"),...zi(.22,1.5,1,.17,"#7CF0FF"),...zi(-.45,1.72,.82,.1,"#7CF0FF"),...zi(.45,1.72,.82,.1,"#7CF0FF")];t.push(..._t(7,(i,s)=>[Z(hn(.2,.95+s%3*.3,n,e,5),Math.cos(i)*.55,2.1,-.75+Math.sin(i)*.55,1,0,-i,-.5)]),Z(hn(.26,1.5,n,"#FFFFFF",5),0,2.2,-.75));for(let i of[-1,1]){for(let[s,r]of[[-.9,2],[-.25,2.25],[.35,2.25],[.9,1.9]])t.push(Bt([[i*.4,1.3,s*.4],[i*r*.55,2.35,s],[i*r*.85,1.2,s*1.45],[i*r,0,s*1.7]],.11,"#5A3FA8",e));t.push(Z(hn(.09,.42,Vn,"#FFFFFF",6),i*.17,1.05,1.02,1,Math.PI))}return t},()=>{let n=[gn([[.95,.7],[1.25,1.5],[1.35,2.3],[.95,2.95],[0,3.05]],an,Zt,11),Z(_e(.52,"#FF5A1F","#FFF2A8",16),0,2,1.05,[1,1,.6]),Z(gn([[.5,-.06],[.66,0],[.5,.1]],"#8A93A8","#E4EAF5",14),0,2,1.12,1,Math.PI/2),Z(_e(.55,an,Zt,14),0,3.25,.35,[1.15,.8,1]),...zi(-.25,3.35,.78,.15),...zi(.25,3.35,.78,.15),..._t(6,(e,t)=>[Bt([[Math.cos(e)*1.05,1.15,Math.sin(e)*1.05],[Math.cos(e+.2)*1.38,1.8,Math.sin(e+.2)*1.38],[Math.cos(e)*1.1,2.7,Math.sin(e)*1.1]],.07,"#FF6A1F",Vn,!1)])];for(let e of[-1,1])n.push(Z(_e(.62,Zt,ki,12),e*1.5,2.65,0,[1,.85,1]),Bt([[e*1.5,2.5,0],[e*2.05,1.7,.35],[e*1.8,.75,.9]],.4,an,Zt,!1),Z(_e(.52,an,"#C2480F",12),e*1.8,.7,.95),...[-.25,0,.25].map(t=>Z(hn(.1,.4,Vn,"#FFF",5),e*1.8+t,.75,1.35,1,1.4)),Z(gn([[.62,0],[.55,.3],[.42,.9]],an,Zt,9),e*.55,0,0),...[0,1,2].map(t=>Z(hn(.2,.8-t*.12,Zt,ki,6),e*(1.25+t*.28),3-t*.12,-.15,1,-.2,0,-e*(.25+t*.25))),Bt([[e*.3,3.6,.3],[e*.8,4.1,.2],[e*.65,4.6,.45]],.15,an,Vn));return n}],Pf=n=>si(6,()=>It(Sb[n]()));var dn=8,Ya=Math.PI*2,fl=[{cielo:["#8FE9D2","#1D7F97"],suelo:"#C9B6E4",vivo:["#4CC97A","#B9EE6B"],agua:"#36B6D9",luz:"#FFF1D0",deco:["canto","arbolito"]},{cielo:["#9FC6DC","#2E4F73"],suelo:"#9FB0C9",vivo:["#2FB58A","#A5EE8E"],agua:"#3F86D8",luz:"#DCEBFF",deco:["canto","arbolito"],aire:["lluvia","#DFF3FF",1.5,5]},{cielo:["#FFB46B","#A62A2E"],suelo:"#B87A66",vivo:["#4CBF6E","#D2EE62"],agua:"#F0672E",luz:"#FFD9A8",deco:["brasa","seco"],aire:["sube","#FFC24A",.35,7]},{cielo:["#EAF9FF","#5E9FD6"],suelo:"#E9F3FB",vivo:["#36B79A","#B4F0B0"],agua:"#7FD0F2",luz:"#F4FBFF",deco:["hielo","pino"],aire:["nieve","#FFFFFF",.22,8]},{cielo:["#6F68BE","#17133C"],suelo:"#8583B5",vivo:["#2FC4A0","#92F0A0"],agua:"#4668D8",luz:"#E3E0FF",deco:["canto","arbolito"],aire:["lluvia","#B9B4F5",1.9,4]},{cielo:["#FFE3A3","#D0863A"],suelo:"#EFC487",vivo:["#57B96A","#D2EE62"],agua:"#2FB5B0",luz:"#FFF0C0",deco:["arenisca","cactus"],aire:["arena","#FFE0A0",.8,5]},{cielo:["#FF8A5E","#4A1420"],suelo:"#5E4650",vivo:["#3FB56E","#C2F070"],agua:"#FF5A1F",brilla:"#C23A0A",luz:"#FFC9A0",deco:["brasa","volcan"],aire:["sube","#FF9A3A",.5,8]},{cielo:["#C9E88A","#3F6B3A"],suelo:"#9C8FB0",vivo:["#2FA98A","#A5EE8E"],agua:"#8FBF2E",luz:"#F4FFD0",deco:["bulbo","seta"],aire:["flota","#E4FF9A",.1,11]},{cielo:["#B08AD0","#1E1436"],suelo:"#8C7FA0",vivo:["#45C980","#C2F070"],agua:"#5A48A8",luz:"#FFE0D0",deco:["crater","meteoro"],anillo:!0,aire:["flota","#FFFFFF",.05,4]},{cielo:["#D8F4FF","#4FA8C9"],suelo:"#DCC9A8",vivo:["#4CC07A","#D8F56B"],agua:"#5FD0E0",luz:"#FFFBE8",deco:["arenisca","pluma"],aire:["viento","#FFFFFF",1.1,5]},{cielo:["#F7C9FF","#6B4FC0"],suelo:"#C9B0F0",vivo:["#2FC4A8","#B0F5C0"],agua:"#B07AF0",luz:"#FFF0FF",deco:["cristal","cristal"],aire:["flota","#FFFFFF",.07,9]},{cielo:["#5E6BC0","#0E1030"],suelo:"#6F78B0",vivo:["#28B59A","#7FE8B0"],agua:"#2E3F9E",luz:"#C9D4FF",deco:["canto","farol"],eclipse:!0,aire:["flota","#9FF0FF",.08,9]},{cielo:["#F0604E","#2A0A1E"],suelo:"#7A5560",vivo:["#45C980","#C2F070"],agua:"#A82E3A",brilla:"#5E0E14",luz:"#FFC9B0",deco:["brasa","seco"],anillo:!0,eclipse:!0,aire:["sube","#FF7A4A",.4,7]}],Mr=[["#F4EFFF"],["#B9F27C","#FFF2A8"],["#FF8A2B","#FFD45E"],["#8FD8FF","#E0F4FF"]],Yn=n=>new Y(n[0],n[1],n[2]),Ys=new Y(0,1,0),ri=new On,Gi=new Yt,xn=new Y,yr=new Y,ja=new ct,Lf={value:1},j0={value:0},Ab=`
float rP=.5;if(uD>.5){float px=length(fwidth(vO)),fd=smoothstep(.07,.018,px),k=vT.x,u=vT.y,v=vT.z;vec3 C=diffuseColor.rgb;vec2 q=vec2(cos(u*6.2832),sin(u*6.2832));
if(k<.5){rP=.08;dN=.5;}
else if(k<1.5){float x=abs(q.x)*sin(v*3.1416),me=smoothstep(.13,.02,x),f=abs(fract(v*6.5-x*1.5)-.5),ve=smoothstep(.13,.02,f)*smoothstep(.95,.3,x)*smoothstep(.04,.16,v);C*=1.+fd*(.3*me+.2*ve-.16*smoothstep(.45,.95,x))+(v-.4)*.22;dN=mix(.5,dN*.3+me*.4+ve*.28,fd);rP=.36+.2*ve;}
else if(k<2.5){float a=n3(vec3(q*4.5,v*3.)),b=n3(vec3(q*10.,v*7.+3.)),s=1.-abs(2.*a-1.),g=smoothstep(.72,1.,s);C*=1.+fd*((b-.5)*.34-g*.36);dN=mix(.5,b*.5-g*.8,fd);rP=.72;}
else if(k<3.5){float a=n3(vO*13.),p=smoothstep(.64,.76,a),g=.5+.5*sin(u*62.8);C*=1.+fd*(p*.2-(1.-g)*.07);C=mix(C,C*C*1.25,fd*.3*smoothstep(.55,.2,n3(vO*3.+4.)));dN=mix(.5,dN*.45+p*.14+g*.1,fd);rP=.38;}
else if(k<4.5){float l=v*4.+n3(vec3(q*3.,v*4.))*1.6,a=n3(vec3(q*13.,l)),b=n3(vec3(q*24.,l*1.7+9.)),h=a*.6+b*.4,m=smoothstep(.56,.68,n3(vO*5.5+2.));C*=1.+fd*(h-.48)*1.05;C=mix(C,C*vec3(.62,.82,.72),m*.5);C+=fd*smoothstep(.62,.85,h)*.07;dN=mix(.5,h*1.3,fd);rP=.8;}
else if(k<5.5){float a=.5+.5*sin(v*46.+n3(vO*9.)*3.);C*=1.+fd*(a-.5)*.3;dN=mix(.5,a,fd);rP=.4;}
else{float a=n3(vO*4.2),b=n3(vO*15.),g=smoothstep(.05,.0,abs(a-.5));C*=1.+fd*((b-.5)*.8-.12);C=mix(C,vec3(.95,.36,.06),fd*smoothstep(.62,.8,n3(vO*7.+5.))*.35);C=mix(C,vec3(.05,.015,.012),g*fd*.8);dN=mix(.5,b*.6-g*.7,fd);rP=mix(.42,.85,b);}
diffuseColor.rgb=C;}`,dl=(n,{esc:e=6,mancha:t=.3,relieve:i=.05,borde:s=.35,fibra:r=1,onda:a=0,piel:l=!1})=>(n.onBeforeCompile=o=>{o.uniforms.uD=Lf,o.uniforms.uT=j0,o.vertexShader=(l?`attribute vec3 aT;varying vec3 vT;
`:"")+`varying vec3 vO;
`+o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vO=position;`+(l?"vT=aT;":"")),o.fragmentShader=`${l?"varying vec3 vT;":""}varying vec3 vO;uniform float uD,uT;float h3(vec3 p){p=fract(p*.3183+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float n3(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}
`+o.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
float dN=.5;if(uD>.5){vec3 pp=vO*${e.toFixed(2)}*vec3(1.,${(1/r).toFixed(3)},1.)${a?"+vec3(uT*.35,uT*.2,-uT*.28)":""};dN=n3(pp)*.62+n3(pp*2.7+7.)*.38;diffuseColor.rgb*=1.+(dN-.5)*${t.toFixed(2)}*2.;}${l?Ab:""}`).replace("#include <roughnessmap_fragment>","#include <roughnessmap_fragment>"+(l?`
if(uD>.5)roughnessFactor=rP;`:"")).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
if(uD>.5){vec3 dx=dFdx(-vViewPosition),dy=dFdy(-vViewPosition);float hx=dFdx(dN),hy=dFdy(dN);vec3 r1=cross(dy,normal),r2=cross(normal,dx);float dt=dot(dx,r1);normal=normalize(abs(dt)*normal-${i.toFixed(3)}*sign(dt)*(hx*r1+hy*r2));}`).replace("#include <opaque_fragment>",`outgoingLight+=(diffuseColor.rgb*.75+.12)*pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),3.)*${s.toFixed(2)};
#include <opaque_fragment>`)},n.customProgramCacheKey=()=>[e,t,i,s,r,a,l].join(),n),Y0=(n,e,t)=>Math.sin(n*1.7+e*2.3)+Math.sin(e*3.1-t*1.9+1.3)*.8+Math.sin(t*2.7+n*3.7+.6)*.6+Math.sin((n+e+t)*6.1)*.25,ah=class{constructor(e){this.r=new Ia({canvas:e,antialias:!0,powerPreference:"high-performance"}),this.r.toneMapping=Vr,this.r.toneMappingExposure=1.02,this.r.shadowMap.enabled=!0,this.r.shadowMap.type=zr,this.esc=new Ls,this.cam=new Wn(32,1,1,200),this.dist=41,this.distMeta=41,this.g=new hs,this.esc.add(this.g),this.hem=new ur("#FFFFFF","#6A4FB0",1.35),this.sol=new hr("#FFF1D0",3.1),this.sol.position.set(-9,15,17),this.sol.castShadow=!0;let t=this.sol.shadow;t.mapSize.set(1024,1024),t.camera.left=t.camera.bottom=-11.4,t.camera.right=t.camera.top=11.4,t.camera.near=5,t.camera.far=42,t.bias=-.002,t.normalBias=.05,this.esc.add(this.hem,this.sol),this.giro=new On,this.vel=[0,0],this.metaGiro=null,this.t=0,this.temblor=0,this.alza=3.1,this.pr=Math.min(2,devicePixelRatio||1),this.nivel=2,this.ojo=new Y(0,0,1),this.seVe=[],this.mat=dl(new Mi({vertexColors:!0,roughness:.5,metalness:0,envMapIntensity:.55}),{esc:7,mancha:.17,relieve:.028,borde:.55,fibra:2.2,piel:!0});{let i=new Ls,s=new Di(5,24,16),r=s.attributes.position,a=new Float32Array(r.count*3),l=new ct("#FFFFFF"),o=new ct("#3E5E7A"),c=new ct;for(let f=0;f<r.count;f++){let d=r.getY(f)/5;c.copy(o).lerp(l,Math.max(0,Math.min(1,d*.7+.4))),d>.75&&c.multiplyScalar(2.2),a.set([c.r,c.g,c.b],f*3)}s.setAttribute("color",new vn(a,3)),i.add(new Ht(s,new Pi({vertexColors:!0,side:Xn})));let u=new Ra(this.r);this.esc.environment=u.fromScene(i,.02).texture,this.esc.environmentIntensity=.55,u.dispose(),s.dispose()}this.cache={},this.vc=new Y,this.fondo(),this.particulas()}fondo(){this.fondoM=new ci({depthWrite:!1,depthTest:!1,uniforms:{a:{value:new ct},b:{value:new ct},t:{value:0},asp:{value:1},o:{value:0},l:{value:0},e:{value:0}},vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,1.,1.);}",fragmentShader:`varying vec2 u;uniform vec3 a,b;uniform float t,asp,o,l,e;float h(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5);}void main(){vec2 p=(u-vec2(.5,.55))*vec2(asp,1.);float d=length(p);vec3 c=mix(a,b,smoothstep(.12,.72,d));c+=(a-b)*.10*sin(p.x*7.+sin(p.y*5.+t*.1)*2.)*smoothstep(.2,.6,d);vec2 g=u*vec2(asp,1.)*26.;vec2 i=floor(g);float r=h(i);vec2 q=fract(g)-.5-(vec2(h(i+3.),h(i+7.))-.5)*.6;float s=step(.9,r)*smoothstep(.09*r,.0,length(q))*(.55+.45*sin(t*1.5+r*60.));c+=s*.8*smoothstep(.25,.5,d);c*=1.-o;c+=l;vec2 k=p-vec2(-.15,.2);float dk=length(k);c=mix(c,vec3(1.,.72,.35),e*smoothstep(.12,.05,dk)*.9);c=mix(c,vec3(.02,.02,.06),e*smoothstep(.053,.049,dk));gl_FragColor=vec4(c,1.);
#include <colorspace_fragment>
}`});let e=new Ht(new Or(2,2),this.fondoM);e.frustumCulled=!1,e.renderOrder=-10,this.esc.add(e),this.atmM=new ci({transparent:!0,depthWrite:!1,side:Xn,blending:Do,uniforms:{c:{value:new ct("#fff")}},vertexShader:"varying vec3 n,v;void main(){n=normalize(normalMatrix*normal);vec4 p=modelViewMatrix*vec4(position,1.);v=normalize(-p.xyz);gl_Position=projectionMatrix*p;}",fragmentShader:"varying vec3 n,v;uniform vec3 c;void main(){float f=pow(clamp(-dot(n,v)*1.9,0.,1.),2.2);gl_FragColor=vec4(c*f*.42,f);}"}),this.esc.add(new Ht(new Di(dn*1.23,48,32),this.atmM))}particulas(){this.maxP=260,this.pm=new ms(new Di(.12,6,5),new Pi({toneMapped:!1}),this.maxP),this.pm.frustumCulled=!1,this.ps=[],this.pm.count=0,this.pm.setColorAt(0,ja.set("#fff")),this.g.add(this.pm),this.ondas=[]}altura(e){return this.hAt(e[0],e[1],e[2])}hAt(e,t,i){let s=this.fase,r=Y0(e*1.5+s,t*1.5-s,i*1.5+s*.5)*.17,a=9;for(let o of this.N){let c=(e-o[0])**2+(t-o[1])**2+(i-o[2])**2;c<a&&(a=c)}let l=Math.min(1,Math.sqrt(a)*dn/2.52);return dn+r*l*l+.08}cargar(e){if(this.sucio){this.sucio=!1;for(let m in this.cache)this.cache[m].dispose();this.cache={},this.gAro=null}if(this.marcas=[],this.aire=null,this.planeta){this.aire=null,this.marcas=[];for(let m of this.propios)this.g.remove(m),m.geometry&&!m.userData.comp&&m.geometry.dispose(),m.isInstancedMesh&&m.dispose()}this.propios=[];let t=this.pal=fl[e.pl.amb],i=m=>(this.g.add(m),this.propios.push(m),m);this.fondoM.uniforms.a.value.set(t.cielo[0]),this.fondoM.uniforms.b.value.set(t.cielo[1]),this.atmM.uniforms.c.value.set(t.cielo[0]),this.sol.color.set(t.luz),this.N=e.nodos.map(m=>m.p),this.fase=(e.pl.num||e.pl.amb)*2.7+1,this.S=e,this.vis=e.nodos.map(()=>({})),this.ondas.forEach(m=>this.g.remove(m.m)),this.ondas=[],this.ps=[];let s=new zs(1,38);s.deleteAttribute("uv"),s.deleteAttribute("normal"),s=al(s,1e-5);let r=s.attributes.position,a=r.count;this.dir=new Float32Array(r.array),this.pes=new Float32Array(a*3),this.idx=new Uint8Array(a*3),this.tono=new Float32Array(a),this.orilla=new Float32Array(a);for(let m=0;m<a;m++){let M=r.getX(m),x=r.getY(m),v=r.getZ(m),A=this.hAt(M,x,v),P=this.N.map((T,y)=>[M*T[0]+x*T[1]+v*T[2],y]).sort((T,y)=>y[0]-T[0]).slice(0,3),C=0,D=P.map(T=>{let y=Math.exp((T[0]-P[0][0])*38);return C+=y,y});for(let T=0;T<3;T++)this.pes[m*3+T]=D[T]/C,this.idx[m*3+T]=P[T][1];this.tono[m]=Math.max(0,Math.min(1,.5+(A-dn-.08)*1.6+Y0(M*5,x*5,v*5)*.1)),this.orilla[m]=Math.max(0,1-Math.abs(A-(dn-.07))/.075),r.setXYZ(m,M*A,x*A,v*A)}s.setAttribute("color",new vn(new Float32Array(a*3),3)),s.computeVertexNormals(),this.planeta=i(new Ht(s,this.mSuelo||(this.mSuelo=dl(new Mi({vertexColors:!0,roughness:.88,envMapIntensity:.4}),{esc:5.5,mancha:.26,relieve:.05,borde:.18})))),this.planeta.receiveShadow=!0,i(new Ht(new Di(dn-.1,64,44),this.mAgua||(this.mAgua=dl(new Mi({roughness:.1,metalness:.1,transparent:!0,opacity:.9}),{esc:3.2,mancha:.14,relieve:.05,borde:.6,onda:1})))),this.mAgua.color.set(t.agua),this.mAgua.emissive.set(t.brilla||"#000000"),this.dueno=e.nodos.map(m=>[0,1,2,3].map(M=>m.d===M?1:0)),this.pintar();let l=[];e.nodos.forEach((m,M)=>m.v.forEach(x=>{if(x<M)return;let v=Yn(m.p),A=Yn(e.nodos[x].p),P=Math.max(3,Math.round(Ei(m.p,e.nodos[x].p)*12));for(let C=2;C<P-1;C++){let D=v.clone().lerp(A,C/P).normalize();l.push(D)}}));let o=i(new ms(wf(),this.mat,l.length));l.forEach((m,M)=>o.setMatrixAt(M,Gi.compose(xn.copy(m).multiplyScalar(this.altura([m.x,m.y,m.z])),ri.setFromUnitVectors(Ys,m).multiply(new On().setFromAxisAngle(Ys,M*2.1)),yr.set(.8+M*7%5*.11,1,.8+M*3%4*.12)))),o.receiveShadow=!0,this.nodo=e.nodos.map((m,M)=>{let x=new hs,v=Yn(m.p);x.position.copy(v).multiplyScalar(dn+.06),x.quaternion.setFromUnitVectors(Ys,v),x.rotateY(M*1.3),i(x);let A=new Ht(this.gAro||(this.gAro=Cf()),dl(new Mi({vertexColors:!0,roughness:.5}),{esc:9,mancha:.2,relieve:.02,borde:.4})),P=new Ht(this.gDis||(this.gDis=new rr(1.3,1.42,.1,36)),dl(new Mi({roughness:.85}),{esc:8,mancha:.3,relieve:.045,borde:.1}));return A.position.y=.08,P.receiveShadow=!0,x.add(A,P),{o:x,aro:A,dis:P,e:null,clave:"",esc:1,dir:v}});let c=[],u=a,f=7,d=()=>(f=f*16807%2147483647)/2147483647;for(let m=0;m<520;m++){let M=1-2*d(),x=d()*Ya,v=Math.sqrt(1-M*M),A=[Math.cos(x)*v,M,Math.sin(x)*v],P=this.altura(A),C=0,D=-2;this.N.forEach((T,y)=>{let R=T[0]*A[0]+T[1]*A[1]+T[2]*A[2];R>D&&(D=R,C=y)}),!(Math.acos(D)<1.68/dn||P<dn+.02||l.some(T=>T.x*A[0]+T.y*A[1]+T.z*A[2]>.9988))&&c.push({o:Yn(A),h:P,n:C,s:.55+d()*.75,g:d()*Ya,tipo:d(),c:Math.floor(d()*4),e:[0,0,0]})}this.deco=c;let g=m=>{let M=i(new ms(this.cache[m]||(this.cache[m]=(Xa[m]||If[m])()),this.mat,c.length));return M.userData.comp=!0,M.castShadow=!0,M.frustumCulled=!1,M};this.dm=[g(t.deco[0]),g(t.deco[1]),g("pincho")],this.df=g("florcita"),this.cf=["#FF7AA8","#FFFFFF","#FFD23F","#B08CFF"],c.forEach((m,M)=>this.df.setColorAt(M,ja.set(this.cf[m.c]))),this.decoViva=!0;{let m=[];for(let x=0;x<5200;x++){let v=1-2*d(),A=d()*Ya,P=Math.sqrt(1-v*v),C=[Math.cos(A)*P,v,Math.sin(A)*P],D=this.altura(C);if(D<dn+.03)continue;let T=0,y=-2;this.N.forEach((R,W)=>{let F=R[0]*C[0]+R[1]*C[1]+R[2]*C[2];F>y&&(y=F,T=W)}),!(Math.acos(y)<1.365/dn)&&m.push({o:Yn(C),h:D,n:T,s:.6+d()*.8,g:d()*Ya})}this.pasto=m;let M=this.mp=i(new ms(this.cache.mata||(this.cache.mata=Tf()),this.mPasto||(this.mPasto=new Mi({vertexColors:!0,roughness:.8})),m.length));M.userData.comp=!0,M.frustumCulled=!1,M.receiveShadow=!0,M.count=0,M.setColorAt(0,ja.set("#fff")),this.pastoCol=[t.vivo[0],t.vivo[1],"#5FA8FF"].map(x=>new ct(x))}this.nubes=Array.from({length:5},(m,M)=>{let x=i(new Ht(this.cache.nube||(this.cache.nube=ih()),this.mNube||(this.mNube=new Mi({vertexColors:!0,transparent:!0,opacity:.82,roughness:1}))));return x.userData.comp=!0,x.castShadow=!0,{m:x,a:M*1.26,inc:-.9+M*.45,v:.018+M*.004}}),this.ambiente(t,i),this.tropa={},this.muros={},this.mirar(e.nodos.findIndex(m=>m.d===1&&m.k==="corazon"),!0)}pintar(){let e=this.pal,t=this.planeta.geometry.attributes.color,i=this.C||(this.C=[0,1,2,3,4,5,6,7].map(()=>new ct));i[0].set(e.suelo).multiplyScalar(.72),i[1].set(e.suelo),i[2].set(e.vivo[0]),i[3].set(e.vivo[1]),i[4].set("#5A2622"),i[5].set("#D9622F"),i[6].set("#2F6FD8"),i[7].set("#8FD8FF");let s=t.array;for(let r=0;r<this.tono.length;r++){let a=0,l=0,o=0,c=this.tono[r];for(let u=0;u<3;u++){let f=this.pes[r*3+u];if(f<.01)continue;let d=this.dueno[this.idx[r*3+u]];for(let g=0;g<4;g++){let m=f*d[g];if(!m)continue;let M=i[g*2],x=i[g*2+1],v=g===2?c*c:c;a+=(M.r+(x.r-M.r)*v)*m,l+=(M.g+(x.g-M.g)*v)*m,o+=(M.b+(x.b-M.b)*v)*m}}{let u=this.orilla[r]*.8;a+=(1-a)*u*.92,l+=(.86-l)*u*.92,o+=(.62-o)*u*.92}s[r*3]=a,s[r*3+1]=l,s[r*3+2]=o}t.needsUpdate=!0}mirar(e,t){if(e<0)return;let i=new On().setFromUnitVectors(Yn(this.N[e]),new Y(0,.62,1).normalize());t?(this.giro.copy(i),this.metaGiro=null):this.metaGiro=i,this.vel=[0,0]}arrastrar(e,t){this.metaGiro=null;let i=this.dist/41*.0054;this.vel=[e*i,t*i],this.rotar(this.vel[0],this.vel[1])}rotar(e,t){ri.setFromAxisAngle(xn.set(0,1,0),e),this.giro.premultiply(ri),ri.setFromAxisAngle(xn.set(1,0,0),t),this.giro.premultiply(ri).normalize()}proyectar(e,t=0){xn.set(e[0],e[1],e[2]).multiplyScalar(dn+t).applyQuaternion(this.g.quaternion).add(this.g.position);let i=yr.set(e[0],e[1],e[2]).applyQuaternion(this.g.quaternion),s=i.dot(this.vc.copy(this.cam.position).sub(xn).normalize());return s<.12?null:(xn.project(this.cam),{x:(xn.x+1)/2*this.w,y:(1-xn.y)/2*this.h,v:s})}medir(e,t,i=0,s=0){this.w=e,this.h=t,this.r.setPixelRatio(this.pr),this.r.setSize(e,t,!1),this.cam.aspect=e/t,this.corre=(s-i)/2,this.cam.setViewOffset(e,t,0,this.corre,e,t),this.cam.updateProjectionMatrix(),this.fondoM.uniforms.asp.value=e/t}chispas(e,t,i,s=1,r=.6){let a=Yn(e),l=dn+r;for(let o=0;o<i&&this.ps.length<this.maxP;o++){let c=new Y(Math.random()-.5,Math.random()-.5,Math.random()-.5).multiplyScalar(5*s).addScaledVector(a,2.6*s*Math.random()+1);this.ps.push({p:a.clone().multiplyScalar(l),v:c,o:a,t:.5+Math.random()*.7,s:.6+Math.random()*1.2,c:new ct(Array.isArray(t)?t[o%t.length]:t)})}}onda(e,t,i=3){let s=Yn(e),r=new Ht(this.gO||(this.gO=new $i(1,.07,6,44).rotateX(Math.PI/2)),new Pi({color:t,transparent:!0,toneMapped:!1}));r.position.copy(s).multiplyScalar(dn+.35),r.quaternion.setFromUnitVectors(Ys,s),this.g.add(r),this.ondas.push({m:r,t:0,tam:i})}tiro(e,t,i){let s=Yn(e).multiplyScalar(dn+2.2),r=Yn(t).multiplyScalar(dn+.5);for(let a=0;a<5&&this.ps.length<this.maxP;a++)this.ps.push({p:s.clone(),a:s,b:r,k:-a*.07,t:1,s:1.25-a*.18,c:new ct(i),o:Yn(t)})}rebote(e){this.nodo[e]&&(this.nodo[e].esc=.35)}tropas(e){let t=this.S,i=[0,0,0,0],s=t.modo==="coop"?[1,2,3]:[1,2],r=(c,u)=>{let f=c+"-"+u,d=this.nivel+t.era[c]+t.mut[c].join(),g=this.tropa[f];if(g&&g.k!==d&&(this.g.remove(g.m),g.m.geometry.dispose(),g.m.dispose(),this.propios.splice(this.propios.indexOf(g.m),1),g=null),!g){let m=new ms(Rf(c,t.era[c],t.mut[c],t.modo==="duelo",u),this.mat,u?260:420);m.castShadow=this.nivel===2,m.frustumCulled=!1,m.count=0,this.g.add(m),this.propios.push(m),g=this.tropa[f]={m,k:d,n:0}}return g};for(let c in this.tropa)this.tropa[c].n=0;for(let c of s)r(c,0);let a=(c,u,f)=>{let d=0,g=(u+.5)/f;for(let m=0;m<c.length;m++)if(d+=c[m],g<d)return m;return 0},l=(c,u,f,d,g,m=0)=>{let M=r(c,m),x=M.m;if(++i[c]>420||M.n>=x.instanceMatrix.count)return;let v=f.clone().addScaledVector(u,-f.dot(u));v.lengthSq()<1e-6&&v.set(u.y,-u.x,.01),v.normalize();let A=new Y().crossVectors(u,v);Gi.makeBasis(A,u,v),ri.setFromRotationMatrix(Gi),Gi.compose(xn.copy(u).multiplyScalar(this.hAt(u.x,u.y,u.z)+d),ri,yr.set(g*(1+d*.25),g*(1-d*.2),g)),x.setMatrixAt(M.n++,Gi)},o=c=>(c!==2&&t.mut[c].includes("titanes")?1.16:1)*(.72+t.era[c]*.05);t.nodos.forEach((c,u)=>{if(!c.d||!this.seVe[u])return;let f=Math.min(this.nivel?12:8,Math.ceil(c.tr/2)),d=this.nodo[u],g=c.mu?.32:0,m=new Y(1,0,0).applyQuaternion(d.o.quaternion),M=new Y(0,0,1).applyQuaternion(d.o.quaternion);for(let x=0;x<f;x++){let v=x/f*Ya+this.t*.12,A=(1.78+g+(f>7?x%2*.5:0))/dn,P=d.dir.clone().addScaledVector(m,Math.cos(v)*A).addScaledVector(M,Math.sin(v)*A).normalize(),C=P.clone().sub(d.dir);l(c.d,P,C,Math.abs(Math.sin(this.t*2.5+x*1.9))*.1,o(c.d)*.82,a(c.mx,x,f))}});for(let c of t.esc){if(!c.pos)continue;let u=Yn(c.pos);if(u.dot(this.ojo)<-.12)continue;let f=o(c.d),d=Math.min(f>1?14:20,Math.ceil(c.n/1.5)),g=c.sitio?Yn(this.N[c.ruta[c.i]]):Yn(this.N[c.ruta[Math.min(c.i+1,c.ruta.length-1)]]),m=c.sitio?Yn(this.N[c.ruta[Math.max(0,c.i-1)]]).sub(u).negate():g.clone().sub(u);m.addScaledVector(u,-m.dot(u)).normalize();let M=new Y().crossVectors(u,m);for(let x=0;x<d;x++){let v,A=m,P;if(c.sitio){let C=x*2.4+c.id,D=(1.45+x%3*.42*f+Math.sin(this.t*9+x*2)*.16)/dn;v=u.clone().addScaledVector(m,Math.cos(C)*D).addScaledVector(M,Math.sin(C)*D).normalize(),A=u.clone().sub(v),P=Math.abs(Math.sin(this.t*10+x*1.3))*.45}else{let C=Math.floor(x/3),D=x%3-1;v=u.clone().addScaledVector(m,(-C*.8*f+Math.sin(x*7)*.12)/dn).addScaledVector(M,(D*.74*f+Math.sin(x*3.3)*.1)/dn).normalize(),P=Math.abs(Math.sin(this.t*(c.pelea?12:8)+x*1.1))*(c.pelea?.4:.3)}l(c.d,v,A,P,o(c.d),a(c.mx,x*7%d,d))}c.pelea&&Math.random()<e*7&&this.chispas(c.pos,Mr[c.d],3,.8,.5)}for(let c in this.tropa){let u=this.tropa[c];u.m.count=u.n,u.m.instanceMatrix.needsUpdate=!0}}cuadro(e,t,i){let s=this.S;if(this.t+=e,this.fondoM.uniforms.t.value=this.t,j0.value=this.t%500,this.metaGiro)this.giro.slerp(this.metaGiro,1-Math.exp(-e*6)),this.giro.angleTo(this.metaGiro)<.01&&(this.metaGiro=null);else if(i)this.rotar(e*.16,0);else if(!this.dedo){this.rotar(this.vel[0],this.vel[1]);let o=Math.exp(-e*4.5);this.vel[0]*=o,this.vel[1]*=o}this.g.quaternion.copy(this.giro),this.dist+=(this.distMeta-this.dist)*(1-Math.exp(-e*5)),this.temblor*=Math.exp(-e*4),this.cam.position.set(Math.sin(this.t*41)*this.temblor*.35,Math.cos(this.t*37)*this.temblor*.35+this.alza,this.dist),this.ojo.copy(this.cam.position).normalize().applyQuaternion(ri.copy(this.giro).invert()),this.nodo.forEach((o,c)=>{this.seVe[c]=o.o.visible=o.dir.dot(this.ojo)>-.12});let r=!1;if(s.nodos.forEach((o,c)=>{let u=this.dueno[c];for(let f=0;f<4;f++){let d=o.d===f?1:0;u[f]!==d&&(r=!0,u[f]=Math.abs(d-u[f])<.02?d:u[f]+(d-u[f])*(1-Math.exp(-e*3.2)))}}),r&&(this.pintar(),this.decoViva=!0),this.decoViva){this.decoViva=!1;let o=[0,0,0,0];this.deco.forEach(c=>{let u=this.dueno[c.n];ri.setFromUnitVectors(Ys,c.o).multiply(new On().setFromAxisAngle(Ys,c.g)),xn.copy(c.o).multiplyScalar(c.h-.04);for(let d=0;d<3;d++){let g=(d===1?u[1]+u[3]:u[d])*c.s*(d===0&&c.tipo>.45?0:1)*(d===1&&c.tipo>.6?0:1)*(d===2&&c.tipo>.7?0:1);g>.02&&this.dm[d].setMatrixAt(o[d]++,Gi.compose(xn,ri,yr.setScalar(g)))}let f=c.tipo>.6?(u[1]+u[3])*c.s*1.1:0;f>.02&&(this.df.setColorAt(o[3],ja.set(this.cf[c.c])),this.df.setMatrixAt(o[3]++,Gi.compose(xn,ri,yr.setScalar(f))))});{let c=0;Lf.value&&this.pasto.forEach((u,f)=>{let d=this.dueno[u.n],g=Math.max(d[1],d[3])*u.s;g<.05||(ri.setFromUnitVectors(Ys,u.o).multiply(new On().setFromAxisAngle(Ys,u.g)),this.mp.setMatrixAt(c,Gi.compose(xn.copy(u.o).multiplyScalar(u.h-.02),ri,yr.setScalar(g))),this.mp.setColorAt(c++,d[3]>d[1]?ja.copy(this.pastoCol[2]):ja.copy(this.pastoCol[0]).lerp(this.pastoCol[1],f*37%100/100)))}),this.mp.count=c,this.mp.instanceMatrix.needsUpdate=!0,this.mp.instanceColor&&(this.mp.instanceColor.needsUpdate=!0)}[...this.dm,this.df].forEach((c,u)=>{c.count=o[u],c.instanceMatrix.needsUpdate=!0}),this.df.instanceColor.needsUpdate=!0}let a=["#F4EFFF","#7BF08A","#FF7A33","#6FC0FF"],l=["#C6BCE6","#9BE070","#8A3422","#7FB8F0"];this.nodo.forEach((o,c)=>{let u=s.nodos[c],f=u.k==="corazon"?s.era[u.d]:u.n,d=u.k?u.d+u.k+f:"";if(o.clave!==d&&(o.e&&(o.o.remove(o.e),o.e=null),d&&(o.e=new Ht(this.cache[d]||(this.cache[d]=Ff(u.d,u.k,f)),this.mat),o.e.castShadow=o.e.receiveShadow=!0,o.o.add(o.e),o.esc=.1),o.clave=d),o.vr=(o.vr||0)+(1-o.esc)*e*130,o.vr*=Math.exp(-e*8),o.esc+=o.vr*e,o.e){let M=u.k==="corazon"?Math.sin(this.t*3)*.025:Math.sin(this.t*2+c)*.015,x=u.k==="corazon"?1.02:1;o.e.scale.set(x*o.esc*(1-M),x*o.esc*(1+M),x*o.esc*(1-M)),o.e.rotation.z=Math.sin(this.t*1.3+c)*.03}let g=t===c||this.apunta===c;o.aro.material.color.set(s.oro===c?"#FFC83D":a[u.d]),o.aro.material.emissive.set(g?"#FFFFFF":"#000000"),o.aro.material.emissiveIntensity=g?.28+.16*Math.sin(this.t*7):0;let m=g?1.12+Math.sin(this.t*7)*.04:1;o.aro.scale.set(m,g?1.8:1,m),o.dis.material.color.set(l[u.d])}),this.nubes.forEach(o=>{let c=o.a+this.t*o.v*3,u=Math.cos(o.inc);xn.set(Math.cos(c)*u,Math.sin(o.inc),Math.sin(c)*u),o.m.position.copy(xn).multiplyScalar(dn+3.7),o.m.quaternion.setFromUnitVectors(Ys,xn),o.m.scale.set(.95,.5,.8)}),this.tropas(e),this.vivoAmbiente(e),this.ps=this.ps.filter(o=>{if(o.a){if(o.k+=e*3.4,o.k>=1)return!1;let c=Math.max(0,o.k);return o.p.lerpVectors(o.a,o.b,c).addScaledVector(o.o,Math.sin(c*Math.PI)*1.4),o.z=o.k<0?0:o.s,!0}return o.t-=e,o.t<=0?!1:(o.v.addScaledVector(o.o,-9*e),o.p.addScaledVector(o.v,e),o.z=o.s*Math.min(1,o.t*2.5),!0)}),this.ps.forEach((o,c)=>{this.pm.setMatrixAt(c,Gi.compose(o.p,ri.identity(),yr.setScalar(o.z))),this.pm.setColorAt(c,o.c)}),this.pm.count=this.ps.length,this.pm.instanceMatrix.needsUpdate=!0,this.pm.instanceColor.needsUpdate=!0,this.ondas=this.ondas.filter(o=>{if(o.t+=e*1.5,o.t>=1)return this.g.remove(o.m),o.m.material.dispose(),o.rayo&&o.m.geometry.dispose(),!1;if(o.rayo)return o.t+=e*1.6,o.m.material.opacity=Math.max(0,o.rayo*(1-o.t))*(Math.random()>.25?1:.3),!0;let c=.8+o.t*o.tam;return o.m.scale.set(c,1,c),o.m.material.opacity=1-o.t,!0}),this.r.render(this.esc,this.cam)}ambiente(e,t){if(this.oscuro=0,this.fuerza=.35,e.aire){let[i,s,r,a]=e.aire,l=260,o=new Float32Array(l*3);for(let g=0;g<o.length;g++)o[g]=Math.random();let c=new Rn;c.setAttribute("position",new vn(o,3));let u={lluvia:0,sube:1,nieve:2,arena:3,viento:3,flota:4}[i],f=new ci({transparent:!0,depthWrite:!1,depthTest:!1,uniforms:{t:{value:0},c:{value:new ct(s)},f:{value:.35},z:{value:a*this.pr}},vertexShader:`uniform float t,f,z;varying float o;varying float s;void main(){vec3 p=position;s=p.z;float v=${r.toFixed(2)}*(.6+.8*p.z);${["p.y=fract(p.y-t*v);p.x=fract(p.x+t*v*.12);","p.y=fract(p.y+t*v);p.x=fract(p.x+sin(t*.7+p.z*30.)*.03);","p.y=fract(p.y-t*v);p.x=fract(p.x+sin(t*.6+p.z*40.)*.05);","p.x=fract(p.x+t*v);p.y=fract(p.y+sin(t+p.z*30.)*.02);","p.x=fract(p.x+sin(t*.2+p.z*30.)*.06);p.y=fract(p.y+t*v*(p.z-.4));"][u]}gl_Position=vec4(p.x*2.2-1.1,p.y*2.2-1.1,0.,1.);o=step(position.x,f)*(.35+.65*s);gl_PointSize=z*(.6+s)*${u===0||u===3?"3.":"1."};}`,fragmentShader:`uniform vec3 c;varying float o,s;void main(){vec2 q=gl_PointCoord-.5;${u===0?"float a=smoothstep(.07,.0,abs(q.x-q.y*-.12))*smoothstep(.5,.1,abs(q.y));":u===3?"float a=smoothstep(.07,.0,abs(q.y))*smoothstep(.5,.1,abs(q.x));":"float a=smoothstep(.5,.12,length(q));"}gl_FragColor=vec4(c,a*o*.85);
#include <colorspace_fragment>
}`}),d=new bo(c,f);d.frustumCulled=!1,d.renderOrder=20,d.userData.esc=!0,t(d),this.aire=f}if(e.anillo){let s=t(new ms(this.cache.ast||(this.cache.ast=rh()),this.mat,70));s.userData.comp=!0,s.frustumCulled=!1;for(let r=0;r<70;r++){let a=r/70*Ya+Math.random()*.1,l=dn+4.6+Math.random()*1.7;s.setMatrixAt(r,Gi.compose(xn.set(Math.cos(a)*l,(Math.random()-.5)*.8,Math.sin(a)*l),ri.setFromEuler(new yi(r,r*2,0)),yr.setScalar(.1+Math.random()*.22)))}s.rotation.set(.5,0,.35),this.anillo=s}else this.anillo=null}marca(e,t){let i=this.marcas[e]||(this.marcas[e]={});if(i[t])return i[t];let s=this.nodo[e].o,r;return t==="aviso"?(r=new Ht(this.gO||(this.gO=new $i(1,.07,6,44).rotateX(Math.PI/2)),new Pi({color:"#FF2E4A",transparent:!0,toneMapped:!1})),r.position.y=.5):t==="hielo"?(r=new Ht(this.gHielo||(this.gHielo=new zs(1.45,1)),new Mi({color:"#BFEFFF",roughness:.08,transparent:!0,opacity:.5,flatShading:!0,emissive:"#3FA8E0",emissiveIntensity:.25})),r.position.y=.85,r.scale.y=1.15):t==="lava"?(r=new Ht(this.gLava||(this.gLava=new Di(1.45,24,8).scale(1,.16,1)),new Pi({color:"#FF7A1F",toneMapped:!1})),r.position.y=.12):t==="veneno"?(r=new Ht(this.gNube||(this.gNube=ih()),new Mi({color:"#A8E03A",transparent:!0,opacity:.55,roughness:1})),r.position.y=1.5):r=new Ht(this.gRoca||(this.gRoca=rh()),this.mat),s.add(r),i[t]=r}rayo(e){let t=Yn(e),i=t.clone().multiplyScalar(dn+.2),s=t.clone().multiplyScalar(dn+9),r=[];for(let a=0;a<=9;a++){let l=i.clone().lerp(s,a/9);a&&a<9&&l.add(new Y(Math.random()-.5,Math.random()-.5,Math.random()-.5).multiplyScalar(1.1)),r.push(l)}for(let[a,l,o]of[[.13,"#FFFFFF",1],[.36,"#C9B8FF",.5]]){let c=new Ht(new ar(new Os(r,!1,"catmullrom",.05),40,a,5),new Pi({color:l,transparent:!0,opacity:o,toneMapped:!1}));this.g.add(c),this.ondas.push({m:c,t:0,tam:0,rayo:o})}this.destello=1}golpe(e,t){e==="rayo"?(this.rayo(t),this.chispas(t,["#FFFFFF","#B9A8FF","#FFF2A8"],26,1.4)):e==="meteorito"?(this.temblor=Math.max(this.temblor,1),this.onda(t,"#FFB03A",5),this.chispas(t,["#FF8A2B","#FFE45C","#6B5868"],60,1.7)):this.onda(t,{fuego:"#FF8A2B",hielo:"#DFF8FF",lava:"#FF6A1F",veneno:"#B8F03A"}[e],3)}obras(){this.S.nodos.forEach((t,i)=>{let s=t.mu||t.to?t.d+"-"+t.mu+"-"+t.to:"",r=this.muros[i];if(r?r.k!==s:s){if(r)for(let o of[r.m,r.t])o&&this.nodo[i].o.remove(o);if(!s){delete this.muros[i];return}let l=(o,c,u)=>{if(!c)return null;let f=u+t.d+c,d=new Ht(this.cache[f]||(this.cache[f]=Xa[o](c,t.d)),this.mat);return d.castShadow=d.receiveShadow=!0,this.nodo[i].o.add(d),d};this.muros[i]={k:s,m:l("muro",t.mu,"mu"),t:l("torres",t.to,"to")}}let a=this.muros[i];if(a&&a.m){let l=t.mv/[35,70,115][t.mu-1];a.m.visible=l>.01,a.m.scale.y=.35+.65*l}})}guia(e){this.gG===void 0&&(this.gG=new Ht(new Bs(.42,.85,5).rotateX(Math.PI),new Pi({color:"#FFC83D",toneMapped:!1})));let t=this.gG;if(e<0||!this.nodo[e]){t.parent&&t.parent.remove(t);return}t.parent!==this.nodo[e].o&&this.nodo[e].o.add(t),t.position.y=3.6+Math.sin(this.t*5)*.35,t.rotation.y=this.t*2}elJefe(e){let t=this.S.jefe;if(!t)return;let i="jefe"+t.c;(!this.gj||this.gj.userData.S!==this.S)&&(this.gj=new Ht(this.cache[i]||(this.cache[i]=Pf(t.c)),this.mat),this.gj.userData={S:this.S,comp:!0,salto:0,mira:new Y(0,0,1)},this.gj.castShadow=!0,this.g.add(this.gj),this.propios.push(this.gj));let s=this.gj,r=s.userData,a=Yn(t.pos).normalize();if(s.visible=t.n>0&&a.dot(this.ojo)>-.2,r.salto=Math.max(0,r.salto-e*1.6),!s.visible)return;let l=t.a>=0?Yn(this.N[t.a]).sub(a):this.ojo.clone().sub(a);l.addScaledVector(a,-l.dot(a)),l.lengthSq()>1e-5&&r.mira.lerp(l.normalize(),1-Math.exp(-e*3)),r.mira.addScaledVector(a,-r.mira.dot(a)),r.mira.lengthSq()<1e-5&&r.mira.set(a.y,-a.x,.01),r.mira.normalize();let o=new Y().crossVectors(a,r.mira);Gi.makeBasis(o,a,r.mira),s.quaternion.setFromRotationMatrix(Gi);let c=t.a>=0,u=Math.sin(this.t*(c?9:2.6))*(c?.05:.03),f=Math.sin(r.salto*Math.PI)*1.6;c&&s.rotateZ(Math.sin(this.t*6)*.07),s.position.copy(a).multiplyScalar(this.hAt(a.x,a.y,a.z)+(t.a<0&&this.S.nodos[t.i].k?.35:0)+f);let d=.95+t.c*.035;s.scale.set(d*(1-u),d*(1+u),d*(1-u)),c&&Math.random()<e*8&&this.chispas(t.pos,["#C2480F","#6B4A3A","#FF8A2B"],2,.5,.2)}saltaJefe(){this.gj&&(this.gj.userData.salto=1)}vivoAmbiente(e){this.obras(),this.elJefe(e);let t=this.S,i=this.pal,s=t.cl&&t.cl.on;if(this.aire){this.aire.uniforms.z.value=i.aire[3]*this.pr,this.aire.uniforms.t.value=(this.aire.uniforms.t.value+e)%1e3;let a=s&&s!=="cristal"&&s!=="eclipse"?1:i.aire[0]==="nieve"||i.aire[0]==="sube"||i.aire[0]==="flota"?.55:.1;this.fuerza+=(a-this.fuerza)*(1-Math.exp(-e*1.5)),this.aire.uniforms.f.value=this.fuerza}this.anillo&&(this.anillo.rotation.y+=e*.05);let r=s==="eclipse"?1:s==="arena"||s==="lluvia"?.35:0;this.oscuro+=(r-this.oscuro)*(1-Math.exp(-e*1.5)),this.destello=Math.max(0,(this.destello||0)-e*3.5),this.sol.intensity=3.1*(1-this.oscuro*.62)+this.destello*4,this.hem.intensity=1.35*(1-this.oscuro*.35)+this.destello*1.5,this.fondoM.uniforms.o.value=this.oscuro*.55,this.fondoM.uniforms.l.value=this.destello*.5,this.fondoM.uniforms.e.value=i.eclipse?this.oscuro:0,t.nodos.forEach((a,l)=>{let o=this.marcas[l];if(!a.ax&&!a.fx){if(o)for(let c in o)o[c].visible=!1;return}if(o)for(let c in o)o[c].visible=!1;if(a.ax){let c=this.marca(l,"aviso"),u=1.3+Math.abs(Math.sin(this.t*7))*.55;if(c.visible=!0,c.scale.set(u,2.2,u),a.ax==="meteorito"){let f=this.marca(l,"roca"),d=Math.min(1,Math.max(0,a.av/5));if(f.visible=!0,f.position.set(d*9,.6+d*13,d*4),f.rotation.set(this.t*3,this.t*2,0),f.scale.setScalar(.75),Math.random()<e*40){xn.copy(f.position),this.nodo[l].o.localToWorld(xn),this.g.worldToLocal(xn);let g=xn.length();this.chispas([xn.x/g,xn.y/g,xn.z/g],["#FF8A2B","#FFE45C"],2,.25,g-dn)}}}if(a.fx&&a.fx!=="fuego"){let c=this.marca(l,a.fx),u=Math.min(1,a.ft);c.visible=!0,a.fx==="lava"?(c.scale.set(u*(1+Math.sin(this.t*4)*.04),1,u),c.material.color.setHSL(.05+Math.sin(this.t*5+l)*.015,1,.55)):a.fx==="veneno"?(c.rotation.y=this.t*.4,c.scale.setScalar(u*(1.15+Math.sin(this.t*2)*.06))):c.scale.set(u,1.15*u,u)}(a.fx==="fuego"||a.fx==="lava")&&Math.random()<e*16&&this.chispas(t.nodos[l].p,["#FF6A1F","#FFC83D","#FFE9A0"],2,.6,.5)})}calidad(e){this.nivel=e;let t=devicePixelRatio||1;this.pr=Math.min([1.1,1.5,2][e],t),Lf.value=e?1:0,this.sombras=e>0,this.sol.castShadow=this.sombras,this.r.shadowMap.enabled=this.sombras,Ef([.8,1,1.5][e],[.5,.6,.8][e]),this.sucio=!0,this.decoViva=!0,this.r.setPixelRatio(this.pr),this.w&&this.r.setSize(this.w,this.h,!1)}aliviar(){return this.nivel>0?(this.calidad(this.nivel-1),!0):this.pr>.85?(this.pr=.85,this.r.setPixelRatio(this.pr),this.r.setSize(this.w,this.h,!1),!0):!1}};var Of={};bh(Of,{SERVIDORES:()=>J0,Sala:()=>pl,leerCodigo:()=>Bf,nuevoCodigo:()=>lh});var js=Wg(Z0(),1),J0=["wss://broker.emqx.io:8084/mqtt","wss://broker.hivemq.com:8884/mqtt"],Eb=[{urls:["stun:stun.l.google.com:19302","stun:stun.cloudflare.com:3478"]}],Tb="ABCDEFGHJKMNPQRSTUVWXYZ23456789",Df=new TextEncoder,wb=new TextDecoder,Nf=n=>Array.from(n,e=>e.toString(16).padStart(2,"0")).join(""),lh=()=>{let n="";for(;n.length<7;){let e=js.default.randomBytes(1)[0];e<248&&(n+=Tb[e%31])}return/[0-9]/.test(n)?n:lh()},Bf=n=>{let e=String(n).toUpperCase(),t=e.match(/(?:^|[^A-Z0-9])([A-HJKMNP-Z2-9]{7})(?![A-Z0-9])/g);if(t){let s=t.map(r=>r.slice(-7));return s.find(r=>/[0-9]/.test(r))||s[s.length-1]}let i=e.replace(/[^A-Z0-9]/g,"");return/^[A-HJKMNP-Z2-9]{7}$/.test(i)?i:null},Uf=class{constructor(e,t,i,s){Object.assign(this,{url:e,tema:t,alRecibir:i,alCambiar:s,lista:!1,espera:800,vivo:!0,buf:new Uint8Array(0)}),this.abrir()}abrir(){if(!this.vivo)return;let e;try{e=new WebSocket(this.url,"mqtt")}catch{return this.reintentar()}this.w=e,e.binaryType="arraybuffer",this.buf=new Uint8Array(0);let t=setTimeout(()=>{try{e.close()}catch{}},9e3);e.onopen=()=>{let i="br"+Nf(js.default.randomBytes(9));this.paquete(16,[...this.cad("MQTT"),4,2,0,45,...this.cad(i)])},e.onmessage=i=>{let s=new Uint8Array(i.data),r=new Uint8Array(this.buf.length+s.length);if(r.set(this.buf),r.set(s,this.buf.length),this.buf=r,r.length>4e5)return e.close();this.leer()},e.onclose=()=>{if(clearTimeout(t),clearInterval(this.latido),this.w!==e)return;let i=this.lista;this.lista=!1,i&&this.alCambiar(),this.reintentar()},e.onerror=()=>{},this.lim=t}reintentar(){this.vivo&&(setTimeout(()=>this.abrir(),this.espera),this.espera=Math.min(8e3,this.espera*1.7))}cad(e){let t=Df.encode(e);return[t.length>>8,t.length&255,...t]}paquete(e,t){let i=[],s=t.length;do{let a=s%128;s=Math.floor(s/128),s&&(a|=128),i.push(a)}while(s);let r=new Uint8Array(1+i.length+t.length);r[0]=e,r.set(i,1),r.set(t,1+i.length);try{this.w.send(r)}catch{}}leer(){for(;;){let e=this.buf;if(e.length<2)return;let t=0,i=1,s=1,r;do{if(s>=e.length)return;r=e[s++],t+=(r&127)*i,i*=128}while(r&128&&s<5);if(e.length<s+t)return;let a=e.subarray(s,s+t),l=e[0]>>4;if(this.buf=e.slice(s+t),l===2){if(a[1]!==0){this.w.close();return}this.paquete(130,[0,1,...this.cad(this.tema),0])}else if(l===9){if(a[2]>2){this.w.close();return}clearTimeout(this.lim),this.lista=!0,this.espera=800,this.latido=setInterval(()=>this.paquete(192,[]),2e4),this.alCambiar()}else if(l===3){let o=a[0]*256+a[1];this.alRecibir(a.slice(2+o+(e[0]>>1&3?2:0)))}}}publicar(e,t){if(!this.lista||this.w.bufferedAmount>2e5)return;let i=this.cad(e),s=new Uint8Array(i.length+t.length);s.set(i),s.set(t,i.length),this.paquete(48,s)}cerrar(){this.vivo=!1,clearInterval(this.latido),clearTimeout(this.lim);try{this.w.close()}catch{}}},pl=class{constructor(e,t,i,s={}){Object.assign(this,{codigo:e,anfitrion:t,al:i,op:s,u:Nf(js.default.randomBytes(6)),otro:null,q:0,uq:0,rn:0,rv:0,pend:[],fuera:new Map,vivo:!0,visto:performance.now(),dc:null});let r=js.default.hash(Df.encode("brotal-sala-1:"+e));for(let l=0;l<400;l++)r=js.default.hash(r);this.clave=r.slice(0,32);let a="brotal/1/"+Nf(r.slice(32,48))+"/";this.para=a+(t?"b":"a"),this.mq=(s.servidores||J0).map(l=>new Uf(l,a+(t?"a":"b"),o=>this.cifrado(o),()=>this.cambio())),this.reloj=setInterval(()=>this.tic(),700),this.inicio=performance.now()}get directo(){return!!this.dc&&this.dc.readyState==="open"}get silencio(){return(performance.now()-this.visto)/1e3}cambio(){this.al.estado(this.mq.some(e=>e.lista)?"lista":"conectando")}tic(){if(!this.vivo)return;let e=document.hidden;if(!this.otro){!this.anfitrion&&this.mq.some(t=>t.lista)&&this.crudo({k:"hola"}),!this.mq.some(t=>t.lista)&&performance.now()-this.inicio>14e3&&(this.inicio=performance.now(),this.al.error("sin-red"));return}e||this.crudo({k:"vivo"});for(let t of this.pend)this.crudo(t)}crudo(e){let t=JSON.stringify({u:this.u,q:++this.q,...e});if(this.directo&&this.dc.bufferedAmount<2e5)try{this.dc.send(t);return}catch{}let i=js.default.randomBytes(24),s=js.default.secretbox(Df.encode(t),i,this.clave),r=new Uint8Array(24+s.length);r.set(i),r.set(s,24);for(let a of this.mq)a.publicar(this.para,r)}enviar(e){this.otro&&this.crudo({k:"m",m:e})}seguro(e){if(!this.otro)return;let t={k:"s",r:++this.rn,m:e};this.pend.push(t),this.crudo(t)}cifrado(e){if(e.length<41||e.length>6e4)return;let t=js.default.secretbox.open(e.subarray(24),e.subarray(0,24),this.clave);t&&this.texto(wb.decode(t))}texto(e){let t;try{t=JSON.parse(e)}catch{return}if(!(!t||typeof t.u!="string"||t.u===this.u||!this.vivo)){if(!this.otro){if(this.anfitrion?t.k!=="hola":t.k!=="pasa"||t.a!==this.u)return;this.otro=t.u,this.visto=performance.now(),this.anfitrion&&this.crudo({k:"pasa",a:t.u}),this.al.junto(),this.anfitrion&&this.directoAbrir();return}if(t.u!==this.otro){this.anfitrion&&t.k==="hola"&&this.crudo({k:"llena",a:t.u});return}if(this.visto=performance.now(),t.k==="hola"&&this.anfitrion)return this.crudo({k:"pasa",a:t.u});if(t.k==="c"){this.pend=this.pend.filter(i=>i.r>t.r);return}if(t.k==="s"){if(!Number.isInteger(t.r))return;for(t.r>this.rv&&this.fuera.size<200&&this.fuera.set(t.r,t.m);this.fuera.has(this.rv+1);){let i=this.fuera.get(++this.rv);this.fuera.delete(this.rv),this.recibido(i)}this.vivo&&this.crudo({k:"c",r:this.rv});return}if(t.k==="m"){if(!(t.q>this.uq))return;this.uq=t.q,this.al.mensaje(t.m)}}}recibido(e){e&&e.$==="sdp"?this.senal(e):this.al.mensaje(e)}par(){if(this.op.sinDirecto||typeof RTCPeerConnection>"u")return null;if(this.pc)return this.pc;let e;try{e=new RTCPeerConnection({iceServers:this.op.stun||Eb})}catch{return null}return this.pc=e,e.onicecandidate=t=>{t.candidate&&this.seguro({$:"sdp",c:t.candidate.toJSON()})},e.ondatachannel=t=>this.canal(t.channel),e}canal(e){this.dc=e,e.onmessage=t=>{typeof t.data=="string"&&t.data.length<6e4&&this.texto(t.data)},e.onopen=e.onclose=()=>this.al.estado(this.directo?"directo":"lista")}async directoAbrir(){let e=this.par();if(e)try{this.canal(e.createDataChannel("b")),await e.setLocalDescription(await e.createOffer()),this.seguro({$:"sdp",d:e.localDescription.toJSON()})}catch{}}async senal(e){let t=this.par();if(t){this.cola=this.cola||[];try{if(e.d){await t.setRemoteDescription(e.d),e.d.type==="offer"&&(await t.setLocalDescription(await t.createAnswer()),this.seguro({$:"sdp",d:t.localDescription.toJSON()}));for(let i of this.cola.splice(0))await t.addIceCandidate(i)}else e.c&&(t.remoteDescription?await t.addIceCandidate(e.c):this.cola.push(e.c))}catch{}}}cerrar(e=!0){if(this.vivo){if(e&&this.otro)for(let t=0;t<2;t++)this.crudo({k:"m",m:{k:"chau"}});this.vivo=!1,clearInterval(this.reloj),setTimeout(()=>{for(let t of this.mq)t.cerrar();try{this.pc&&this.pc.close()}catch{}},250)}}};function $0(n){let e=Math.PI*2,t=F=>()=>{F=F+1831565813|0;let V=Math.imul(F^F>>>15,1|F);return V=V+Math.imul(V^V>>>7,61|V)^V,((V^V>>>14)>>>0)/4294967296};function i(F){let V=t(77),X=()=>V()*2-1,G=(ie,le)=>{let Te=Math.floor(ie*F),be=new Float32Array(Te);for(let ge=0;ge<Te;ge++)be[ge]=le(ge/F,ge);return be},Q=(ie,le=.9)=>{let Te=0;for(let ge of ie)Te=Math.max(Te,Math.abs(ge));if(Te)for(let ge=0;ge<ie.length;ge++)ie[ge]*=le/Te;let be=Math.min(ie.length,Math.floor(F*.012));for(let ge=0;ge<be;ge++)ie[ie.length-1-ge]*=ge/be;return ie},j=(ie,le,Te=le)=>{let be=0,ge=0;for(let ot=0;ot<ie.length;ot++){let ut=le*Math.pow(Te/le,ot/ie.length),Wt=1-Math.exp(-e*ut/F);be+=Wt*(ie[ot]-be),ge+=Wt*(be-ge),ie[ot]=ge}return ie},ce=(ie,le)=>{let Te=0,be=1-Math.exp(-e*le/F);for(let ge=0;ge<ie.length;ge++)Te+=be*(ie[ge]-Te),ie[ge]-=Te;return ie},K=(ie,le)=>G(ie,Te=>X()*le(Te)),ee=(...ie)=>{let le=new Float32Array(Math.max(...ie.map(([Te,,be=0])=>Te.length+Math.floor(be*F))));for(let[Te,be,ge=0]of ie){let ot=Math.floor(ge*F);for(let ut=0;ut<Te.length;ut++)le[ut+ot]+=Te[ut]*be}return le},te=(ie,le,Te,be,ge=.002)=>G(Math.max(...le)*5,ot=>{let ut=0;for(let Wt=0;Wt<be.length;Wt++)ut+=Te[Wt]*Math.exp(-ot/le[Wt])*Math.sin(e*ie*be[Wt]*ot);return ut*Math.min(1,ot/ge)}),oe=(ie,le,Te,be,ge=Math.sin)=>{let ot=0;return G(ie,ut=>(ot+=e*le*Math.pow(Te/le,ut/ie)/F,ge(ot)*be(ut)))},xe=ie=>le=>Math.min(1,le/.004)*Math.exp(-le/ie),ve=ie=>le=>Math.sin(Math.PI*Math.min(1,le/ie))**1.5,He=(ie,le)=>oe(le,ie,ie*1.9,Te=>Math.min(1,Te/.004)*Math.exp(-Te/(le*.3))),q=(ie,le,Te=.5)=>{let be=Math.round(F/ie),ge=Float32Array.from({length:be},X);j(ge,3400);let ot=0;return G(le,()=>{let ut=(ot+1)%be,Wt=ge[ot];return ge[ot]=(ge[ot]*Te+ge[ut]*(1-Te))*.9965,ot=ut,Wt})},ue=(ie,le)=>{let Te=Math.floor(.5*F),be=Math.floor(ie*F),ge=new Float32Array(be);for(let ot=0;ot<be;ot++){let ut=ot<Te?ot/Te:1;ge[ot]=le[ot]*Math.sqrt(ut)+(ot<Te?le[ot+be]*Math.sqrt(1-ut):0)}return ge},Re={marimba:()=>ee([te(261.63,[.34,.07,.028],[1,.32,.16],[1,3.93,9.4]),1],[j(K(.03,xe(.006)),2600),.25]),kalimba:()=>ee([te(261.63,[.85,.3,.1,.05],[1,.22,.2,.1],[1,2.01,5.43,8.9],.0015),1],[ce(K(.02,xe(.004)),1800),.12]),arpa:()=>q(261.63,1.9),bajo:()=>j(ee([q(65.41,1.5,.5),1],[te(65.41,[.6],[.8],[1],.006),1]),900),flauta:()=>{let ie=0,le=j(K(1.5,Te=>1),2200);return G(1.5,(Te,be)=>(ie+=e*261.63*(1+.0045*Math.sin(e*5.2*Te)*Math.min(1,Te*2.4))/F,Math.min(1,Te/.05)*Math.min(1,(1.5-Te)/.5)*(.85+.15*Math.exp(-Te*5))*(Math.sin(ie)+.28*Math.sin(2*ie)+.1*Math.sin(3*ie)+le[be]*.5)))},bombo:()=>ee([oe(.55,130,44,xe(.16)),1],[j(K(.05,xe(.01)),900),.5]),madera:()=>te(820,[.035,.02],[1,.5],[1,1.52]),maraca:()=>ce(K(.09,ie=>Math.min(1,ie/.012)*Math.exp(-ie/.022)),4200),parche:()=>ee([oe(.4,230,125,xe(.1)),1],[j(K(.12,xe(.03)),1900),.45]),gota:()=>ee([He(560,.11),1],[Pe(1250),.16]),no:()=>ee([te(150,[.07,.03],[1,.5],[1,2.4]),1],[te(112,[.08],[.8],[1]),1,.09]),brote:()=>ee([He(240,.2),.9],[He(380,.16),.7,.09],[He(610,.14),.55,.17],[Fe(.42,.5),.55,.04]),marcha:()=>ee(...[0,.085,.17,.25].map((ie,le)=>[ee([te(135+le*14,[.045],[1],[1]),.8],[Fe(.07,1),.6]),.7+le*.1,ie])),semilla:()=>ee([oe(.13,880,250,xe(.04)),.8],[ce(K(.06,xe(.014)),1500),.5]),soplo:()=>{let ie=K(.42,ve(.42));return j(ce(ie,350),700,3800)},mordisco:()=>ee([oe(.1,420,130,xe(.03)),.9],[j(K(.05,xe(.012)),3e3),.7],[oe(.1,340,110,xe(.03)),.8,.085],[j(K(.06,xe(.014)),2400),.7,.085]),chispa:()=>ee(...[0,3,7,12,15,19].map((ie,le)=>[te(1046*Math.pow(2,ie/12),[.22,.06],[1,.25],[1,2.76]),.5-le*.05,le*.045])),trueno:()=>ee([ce(K(.25,ie=>Math.exp(-ie/.03)+.5*Math.exp(-((ie-.07)**2)/2e-4)),900),.7],[j(K(1.9,ie=>Math.min(1,ie/.02)*Math.exp(-ie/.5)*(.7+.3*Math.sin(ie*31)*Math.sin(ie*13))),420,90),3.4]),explosion:()=>ee([oe(.8,120,30,xe(.22)),1],[j(K(1.1,xe(.22)),2600,160),1.9]),piedra:()=>ee(...[0,.05,.09,.16,.22,.31,.42].map((ie,le)=>[ee([te(210-le*14,[.03,.02],[1,.6],[1,1.73]),.8],[j(K(.12,xe(.028)),1700),1.1]),1-le*.1,ie])),hielo:()=>ee(...[1900,2540,3170,2210,3900].map((ie,le)=>[te(ie,[.25,.1],[1,.4],[1,1.41]),.4,le*.035]),[ce(K(.2,xe(.04)),4e3),.4]),fuego:()=>{let ie=j(K(1,Te=>ve(1)(Te)*.8),900,1500),le=G(1,()=>V()<.0016?X()*3:0);return ee([ie,1.6],[j(le,3800),1.1])},lava:()=>ee(...[0,.09,.17,.3,.38,.52].map((ie,le)=>[He(90+le*53%110,.2),.9,ie]),[j(K(.8,ve(.8)),300),1.8]),gas:()=>j(ce(K(.9,ie=>ve(.9)(ie)*(.8+.2*Math.sin(ie*60))),1100),3200,1300),meteorito:()=>ee([oe(.45,1500,260,ie=>(ie/.45)**2*.5),.5],[oe(.9,110,28,xe(.26)),1.1,.42],[j(K(1.2,xe(.25)),2400,130),2,.42]),alerta:()=>{let ie=le=>G(.26,Te=>{let be=0;for(let ge=1;ge<7;ge++)be+=Math.sin(e*le*ge*Te)/ge**1.4;return be*Math.min(1,Te/.02)*Math.min(1,(.26-Te)/.08)});return j(ee([ie(392),.8],[ie(523.25),.8,.17]),2100)},mal:()=>j(ee(...[330,294,247].map((ie,le)=>[G(.42,Te=>{let be=0;for(let ge=1;ge<6;ge++)be+=Math.sin(e*ie*ge*Te*(1-Te*.05))/ge**1.5;return be*Math.min(1,Te/.02)*Math.exp(-Te/.2)}),.8,le*.16])),1500),pajaro:()=>ee(...[0,.13,.24].map((ie,le)=>[oe(.09,2500+le*260,3300-le*150,ve(.09)),.6,ie])),grillo:()=>G(.5,ie=>Math.sin(e*4300*ie)*Math.max(0,Math.sin(e*26*ie))**3*ve(.5)(ie)),ave:()=>oe(.7,520,390,ie=>ve(.7)(ie)*(.7+.3*Math.sin(ie*40))),aire:()=>{let ie=j(K(8.5,le=>.55+.45*Math.sin(le*.74)*Math.sin(le*1.9)),420);return ue(8,ie)},lluvia:()=>{let ie=ce(K(6.5,()=>.22),1600),le=j(G(6.5,()=>V()<.003?X():0),2600);return ue(6,ee([ie,1],[le,5]))},brasa:()=>{let ie=j(K(6.5,()=>.5),260),le=j(G(6.5,()=>V()<5e-4?X()*2:0),3600);return ue(6,ee([ie,1.2],[le,2]))}},Pe=ie=>te(ie,[.02],[1],[1]),Fe=(ie,le)=>ce(j(K(ie,Te=>ve(ie)(Te)*(.55+.45*Math.sin(Te*90*le)*Math.sin(Te*37))),5200),1700);return{I:Re,colchon:()=>{let le=Math.floor(4*F),Te=[1,.55,.38,.22,.15,.1,.06];return[0,1].map(be=>{let ge=new Float32Array(le),ot=[-1.25,-.5,.25,1].map((ut,Wt)=>Math.round((261.63+ut+(be?.25*(Wt%2?1:-1):0))*4)/4);for(let ut of ot){let Wt=V()*7;for(let Lt=0;Lt<Te.length;Lt++){let bn=e*ut*(Lt+1)/F,Sn=Te[Lt]*.25,An=Math.sin(Wt*(Lt+1)),Dn=Math.cos(Wt*(Lt+1)),Nn=Math.sin(bn),J=Math.cos(bn);for(let Cn=0;Cn<le;Cn++){ge[Cn]+=An*Sn;let Jt=An*J+Dn*Nn;Dn=Dn*J-An*Nn,An=Jt}}}return ge})},parejo:Q}}let s=[0,2,4,5,7,9,11],r=[0,2,3,5,7,8,10],a=[0,2,3,5,7,9,10],l=[0,2,4,6,7,9,11],o=[0,1,3,5,7,8,10],c={menu:[5,s,[0,4,5,3],92,"flauta","aire","pajaro"],tierra:[0,s,[0,4,5,3],104,"marimba","aire","pajaro"],lluvia:[-3,a,[0,3,5,4],96,"kalimba","lluvia"],fuego:[2,r,[0,5,6,4],116,"marimba","brasa"],hielo:[4,l,[0,1,5,4],88,"kalimba","aire"],rayo:[-1,r,[0,5,2,6],118,"arpa","lluvia"],arena:[2,o,[0,1,6,0],108,"flauta","aire"],lava:[-2,o,[0,5,1,0],112,"marimba","brasa"],esporas:[1,a,[0,3,0,6],98,"kalimba","aire","grillo"],meteoritos:[-4,r,[0,6,5,4],114,"arpa","aire"],viento:[7,s,[0,3,1,4],120,"flauta","aire","ave"],cristal:[6,l,[0,1,0,4],94,"kalimba","aire"],eclipse:[-5,r,[0,3,5,4],90,"flauta","aire","grillo"],origen:[-3,r,[0,5,6,4],120,"arpa","brasa"]},u=[[0,1.5,2,3],[0,1,1.5,2.5,3],[0,.5,1,2,3],[0,1,2,2.5,3.5],[0,2,3]];function f(F){let[V,X,G]=c[F],Q=t([...F].reduce((oe,xe)=>oe*31+xe.charCodeAt(0)|0,7)),j=oe=>V+X[(oe%7+7)%7]+12*Math.floor(oe/7),ce=(oe,xe)=>{let ve=[],He=[4,2,7][Math.floor(Q()*3)];for(let q=0;q<2;q++){let ue=u[Math.floor(Q()*u.length)],Re=G[(oe+q)%4];ue.forEach((Pe,Fe)=>{if(Fe===0||Pe===2){let at=null;for(let ie=-7;ie<14;ie++)[0,2,4].includes(((ie-Re)%7+7)%7)&&(at===null||Math.abs(ie-He)<Math.abs(at-He))&&(at=ie);He=at}else He+=[-2,-1,-1,1,1,2][Math.floor(Q()*6)];He=Math.max(-1,Math.min(10,He)),ve.push([q*4+Pe,He,(ue[Fe+1]??4)-Pe])})}if(xe){ve.pop();let q=ve[ve.length-1][1],ue=G[3];ve.push([7,[ue-7,ue,ue+2,ue+4,ue-3,ue-5].filter(Re=>Re>-2&&Re<9).sort((Re,Pe)=>Math.abs(Re-q)-Math.abs(Pe-q)||(Re%7?1:-1))[0],1])}return ve},K=ce(0),ee=ce(2),te=ce(2,!0);return{nota:j,ac:G,mel:[K,ee,K,te].flatMap((oe,xe)=>oe.map(([ve,He,q])=>[ve+xe*8,j(He)+12,q]))}}function d(F,V,X,G,Q,j){let[,,,ce,K]=c[V],ee=60/ce,{nota:te,ac:oe,mel:xe}=X,ve=Q%8,He=Math.floor(Q/8),q=oe[ve%4],ue=(ie,le,Te)=>F.toca(ie,G+le*ee,Te),Re=V==="menu",Pe=()=>1+(x()-.5)*.18;if([q,q+2,q+4].forEach((ie,le)=>ue("colchon",0,{semi:te(ie)-(te(ie)>7?12:0),v:j?.05:.065,dur:4*ee-.12,eco:.35,pan:(le-1)*.3})),j>=3){let ie=be=>(te(be)%12+12)%12-((te(q)%12+12)%12>7?12:0),le=ie(q),Te=((te(q+4)-te(q))%12+12)%12;if(j===3){for(let be=0;be<4;be+=2)ue("bombo",be,{v:.3*Pe(),eco:.15}),ue("bombo",be+.34,{v:.17*Pe(),semi:-2});for(let be=0;be<8;be++)ue("bajo",be/2,{semi:le,v:(.13+ve*.018)*Pe(),dur:ee*.28}),ue("madera",be/2+.25,{v:(.03+ve*.006)*Pe(),semi:be%2?-5:-8,pan:be%2?.5:-.5});[0,1.5,3].forEach((be,ge)=>ue("arpa",be,{semi:te(q+[4,2,0][ge]),v:.16*Pe(),eco:.5,pan:(ge-1)*.4})),ve%2&&ue("flauta",2,{semi:te(q+4)-12,v:.09,eco:.5,dur:1.8*ee})}else{for(let be=0;be<4;be++)[0,.5,.75].forEach((ge,ot)=>ue("bajo",be+ge,{semi:le+(ot===2&&be%2?Te:0),v:.33*Pe(),dur:ee*.22}));[0,.75,2,2.75].forEach(be=>ue("bombo",be,{v:.44*Pe()})),[1,1.5,3,3.25,3.5].forEach((be,ge)=>ue("parche",be,{v:(ge%2?.2:.32)*Pe(),semi:-2+ge,eco:.2,pan:(ge-2)*.2}));for(let be=0;be<16;be++)ue("maraca",be/4,{v:(be%4?.05:.1)*Pe(),pan:.4});[0,.5,1,2,2.5,3].forEach((be,ge)=>ue("marimba",be,{semi:te(q+[0,4,2,0,2,4][ge]),v:.2*Pe(),eco:.2,pan:ge%2?.4:-.4})),ve%2===0&&[[0,4,.4],[.5,4,.4],[1,7,2.4]].forEach(([be,ge,ot])=>ue("flauta",be,{semi:te(q+ge)-12,v:.17,eco:.4,dur:ot*ee})),ve===7&&[2,2.25,2.5,2.75,3,3.25,3.5,3.75].forEach((be,ge)=>ue("parche",be,{v:.18+ge*.03,semi:6-ge,pan:-.35+ge*.1}))}return}if((j?[0,.5,1.5,2,2.5,3.5]:Re?[0,2.5]:[0,1.5,2.5]).forEach((ie,le)=>ue("bajo",ie,{semi:(te(ie===2.5||ie===3.5?q+4:q)%12+12)%12-((te(q)%12+12)%12>7?12:0),v:(j?.34:.3)*Pe(),dur:ee*(j?.45:1.1)})),(Re?[0,2,4,7,4,2,4,2]:[0,4,2,4,7,4,2,4]).forEach((ie,le)=>{!Re&&!j&&He%2===0&&le%2||ue(Re||K==="marimba"?"arpa":"marimba",le/2+(le%2?.03:0),{semi:te(q+ie),v:(Re?.15:.13)*Pe(),eco:.25,pan:le%2?.35:-.35})}),He>0||Re||j)for(let[ie,le,Te]of xe)ie>=ve*4&&ie<ve*4+4&&(ue(K,ie-ve*4,{semi:le,v:{flauta:.17,marimba:.3,kalimba:.26,arpa:.3}[K]*Pe(),eco:.4,pan:.08,...K==="flauta"?{dur:Math.max(.12,Te*ee*.85)}:{}}),j>1&&ue("flauta",ie-ve*4,{semi:le-12,v:.09,eco:.3,dur:Math.max(.12,Te*ee*.8)}));for(let ie=0;ie<8;ie++)ue("maraca",ie/2+(ie%2?.04:0),{v:(ie%2?.085:.045)*(j?1.5:1)*Pe(),pan:.4});return Re||[0,1.5,2.5].forEach(ie=>ue("madera",ie,{v:.07*Pe(),pan:-.45,semi:ie?0:3})),j?([0,1.5,2,...j>1?[.5,3.5]:[]].forEach(ie=>ue("bombo",ie,{v:.42*Pe()})),[1,3,...j>1?[2.75,3.75]:[]].forEach(ie=>ue("parche",ie,{v:.3*Pe(),eco:.2,pan:.15})),ve===7&&[2,2.5,3,3.25,3.5,3.75].forEach((ie,le)=>ue("parche",ie,{v:.16+le*.04,semi:5-le,pan:-.3+le*.12}))):Re||ue("bombo",0,{v:.2}),G+4*ee}let g=32e3,m=i(g),M={},x=t(5),v=F=>M[F]||(M[F]=F==="colchon"?m.colchon():[m.parejo(m.I[F]())]);function A(F,V){let X=Math.floor(F*V),G=new Float32Array(X),Q=new Float32Array(X),j=new Float32Array(X);return{L:G,R:Q,toca(ce,K,ee={}){let te=v(ce),oe=te[0],xe=te[1]||oe,ve=Math.pow(2,(ee.semi||0)/12)*g/V,He=ee.v??.5,q=((ee.pan||0)+1)*Math.PI/4,ue=He*Math.cos(q)*1.2,Re=He*Math.sin(q)*1.2,Pe=Math.floor(K*V),Fe=ee.eco||0,at=Math.min(X-Pe,Math.floor((oe.length-2)/ve),ee.dur?Math.floor((ee.dur+.2)*V):1e9),ie=ee.dur?Math.floor(ee.dur*V):at,le=ce==="colchon"?Math.floor(.09*V):0,Te=1,be=Math.pow(.004,1/(.2*V));for(let ge=0,ot=0;ge<at;ge++,ot+=ve){let ut=ot|0,Wt=ot-ut;ge>ie?Te*=be:ge<le?Te=ge/le:ge===le&&(Te=1);let Lt=(oe[ut]+(oe[ut+1]-oe[ut])*Wt)*Te,bn=xe===oe?Lt:(xe[ut]+(xe[ut+1]-xe[ut])*Wt)*Te;G[Pe+ge]+=Lt*ue,Q[Pe+ge]+=bn*Re,Fe&&(j[Pe+ge]+=(Lt+bn)*.5*He*Fe)}},cerrar(ce){[[G,[.0297,.0371,.0411,.0437],[.005,.0017]],[Q,[.0307,.0359,.0423,.0451],[.0053,.0019]]].forEach(([K,ee,te])=>{let oe=new Float32Array(X);for(let xe of ee){let ve=Math.round(xe*V),He=new Float32Array(ve),q=0,ue=0;for(let Re=0;Re<X;Re++){let Pe=He[q];ue+=.55*(Pe-ue),He[q]=j[Re]+ue*.78,++q===ve&&(q=0),oe[Re]+=Pe}}for(let xe of te){let ve=Math.round(xe*V),He=new Float32Array(ve),q=0;for(let ue=0;ue<X;ue++){let Re=He[q],Pe=oe[ue]+Re*.6;He[q]=Pe,oe[ue]=Re-Pe*.6,++q===ve&&(q=0)}}for(let xe=0;xe<X;xe++)K[xe]+=oe[xe]*.3});for(let K of[G,Q])for(let ee=0;ee<X;ee++){let te=K[ee],oe=te<0?-te:te;oe>.7&&(K[ee]=(te<0?-1:1)*(.7+.28*(1-Math.exp((.7-oe)/.28))))}return[G,Q]}}}let P=5,C=()=>P%12,D={gana:4.4,pierde:4,evo:2.6,toma:1.7,trueno:2.4,rayo:2.4,bum:1.7,meteorito:2.2,clima:1.3,mal:1.4,veneno:1,fuego:1.1,lava:1},T=F=>({toque:()=>F("gota",{v:.6}),no:()=>F("no",{v:.4}),planta:()=>F("brote",{v:.55,eco:.25}),marcha:()=>F("marcha",{v:.42}),tiro:()=>F("semilla",{v:.3}),lanza:()=>F("soplo",{v:.34,eco:.15}),mordida:()=>F("mordisco",{v:.45}),alerta:()=>F("alerta",{v:.3,eco:.3}),mal:()=>F("mal",{v:.5,eco:.35}),trueno:()=>F("trueno",{v:.7,eco:.4}),bum:()=>F("explosion",{v:.7,eco:.35}),muro:()=>F("piedra",{v:.65,eco:.25}),pisa:()=>F("explosion",{v:.5,semi:-5,eco:.2}),clima:()=>F("soplo",{v:.4,semi:-7,eco:.5}),hielo:()=>F("hielo",{v:.4,eco:.5}),fuego:()=>F("fuego",{v:.6}),lava:()=>F("lava",{v:.6}),veneno:()=>F("gas",{v:.35}),meteorito:()=>F("meteorito",{v:.75,eco:.4}),rayo:()=>F("trueno",{v:.75,semi:2,eco:.4}),toma:()=>{[0,4,7,12].forEach((V,X)=>{F("marimba",{v:.5,semi:C()+V,eco:.3},X*.07),F("kalimba",{v:.25,semi:C()+V+12,eco:.4},X*.07+.02)}),F("brote",{v:.3})},evo:()=>{[0,4,7,12,16,19,24].forEach((V,X)=>F("kalimba",{v:.42,semi:C()+V,eco:.5,pan:X%2?.4:-.4},X*.075)),F("chispa",{v:.3,eco:.5},.5),F("parche",{v:.5,semi:-5,eco:.3}),F("bombo",{v:.6},.5)},gana:()=>{let V=[[0,0],[.18,4],[.36,7],[.54,12],[.9,9],[1.08,11],[1.26,12],[1.8,16]];for(let[X,G]of V)F("marimba",{v:.5,semi:C()+G,eco:.35,pan:-.2},X),F("flauta",{v:.34,semi:C()+G,eco:.35,pan:.2,dur:X>1.7?1.2:.2},X),F("arpa",{v:.3,semi:C()+G-12,eco:.3},X);for(let X of[0,.54,.9,1.26,1.8])F("bombo",{v:.6},X);for(let X of[1.26,1.4,1.53,1.66])F("parche",{v:.4},X);for(let X of[0,4,7])F("colchon",{semi:C()+X,v:.16,dur:1.4,eco:.5},1.8);F("chispa",{v:.35,eco:.6},1.85)},pierde:()=>{[[0,7],[.35,5],[.7,3],[1.15,0]].forEach(([V,X])=>{F("flauta",{v:.4,semi:C()+X,eco:.5,dur:V>1?1:.28},V),F("arpa",{v:.35,semi:C()+X-12,eco:.4},V)}),F("bombo",{v:.6,eco:.3},1.15);for(let V of[-12,-9,-5])F("colchon",{semi:C()+V,v:.16,dur:1.3,eco:.5},1.15)}}),y=F=>{let V=A(D[F]||.8,g);T((Q,j,ce=0)=>V.toca(Q,ce,j))[F]();let X=V.cerrar(),G=Math.floor(.06*g);for(let Q of X)for(let j=0;j<G;j++)Q[Q.length-1-j]*=j/G;n("e:"+F,X,g)};function R(F,V,X,G,Q){let ce=60/c[F][3],K=X*4*ce,ee=Math.round(K*24e3),te=A(K+2.5,24e3),oe=f(F),[,,,,,xe,ve]=c[F];for(let Fe=0;Fe<X;Fe++)d(te,F,oe,Fe*4*ce,Fe+Q,G),ve&&x()<.3&&te.toca(ve,(Fe*4+x()*3)*ce,{v:.035+x()*.04,semi:x()*4-2,pan:x()*1.4-.7,eco:.5});let He=v(xe)[0],q=g/24e3,[ue,Re]=te.cerrar(),Pe=[ue,Re].map((Fe,at)=>{let ie=Fe.slice(0,ee);for(let be=ee;be<Fe.length;be++)ie[be-ee]+=Fe[be];let le=He.length,Te=Math.floor(24e3*.6);for(let be=0;be<ee;be++){let ge=.055*Math.min(1,be/Te,(ee-be)/Te);ie[be]+=He[Math.floor(be*q+at*le/2)%le]*ge}return ie});n("m:"+F+":"+V,Pe,24e3)}let W=["toque","no","planta","marcha","tiro","lanza","mordida","alerta","mal","bum","trueno","muro","pisa","clima","hielo","fuego","lava","veneno","meteorito","rayo"].map(F=>()=>y(F));return{pedir(F){c[F]||(F="menu");for(let G=W.length;G--;)W[G].tema&&W.splice(G,1);let V=[()=>{P=c[F][0],R(F,0,16,0,0)},...F==="menu"?[]:[()=>R(F,3,8,3,0),()=>R(F,1,8,1,0),()=>R(F,4,8,4,0),...["toma","evo","gana","pierde"].map(G=>()=>{P=c[F][0],y(G)}),()=>R(F,2,8,2,0)]];V.forEach(G=>{G.tema=1});let X=W.length>14?W.splice(0,6):[];W.unshift(...X,...V)},paso(){let F=W.shift();return F&&F(),W.length>0}}}var Cb="const E=("+$0+")((n,c,sr)=>postMessage([n,c,sr],c.map(x=>x.buffer)));let v=0;const s=()=>{v=E.paso()?setTimeout(s,0):0};onmessage=e=>{E.pedir(e.data);if(!v)v=setTimeout(s,0)};v=setTimeout(s,0)",ch=class{constructor(e){this.c=e,this.b={},this.ult={},this.vm=this.ve=1,this.id="",this.calla=0,this.capas=[];let t=a=>{let l=e.createGain();return l.gain.value=a,l},i=e.createDynamicsCompressor();i.threshold.value=-12,i.ratio.value=4,i.attack.value=.004,i.release.value=.18,this.mus=t(1),this.efe=t(1),this.baja=t(1),this.mus.connect(this.baja),this.baja.connect(i),this.efe.connect(i),i.connect(e.destination);let s=(a,l,o)=>{if(a[0]==="m"&&a.split(":")[1]!==this.id)return;let c=e.createBuffer(l.length,l[0].length,o);l.forEach((u,f)=>c.getChannelData(f).set(u)),this.b[a]=c},r=()=>{let a=$0(s),l=0,o=()=>{l=!this.cerrado&&a.paso()?setTimeout(o,60):0};this.pide=c=>{a.pedir(c),l||(l=setTimeout(o,60))},this.pide(this.id||"menu")};try{let a=URL.createObjectURL(new Blob([Cb],{type:"text/javascript"})),l=this.w=new Worker(a);l.onmessage=o=>{this.anda=!0,s(...o.data)},l.onerror=o=>{o.preventDefault&&o.preventDefault(),l.terminate(),this.w=null,this.anda||r()},this.pide=o=>l.postMessage(o)}catch{r()}}cerrar(){this.cerrado=!0,this.w&&this.w.terminate()}volumen(e,t){this.vm=e,this.ve=t;let i=this.c.currentTime;this.mus.gain.setTargetAtTime(e,i,.08),this.efe.gain.setTargetAtTime(t,i,.03)}son(e,t=0){let i=this.c,s=i.currentTime,r=this.b["e:"+e];if(!r||!this.ve||s-(this.ult[e]??-9)<({tiro:.08,lanza:.12,marcha:.12}[e]||.09))return;this.ult[e]=s;let a=i.createBufferSource();a.buffer=r,e==="toma"||e==="evo"||e==="gana"||e==="pierde"||e==="alerta"||(a.playbackRate.value=1+(Math.random()-.5)*(e==="toque"?.05:.16));let o=a,c=null;Math.abs(t)>.08&&i.createStereoPanner&&(c=i.createStereoPanner(),c.pan.value=Math.max(-.8,Math.min(.8,t)),a.connect(c),o=c),o.connect(this.efe),a.onended=()=>{o.disconnect()},a.start(),(e==="gana"||e==="pierde")&&(this.calla=s+4.5,this.baja.gain.cancelScheduledValues(s),this.baja.gain.setTargetAtTime(0,s,.12))}frena(e){let t=this.c.currentTime;for(let[i,s]of e)i&&(s.gain.cancelScheduledValues(t),s.gain.setTargetAtTime(0,t,.25),i.onended=()=>s.disconnect(),i.stop(t+1.6))}musica(e,t){let i=this.c,s=i.currentTime;if(s<this.calla)return;if(this.calla&&(this.calla=0,this.baja.gain.cancelScheduledValues(s),this.baja.gain.setTargetAtTime(1,s,.3)),e!==this.id){this.id=e,this.frena(this.capas),this.capas=[],this.t0=0,this.oye=-1;for(let a in this.b)a[0]==="m"&&delete this.b[a];this.pide(e)}if(!this.vm){this.t0&&(this.frena(this.capas),this.capas=[],this.t0=0,this.oye=-1);return}for(let a=0;a<5;a++){let l=this.b["m:"+e+":"+a];if(!l||this.capas[a])continue;this.t0||(this.t0=s+.05);let o=i.createBufferSource(),c=i.createGain();o.buffer=l,o.loop=!0,c.gain.value=0,o.connect(c),c.connect(this.mus);let u=Math.max(s+.03,this.t0);o.start(u,(u-this.t0)%l.duration),this.capas[a]=[o,c]}let r=t;this.capas[r]||(r=[r===2?4:1,1,0].find(a=>this.capas[a])??0),this.capas[r]&&r!==this.oye&&(this.capas.forEach((a,l)=>{a&&(a[1].gain.cancelScheduledValues(s),a[1].gain.setTargetAtTime(l===r?1:0,s,l===r?.12:.3))}),this.oye=r)}};Mp();var Ee=n=>document.getElementById(n),Qn=window.Telefono,jn=(n,e)=>{try{let t=Qn&&Qn.leer?Qn.leer(n):null;return t==null&&(t=localStorage.getItem("brotal."+n)),t===null?e:JSON.parse(t)}catch{return e}},nn=(n,e)=>{let t=e===null?null:JSON.stringify(e);try{Qn&&Qn.guardar&&Qn.guardar(n,t)}catch{}try{t===null?localStorage.removeItem("brotal."+n):localStorage.setItem("brotal."+n,t)}catch{}},$s=!0;function ep(){if(!Qn||!Qn.leer)return location.reload();$s=!1,cancelAnimationFrame(Fl);try{wr&&wr.cerrar(),mi&&mi.close()}catch{}try{Ue.r.dispose(),Ue.r.forceContextLoss()}catch{}setTimeout(()=>{document.body.innerHTML=yp;let n=document.createElement("script");n.src="juego.js",document.body.append(n)},60)}var dh="3.5";Ee("ver").textContent=h("Versión ")+dh;var Cr=Oi.length;var H=null,Ue=null,pt="carga",Dt=-1,Ml=1,qa=!1,Ja=0,Al=0,bl=-1,pi="",on=0,Mn=0,Qt=[],Sr=0,Ar=1,Qr="coop",Tn=null,jt=null,Qa=[],eo=0,tp=0,mh=0,Ci=null,ig=0,ss=jn("sonido",!0),Wf=[0,1,2,3].includes(jn("volM",2))?jn("volM",2):2,Xf=[0,1,2,3].includes(jn("volE",3))?jn("volE",3):3,zf={};{let n=jn("mundo",null),e=jn("abierto",0);on=Math.max(0,Math.min(Cr,Number.isInteger(n)?n:e*4+(jn("campeon",!1)?4:0))),nn("mundo",on);for(let t of["partida","equipo","sonido"]){let i=jn(t,null);i!==null&&nn(t,i)}}var qn=jn("estrellas",null),wn=jn("mejoras",null),Vt=jn("desafio",null);{let n=Array.isArray(qn)?qn:[];qn=Array.from({length:Cr},(t,i)=>(Number.isInteger(n[i])?n[i]&7:0)|(i<on?1:0)),wn=Array.from({length:Yu.length},(t,i)=>Array.isArray(wn)&&Number.isInteger(wn[i])?Math.max(0,Math.min(3,wn[i])):0);let e=t=>Number.isInteger(t)&&t>0?t:0;Vt={n:e(Vt&&Vt.n),racha:e(Vt&&Vt.racha),mejor:e(Vt&&Vt.mejor),ultimo:Vt&&/^\d{4}-\d\d-\d\d$/.test(Vt.ultimo)?Vt.ultimo:""}}var El=n=>(n&1)+(n>>1&1)+(n>>2&1),K0=()=>qn.reduce((n,e)=>n+El(e),0)+Vt.n,Yf=()=>{let n=K0()-Qd(wn);return n<0?(wn=wn.map(()=>0),nn("mejoras",wn),K0()):n},Tl=(n=0)=>{let e=new Date;return e.setDate(e.getDate()+n),e.getFullYear()+"-"+String(e.getMonth()+1).padStart(2,"0")+"-"+String(e.getDate()).padStart(2,"0")},Fb=()=>Vt.ultimo>=Tl(-1)?Vt.racha:0,gh=(n,e="")=>'<svg viewBox="0 0 24 24" class="'+(n?"si ":"")+e+'"><path d="M12 1.800l3.100 6.500 7.100.900-5.200 4.900 1.300 7.100L12 17.700l-6.300 3.500 1.300-7.100L1.800 9.200l7.100-.900z" fill="'+(n?"#FFC83D":"rgba(140,165,150,.45)")+'"/></svg>',np=n=>[1,2,4].map(e=>gh(n&e)).join(""),sg=n=>n.tuto?h("Tutorial"):n.diario?h("Desafío del día"):n.num?Oi[n.num-1].nombre:mn[n.amb].nombre,_h=n=>{let e=n.meta||{t:"corazon"};return ef[e.t].nombre.replace("{v}",e.v).replace("{m}",fi(e.v)).replace("{j}",e.t==="jefe"?Bi[n.jefe].nombre:"")},Rb=n=>tf(n).map(e=>({ganar:h("Ganar"),jefe:h("Derrotar al jefe"),rapido:h("Ganar en menos de ")+fi(n.par),tierra:h("Terminar con ")+ju(n)+h(" claros o más"),cuida:n.pierde===1?h("Perder 1 claro como mucho"):h("Perder ")+n.pierde+h(" claros como mucho")})[e]),ip=(n,e)=>'<div class="metas">'+Rb(n).map((t,i)=>"<div>"+gh(e&1<<i)+"<span>"+t+"</span></div>").join("")+"</div>",Er=()=>$o(on);Qt=jn("equipo",null);Qt=(Array.isArray(Qt)?Qt:Er()).filter(n=>Er().includes(n)).slice(0,ns);Mn=Math.min(Cr-1,on);var Vi=n=>n==="corazon"?h("Corazón"):rn[n].nombre,Q0={corazon:h("Corazón de Óxido"),flor:h("Pozo de Óxido"),nido:h("Criadero de Óxido"),espino:h("Garfio de Óxido")},Ib={fuego:h("Se prende fuego un claro tuyo"),hielo:h("Se te va a congelar un claro"),rayo:h("Va a caer un rayo en un claro tuyo"),lava:h("Va a brotar lava en un claro tuyo"),veneno:h("Una nube tóxica va a un claro tuyo"),meteorito:h("Cae un meteorito en un claro tuyo")},eg={lluvia:h("Llueve: 40% más savia, tropa más lenta"),arena:h("Tormenta de arena: tropa lenta, espinos ciegos"),viento:h("Ráfagas: todos corren 70% más"),eclipse:h("Eclipse: poca savia, 70% más crías")},Pb={fuego:h("En llamas"),hielo:h("Congelado"),lava:h("Lava"),veneno:h("Nube tóxica")},Lb='<svg viewBox="0 0 24 28"><path d="M12 1c5 8 10 12 10 17a10 10 0 0 1-20 0C2 13 7 9 12 1z" fill="#E8A200"/></svg>',Zs=n=>'<span class="precio">'+Lb+n+"</span>",uh={vida:[h("Vida"),'<path d="M12 21C5 15 2 12 2 8a5 5 0 0 1 10-2 5 5 0 0 1 10 2c0 4-3 7-10 13z" fill="#E0355F"/>'],ataque:[h("Ataque"),'<path d="M20 2l2 2-9 11-4-4zM7 12l5 5-2 1-2-2-4 5-2-2 5-4-2-2z" fill="#C2480F"/>'],defensa:[h("Defensa"),'<path d="M12 2l9 3v7c0 5-4 8-9 10-5-2-9-5-9-10V5z" fill="#2C6FB5"/>'],cura:[h("Curación"),'<path d="M9 3h6v6h6v6h-6v6H9v-6H3V9h6z" fill="#1F8A4C"/>']},xl=(n,e,t,i)=>{let s={...hi(n,e)},r=i?hi(n,e+1):null,a=o=>String(o).replace(".",Fr);t&&(s.vida=ii(H,t));let l={vida:s.vida,ataque:s.ataque,defensa:Math.round(s.defensa*100),cura:s.cura};return'<div class="rasgos">'+Object.keys(uh).map(o=>{let c=o==="defensa"?l[o]+"%":a(l[o]),u=r?o==="defensa"?Math.round(r[o]*100)+"%":a(r[o]):"";return"<span"+(l[o]?"":' class="cero"')+' aria-label="'+uh[o][0]+" "+c+'"><svg viewBox="0 0 24 24">'+uh[o][1]+"</svg><b>"+(t&&o==="vida"?Math.ceil(Math.max(0,t.vida))+"/"+c:c)+"</b><small>"+uh[o][0]+"</small></span>"}).join("")+"</div>"},io=(n,e=1)=>wl(n+e,()=>is[1][n](e),({espino:6.4,roble:6.8,catapulta:7.4,madre:8.2,diente:6.6,liana:7,carnivora:6.4,magma:6.4,helecho:6.4}[n]||5.6)*(1+(e-1)*.09),{catapulta:1.45,madre:1.6,espino:1.15,roble:1.15,diente:1.2,liana:1.2,carnivora:1.1,magma:1.05}[n]||.95);function wl(n,e,t=6.2,i=1.1){if(zf[n])return zf[n];typeof e=="function"&&(e=e());let s=Ue.r,r=new Ls,a=new Wn(32,1,.1,50),l=new Ht(e,Ue.mat),o=192,c=document.createElement("canvas"),u=s.getPixelRatio();r.add(l,new ur("#fff","#8A78C0",2.1));let f=new hr("#FFF1D0",3);return f.position.set(-3,5,5),r.add(f),l.rotation.y=.5,a.position.set(0,i+1.4,t),a.lookAt(0,i,0),s.setPixelRatio(1),s.setSize(o,o,!1),s.setClearColor("#E4F3D4",1),s.render(r,a),c.width=c.height=o,c.getContext("2d").drawImage(s.domElement,0,0),s.setPixelRatio(u),s.setSize(Ue.w,Ue.h,!1),zf[n]=c.toDataURL()}var qs=n=>H.nodos.findIndex(e=>e.d===1&&n(e)),hh=n=>H.nodos.findIndex(e=>e.d===n&&e.k==="corazon"),Db=()=>{let n=-1,e=-1;return H.nodos.forEach((t,i)=>{if(t.d||!_r(H,1,i).length)return;let s=rl(H,1,i,sl(H,1,i));s>e&&(e=s,n=i)}),n},to=[{t:h("Claro"),d:h("Cada círculo del planeta es un claro. Los verdes son tuyos, los grises son salvajes y los naranjas son del Óxido."),h:h("Tocá el claro verde vacío que señala la flecha."),donde:()=>qs(n=>!n.k),listo:()=>Dt>=0&&H.nodos[Dt].d===1&&!H.nodos[Dt].k},{t:h("Savia"),d:h("La savia es tu moneda: con ella plantás y mejorás. Está arriba a la izquierda. La Flor solar te da más."),h:h("Plantá una Flor solar en un claro vacío."),da:40,donde:()=>qs(n=>!n.k),listo:()=>qs(n=>n.k==="flor")>=0},{t:h("Bichos"),d:h("Los bichos son tu tropa: defienden y atacan. El número de cada claro es cuántos hay. Nacen en los Nidos."),h:h("Plantá un Nido en el otro claro vacío."),da:60,donde:()=>qs(n=>!n.k),listo:()=>qs(n=>n.k==="nido")>=0},{t:h("Clases"),d:h("Hay seis clases de bichos: el blindado aguanta, el veloz llega antes, el taladro rompe muros. Cada Nido cría una."),h:h('Tocá el Nido, después "Cría bichos", y elegí otra clase.'),da:40,donde:()=>qs(n=>n.k==="nido"),listo:()=>qs(n=>n.cr>0)>=0},{t:h("Atacar"),d:h("Para crecer, tomá claros vecinos. El panel te dice antes si ganás, si está parejo o si perdés."),h:h("Tocá el claro gris que señala la flecha y atacalo."),da:0,donde:Db,listo:()=>H.nodos.filter(n=>n.d===1).length>3},{t:h("Rasgos"),d:h("Cada planta tiene vida, ataque, defensa y curación. Al mejorarla suben. Si no te sirve más, vendela por la mitad."),h:h("Tocá la Flor solar para ver sus rasgos."),donde:()=>qs(n=>n.k==="flor"),listo:()=>Dt>=0&&H.nodos[Dt].d===1&&H.nodos[Dt].k==="flor"},{t:h("Etapa"),d:h("Evolucionar te pasa de etapa: tus bichos pegan y aguantan más, y se abren mejoras. Además elegís una mutación."),h:h('Tocá el botón amarillo "Evolucionar" de arriba.'),da:130,donde:()=>-1,listo:()=>H.era[1]>1},{t:h("Corazón"),d:h("Es tu planta principal: si cae, perdés. Podés rodearlo con un muro y sumarle torres que disparan."),h:h("Tocá tu Corazón y hacé un muro."),da:90,donde:()=>hh(1),listo:()=>H.nodos[hh(1)]&&H.nodos[hh(1)].mu>0},{t:h("Reunir"),d:h("Reunir junta en un claro los bichos libres de todos los demás. También podés mandar solo la mitad."),h:h('Tocá un claro tuyo de la frontera y usá "Reunir".'),donde:()=>qs(n=>n.k!=="corazon"&&n.k),listo:()=>sp},{t:h("Ganar"),d:h("Ganás cuando tomás el Corazón de Óxido. Avanzá claro por claro y llegá con mucha tropa."),h:h("Tomá el Corazón de Óxido. Ya podés jugar solo."),da:150,donde:()=>hh(2),listo:()=>!1}],Js=-1,sp=!1;function Rl(){sp=!1,Js=-1,Ks(As(bf)),H.savia[1]=40,rg()}function rg(){Js++;let n=to[Js];n.da&&(H.savia[1]=Math.max(H.savia[1],n.da)),pt="evo",n.listo()&&(Dt=-1),pi="",oi(),ai(h('<p class="nota2">Tutorial, ')+(Js+1)+h(" de ")+to.length+"</p><h2>"+n.t+"</h2><p>"+n.d+"</p><p><b>"+n.h+"</b></p>",[[h("Entendido"),()=>{Kn();let e=n.donde();e>=0&&Ue.mirar(e)},"v"],[h("Salir del tutorial"),Pn,"c"]])}function Nb(){if(!H||!H.pl.tuto||pt!=="jugar")return;let n=to[Js];if(n.listo()){rt("toma"),rg();return}n.da&&(H.savia[1]=Math.max(H.savia[1],n.da*.999))}var Ub=[[h("Claro"),h("Cada círculo del planeta. Verde es tuyo, azul de tu aliado, gris salvaje y naranja del Óxido o de tu rival. En cada claro entra una planta.")],[h("Corazón"),h("La planta principal de cada bando. Quien pierde el suyo pierde la batalla. Siempre guarda una parte de su tropa.")],[h("Óxido"),h("Tu enemigo: oxida el planeta y maneja sus claros con la inteligencia del juego.")],[h("Savia"),h("La moneda. Sirve para plantar, mejorar, evolucionar y construir. El número verde es cuánta entra por segundo.")],[h("Bichos"),h("La tropa. El número de cada claro dice cuántos hay ahí. Defienden donde están y atacan los claros vecinos.")],[h("Clase de bicho"),()=>Ti.map(n=>n.nombre+": "+n.corto+".").join(" ")+h(" La elegís en cada Nido, Corazón, Hongo nodriza y Árbol madre.")],[h("Vida"),h("Lo que resiste una planta cuando se quedó sin bichos que la defiendan.")],[h("Ataque"),h("Cuántos bichos por segundo le saca una planta a quien la sitia.")],[h("Defensa"),h("Cuánto menos daño recibe la planta y su tropa.")],[h("Curación"),h("Cuánta vida recupera por segundo. También ayuda a las plantas vecinas.")],[h("Nivel"),h("Lo que mejora una planta: de 1 a 3. Para subirlo hace falta savia y una etapa igual o mayor.")],[h("Etapa"),h("Lo que evoluciona tu bando: de 1 a 4. Mejora a todos tus bichos y abre niveles y clases nuevas.")],[h("Mutación"),h("La ventaja que elegís al evolucionar. Dura toda la batalla.")],[h("Muro"),h("Protege al Corazón: hay que romperlo antes de tocar a la tropa o a la planta. Se repara solo cuando nadie ataca.")],[h("Torres"),h("Le disparan a los enemigos que se acercan al Corazón.")],[h("Reunir"),h("Junta en un claro los bichos libres de los demás: todos o la mitad.")],[h("Vender"),h("Saca una planta y devuelve la mitad de lo que costó, con mejoras incluidas. El claro queda libre.")],[h("Plantas especiales"),h("Ganás una cada 4 mundos y llevás hasta 3 a cada batalla.")],[h("Objetivo"),h("Casi siempre es tomar el Corazón de Óxido. En algunos mundos es otro: tener cierta cantidad de claros, aguantar un tiempo, cuidar el claro dorado o ganar sin Nidos.")],[h("Estrellas"),h("Hay tres por mundo: ganar, hacerlo rápido y perder pocos claros. Podés juntarlas en intentos distintos.")],[h("Mejoras"),h("Lo que comprás con estrellas. Quedan para siempre, menos en las partidas de a dos.")],[h("Jefe"),h("Un gigante cada 10 mundos. Camina hacia tus claros y protege el Corazón de Óxido: se gana derrotándolo a él. La vida que pierde no la recupera.")],[h("Orden automática"),h("Un claro manda solo su tropa a otro, o todos los que crían mandan al que elijas. Los puntos claros muestran el camino.")],[h("Desafío del día"),h("Un mundo nuevo por día con una regla rara y tres plantas prestadas. Si ganás días seguidos, sube tu racha.")],[h("Ambiente"),h("Cambia cada 4 mundos y trae su peligro: rayos, lava, hielo, eclipses. El círculo rojo avisa dónde va a golpear.")]];function ag(){rs(h("Cómo se juega"),n=>{n.append(Ze("p","nota",h("Una batalla corta que explica cada concepto a medida que lo usás. Es opcional y no cambia tu avance.")),Xt(h("Empezar el tutorial"),"bot f grande",Rl),Ze("h3","",h("Conceptos")));let e=Ze("dl","conceptos");Ub.forEach(([t,i])=>e.append(Ze("dt","",t),Ze("dd","",typeof i=="function"?i():i))),n.append(e)})}function Pn(){Tn&&Ka(),pt="menu",Dt=-1,Ee("modal").hidden=Ee("hoja").hidden=!0,Ee("juego").hidden=!0,Ee("menu").hidden=!1;let n=Mn<on;H=As(Mn),H.nodos.forEach((e,t)=>{if(!e.d&&t%3===0&&(e.d=n?1:2),n&&e.d===2&&(e.d=1,e.k&&(e.k="flor",e.n=1)),n&&e.d===1&&!e.k&&t%2){let i=[...Zr,...Er()];e.k=i[t%i.length],e.n=1+t%2}}),Ue.distMeta=51,Ue.alza=.6,Ue.cargar(H),Pl(),og(),rp()}var fh=null;window.alVersion=n=>{fh=n,pt==="menu"&&rp()};function rp(){fh==="nueva"&&Ee("hoja").hidden&&(fh=null,Ee("carga").textContent=h("Actualizando Zarvia…"),Ee("carga").hidden=!1,setTimeout(()=>Qn.aplicar(),500)),Ee("bNueva").hidden=fh!=="instalar"}function og(){let n=Oi[Mn],e=mn[n.amb],t=Mn<=on;Ee("pNom").textContent=n.num+". "+n.nombre,Ee("pEst").innerHTML=t?np(qn[Mn]):"",Ee("pFra").textContent=t?n.meta.t==="corazon"?e.regla:_h(n)+".":h("Se abre al ganar el mundo ")+(n.num-1)+".",Ee("jugar").textContent=t?Mn<on?h("Volver a jugar"):h("A brotar"):h("Cerrado"),Ee("jugar").classList.toggle("no",!t),Ee("ant").classList.toggle("no",!Mn),Ee("sig").classList.toggle("no",Mn===Cr-1),Ee("seguir").hidden=!cg(),Ee("bMejoras").innerHTML=h("Mejoras")+(Bb()?'<span class="punto"></span>':""),Ee("bDia").innerHTML=h("Desafío del día")+(Vt.ultimo===Tl()?"":'<span class="punto"></span>')}var Bb=()=>{let n=Yf();return wn.some(e=>e<3&&qo[e]<=n)};function lg(){if(Mn>on)return rt("no");let n=Oi[Mn],e=mn[n.amb];rt("toque"),ai("<h2>"+n.num+". "+n.nombre+"</h2><p><b>"+_h(n)+".</b> "+(n.jefe>=0?Bi[n.jefe].corto+" ":"")+e.nombre+": "+e.regla.charAt(0).toLowerCase()+e.regla.slice(1)+"</p>"+ip(n,qn[Mn])+h('<p class="nota2">Podés juntar las estrellas en intentos distintos.</p>'),[[h("Jugar"),()=>Il(null),"v"],[h("Cerrar"),()=>{Ee("modal").hidden=!0},"c"]])}function cg(){let n=jn("partida",null);return n&&n.v===2&&!n.fin&&n.modo==="solo"&&n.pl&&Array.isArray(n.nodos)&&n.nodos.length===n.pl.n&&Array.isArray(n.esc)&&Array.isArray(n.mut)&&n.mut.length===4&&mn[n.pl.amb]?n:null}var yh=()=>Date.now()%1e6+7;function Il(n){Ks(n||As(Mn,{semilla:yh(),mazo:Qt,mej:wn}))}function ap(n){let e=qu(n||Tl());Ks(As(e,{mazo:e.presta,mej:wn}))}function ph(){if(H.pl.tuto)return Rl();if(H.pl.diario)return ap(H.pl.diario);H.pl.num?(Mn=H.pl.num-1,Il(null)):Ks(As(za(H.pl.amb,Ar),{semilla:yh(),mazo:Qt,mej:wn}))}function Ks(n){H=n,ta=-1,no=[],H.pl.num&&(Mn=H.pl.num-1),Dt=-1,Ja=0,Ml=1,Qa=[],eo=0,Ee("vel").textContent="x1",Ee("vel").hidden=!!jt,Al=0,Ee("aviso").className="",Ee("hoja").hidden=!0,Ue.cargar(H),Ue.alza=3.1,Ue.dist=64,Ue.distMeta=39,pt="jugar",Ee("menu").hidden=!0,Ee("modal").hidden=!0,Ee("juego").hidden=!1,Ee("panel").hidden=Ee("aviso").hidden=!1,pi="",oi(),Pl()}function Pl(){Ue.medir(innerWidth,innerHeight,100,pt==="menu"?Ee("abajo").offsetHeight-20:Ee("panel").offsetHeight+10);let n=Ee("rotulos"),e=Math.min(2,devicePixelRatio||1);n.width=innerWidth*e,n.height=innerHeight*e}function ai(n,e){Ee("caja").innerHTML=n;let t=document.createElement("div");t.style.cssText="display:flex;flex-direction:column;gap:8px",e.forEach(([i,s,r])=>{let a=document.createElement("button");a.className="bot "+(r||""),a.textContent=i,a.onclick=s,t.appendChild(a)}),Ee("caja").appendChild(t),Ee("modal").hidden=!1}function op(){if(pt!=="jugar")return;pt="pausa";let n=[ss?h("Sonido: sí"):h("Sonido: no"),t=>{fg(),t.target.textContent=ss?h("Sonido: sí"):h("Sonido: no")},"c"],e=[h("Gráficos ")+ug[Hi],Ob,"c"];if(jt)return ai(h("<h2>Partida de a dos</h2><p>La batalla sigue mientras mirás esto.</p>"),[[h("Seguir"),Kn,"v"],n,e,[h("Abandonar la partida"),Pn,"c"]]);H.pl.tuto||nn("partida",H),ai(h("<h2>Pausa</h2><p>")+(H.pl.num?h("Mundo ")+H.pl.num+", ":"")+sg(H.pl)+". "+fi(H.t)+h(" de batalla.</p>")+(H.pl.par?"<p><b>"+_h(H.pl)+".</b></p>"+(H.pl.num?ip(H.pl,qn[H.pl.num-1]):""):""),[[h("Seguir"),Kn,"v"],n,e,[h("Empezar de nuevo"),ph,"c"],[h("Salir al menú"),Pn,"c"]])}var Kn=()=>{Ee("modal").hidden=!0,pt="jugar"},fi=n=>Math.floor(n/60)+":"+String(Math.floor(n%60)).padStart(2,"0"),$a=["auto",2,1,0],ug={auto:h("automáticos"),2:h("altos"),1:h("medios"),0:h("bajos")},Hi=jn("graf","auto");$a.includes(Hi)||(Hi="auto");var hg=()=>{if(Hi!=="auto")return Hi;let n=jn("grafAuto",null);return[0,1,2].includes(n)?n:/iPhone|iPad|iPod/.test(navigator.userAgent)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1?1:2};function Ob(n){dg($a[($a.indexOf(Hi)+1)%$a.length]),rt("toque"),n.currentTarget.textContent=h("Gráficos ")+ug[Hi]}function dg(n){Hi=n,nn("graf",Hi),Hi==="auto"&&nn("grafAuto",null),Ue.calidad(hg()),yl=_l=0,pt==="menu"&&Ue.cargar(H)}function fg(){ss=!ss,nn("sonido",ss),!ss&&mi?mi.suspend():rt("toque")}function pg(n){pt="fin",Dt=-1,Ue.temblor=1.4,rt(n===1?"gana":"pierde"),Ts(250);let e=H.pl.num,t=on,i=H.modo==="solo",s=i?nf(H):0,r=i?Eg():null;i&&nn("partida",null);let a=null,l=0;n===1&&e&&(l=El(s&~qn[e-1]),qn[e-1]|=s,nn("estrellas",qn));let o=!1;if(n===1&&H.pl.diario&&H.pl.diario>Vt.ultimo){let u=new Date(H.pl.diario+"T12:00:00");u.setDate(u.getDate()-1);let f=u.getFullYear()+"-"+String(u.getMonth()+1).padStart(2,"0")+"-"+String(u.getDate()).padStart(2,"0");o=!0,Vt={n:Vt.n+1,racha:Vt.ultimo===f?Vt.racha+1:1,mejor:0,ultimo:H.pl.diario,m0:Vt.mejor},Vt.mejor=Math.max(Vt.m0,Vt.racha),delete Vt.m0,nn("desafio",Vt)}n===1&&(H.nodos.forEach((u,f)=>{u.d!==1&&u.d!==3&&(u.d=H.modo==="coop"&&f%2?3:1,u.k=null,u.n=0),u.fx=u.ax=null}),e&&e>on&&(on=e,nn("mundo",on),a=Er().find(u=>!$o(t).includes(u)),a&&Qt.length<ns&&(Qt.push(a),nn("equipo",Qt)))),H.esc=[],H.cl.on=null,Ee("panel").hidden=Ee("aviso").hidden=Ee("modal").hidden=!0,Ee("panel").hidden=Ee("aviso").hidden=!0;let c=H;setTimeout(()=>{if(H!==c||pt!=="fin")return;if(!i)return tS(n);if(H.pl.tuto)return ai(n===1?h('<h2>Ya sabés jugar</h2><p>Terminaste el tutorial. Los conceptos quedan en "Cómo se juega".</p>'):h("<h2>Tu Corazón se oxidó</h2><p>Pasa. Probá de nuevo o andá directo al primer mundo.</p>"),[...n===1?[]:[[h("Repetir el tutorial"),Rl,"v"]],[h("Ir a los mundos"),Pn,n===1?"v":"c"]]);let u=[h("Ver el resumen"),()=>wg(r),"c"],f=n===1?"":Tg(r);if(H.pl.diario)return ai(n===1?h("<h2>Desafío ganado</h2><p>")+fi(H.t)+h(" de batalla.")+(o?h(" Sumaste una estrella. Racha: ")+(Vt.racha===1?h("1 día"):Vt.racha+h(" días"))+".":"")+h(" Mañana hay otro.</p>"):h("<h2>Tu Corazón se oxidó</h2><p>Aguantaste ")+fi(H.t)+". "+f+h(" Podés probar de nuevo las veces que quieras.</p>"),[...n===1?[[h("Salir al menú"),Pn,"v"],u]:[[h("Otra vez"),ph,"v"],u,[h("Salir al menú"),Pn,"c"]]]);if(!e)return ai(n===1?h("<h2>Ganaste</h2><p>")+fi(H.t)+h(" de batalla.</p>"):h("<h2>Tu Corazón se oxidó</h2><p>Aguantaste ")+fi(H.t)+". "+f+"</p>",[[h("Otra vez"),ph,"v"],u,[h("Salir al menú"),Pn,"c"]]);if(n!==1)return ai(h("<h2>Tu Corazón se oxidó</h2><p>Aguantaste ")+fi(H.t)+". "+f+"</p>",[[h("Otra vez"),ph,"v"],u,...Er().length?[[h("Cambiar mis plantas"),()=>{Pn(),vh()},"c"]]:[],[h("Salir al menú"),Pn,"c"]]);let d=e===Cr,g=!d&&Oi[e].amb!==H.pl.amb?mn[Oi[e].amb]:null,m=[d?h("Volver al menú"):h("Mundo ")+(e+1),()=>{d?Pn():(Mn=e,Il(null))},"v"];ai("<h2>"+(d?h("El Óxido se terminó"):sg(H.pl)+h(" volvió a brotar"))+'</h2><div class="grandes">'+np(s)+h("</div><p>Ganaste en ")+fi(H.t)+"."+(l?l===1?h(" Una estrella nueva."):" "+l+h(" estrellas nuevas."):"")+(d?h(" Completaste los 50 mundos."):"")+(g?h(" Ahora viene ")+g.nombre+": "+g.regla.charAt(0).toLowerCase()+g.regla.slice(1):"")+"</p>"+(s<7?ip(H.pl,qn[e-1]):"")+(a?'<div class="premio"><img alt="" src="'+io(a,2)+h('"><div><b>Planta nueva: ')+Vi(a)+"</b><span>"+xh(rn[a].dato(1))+h(".</span><span>Plantarla cuesta ")+Zs(rn[a].costo)+"</span></div></div>":""),[m,u,...a&&!Qt.includes(a)?[[h("Elegir qué plantas llevo"),()=>{Pn(),vh()},"c"]]:[],...d?[]:[[h("Salir al menú"),Pn,"c"]]])},3400)}var xh=n=>n.charAt(0).toUpperCase()+n.slice(1),zb=()=>({fuego:h("Cuando un claro titila en rojo, sacá la tropa: se está por prender."),hielo:h("No dejes toda la tropa en un solo claro: si se congela, no sale."),rayo:h("Repartí la tropa: un rayo mata la mitad de la que encuentre."),arena:h("Atacá entre una tormenta de arena y la siguiente."),lava:h("Corré la tropa apenas veas el aviso de lava."),esporas:h("Repartí los nidos: la nube tóxica frena las crías."),meteoritos:h("Tenés 5 segundos para vaciar el claro donde va a caer."),viento:h("Aprovechá la ráfaga para atacar lejos y volver."),cristal:h("Los espinos llegan más lejos: poné uno cerca de cada frontera."),eclipse:h("Juntá savia antes del eclipse y criá tropa mientras dura."),origen:h("Repartí la tropa y guardá savia para el eclipse.")})[mn[H.pl.amb].id]||h("Plantá espinos en la frontera y no dejes claros sin tropa.");function mg(){let n=H.era[1];if(pt!=="jugar")return;if(n>=4)return Ln(h("Ya estás en la última etapa."));if(H.savia[1]<Ss[n])return Ln(h("Te faltan ")+Math.ceil(Ss[n]-H.savia[1])+h(" de savia para evolucionar."));pt="evo";let e=ka[n+1];Ee("caja").innerHTML=h("<h2>Etapa ")+(n+1)+h("</h2><p>Todos tus bichos pegan y aguantan más")+(n<3?h(", y tus plantas pueden subir a nivel ")+(n+1):"")+h(". Cuesta ")+Zs(Ss[n])+h('. Elegí una mutación:</p><div class="fila"></div><button class="bot c">Ahora no</button>');let t=Ee("caja").querySelector(".fila");e.forEach(([i,s,r])=>{let a=document.createElement("button"),l=[...H.mut[1],i],o=i==="espinas"?wl("espino3",is[1].espino(3),7.4,1.4):wl("b"+(n+1)+l.join(),cl(n+1,l),i==="titanes"?2.5:3,.42);a.className="carta",a.innerHTML='<img alt="" src="'+o+'">'+s+"<small>"+r+"</small>",a.onclick=()=>{Fi("evolucionar",i)&&(jt==="anfitrion"&&Qa.push({e:"evoluciona",d:1}),Kn(),lp(1),pi="",oi())},t.appendChild(a)}),Ee("caja").querySelector(".bot").onclick=Kn,Ee("modal").hidden=!1,rt("toque")}function lp(n){H.nodos.forEach((e,t)=>{e.d===n&&e.k&&(Ue.rebote(t),Ue.chispas(e.p,n===1?["#FFF2A8","#B9F27C","#FF9BD2"]:Mr[n],e.k==="corazon"?50:9,1.3,2),e.k==="corazon"&&(Ue.onda(e.p,n===1?"#FFF2A8":Mr[n][0],6),n===1&&Ue.mirar(t)))}),n===1?(Ue.temblor=.7,rt("evo"),Ts(80)):(Ln(kb(n)+h(" evolucionó a la etapa ")+H.era[n]+".",n===2),rt(n===2?"mal":"toma"))}var kb=n=>n===3?h("Tu aliado"):H.modo==="duelo"?h("Tu rival"):h("El Óxido");function Fi(n,e,t){let i=Ku(H,1,[n,e,t]);return i&&n==="reunir"&&(sp=!0),i&&jt==="invitado"&&(ig=performance.now(),Tn.seguro({k:"o",n:++tp,o:[n,e,t??null]})),i}function Ln(n,e,t=-1){Ee("aviso").textContent=n,Ee("aviso").className=e?"mal":"",Al=3.6,bl=t}function Gb(){if(H.pl.tuto)return Js>=0?to[Js].h:"";let n=e=>H.nodos.some(t=>t.d===1&&t.k===e);return H.cl.on&&eg[H.cl.on]?eg[H.cl.on]:H.modo==="coop"&&H.t<12?h("Los azules son de tu aliado. Si cae cualquiera de los dos Corazones, pierden."):H.modo==="duelo"&&H.t<12?h("Tomá el Corazón de tu rival antes de que tome el tuyo."):H.t<10&&H.pl.meta&&H.pl.meta.t!=="corazon"?_h(H.pl)+".":H.pl.diario&&H.t<18?Ko[H.pl.regla].dato:H.pl.num!==1?H.t<(H.pl.meta&&H.pl.meta.t!=="corazon"?18:9)?mn[H.pl.amb].regla:"":n("flor")?n("nido")?H.nodos.filter(e=>e.d===1).length<4?h("Tocá un claro vecino y atacalo cuando diga que ganás."):H.era[1]<2?h("Juntá ")+Ss[1]+h(" de savia y tocá Evolucionar."):H.t<200?h("Buscá el Corazón de Óxido y tomalo."):"":h("Bien. Ahora un Nido, que cría bichos."):h("Tocá un claro verde vacío y plantá una Flor solar.")}var tg=0;function oi(){if(!H||pt==="fin"||Ee("juego").hidden)return;let n=H.era[1],e=Ss[n];Ee("sav").textContent=Math.floor(H.savia[1]),Ee("ren").textContent="+"+il(H,1).toFixed(1).replace(".",Fr),Ee("evo").style.setProperty("--p",n<4?Math.min(1,H.savia[1]/e):1),Ee("evo").classList.toggle("lista",n<4&&H.savia[1]>=e),Ee("evoT").textContent=n<4?H.savia[1]>=e?h("Evolucionar"):h("Etapa ")+n+": "+Math.floor(H.savia[1])+"/"+e:h("Etapa 4");let t=Ee("estadoRed");if(jt){let i=Tn.silencio>4?"corte":Tn.directo?"directo":"servidor";t.hidden=i!=="corte",i==="corte"&&(t.textContent=h("Se cortó con ")+(H.modo==="coop"?h("tu aliado"):h("tu rival"))+h(". Esperando ")+Math.max(0,Math.ceil(25-Tn.silencio))+" s…")}else t.hidden=!0;{let i=H.nodos.find(s=>s.d===1&&s.k==="corazon");if(i){let s=i.vida/ii(H,i);s<.5&&tg>=.5&&(Ln(h("¡Tu Corazón va por la mitad de vida!"),!0,H.nodos.indexOf(i)),rt("alerta")),tg=s}}if(Vb(),Al<=0){let i=Gb();Ee("aviso").textContent=i,Ee("aviso").className="",Ee("aviso").hidden=!i,bl=-1}else Ee("aviso").hidden=!1;Wb()}function Vb(){let n=Ee("metaHud"),e=H.pl.meta,t=H.jefe,i=e&&e.t;if(n.hidden=!i||i==="corazon"||i==="sinnido",n.hidden)return;let s="",r=0,a=H.nodos.filter(l=>l.d===1).length;n.className=i==="rescate"?"oro":"",i==="jefe"?(s=Bi[t.c].nombre+" "+Math.ceil(t.n)+"/"+t.max,r=t.n/t.max):i==="conquista"?(s=h("Tus claros: ")+a+h(" de ")+e.v,r=a/e.v):i==="aguante"?(s=h("Aguantá ")+fi(Math.max(0,e.v-H.t)),r=H.t/e.v):(s=H.mt?h("Aguantá el claro dorado: ")+Math.floor(H.mt)+h(" de ")+e.v+" s":h("Tomá el claro dorado"),r=H.mt/e.v),(i==="conquista"||i==="aguante")&&(n.className="oro"),n.lastChild.textContent=s,n.firstChild.style.setProperty("--p",Math.max(0,Math.min(1,r)))}var ta=-1,no=[],Hb=n=>n.auto>=0?h("manda a otro claro"):h("ninguna");function qf(){if(pt!=="jugar"||Dt<0)return;let n=Dt,e=H.nodos[n],t=xr(e.k)||nl(H,e)>0,i=H.nodos.filter(s=>s.d===1&&s.auto===n).length;pt="evo",rt("toque"),ai(h("<h2>Orden automática</h2><p>La tropa que se junta en un claro sale sola hacia otro, sin que la toques. Dura hasta que la quites o pierdas el destino.")+(i?h(" Ahora ")+(i===1?h("1 claro manda"):i+h(" claros mandan"))+h(" acá."):"")+"</p>",[...t?[[e.auto>=0?h("Cambiar adónde manda este claro"):h("Que este claro mande a otro"),()=>{Kn(),ta=n,oi()},"v"]]:[],[h("Que todos los que crían manden acá"),()=>{Kn();let s=Fi("todos",n);Ln(s?(s===1?h("1 claro va a mandar"):s+h(" claros van a mandar"))+h(" su tropa acá."):h("Todavía no tenés otros claros que críen.")),rt(s?"marcha":"no"),na(),pi="",oi()},t?"c":"v"],...e.auto>=0?[[h("Quitar la orden de este claro"),()=>{Kn(),Fi("auto",n,-1),na(),pi="",oi()},"c"]]:[],...H.nodos.some(s=>s.d===1&&s.auto>=0)?[[h("Quitar todas las órdenes"),()=>{Kn(),H.nodos.forEach((s,r)=>{s.d===1&&s.auto>=0&&Fi("auto",r,-1)}),na(),pi="",oi()},"c"]]:[],[h("Cerrar"),Kn,"c"]])}function na(){no=[],!(!H||pt==="menu")&&H.nodos.forEach((n,e)=>{if(n.d!==1||!(n.auto>=0))return;let t=Va(H,1,e,n.auto);t&&no.push(t)})}function Xt(n,e,t,i){let s=document.createElement("button");return s.className=e+(i?" no":""),s.innerHTML=n,s.onclick=t,s}var Zf=n=>Qs?{comun:"basic",blindado:"armored",veloz:"fast",escupidor:"spitters",taladro:"drillers",sanador:"healers"}[n.id]:{comun:"comunes",veloz:"veloces"}[n.id]||n.nombre.toLowerCase()+(/[rn]$/.test(n.nombre)?"es":"s"),Za=n=>{let e=n.map((t,i)=>[t,i]).filter(t=>t[0]>.05).sort((t,i)=>i[0]-t[0]);return e.length===1?e[0][1]?Zf(Ti[e[0][1]]):"":e.slice(0,3).map(([t,i])=>Math.round(t*100)+"% "+Zf(Ti[i])).join(", ")},Kr=-1;function Wb(){let n=Ee("panel"),e=Dt>=0?H.nodos[Dt]:null,t=H.savia[1],i,s,r=e?H.nodos.reduce((m,M,x)=>m+(M.d===1&&x!==Dt?Jr(H,M):0),0):0,a=e&&(e.ax?h("Aviso: ")+{fuego:h("Fuego"),hielo:h("Hielo"),rayo:h("Rayo"),lava:h("Lava"),veneno:h("Nube tóxica"),meteorito:h("Meteorito")}[e.ax]:Pb[e.fx]),l=m=>m+(m===1?h(" bicho"):h(" bichos")),o=()=>Xt(Kr===Dt?h("¿Seguro? <b>+")+Jo(e)+"</b>":h("Vender ")+Zs("+"+Jo(e)),"bot "+(Kr===Dt?"f":"c"),()=>{if(Kr!==Dt){Kr=Dt,pi="",oi();return}Kr=-1;let m=Fi("vender",Dt);m&&(Ln(h("Vendida por ")+m+h(" de savia. El claro quedó libre.")),Ue.chispas(e.p,["#FFC83D","#FFF2A8"],20,1),rt("planta"),pi="",oi())}),c=()=>{let m=Ti[e.cr];return Xt(h("Cría bichos<b>")+Zf(m)+"</b>","",gg)},u=(m,M)=>Xt(m,"bot c",()=>{let x=Fi("reunir",Dt,M);Ln(x?h("Marchan ")+x+h(" bichos."):h("No hay bichos libres para mover.")),rt(x?"marcha":"no")},!r),f=()=>[u(e.d===3?h("Mandar todos"):h("Reunir todos"),1),u(e.d===3?h("Mandar la mitad"):h("Reunir mitad"),.5)],d=()=>Xt(h("Orden automática<b>")+Hb(e)+"</b>","",qf),g=(...m)=>{let M=document.createElement("div");return M.className="duo",M.append(...m),M};if(ta>=0)i="eligiendo",s=()=>n.append(br(h("¿Adónde manda?"),""),ml(h("Tocá en el planeta uno de tus claros.")),$r(Xt(h("Cancelar"),"bot c",()=>{ta=-1,pi="",oi()})));else if(!e)i="nada"+H.modo+(H.jefe?"j":""),s=()=>{n.append(br(h("Tocá un claro del planeta"),""),$r(Xt(h("Mi Corazón"),"bot c",()=>kf(1)),...H.modo==="coop"?[Xt(h("Aliado"),"bot c",()=>kf(3))]:[],H.jefe?Xt(h("Ver al jefe"),"bot c",()=>{let m=H.jefe.i;Ll(m),Ue.mirar(m)}):Xt(H.modo==="coop"?h("Enemigo"):h("Corazón enemigo"),"bot c",()=>kf(2))))};else if(e.d===1){let m=e.k==="corazon"?H.era[1]:e.n,M=tl(H,1),x=e.k&&e.k!=="corazon"&&e.n<3?el(e):0,v=[...Zr,...H.mazo[1]].filter(P=>mr(H,1,P)),A=vr(H,Dt);i=["mio",Dt,e.auto,A,Kr,e.cr,e.mu,e.to,Math.ceil(e.mv),H.era[1],t>=Ua,t>=(jr.costo[e.mu]||0),t>=(Ws.costo[e.to]||0),Za(e.mx),e.k,m,M,Math.floor(e.tr),Math.ceil(e.vida),r>0,t>=x,a,v.map(P=>t>=rn[P].costo).join()].join(),s=()=>{let P=(A?h("¡Está el jefe! "):"")+(a?a+" · ":"")+l(Math.floor(e.tr))+(e.tr>=1&&Za(e.mx)?": "+Za(e.mx):"");if(e.k)if(e.k==="corazon")n.append(br(h("Corazón, etapa ")+m,P),vl(xl("corazon",m,e)),g(c(),d()),Xb(e),$r(...f()));else{let C=rn[e.k].dato;if(n.append(br(Vi(e.k)+h(", nivel ")+e.n,P),vl(xl(e.k,e.n,e)),xr(e.k)?g(c(),d()):ml(xh(C(e.n))+"."),...xr(e.k)?[]:[g(d())]),e.n<3){let D=document.createElement("p"),T=hi(e.k,e.n+1);D.className="prox",D.innerHTML=h("<b>Nivel ")+(e.n+1)+"</b> "+Zs(x)+" "+C(e.n+1)+h(". Vida ")+T.vida+".",n.append(D)}n.append($r(...e.n>=3?[]:[e.n>=M?Xt(h("Falta evolucionar"),"bot c",mg):Xt(h("Subir ")+Zs(x),"bot v",()=>{Fi("subir",Dt)?(Ue.rebote(Dt),Ue.chispas(e.p,["#FFF2A8","#B9F27C"],24,1.1,1.5),rt("planta")):(Ln(h("Te falta savia.")),rt("no"))},t<x)],...f(),o()))}else{let C=document.createElement("div");C.className="plantar"+(v.length>3?" seis":""),C.append(...v.map(D=>Xt('<img alt="" src="'+io(D)+'"><span>'+Vi(D)+"<small>"+rn[D].corto+"</small>"+Zs(rn[D].costo)+"</span>","carta",()=>{Fi("construir",Dt,D)?(Ue.chispas(e.p,["#B9F27C","#FFF2A8"],18,1),rt("planta"),Ts(15)):(Ln(h("Te falta savia: ")+Vi(D)+h(" cuesta ")+rn[D].costo+"."),rt("no"))},t<rn[D].costo))),n.append(br(h("Claro libre"),P),C,$r(...f(),Xt(h("Que vengan solos"),"bot c",qf)))}}}else if(e.d===3)i=["ali",Dt,e.k,e.n,Math.floor(e.tr),Math.ceil(e.vida),r>0,a].join(),s=()=>n.append(br(e.k?Vi(e.k)+h(" de tu aliado"):h("Claro de tu aliado"),(a?a+" · ":"")+l(Math.floor(e.tr))),...e.k?[vl(xl(e.k,bs(H,e),e))]:[],ml(h("Podés cruzar por acá y mandarle bichos para defender.")),$r(...f()));else{let m=sl(H,1,Dt,qa?.5:1),M=_r(H,1,Dt).length,x=M?rl(H,1,Dt,m):0,v=M?m<1?1:x>1.35?4:x>.8?3:2:0,A=H.modo==="duelo"||!Q0[e.k];jf=vr(H,Dt),pro=Ha(H,1,Dt),i=["otro",Dt,jf?Math.ceil(H.jefe.n):0,pro,e.d,e.k,e.n,Math.ceil(e.tr),m,v,qa,a,Math.ceil(e.vida),Math.ceil(e.mv),e.to,Za(e.mx)].join(),s=()=>{var P;if(jf){let C=H.jefe,D=Bi[C.c];n.append(br(D.nombre,Math.ceil(C.n)+h(" de vida")),ml(D.corto+" "+[h("Está lejos: acercate tomando claros."),h("No tenés bichos libres al lado."),h("Con ")+m+h(" bichos no alcanza, pero la vida que le saques no la recupera."),h("Con ")+m+h(" bichos está parejo."),h("Con ")+m+h(" bichos lo derrotás.")][v]))}else n.append(br(e.d===2?e.k?A?Vi(e.k)+(H.modo==="duelo"?h(" rival"):h(" de Óxido")):Q0[e.k]:H.modo==="duelo"?h("Claro rival"):h("Claro oxidado"):h("Claro salvaje"),(a?a+" · ":"")+Math.ceil(e.tr)+h(" defienden")+(Za(e.mx)?": "+Za(e.mx):"")),...e.d===2&&e.k?[vl(xl(e.k,bs(H,e),e))]:[],ml(pro?h("El jefe protege este Corazón. Derrotalo a él para ganar."):[h("Está lejos: primero tomá un claro vecino."),h("No tenés bichos libres al lado."),h("Con ")+m+h(" bichos perdés."),h("Con ")+m+h(" bichos está parejo."),h("Con ")+m+h(" bichos ganás.")][v]+(e.mu?h(" Tiene un muro de ")+Math.ceil(e.mv)+h(": los taladros lo rompen el triple de rápido."):"")+(e.d===2&&e.k&&A?" "+xh(((P=rn[e.k])==null?void 0:P.dato(e.n))||"")+".":"")));M&&!pro&&n.append($r(Xt(h("Atacar con ")+m,"bot f",()=>{Fi("atacar",Dt,qa?.5:1)?(Ln(h("¡Al ataque!")),rt("marcha"),Ts(20)):rt("no")},m<1),Xt(qa?h("Va la mitad"):h("Van todos"),"bot c",()=>{qa=!qa,rt("toque")})))}}if(i!==pi){let m=n.offsetHeight;pi=i,n.textContent="",s(),Math.abs(n.offsetHeight-m)>4&&Pl()}}function Xb(n){let e=H.savia[1],t=document.createElement("div");t.className="obras";let i=(s,r,a,l,o,c)=>{let u=a.costo[r],f=Xt("<b>"+s+(r?" "+r:"")+"</b><small>"+(r?c:l)+"</small>"+(r<3?"<span>"+(r?h("Mejorar "):h("Hacer "))+Zs(u)+"</span>":h("<span>Al máximo</span>")),"obra",()=>{r>=3||(Fi(o,Dt)?(Ue.rebote(Dt),Ue.onda(n.p,"#FFF2A8",3),rt("planta"),Ts(30),pi="",oi()):(Ln(h("Te falta savia: cuesta ")+u+"."),rt("no")))},r<3&&e<u);t.append(f)};return i(h("Muro"),n.mu,jr,h("Protege al Corazón y su tropa"),"muro",h("Resiste ")+Math.ceil(n.mv)+"/"+qr(n)),i(h("Torres"),n.to,Ws,h("Disparan al que se acerca"),"torre",h("Sacan ")+String(Ws.pega[n.to-1]).replace(".",Fr)+h(" por segundo")),t}var Yb=n=>wl("cl"+n+H.era[1]+H.mut[1].join(),()=>Wa(H.era[1],H.mut[1],n),2.5,.5);function gg(){if(pt!=="jugar")return;pt="evo";let n=Dt,e=H.nodos[n];Ee("caja").innerHTML=h("<h2>¿Qué bichos cría?</h2><p>Cambiar cuesta ")+Zs(Ua)+h('. Los que ya nacieron no cambian.</p><div class="clases"></div><button class="bot c">Cerrar</button>');let t=Ee("caja").querySelector(".clases");Ti.forEach((i,s)=>{let r=i.era>H.era[1],a=Xt('<img alt="" src="'+Yb(s)+'"><b>'+i.nombre+"</b><small>"+(r?h("Se abre en la etapa ")+i.era:i.corto)+"</small>","carta"+(e.cr===s?" puesta":""),()=>{if(r){rt("no");return}if(e.cr===s)return Kn();Fi("clase",n,s)?(rt("planta"),Kn(),pi="",oi()):(rt("no"),a.querySelector("small").textContent=h("Te falta savia"))},r);t.append(a)}),Ee("caja").querySelector(".bot").onclick=Kn,Ee("modal").hidden=!1,rt("toque")}var br=(n,e)=>{let t=document.createElement("div");t.className="cab";let i=document.createElement("h2"),s=document.createElement("p");return i.textContent=n,s.textContent=e,t.append(i,s),t},ml=n=>{let e=document.createElement("p");return e.textContent=n,e},vl=n=>{let e=document.createElement("div");return e.innerHTML=n,e.firstChild},$r=(...n)=>{let e=document.createElement("div");return e.className="fila",e.append(...n),e},kf=n=>{let e=H.nodos.findIndex(t=>t.d===n&&t.k==="corazon");Ll(e),Ue.mirar(e)};function Ll(n){if(ta>=0){let e=ta;if(n===e||n>=0&&H.nodos[n].d!==1&&H.nodos[n].d!==3){Ln(h("Elegí otro de tus claros.")),rt("no");return}ta=-1,pi="",n>=0&&Fi("auto",e,n)&&(Ln(h("Listo: ese claro manda solo su tropa.")),rt("marcha"),na(),n=e)}if(Dt=n,Kr=-1,n>=0&&rt("toque"),oi(),n>=0){let e=Ue.proyectar(H.nodos[n].p,.5);(!e||e.x<innerWidth*.14||e.x>innerWidth*.86||e.y>Ee("panel").getBoundingClientRect().top-40||e.y<130)&&Ue.mirar(n)}}function Sl(n){for(let e of n){if(e.e==="captura"){let t=H.nodos[e.i].p,i=e.d===1;Ue.onda(t,Mr[e.d][0],3.4),Ue.chispas(t,i?["#B9F27C","#FF9BD2","#FFF2A8"]:Mr[e.d],34,1.3),i?(rt("toma",e.i),Ts(35),Ue.temblor=Math.max(Ue.temblor,.3)):e.antes===1&&(Ln(h("Perdiste un claro. Tocá para verlo."),!0,e.i),rt("mal",e.i),Ts(90))}if(e.e==="sitio"&&e.d===2&&e.contra===1&&(Ln(H.nodos[e.i].k?h("¡Atacan tu ")+Vi(H.nodos[e.i].k)+h("! Tocá para verlo."):h("¡Te atacan! Tocá para verlo."),!0,e.i),rt("alerta")),e.e==="sitio"&&e.d===2&&e.contra===3&&H.nodos[e.i].k==="corazon"&&(Ln(h("¡Atacan el Corazón de tu aliado!"),!0,e.i),rt("alerta")),(e.e==="tiro"||e.e==="mordida"||e.e==="lanza")&&(Ue.tiro(H.nodos[e.i].p,e.a,e.e==="mordida"?"#FF5E8E":e.d===1?e.e==="lanza"?"#FFF2A8":"#E9A6FF":Mr[e.d][0]),rt(e.e,e.i),e.e==="mordida"&&Ue.rebote(e.i)),e.e==="bum"&&(Ue.chispas(H.nodos[e.i].p,["#FFE45C","#FF7A33","#FFFFFF"],50,1.7),Ue.onda(H.nodos[e.i].p,"#FFC83D",5),Ue.temblor=Math.max(Ue.temblor,.7),rt("bum",e.i)),e.e==="aviso"&&e.d===1&&(Ln(Ib[Si[e.x]]+h(". Tocá para verlo."),!0,e.i),rt("alerta")),e.e==="golpe"){let t=Si[e.x];Ue.golpe(t,H.nodos[e.i].p),rt(t,e.i),e.d===1&&Ts(60)}if(e.e==="muro"){let t=H.nodos[e.i].p;Ue.chispas(t,["#C9D4E8","#8A93A8","#FFE0A0"],40,1.4),Ue.temblor=Math.max(Ue.temblor,.6),rt("muro",e.i),e.d===1&&Ln(h("¡Rompieron tu muro!"),!0,e.i)}if(e.e==="sinauto"&&e.d===1&&(Ln(h("Se cortó una orden automática: perdiste el destino."),!0,e.i),na()),e.e==="jefe"){Ue.saltaJefe();let t=H.nodos[e.i].p;Ue.onda(t,["#FF8A2B","#FFD45E","#C98A5E","#9AE4FF"][e.x],6),Ue.chispas(t,["#FF8A2B","#FFD45E","#FFFFFF"],40,1.5),Ue.temblor=Math.max(Ue.temblor,.6),rt("pisa",e.i),Ln([h("¡El jefe pisó fuerte!"),h("¡El jefe mandó bichos nuevos!"),h("¡El jefe salió de abajo de la tierra! Tocá para verlo."),h("¡El jefe congeló claros tuyos! Tocá para verlos.")][e.x],!0,e.i)}e.e==="pisa"&&(Ue.temblor=Math.max(Ue.temblor,.35),Ue.chispas(H.nodos[e.i].p,["#C2480F","#6B4A3A"],18,1),rt("pisa",e.i),e.d===1&&(Ln(h("¡El jefe llegó a un claro tuyo! Tocá para verlo."),!0,e.i),rt("alerta"),Ts(80))),e.e==="cae"&&(Ue.chispas(e.p,["#FFE45C","#FF7A33","#FFFFFF","#B9F27C"],120,2.4),Ue.onda(e.p,"#FFF2A8",8),Ue.temblor=1.4,rt("bum")),e.e==="clima"&&rt("clima"),e.e==="baja"&&e.p&&Ue.chispas(e.p,Mr[e.d],8,.9),e.e==="evoluciona"&&lp(e.d),e.e==="fin"&&pg(e.d)}}function jb(){let n=Ee("rotulos"),e=Math.min(2,devicePixelRatio||1),t=n.getContext("2d");if(t.setTransform(e,0,0,e,0,0),t.clearRect(0,0,innerWidth,innerHeight),pt==="menu"||pt==="fin")return;let i=["#FFFFFF","#C9F77F","#FF8A4A","#9ADBFF"],s=(r,a,l,o,c)=>{t.font="800 "+c+"px Baloo,sans-serif";let u=Math.max(c*1.55,t.measureText(l).width+c*.9),f=c*1.4;t.fillStyle="rgba(18,59,58,.9)",t.beginPath(),t.arc(r-u/2+f/2,a,f/2,Math.PI/2,Math.PI*1.5),t.arc(r+u/2-f/2,a,f/2,-Math.PI/2,Math.PI/2),t.fill(),t.fillStyle=o,t.textAlign="center",t.textBaseline="middle",t.fillText(l,r,a+c*.08)};H.nodos.forEach((r,a)=>{let l=Ue.proyectar(r.p,.3);if(!l)return;let o=r.d?Math.floor(r.tr):Math.ceil(r.tr);if(H.cl.on==="arena"&&r.d!==1&&r.d!==3)return t.globalAlpha=Math.min(1,(l.v-.12)*5),s(l.x,l.y+1230/Ue.dist*innerWidth/412,"?",i[r.d],16);let c=r.d===1&&!r.k;o<1&&r.d&&!c||(t.globalAlpha=Math.min(1,(l.v-.12)*5),s(l.x,l.y+1230/Ue.dist*innerWidth/412,o<1?"+":String(o),o<1?"#FFC83D":i[r.d],Dt===a||o<1?20:16))}),H.nodos.forEach((r,a)=>{if(!r.k||!r.d)return;let l=ii(H,r),o=r.k==="corazon";if(!o&&r.vida>l-.6)return;let c=Ue.proyectar(r.p,.3);if(!c)return;let u=41/Ue.dist*innerWidth/412,f=(o?62:40)*u,d=c.y+(o?48:46)*u,g=Math.max(0,Math.min(1,r.vida/l));t.globalAlpha=Math.min(1,(c.v-.12)*5);let m=(M,x,v)=>{t.fillStyle=v,t.beginPath(),t.arc(c.x-f/2,d,x,Math.PI/2,Math.PI*1.5),t.arc(c.x-f/2+M,d,x,-Math.PI/2,Math.PI/2),t.fill()};m(f,5,"rgba(18,59,58,.92)"),r.mu&&r.mv>0&&(t.fillStyle="#E4EAF5",t.fillRect(c.x-f/2,d+7,f*r.mv/qr(r),3.5)),g>0&&m(f*g,3,g<.35?"#FF4D5E":["","#8BF07A","#FFA04A","#7CC8FF"][r.d])});for(let r of no){let a=r.length-1;for(let l=0;l<a;l++){let o=H.nodos[r[l]].p,c=H.nodos[r[l+1]].p;for(let u=0;u<6;u++){let f=(u+Ue.t*1.2%1)/6,d=[0,1,2].map(M=>o[M]*(1-f)+c[M]*f),g=Math.hypot(...d),m=Ue.proyectar(d.map(M=>M/g),.5);m&&(t.globalAlpha=Math.min(.95,(m.v-.12)*5),t.fillStyle="#FFF2A8",t.strokeStyle="rgba(18,59,58,.8)",t.lineWidth=1.5,t.beginPath(),t.arc(m.x,m.y,3.4*41/Ue.dist*innerWidth/412,0,7),t.fill(),t.stroke())}}}if(H.oro>=0){let r=Ue.proyectar(H.nodos[H.oro].p,1.7);r&&(t.globalAlpha=Math.min(1,(r.v-.12)*5),s(r.x,r.y,"★","#FFC83D",22))}if(H.jefe&&H.jefe.n>0){let r=Ue.proyectar(H.jefe.pos,4.6);if(r){let a=H.jefe.n/H.jefe.max,l=84;t.globalAlpha=Math.min(1,(r.v-.12)*5);let o=(c,u,f)=>{t.lineCap="round",t.lineWidth=u,t.strokeStyle=f,t.beginPath(),t.moveTo(r.x-l/2,r.y),t.lineTo(r.x-l/2+c,r.y),t.stroke()};o(l,16,"rgba(18,59,58,.92)"),o(Math.max(.1,l*a),9,a<.35?"#FFC83D":"#FF5A2B")}}for(let r of H.esc){if(!r.pos)continue;let a=Ue.proyectar(r.pos,1.5);a&&(t.globalAlpha=Math.min(1,(a.v-.12)*5),s(a.x,a.y-(r.sitio?34:6),String(Math.ceil(r.n)),i[r.d],15))}t.globalAlpha=1}var Es=new Map,Cl=0,Jf=0,Tr=Ee("lienzo");Tr.addEventListener("pointerdown",n=>{Es.set(n.pointerId,[n.clientX,n.clientY]);try{Tr.setPointerCapture(n.pointerId)}catch{}if(Es.size===1)Cl=0,Ue.dedo=!0,Ue.vel=[0,0];else{Cl=99;let[e,t]=[...Es.values()];Jf=Math.hypot(e[0]-t[0],e[1]-t[1])}});Tr.addEventListener("pointermove",n=>{let e=Es.get(n.pointerId);if(!e)return;let t=n.clientX-e[0],i=n.clientY-e[1];if(Es.set(n.pointerId,[n.clientX,n.clientY]),Es.size===1)Cl+=Math.hypot(t,i),Cl>8&&Ue.arrastrar(t,i);else if(Es.size===2){let[s,r]=[...Es.values()],a=Math.hypot(s[0]-r[0],s[1]-r[1]);a>10&&(Ue.distMeta=Math.max(28,Math.min(64,Ue.distMeta*Jf/a))),Jf=a}});var xg=n=>{if(Es.delete(n.pointerId)&&(Es.size||(Ue.dedo=!1),n.type==="pointerup"&&Cl<=8&&pt==="jugar")){let e=-1,t=52;H.nodos.forEach((i,s)=>{let r=Ue.proyectar(i.p,.8);if(r){let a=Math.hypot(r.x-n.clientX,r.y-n.clientY);a<t&&(t=a,e=s)}}),Ll(e)}};Tr.addEventListener("pointerup",xg);Tr.addEventListener("pointercancel",xg);var mi=null,wr=null,qb=[0,.4,.7,1],vg=()=>[Wf,Xf].map(n=>qb[n]);function _g(){mi||(mi=new(window.AudioContext||window.webkitAudioContext),wr=new ch(mi),wr.volumen(...vg())),mi.state!=="running"&&mi.resume()}function rt(n,e=-1){if(!(!ss||!$s))try{_g();let t=0;if(e>=0&&H&&H.nodos[e]&&Ue){let i=Ue.proyectar(H.nodos[e].p,.5);t=i?(i.x/innerWidth-.5)*1.3:0}wr.son(n,t)}catch{}}function Zb(){let n=0,e=[0,2,4,1,3],t=s=>s&&(s.d===1||s.d===3),i=s=>{e[s]>e[n]&&(n=s)};for(let s of H.esc){let r=H.nodos[s.ruta[Math.min(s.i,s.ruta.length-1)]],a=H.nodos[s.ruta[s.ruta.length-1]];s.pelea?s.d===2&&t(r)?i(r.d===1&&r.k==="corazon"?2:4):s.d!==2&&i(H.jefe?2:1):(s.d===2&&t(a)||s.d===1&&!t(a))&&i(3)}return H.jefe&&!n?3:n}var gl=0,Gf=0;(function n(){if($s){try{if(ss&&mi&&mi.state==="running"&&!document.hidden&&pt!=="fin"){let e=H&&pt!=="menu",t=e?Zb():0,i=[0,2,4,1,3],s=performance.now();!e||i[t]>=i[gl]?((t!==gl||t)&&(Gf=s),gl=t):s-Gf>2600&&(gl=t,Gf=s),wr.musica(e?mn[H.pl.amb].id:"menu",gl)}}catch{}setTimeout(n,120)}})();var Ts=n=>{if(navigator.vibrate)try{navigator.vibrate(n)}catch{}},$f=0,Fl=0,_l=0,yl=0,Vf=0;function yg(n){let e=pt==="jugar"||jt&&(pt==="evo"||pt==="pausa"),t=jt&&Tn.silencio>4;if(jt&&e){if(Tn.silencio>25)return Bg();if(jt==="invitado"&&Ci&&(Ci.a>=tp||performance.now()-ig>1500)){let i=Ci;Ci=null;let s=H.fin,r=vf(H,i);if(r&&(Sl(r.filter(a=>a.e!=="fin"&&!(a.e==="evoluciona"&&a.d===1))),H.fin&&!s)){Sl([{e:"fin",d:H.fin}]);return}}}if(e&&!t){Ja+=n*Ml;let i=0;for(;Ja>=.05&&i++<12;){Ja-=.05;let s=mf(H,.05);if(jt==="anfitrion"&&Qa.push(...s),Sl(jt==="invitado"?s.filter(r=>r.e==="tiro"||r.e==="baja"):s),pt==="fin")break}Ja>.5&&(Ja=0)}jt==="anfitrion"&&(e||pt==="fin")&&!t&&(eo-=n,eo<=0&&!(pt==="fin"&&cp)&&Mg()),Al>0&&(Al-=n),Vf+=n,Vf>.15&&(Vf=0,pt==="jugar"&&((H.nodos.some(i=>i.auto>=0)||no.length)&&na(),Ue.apunta=-1,oi(),Nb()),Ue.guia(H&&H.pl.tuto&&pt==="jugar"?to[Js].donde():-1))}var cp=!1;function Mg(){let n=xf(H,Qa,mh);Qa=[],eo=Tn.directo?.13:.3,H.fin?(cp=!0,Tn.seguro({k:"f",f:n})):Tn.enviar({k:"f",f:n})}function up(n){if(!$s)return;Fl=requestAnimationFrame(up);let e=n-$f,t=!Ee("hoja").hidden&&pt!=="jugar"&&!jt,i=pt!=="jugar";if(e<(t?200:i?30:14))return;$f=n;let s=Math.min(.06,e/1e3);if(yg(s),t){yl=_l=0;return}Ue.cuadro(!jt&&(pt==="pausa"||pt==="evo")?s*.25:s,Dt,pt==="menu"||pt==="fin"),jb(),e<400&&(yl++,e>(i?52:36)&&_l++,yl>=45&&(_l>20&&!window.sinAlivio&&Hi==="auto"&&Ue.aliviar()&&nn("grafAuto",Ue.nivel),yl=_l=0))}window.atras=()=>Ee("hoja").hidden?pt==="menu"&&!Ee("modal").hidden?(Ee("modal").hidden=!0,!0):pt==="menu"||pt==="carga"?!1:(pt==="jugar"?op():pt==="pausa"||pt==="evo"?Kn():Pn(),!0):(dp(),!0);window.pausarApp=()=>{jt||(pt==="evo"&&Kn(),op()),mi&&mi.state==="running"&&mi.suspend()};document.addEventListener("visibilitychange",()=>{$s&&(cancelAnimationFrame(Fl),document.hidden?window.pausarApp():($f=performance.now(),Fl=requestAnimationFrame(up)))});document.addEventListener("contextmenu",n=>n.preventDefault());window.addEventListener("resize",()=>{Ue&&$s&&Pl()});document.addEventListener("pointerdown",()=>{if(ss&&$s)try{_g()}catch{}},!0);Ee("ant").onclick=()=>{Mn&&(Mn--,rt("toque"),Pn())};Ee("sig").onclick=()=>{Mn<Cr-1&&(Mn++,rt("toque"),Pn())};Ee("jugar").onclick=()=>{Mn<=on?Il(null):rt("no")};Ee("seguir").onclick=()=>{let n=cg();n&&Ks(Mf(n))};Ee("bAyuda").onclick=ag;Ee("bNueva").onclick=()=>Qn.instalar();Ee("bMapa").onclick=bg;Ee("bPlantas").onclick=()=>vh();Ee("bIA").onclick=Ag;Ee("bDos").onclick=pp;Ee("tarjeta").onclick=lg;Ee("bMejoras").onclick=Cg;Ee("bDia").onclick=Fg;Ee("bAjustes").onclick=fp;Ee("evo").onclick=mg;Ee("pau").onclick=op;Ee("vel").onclick=()=>{Ml=Ml===1?2:1,Ee("vel").textContent="x"+Ml,rt("toque")};Ee("aviso").onclick=()=>{bl>=0&&(Ue.mirar(bl),Ll(bl))};Tr.addEventListener("webglcontextlost",n=>{$s&&(n.preventDefault(),pt==="jugar"&&!jt&&nn("partida",H),Ee("carga").hidden=!1)});Tr.addEventListener("webglcontextrestored",()=>{$s&&ep()});function Jb(){let n=new Ia({alpha:!0,antialias:!0,preserveDrawingBuffer:!0}),e=new Ls,t=new Wn(28,1,.1,50),i=new Ht(Wa(2,["alas"]),Ue.mat),s=new hr("#FFF1D0",3);return n.toneMapping=Vr,n.setSize(512,512,!1),s.position.set(-3,5,5),i.rotation.y=.35,e.add(i,s,new ur("#fff","#8A78C0",2)),t.position.set(0,1.1,3.4),t.lookAt(0,.56,0),n.render(e,t),n.domElement.toDataURL()}var Kf=null,hp="linear-gradient(rgba(18,40,58,.38),rgba(18,40,58,.38)),";function rs(n,e,t){Kf=t||null,Ee("hTit").textContent=n;let i=Ee("hCuerpo");i.textContent="",Ee("hoja").hidden=!1,i.scrollTop=0,e(i),rt("toque")}function dp(){let n=Kf;Kf=null,Ee("hoja").hidden=!0,n&&n(),pt==="menu"&&(og(),rp())}Ee("hCerrar").onclick=dp;var Ze=(n,e,t)=>{let i=document.createElement(n);return e&&(i.className=e),t!==void 0&&(i.innerHTML=t),i};function bg(){rs(h("50 mundos"),n=>{let e=null;n.append(Ze("p","nota",h("Juntaste ")+qn.reduce((t,i)=>t+El(i),0)+h(" de 150 estrellas. En los mundos 10, 20, 30, 40 y 50 hay un jefe."))),mn.forEach((t,i)=>{let s=fl[i],r=Oi.filter(c=>c.amb===i),a=Ze("section","zona");a.style.background=hp+s.cielo[1],a.append(Ze("h3","",t.nombre),Ze("p","",t.regla));let l=Ze("div","mundos");r.forEach(c=>{let u=c.num-1,f=Xt("<b>"+c.num+"</b>"+c.nombre+(u<=on?'<span class="est">'+np(qn[u])+"</span>":c.meta.t==="jefe"?h("<br>Jefe"):""),u<on?"hecho":u===on?"actual":"cerrado",()=>{if(u>on){rt("no");return}Mn=u,Ee("hoja").hidden=!0,Pn(),rt("toque")});f.disabled=u>on,u===on&&(e=a),l.append(f)}),a.append(l);let o=Ui[i];o&&r.length===4&&a.append(Ze("p","gana",(on>=r[3].num?h("Ganaste: "):h("Premio: "))+Vi(o))),n.append(a)}),e&&setTimeout(()=>e.scrollIntoView({block:"center"}),0)})}function vh(n){rs(h("Mis plantas"),e=>{let t=Ze("p","nota"),i=()=>{t.textContent=Er().length?h("Llevás ")+Qt.length+h(" de ")+ns+h(" especiales a la batalla, además de las 3 básicas."):h("Ganás una planta nueva cada 4 mundos. Podés llevar hasta 3 a cada batalla.")};i(),e.append(t),Object.keys(rn).forEach(s=>{let r=rn[s],a=Zr.includes(s),l=Ui.indexOf(s),o=a||Er().includes(s),c=Ze("article","planta"+(o?"":" falta")),u=Ze("img");u.alt="",u.src=io(s,o?2:1);let f=Ze("div");if(f.append(Ze("h3","",r.nombre),vl(xl(s,1)),Ze("table","",[1,2,3].map(d=>"<tr><th>"+(d===1?h("Plantar"):h("Nivel ")+d)+'</th><td class="pr">'+Zs(Zu(s,d))+"</td><td>"+xh(r.dato(d))+h(". Vida ")+hi(s,d).vida+"</td></tr>").join(""))),!o)f.append(Ze("p","gana",h("Se gana en el mundo ")+(l+1)*4));else if(!a){let d=Xt("","bot",()=>{if(Qt.includes(s))Qt=Qt.filter(m=>m!==s);else if(Qt.length>=ns){t.textContent=h("Ya llevás ")+ns+h(". Sacá una para sumar ")+r.nombre+".",Ee("hCuerpo").scrollTop=0,rt("no");return}else Qt=[...Qt,s];nn("equipo",Qt),rt("toque"),i(),g()}),g=()=>{let m=Qt.includes(s);d.textContent=m?h("La llevás. Tocá para sacarla"):h("Llevar a la batalla"),d.className="bot "+(m?"v":"c")};g(),f.append(d)}c.append(u,f),e.append(c)})},n)}function Sg(n){let e=Ze("div","ambs"),t=Oi[Math.min(Cr-1,on)].amb;Sr>t&&(Sr=0);let i=Ze("p","nota");mn.forEach((r,a)=>{let l=Xt(r.nombre,"",()=>{Sr=a,s(),rt("toque")});l.style.background=hp+fl[a].cielo[1],l.disabled=a>t,e.append(l)});let s=()=>{[...e.children].forEach((r,a)=>r.setAttribute("aria-pressed",a===Sr)),i.textContent=mn[Sr].regla};s(),n.append(Ze("h3","",h("Ambiente")),e,i),t<mn.length-1&&i.after(Ze("p","nota",h("Los demás se abren al avanzar en los mundos.")))}function ea(n,e,t,i,s){let r=Ze("div","fila");t.length>3&&(r.style.cssText="grid-auto-flow:row;grid-template-columns:1fr 1fr"),t.forEach((l,o)=>r.append(Xt(l,"bot c",()=>{s(o),a(o),rt("toque")})));let a=l=>[...r.children].forEach((o,c)=>{o.className="bot "+(c===l?"v":"c"),o.setAttribute("aria-pressed",c===l)});a(i),n.append(Ze("h3","",e),r)}var $b=n=>{Er().length&&n.append(Ze("p","nota",h("Plantas especiales que llevás: ")+(Qt.map(Vi).join(", ")||h("ninguna"))+"."))};function Ag(){rs(h("Contra la IA"),n=>{n.append(Ze("p","nota",h("Una batalla suelta, sin internet. No cambia tu avance en los mundos."))),Sg(n),ea(n,h("Dificultad"),Qo.map(e=>e[0]),Ar,e=>{Ar=e}),$b(n),n.append(Xt(h("Jugar"),"bot f grande",()=>Ks(As(za(Sr,Ar),{semilla:yh(),mazo:Qt,mej:wn}))))})}var Hf=n=>n.s/3+n.b+n.m*1.5;function Eg(){let n=H.cta,e=Object.entries(n.pl).filter(([t,i])=>Hf(i)>=1).sort((t,i)=>Hf(i[1])-Hf(t[1]));return{t:H.t,c:n,pl:e,e1:H.era[1],e2:H.era[2],gano:H.fin===1}}function Tg(n){let e=n.c,t=Math.max(1,n.t),i=e.sa/t,s=e.cr/t;if(n.t>60){if(n.e2>n.e1)return h("El Óxido llegó a la etapa ")+n.e2+h(" y vos a la ")+n.e1+h(": evolucioná antes.");if(i<4.5)return h("Te entró poca savia, ")+Kb(i)+h(" por segundo: plantá más Flores solares al principio.");if(s<.5)return h("Criaste pocos bichos, ")+Math.round(e.cr)+h(" en toda la batalla: sumá Nidos y subilos de nivel.");if(e.pe>6)return h("Perdiste ")+e.pe+h(" claros: poné Espinos o Robles en la frontera.")}return zb()}var Kb=n=>String(Math.round(n*10)/10).replace(".",Fr);function wg(n){Ee("modal").hidden=!0,rs(h("Resumen"),e=>{let t=n.c,i=Ze("div","datos");[[fi(n.t),h("duró la batalla")],[Math.round(t.cr),h("bichos criaste")],[Math.round(t.ma),h("enemigos sacaste")],[t.to,h("claros tomaste")],[t.pe,h("claros perdiste")],[Math.round(t.sa),h("de savia juntaste")]].forEach(([r,a])=>i.append(Ze("div","","<b>"+r+"</b>"+a))),e.append(i);let s=t.his;if(s.length>3){let l=Math.max(6,...s.flat()),o=m=>24+m/(s.length-1)*230,c=m=>10+(1-m/l)*90,u=m=>s.map((M,x)=>(x?"L":"M")+o(x).toFixed(1)+" "+c(M[m]).toFixed(1)).join(""),f=s[s.length-1],d=c(f[0]),g=c(f[1]);if(Math.abs(d-g)<15){let m=(d+g)/2;[d,g]=d<=g?[m-8,m+8]:[m+8,m-8]}e.append(Ze("h3","",h("Claros de cada uno")),Ze("div","grafico",'<svg viewBox="0 0 320 120'+h('" role="img" aria-label="Vos terminaste con ')+f[0]+h(" claros y el Óxido con ")+f[1]+'"><path d="M24 '+c(0)+"H254M24 "+c(l)+'H254" stroke="#3F726B" fill="none"/><text x="18" y="'+(c(l)+4)+'" text-anchor="end">'+l+'</text><text x="18" y="'+(c(0)+4)+'" text-anchor="end">0</text><text x="24" y="117">0:00</text><text x="254" y="117" text-anchor="end">'+fi(n.t)+'</text><path d="'+u(1)+'" stroke="#FF8A4A" stroke-width="2.500" fill="none" stroke-linejoin="round"/><path d="'+u(0)+'" stroke="#8BF07A" stroke-width="2.500" fill="none" stroke-linejoin="round"/><text x="260" y="'+(d+4)+h('" style="fill:#8BF07A">Vos ')+f[0]+'</text><text x="260" y="'+(g+4)+h('" style="fill:#FF9A62">Óxido ')+f[1]+"</text></svg>"))}n.pl.length&&(e.append(Ze("h3","",h("Lo que más rindió"))),n.pl.slice(0,5).forEach(([r,a])=>{let l=[a.s>=1?Math.round(a.s)+h(" de savia"):"",a.b>=1?Math.round(a.b)+h(" bichos criados"):"",a.m>=1?h("sacó ")+Math.round(a.m)+h(" enemigos"):""].filter(Boolean);e.append(Ze("div","rinde",'<img alt="" src="'+(r==="corazon"?wl("cor",is[1].corazon(1),9.4,1.8):io(r,2))+'"><div><b>'+Vi(r)+"</b>"+l.join(", ")+"</div>"))})),n.gano||e.append(Ze("h3","",h("Para la próxima")),Ze("p","nota",Tg(n))),e.append(Xt(h("Volver"),"bot v grande",dp))},()=>{Ee("modal").hidden=!1})}function Cg(){rs(h("Mejoras"),n=>{let e=()=>{n.textContent="";let t=Yf();n.append(Ze("div","monedas",gh(1)+"<b>"+t+h("</b><span>para gastar. Se ganan 3 en cada mundo y 1 en cada desafío del día.</span>")),Ze("p","nota",h("Quedan para siempre en los mundos, en el desafío y contra la IA. De a dos no se usan, para que sea parejo."))),Yu.forEach((i,s)=>{let r=wn[s],a=Ze("article","mejora"),l=qo[r];a.append(Ze("h3","","<span>"+i.nombre+'</span><i aria-label="'+r+'/3">'+[0,1,2].map(o=>"<u"+(o<r?' class="si"':"")+"></u>").join("")+"</i>")),r&&a.append(Ze("div","",h("<b>Ahora:</b> ")+i.dato(r)+".")),r<3?a.append(Ze("div","",(r?h("<b>Después:</b> "):"")+i.dato(r+1)+"."),Xt(h("Mejorar por ")+gh(1)+" "+l,"bot "+(t>=l?"v":"c"),()=>{if(Yf()<l){rt("no");return}wn[s]++,nn("mejoras",wn),rt("evo"),Ts(30);let o=n.scrollTop;e(),n.scrollTop=o},t<l)):a.append(Ze("div","",h("<b>Al máximo.</b>"))),n.append(a)}),wn.some(i=>i)&&n.append(Xt(h("Recuperar todas las estrellas gastadas"),"bot c",()=>{wn=wn.map(()=>0),nn("mejoras",wn),rt("planta"),e()}))};e()})}function Fg(){rs(h("Desafío del día"),n=>{let e=qu(Tl()),t=Ko[e.regla],i=mn[e.amb],s=Vt.ultimo===Tl(),r=Fb(),a=Ze("section","dia");a.style.background=hp+fl[e.amb].cielo[1],a.append(Ze("h3","",t.nombre),Ze("div","",t.dato),...e.jefe>=0?[Ze("div","",Bi[e.jefe].nombre+". "+Bi[e.jefe].corto)]:[],Ze("div","",i.nombre+": "+i.regla.charAt(0).toLowerCase()+i.regla.slice(1)));let l=Ze("div","prest");e.presta.forEach(c=>l.append(Ze("div","",'<img alt="" src="'+io(c,1)+'">'+Vi(c)+"<br><small>"+rn[c].corto+"</small>"))),n.append(a,Ze("h3","",h("Hoy te prestan estas plantas")),l,Ze("p","nota",s?h("Ya lo ganaste. Mañana hay uno nuevo."):h("Es el mismo mundo para todos y cambia cada día. Ganarlo da una estrella.")));let o=Ze("div","datos");[[r,r===1?h("día seguido"):h("días seguidos")],[Vt.mejor,h("mejor racha")],[Vt.n,Vt.n===1?h("desafío ganado"):h("desafíos ganados")]].forEach(([c,u])=>o.append(Ze("div","","<b>"+c+"</b>"+u))),n.append(o,Xt(s?h("Jugarlo otra vez"):h("Jugar"),"bot f grande",()=>ap()))})}function fp(){rs(h("Ajustes"),n=>{ea(n,Qs?"Language":"Idioma (language)",["Español","English"],Qs?1:0,e=>{!!e!==Qs&&(nn("idioma",e?"en":"es"),ep())}),ea(n,h("Sonido"),[h("Sí"),h("No")],ss?0:1,e=>{ss===!!e&&fg()}),[h("Música"),h("Efectos")].forEach((e,t)=>ea(n,e,[h("No"),h("Baja"),h("Media"),h("Alta")],t?Xf:Wf,i=>{t?nn("volE",Xf=i):nn("volM",Wf=i),wr&&wr.volumen(...vg()),rt("toque")})),ea(n,h("Gráficos"),[h("Automáticos"),h("Altos"),h("Medios"),h("Bajos")],$a.indexOf(Hi),e=>{dg($a[e])}),n.append(Ze("p","nota",h("En automático el juego los baja solo si el teléfono no llega.")),Ze("h3","",h("Tu avance")),Ze("p","nota",h("Se guarda en este teléfono. Si lo cambiás o borrás la app, lo recuperás con un código.")),Xt(h("Guardar o recuperar mi avance"),"bot c grande",Dg))})}var Qf="0123456789ABCDEFGHJKMNPQRSTVWXYZ",Rg=Date.UTC(2020,0,1),Qb=n=>n?Math.round((Date.parse(n+"T00:00:00Z")-Rg)/864e5):0,Ig=n=>{let e=65535;for(let t of n){e^=t<<8;for(let i=0;i<8;i++)e=e&32768?(e<<1^4129)&65535:e<<1&65535}return e};function Pg(){let n="",e=(r,a)=>{n+=Math.min(2**a-1,Math.max(0,r)).toString(2).padStart(a,"0")};e(1,4),e(on,6),qn.forEach(r=>e(r,3)),wn.forEach(r=>e(r,2)),e(Vt.n,12),e(Vt.racha,12),e(Vt.mejor,12),e(Qb(Vt.ultimo),14);for(let r=0;r<ns;r++)e(Qt[r]?Ui.indexOf(Qt[r])+1:0,4);for(;n.length%8;)n+="0";let t=n.match(/.{8}/g).map(r=>parseInt(r,2)),i=Ig(t);t.push(i>>8,i&255);let s=t.map(r=>r.toString(2).padStart(8,"0")).join("");for(;s.length%5;)s+="0";return s.match(/.{5}/g).map(r=>Qf[parseInt(r,2)]).join("").replace(/(.{4})(?=.)/g,"$1-")}function Lg(n){n=String(n).toUpperCase();let e=n.match(/(?:[0-9A-Z]{4}[\s-]+){6,}[0-9A-Z]{1,4}/);if(n=(e?e[0]:n).replace(/O/g,"0").replace(/[IL]/g,"1").replace(/[^0-9A-Z]/g,""),[...n].some(u=>!Qf.includes(u)))return null;let t=[...n].map(u=>Qf.indexOf(u).toString(2).padStart(5,"0")).join(""),i=(t.match(/.{8}/g)||[]).map(u=>parseInt(u,2));if(i.length!==31)return null;let s=i.splice(-2);if(Ig(i)!==(s[0]<<8|s[1]))return null;let r=i.map(u=>u.toString(2).padStart(8,"0")).join(""),a=0,l=u=>{let f=parseInt(r.slice(a,a+u),2);return a+=u,f};if(l(4)!==1)return null;let o={abierto:Math.min(Cr,l(6))};o.ests=qn.map((u,f)=>{let d=l(3);return f<o.abierto?d|1:0}),o.mej=wn.map(()=>l(2)),o.dias={n:l(12),racha:l(12),mejor:l(12)};let c=l(14);return o.dias.ultimo=c?new Date(Rg+c*864e5).toISOString().slice(0,10):"",o.equipo=Array.from({length:ns},()=>Ui[l(4)-1]).filter((u,f,d)=>u&&d.indexOf(u)===f&&$o(o.abierto).includes(u)),o}function Dg(){rs(h("Copia del avance"),n=>{let e=Pg(),t=h("Mi avance en Zarvia: ")+e,i=Ze("div","clave",e);n.append(Ze("h3","",h("Guardar")),Ze("p","nota",h("Este código tiene tus mundos, estrellas, mejoras y plantas. Mandátelo por WhatsApp o sacale una foto. Cambia a medida que avanzás.")),i,Xt(h("Mandarme el código"),"bot v grande",()=>{try{Qn&&Qn.compartir?Qn.compartir(t):navigator.share&&navigator.share({text:t})}catch{}}));let s=Ze("textarea"),r=Ze("p","nota mal");s.placeholder=h("Pegá o escribí el código"),s.setAttribute("aria-label",h("Código del avance")),s.autocomplete="off",s.maxLength=400,r.hidden=!0,n.append(Ze("h3","corte",h("Recuperar")),s,r,Xt(h("Recuperar"),"bot f grande",()=>{let a=Lg(s.value);if(!a){r.textContent=h("Ese código no es válido. Fijate que esté completo."),r.hidden=!1,rt("no");return}s.blur();let l=a.ests.reduce((o,c)=>o+El(c),0);ai(h("<h2>¿Reemplazar tu avance?</h2><p>El código tiene ")+a.abierto+h(" mundos ganados y ")+l+h(" estrellas. En este teléfono hay ")+on+h(" mundos y ")+qn.reduce((o,c)=>o+El(c),0)+h(" estrellas, que se van a perder.</p>"),[[h("Reemplazar"),()=>{nn("mundo",a.abierto),nn("estrellas",a.ests),nn("mejoras",a.mej),nn("desafio",a.dias),nn("equipo",a.equipo),nn("partida",null),ep()},"f"],[h("Cancelar"),()=>{Ee("modal").hidden=!0},"c"]])}))},()=>{pt==="menu"&&setTimeout(fp,0)})}function pp(){rs(h("Dos jugadores"),n=>{n.append(Ze("p","nota",h("Cada uno en su teléfono, con internet y la misma versión de Zarvia.")));let e=Ze("input");e.placeholder=h("Código de tu amigo"),e.maxLength=200,e.autocomplete="off",e.setAttribute("autocapitalize","characters"),e.setAttribute("aria-label",h("Código de tu amigo"));let t=Ze("p","nota mal");t.hidden=!0;let i=()=>{let a=Bf(e.value);if(!a){t.textContent=h("Ese código no está completo. Son 7 letras y números."),t.hidden=!1,rt("no");return}e.blur(),ng(a,!1)};e.onkeydown=a=>{a.key==="Enter"&&i()},n.append(Ze("h3","",h("Tengo un código")),e,t,Xt(h("Entrar a la partida"),"bot v grande",i),Ze("h3","corte",h("Quiero invitar")));let s=Ze("div","bloque");ea(n,h("Cómo juegan"),[h("Juntos contra la IA"),h("Uno contra uno")],Qr==="coop"?0:1,a=>{Qr=a?"duelo":"coop",r()}),n.append(s);let r=()=>{s.textContent="",Sg(s),Qr==="coop"&&ea(s,h("Dificultad"),Qo.map(a=>a[0]),Ar,a=>{Ar=a}),s.append(Ze("p","nota",Qr==="coop"?h("Cada uno tiene su Corazón y usa sus propias plantas especiales. Si cae uno de los dos, pierden."):h("Para que sea parejo, los dos juegan con tus plantas especiales")+(Qt.length?": "+Qt.map(Vi).join(", "):h(": por ahora ninguna"))+"."))};r(),n.append(Xt(h("Crear partida"),"bot f grande",()=>ng(lh(),!0)))})}function Ka(){let n=Tn;Tn=null,jt=null,Ci=null,n&&n.cerrar()}function ng(n,e){Tn&&Ka();let t,i,s=h('Jugá conmigo a Zarvia. Abrí "Dos jugadores" y poné este código: ')+n;rs(e?h("Tu partida"):h("Entrando"),a=>{i=Ze("p","nota",e?h("Pasale este código a tu amigo. No cierres Zarvia por mucho rato mientras lo esperás."):h("Buscando la partida ")+n+h(". Tu amigo tiene que tener Zarvia abierto.")),a.append(i),e&&(a.append(Ze("div","codigo",n)),a.append(Xt(h("Mandar por WhatsApp u otra app"),"bot v grande",()=>{try{window.Telefono?window.Telefono.compartir(s):navigator.share&&navigator.share({text:s})}catch{}}))),t=Ze("p","nota"),t.setAttribute("aria-live","polite"),t.textContent=h("Conectando…"),a.append(t,Xt(h("Cancelar"),"bot c",()=>{Ka(),pp()}))},()=>{Tn&&!jt&&Ka()});let r=Tn=new pl(n,e,{estado:a=>{Tn===r&&!jt&&(t.textContent=a==="conectando"?h("Conectando…"):r.otro?h("Conectados. Preparando la batalla…"):e?h("Listo. Esperando a tu amigo…"):h("Buscando a tu amigo…"))},error:()=>{Tn===r&&!jt&&(t.textContent=h("No se puede conectar. Fijate si tenés internet; sigo intentando."))},junto:()=>{Tn===r&&(t.textContent=h("Conectados. Preparando la batalla…"),rt("toma"),e||r.seguro({k:"mazo",v:Xu,mazo:Qt}))},mensaje:a=>{Tn===r&&eS(a,e,t)}},window.SALA||{})}var Ng=[];function eS(n,e,t){if(!(!n||typeof n!="object")){if(n.k==="chau"){if(jt&&pt!=="fin")return Bg(!0);if(jt){let i=Ee("caja");return Ka(),Ee("modal").hidden||ai(h("<h2>Tu amigo salió</h2><p>La partida de a dos terminó.</p>"),[[h("Salir al menú"),Pn,"v"]]),i}return}if(n.k==="version"){t.textContent=h("Tienen versiones distintas de Zarvia. Instalen la misma en los dos teléfonos.");return}if(e){if(n.k==="mazo"&&!jt){if(n.v!==Xu){Tn.seguro({k:"version"}),t.textContent=h("Tienen versiones distintas de Zarvia. Instalen la misma en los dos teléfonos.");return}Ng=(Array.isArray(n.mazo)?n.mazo:[]).filter(i=>Ui.includes(i)).slice(0,ns),Ug()}if(n.k==="o"&&jt&&Number.isInteger(n.n)&&n.n>mh&&(mh=n.n,pt!=="fin")){let i=H.modo==="duelo"?2:3,s=H.era[i];if(Ku(H,i,n.o),H.era[i]>s){let r={e:"evoluciona",d:i};Qa.push(r),Sl([r])}eo=Math.min(eo,.05)}}else{if(n.k==="ini"){let i=yf(n.g);if(!i)return;jt="invitado",tp=0,Ci=null,Ks(i)}n.k==="f"&&jt&&(Ci=Ci&&Array.isArray(Ci.v)&&n.f&&Array.isArray(n.f.v)?{...n.f,v:[...Ci.v,...n.f.v].slice(-60)}:n.f,(!Ci||!Number.isInteger(Ci.a))&&(Ci=null))}}}function Ug(){let n=As(za(Sr,Ar,Qr),{modo:Qr,semilla:yh(),mazo:Qt,mazo2:Qr==="duelo"?Qt:Ng});jt="anfitrion",mh=0,cp=!1,Tn.seguro({k:"ini",g:_f(n,Sr,Ar)}),Ks(n)}function tS(n){let e=H.modo==="coop";ai(n===1?"<h2>"+(e?h("Ganaron juntos"):h("Le ganaste"))+"</h2><p>"+fi(H.t)+h(" de batalla.</p>"):"<h2>"+(e?h("Cayó un Corazón"):h("Ganó tu rival"))+"</h2><p>"+fi(H.t)+h(" de batalla.")+(e?h(" Mándense bichos cuando ataquen al otro."):"")+"</p>",[...jt==="anfitrion"?[[h("Jugar otra"),Ug,"v"]]:[],[h("Salir al menú"),Pn,jt==="anfitrion"?"c":"v"]]),jt==="invitado"&&Ee("caja").querySelector("p").append(h(' Si tu amigo toca "Jugar otra", arranca sola.'))}function Bg(n){let e=jt==="anfitrion",t=H.modo==="coop";Ka(),pt="corte",Ee("estadoRed").hidden=!0;let i=n?h("Tu amigo salió de la partida."):h("Se perdió la conexión con tu amigo.");ai(h("<h2>Quedaste solo</h2><p>")+i+(e?h(" Podés terminarla: la IA maneja ")+(t?h("a tu aliado."):h("a tu rival.")):"")+"</p>",[...e?[[h("Seguir contra la IA"),()=>{t?H.cpu=[2,3]:(H.cpu=[2],H.fac[2]=.9),Kn()},"v"]]:[],[h("Salir al menú"),Pn,e?"c":"v"]])}window.B={desafio:Fg,mejoras:Cg,ajustes:fp,copia:Dg,hacerCodigo:Pg,leerAvance:Lg,resumen:Eg,verResumen:wg,jugarDia:ap,detalle:lg,abreAuto:qf,trazar:na,get lineas(){return no},get ests(){return qn},set ests(n){qn=n},get dias(){return Vt},tutorial:Rl,ayuda:ag,eligeClase:gg,get paso(){return Js},PASOS:to,M:Sf,Red:Of,X:Xa,plantita:io,mandar:Fi,menu:Pn,arrancar:Ks,empezar:Il,final:pg,vivero:vh,mapa:bg,contraIA:Ag,dosJugadores:pp,get sala(){return Tn},get rol(){return jt},get abierto(){return on},set abierto(n){on=n},set equipo(n){Qt=n},set cual(n){Mn=n},mandarFoto:Mg,icono:Jb,get S(){return H},set S(n){H=n},get w(){return Ue},get modo(){return pt},elegir:Ll,avanzar:yg,eventos:Sl,hud:oi,evolucion:lp,get sel(){return Dt}};setTimeout(()=>{try{Ue=new ah(Tr),Ue.calidad(hg())}catch(e){console.error(e),Ee("carga").textContent=/Android/.test(navigator.userAgent)?h('Este teléfono no puede mostrar gráficos 3D. Probá actualizar "Android System WebView" en Play Store.'):h("Este teléfono no puede mostrar gráficos 3D. Probá actualizar el sistema.");return}Ue.medir(innerWidth,innerHeight),Pn(),Pl(),Ee("carga").hidden=!0,Fl=requestAnimationFrame(up);let n=jn("version",null);n!==dh&&(nn("version",dh),n&&(Ee("ver").textContent=h("Actualizado a la ")+dh)),Qn&&Qn.listo&&Qn.listo(),!on&&!jn("visto",!1)&&(nn("visto",!0),ai(h('<h2>Bienvenido a Zarvia</h2><p>¿Querés un tutorial corto? Explica cada concepto mientras jugás. Lo podés hacer cuando quieras desde "Cómo se juega".</p>'),[[h("Hacer el tutorial"),Rl,"v"],[h("Ahora no"),()=>{Ee("modal").hidden=!0},"c"]]))},40);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
