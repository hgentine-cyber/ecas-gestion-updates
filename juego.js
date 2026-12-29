(()=>{var Ng=Object.create;var yh=Object.defineProperty;var Ug=Object.getOwnPropertyDescriptor;var Bg=Object.getOwnPropertyNames;var Og=Object.getPrototypeOf,zg=Object.prototype.hasOwnProperty;var pp=(n=>typeof require<"u"?require:typeof Proxy<"u"?new Proxy(n,{get:(e,t)=>(typeof require<"u"?require:e)[t]}):n)(function(n){if(typeof require<"u")return require.apply(this,arguments);throw Error('Dynamic require of "'+n+'" is not supported')});var mp=(n,e)=>()=>{try{return e||n((e={exports:{}}).exports,e),e.exports}catch(t){throw e=0,t}},Mh=(n,e)=>{for(var t in e)yh(n,t,{get:e[t],enumerable:!0})},kg=(n,e,t,i)=>{if(e&&typeof e=="object"||typeof e=="function")for(let s of Bg(e))!zg.call(n,s)&&s!==t&&yh(n,s,{get:()=>e[s],enumerable:!(i=Ug(e,s))||i.enumerable});return n};var Gg=(n,e,t)=>(t=n!=null?Ng(Og(n)):{},kg(e||!n||!n.__esModule?yh(t,"default",{value:n,enumerable:!0}):t,n));var Y0=mp(()=>{});var j0=mp((_T,sh)=>{(function(n){"use strict";var e=function(_){var S,E=new Float64Array(16);if(_)for(S=0;S<_.length;S++)E[S]=_[S];return E},t=function(){throw new Error("no PRNG")},i=new Uint8Array(16),s=new Uint8Array(32);s[0]=9;var r=e(),a=e([1]),l=e([56129,1]),o=e([30883,4953,19914,30187,55467,16705,2637,112,59544,30585,16505,36039,65139,11119,27886,20995]),c=e([61785,9906,39828,60374,45398,33411,5274,224,53552,61171,33010,6542,64743,22239,55772,9222]),u=e([54554,36645,11616,51542,42930,38181,51040,26924,56412,64982,57905,49316,21502,52590,14035,8553]),f=e([26200,26214,26214,26214,26214,26214,26214,26214,26214,26214,26214,26214,26214,26214,26214,26214]),d=e([41136,18958,6951,50414,58488,44335,6150,12099,55207,15867,153,11085,57099,20417,9344,11139]);function g(_,S,E,p){_[S]=E>>24&255,_[S+1]=E>>16&255,_[S+2]=E>>8&255,_[S+3]=E&255,_[S+4]=p>>24&255,_[S+5]=p>>16&255,_[S+6]=p>>8&255,_[S+7]=p&255}function m(_,S,E,p,P){var J,Q=0;for(J=0;J<P;J++)Q|=_[S+J]^E[p+J];return(1&Q-1>>>8)-1}function b(_,S,E,p){return m(_,S,E,p,16)}function x(_,S,E,p){return m(_,S,E,p,32)}function v(_,S,E,p){for(var P=p[0]&255|(p[1]&255)<<8|(p[2]&255)<<16|(p[3]&255)<<24,J=E[0]&255|(E[1]&255)<<8|(E[2]&255)<<16|(E[3]&255)<<24,Q=E[4]&255|(E[5]&255)<<8|(E[6]&255)<<16|(E[7]&255)<<24,me=E[8]&255|(E[9]&255)<<8|(E[10]&255)<<16|(E[11]&255)<<24,Se=E[12]&255|(E[13]&255)<<8|(E[14]&255)<<16|(E[15]&255)<<24,Je=p[4]&255|(p[5]&255)<<8|(p[6]&255)<<16|(p[7]&255)<<24,Le=S[0]&255|(S[1]&255)<<8|(S[2]&255)<<16|(S[3]&255)<<24,Dt=S[4]&255|(S[5]&255)<<8|(S[6]&255)<<16|(S[7]&255)<<24,Ve=S[8]&255|(S[9]&255)<<8|(S[10]&255)<<16|(S[11]&255)<<24,ht=S[12]&255|(S[13]&255)<<8|(S[14]&255)<<16|(S[15]&255)<<24,lt=p[8]&255|(p[9]&255)<<8|(p[10]&255)<<16|(p[11]&255)<<24,St=E[16]&255|(E[17]&255)<<8|(E[18]&255)<<16|(E[19]&255)<<24,Mt=E[20]&255|(E[21]&255)<<8|(E[22]&255)<<16|(E[23]&255)<<24,at=E[24]&255|(E[25]&255)<<8|(E[26]&255)<<16|(E[27]&255)<<24,yt=E[28]&255|(E[29]&255)<<8|(E[30]&255)<<16|(E[31]&255)<<24,gt=p[12]&255|(p[13]&255)<<8|(p[14]&255)<<16|(p[15]&255)<<24,He=P,Qe=J,ze=Q,je=me,Ze=Se,M=Je,R=Le,N=Dt,z=Ve,U=ht,j=lt,ee=St,ae=Mt,pe=at,Me=yt,Ae=gt,O,ye=0;ye<20;ye+=2)O=He+ae|0,Ze^=O<<7|O>>>25,O=Ze+He|0,z^=O<<9|O>>>23,O=z+Ze|0,ae^=O<<13|O>>>19,O=ae+z|0,He^=O<<18|O>>>14,O=M+Qe|0,U^=O<<7|O>>>25,O=U+M|0,pe^=O<<9|O>>>23,O=pe+U|0,Qe^=O<<13|O>>>19,O=Qe+pe|0,M^=O<<18|O>>>14,O=j+R|0,Me^=O<<7|O>>>25,O=Me+j|0,ze^=O<<9|O>>>23,O=ze+Me|0,R^=O<<13|O>>>19,O=R+ze|0,j^=O<<18|O>>>14,O=Ae+ee|0,je^=O<<7|O>>>25,O=je+Ae|0,N^=O<<9|O>>>23,O=N+je|0,ee^=O<<13|O>>>19,O=ee+N|0,Ae^=O<<18|O>>>14,O=He+je|0,Qe^=O<<7|O>>>25,O=Qe+He|0,ze^=O<<9|O>>>23,O=ze+Qe|0,je^=O<<13|O>>>19,O=je+ze|0,He^=O<<18|O>>>14,O=M+Ze|0,R^=O<<7|O>>>25,O=R+M|0,N^=O<<9|O>>>23,O=N+R|0,Ze^=O<<13|O>>>19,O=Ze+N|0,M^=O<<18|O>>>14,O=j+U|0,ee^=O<<7|O>>>25,O=ee+j|0,z^=O<<9|O>>>23,O=z+ee|0,U^=O<<13|O>>>19,O=U+z|0,j^=O<<18|O>>>14,O=Ae+Me|0,ae^=O<<7|O>>>25,O=ae+Ae|0,pe^=O<<9|O>>>23,O=pe+ae|0,Me^=O<<13|O>>>19,O=Me+pe|0,Ae^=O<<18|O>>>14;He=He+P|0,Qe=Qe+J|0,ze=ze+Q|0,je=je+me|0,Ze=Ze+Se|0,M=M+Je|0,R=R+Le|0,N=N+Dt|0,z=z+Ve|0,U=U+ht|0,j=j+lt|0,ee=ee+St|0,ae=ae+Mt|0,pe=pe+at|0,Me=Me+yt|0,Ae=Ae+gt|0,_[0]=He>>>0&255,_[1]=He>>>8&255,_[2]=He>>>16&255,_[3]=He>>>24&255,_[4]=Qe>>>0&255,_[5]=Qe>>>8&255,_[6]=Qe>>>16&255,_[7]=Qe>>>24&255,_[8]=ze>>>0&255,_[9]=ze>>>8&255,_[10]=ze>>>16&255,_[11]=ze>>>24&255,_[12]=je>>>0&255,_[13]=je>>>8&255,_[14]=je>>>16&255,_[15]=je>>>24&255,_[16]=Ze>>>0&255,_[17]=Ze>>>8&255,_[18]=Ze>>>16&255,_[19]=Ze>>>24&255,_[20]=M>>>0&255,_[21]=M>>>8&255,_[22]=M>>>16&255,_[23]=M>>>24&255,_[24]=R>>>0&255,_[25]=R>>>8&255,_[26]=R>>>16&255,_[27]=R>>>24&255,_[28]=N>>>0&255,_[29]=N>>>8&255,_[30]=N>>>16&255,_[31]=N>>>24&255,_[32]=z>>>0&255,_[33]=z>>>8&255,_[34]=z>>>16&255,_[35]=z>>>24&255,_[36]=U>>>0&255,_[37]=U>>>8&255,_[38]=U>>>16&255,_[39]=U>>>24&255,_[40]=j>>>0&255,_[41]=j>>>8&255,_[42]=j>>>16&255,_[43]=j>>>24&255,_[44]=ee>>>0&255,_[45]=ee>>>8&255,_[46]=ee>>>16&255,_[47]=ee>>>24&255,_[48]=ae>>>0&255,_[49]=ae>>>8&255,_[50]=ae>>>16&255,_[51]=ae>>>24&255,_[52]=pe>>>0&255,_[53]=pe>>>8&255,_[54]=pe>>>16&255,_[55]=pe>>>24&255,_[56]=Me>>>0&255,_[57]=Me>>>8&255,_[58]=Me>>>16&255,_[59]=Me>>>24&255,_[60]=Ae>>>0&255,_[61]=Ae>>>8&255,_[62]=Ae>>>16&255,_[63]=Ae>>>24&255}function A(_,S,E,p){for(var P=p[0]&255|(p[1]&255)<<8|(p[2]&255)<<16|(p[3]&255)<<24,J=E[0]&255|(E[1]&255)<<8|(E[2]&255)<<16|(E[3]&255)<<24,Q=E[4]&255|(E[5]&255)<<8|(E[6]&255)<<16|(E[7]&255)<<24,me=E[8]&255|(E[9]&255)<<8|(E[10]&255)<<16|(E[11]&255)<<24,Se=E[12]&255|(E[13]&255)<<8|(E[14]&255)<<16|(E[15]&255)<<24,Je=p[4]&255|(p[5]&255)<<8|(p[6]&255)<<16|(p[7]&255)<<24,Le=S[0]&255|(S[1]&255)<<8|(S[2]&255)<<16|(S[3]&255)<<24,Dt=S[4]&255|(S[5]&255)<<8|(S[6]&255)<<16|(S[7]&255)<<24,Ve=S[8]&255|(S[9]&255)<<8|(S[10]&255)<<16|(S[11]&255)<<24,ht=S[12]&255|(S[13]&255)<<8|(S[14]&255)<<16|(S[15]&255)<<24,lt=p[8]&255|(p[9]&255)<<8|(p[10]&255)<<16|(p[11]&255)<<24,St=E[16]&255|(E[17]&255)<<8|(E[18]&255)<<16|(E[19]&255)<<24,Mt=E[20]&255|(E[21]&255)<<8|(E[22]&255)<<16|(E[23]&255)<<24,at=E[24]&255|(E[25]&255)<<8|(E[26]&255)<<16|(E[27]&255)<<24,yt=E[28]&255|(E[29]&255)<<8|(E[30]&255)<<16|(E[31]&255)<<24,gt=p[12]&255|(p[13]&255)<<8|(p[14]&255)<<16|(p[15]&255)<<24,He=P,Qe=J,ze=Q,je=me,Ze=Se,M=Je,R=Le,N=Dt,z=Ve,U=ht,j=lt,ee=St,ae=Mt,pe=at,Me=yt,Ae=gt,O,ye=0;ye<20;ye+=2)O=He+ae|0,Ze^=O<<7|O>>>25,O=Ze+He|0,z^=O<<9|O>>>23,O=z+Ze|0,ae^=O<<13|O>>>19,O=ae+z|0,He^=O<<18|O>>>14,O=M+Qe|0,U^=O<<7|O>>>25,O=U+M|0,pe^=O<<9|O>>>23,O=pe+U|0,Qe^=O<<13|O>>>19,O=Qe+pe|0,M^=O<<18|O>>>14,O=j+R|0,Me^=O<<7|O>>>25,O=Me+j|0,ze^=O<<9|O>>>23,O=ze+Me|0,R^=O<<13|O>>>19,O=R+ze|0,j^=O<<18|O>>>14,O=Ae+ee|0,je^=O<<7|O>>>25,O=je+Ae|0,N^=O<<9|O>>>23,O=N+je|0,ee^=O<<13|O>>>19,O=ee+N|0,Ae^=O<<18|O>>>14,O=He+je|0,Qe^=O<<7|O>>>25,O=Qe+He|0,ze^=O<<9|O>>>23,O=ze+Qe|0,je^=O<<13|O>>>19,O=je+ze|0,He^=O<<18|O>>>14,O=M+Ze|0,R^=O<<7|O>>>25,O=R+M|0,N^=O<<9|O>>>23,O=N+R|0,Ze^=O<<13|O>>>19,O=Ze+N|0,M^=O<<18|O>>>14,O=j+U|0,ee^=O<<7|O>>>25,O=ee+j|0,z^=O<<9|O>>>23,O=z+ee|0,U^=O<<13|O>>>19,O=U+z|0,j^=O<<18|O>>>14,O=Ae+Me|0,ae^=O<<7|O>>>25,O=ae+Ae|0,pe^=O<<9|O>>>23,O=pe+ae|0,Me^=O<<13|O>>>19,O=Me+pe|0,Ae^=O<<18|O>>>14;_[0]=He>>>0&255,_[1]=He>>>8&255,_[2]=He>>>16&255,_[3]=He>>>24&255,_[4]=M>>>0&255,_[5]=M>>>8&255,_[6]=M>>>16&255,_[7]=M>>>24&255,_[8]=j>>>0&255,_[9]=j>>>8&255,_[10]=j>>>16&255,_[11]=j>>>24&255,_[12]=Ae>>>0&255,_[13]=Ae>>>8&255,_[14]=Ae>>>16&255,_[15]=Ae>>>24&255,_[16]=R>>>0&255,_[17]=R>>>8&255,_[18]=R>>>16&255,_[19]=R>>>24&255,_[20]=N>>>0&255,_[21]=N>>>8&255,_[22]=N>>>16&255,_[23]=N>>>24&255,_[24]=z>>>0&255,_[25]=z>>>8&255,_[26]=z>>>16&255,_[27]=z>>>24&255,_[28]=U>>>0&255,_[29]=U>>>8&255,_[30]=U>>>16&255,_[31]=U>>>24&255}function I(_,S,E,p){v(_,S,E,p)}function C(_,S,E,p){A(_,S,E,p)}var L=new Uint8Array([101,120,112,97,110,100,32,51,50,45,98,121,116,101,32,107]);function T(_,S,E,p,P,J,Q){var me=new Uint8Array(16),Se=new Uint8Array(64),Je,Le;for(Le=0;Le<16;Le++)me[Le]=0;for(Le=0;Le<8;Le++)me[Le]=J[Le];for(;P>=64;){for(I(Se,me,Q,L),Le=0;Le<64;Le++)_[S+Le]=E[p+Le]^Se[Le];for(Je=1,Le=8;Le<16;Le++)Je=Je+(me[Le]&255)|0,me[Le]=Je&255,Je>>>=8;P-=64,S+=64,p+=64}if(P>0)for(I(Se,me,Q,L),Le=0;Le<P;Le++)_[S+Le]=E[p+Le]^Se[Le];return 0}function y(_,S,E,p,P){var J=new Uint8Array(16),Q=new Uint8Array(64),me,Se;for(Se=0;Se<16;Se++)J[Se]=0;for(Se=0;Se<8;Se++)J[Se]=p[Se];for(;E>=64;){for(I(Q,J,P,L),Se=0;Se<64;Se++)_[S+Se]=Q[Se];for(me=1,Se=8;Se<16;Se++)me=me+(J[Se]&255)|0,J[Se]=me&255,me>>>=8;E-=64,S+=64}if(E>0)for(I(Q,J,P,L),Se=0;Se<E;Se++)_[S+Se]=Q[Se];return 0}function F(_,S,E,p,P){var J=new Uint8Array(32);C(J,p,P,L);for(var Q=new Uint8Array(8),me=0;me<8;me++)Q[me]=p[me+16];return y(_,S,E,Q,J)}function V(_,S,E,p,P,J,Q){var me=new Uint8Array(32);C(me,J,Q,L);for(var Se=new Uint8Array(8),Je=0;Je<8;Je++)Se[Je]=J[Je+16];return T(_,S,E,p,P,Se,me)}var B=function(_){this.buffer=new Uint8Array(16),this.r=new Uint16Array(10),this.h=new Uint16Array(10),this.pad=new Uint16Array(8),this.leftover=0,this.fin=0;var S,E,p,P,J,Q,me,Se;S=_[0]&255|(_[1]&255)<<8,this.r[0]=S&8191,E=_[2]&255|(_[3]&255)<<8,this.r[1]=(S>>>13|E<<3)&8191,p=_[4]&255|(_[5]&255)<<8,this.r[2]=(E>>>10|p<<6)&7939,P=_[6]&255|(_[7]&255)<<8,this.r[3]=(p>>>7|P<<9)&8191,J=_[8]&255|(_[9]&255)<<8,this.r[4]=(P>>>4|J<<12)&255,this.r[5]=J>>>1&8190,Q=_[10]&255|(_[11]&255)<<8,this.r[6]=(J>>>14|Q<<2)&8191,me=_[12]&255|(_[13]&255)<<8,this.r[7]=(Q>>>11|me<<5)&8065,Se=_[14]&255|(_[15]&255)<<8,this.r[8]=(me>>>8|Se<<8)&8191,this.r[9]=Se>>>5&127,this.pad[0]=_[16]&255|(_[17]&255)<<8,this.pad[1]=_[18]&255|(_[19]&255)<<8,this.pad[2]=_[20]&255|(_[21]&255)<<8,this.pad[3]=_[22]&255|(_[23]&255)<<8,this.pad[4]=_[24]&255|(_[25]&255)<<8,this.pad[5]=_[26]&255|(_[27]&255)<<8,this.pad[6]=_[28]&255|(_[29]&255)<<8,this.pad[7]=_[30]&255|(_[31]&255)<<8};B.prototype.blocks=function(_,S,E){for(var p=this.fin?0:2048,P,J,Q,me,Se,Je,Le,Dt,Ve,ht,lt,St,Mt,at,yt,gt,He,Qe,ze,je=this.h[0],Ze=this.h[1],M=this.h[2],R=this.h[3],N=this.h[4],z=this.h[5],U=this.h[6],j=this.h[7],ee=this.h[8],ae=this.h[9],pe=this.r[0],Me=this.r[1],Ae=this.r[2],O=this.r[3],ye=this.r[4],ke=this.r[5],tt=this.r[6],We=this.r[7],$e=this.r[8],ct=this.r[9];E>=16;)P=_[S+0]&255|(_[S+1]&255)<<8,je+=P&8191,J=_[S+2]&255|(_[S+3]&255)<<8,Ze+=(P>>>13|J<<3)&8191,Q=_[S+4]&255|(_[S+5]&255)<<8,M+=(J>>>10|Q<<6)&8191,me=_[S+6]&255|(_[S+7]&255)<<8,R+=(Q>>>7|me<<9)&8191,Se=_[S+8]&255|(_[S+9]&255)<<8,N+=(me>>>4|Se<<12)&8191,z+=Se>>>1&8191,Je=_[S+10]&255|(_[S+11]&255)<<8,U+=(Se>>>14|Je<<2)&8191,Le=_[S+12]&255|(_[S+13]&255)<<8,j+=(Je>>>11|Le<<5)&8191,Dt=_[S+14]&255|(_[S+15]&255)<<8,ee+=(Le>>>8|Dt<<8)&8191,ae+=Dt>>>5|p,Ve=0,ht=Ve,ht+=je*pe,ht+=Ze*(5*ct),ht+=M*(5*$e),ht+=R*(5*We),ht+=N*(5*tt),Ve=ht>>>13,ht&=8191,ht+=z*(5*ke),ht+=U*(5*ye),ht+=j*(5*O),ht+=ee*(5*Ae),ht+=ae*(5*Me),Ve+=ht>>>13,ht&=8191,lt=Ve,lt+=je*Me,lt+=Ze*pe,lt+=M*(5*ct),lt+=R*(5*$e),lt+=N*(5*We),Ve=lt>>>13,lt&=8191,lt+=z*(5*tt),lt+=U*(5*ke),lt+=j*(5*ye),lt+=ee*(5*O),lt+=ae*(5*Ae),Ve+=lt>>>13,lt&=8191,St=Ve,St+=je*Ae,St+=Ze*Me,St+=M*pe,St+=R*(5*ct),St+=N*(5*$e),Ve=St>>>13,St&=8191,St+=z*(5*We),St+=U*(5*tt),St+=j*(5*ke),St+=ee*(5*ye),St+=ae*(5*O),Ve+=St>>>13,St&=8191,Mt=Ve,Mt+=je*O,Mt+=Ze*Ae,Mt+=M*Me,Mt+=R*pe,Mt+=N*(5*ct),Ve=Mt>>>13,Mt&=8191,Mt+=z*(5*$e),Mt+=U*(5*We),Mt+=j*(5*tt),Mt+=ee*(5*ke),Mt+=ae*(5*ye),Ve+=Mt>>>13,Mt&=8191,at=Ve,at+=je*ye,at+=Ze*O,at+=M*Ae,at+=R*Me,at+=N*pe,Ve=at>>>13,at&=8191,at+=z*(5*ct),at+=U*(5*$e),at+=j*(5*We),at+=ee*(5*tt),at+=ae*(5*ke),Ve+=at>>>13,at&=8191,yt=Ve,yt+=je*ke,yt+=Ze*ye,yt+=M*O,yt+=R*Ae,yt+=N*Me,Ve=yt>>>13,yt&=8191,yt+=z*pe,yt+=U*(5*ct),yt+=j*(5*$e),yt+=ee*(5*We),yt+=ae*(5*tt),Ve+=yt>>>13,yt&=8191,gt=Ve,gt+=je*tt,gt+=Ze*ke,gt+=M*ye,gt+=R*O,gt+=N*Ae,Ve=gt>>>13,gt&=8191,gt+=z*Me,gt+=U*pe,gt+=j*(5*ct),gt+=ee*(5*$e),gt+=ae*(5*We),Ve+=gt>>>13,gt&=8191,He=Ve,He+=je*We,He+=Ze*tt,He+=M*ke,He+=R*ye,He+=N*O,Ve=He>>>13,He&=8191,He+=z*Ae,He+=U*Me,He+=j*pe,He+=ee*(5*ct),He+=ae*(5*$e),Ve+=He>>>13,He&=8191,Qe=Ve,Qe+=je*$e,Qe+=Ze*We,Qe+=M*tt,Qe+=R*ke,Qe+=N*ye,Ve=Qe>>>13,Qe&=8191,Qe+=z*O,Qe+=U*Ae,Qe+=j*Me,Qe+=ee*pe,Qe+=ae*(5*ct),Ve+=Qe>>>13,Qe&=8191,ze=Ve,ze+=je*ct,ze+=Ze*$e,ze+=M*We,ze+=R*tt,ze+=N*ke,Ve=ze>>>13,ze&=8191,ze+=z*ye,ze+=U*O,ze+=j*Ae,ze+=ee*Me,ze+=ae*pe,Ve+=ze>>>13,ze&=8191,Ve=(Ve<<2)+Ve|0,Ve=Ve+ht|0,ht=Ve&8191,Ve=Ve>>>13,lt+=Ve,je=ht,Ze=lt,M=St,R=Mt,N=at,z=yt,U=gt,j=He,ee=Qe,ae=ze,S+=16,E-=16;this.h[0]=je,this.h[1]=Ze,this.h[2]=M,this.h[3]=R,this.h[4]=N,this.h[5]=z,this.h[6]=U,this.h[7]=j,this.h[8]=ee,this.h[9]=ae},B.prototype.finish=function(_,S){var E=new Uint16Array(10),p,P,J,Q;if(this.leftover){for(Q=this.leftover,this.buffer[Q++]=1;Q<16;Q++)this.buffer[Q]=0;this.fin=1,this.blocks(this.buffer,0,16)}for(p=this.h[1]>>>13,this.h[1]&=8191,Q=2;Q<10;Q++)this.h[Q]+=p,p=this.h[Q]>>>13,this.h[Q]&=8191;for(this.h[0]+=p*5,p=this.h[0]>>>13,this.h[0]&=8191,this.h[1]+=p,p=this.h[1]>>>13,this.h[1]&=8191,this.h[2]+=p,E[0]=this.h[0]+5,p=E[0]>>>13,E[0]&=8191,Q=1;Q<10;Q++)E[Q]=this.h[Q]+p,p=E[Q]>>>13,E[Q]&=8191;for(E[9]-=8192,P=(p^1)-1,Q=0;Q<10;Q++)E[Q]&=P;for(P=~P,Q=0;Q<10;Q++)this.h[Q]=this.h[Q]&P|E[Q];for(this.h[0]=(this.h[0]|this.h[1]<<13)&65535,this.h[1]=(this.h[1]>>>3|this.h[2]<<10)&65535,this.h[2]=(this.h[2]>>>6|this.h[3]<<7)&65535,this.h[3]=(this.h[3]>>>9|this.h[4]<<4)&65535,this.h[4]=(this.h[4]>>>12|this.h[5]<<1|this.h[6]<<14)&65535,this.h[5]=(this.h[6]>>>2|this.h[7]<<11)&65535,this.h[6]=(this.h[7]>>>5|this.h[8]<<8)&65535,this.h[7]=(this.h[8]>>>8|this.h[9]<<5)&65535,J=this.h[0]+this.pad[0],this.h[0]=J&65535,Q=1;Q<8;Q++)J=(this.h[Q]+this.pad[Q]|0)+(J>>>16)|0,this.h[Q]=J&65535;_[S+0]=this.h[0]>>>0&255,_[S+1]=this.h[0]>>>8&255,_[S+2]=this.h[1]>>>0&255,_[S+3]=this.h[1]>>>8&255,_[S+4]=this.h[2]>>>0&255,_[S+5]=this.h[2]>>>8&255,_[S+6]=this.h[3]>>>0&255,_[S+7]=this.h[3]>>>8&255,_[S+8]=this.h[4]>>>0&255,_[S+9]=this.h[4]>>>8&255,_[S+10]=this.h[5]>>>0&255,_[S+11]=this.h[5]>>>8&255,_[S+12]=this.h[6]>>>0&255,_[S+13]=this.h[6]>>>8&255,_[S+14]=this.h[7]>>>0&255,_[S+15]=this.h[7]>>>8&255},B.prototype.update=function(_,S,E){var p,P;if(this.leftover){for(P=16-this.leftover,P>E&&(P=E),p=0;p<P;p++)this.buffer[this.leftover+p]=_[S+p];if(E-=P,S+=P,this.leftover+=P,this.leftover<16)return;this.blocks(this.buffer,0,16),this.leftover=0}if(E>=16&&(P=E-E%16,this.blocks(_,S,P),S+=P,E-=P),E){for(p=0;p<E;p++)this.buffer[this.leftover+p]=_[S+p];this.leftover+=E}};function q(_,S,E,p,P,J){var Q=new B(J);return Q.update(E,p,P),Q.finish(_,S),0}function Z(_,S,E,p,P,J){var Q=new Uint8Array(16);return q(Q,0,E,p,P,J),b(_,S,Q,0)}function X(_,S,E,p,P){var J;if(E<32)return-1;for(V(_,0,S,0,E,p,P),q(_,16,_,32,E-32,_),J=0;J<16;J++)_[J]=0;return 0}function K(_,S,E,p,P){var J,Q=new Uint8Array(32);if(E<32||(F(Q,0,32,p,P),Z(S,16,S,32,E-32,Q)!==0))return-1;for(V(_,0,S,0,E,p,P),J=0;J<32;J++)_[J]=0;return 0}function ne(_,S){var E;for(E=0;E<16;E++)_[E]=S[E]|0}function ce(_){var S,E,p=1;for(S=0;S<16;S++)E=_[S]+p+65535,p=Math.floor(E/65536),_[S]=E-p*65536;_[0]+=p-1+37*(p-1)}function ie(_,S,E){for(var p,P=~(E-1),J=0;J<16;J++)p=P&(_[J]^S[J]),_[J]^=p,S[J]^=p}function he(_,S){var E,p,P,J=e(),Q=e();for(E=0;E<16;E++)Q[E]=S[E];for(ce(Q),ce(Q),ce(Q),p=0;p<2;p++){for(J[0]=Q[0]-65517,E=1;E<15;E++)J[E]=Q[E]-65535-(J[E-1]>>16&1),J[E-1]&=65535;J[15]=Q[15]-32767-(J[14]>>16&1),P=J[15]>>16&1,J[14]&=65535,ie(Q,J,1-P)}for(E=0;E<16;E++)_[2*E]=Q[E]&255,_[2*E+1]=Q[E]>>8}function re(_,S){var E=new Uint8Array(32),p=new Uint8Array(32);return he(E,_),he(p,S),x(E,0,p,0)}function ge(_){var S=new Uint8Array(32);return he(S,_),S[0]&1}function Ue(_,S){var E;for(E=0;E<16;E++)_[E]=S[2*E]+(S[2*E+1]<<8);_[15]&=32767}function Be(_,S,E){for(var p=0;p<16;p++)_[p]=S[p]+E[p]}function pt(_,S,E){for(var p=0;p<16;p++)_[p]=S[p]-E[p]}function te(_,S,E){var p,P,J=0,Q=0,me=0,Se=0,Je=0,Le=0,Dt=0,Ve=0,ht=0,lt=0,St=0,Mt=0,at=0,yt=0,gt=0,He=0,Qe=0,ze=0,je=0,Ze=0,M=0,R=0,N=0,z=0,U=0,j=0,ee=0,ae=0,pe=0,Me=0,Ae=0,O=E[0],ye=E[1],ke=E[2],tt=E[3],We=E[4],$e=E[5],ct=E[6],Re=E[7],At=E[8],st=E[9],Xt=E[10],It=E[11],un=E[12],rn=E[13],hn=E[14],dt=E[15];p=S[0],J+=p*O,Q+=p*ye,me+=p*ke,Se+=p*tt,Je+=p*We,Le+=p*$e,Dt+=p*ct,Ve+=p*Re,ht+=p*At,lt+=p*st,St+=p*Xt,Mt+=p*It,at+=p*un,yt+=p*rn,gt+=p*hn,He+=p*dt,p=S[1],Q+=p*O,me+=p*ye,Se+=p*ke,Je+=p*tt,Le+=p*We,Dt+=p*$e,Ve+=p*ct,ht+=p*Re,lt+=p*At,St+=p*st,Mt+=p*Xt,at+=p*It,yt+=p*un,gt+=p*rn,He+=p*hn,Qe+=p*dt,p=S[2],me+=p*O,Se+=p*ye,Je+=p*ke,Le+=p*tt,Dt+=p*We,Ve+=p*$e,ht+=p*ct,lt+=p*Re,St+=p*At,Mt+=p*st,at+=p*Xt,yt+=p*It,gt+=p*un,He+=p*rn,Qe+=p*hn,ze+=p*dt,p=S[3],Se+=p*O,Je+=p*ye,Le+=p*ke,Dt+=p*tt,Ve+=p*We,ht+=p*$e,lt+=p*ct,St+=p*Re,Mt+=p*At,at+=p*st,yt+=p*Xt,gt+=p*It,He+=p*un,Qe+=p*rn,ze+=p*hn,je+=p*dt,p=S[4],Je+=p*O,Le+=p*ye,Dt+=p*ke,Ve+=p*tt,ht+=p*We,lt+=p*$e,St+=p*ct,Mt+=p*Re,at+=p*At,yt+=p*st,gt+=p*Xt,He+=p*It,Qe+=p*un,ze+=p*rn,je+=p*hn,Ze+=p*dt,p=S[5],Le+=p*O,Dt+=p*ye,Ve+=p*ke,ht+=p*tt,lt+=p*We,St+=p*$e,Mt+=p*ct,at+=p*Re,yt+=p*At,gt+=p*st,He+=p*Xt,Qe+=p*It,ze+=p*un,je+=p*rn,Ze+=p*hn,M+=p*dt,p=S[6],Dt+=p*O,Ve+=p*ye,ht+=p*ke,lt+=p*tt,St+=p*We,Mt+=p*$e,at+=p*ct,yt+=p*Re,gt+=p*At,He+=p*st,Qe+=p*Xt,ze+=p*It,je+=p*un,Ze+=p*rn,M+=p*hn,R+=p*dt,p=S[7],Ve+=p*O,ht+=p*ye,lt+=p*ke,St+=p*tt,Mt+=p*We,at+=p*$e,yt+=p*ct,gt+=p*Re,He+=p*At,Qe+=p*st,ze+=p*Xt,je+=p*It,Ze+=p*un,M+=p*rn,R+=p*hn,N+=p*dt,p=S[8],ht+=p*O,lt+=p*ye,St+=p*ke,Mt+=p*tt,at+=p*We,yt+=p*$e,gt+=p*ct,He+=p*Re,Qe+=p*At,ze+=p*st,je+=p*Xt,Ze+=p*It,M+=p*un,R+=p*rn,N+=p*hn,z+=p*dt,p=S[9],lt+=p*O,St+=p*ye,Mt+=p*ke,at+=p*tt,yt+=p*We,gt+=p*$e,He+=p*ct,Qe+=p*Re,ze+=p*At,je+=p*st,Ze+=p*Xt,M+=p*It,R+=p*un,N+=p*rn,z+=p*hn,U+=p*dt,p=S[10],St+=p*O,Mt+=p*ye,at+=p*ke,yt+=p*tt,gt+=p*We,He+=p*$e,Qe+=p*ct,ze+=p*Re,je+=p*At,Ze+=p*st,M+=p*Xt,R+=p*It,N+=p*un,z+=p*rn,U+=p*hn,j+=p*dt,p=S[11],Mt+=p*O,at+=p*ye,yt+=p*ke,gt+=p*tt,He+=p*We,Qe+=p*$e,ze+=p*ct,je+=p*Re,Ze+=p*At,M+=p*st,R+=p*Xt,N+=p*It,z+=p*un,U+=p*rn,j+=p*hn,ee+=p*dt,p=S[12],at+=p*O,yt+=p*ye,gt+=p*ke,He+=p*tt,Qe+=p*We,ze+=p*$e,je+=p*ct,Ze+=p*Re,M+=p*At,R+=p*st,N+=p*Xt,z+=p*It,U+=p*un,j+=p*rn,ee+=p*hn,ae+=p*dt,p=S[13],yt+=p*O,gt+=p*ye,He+=p*ke,Qe+=p*tt,ze+=p*We,je+=p*$e,Ze+=p*ct,M+=p*Re,R+=p*At,N+=p*st,z+=p*Xt,U+=p*It,j+=p*un,ee+=p*rn,ae+=p*hn,pe+=p*dt,p=S[14],gt+=p*O,He+=p*ye,Qe+=p*ke,ze+=p*tt,je+=p*We,Ze+=p*$e,M+=p*ct,R+=p*Re,N+=p*At,z+=p*st,U+=p*Xt,j+=p*It,ee+=p*un,ae+=p*rn,pe+=p*hn,Me+=p*dt,p=S[15],He+=p*O,Qe+=p*ye,ze+=p*ke,je+=p*tt,Ze+=p*We,M+=p*$e,R+=p*ct,N+=p*Re,z+=p*At,U+=p*st,j+=p*Xt,ee+=p*It,ae+=p*un,pe+=p*rn,Me+=p*hn,Ae+=p*dt,J+=38*Qe,Q+=38*ze,me+=38*je,Se+=38*Ze,Je+=38*M,Le+=38*R,Dt+=38*N,Ve+=38*z,ht+=38*U,lt+=38*j,St+=38*ee,Mt+=38*ae,at+=38*pe,yt+=38*Me,gt+=38*Ae,P=1,p=J+P+65535,P=Math.floor(p/65536),J=p-P*65536,p=Q+P+65535,P=Math.floor(p/65536),Q=p-P*65536,p=me+P+65535,P=Math.floor(p/65536),me=p-P*65536,p=Se+P+65535,P=Math.floor(p/65536),Se=p-P*65536,p=Je+P+65535,P=Math.floor(p/65536),Je=p-P*65536,p=Le+P+65535,P=Math.floor(p/65536),Le=p-P*65536,p=Dt+P+65535,P=Math.floor(p/65536),Dt=p-P*65536,p=Ve+P+65535,P=Math.floor(p/65536),Ve=p-P*65536,p=ht+P+65535,P=Math.floor(p/65536),ht=p-P*65536,p=lt+P+65535,P=Math.floor(p/65536),lt=p-P*65536,p=St+P+65535,P=Math.floor(p/65536),St=p-P*65536,p=Mt+P+65535,P=Math.floor(p/65536),Mt=p-P*65536,p=at+P+65535,P=Math.floor(p/65536),at=p-P*65536,p=yt+P+65535,P=Math.floor(p/65536),yt=p-P*65536,p=gt+P+65535,P=Math.floor(p/65536),gt=p-P*65536,p=He+P+65535,P=Math.floor(p/65536),He=p-P*65536,J+=P-1+37*(P-1),P=1,p=J+P+65535,P=Math.floor(p/65536),J=p-P*65536,p=Q+P+65535,P=Math.floor(p/65536),Q=p-P*65536,p=me+P+65535,P=Math.floor(p/65536),me=p-P*65536,p=Se+P+65535,P=Math.floor(p/65536),Se=p-P*65536,p=Je+P+65535,P=Math.floor(p/65536),Je=p-P*65536,p=Le+P+65535,P=Math.floor(p/65536),Le=p-P*65536,p=Dt+P+65535,P=Math.floor(p/65536),Dt=p-P*65536,p=Ve+P+65535,P=Math.floor(p/65536),Ve=p-P*65536,p=ht+P+65535,P=Math.floor(p/65536),ht=p-P*65536,p=lt+P+65535,P=Math.floor(p/65536),lt=p-P*65536,p=St+P+65535,P=Math.floor(p/65536),St=p-P*65536,p=Mt+P+65535,P=Math.floor(p/65536),Mt=p-P*65536,p=at+P+65535,P=Math.floor(p/65536),at=p-P*65536,p=yt+P+65535,P=Math.floor(p/65536),yt=p-P*65536,p=gt+P+65535,P=Math.floor(p/65536),gt=p-P*65536,p=He+P+65535,P=Math.floor(p/65536),He=p-P*65536,J+=P-1+37*(P-1),_[0]=J,_[1]=Q,_[2]=me,_[3]=Se,_[4]=Je,_[5]=Le,_[6]=Dt,_[7]=Ve,_[8]=ht,_[9]=lt,_[10]=St,_[11]=Mt,_[12]=at,_[13]=yt,_[14]=gt,_[15]=He}function we(_,S){te(_,S,S)}function Xe(_,S){var E=e(),p;for(p=0;p<16;p++)E[p]=S[p];for(p=253;p>=0;p--)we(E,E),p!==2&&p!==4&&te(E,E,S);for(p=0;p<16;p++)_[p]=E[p]}function nt(_,S){var E=e(),p;for(p=0;p<16;p++)E[p]=S[p];for(p=250;p>=0;p--)we(E,E),p!==1&&te(E,E,S);for(p=0;p<16;p++)_[p]=E[p]}function De(_,S,E){var p=new Uint8Array(32),P=new Float64Array(80),J,Q,me=e(),Se=e(),Je=e(),Le=e(),Dt=e(),Ve=e();for(Q=0;Q<31;Q++)p[Q]=S[Q];for(p[31]=S[31]&127|64,p[0]&=248,Ue(P,E),Q=0;Q<16;Q++)Se[Q]=P[Q],Le[Q]=me[Q]=Je[Q]=0;for(me[0]=Le[0]=1,Q=254;Q>=0;--Q)J=p[Q>>>3]>>>(Q&7)&1,ie(me,Se,J),ie(Je,Le,J),Be(Dt,me,Je),pt(me,me,Je),Be(Je,Se,Le),pt(Se,Se,Le),we(Le,Dt),we(Ve,me),te(me,Je,me),te(Je,Se,Dt),Be(Dt,me,Je),pt(me,me,Je),we(Se,me),pt(Je,Le,Ve),te(me,Je,l),Be(me,me,Le),te(Je,Je,me),te(me,Le,Ve),te(Le,Se,P),we(Se,Dt),ie(me,Se,J),ie(Je,Le,J);for(Q=0;Q<16;Q++)P[Q+16]=me[Q],P[Q+32]=Je[Q],P[Q+48]=Se[Q],P[Q+64]=Le[Q];var ht=P.subarray(32),lt=P.subarray(16);return Xe(ht,ht),te(lt,lt,ht),he(_,lt),0}function _t(_,S){return De(_,S,s)}function pn(_,S){return t(S,32),_t(_,S)}function it(_,S,E){var p=new Uint8Array(32);return De(p,E,S),C(_,i,p,L)}var kt=X,tn=K;function Lt(_,S,E,p,P,J){var Q=new Uint8Array(32);return it(Q,P,J),kt(_,S,E,p,Q)}function In(_,S,E,p,P,J){var Q=new Uint8Array(32);return it(Q,P,J),tn(_,S,E,p,Q)}var sn=[1116352408,3609767458,1899447441,602891725,3049323471,3964484399,3921009573,2173295548,961987163,4081628472,1508970993,3053834265,2453635748,2937671579,2870763221,3664609560,3624381080,2734883394,310598401,1164996542,607225278,1323610764,1426881987,3590304994,1925078388,4068182383,2162078206,991336113,2614888103,633803317,3248222580,3479774868,3835390401,2666613458,4022224774,944711139,264347078,2341262773,604807628,2007800933,770255983,1495990901,1249150122,1856431235,1555081692,3175218132,1996064986,2198950837,2554220882,3999719339,2821834349,766784016,2952996808,2566594879,3210313671,3203337956,3336571891,1034457026,3584528711,2466948901,113926993,3758326383,338241895,168717936,666307205,1188179964,773529912,1546045734,1294757372,1522805485,1396182291,2643833823,1695183700,2343527390,1986661051,1014477480,2177026350,1206759142,2456956037,344077627,2730485921,1290863460,2820302411,3158454273,3259730800,3505952657,3345764771,106217008,3516065817,3606008344,3600352804,1432725776,4094571909,1467031594,275423344,851169720,430227734,3100823752,506948616,1363258195,659060556,3750685593,883997877,3785050280,958139571,3318307427,1322822218,3812723403,1537002063,2003034995,1747873779,3602036899,1955562222,1575990012,2024104815,1125592928,2227730452,2716904306,2361852424,442776044,2428436474,593698344,2756734187,3733110249,3204031479,2999351573,3329325298,3815920427,3391569614,3928383900,3515267271,566280711,3940187606,3454069534,4118630271,4000239992,116418474,1914138554,174292421,2731055270,289380356,3203993006,460393269,320620315,685471733,587496836,852142971,1086792851,1017036298,365543100,1126000580,2618297676,1288033470,3409855158,1501505948,4234509866,1607167915,987167468,1816402316,1246189591];function ei(_,S,E,p){for(var P=new Int32Array(16),J=new Int32Array(16),Q,me,Se,Je,Le,Dt,Ve,ht,lt,St,Mt,at,yt,gt,He,Qe,ze,je,Ze,M,R,N,z,U,j,ee,ae=_[0],pe=_[1],Me=_[2],Ae=_[3],O=_[4],ye=_[5],ke=_[6],tt=_[7],We=S[0],$e=S[1],ct=S[2],Re=S[3],At=S[4],st=S[5],Xt=S[6],It=S[7],un=0;p>=128;){for(Ze=0;Ze<16;Ze++)M=8*Ze+un,P[Ze]=E[M+0]<<24|E[M+1]<<16|E[M+2]<<8|E[M+3],J[Ze]=E[M+4]<<24|E[M+5]<<16|E[M+6]<<8|E[M+7];for(Ze=0;Ze<80;Ze++)if(Q=ae,me=pe,Se=Me,Je=Ae,Le=O,Dt=ye,Ve=ke,ht=tt,lt=We,St=$e,Mt=ct,at=Re,yt=At,gt=st,He=Xt,Qe=It,R=tt,N=It,z=N&65535,U=N>>>16,j=R&65535,ee=R>>>16,R=(O>>>14|At<<18)^(O>>>18|At<<14)^(At>>>9|O<<23),N=(At>>>14|O<<18)^(At>>>18|O<<14)^(O>>>9|At<<23),z+=N&65535,U+=N>>>16,j+=R&65535,ee+=R>>>16,R=O&ye^~O&ke,N=At&st^~At&Xt,z+=N&65535,U+=N>>>16,j+=R&65535,ee+=R>>>16,R=sn[Ze*2],N=sn[Ze*2+1],z+=N&65535,U+=N>>>16,j+=R&65535,ee+=R>>>16,R=P[Ze%16],N=J[Ze%16],z+=N&65535,U+=N>>>16,j+=R&65535,ee+=R>>>16,U+=z>>>16,j+=U>>>16,ee+=j>>>16,ze=j&65535|ee<<16,je=z&65535|U<<16,R=ze,N=je,z=N&65535,U=N>>>16,j=R&65535,ee=R>>>16,R=(ae>>>28|We<<4)^(We>>>2|ae<<30)^(We>>>7|ae<<25),N=(We>>>28|ae<<4)^(ae>>>2|We<<30)^(ae>>>7|We<<25),z+=N&65535,U+=N>>>16,j+=R&65535,ee+=R>>>16,R=ae&pe^ae&Me^pe&Me,N=We&$e^We&ct^$e&ct,z+=N&65535,U+=N>>>16,j+=R&65535,ee+=R>>>16,U+=z>>>16,j+=U>>>16,ee+=j>>>16,ht=j&65535|ee<<16,Qe=z&65535|U<<16,R=Je,N=at,z=N&65535,U=N>>>16,j=R&65535,ee=R>>>16,R=ze,N=je,z+=N&65535,U+=N>>>16,j+=R&65535,ee+=R>>>16,U+=z>>>16,j+=U>>>16,ee+=j>>>16,Je=j&65535|ee<<16,at=z&65535|U<<16,pe=Q,Me=me,Ae=Se,O=Je,ye=Le,ke=Dt,tt=Ve,ae=ht,$e=lt,ct=St,Re=Mt,At=at,st=yt,Xt=gt,It=He,We=Qe,Ze%16===15)for(M=0;M<16;M++)R=P[M],N=J[M],z=N&65535,U=N>>>16,j=R&65535,ee=R>>>16,R=P[(M+9)%16],N=J[(M+9)%16],z+=N&65535,U+=N>>>16,j+=R&65535,ee+=R>>>16,ze=P[(M+1)%16],je=J[(M+1)%16],R=(ze>>>1|je<<31)^(ze>>>8|je<<24)^ze>>>7,N=(je>>>1|ze<<31)^(je>>>8|ze<<24)^(je>>>7|ze<<25),z+=N&65535,U+=N>>>16,j+=R&65535,ee+=R>>>16,ze=P[(M+14)%16],je=J[(M+14)%16],R=(ze>>>19|je<<13)^(je>>>29|ze<<3)^ze>>>6,N=(je>>>19|ze<<13)^(ze>>>29|je<<3)^(je>>>6|ze<<26),z+=N&65535,U+=N>>>16,j+=R&65535,ee+=R>>>16,U+=z>>>16,j+=U>>>16,ee+=j>>>16,P[M]=j&65535|ee<<16,J[M]=z&65535|U<<16;R=ae,N=We,z=N&65535,U=N>>>16,j=R&65535,ee=R>>>16,R=_[0],N=S[0],z+=N&65535,U+=N>>>16,j+=R&65535,ee+=R>>>16,U+=z>>>16,j+=U>>>16,ee+=j>>>16,_[0]=ae=j&65535|ee<<16,S[0]=We=z&65535|U<<16,R=pe,N=$e,z=N&65535,U=N>>>16,j=R&65535,ee=R>>>16,R=_[1],N=S[1],z+=N&65535,U+=N>>>16,j+=R&65535,ee+=R>>>16,U+=z>>>16,j+=U>>>16,ee+=j>>>16,_[1]=pe=j&65535|ee<<16,S[1]=$e=z&65535|U<<16,R=Me,N=ct,z=N&65535,U=N>>>16,j=R&65535,ee=R>>>16,R=_[2],N=S[2],z+=N&65535,U+=N>>>16,j+=R&65535,ee+=R>>>16,U+=z>>>16,j+=U>>>16,ee+=j>>>16,_[2]=Me=j&65535|ee<<16,S[2]=ct=z&65535|U<<16,R=Ae,N=Re,z=N&65535,U=N>>>16,j=R&65535,ee=R>>>16,R=_[3],N=S[3],z+=N&65535,U+=N>>>16,j+=R&65535,ee+=R>>>16,U+=z>>>16,j+=U>>>16,ee+=j>>>16,_[3]=Ae=j&65535|ee<<16,S[3]=Re=z&65535|U<<16,R=O,N=At,z=N&65535,U=N>>>16,j=R&65535,ee=R>>>16,R=_[4],N=S[4],z+=N&65535,U+=N>>>16,j+=R&65535,ee+=R>>>16,U+=z>>>16,j+=U>>>16,ee+=j>>>16,_[4]=O=j&65535|ee<<16,S[4]=At=z&65535|U<<16,R=ye,N=st,z=N&65535,U=N>>>16,j=R&65535,ee=R>>>16,R=_[5],N=S[5],z+=N&65535,U+=N>>>16,j+=R&65535,ee+=R>>>16,U+=z>>>16,j+=U>>>16,ee+=j>>>16,_[5]=ye=j&65535|ee<<16,S[5]=st=z&65535|U<<16,R=ke,N=Xt,z=N&65535,U=N>>>16,j=R&65535,ee=R>>>16,R=_[6],N=S[6],z+=N&65535,U+=N>>>16,j+=R&65535,ee+=R>>>16,U+=z>>>16,j+=U>>>16,ee+=j>>>16,_[6]=ke=j&65535|ee<<16,S[6]=Xt=z&65535|U<<16,R=tt,N=It,z=N&65535,U=N>>>16,j=R&65535,ee=R>>>16,R=_[7],N=S[7],z+=N&65535,U+=N>>>16,j+=R&65535,ee+=R>>>16,U+=z>>>16,j+=U>>>16,ee+=j>>>16,_[7]=tt=j&65535|ee<<16,S[7]=It=z&65535|U<<16,un+=128,p-=128}return p}function Gt(_,S,E){var p=new Int32Array(8),P=new Int32Array(8),J=new Uint8Array(256),Q,me=E;for(p[0]=1779033703,p[1]=3144134277,p[2]=1013904242,p[3]=2773480762,p[4]=1359893119,p[5]=2600822924,p[6]=528734635,p[7]=1541459225,P[0]=4089235720,P[1]=2227873595,P[2]=4271175723,P[3]=1595750129,P[4]=2917565137,P[5]=725511199,P[6]=4215389547,P[7]=327033209,ei(p,P,S,E),E%=128,Q=0;Q<E;Q++)J[Q]=S[me-E+Q];for(J[E]=128,E=256-128*(E<112?1:0),J[E-9]=0,g(J,E-8,me/536870912|0,me<<3),ei(p,P,J,E),Q=0;Q<8;Q++)g(_,8*Q,p[Q],P[Q]);return 0}function jn(_,S){var E=e(),p=e(),P=e(),J=e(),Q=e(),me=e(),Se=e(),Je=e(),Le=e();pt(E,_[1],_[0]),pt(Le,S[1],S[0]),te(E,E,Le),Be(p,_[0],_[1]),Be(Le,S[0],S[1]),te(p,p,Le),te(P,_[3],S[3]),te(P,P,c),te(J,_[2],S[2]),Be(J,J,J),pt(Q,p,E),pt(me,J,P),Be(Se,J,P),Be(Je,p,E),te(_[0],Q,me),te(_[1],Je,Se),te(_[2],Se,me),te(_[3],Q,Je)}function Fn(_,S,E){var p;for(p=0;p<4;p++)ie(_[p],S[p],E)}function Wn(_,S){var E=e(),p=e(),P=e();Xe(P,S[2]),te(E,S[0],P),te(p,S[1],P),he(_,p),_[31]^=ge(E)<<7}function qn(_,S,E){var p,P;for(ne(_[0],r),ne(_[1],a),ne(_[2],a),ne(_[3],r),P=255;P>=0;--P)p=E[P/8|0]>>(P&7)&1,Fn(_,S,p),jn(S,_),jn(_,_),Fn(_,S,p)}function Xn(_,S){var E=[e(),e(),e(),e()];ne(E[0],u),ne(E[1],f),ne(E[2],a),te(E[3],u,f),qn(_,E,S)}function Y(_,S,E){var p=new Uint8Array(64),P=[e(),e(),e(),e()],J;for(E||t(S,32),Gt(p,S,32),p[0]&=248,p[31]&=127,p[31]|=64,Xn(P,p),Wn(_,P),J=0;J<32;J++)S[J+32]=_[J];return 0}var Yn=new Float64Array([237,211,245,92,26,99,18,88,214,156,247,162,222,249,222,20,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,16]);function qt(_,S){var E,p,P,J;for(p=63;p>=32;--p){for(E=0,P=p-32,J=p-12;P<J;++P)S[P]+=E-16*S[p]*Yn[P-(p-32)],E=Math.floor((S[P]+128)/256),S[P]-=E*256;S[P]+=E,S[p]=0}for(E=0,P=0;P<32;P++)S[P]+=E-(S[31]>>4)*Yn[P],E=S[P]>>8,S[P]&=255;for(P=0;P<32;P++)S[P]-=E*Yn[P];for(p=0;p<32;p++)S[p+1]+=S[p]>>8,_[p]=S[p]&255}function Zt(_){var S=new Float64Array(64),E;for(E=0;E<64;E++)S[E]=_[E];for(E=0;E<64;E++)_[E]=0;qt(_,S)}function Ie(_,S,E,p){var P=new Uint8Array(64),J=new Uint8Array(64),Q=new Uint8Array(64),me,Se,Je=new Float64Array(64),Le=[e(),e(),e(),e()];Gt(P,p,32),P[0]&=248,P[31]&=127,P[31]|=64;var Dt=E+64;for(me=0;me<E;me++)_[64+me]=S[me];for(me=0;me<32;me++)_[32+me]=P[32+me];for(Gt(Q,_.subarray(32),E+32),Zt(Q),Xn(Le,Q),Wn(_,Le),me=32;me<64;me++)_[me]=p[me];for(Gt(J,_,E+64),Zt(J),me=0;me<64;me++)Je[me]=0;for(me=0;me<32;me++)Je[me]=Q[me];for(me=0;me<32;me++)for(Se=0;Se<32;Se++)Je[me+Se]+=J[me]*P[Se];return qt(_.subarray(32),Je),Dt}function Sn(_,S){var E=e(),p=e(),P=e(),J=e(),Q=e(),me=e(),Se=e();return ne(_[2],a),Ue(_[1],S),we(P,_[1]),te(J,P,o),pt(P,P,_[2]),Be(J,_[2],J),we(Q,J),we(me,Q),te(Se,me,Q),te(E,Se,P),te(E,E,J),nt(E,E),te(E,E,P),te(E,E,J),te(E,E,J),te(_[0],E,J),we(p,_[0]),te(p,p,J),re(p,P)&&te(_[0],_[0],d),we(p,_[0]),te(p,p,J),re(p,P)?-1:(ge(_[0])===S[31]>>7&&pt(_[0],r,_[0]),te(_[3],_[0],_[1]),0)}function rt(_,S,E,p){var P,J=new Uint8Array(32),Q=new Uint8Array(64),me=[e(),e(),e(),e()],Se=[e(),e(),e(),e()];if(E<64||Sn(Se,p))return-1;for(P=0;P<E;P++)_[P]=S[P];for(P=0;P<32;P++)_[P+32]=p[P];if(Gt(Q,_,E),Zt(Q),qn(me,Se,Q),Xn(Se,S.subarray(32)),jn(me,Se),Wn(J,me),E-=64,x(S,0,J,0)){for(P=0;P<E;P++)_[P]=0;return-1}for(P=0;P<E;P++)_[P]=S[P+64];return E}var mt=32,D=24,w=32,$=16,ve=32,ue=32,Ee=32,Ce=32,oe=32,le=D,Fe=w,Ye=$,k=64,se=32,xe=64,be=32,Pe=64;n.lowlevel={crypto_core_hsalsa20:C,crypto_stream_xor:V,crypto_stream:F,crypto_stream_salsa20_xor:T,crypto_stream_salsa20:y,crypto_onetimeauth:q,crypto_onetimeauth_verify:Z,crypto_verify_16:b,crypto_verify_32:x,crypto_secretbox:X,crypto_secretbox_open:K,crypto_scalarmult:De,crypto_scalarmult_base:_t,crypto_box_beforenm:it,crypto_box_afternm:kt,crypto_box:Lt,crypto_box_open:In,crypto_box_keypair:pn,crypto_hash:Gt,crypto_sign:Ie,crypto_sign_keypair:Y,crypto_sign_open:rt,crypto_secretbox_KEYBYTES:mt,crypto_secretbox_NONCEBYTES:D,crypto_secretbox_ZEROBYTES:w,crypto_secretbox_BOXZEROBYTES:$,crypto_scalarmult_BYTES:ve,crypto_scalarmult_SCALARBYTES:ue,crypto_box_PUBLICKEYBYTES:Ee,crypto_box_SECRETKEYBYTES:Ce,crypto_box_BEFORENMBYTES:oe,crypto_box_NONCEBYTES:le,crypto_box_ZEROBYTES:Fe,crypto_box_BOXZEROBYTES:Ye,crypto_sign_BYTES:k,crypto_sign_PUBLICKEYBYTES:se,crypto_sign_SECRETKEYBYTES:xe,crypto_sign_SEEDBYTES:be,crypto_hash_BYTES:Pe,gf:e,D:o,L:Yn,pack25519:he,unpack25519:Ue,M:te,A:Be,S:we,Z:pt,pow2523:nt,add:jn,set25519:ne,modL:qt,scalarmult:qn,scalarbase:Xn};function Ne(_,S){if(_.length!==mt)throw new Error("bad key size");if(S.length!==D)throw new Error("bad nonce size")}function ot(_,S){if(_.length!==Ee)throw new Error("bad public key size");if(S.length!==Ce)throw new Error("bad secret key size")}function fe(){for(var _=0;_<arguments.length;_++)if(!(arguments[_]instanceof Uint8Array))throw new TypeError("unexpected type, use Uint8Array")}function Tt(_){for(var S=0;S<_.length;S++)_[S]=0}n.randomBytes=function(_){var S=new Uint8Array(_);return t(S,_),S},n.secretbox=function(_,S,E){fe(_,S,E),Ne(E,S);for(var p=new Uint8Array(w+_.length),P=new Uint8Array(p.length),J=0;J<_.length;J++)p[J+w]=_[J];return X(P,p,p.length,S,E),P.subarray($)},n.secretbox.open=function(_,S,E){fe(_,S,E),Ne(E,S);for(var p=new Uint8Array($+_.length),P=new Uint8Array(p.length),J=0;J<_.length;J++)p[J+$]=_[J];return p.length<32||K(P,p,p.length,S,E)!==0?null:P.subarray(w)},n.secretbox.keyLength=mt,n.secretbox.nonceLength=D,n.secretbox.overheadLength=$,n.scalarMult=function(_,S){if(fe(_,S),_.length!==ue)throw new Error("bad n size");if(S.length!==ve)throw new Error("bad p size");var E=new Uint8Array(ve);return De(E,_,S),E},n.scalarMult.base=function(_){if(fe(_),_.length!==ue)throw new Error("bad n size");var S=new Uint8Array(ve);return _t(S,_),S},n.scalarMult.scalarLength=ue,n.scalarMult.groupElementLength=ve,n.box=function(_,S,E,p){var P=n.box.before(E,p);return n.secretbox(_,S,P)},n.box.before=function(_,S){fe(_,S),ot(_,S);var E=new Uint8Array(oe);return it(E,_,S),E},n.box.after=n.secretbox,n.box.open=function(_,S,E,p){var P=n.box.before(E,p);return n.secretbox.open(_,S,P)},n.box.open.after=n.secretbox.open,n.box.keyPair=function(){var _=new Uint8Array(Ee),S=new Uint8Array(Ce);return pn(_,S),{publicKey:_,secretKey:S}},n.box.keyPair.fromSecretKey=function(_){if(fe(_),_.length!==Ce)throw new Error("bad secret key size");var S=new Uint8Array(Ee);return _t(S,_),{publicKey:S,secretKey:new Uint8Array(_)}},n.box.publicKeyLength=Ee,n.box.secretKeyLength=Ce,n.box.sharedKeyLength=oe,n.box.nonceLength=le,n.box.overheadLength=n.secretbox.overheadLength,n.sign=function(_,S){if(fe(_,S),S.length!==xe)throw new Error("bad secret key size");var E=new Uint8Array(k+_.length);return Ie(E,_,_.length,S),E},n.sign.open=function(_,S){if(fe(_,S),S.length!==se)throw new Error("bad public key size");var E=new Uint8Array(_.length),p=rt(E,_,_.length,S);if(p<0)return null;for(var P=new Uint8Array(p),J=0;J<P.length;J++)P[J]=E[J];return P},n.sign.detached=function(_,S){for(var E=n.sign(_,S),p=new Uint8Array(k),P=0;P<p.length;P++)p[P]=E[P];return p},n.sign.detached.verify=function(_,S,E){if(fe(_,S,E),S.length!==k)throw new Error("bad signature size");if(E.length!==se)throw new Error("bad public key size");var p=new Uint8Array(k+_.length),P=new Uint8Array(k+_.length),J;for(J=0;J<k;J++)p[J]=S[J];for(J=0;J<_.length;J++)p[J+k]=_[J];return rt(P,p,p.length,E)>=0},n.sign.keyPair=function(){var _=new Uint8Array(se),S=new Uint8Array(xe);return Y(_,S),{publicKey:_,secretKey:S}},n.sign.keyPair.fromSecretKey=function(_){if(fe(_),_.length!==xe)throw new Error("bad secret key size");for(var S=new Uint8Array(se),E=0;E<S.length;E++)S[E]=_[32+E];return{publicKey:S,secretKey:new Uint8Array(_)}},n.sign.keyPair.fromSeed=function(_){if(fe(_),_.length!==be)throw new Error("bad seed size");for(var S=new Uint8Array(se),E=new Uint8Array(xe),p=0;p<32;p++)E[p]=_[p];return Y(S,E,!0),{publicKey:S,secretKey:E}},n.sign.publicKeyLength=se,n.sign.secretKeyLength=xe,n.sign.seedLength=be,n.sign.signatureLength=k,n.hash=function(_){fe(_);var S=new Uint8Array(Pe);return Gt(S,_,_.length),S},n.hash.hashLength=Pe,n.verify=function(_,S){return fe(_,S),_.length===0||S.length===0||_.length!==S.length?!1:m(_,0,S,0,_.length)===0},n.setPRNG=function(_){t=_},(function(){var _=typeof self<"u"?self.crypto||self.msCrypto:null;if(_&&_.getRandomValues){var S=65536;n.setPRNG(function(E,p){var P,J=new Uint8Array(p);for(P=0;P<p;P+=S)_.getRandomValues(J.subarray(P,P+Math.min(p-P,S)));for(P=0;P<p;P++)E[P]=J[P];Tt(J)})}else typeof pp<"u"&&(_=Y0(),_&&_.randomBytes&&n.setPRNG(function(E,p){var P,J=_.randomBytes(p);for(P=0;P<p;P++)E[P]=J[P];Tt(J)}))})()})(typeof sh<"u"&&sh.exports?sh.exports:self.nacl=self.nacl||{})});var gp={"Flor solar":"Sunflower","da savia":"gives sap"," de savia por segundo":" sap per second",Nido:"Nest","cría bichos":"breeds critters","un bicho cada ":"a critter every "," s, hasta ":" s, up to ",Espino:"Thornbush",dispara:"shoots","saca ":"takes out "," bichos por segundo al que pasa cerca":" critters per second from anyone nearby","Roble escudo":"Shield Oak",aguanta:"holds the line","da +":"gives +","% de defensa a los claros vecinos":"% defense to neighboring glades","Hongo nodriza":"Nurse Mushroom","cría al lado":"breeds next door","cría acá y en cada claro vecino, hasta ":"breeds here and in each neighboring glade, up to "," bichos":" critters","Helecho escarcha":"Frost Fern",frena:"slows down","los enemigos cercanos van ":"nearby enemies move ","% más lento":"% slower",Lanzasemillas:"Seed Launcher",bombardea:"bombards","cada 6 s saca ":"every 6 s takes out "," bichos de un claro enemigo a distancia":" critters from a distant enemy glade","Liana veloz":"Swift Vine",acelera:"speeds up","la tropa que sale de acá va ":"troops leaving from here move ","% más rápido":"% faster","Flor de magma":"Magma Flower",quema:"burns","quema ":"burns "," por segundo a quien ataque acá o al lado":" per second on anyone attacking here or next door","Loto dorado":"Golden Lotus","mucha savia":"lots of sap"," de savia por segundo, pero se defiende mal":" sap per second, but defends poorly",Carnívora:"Flytrap",devora:"devours","cada 7 s se come ":"every 7 s eats "," enemigos de un bocado":" enemies in one bite","Cactus bomba":"Bomb Cactus",explota:"explodes","si la toman, explota y mata ":"if captured, explodes and kills ","Diente de león":"Dandelion","cada ":"every "," s saca ":" s takes out "," de un claro vecino, y si queda vacío es tuyo":" from a neighboring glade, and if it empties, it is yours",Prisma:"Prism",potencia:"boosts","las plantas vecinas rinden ":"neighboring plants yield ","% más":"% more","Árbol madre":"Mother Tree","savia y bichos":"sap and critters"," de savia y cría, hasta ":" sap and breeds, up to ","Raíces hondas":"Deep roots","Empezás cada batalla con ":"You start every battle with "," de savia extra":" extra sap","Savia espesa":"Thick sap","Entra ":"You get ","% más de savia":"% more sap","Crías sanas":"Healthy broods","Tus bichos nacen ":"Your critters are born ","Corteza dura":"Tough bark","Tus plantas tienen ":"Your plants have ","% más de vida":"% more health",Colmillos:"Fangs","Tus bichos pegan ":"Your critters hit ","% más fuerte":"% harder",Común:"Basic","parejo en todo":"balanced at everything",Blindado:"Armored","aguanta mucho, camina lento":"very tough, walks slowly",Veloz:"Fast","llega antes, aguanta menos":"gets there first, less tough",Escupidor:"Spitter","pega fuerte, es frágil":"hits hard, is fragile",Taladro:"Driller","rompe plantas y muros":"breaks plants and walls",Sanador:"Healer","cura a su grupo en la pelea":"heals its group in a fight",Tierra:"Earth","Sin sorpresas: ideal para aprender.":"No surprises: ideal for learning.",Musgo:"Moss",Pradera:"Meadow",Arcilla:"Clay",Raíz:"Root",Lluvia:"Rain","Cuando llueve, la savia rinde 40% más y todos caminan más lento.":"When it rains, sap yields 40% more and everyone walks slower.",Llovizna:"Drizzle",Charco:"Puddle",Aguacero:"Downpour",Diluvio:"Deluge",Fuego:"Fire","Se prenden claros. Sacá la tropa cuando veas el aviso.":"Glades catch fire. Move your troops out when you see the warning.",Chispa:"Spark",Brasa:"Ember",Hoguera:"Bonfire",Incendio:"Blaze",Hielo:"Ice","Algunos claros se congelan: ni crían ni dejan salir tropa.":"Some glades freeze: they stop breeding and troops can't leave.",Escarcha:"Frost",Nevada:"Snowfall",Glaciar:"Glacier",Ventisca:"Blizzard",Rayo:"Lightning","Caen rayos que matan media tropa. El aviso dura poco.":"Lightning kills half the troops it hits. The warning is short.",Nubarrón:"Storm Cloud",Relámpago:"Flash",Trueno:"Thunder",Tormenta:"Storm",Arena:"Sand","La tormenta de arena frena la tropa y ciega a los espinos.":"Sandstorms slow troops and blind Thornbushes.",Duna:"Dune",Espejismo:"Mirage",Oasis:"Oasis",Simún:"Simoom",Lava:"Lava","La lava brota en los claros y quema a quien esté ahí.":"Lava erupts in glades and burns whoever is there.",Fumarola:"Fumarole",Basalto:"Basalt",Cráter:"Crater",Erupción:"Eruption",Esporas:"Spores","Nubes tóxicas frenan las crías y enferman la tropa.":"Toxic clouds slow breeding and sicken troops.",Ciénaga:"Swamp",Moho:"Mold",Bruma:"Mist",Pantano:"Marsh",Meteoritos:"Meteorites","Un meteorito mata casi toda la tropa y baja un nivel la planta.":"A meteorite kills almost all the troops and lowers the plant one level.",Cometa:"Comet",Impacto:"Impact",Enjambre:"Swarm",Cinturón:"Belt",Viento:"Wind","Con las ráfagas todos corren 70% más: atacá y defendé rápido.":"During gusts everyone runs 70% faster: attack and defend quickly.",Brisa:"Breeze",Ráfaga:"Gust",Vendaval:"Gale",Ciclón:"Cyclone",Cristal:"Crystal","La luz rebota: todo lo que dispara llega 40% más lejos.":"Light bounces: everything that shoots reaches 40% farther.",Cuarzo:"Quartz",Amatista:"Amethyst",Geoda:"Geode",Espectro:"Spectrum",Eclipse:"Eclipse","Durante el eclipse casi no hay savia, pero se cría 70% más.":"During an eclipse there is almost no sap, but breeding is 70% faster.",Penumbra:"Penumbra",Ocaso:"Sunset",Umbra:"Umbra",Medianoche:"Midnight","Origen del Óxido":"Origin of the Rust","Rayos, meteoritos y eclipses, todo junto.":"Lightning, meteorites and eclipses, all at once.",Ceniza:"Ash",Núcleo:"Core","Tomá el Corazón de Óxido":"Capture the Rust Heart","Llegá a tener {v} claros":"Hold {v} glades","Tomá el claro dorado y aguantalo {v} segundos":"Capture the golden glade and hold it for {v} seconds","Aguantá {m} sin perder tu Corazón":"Survive {m} without losing your Heart","Tomá el Corazón de Óxido sin plantar Nidos":"Capture the Rust Heart without planting Nests","Derrotá al jefe: {j}":"Defeat the boss: {j}","Escarabajo Herrumbre":"Rust Beetle","Pisa fuerte: los claros vecinos pierden parte de la tropa.":"It stomps hard: neighboring glades lose part of their troops.","Reina Colmena":"Hive Queen","Pare bichos y los manda a tus claros.":"Spawns critters and sends them to your glades.","Gusano Taladro":"Drill Worm","Se entierra y aparece en tu frontera.":"Burrows and pops up at your border.","Araña de Cristal":"Crystal Spider","Teje telarañas que congelan tus claros.":"Spins webs that freeze your glades.","Coloso del Núcleo":"Core Colossus","Usa los golpes de todos los demás jefes.":"Uses every other boss's attack.","Lluvia de savia":"Sap shower","Entra 80% más de savia para los dos.":"Both sides get 80% more sap.",Sequía:"Drought","Entra 40% menos de savia, pero los dos arrancan con 140.":"Both sides get 40% less sap, but start with 140.","Todos corren":"Everybody runs","La tropa camina 60% más rápido.":"Troops walk 60% faster.","Sin infancia":"No childhood","Los dos arrancan en la etapa 2.":"Both sides start at stage 2.","Plantas de papel":"Paper plants","Todas las plantas tienen la mitad de vida.":"All plants have half their health.","Cielo enojado":"Angry sky","Caen rayos, lava, hielo y meteoritos sin parar.":"Nonstop lightning, lava, ice and meteorites.",Superpoblación:"Overpopulation","Los bichos nacen 60% más rápido.":"Critters are born 60% faster.","Visita del jefe":"The boss drops by","Un jefe camina por el planeta. Derrotalo para ganar.":"A boss walks around the planet. Defeat it to win.",Fácil:"Easy",Normal:"Normal",Difícil:"Hard",Caparazón:"Shell","+30% de vida para tus bichos":"+30% health for your critters",Alas:"Wings","Tus bichos se mueven 50% más rápido":"Your critters move 50% faster",Cosecha:"Harvest","+35% de savia en todo el planeta":"+35% sap across the planet","Espinas vivas":"Living thorns","Tus espinos pegan el doble":"Your Thornbushes hit twice as hard",Marea:"Tide","Tus nidos crían 50% más rápido":"Your Nests breed 50% faster",Titanes:"Titans","+40% de ataque: bichos gigantes":"+40% attack: giant critters",Tutorial:"Tutorial","Versión ":"Version ","Desafío del día":"Daily challenge",Ganar:"Win","Derrotar al jefe":"Defeat the boss","Ganar en menos de ":"Win in under ","Terminar con ":"Finish with "," claros o más":" glades or more","Perder 1 claro como mucho":"Lose 1 glade at most","Perder ":"Lose "," claros como mucho":" glades at most",Corazón:"Heart","Corazón de Óxido":"Rust Heart","Pozo de Óxido":"Rust Well","Criadero de Óxido":"Rust Hatchery","Garfio de Óxido":"Rust Hook","Se prende fuego un claro tuyo":"One of your glades is catching fire","Se te va a congelar un claro":"One of your glades is about to freeze","Va a caer un rayo en un claro tuyo":"Lightning is about to hit your glade","Va a brotar lava en un claro tuyo":"Lava is about to erupt in your glade","Una nube tóxica va a un claro tuyo":"A toxic cloud is heading for your glade","Cae un meteorito en un claro tuyo":"A meteorite is falling on your glade","Llueve: 40% más savia, tropa más lenta":"Rain: 40% more sap, slower troops","Tormenta de arena: tropa lenta, espinos ciegos":"Sandstorm: slow troops, blind Thornbushes","Ráfagas: todos corren 70% más":"Gusts: everyone runs 70% faster","Eclipse: poca savia, 70% más crías":"Eclipse: little sap, 70% more breeding","En llamas":"On fire",Congelado:"Frozen","Nube tóxica":"Toxic cloud",Vida:"Health",Ataque:"Attack",Defensa:"Defense",Curación:"Healing",Claro:"Glade","Cada círculo del planeta es un claro. Los verdes son tuyos, los grises son salvajes y los naranjas son del Óxido.":"Each circle on the planet is a glade. Green ones are yours, gray ones are wild and orange ones belong to the Rust.","Tocá el claro verde vacío que señala la flecha.":"Tap the empty green glade the arrow points to.",Savia:"Sap","La savia es tu moneda: con ella plantás y mejorás. Está arriba a la izquierda. La Flor solar te da más.":"Sap is your currency: you use it to plant and upgrade. It's at the top left. Sunflowers give you more.","Plantá una Flor solar en un claro vacío.":"Plant a Sunflower in an empty glade.",Bichos:"Critters","Los bichos son tu tropa: defienden y atacan. El número de cada claro es cuántos hay. Nacen en los Nidos.":"Critters are your troops: they defend and attack. The number on each glade is how many there are. They are born in Nests.","Plantá un Nido en el otro claro vacío.":"Plant a Nest in the other empty glade.",Clases:"Types","Hay seis clases de bichos: el blindado aguanta, el veloz llega antes, el taladro rompe muros. Cada Nido cría una.":"There are six types of critters: armored ones are tough, fast ones arrive first, drillers break walls. Each Nest breeds one type.",Atacar:"Attack","Para crecer, tomá claros vecinos. El panel te dice antes si ganás, si está parejo o si perdés.":"To grow, capture neighboring glades. The panel tells you beforehand if you win, if it's even or if you lose.","Tocá el claro gris que señala la flecha y atacalo.":"Tap the gray glade the arrow points to and attack it.",Rasgos:"Traits","Cada planta tiene vida, ataque, defensa y curación. Al mejorarla suben. Si no te sirve más, vendela por la mitad.":"Each plant has health, attack, defense and healing. They go up when you upgrade it. If you no longer need it, sell it for half.","Tocá la Flor solar para ver sus rasgos.":"Tap the Sunflower to see its traits.",Etapa:"Stage","Evolucionar te pasa de etapa: tus bichos pegan y aguantan más, y se abren mejoras. Además elegís una mutación.":"Evolving takes you to the next stage: your critters hit harder and last longer, and upgrades unlock. You also pick a mutation.",'Tocá el botón amarillo "Evolucionar" de arriba.':'Tap the yellow "Evolve" button at the top.',"Es tu planta principal: si cae, perdés. Podés rodearlo con un muro y sumarle torres que disparan.":"It's your main plant: if it falls, you lose. You can surround it with a wall and add towers that shoot.","Tocá tu Corazón y hacé un muro.":"Tap your Heart and build a wall.",Reunir:"Gather","Reunir junta en un claro los bichos libres de todos los demás. También podés mandar solo la mitad.":"Gathering brings the free critters from all your other glades into one. You can also send just half.",'Tocá un claro tuyo de la frontera y usá "Reunir".':'Tap one of your border glades and use "Gather".',"Ganás cuando tomás el Corazón de Óxido. Avanzá claro por claro y llegá con mucha tropa.":"You win by capturing the Rust Heart. Advance glade by glade and arrive with plenty of troops.","Tomá el Corazón de Óxido. Ya podés jugar solo.":"Capture the Rust Heart. You're ready to play on your own.",'<p class="nota2">Tutorial, ':'<p class="nota2">Tutorial, '," de ":" of ",Entendido:"Got it","Salir del tutorial":"Leave the tutorial","Cada círculo del planeta. Verde es tuyo, azul de tu aliado, gris salvaje y naranja del Óxido o de tu rival. En cada claro entra una planta.":"Each circle on the planet. Green is yours, blue is your ally's, gray is wild and orange is the Rust's or your rival's. Each glade fits one plant.","La planta principal de cada bando. Quien pierde el suyo pierde la batalla. Siempre guarda una parte de su tropa.":"Each side's main plant. Whoever loses theirs loses the battle. It always keeps some troops back.",Óxido:"Rust","Tu enemigo: oxida el planeta y maneja sus claros con la inteligencia del juego.":"Your enemy: it rusts the planet and runs its glades with the game's AI.","La moneda. Sirve para plantar, mejorar, evolucionar y construir. El número verde es cuánta entra por segundo.":"The currency. Used to plant, upgrade, evolve and build. The green number is how much comes in per second.","La tropa. El número de cada claro dice cuántos hay ahí. Defienden donde están y atacan los claros vecinos.":"Your troops. The number on each glade says how many are there. They defend where they stand and attack neighboring glades.","Clase de bicho":"Critter type"," La elegís en cada Nido, Corazón, Hongo nodriza y Árbol madre.":" You choose it in each Nest, Heart, Nurse Mushroom and Mother Tree.","Lo que resiste una planta cuando se quedó sin bichos que la defiendan.":"How much a plant can take once it has no critters left to defend it.","Cuántos bichos por segundo le saca una planta a quien la sitia.":"How many critters per second a plant takes from whoever besieges it.","Cuánto menos daño recibe la planta y su tropa.":"How much less damage the plant and its troops take.","Cuánta vida recupera por segundo. También ayuda a las plantas vecinas.":"How much health it recovers per second. It also helps neighboring plants.",Nivel:"Level","Lo que mejora una planta: de 1 a 3. Para subirlo hace falta savia y una etapa igual o mayor.":"What a plant upgrades: from 1 to 3. You need sap and a stage equal or higher.","Lo que evoluciona tu bando: de 1 a 4. Mejora a todos tus bichos y abre niveles y clases nuevas.":"What your side evolves: from 1 to 4. It improves all your critters and unlocks new levels and types.",Mutación:"Mutation","La ventaja que elegís al evolucionar. Dura toda la batalla.":"The perk you pick when evolving. It lasts the whole battle.",Muro:"Wall","Protege al Corazón: hay que romperlo antes de tocar a la tropa o a la planta. Se repara solo cuando nadie ataca.":"Protects the Heart: it must be broken before touching the troops or the plant. It repairs itself when nobody attacks.",Torres:"Towers","Le disparan a los enemigos que se acercan al Corazón.":"They shoot enemies that come near the Heart.","Junta en un claro los bichos libres de los demás: todos o la mitad.":"Brings the free critters from your other glades into one: all or half.",Vender:"Sell","Saca una planta y devuelve la mitad de lo que costó, con mejoras incluidas. El claro queda libre.":"Removes a plant and returns half of what it cost, upgrades included. The glade becomes free.","Plantas especiales":"Special plants","Ganás una cada 4 mundos y llevás hasta 3 a cada batalla.":"You win one every 4 worlds and carry up to 3 into each battle.",Objetivo:"Goal","Casi siempre es tomar el Corazón de Óxido. En algunos mundos es otro: tener cierta cantidad de claros, aguantar un tiempo, cuidar el claro dorado o ganar sin Nidos.":"Usually it's capturing the Rust Heart. In some worlds it's different: holding a number of glades, surviving for a while, keeping the golden glade or winning without Nests.",Estrellas:"Stars","Hay tres por mundo: ganar, hacerlo rápido y perder pocos claros. Podés juntarlas en intentos distintos.":"Three per world: win, win fast and lose few glades. You can collect them in separate attempts.",Mejoras:"Upgrades","Lo que comprás con estrellas. Quedan para siempre, menos en las partidas de a dos.":"What you buy with stars. They last forever, except in two-player games.",Jefe:"Boss","Un gigante cada 10 mundos. Camina hacia tus claros y protege el Corazón de Óxido: se gana derrotándolo a él. La vida que pierde no la recupera.":"A giant every 10 worlds. It walks toward your glades and protects the Rust Heart: you win by defeating it. It never recovers lost health.","Orden automática":"Auto order","Un claro manda solo su tropa a otro, o todos los que crían mandan al que elijas. Los puntos claros muestran el camino.":"A glade sends its troops to another by itself, or all breeding glades send to the one you pick. The light dots show the path.","Un mundo nuevo por día con una regla rara y tres plantas prestadas. Si ganás días seguidos, sube tu racha.":"A new world every day with an odd rule and three borrowed plants. Win several days in a row to grow your streak.",Ambiente:"Environment","Cambia cada 4 mundos y trae su peligro: rayos, lava, hielo, eclipses. El círculo rojo avisa dónde va a golpear.":"Changes every 4 worlds and brings its own danger: lightning, lava, ice, eclipses. The red circle warns where it will hit.","Cómo se juega":"How to play","Una batalla corta que explica cada concepto a medida que lo usás. Es opcional y no cambia tu avance.":"A short battle that explains each concept as you use it. It's optional and doesn't change your progress.","Empezar el tutorial":"Start the tutorial",Conceptos:"Concepts","Actualizando Zarvia…":"Updating Zarvia…","Se abre al ganar el mundo ":"Unlocks when you win world ","Volver a jugar":"Play again","A brotar":"Bloom!",Cerrado:"Locked",'<p class="nota2">Podés juntar las estrellas en intentos distintos.</p>':'<p class="nota2">You can collect the stars in separate attempts.</p>',Jugar:"Play",Cerrar:"Close","Gráficos ":"Graphics: ","<h2>Partida de a dos</h2><p>La batalla sigue mientras mirás esto.</p>":"<h2>Two-player game</h2><p>The battle goes on while you read this.</p>",Seguir:"Resume","Abandonar la partida":"Leave the game","<h2>Pausa</h2><p>":"<h2>Paused</h2><p>","Mundo ":"World "," de batalla.</p>":" of battle.</p>","Empezar de nuevo":"Start over","Salir al menú":"Exit to menu",automáticos:"auto",altos:"high",medios:"medium",bajos:"low",'<h2>Ya sabés jugar</h2><p>Terminaste el tutorial. Los conceptos quedan en "Cómo se juega".</p>':'<h2>You know how to play</h2><p>You finished the tutorial. The concepts stay under "How to play".</p>',"<h2>Tu Corazón se oxidó</h2><p>Pasa. Probá de nuevo o andá directo al primer mundo.</p>":"<h2>Your Heart rusted</h2><p>It happens. Try again or go straight to the first world.</p>","Repetir el tutorial":"Repeat the tutorial","Ir a los mundos":"Go to the worlds","Ver el resumen":"See the summary","<h2>Desafío ganado</h2><p>":"<h2>Challenge won</h2><p>"," de batalla.":" of battle."," Sumaste una estrella. Racha: ":" You earned a star. Streak: ","1 día":"1 day"," días":" days"," Mañana hay otro.</p>":" There's another one tomorrow.</p>","<h2>Tu Corazón se oxidó</h2><p>Aguantaste ":"<h2>Your Heart rusted</h2><p>You lasted "," Podés probar de nuevo las veces que quieras.</p>":" You can try again as many times as you like.</p>","Otra vez":"Try again","<h2>Ganaste</h2><p>":"<h2>You won</h2><p>","Cambiar mis plantas":"Change my plants","Volver al menú":"Back to menu","El Óxido se terminó":"The Rust is over"," volvió a brotar":" is blooming again","</div><p>Ganaste en ":"</div><p>You won in "," Una estrella nueva.":" One new star."," estrellas nuevas.":" new stars."," Completaste los 50 mundos.":" You completed all 50 worlds."," Ahora viene ":" Next up, ",'"><div><b>Planta nueva: ':'"><div><b>New plant: ',".</span><span>Plantarla cuesta ":".</span><span>Planting it costs ","Elegir qué plantas llevo":"Choose which plants I carry","Cuando un claro titila en rojo, sacá la tropa: se está por prender.":"When a glade blinks red, move the troops out: it's about to catch fire.","No dejes toda la tropa en un solo claro: si se congela, no sale.":"Don't keep all your troops in one glade: if it freezes, they can't leave.","Repartí la tropa: un rayo mata la mitad de la que encuentre.":"Spread your troops: lightning kills half of what it hits.","Atacá entre una tormenta de arena y la siguiente.":"Attack between one sandstorm and the next.","Corré la tropa apenas veas el aviso de lava.":"Move your troops as soon as you see the lava warning.","Repartí los nidos: la nube tóxica frena las crías.":"Spread your Nests: the toxic cloud slows breeding.","Tenés 5 segundos para vaciar el claro donde va a caer.":"You have 5 seconds to empty the glade where it will land.","Aprovechá la ráfaga para atacar lejos y volver.":"Use the gusts to attack far away and come back.","Los espinos llegan más lejos: poné uno cerca de cada frontera.":"Thornbushes reach farther: put one near each border.","Juntá savia antes del eclipse y criá tropa mientras dura.":"Save sap before the eclipse and breed troops while it lasts.","Repartí la tropa y guardá savia para el eclipse.":"Spread your troops and save sap for the eclipse.","Plantá espinos en la frontera y no dejes claros sin tropa.":"Plant Thornbushes at the border and don't leave glades without troops.","Ya estás en la última etapa.":"You're already at the last stage.","Te faltan ":"You need "," de savia para evolucionar.":" more sap to evolve.","<h2>Etapa ":"<h2>Stage ","</h2><p>Todos tus bichos pegan y aguantan más":"</h2><p>All your critters hit harder and last longer",", y tus plantas pueden subir a nivel ":", and your plants can reach level ",". Cuesta ":". Costs ",'. Elegí una mutación:</p><div class="fila"></div><button class="bot c">Ahora no</button>':'. Pick a mutation:</p><div class="fila"></div><button class="bot c">Not now</button>'," evolucionó a la etapa ":" evolved to stage ","Tu aliado":"Your ally","Tu rival":"Your rival","El Óxido":"The Rust","Los azules son de tu aliado. Si cae cualquiera de los dos Corazones, pierden.":"Blue ones are your ally's. If either Heart falls, you both lose.","Tomá el Corazón de tu rival antes de que tome el tuyo.":"Capture your rival's Heart before they capture yours.","Tocá un claro verde vacío y plantá una Flor solar.":"Tap an empty green glade and plant a Sunflower.","Bien. Ahora un Nido, que cría bichos.":"Good. Now a Nest, which breeds critters.","Tocá un claro vecino y atacalo cuando diga que ganás.":"Tap a neighboring glade and attack when it says you win.","Juntá ":"Gather "," de savia y tocá Evolucionar.":" sap and tap Evolve.","Buscá el Corazón de Óxido y tomalo.":"Find the Rust Heart and capture it.",Evolucionar:"Evolve","Etapa ":"Stage ","Etapa 4":"Stage 4","Se cortó con ":"Lost connection with ","tu aliado":"your ally","tu rival":"your rival",". Esperando ":". Waiting ","¡Tu Corazón va por la mitad de vida!":"Your Heart is down to half its health!","Tus claros: ":"Your glades: ","Aguantá ":"Survive ","Aguantá el claro dorado: ":"Hold the golden glade: ","Tomá el claro dorado":"Capture the golden glade","manda a otro claro":"sends to a glade","<h2>Orden automática</h2><p>La tropa que se junta en un claro sale sola hacia otro, sin que la toques. Dura hasta que la quites o pierdas el destino.":"<h2>Auto order</h2><p>Troops that build up in a glade leave for another one by themselves, without a tap. It lasts until you remove it or lose the destination."," Ahora ":" Right now ","1 claro manda":"1 glade sends"," claros mandan":" glades send"," acá.":" here.","Cambiar adónde manda este claro":"Change where this glade sends","Que este claro mande a otro":"This glade sends to another","Que todos los que crían manden acá":"All breeding glades send here","1 claro va a mandar":"1 glade will send"," claros van a mandar":" glades will send"," su tropa acá.":" its troops here.","Todavía no tenés otros claros que críen.":"You don't have other breeding glades yet.","Quitar la orden de este claro":"Remove this glade's order","Quitar todas las órdenes":"Remove all orders","Aviso: ":"Warning: "," bicho":" critter","¿Seguro? <b>+":"Sure? <b>+","Vender ":"Sell ","Vendida por ":"Sold for "," de savia. El claro quedó libre.":" sap. The glade is free.","Cría bichos<b>":"Breeds<b>","Marchan ":"Marching: "," bichos.":" critters.","No hay bichos libres para mover.":"No free critters to move.","Mandar todos":"Send all","Reunir todos":"Gather all","Mandar la mitad":"Send half","Reunir mitad":"Gather half","Orden automática<b>":"Auto order<b>","¿Adónde manda?":"Where should it send?","Tocá en el planeta uno de tus claros.":"Tap one of your glades on the planet.",Cancelar:"Cancel","Tocá un claro del planeta":"Tap a glade on the planet","Mi Corazón":"My Heart",Aliado:"Ally","Ver al jefe":"See the boss",Enemigo:"Enemy","Corazón enemigo":"Enemy Heart","¡Está el jefe! ":"The boss is here! ","Te falta savia: ":"Not enough sap: "," cuesta ":" costs ","Claro libre":"Free glade","Que vengan solos":"Auto-send here","Corazón, etapa ":"Heart, stage ",", nivel ":", level ","<b>Nivel ":"<b>Level ",". Vida ":". Health ","Falta evolucionar":"Evolve first","Subir ":"Upgrade ","Te falta savia.":"Not enough sap."," de tu aliado":", your ally's","Claro de tu aliado":"Your ally's glade","Podés cruzar por acá y mandarle bichos para defender.":"You can cross here and send critters to defend it."," de vida":" health","Está lejos: acercate tomando claros.":"It's far: get closer by capturing glades.","No tenés bichos libres al lado.":"You have no free critters next to it.","Con ":"With "," bichos no alcanza, pero la vida que le saques no la recupera.":" critters it's not enough, but it never recovers the health you take."," bichos está parejo.":" critters it's even."," bichos lo derrotás.":" critters you defeat it."," rival":" (rival)"," de Óxido":" of Rust","Claro rival":"Rival glade","Claro oxidado":"Rusted glade","Claro salvaje":"Wild glade"," defienden":" defending","El jefe protege este Corazón. Derrotalo a él para ganar.":"The boss protects this Heart. Defeat the boss to win.","Está lejos: primero tomá un claro vecino.":"It's far: capture a neighboring glade first."," bichos perdés.":" critters you lose."," bichos ganás.":" critters you win."," Tiene un muro de ":" It has a wall of ",": los taladros lo rompen el triple de rápido.":": drillers break it three times as fast.","Atacar con ":"Attack with ","¡Al ataque!":"Charge!","Va la mitad":"Sending half","Van todos":"Sending all","Mejorar ":"Upgrade ","Hacer ":"Build ","<span>Al máximo</span>":"<span>Maxed out</span>","Te falta savia: cuesta ":"Not enough sap: it costs ","Protege al Corazón y su tropa":"Protects the Heart and its troops","Resiste ":"Holds ","Disparan al que se acerca":"Shoot whoever comes near","Sacan ":"Take out "," por segundo":" per second","<h2>¿Qué bichos cría?</h2><p>Cambiar cuesta ":"<h2>Which critters?</h2><p>Changing costs ",'. Los que ya nacieron no cambian.</p><div class="clases"></div><button class="bot c">Cerrar</button>':`. The ones already born don't change.</p><div class="clases"></div><button class="bot c">Close</button>`,"Se abre en la etapa ":"Unlocks at stage ","Te falta savia":"Not enough sap","Elegí otro de tus claros.":"Pick another one of your glades.","Listo: ese claro manda solo su tropa.":"Done: that glade sends its troops by itself.","Perdiste un claro. Tocá para verlo.":"You lost a glade. Tap to see it.","¡Atacan tu ":"Under attack: your ","! Tocá para verlo.":"! Tap to see it.","¡Te atacan! Tocá para verlo.":"You're under attack! Tap to see it.","¡Atacan el Corazón de tu aliado!":"Your ally's Heart is under attack!",". Tocá para verlo.":". Tap to see it.","¡Rompieron tu muro!":"They broke your wall!","Se cortó una orden automática: perdiste el destino.":"An auto order stopped: you lost the destination.","¡El jefe pisó fuerte!":"The boss stomped!","¡El jefe mandó bichos nuevos!":"The boss sent new critters!","¡El jefe salió de abajo de la tierra! Tocá para verlo.":"The boss came up from underground! Tap to see it.","¡El jefe congeló claros tuyos! Tocá para verlos.":"The boss froze your glades! Tap to see them.","¡El jefe llegó a un claro tuyo! Tocá para verlo.":"The boss reached one of your glades! Tap to see it.","50 mundos":"50 worlds","Juntaste ":"You have "," de 150 estrellas. En los mundos 10, 20, 30, 40 y 50 hay un jefe.":" of 150 stars. There's a boss in worlds 10, 20, 30, 40 and 50.","<br>Jefe":"<br>Boss","Ganaste: ":"You won: ","Premio: ":"Prize: ","Mis plantas":"My plants","Llevás ":"You carry "," especiales a la batalla, además de las 3 básicas.":" special plants into battle, plus the 3 basic ones.","Ganás una planta nueva cada 4 mundos. Podés llevar hasta 3 a cada batalla.":"You win a new plant every 4 worlds. You can carry up to 3 into each battle.",Plantar:"Plant","Nivel ":"Level ","Se gana en el mundo ":"Won in world ","Ya llevás ":"You already carry ",". Sacá una para sumar ":". Remove one to add ","La llevás. Tocá para sacarla":"Carrying it. Tap to remove","Llevar a la batalla":"Carry into battle","Los demás se abren al avanzar en los mundos.":"The rest unlock as you advance through the worlds.","Plantas especiales que llevás: ":"Special plants you carry: ",ninguna:"none","Contra la IA":"Versus AI","Una batalla suelta, sin internet. No cambia tu avance en los mundos.":"A single battle, no internet needed. It doesn't change your progress in the worlds.",Dificultad:"Difficulty","El Óxido llegó a la etapa ":"The Rust reached stage "," y vos a la ":" and you reached stage ",": evolucioná antes.":": evolve sooner.","Te entró poca savia, ":"You got little sap, "," por segundo: plantá más Flores solares al principio.":" per second: plant more Sunflowers early on.","Criaste pocos bichos, ":"You bred few critters, "," en toda la batalla: sumá Nidos y subilos de nivel.":" in the whole battle: add Nests and level them up.","Perdiste ":"You lost "," claros: poné Espinos o Robles en la frontera.":" glades: put Thornbushes or Oaks at the border.",Resumen:"Summary","duró la batalla":"battle length","bichos criaste":"critters bred","enemigos sacaste":"enemies taken out","claros tomaste":"glades captured","claros perdiste":"glades lost","de savia juntaste":"sap collected","Claros de cada uno":"Glades per side",'" role="img" aria-label="Vos terminaste con ':'" role="img" aria-label="You ended with '," claros y el Óxido con ":" glades and the Rust with ",'" style="fill:#8BF07A">Vos ':'" style="fill:#8BF07A">You ','" style="fill:#FF9A62">Óxido ':'" style="fill:#FF9A62">Rust ',"Lo que más rindió":"What worked best"," de savia":" sap"," bichos criados":" critters bred","sacó ":"took out "," enemigos":" enemies","Para la próxima":"For next time",Volver:"Back","</b><span>para gastar. Se ganan 3 en cada mundo y 1 en cada desafío del día.</span>":"</b><span>to spend. Earn 3 in each world and 1 in each daily challenge.</span>","Quedan para siempre en los mundos, en el desafío y contra la IA. De a dos no se usan, para que sea parejo.":"They last forever in the worlds, the daily challenge and versus AI. Two-player games don't use them, to keep it fair.","<b>Ahora:</b> ":"<b>Now:</b> ","<b>Después:</b> ":"<b>Next:</b> ","Mejorar por ":"Upgrade for ","<b>Al máximo.</b>":"<b>Maxed out.</b>","Recuperar todas las estrellas gastadas":"Get back all spent stars","Hoy te prestan estas plantas":"Today you borrow these plants","Ya lo ganaste. Mañana hay uno nuevo.":"You already won it. There's a new one tomorrow.","Es el mismo mundo para todos y cambia cada día. Ganarlo da una estrella.":"It's the same world for everyone and changes daily. Winning it gives a star.","día seguido":"day in a row","días seguidos":"days in a row","mejor racha":"best streak","desafío ganado":"challenge won","desafíos ganados":"challenges won","Jugarlo otra vez":"Play it again",Ajustes:"Settings",Sonido:"Sound",Sí:"On",No:"Off",Gráficos:"Graphics",Automáticos:"Auto",Altos:"High",Medios:"Medium",Bajos:"Low","En automático el juego los baja solo si el teléfono no llega.":"On auto, the game lowers them by itself if the phone can't keep up.","Tu avance":"Your progress","Se guarda en este teléfono. Si lo cambiás o borrás la app, lo recuperás con un código.":"It's saved on this phone. If you change phones or delete the app, you can get it back with a code.","Guardar o recuperar mi avance":"Save or restore my progress","Copia del avance":"Progress backup","Mi avance en Zarvia: ":"My Zarvia progress: ",Guardar:"Save","Este código tiene tus mundos, estrellas, mejoras y plantas. Mandátelo por WhatsApp o sacale una foto. Cambia a medida que avanzás.":"This code holds your worlds, stars, upgrades and plants. Send it to yourself or take a photo. It changes as you advance.","Mandarme el código":"Send me the code","Pegá o escribí el código":"Paste or type the code","Código del avance":"Progress code",Recuperar:"Restore","Ese código no es válido. Fijate que esté completo.":"That code isn't valid. Check that it's complete.","<h2>¿Reemplazar tu avance?</h2><p>El código tiene ":"<h2>Replace your progress?</h2><p>The code has "," mundos ganados y ":" worlds won and "," estrellas. En este teléfono hay ":" stars. This phone has "," mundos y ":" worlds and "," estrellas, que se van a perder.</p>":" stars, which will be lost.</p>",Reemplazar:"Replace","Dos jugadores":"Two players","Cada uno en su teléfono, con internet y la misma versión de Zarvia.":"Each on their own phone, with internet and the same version of Zarvia.","Código de tu amigo":"Your friend's code","Ese código no está completo. Son 7 letras y números.":"That code isn't complete. It has 7 letters and numbers.","Tengo un código":"I have a code","Entrar a la partida":"Join the game","Quiero invitar":"I want to invite","Cómo juegan":"How to play","Juntos contra la IA":"Together versus AI","Uno contra uno":"One on one","Cada uno tiene su Corazón y usa sus propias plantas especiales. Si cae uno de los dos, pierden.":"Each has their own Heart and uses their own special plants. If either falls, you both lose.","Para que sea parejo, los dos juegan con tus plantas especiales":"To keep it fair, both play with your special plants",": por ahora ninguna":": none for now","Crear partida":"Create game",'Jugá conmigo a Zarvia. Abrí "Dos jugadores" y poné este código: ':'Play Zarvia with me. Open "Two players" and enter this code: ',"Tu partida":"Your game",Entrando:"Joining","Pasale este código a tu amigo. No cierres Zarvia por mucho rato mientras lo esperás.":"Give this code to your friend. Don't close Zarvia for long while you wait.","Buscando la partida ":"Looking for game ",". Tu amigo tiene que tener Zarvia abierto.":". Your friend needs to have Zarvia open.","Mandar por WhatsApp u otra app":"Send with WhatsApp or another app","Conectando…":"Connecting…","Conectados. Preparando la batalla…":"Connected. Preparing the battle…","Listo. Esperando a tu amigo…":"Ready. Waiting for your friend…","Buscando a tu amigo…":"Looking for your friend…","No se puede conectar. Fijate si tenés internet; sigo intentando.":"Can't connect. Check your internet; I'll keep trying.","<h2>Tu amigo salió</h2><p>La partida de a dos terminó.</p>":"<h2>Your friend left</h2><p>The two-player game is over.</p>","Tienen versiones distintas de Zarvia. Instalen la misma en los dos teléfonos.":"You have different versions of Zarvia. Install the same one on both phones.","Ganaron juntos":"You won together","Le ganaste":"You beat them","Cayó un Corazón":"A Heart fell","Ganó tu rival":"Your rival won"," Mándense bichos cuando ataquen al otro.":" Send each other critters when one is attacked.","Jugar otra":"Play another",' Si tu amigo toca "Jugar otra", arranca sola.':' If your friend taps "Play another", it starts by itself.',"Tu amigo salió de la partida.":"Your friend left the game.","Se perdió la conexión con tu amigo.":"The connection with your friend was lost.","<h2>Quedaste solo</h2><p>":"<h2>You're on your own</h2><p>"," Podés terminarla: la IA maneja ":" You can finish it: the AI plays ","a tu aliado.":"for your ally.","a tu rival.":"for your rival.","Seguir contra la IA":"Continue versus AI",'Este teléfono no puede mostrar gráficos 3D. Probá actualizar "Android System WebView" en Play Store.':`This phone can't show 3D graphics. Try updating "Android System WebView" in the Play Store.`,"Este teléfono no puede mostrar gráficos 3D. Probá actualizar el sistema.":"This phone can't show 3D graphics. Try updating the system.","Actualizado a la ":"Updated to ",'<h2>Bienvenido a Zarvia</h2><p>¿Querés un tutorial corto? Explica cada concepto mientras jugás. Lo podés hacer cuando quieras desde "Cómo se juega".</p>':'<h2>Welcome to Zarvia</h2><p>Want a short tutorial? It explains each concept while you play. You can do it any time from "How to play".</p>',"Hacer el tutorial":"Play the tutorial","Ahora no":"Not now",Meteorito:"Meteorite","Sonido: sí":"Sound: on","Sonido: no":"Sound: off",'Tocá el Nido, después "Cría bichos", y elegí otra clase.':'Tap the Nest, then "Breeds", and pick another type.',"Seguir la batalla guardada":"Resume the saved battle","Instalar la versión nueva":"Install the new version","Planeta anterior":"Previous planet","Planeta siguiente":"Next planet",Velocidad:"Speed",Pausa:"Pause","Brotando…":"Sprouting…","toma claros":"takes glades"};var xp=n=>{try{let e=globalThis.Telefono;return(e&&e.leer?e.leer(n):null)??localStorage.getItem("brotal."+n)}catch{return null}},Hg=()=>{if(typeof document>"u")return"es";let n=(xp("idioma")||"").replace(/"/g,"");return n==="es"||n==="en"?n:xp("mundo")!==null||/^es/i.test(navigator.language||"es")?"es":"en"},vp=typeof document>"u"?"":document.body.innerHTML.replace(/<script[^]*?<\/script>/g,""),er=Hg()==="en",Fr=er?".":",",h=n=>er?gp[n]??n:n;function _p(){if(!er)return;document.documentElement.lang="en";let n=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT),e=[];for(;n.nextNode();)e.push(n.currentNode);for(let t of e){let i=t.nodeValue.trim();i&&t.parentNode.nodeName!=="SCRIPT"&&(t.nodeValue=h(i))}for(let t of document.querySelectorAll("[aria-label]"))t.setAttribute("aria-label",h(t.getAttribute("aria-label")))}var Qp=0,id=1,em=2;var zr=1,tm=2,Ea=3,fr=0,kn=1,xs=2,kr=0,Ta=1,Do=2,sd=3,rd=4,nm=5;var Gr=100,im=101,sm=102,rm=103,am=104,om=200,lm=201,cm=202,um=203,ad=204,od=205,hm=206,dm=207,fm=208,pm=209,mm=210,gm=211,xm=212,vm=213,_m=214,oc=0,lc=1,cc=2,xa=3,uc=4,hc=5,dc=6,fc=7,ld=0,ym=1,Mm=2,vs=0,cd=1,ud=2,hd=3,dd=4,fd=5,pd=6,Vr=7;var md=300,Gs=301,pr=302,No=303,Uo=304,pc=1e3,us=1001,mc=1002,gn=1003,Yc=1004;var gd=1005;var ti=1006,bm=1007;var Hr=1008;var hi=1009,xd=1010,vd=1011,wa=1012,jc=1013,Qi=1014,ii=1015,es=1016,qc=1017,Zc=1018,Wr=1020,_d=35902,yd=35899,Md=1021,bd=1022,ts=1023,fs=1026,_s=1027,Jc=1028,$c=1029,mr=1030,Kc=1031;var Qc=1033,Bo=33776,Oo=33777,zo=33778,ko=33779,eu=35840,tu=35841,nu=35842,iu=35843,su=36196,ru=37492,au=37496,ou=37488,lu=37489,Go=37490,cu=37491,uu=37808,hu=37809,du=37810,fu=37811,pu=37812,mu=37813,gu=37814,xu=37815,vu=37816,_u=37817,yu=37818,Mu=37819,bu=37820,Su=37821,Au=36492,Eu=36494,Tu=36495,wu=36283,Cu=36284,Vo=36285,Fu=36286;var fo=2300,gc=2301,rc=2302,Zh=2303,Jh=2400,$h=2401,Kh=2402;var Sm=3200;var Ru=0,Am=1,Vs="",_i="srgb",po="srgb-linear",mo="linear",Yt="srgb";var ac=7680;var Em=519,Tm=512,wm=513,Cm=514,Sd=515,Fm=516,Rm=517,Ad=518,Ed=519,Im=35044;var Td="300 es",Pi=2e3,va=2001;function Wg(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}var Xg={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Xg.Float16Array=Float16Array);function Yg(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function go(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Pm(){let n=go("canvas");return n.style.display="block",n}var yp={},_a=null;function wd(...n){let e="THREE."+n.shift();_a?_a("log",e,...n):console.log(e,...n)}function Lm(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function vt(...n){n=Lm(n);let e="THREE."+n.shift();if(_a)_a("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function xt(...n){n=Lm(n);let e="THREE."+n.shift();if(_a)_a("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function hs(...n){let e=n.join(" ");e in yp||(yp[e]=!0,vt(...n))}function Dm(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var Nm={[oc]:oc,[cc]:dc,[uc]:uc,[xa]:hc,[lc]:lc,[dc]:cc,[fc]:fc,[hc]:xa},ps=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Zn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var bh=Math.PI/180,xc=180/Math.PI;function Ho(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Zn[n&255]+Zn[n>>8&255]+Zn[n>>16&255]+Zn[n>>24&255]+"-"+Zn[e&255]+Zn[e>>8&255]+"-"+Zn[e>>16&15|64]+Zn[e>>24&255]+"-"+Zn[t&63|128]+Zn[t>>8&255]+"-"+Zn[t>>16&255]+Zn[t>>24&255]+Zn[i&255]+Zn[i>>8&255]+Zn[i>>16&255]+Zn[i>>24&255]).toLowerCase()}function Pt(n,e,t){return Math.max(e,Math.min(t,n))}function jg(n,e){return(n%e+e)%e}function Sh(n,e,t){return(1-t)*n+t*e}function Iu(n){return Math.pow(2,Math.floor(Math.log2(n)))}function Cd(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function qg(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=Cd(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function Zg(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=Cd(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var Dd=class Dd{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Pt(this.x,e.x,t.x),this.y=Pt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Pt(this.x,e,t),this.y=Pt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Pt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Pt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Dd.prototype.isVector2=!0;var qe=Dd,Ln=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,l){let o=i[s+0],c=i[s+1],u=i[s+2],f=i[s+3],d=r[a+0],g=r[a+1],m=r[a+2],b=r[a+3];if(f!==b||o!==d||c!==g||u!==m){let x=o*d+c*g+u*m+f*b;x<0&&(d=-d,g=-g,m=-m,b=-b,x=-x);let v=1-l;if(x<.9995){let A=Math.acos(x),I=Math.sin(A);v=Math.sin(v*A)/I,l=Math.sin(l*A)/I,o=o*v+d*l,c=c*v+g*l,u=u*v+m*l,f=f*v+b*l}else{o=o*v+d*l,c=c*v+g*l,u=u*v+m*l,f=f*v+b*l;let A=1/Math.sqrt(o*o+c*c+u*u+f*f);o*=A,c*=A,u*=A,f*=A}}e[t]=o,e[t+1]=c,e[t+2]=u,e[t+3]=f}static multiplyQuaternionsFlat(e,t,i,s,r,a){let l=i[s],o=i[s+1],c=i[s+2],u=i[s+3],f=r[a],d=r[a+1],g=r[a+2],m=r[a+3];return e[t]=l*m+u*f+o*g-c*d,e[t+1]=o*m+u*d+c*f-l*g,e[t+2]=c*m+u*g+l*d-o*f,e[t+3]=u*m-l*f-o*d-c*g,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,a=e._order,l=Math.cos,o=Math.sin,c=l(i/2),u=l(s/2),f=l(r/2),d=o(i/2),g=o(s/2),m=o(r/2);switch(a){case"XYZ":this._x=d*u*f+c*g*m,this._y=c*g*f-d*u*m,this._z=c*u*m+d*g*f,this._w=c*u*f-d*g*m;break;case"YXZ":this._x=d*u*f+c*g*m,this._y=c*g*f-d*u*m,this._z=c*u*m-d*g*f,this._w=c*u*f+d*g*m;break;case"ZXY":this._x=d*u*f-c*g*m,this._y=c*g*f+d*u*m,this._z=c*u*m+d*g*f,this._w=c*u*f-d*g*m;break;case"ZYX":this._x=d*u*f-c*g*m,this._y=c*g*f+d*u*m,this._z=c*u*m-d*g*f,this._w=c*u*f+d*g*m;break;case"YZX":this._x=d*u*f+c*g*m,this._y=c*g*f+d*u*m,this._z=c*u*m-d*g*f,this._w=c*u*f-d*g*m;break;case"XZY":this._x=d*u*f-c*g*m,this._y=c*g*f-d*u*m,this._z=c*u*m+d*g*f,this._w=c*u*f+d*g*m;break;default:vt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],l=t[5],o=t[9],c=t[2],u=t[6],f=t[10],d=i+l+f;if(d>0){let g=.5/Math.sqrt(d+1);this._w=.25/g,this._x=(u-o)*g,this._y=(r-c)*g,this._z=(a-s)*g}else if(i>l&&i>f){let g=2*Math.sqrt(1+i-l-f);this._w=(u-o)/g,this._x=.25*g,this._y=(s+a)/g,this._z=(r+c)/g}else if(l>f){let g=2*Math.sqrt(1+l-i-f);this._w=(r-c)/g,this._x=(s+a)/g,this._y=.25*g,this._z=(o+u)/g}else{let g=2*Math.sqrt(1+f-i-l);this._w=(a-s)/g,this._x=(r+c)/g,this._y=(o+u)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Pt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,l=t._x,o=t._y,c=t._z,u=t._w;return this._x=i*u+a*l+s*c-r*o,this._y=s*u+a*o+r*l-i*c,this._z=r*u+a*c+i*o-s*l,this._w=a*u-i*l-s*o-r*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,l=this.dot(e);l<0&&(i=-i,s=-s,r=-r,a=-a,l=-l);let o=1-t;if(l<.9995){let c=Math.acos(l),u=Math.sin(c);o=Math.sin(o*c)/u,t=Math.sin(t*c)/u,this._x=this._x*o+i*t,this._y=this._y*o+s*t,this._z=this._z*o+r*t,this._w=this._w*o+a*t,this._onChangeCallback()}else this._x=this._x*o+i*t,this._y=this._y*o+s*t,this._z=this._z*o+r*t,this._w=this._w*o+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Nd=class Nd{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Mp.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Mp.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,l=e.z,o=e.w,c=2*(a*s-l*i),u=2*(l*t-r*s),f=2*(r*i-a*t);return this.x=t+o*c+a*f-l*u,this.y=i+o*u+l*c-r*f,this.z=s+o*f+r*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Pt(this.x,e.x,t.x),this.y=Pt(this.y,e.y,t.y),this.z=Pt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Pt(this.x,e,t),this.y=Pt(this.y,e,t),this.z=Pt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Pt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,a=t.x,l=t.y,o=t.z;return this.x=s*o-r*l,this.y=r*a-i*o,this.z=i*l-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Ah.copy(this).projectOnVector(e),this.sub(Ah)}reflect(e){return this.sub(Ah.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(Pt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Nd.prototype.isVector3=!0;var H=Nd,Ah=new H,Mp=new Ln,Ud=class Ud{constructor(e,t,i,s,r,a,l,o,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,l,o,c)}set(e,t,i,s,r,a,l,o,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=l,u[3]=t,u[4]=r,u[5]=o,u[6]=i,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],l=i[3],o=i[6],c=i[1],u=i[4],f=i[7],d=i[2],g=i[5],m=i[8],b=s[0],x=s[3],v=s[6],A=s[1],I=s[4],C=s[7],L=s[2],T=s[5],y=s[8];return r[0]=a*b+l*A+o*L,r[3]=a*x+l*I+o*T,r[6]=a*v+l*C+o*y,r[1]=c*b+u*A+f*L,r[4]=c*x+u*I+f*T,r[7]=c*v+u*C+f*y,r[2]=d*b+g*A+m*L,r[5]=d*x+g*I+m*T,r[8]=d*v+g*C+m*y,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],l=e[5],o=e[6],c=e[7],u=e[8];return t*a*u-t*l*c-i*r*u+i*l*o+s*r*c-s*a*o}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],l=e[5],o=e[6],c=e[7],u=e[8],f=u*a-l*c,d=l*o-u*r,g=c*r-a*o,m=t*f+i*d+s*g;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let b=1/m;return e[0]=f*b,e[1]=(s*c-u*i)*b,e[2]=(l*i-s*a)*b,e[3]=d*b,e[4]=(u*t-s*o)*b,e[5]=(s*r-l*t)*b,e[6]=g*b,e[7]=(i*o-c*t)*b,e[8]=(a*t-i*r)*b,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,l){let o=Math.cos(r),c=Math.sin(r);return this.set(i*o,i*c,-i*(o*a+c*l)+a+e,-s*c,s*o,-s*(-c*a+o*l)+l+t,0,0,1),this}scale(e,t){return hs("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Eh.makeScale(e,t)),this}rotate(e){return hs("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Eh.makeRotation(-e)),this}translate(e,t){return hs("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Eh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Ud.prototype.isMatrix3=!0;var bt=Ud,Eh=new bt,bp=new bt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Sp=new bt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Jg(){let n={enabled:!0,workingColorSpace:po,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Yt&&(s.r=Ls(s.r),s.g=Ls(s.g),s.b=Ls(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Yt&&(s.r=ga(s.r),s.g=ga(s.g),s.b=ga(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Vs?mo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[po]:{primaries:e,whitePoint:i,transfer:mo,toXYZ:bp,fromXYZ:Sp,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:_i},outputColorSpaceConfig:{drawingBufferColorSpace:_i}},[_i]:{primaries:e,whitePoint:i,transfer:Yt,toXYZ:bp,fromXYZ:Sp,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:_i}}}),n}var Nt=Jg();function Ls(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function ga(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var na,vc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{na===void 0&&(na=go("canvas")),na.width=e.width,na.height=e.height;let s=na.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=na}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=go("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ls(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Ls(t[i]/255)*255):t[i]=Ls(t[i]);return{data:t,width:e.width,height:e.height}}else return vt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},$g=0,ya=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:$g++}),this.uuid=Ho(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,l=s.length;a<l;a++)s[a].isDataTexture?r.push(Th(s[a].image)):r.push(Th(s[a]))}else r=Th(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function Th(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?vc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(vt("Texture: Unable to serialize Texture."),{})}var Kg=0,wh=new H,ci=class n extends ps{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=us,s=us,r=ti,a=Hr,l=ts,o=hi,c=n.DEFAULT_ANISOTROPY,u=Vs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Kg++}),this.uuid=Ho(),this.name="",this.source=new ya(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=l,this.internalFormat=null,this.type=o,this.offset=new qe(0,0),this.repeat=new qe(1,1),this.center=new qe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new bt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(wh).x}get height(){return this.source.getSize(wh).y}get depth(){return this.source.getSize(wh).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){vt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){vt(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==md)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case pc:e.x=e.x-Math.floor(e.x);break;case us:e.x=e.x<0?0:1;break;case mc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case pc:e.y=e.y-Math.floor(e.y);break;case us:e.y=e.y<0?0:1;break;case mc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};ci.DEFAULT_IMAGE=null;ci.DEFAULT_MAPPING=md;ci.DEFAULT_ANISOTROPY=1;var Bd=class Bd{constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=Pt(e.w,-1,1);this.w=2*Math.acos(t);let i=Math.sqrt(1-t*t);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,o=e.elements,c=o[0],u=o[4],f=o[8],d=o[1],g=o[5],m=o[9],b=o[2],x=o[6],v=o[10];if(Math.abs(u-d)<.01&&Math.abs(f-b)<.01&&Math.abs(m-x)<.01){if(Math.abs(u+d)<.1&&Math.abs(f+b)<.1&&Math.abs(m+x)<.1&&Math.abs(c+g+v-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let I=(c+1)/2,C=(g+1)/2,L=(v+1)/2,T=(u+d)/4,y=(f+b)/4,F=(m+x)/4;return I>C&&I>L?I<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(I),s=T/i,r=y/i):C>L?C<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(C),i=T/s,r=F/s):L<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(L),i=y/r,s=F/r),this.set(i,s,r,t),this}let A=Math.sqrt((x-m)*(x-m)+(f-b)*(f-b)+(d-u)*(d-u));return Math.abs(A)<.001&&(A=1),this.x=(x-m)/A,this.y=(f-b)/A,this.z=(d-u)/A,this.w=Math.acos((c+g+v-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Pt(this.x,e.x,t.x),this.y=Pt(this.y,e.y,t.y),this.z=Pt(this.z,e.z,t.z),this.w=Pt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Pt(this.x,e,t),this.y=Pt(this.y,e,t),this.z=Pt(this.z,e,t),this.w=Pt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Pt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Bd.prototype.isVector4=!0;var $t=Bd,_c=class extends ps{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ti,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new $t(0,0,e,t),this.scissorTest=!1,this.viewport=new $t(0,0,e,t),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new ci({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:ti,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){let l=this.textures[r],o=l.images?l.images[0]:l.image;o.width=e,o.height=t,o.depth=i,l.isData3DTexture!==!0&&(l.isArrayTexture=o.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=i),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new ya(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},yi=class extends _c{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},xo=class extends ci{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=gn,this.minFilter=gn,this.wrapR=us,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var yc=class extends ci{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=gn,this.minFilter=gn,this.wrapR=us,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Xc=class Xc{constructor(e,t,i,s,r,a,l,o,c,u,f,d,g,m,b,x){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,l,o,c,u,f,d,g,m,b,x)}set(e,t,i,s,r,a,l,o,c,u,f,d,g,m,b,x){let v=this.elements;return v[0]=e,v[4]=t,v[8]=i,v[12]=s,v[1]=r,v[5]=a,v[9]=l,v[13]=o,v[2]=c,v[6]=u,v[10]=f,v[14]=d,v[3]=g,v[7]=m,v[11]=b,v[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Xc().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/ia.setFromMatrixColumn(e,0).length(),r=1/ia.setFromMatrixColumn(e,1).length(),a=1/ia.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),l=Math.sin(i),o=Math.cos(s),c=Math.sin(s),u=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let d=a*u,g=a*f,m=l*u,b=l*f;t[0]=o*u,t[4]=-o*f,t[8]=c,t[1]=g+m*c,t[5]=d-b*c,t[9]=-l*o,t[2]=b-d*c,t[6]=m+g*c,t[10]=a*o}else if(e.order==="YXZ"){let d=o*u,g=o*f,m=c*u,b=c*f;t[0]=d+b*l,t[4]=m*l-g,t[8]=a*c,t[1]=a*f,t[5]=a*u,t[9]=-l,t[2]=g*l-m,t[6]=b+d*l,t[10]=a*o}else if(e.order==="ZXY"){let d=o*u,g=o*f,m=c*u,b=c*f;t[0]=d-b*l,t[4]=-a*f,t[8]=m+g*l,t[1]=g+m*l,t[5]=a*u,t[9]=b-d*l,t[2]=-a*c,t[6]=l,t[10]=a*o}else if(e.order==="ZYX"){let d=a*u,g=a*f,m=l*u,b=l*f;t[0]=o*u,t[4]=m*c-g,t[8]=d*c+b,t[1]=o*f,t[5]=b*c+d,t[9]=g*c-m,t[2]=-c,t[6]=l*o,t[10]=a*o}else if(e.order==="YZX"){let d=a*o,g=a*c,m=l*o,b=l*c;t[0]=o*u,t[4]=b-d*f,t[8]=m*f+g,t[1]=f,t[5]=a*u,t[9]=-l*u,t[2]=-c*u,t[6]=g*f+m,t[10]=d-b*f}else if(e.order==="XZY"){let d=a*o,g=a*c,m=l*o,b=l*c;t[0]=o*u,t[4]=-f,t[8]=c*u,t[1]=d*f+b,t[5]=a*u,t[9]=g*f-m,t[2]=m*f-g,t[6]=l*u,t[10]=b*f+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Qg,e,ex)}lookAt(e,t,i){let s=this.elements;return xi.subVectors(e,t),xi.lengthSq()===0&&(xi.z=1),xi.normalize(),tr.crossVectors(i,xi),tr.lengthSq()===0&&(Math.abs(i.z)===1?xi.x+=1e-4:xi.z+=1e-4,xi.normalize(),tr.crossVectors(i,xi)),tr.normalize(),Il.crossVectors(xi,tr),s[0]=tr.x,s[4]=Il.x,s[8]=xi.x,s[1]=tr.y,s[5]=Il.y,s[9]=xi.y,s[2]=tr.z,s[6]=Il.z,s[10]=xi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],l=i[4],o=i[8],c=i[12],u=i[1],f=i[5],d=i[9],g=i[13],m=i[2],b=i[6],x=i[10],v=i[14],A=i[3],I=i[7],C=i[11],L=i[15],T=s[0],y=s[4],F=s[8],V=s[12],B=s[1],q=s[5],Z=s[9],X=s[13],K=s[2],ne=s[6],ce=s[10],ie=s[14],he=s[3],re=s[7],ge=s[11],Ue=s[15];return r[0]=a*T+l*B+o*K+c*he,r[4]=a*y+l*q+o*ne+c*re,r[8]=a*F+l*Z+o*ce+c*ge,r[12]=a*V+l*X+o*ie+c*Ue,r[1]=u*T+f*B+d*K+g*he,r[5]=u*y+f*q+d*ne+g*re,r[9]=u*F+f*Z+d*ce+g*ge,r[13]=u*V+f*X+d*ie+g*Ue,r[2]=m*T+b*B+x*K+v*he,r[6]=m*y+b*q+x*ne+v*re,r[10]=m*F+b*Z+x*ce+v*ge,r[14]=m*V+b*X+x*ie+v*Ue,r[3]=A*T+I*B+C*K+L*he,r[7]=A*y+I*q+C*ne+L*re,r[11]=A*F+I*Z+C*ce+L*ge,r[15]=A*V+I*X+C*ie+L*Ue,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],l=e[5],o=e[9],c=e[13],u=e[2],f=e[6],d=e[10],g=e[14],m=e[3],b=e[7],x=e[11],v=e[15],A=o*g-c*d,I=l*g-c*f,C=l*d-o*f,L=a*g-c*u,T=a*d-o*u,y=a*f-l*u;return t*(b*A-x*I+v*C)-i*(m*A-x*L+v*T)+s*(m*I-b*L+v*y)-r*(m*C-b*T+x*y)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],a=e[5],l=e[9],o=e[2],c=e[6],u=e[10];return t*(a*u-l*c)-i*(r*u-l*o)+s*(r*c-a*o)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],l=e[5],o=e[6],c=e[7],u=e[8],f=e[9],d=e[10],g=e[11],m=e[12],b=e[13],x=e[14],v=e[15],A=t*l-i*a,I=t*o-s*a,C=t*c-r*a,L=i*o-s*l,T=i*c-r*l,y=s*c-r*o,F=u*b-f*m,V=u*x-d*m,B=u*v-g*m,q=f*x-d*b,Z=f*v-g*b,X=d*v-g*x,K=A*X-I*Z+C*q+L*B-T*V+y*F;if(K===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let ne=1/K;return e[0]=(l*X-o*Z+c*q)*ne,e[1]=(s*Z-i*X-r*q)*ne,e[2]=(b*y-x*T+v*L)*ne,e[3]=(d*T-f*y-g*L)*ne,e[4]=(o*B-a*X-c*V)*ne,e[5]=(t*X-s*B+r*V)*ne,e[6]=(x*C-m*y-v*I)*ne,e[7]=(u*y-d*C+g*I)*ne,e[8]=(a*Z-l*B+c*F)*ne,e[9]=(i*B-t*Z-r*F)*ne,e[10]=(m*T-b*C+v*A)*ne,e[11]=(f*C-u*T-g*A)*ne,e[12]=(l*V-a*q-o*F)*ne,e[13]=(t*q-i*V+s*F)*ne,e[14]=(b*I-m*L-x*A)*ne,e[15]=(u*L-f*I+d*A)*ne,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,l=e.y,o=e.z,c=r*a,u=r*l;return this.set(c*a+i,c*l-s*o,c*o+s*l,0,c*l+s*o,u*l+i,u*o-s*a,0,c*o-s*l,u*o+s*a,r*o*o+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,a=t._y,l=t._z,o=t._w,c=r+r,u=a+a,f=l+l,d=r*c,g=r*u,m=r*f,b=a*u,x=a*f,v=l*f,A=o*c,I=o*u,C=o*f,L=i.x,T=i.y,y=i.z;return s[0]=(1-(b+v))*L,s[1]=(g+C)*L,s[2]=(m-I)*L,s[3]=0,s[4]=(g-C)*T,s[5]=(1-(d+v))*T,s[6]=(x+A)*T,s[7]=0,s[8]=(m+I)*y,s[9]=(x-A)*y,s[10]=(1-(d+b))*y,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let a=ia.set(s[0],s[1],s[2]).length(),l=ia.set(s[4],s[5],s[6]).length(),o=ia.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Yi.copy(this);let c=1/a,u=1/l,f=1/o;return Yi.elements[0]*=c,Yi.elements[1]*=c,Yi.elements[2]*=c,Yi.elements[4]*=u,Yi.elements[5]*=u,Yi.elements[6]*=u,Yi.elements[8]*=f,Yi.elements[9]*=f,Yi.elements[10]*=f,t.setFromRotationMatrix(Yi),i.x=a,i.y=l,i.z=o,this}makePerspective(e,t,i,s,r,a,l=Pi,o=!1){let c=this.elements,u=2*r/(t-e),f=2*r/(i-s),d=(t+e)/(t-e),g=(i+s)/(i-s),m,b;if(o)m=r/(a-r),b=a*r/(a-r);else if(l===Pi)m=-(a+r)/(a-r),b=-2*a*r/(a-r);else if(l===va)m=-a/(a-r),b=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return c[0]=u,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=f,c[9]=g,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=b,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,a,l=Pi,o=!1){let c=this.elements,u=2/(t-e),f=2/(i-s),d=-(t+e)/(t-e),g=-(i+s)/(i-s),m,b;if(o)m=1/(a-r),b=a/(a-r);else if(l===Pi)m=-2/(a-r),b=-(a+r)/(a-r);else if(l===va)m=-1/(a-r),b=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return c[0]=u,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=f,c[9]=0,c[13]=g,c[2]=0,c[6]=0,c[10]=m,c[14]=b,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};Xc.prototype.isMatrix4=!0;var zt=Xc,ia=new H,Yi=new zt,Qg=new H(0,0,0),ex=new H(1,1,1),tr=new H,Il=new H,xi=new H,Ap=new zt,Ep=new Ln,Mi=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],l=s[8],o=s[1],c=s[5],u=s[9],f=s[2],d=s[6],g=s[10];switch(t){case"XYZ":this._y=Math.asin(Pt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,g),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Pt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(l,g),this._z=Math.atan2(o,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Pt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,g),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(o,r));break;case"ZYX":this._y=Math.asin(-Pt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,g),this._z=Math.atan2(o,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Pt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(l,g));break;case"XZY":this._z=Math.asin(-Pt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(l,r)):(this._x=Math.atan2(-u,g),this._y=0);break;default:vt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Ap.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ap,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ep.setFromEuler(this),this.setFromQuaternion(Ep,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Mi.DEFAULT_ORDER="XYZ";var vo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},tx=0,Tp=new H,sa=new Ln,Cs=new zt,Pl=new H,so=new H,nx=new H,ix=new Ln,wp=new H(1,0,0),Cp=new H(0,1,0),Fp=new H(0,0,1),Rp={type:"added"},sx={type:"removed"},ra={type:"childadded",child:null},Ch={type:"childremoved",child:null},Fh=!0,Rh=!0,ni=class n extends ps{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:tx++}),this.uuid=Ho(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new H,t=new Mi,i=new Ln,s=new H(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new zt},normalMatrix:{value:new bt}}),this.matrix=new zt,this.matrixWorld=new zt,this.matrixAutoUpdate=Fh,this.matrixWorldAutoUpdate=Rh,this.matrixWorldNeedsUpdate=!1,this.layers=new vo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return sa.setFromAxisAngle(e,t),this.quaternion.multiply(sa),this}rotateOnWorldAxis(e,t){return sa.setFromAxisAngle(e,t),this.quaternion.premultiply(sa),this}rotateX(e){return this.rotateOnAxis(wp,e)}rotateY(e){return this.rotateOnAxis(Cp,e)}rotateZ(e){return this.rotateOnAxis(Fp,e)}translateOnAxis(e,t){return Tp.copy(e).applyQuaternion(this.quaternion),this.position.add(Tp.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(wp,e)}translateY(e){return this.translateOnAxis(Cp,e)}translateZ(e){return this.translateOnAxis(Fp,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Cs.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Pl.copy(e):Pl.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),so.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Cs.lookAt(so,Pl,this.up):Cs.lookAt(Pl,so,this.up),this.quaternion.setFromRotationMatrix(Cs),s&&(Cs.extractRotation(s.matrixWorld),sa.setFromRotationMatrix(Cs),this.quaternion.premultiply(sa.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(xt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Rp),ra.child=e,this.dispatchEvent(ra),ra.child=null):xt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(sx),Ch.child=e,this.dispatchEvent(Ch),Ch.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Cs.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Cs.multiply(e.parent.matrixWorld)),e.applyMatrix4(Cs),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Rp),ra.child=e,this.dispatchEvent(ra),ra.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(so,e,nx),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(so,ix,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let a=0,l=r.length;a<l;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(l=>({...l})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(l,o){return l[o.uuid]===void 0&&(l[o.uuid]=o.toJSON(e)),o.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let o=l.shapes;if(Array.isArray(o))for(let c=0,u=o.length;c<u;c++){let f=o[c];r(e.shapes,f)}else r(e.shapes,o)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let o=0,c=this.material.length;o<c;o++)l.push(r(e.materials,this.material[o]));s.material=l}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let l=0;l<this.children.length;l++)s.children.push(this.children[l].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let l=0;l<this.animations.length;l++){let o=this.animations[l];s.animations.push(r(e.animations,o))}}if(t){let l=a(e.geometries),o=a(e.materials),c=a(e.textures),u=a(e.images),f=a(e.shapes),d=a(e.skeletons),g=a(e.animations),m=a(e.nodes);l.length>0&&(i.geometries=l),o.length>0&&(i.materials=o),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),f.length>0&&(i.shapes=f),d.length>0&&(i.skeletons=d),g.length>0&&(i.animations=g),m.length>0&&(i.nodes=m)}return i.object=s,i;function a(l){let o=[];for(let c in l){let u=l[c];delete u.metadata,o.push(u)}return o}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return hs('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Fh}static set DEFAULT_MATRIX_AUTO_UPDATE(e){hs('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Fh=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return hs('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Rh}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){hs('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Rh=e}};ni.DEFAULT_UP=new H(0,1,0);var ds=class extends ni{constructor(){super(),this.isGroup=!0,this.type="Group"}},rx={type:"move"},Ma=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ds,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ds,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ds,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null,l=this._targetRay,o=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let b of e.hand.values()){let x=t.getJointPose(b,i),v=this._getHandJoint(c,b);x!==null&&(v.matrix.fromArray(x.transform.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale),v.matrixWorldNeedsUpdate=!0,v.jointRadius=x.radius),v.visible=x!==null}let u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],d=u.position.distanceTo(f.position),g=.02,m=.005;c.inputState.pinching&&d>g+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=g-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else o!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,o.eventsEnabled&&o.dispatchEvent({type:"gripUpdated",data:e,target:this})));l!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(rx)))}return l!==null&&(l.visible=s!==null),o!==null&&(o.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new ds;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Um={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ji={h:0,s:0,l:0},Rr={h:0,s:0,l:0};function Ih(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var et=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=_i){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Nt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=Nt.workingColorSpace){return this.r=e,this.g=t,this.b=i,Nt.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=Nt.workingColorSpace){if(e=jg(e,1),t=Pt(t,0,1),i=Pt(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=Ih(a,r,e+1/3),this.g=Ih(a,r,e),this.b=Ih(a,r,e-1/3)}return Nt.colorSpaceToWorking(this,s),this}setStyle(e,t=_i){function i(r){r!==void 0&&parseFloat(r)<1&&vt("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],l=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:vt("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);vt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=_i){let i=Um[e.toLowerCase()];return i!==void 0?this.setHex(i,t):vt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ls(e.r),this.g=Ls(e.g),this.b=Ls(e.b),this}copyLinearToSRGB(e){return this.r=ga(e.r),this.g=ga(e.g),this.b=ga(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=_i){return Nt.workingToColorSpace(Jn.copy(this),e),Math.round(Pt(Jn.r*255,0,255))*65536+Math.round(Pt(Jn.g*255,0,255))*256+Math.round(Pt(Jn.b*255,0,255))}getHexString(e=_i){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Nt.workingColorSpace){Nt.workingToColorSpace(Jn.copy(this),t);let i=Jn.r,s=Jn.g,r=Jn.b,a=Math.max(i,s,r),l=Math.min(i,s,r),o,c,u=(l+a)/2;if(l===a)o=0,c=0;else{let f=a-l;switch(c=u<=.5?f/(a+l):f/(2-a-l),a){case i:o=(s-r)/f+(s<r?6:0);break;case s:o=(r-i)/f+2;break;case r:o=(i-s)/f+4;break}o/=6}return e.h=o,e.s=c,e.l=u,e}getRGB(e,t=Nt.workingColorSpace){return Nt.workingToColorSpace(Jn.copy(this),t),e.r=Jn.r,e.g=Jn.g,e.b=Jn.b,e}getStyle(e=_i){Nt.workingToColorSpace(Jn.copy(this),e);let t=Jn.r,i=Jn.g,s=Jn.b;return e!==_i?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(ji),this.setHSL(ji.h+e,ji.s+t,ji.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(ji),e.getHSL(Rr),ji.s===0&&(ji.h=Rr.h),Rr.s===0&&(Rr.h=ji.h);let i=Sh(ji.h,Rr.h,t),s=Sh(ji.s,Rr.s,t),r=Sh(ji.l,Rr.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Jn=new et;et.NAMES=Um;var Ds=class extends ni{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Mi,this.environmentIntensity=1,this.environmentRotation=new Mi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},qi=new H,Fs=new H,Ph=new H,Rs=new H,aa=new H,oa=new H,Ip=new H,Lh=new H,Dh=new H,Nh=new H,Uh=new $t,Bh=new $t,Oh=new $t,_o=class n{constructor(e=new H,t=new H,i=new H){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),qi.subVectors(e,t),s.cross(qi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){qi.subVectors(s,t),Fs.subVectors(i,t),Ph.subVectors(e,t);let a=qi.dot(qi),l=qi.dot(Fs),o=qi.dot(Ph),c=Fs.dot(Fs),u=Fs.dot(Ph),f=a*c-l*l;if(f===0)return r.set(0,0,0),null;let d=1/f,g=(c*o-l*u)*d,m=(a*u-l*o)*d;return r.set(1-g-m,m,g)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Rs)===null?!1:Rs.x>=0&&Rs.y>=0&&Rs.x+Rs.y<=1}static getInterpolation(e,t,i,s,r,a,l,o){return this.getBarycoord(e,t,i,s,Rs)===null?(o.x=0,o.y=0,"z"in o&&(o.z=0),"w"in o&&(o.w=0),null):(o.setScalar(0),o.addScaledVector(r,Rs.x),o.addScaledVector(a,Rs.y),o.addScaledVector(l,Rs.z),o)}static getInterpolatedAttribute(e,t,i,s,r,a){return Uh.setScalar(0),Bh.setScalar(0),Oh.setScalar(0),Uh.fromBufferAttribute(e,t),Bh.fromBufferAttribute(e,i),Oh.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Uh,r.x),a.addScaledVector(Bh,r.y),a.addScaledVector(Oh,r.z),a}static isFrontFacing(e,t,i,s){return qi.subVectors(i,t),Fs.subVectors(e,t),qi.cross(Fs).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return qi.subVectors(this.c,this.b),Fs.subVectors(this.a,this.b),qi.cross(Fs).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,a,l;aa.subVectors(s,i),oa.subVectors(r,i),Lh.subVectors(e,i);let o=aa.dot(Lh),c=oa.dot(Lh);if(o<=0&&c<=0)return t.copy(i);Dh.subVectors(e,s);let u=aa.dot(Dh),f=oa.dot(Dh);if(u>=0&&f<=u)return t.copy(s);let d=o*f-u*c;if(d<=0&&o>=0&&u<=0&&o-u>0)return a=o/(o-u),t.copy(i).addScaledVector(aa,a);Nh.subVectors(e,r);let g=aa.dot(Nh),m=oa.dot(Nh);if(m>=0&&g<=m)return t.copy(r);let b=g*c-o*m;if(b<=0&&c>=0&&m<=0)return l=c/(c-m),t.copy(i).addScaledVector(oa,l);let x=u*m-g*f;if(x<=0&&f-u>=0&&g-m>=0)return Ip.subVectors(r,s),l=(f-u)/(f-u+(g-m)),t.copy(s).addScaledVector(Ip,l);let v=1/(x+b+d);return a=b*v,l=d*v,t.copy(i).addScaledVector(aa,a).addScaledVector(oa,l)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ms=class{constructor(e=new H(1/0,1/0,1/0),t=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Zi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Zi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Zi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,l=r.count;a<l;a++)e.isMesh===!0?e.getVertexPosition(a,Zi):Zi.fromBufferAttribute(r,a),Zi.applyMatrix4(e.matrixWorld),this.expandByPoint(Zi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ll.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ll.copy(i.boundingBox)),Ll.applyMatrix4(e.matrixWorld),this.union(Ll)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Zi),Zi.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(ro),Dl.subVectors(this.max,ro),la.subVectors(e.a,ro),ca.subVectors(e.b,ro),ua.subVectors(e.c,ro),!zh(ax,la,ca,ua,Dl)))return!1;nr.subVectors(ca,la),ir.subVectors(ua,ca),Ir.subVectors(la,ua);let t=[0,-nr.z,nr.y,0,-ir.z,ir.y,0,-Ir.z,Ir.y,nr.z,0,-nr.x,ir.z,0,-ir.x,Ir.z,0,-Ir.x,-nr.y,nr.x,0,-ir.y,ir.x,0,-Ir.y,Ir.x,0];return zh(t,la,ca,ua,Dl)?(Nl.crossVectors(nr,ir),t=[Nl.x,Nl.y,Nl.z],zh(t,la,ca,ua,Dl)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Zi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Zi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Is[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Is[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Is[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Is[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Is[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Is[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Is[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Is[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Is),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Is=[new H,new H,new H,new H,new H,new H,new H,new H],Zi=new H,Ll=new ms,la=new H,ca=new H,ua=new H,nr=new H,ir=new H,Ir=new H,ro=new H,Dl=new H,Nl=new H,Pr=new H,ax=[1,0,0,0,1,0,0,0,1];function zh(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Pr.fromArray(n,r);let l=s.x*Math.abs(Pr.x)+s.y*Math.abs(Pr.y)+s.z*Math.abs(Pr.z),o=e.dot(Pr),c=t.dot(Pr),u=i.dot(Pr);if(Math.max(-Math.max(o,c,u),Math.min(o,c,u))>l)return!1}return!0}var Rn=new H,Ul=new qe,ox=0,mn=class extends ps{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ox++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Im,this.updateRanges=[],this.gpuType=ii,this.version=0,this._normalizationScale=e!==void 0?Cd(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Ul.fromBufferAttribute(this,t),Ul.applyMatrix3(e),this.setXY(t,Ul.x,Ul.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Rn.fromBufferAttribute(this,t),Rn.applyMatrix3(e),this.setXYZ(t,Rn.x,Rn.y,Rn.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Rn.fromBufferAttribute(this,t),Rn.applyMatrix4(e),this.setXYZ(t,Rn.x,Rn.y,Rn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Rn.fromBufferAttribute(this,t),Rn.applyNormalMatrix(e),this.setXYZ(t,Rn.x,Rn.y,Rn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Rn.fromBufferAttribute(this,t),Rn.transformDirection(e),this.setXYZ(t,Rn.x,Rn.y,Rn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):qg(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Zg(e,this.array)}};var Nr=class extends mn{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Ur=class extends mn{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Vt=class extends mn{constructor(e,t,i){super(new Float32Array(e),t,i)}},lx=new ms,ao=new H,kh=new H,Ns=class{constructor(e=new H,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):lx.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ao.subVectors(e,this.center);let t=ao.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(ao,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(kh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ao.copy(e.center).add(kh)),this.expandByPoint(ao.copy(e.center).sub(kh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},cx=0,Ii=new zt,Gh=new ni,ha=new H,vi=new ms,oo=new ms,ls=new H,Bl=new H,Ol=new H,An=class n extends ps{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:cx++}),this.uuid=Ho(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Wg(e)?Ur:Nr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new bt().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Ii.makeRotationFromQuaternion(e),this.applyMatrix4(Ii),this}rotateX(e){return Ii.makeRotationX(e),this.applyMatrix4(Ii),this}rotateY(e){return Ii.makeRotationY(e),this.applyMatrix4(Ii),this}rotateZ(e){return Ii.makeRotationZ(e),this.applyMatrix4(Ii),this}translate(e,t,i){return Ii.makeTranslation(e,t,i),this.applyMatrix4(Ii),this}scale(e,t,i){return Ii.makeScale(e,t,i),this.applyMatrix4(Ii),this}lookAt(e){return Gh.lookAt(e),Gh.updateMatrix(),this.applyMatrix4(Gh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ha).negate(),this.translate(ha.x,ha.y,ha.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Vt(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&vt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ms);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){xt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];vi.setFromBufferAttribute(r),this.morphTargetsRelative?(Bl.addVectors(this.boundingBox.min,vi.min),Ol.addVectors(this.boundingBox.max,vi.max),this.boundingBox.expandByPoint(Bl),this.boundingBox.expandByPoint(Ol)):(this.boundingBox.expandByPoint(vi.min),this.boundingBox.expandByPoint(vi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&xt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ns);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){xt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(e){let i=this.boundingSphere.center;if(vi.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let l=t[r];oo.setFromBufferAttribute(l),this.morphTargetsRelative?(Bl.addVectors(vi.min,oo.min),Ol.addVectors(vi.max,oo.max),vi.expandByPoint(Bl),vi.expandByPoint(Ol)):(vi.expandByPoint(oo.min),vi.expandByPoint(oo.max))}vi.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)ls.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(ls));if(t)for(let r=0,a=t.length;r<a;r++){let l=t[r],o=this.morphTargetsRelative;for(let c=0,u=l.count;c<u;c++)ls.fromBufferAttribute(l,c),o&&(ha.fromBufferAttribute(e,c),ls.add(ha)),s=Math.max(s,i.distanceToSquared(ls))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&xt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){xt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new mn(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let l=[],o=[],c=new Uint8Array(i.count);for(let V=0;V<i.count;V++)l[V]=new H,o[V]=new H;let u=new H,f=new H,d=new H,g=new qe,m=new qe,b=new qe,x=new H,v=new H;function A(V,B,q){c[V]=c[B]=c[q]=1,u.fromBufferAttribute(i,V),f.fromBufferAttribute(i,B),d.fromBufferAttribute(i,q),g.fromBufferAttribute(r,V),m.fromBufferAttribute(r,B),b.fromBufferAttribute(r,q),f.sub(u),d.sub(u),m.sub(g),b.sub(g);let Z=1/(m.x*b.y-b.x*m.y);isFinite(Z)&&(x.copy(f).multiplyScalar(b.y).addScaledVector(d,-m.y).multiplyScalar(Z),v.copy(d).multiplyScalar(m.x).addScaledVector(f,-b.x).multiplyScalar(Z),l[V].add(x),l[B].add(x),l[q].add(x),o[V].add(v),o[B].add(v),o[q].add(v))}let I=this.groups;I.length===0&&(I=[{start:0,count:e.count}]);for(let V=0,B=I.length;V<B;++V){let q=I[V],Z=q.start,X=q.count;for(let K=Z,ne=Math.min(e.count,Z+X);K<ne;K+=3)A(e.getX(K+0),e.getX(K+1),e.getX(K+2))}let C=new H,L=new H,T=new H,y=new H;function F(V){T.fromBufferAttribute(s,V),y.copy(T);let B=l[V];C.copy(B),C.sub(T.multiplyScalar(T.dot(B))).normalize(),C.lengthSq()===0&&(Math.abs(y.x)<.9?C.set(1,0,0):C.set(0,1,0),C.crossVectors(y,C).normalize()),L.crossVectors(y,B);let Z=L.dot(o[V])<0?-1:1;a.setXYZW(V,C.x,C.y,C.z,Z)}for(let V=0,B=i.count;V<B;++V)c[V]&&F(V);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new mn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,g=i.count;d<g;d++)i.setXYZ(d,0,0,0);let s=new H,r=new H,a=new H,l=new H,o=new H,c=new H,u=new H,f=new H;if(e)for(let d=0,g=e.count;d<g;d+=3){let m=e.getX(d+0),b=e.getX(d+1),x=e.getX(d+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,b),a.fromBufferAttribute(t,x),u.subVectors(a,r),f.subVectors(s,r),u.cross(f),l.fromBufferAttribute(i,m),o.fromBufferAttribute(i,b),c.fromBufferAttribute(i,x),l.add(u),o.add(u),c.add(u),i.setXYZ(m,l.x,l.y,l.z),i.setXYZ(b,o.x,o.y,o.z),i.setXYZ(x,c.x,c.y,c.z)}else for(let d=0,g=t.count;d<g;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),u.subVectors(a,r),f.subVectors(s,r),u.cross(f),i.setXYZ(d+0,u.x,u.y,u.z),i.setXYZ(d+1,u.x,u.y,u.z),i.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)ls.fromBufferAttribute(e,t),ls.normalize(),e.setXYZ(t,ls.x,ls.y,ls.z)}toNonIndexed(){function e(l,o){let c=l.array,u=l.itemSize,f=l.normalized,d=new c.constructor(o.length*u),g=0,m=0;for(let b=0,x=o.length;b<x;b++){l.isInterleavedBufferAttribute?g=o[b]*l.data.stride+l.offset:g=o[b]*u;for(let v=0;v<u;v++)d[m++]=c[g++]}return new mn(d,u,f)}if(this.index===null)return vt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let l in s){let o=s[l],c=e(o,i);t.setAttribute(l,c)}let r=this.morphAttributes;for(let l in r){let o=[],c=r[l];for(let u=0,f=c.length;u<f;u++){let d=c[u],g=e(d,i);o.push(g)}t.morphAttributes[l]=o}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let l=0,o=a.length;l<o;l++){let c=a[l];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let o=this.parameters;for(let c in o)o[c]!==void 0&&(e[c]=o[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let o in i){let c=i[o];e.data.attributes[o]=c.toJSON(e.data)}let s={},r=!1;for(let o in this.morphAttributes){let c=this.morphAttributes[o],u=[];for(let f=0,d=c.length;f<d;f++){let g=c[f];u.push(g.toJSON(e.data))}u.length>0&&(s[o]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let l=this.boundingSphere;return l!==null&&(e.data.boundingSphere=l.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],f=r[c];for(let d=0,g=f.length;d<g;d++)u.push(f[d].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,u=a.length;c<u;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let l=e.boundingBox;l!==null&&(this.boundingBox=l.clone());let o=e.boundingSphere;return o!==null&&(this.boundingSphere=o.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Vh=new H,ux=new H,hx=new bt,Ji=class{constructor(e=new H(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Vh.subVectors(i,t).cross(ux.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(Vh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||hx.getNormalMatrix(e),s=this.coplanarPoint(Vh).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},dx=0,Us=class extends ps{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:dx++}),this.uuid=Ho(),this.name="",this.type="Material",this.blending=Ta,this.side=fr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ad,this.blendDst=od,this.blendEquation=Gr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new et(0,0,0),this.blendAlpha=0,this.depthFunc=xa,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Em,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ac,this.stencilZFail=ac,this.stencilZPass=ac,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){vt(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){vt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let l in r){let o=r[l];delete o.metadata,a.push(o)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new et().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Ji().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new qe().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new qe().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Ps=new H,Hh=new H,zl=new H,kl=new H,yo=class{constructor(e=new H,t=new H(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ps)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ps.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ps.copy(this.origin).addScaledVector(this.direction,t),Ps.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Hh.copy(e).add(t).multiplyScalar(.5),zl.copy(t).sub(e).normalize(),kl.copy(this.origin).sub(Hh);let r=e.distanceTo(t)*.5,a=-this.direction.dot(zl),l=kl.dot(this.direction),o=-kl.dot(zl),c=kl.lengthSq(),u=Math.abs(1-a*a),f,d,g,m;if(u>0)if(f=a*o-l,d=a*l-o,m=r*u,f>=0)if(d>=-m)if(d<=m){let b=1/u;f*=b,d*=b,g=f*(f+a*d+2*l)+d*(a*f+d+2*o)+c}else d=r,f=Math.max(0,-(a*d+l)),g=-f*f+d*(d+2*o)+c;else d=-r,f=Math.max(0,-(a*d+l)),g=-f*f+d*(d+2*o)+c;else d<=-m?(f=Math.max(0,-(-a*r+l)),d=f>0?-r:Math.min(Math.max(-r,-o),r),g=-f*f+d*(d+2*o)+c):d<=m?(f=0,d=Math.min(Math.max(-r,-o),r),g=d*(d+2*o)+c):(f=Math.max(0,-(a*r+l)),d=f>0?r:Math.min(Math.max(-r,-o),r),g=-f*f+d*(d+2*o)+c);else d=a>0?-r:r,f=Math.max(0,-(a*d+l)),g=-f*f+d*(d+2*o)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Hh).addScaledVector(zl,d),g}intersectSphere(e,t){if(e.radius<0)return null;Ps.subVectors(e.center,this.origin);let i=Ps.dot(this.direction),s=Ps.dot(Ps)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),l=i-a,o=i+a;return o<0?null:l<0?this.at(o,t):this.at(l,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,l,o,c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),u>=0?(r=(e.min.y-d.y)*u,a=(e.max.y-d.y)*u):(r=(e.max.y-d.y)*u,a=(e.min.y-d.y)*u),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),f>=0?(l=(e.min.z-d.z)*f,o=(e.max.z-d.z)*f):(l=(e.max.z-d.z)*f,o=(e.min.z-d.z)*f),i>o||l>s)||((l>i||i!==i)&&(i=l),(o<s||s!==s)&&(s=o),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Ps)!==null}intersectTriangle(e,t,i,s,r){let a=this.origin,l=this.direction,o=l.x,c=l.y,u=l.z,f=e.x-a.x,d=e.y-a.y,g=e.z-a.z,m=t.x-a.x,b=t.y-a.y,x=t.z-a.z,v=i.x-a.x,A=i.y-a.y,I=i.z-a.z,C=Math.abs(o),L=Math.abs(c),T=Math.abs(u),y,F,V,B,q,Z,X,K,ne,ce,ie,he;if(C>=L&&C>=T?(V=o,Z=f,ne=m,he=v,o>=0?(y=c,F=u,B=d,q=g,X=b,K=x,ce=A,ie=I):(y=u,F=c,B=g,q=d,X=x,K=b,ce=I,ie=A)):L>=T?(V=c,Z=d,ne=b,he=A,c>=0?(y=u,F=o,B=g,q=f,X=x,K=m,ce=I,ie=v):(y=o,F=u,B=f,q=g,X=m,K=x,ce=v,ie=I)):(V=u,Z=g,ne=x,he=I,u>=0?(y=o,F=c,B=f,q=d,X=m,K=b,ce=v,ie=A):(y=c,F=o,B=d,q=f,X=b,K=m,ce=A,ie=v)),V===0)return null;let re=y/V,ge=F/V,Ue=1/V,Be=B-re*Z,pt=q-ge*Z,te=X-re*ne,we=K-ge*ne,Xe=ce-re*he,nt=ie-ge*he,De=Xe*we-nt*te,_t=Be*nt-pt*Xe,pn=te*pt-we*Be;if(s){if(De<0||_t<0||pn<0)return null}else if((De<0||_t<0||pn<0)&&(De>0||_t>0||pn>0))return null;let it=De+_t+pn;if(it===0)return null;let kt=Ue*(De*Z+_t*ne+pn*he);return(it>0?kt<0:kt>0)?null:this.at(kt/it,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Li=class extends Us{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new et(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mi,this.combine=ld,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Pp=new zt,Lr=new yo,Gl=new Ns,Lp=new H,Vl=new H,Hl=new H,Wl=new H,Dp=new H,Np=new H,Up=new H,Xl=new qe,Yl=new qe,jl=new qe,Wh=new $t,ql=new $t,Bp=new H,Zl=new H,Bt=class extends ni{constructor(e=new An,t=new Li){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,i){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],l=s.morphTargetsRelative;i.fromBufferAttribute(r,t);let o=this.morphTargetInfluences;if(a&&o){ql.setScalar(0);for(let c=0,u=a.length;c<u;c++){let f=o[c];f!==0&&(Wh.fromBufferAttribute(a[c],t),l?ql.addScaledVector(Wh,f):ql.addScaledVector(Wh.sub(i),f))}i.add(ql)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Gl.copy(i.boundingSphere),Gl.applyMatrix4(r),Lr.copy(e.ray).recast(e.near),!(Gl.containsPoint(Lr.origin)===!1&&(Lr.intersectSphere(Gl,Lp)===null||Lr.origin.distanceToSquared(Lp)>(e.far-e.near)**2))&&(Pp.copy(r).invert(),Lr.copy(e.ray).applyMatrix4(Pp),!(i.boundingBox!==null&&Lr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Lr)))}_computeIntersections(e,t,i){let s,r=this.geometry,a=this.material,l=r.index,o=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,d=r.groups,g=r.drawRange;if(l!==null)if(Array.isArray(a))for(let m=0,b=d.length;m<b;m++){let x=d[m],v=a[x.materialIndex],A=Math.max(x.start,g.start),I=Math.min(l.count,Math.min(x.start+x.count,g.start+g.count));for(let C=A,L=I;C<L;C+=3){let T=l.getX(C),y=l.getX(C+1),F=l.getX(C+2);s=Jl(this,v,e,i,c,u,f,T,y,F),s&&(s.faceIndex=Math.floor(C/3),s.face.materialIndex=x.materialIndex,t.push(s))}}else{let m=Math.max(0,g.start),b=Math.min(l.count,g.start+g.count);for(let x=m,v=b;x<v;x+=3){let A=l.getX(x),I=l.getX(x+1),C=l.getX(x+2);s=Jl(this,a,e,i,c,u,f,A,I,C),s&&(s.faceIndex=Math.floor(x/3),t.push(s))}}else if(o!==void 0)if(Array.isArray(a))for(let m=0,b=d.length;m<b;m++){let x=d[m],v=a[x.materialIndex],A=Math.max(x.start,g.start),I=Math.min(o.count,Math.min(x.start+x.count,g.start+g.count));for(let C=A,L=I;C<L;C+=3){let T=C,y=C+1,F=C+2;s=Jl(this,v,e,i,c,u,f,T,y,F),s&&(s.faceIndex=Math.floor(C/3),s.face.materialIndex=x.materialIndex,t.push(s))}}else{let m=Math.max(0,g.start),b=Math.min(o.count,g.start+g.count);for(let x=m,v=b;x<v;x+=3){let A=x,I=x+1,C=x+2;s=Jl(this,a,e,i,c,u,f,A,I,C),s&&(s.faceIndex=Math.floor(x/3),t.push(s))}}}};function fx(n,e,t,i,s,r,a,l){let o;if(e.side===kn?o=i.intersectTriangle(a,r,s,!0,l):o=i.intersectTriangle(s,r,a,e.side===fr,l),o===null)return null;Zl.copy(l),Zl.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Zl);return c<t.near||c>t.far?null:{distance:c,point:Zl.clone(),object:n}}function Jl(n,e,t,i,s,r,a,l,o,c){n.getVertexAttribute("position",l,Vl),n.getVertexAttribute("position",o,Hl),n.getVertexAttribute("position",c,Wl);let u=fx(n,e,t,i,Vl,Hl,Wl,Bp);if(u){let f=new H;_o.getBarycoord(Bp,Vl,Hl,Wl,f),s&&(n.getVertexAttribute("uv",l,Xl),n.getVertexAttribute("uv",o,Yl),n.getVertexAttribute("uv",c,jl),u.uv=new qe().addScaledVector(Xl,f.x).addScaledVector(Yl,f.y).addScaledVector(jl,f.z)),r&&(n.getVertexAttribute("uv1",l,Xl),n.getVertexAttribute("uv1",o,Yl),n.getVertexAttribute("uv1",c,jl),u.uv1=new qe().addScaledVector(Xl,f.x).addScaledVector(Yl,f.y).addScaledVector(jl,f.z)),a&&(n.getVertexAttribute("normal",l,Dp),n.getVertexAttribute("normal",o,Np),n.getVertexAttribute("normal",c,Up),u.normal=new H().addScaledVector(Dp,f.x).addScaledVector(Np,f.y).addScaledVector(Up,f.z),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let d={a:l,b:o,c,normal:new H,materialIndex:0};_o.getNormal(Vl,Hl,Wl,d.normal),u.face=d,u.barycoord=f}return u}var Mo=class extends ci{constructor(e=null,t=1,i=1,s,r,a,l,o,c=gn,u=gn,f,d){super(null,a,l,o,c,u,s,r,f,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ba=class extends mn{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},da=new zt,Op=new zt,$l=[],zp=new ms,px=new zt,lo=new Bt,co=new Ns,gs=class extends Bt{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ba(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,px)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ms),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,da),zp.copy(e.boundingBox).applyMatrix4(da),this.boundingBox.union(zp)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ns),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,da),co.copy(e.boundingSphere).applyMatrix4(da),this.boundingSphere.union(co)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=e*r+1;for(let l=0;l<i.length;l++)i[l]=s[a+l]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(lo.geometry=this.geometry,lo.material=this.material,lo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),co.copy(this.boundingSphere),co.applyMatrix4(i),e.ray.intersectsSphere(co)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,da),Op.multiplyMatrices(i,da),lo.matrixWorld=Op,lo.raycast(e,$l);for(let a=0,l=$l.length;a<l;a++){let o=$l[a];o.instanceId=r,o.object=this,t.push(o)}$l.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new ba(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Mo(new Float32Array(s*this.count),s,this.count,Jc,ii));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let l=this.geometry.morphTargetsRelative?1:1-a,o=s*e;return r[o]=l,r.set(i,o+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Dr=new Ns,mx=new qe(.5,.5),Kl=new H,rr=class{constructor(e=new Ji,t=new Ji,i=new Ji,s=new Ji,r=new Ji,a=new Ji){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){let l=this.planes;return l[0].copy(e),l[1].copy(t),l[2].copy(i),l[3].copy(s),l[4].copy(r),l[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Pi,i=!1){let s=this.planes,r=e.elements,a=r[0],l=r[1],o=r[2],c=r[3],u=r[4],f=r[5],d=r[6],g=r[7],m=r[8],b=r[9],x=r[10],v=r[11],A=r[12],I=r[13],C=r[14],L=r[15];if(s[0].setComponents(c-a,g-u,v-m,L-A).normalize(),s[1].setComponents(c+a,g+u,v+m,L+A).normalize(),s[2].setComponents(c+l,g+f,v+b,L+I).normalize(),s[3].setComponents(c-l,g-f,v-b,L-I).normalize(),i)s[4].setComponents(o,d,x,C).normalize(),s[5].setComponents(c-o,g-d,v-x,L-C).normalize();else if(s[4].setComponents(c-o,g-d,v-x,L-C).normalize(),t===Pi)s[5].setComponents(c+o,g+d,v+x,L+C).normalize();else if(t===va)s[5].setComponents(o,d,x,C).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Dr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Dr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Dr)}intersectsSprite(e){Dr.center.set(0,0,0);let t=mx.distanceTo(e.center);return Dr.radius=.7071067811865476+t,Dr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Dr)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(Kl.x=s.normal.x>0?e.max.x:e.min.x,Kl.y=s.normal.y>0?e.max.y:e.min.y,Kl.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Kl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},kp=new zt,Mc=class n{constructor(){this.coordinateSystem=Pi,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];kp.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new rr),i[s].setFromProjectionMatrix(kp,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new rr),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new n().copy(this)}};var bc=class extends Us{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new et(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Gp=new zt,Qh=new yo,Ql=new Ns,ec=new H,bo=class extends ni{constructor(e=new An,t=new bc){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ql.copy(i.boundingSphere),Ql.applyMatrix4(s),Ql.radius+=r,e.ray.intersectsSphere(Ql)===!1)return;Gp.copy(s).invert(),Qh.copy(e.ray).applyMatrix4(Gp);let l=r/s.getMaxScaleOnAxis(),o=l*l,c=i.index,f=i.attributes.position;if(c!==null){let d=Math.max(0,a.start),g=Math.min(c.count,a.start+a.count);for(let m=d,b=g;m<b;m++){let x=c.getX(m);ec.fromBufferAttribute(f,x),Vp(ec,x,o,s,e,t,this)}}else{let d=Math.max(0,a.start),g=Math.min(f.count,a.start+a.count);for(let m=d,b=g;m<b;m++)ec.fromBufferAttribute(f,m),Vp(ec,m,o,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}};function Vp(n,e,t,i,s,r,a){let l=Qh.distanceSqToPoint(n);if(l<t){let o=new H;Qh.closestPointToPoint(n,o),o.applyMatrix4(i);let c=s.ray.origin.distanceTo(o);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(l),point:o,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var So=class extends ci{constructor(e=[],t=Gs,i,s,r,a,l,o,c,u){super(e,t,i,s,r,a,l,o,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};var Bs=class extends ci{constructor(e,t,i=Qi,s,r,a,l=gn,o=gn,c,u=fs,f=1){if(u!==fs&&u!==_s)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:f};super(d,s,r,a,l,o,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ya(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Ao=class extends Bs{constructor(e,t=Qi,i=Gs,s,r,a=gn,l=gn,o,c=fs){let u={width:e,height:e,depth:1},f=[u,u,u,u,u,u];super(e,e,t,i,s,r,a,l,o,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Eo=class extends ci{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},$i=class n extends An{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let l=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let o=[],c=[],u=[],f=[],d=0,g=0;m("z","y","x",-1,-1,i,t,e,a,r,0),m("z","y","x",1,-1,i,t,-e,a,r,1),m("x","z","y",1,1,e,i,t,s,a,2),m("x","z","y",1,-1,e,i,-t,s,a,3),m("x","y","z",1,-1,e,t,i,s,r,4),m("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(o),this.setAttribute("position",new Vt(c,3)),this.setAttribute("normal",new Vt(u,3)),this.setAttribute("uv",new Vt(f,2));function m(b,x,v,A,I,C,L,T,y,F,V){let B=C/y,q=L/F,Z=C/2,X=L/2,K=T/2,ne=y+1,ce=F+1,ie=0,he=0,re=new H;for(let ge=0;ge<ce;ge++){let Ue=ge*q-X;for(let Be=0;Be<ne;Be++){let pt=Be*B-Z;re[b]=pt*A,re[x]=Ue*I,re[v]=K,c.push(re.x,re.y,re.z),re[b]=0,re[x]=0,re[v]=T>0?1:-1,u.push(re.x,re.y,re.z),f.push(Be/y),f.push(1-ge/F),ie+=1}}for(let ge=0;ge<F;ge++)for(let Ue=0;Ue<y;Ue++){let Be=d+Ue+ne*ge,pt=d+Ue+ne*(ge+1),te=d+(Ue+1)+ne*(ge+1),we=d+(Ue+1)+ne*ge;o.push(Be,pt,we),o.push(pt,te,we),he+=6}l.addGroup(g,he,V),g+=he,d+=ie}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var ar=class n extends An{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,l=0,o=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:l,thetaLength:o};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],f=[],d=[],g=[],m=0,b=[],x=i/2,v=0;A(),a===!1&&(e>0&&I(!0),t>0&&I(!1)),this.setIndex(u),this.setAttribute("position",new Vt(f,3)),this.setAttribute("normal",new Vt(d,3)),this.setAttribute("uv",new Vt(g,2));function A(){let C=new H,L=new H,T=0,y=(t-e)/i;for(let F=0;F<=r;F++){let V=[],B=F/r,q=B*(t-e)+e;for(let Z=0;Z<=s;Z++){let X=Z/s,K=X*o+l,ne=Math.sin(K),ce=Math.cos(K);L.x=q*ne,L.y=-B*i+x,L.z=q*ce,f.push(L.x,L.y,L.z),C.set(ne,y,ce).normalize(),d.push(C.x,C.y,C.z),g.push(X,1-B),V.push(m++)}b.push(V)}for(let F=0;F<s;F++)for(let V=0;V<r;V++){let B=b[V][F],q=b[V+1][F],Z=b[V+1][F+1],X=b[V][F+1];(e>0||V!==0)&&(u.push(B,q,X),T+=3),(t>0||V!==r-1)&&(u.push(q,Z,X),T+=3)}c.addGroup(v,T,0),v+=T}function I(C){let L=m,T=new qe,y=new H,F=0,V=C===!0?e:t,B=C===!0?1:-1;for(let Z=1;Z<=s;Z++)f.push(0,x*B,0),d.push(0,B,0),g.push(.5,.5),m++;let q=m;for(let Z=0;Z<=s;Z++){let K=Z/s*o+l,ne=Math.cos(K),ce=Math.sin(K);y.x=V*ce,y.y=x*B,y.z=V*ne,f.push(y.x,y.y,y.z),d.push(0,B,0),T.x=ne*.5+.5,T.y=ce*.5*B+.5,g.push(T.x,T.y),m++}for(let Z=0;Z<s;Z++){let X=L+Z,K=q+Z;C===!0?u.push(K,K+1,X):u.push(K+1,K,X),F+=3}c.addGroup(v,F,C===!0?1:2),v+=F}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Os=class n extends ar{constructor(e=1,t=1,i=32,s=1,r=!1,a=0,l=Math.PI*2){super(0,e,t,i,s,r,a,l),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:l}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Sa=class n extends An{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],a=[];l(s),c(i),u(),this.setAttribute("position",new Vt(r,3)),this.setAttribute("normal",new Vt(r.slice(),3)),this.setAttribute("uv",new Vt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function l(A){let I=new H,C=new H,L=new H;for(let T=0;T<t.length;T+=3)g(t[T+0],I),g(t[T+1],C),g(t[T+2],L),o(I,C,L,A)}function o(A,I,C,L){let T=L+1,y=[];for(let F=0;F<=T;F++){y[F]=[];let V=A.clone().lerp(C,F/T),B=I.clone().lerp(C,F/T),q=T-F;for(let Z=0;Z<=q;Z++)Z===0&&F===T?y[F][Z]=V:y[F][Z]=V.clone().lerp(B,Z/q)}for(let F=0;F<T;F++)for(let V=0;V<2*(T-F)-1;V++){let B=Math.floor(V/2);V%2===0?(d(y[F][B+1]),d(y[F+1][B]),d(y[F][B])):(d(y[F][B+1]),d(y[F+1][B+1]),d(y[F+1][B]))}}function c(A){let I=new H;for(let C=0;C<r.length;C+=3)I.x=r[C+0],I.y=r[C+1],I.z=r[C+2],I.normalize().multiplyScalar(A),r[C+0]=I.x,r[C+1]=I.y,r[C+2]=I.z}function u(){let A=new H;for(let I=0;I<r.length;I+=3){A.x=r[I+0],A.y=r[I+1],A.z=r[I+2];let C=x(A)/2/Math.PI+.5,L=v(A)/Math.PI+.5;a.push(C,1-L)}m(),f()}function f(){for(let A=0;A<a.length;A+=6){let I=a[A+0],C=a[A+2],L=a[A+4],T=Math.max(I,C,L),y=Math.min(I,C,L);T>.9&&y<.1&&(I<.2&&(a[A+0]+=1),C<.2&&(a[A+2]+=1),L<.2&&(a[A+4]+=1))}}function d(A){r.push(A.x,A.y,A.z)}function g(A,I){let C=A*3;I.x=e[C+0],I.y=e[C+1],I.z=e[C+2]}function m(){let A=new H,I=new H,C=new H,L=new H,T=new qe,y=new qe,F=new qe;for(let V=0,B=0;V<r.length;V+=9,B+=6){A.set(r[V+0],r[V+1],r[V+2]),I.set(r[V+3],r[V+4],r[V+5]),C.set(r[V+6],r[V+7],r[V+8]),T.set(a[B+0],a[B+1]),y.set(a[B+2],a[B+3]),F.set(a[B+4],a[B+5]),L.copy(A).add(I).add(C).divideScalar(3);let q=x(L);b(T,B+0,A,q),b(y,B+2,I,q),b(F,B+4,C,q)}}function b(A,I,C,L){L<0&&A.x===1&&(a[I]=A.x-1),C.x===0&&C.z===0&&(a[I]=L/2/Math.PI+.5)}function x(A){return Math.atan2(A.z,-A.x)}function v(A){return Math.atan2(-A.y,Math.sqrt(A.x*A.x+A.z*A.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.detail)}},To=class n extends Sa{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=1/i,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-i,0,-s,i,0,s,-i,0,s,i,-s,-i,0,-s,i,0,s,-i,0,s,i,0,-i,0,-s,i,0,-s,-i,0,s,i,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}};var Di=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){vt("Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),s=0,r=i.length,a;t?a=t:a=e*i[r-1];let l=0,o=r-1,c;for(;l<=o;)if(s=Math.floor(l+(o-l)/2),c=i[s]-a,c<0)l=s+1;else if(c>0)o=s-1;else{o=s;break}if(s=o,i[s]===a)return s/(r-1);let u=i[s],d=i[s+1]-u,g=(a-u)/d;return(s+g)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),l=this.getPoint(r),o=t||(a.isVector2?new qe:new H);return o.copy(l).sub(a).normalize(),o}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new H,s=[],r=[],a=[],l=new H,o=new zt;for(let g=0;g<=e;g++){let m=g/e;s[g]=this.getTangentAt(m,new H)}r[0]=new H,a[0]=new H;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),f=Math.abs(s[0].y),d=Math.abs(s[0].z);u<=c&&(c=u,i.set(1,0,0)),f<=c&&(c=f,i.set(0,1,0)),d<=c&&i.set(0,0,1),l.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],l),a[0].crossVectors(s[0],r[0]);for(let g=1;g<=e;g++){if(r[g]=r[g-1].clone(),a[g]=a[g-1].clone(),l.crossVectors(s[g-1],s[g]),l.length()>Number.EPSILON){l.normalize();let m=Math.acos(Pt(s[g-1].dot(s[g]),-1,1));r[g].applyMatrix4(o.makeRotationAxis(l,m))}a[g].crossVectors(s[g],r[g])}if(t===!0){let g=Math.acos(Pt(r[0].dot(r[e]),-1,1));g/=e,s[0].dot(l.crossVectors(r[0],r[e]))>0&&(g=-g);for(let m=1;m<=e;m++)r[m].applyMatrix4(o.makeRotationAxis(s[m],g*m)),a[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},wo=class extends Di{constructor(e=0,t=0,i=1,s=1,r=0,a=Math.PI*2,l=!1,o=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=l,this.aRotation=o}getPoint(e,t=new qe){let i=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let l=this.aStartAngle+e*r,o=this.aX+this.xRadius*Math.cos(l),c=this.aY+this.yRadius*Math.sin(l);if(this.aRotation!==0){let u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),d=o-this.aX,g=c-this.aY;o=d*u-g*f+this.aX,c=d*f+g*u+this.aY}return i.set(o,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Sc=class extends wo{constructor(e,t,i,s,r,a){super(e,t,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Fd(){let n=0,e=0,t=0,i=0;function s(r,a,l,o){n=r,e=l,t=-3*r+3*a-2*l-o,i=2*r-2*a+l+o}return{initCatmullRom:function(r,a,l,o,c){s(a,l,c*(l-r),c*(o-a))},initNonuniformCatmullRom:function(r,a,l,o,c,u,f){let d=(a-r)/c-(l-r)/(c+u)+(l-a)/u,g=(l-a)/u-(o-a)/(u+f)+(o-l)/f;d*=u,g*=u,s(a,l,d,g)},calc:function(r){let a=r*r,l=a*r;return n+e*r+t*a+i*l}}}var Hp=new H,Wp=new H,Xh=new Fd,Yh=new Fd,jh=new Fd,zs=class extends Di{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new H){let i=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,l=Math.floor(a),o=a-l;this.closed?l+=l>0?0:(Math.floor(Math.abs(l)/r)+1)*r:o===0&&l===r-1&&(l=r-2,o=1);let c,u;this.closed||l>0?c=s[(l-1)%r]:(Wp.subVectors(s[0],s[1]).add(s[0]),c=Wp);let f=s[l%r],d=s[(l+1)%r];if(this.closed||l+2<r?u=s[(l+2)%r]:(Hp.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Hp),this.curveType==="centripetal"||this.curveType==="chordal"){let g=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(f),g),b=Math.pow(f.distanceToSquared(d),g),x=Math.pow(d.distanceToSquared(u),g);b<1e-4&&(b=1),m<1e-4&&(m=b),x<1e-4&&(x=b),Xh.initNonuniformCatmullRom(c.x,f.x,d.x,u.x,m,b,x),Yh.initNonuniformCatmullRom(c.y,f.y,d.y,u.y,m,b,x),jh.initNonuniformCatmullRom(c.z,f.z,d.z,u.z,m,b,x)}else this.curveType==="catmullrom"&&(Xh.initCatmullRom(c.x,f.x,d.x,u.x,this.tension),Yh.initCatmullRom(c.y,f.y,d.y,u.y,this.tension),jh.initCatmullRom(c.z,f.z,d.z,u.z,this.tension));return i.set(Xh.calc(o),Yh.calc(o),jh.calc(o)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new H().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Xp(n,e,t,i,s){let r=(i-e)*.5,a=(s-t)*.5,l=n*n,o=n*l;return(2*t-2*i+r+a)*o+(-3*t+3*i-2*r-a)*l+r*n+t}function gx(n,e){let t=1-n;return t*t*e}function xx(n,e){return 2*(1-n)*n*e}function vx(n,e){return n*n*e}function uo(n,e,t,i){return gx(n,e)+xx(n,t)+vx(n,i)}function _x(n,e){let t=1-n;return t*t*t*e}function yx(n,e){let t=1-n;return 3*t*t*n*e}function Mx(n,e){return 3*(1-n)*n*n*e}function bx(n,e){return n*n*n*e}function ho(n,e,t,i,s){return _x(n,e)+yx(n,t)+Mx(n,i)+bx(n,s)}var Ac=class extends Di{constructor(e=new qe,t=new qe,i=new qe,s=new qe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new qe){let i=t,s=this.v0,r=this.v1,a=this.v2,l=this.v3;return i.set(ho(e,s.x,r.x,a.x,l.x),ho(e,s.y,r.y,a.y,l.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ec=class extends Di{constructor(e=new H,t=new H,i=new H,s=new H){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new H){let i=t,s=this.v0,r=this.v1,a=this.v2,l=this.v3;return i.set(ho(e,s.x,r.x,a.x,l.x),ho(e,s.y,r.y,a.y,l.y),ho(e,s.z,r.z,a.z,l.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Tc=class extends Di{constructor(e=new qe,t=new qe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new qe){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new qe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},wc=class extends Di{constructor(e=new H,t=new H){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new H){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new H){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Cc=class extends Di{constructor(e=new qe,t=new qe,i=new qe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new qe){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(uo(e,s.x,r.x,a.x),uo(e,s.y,r.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Co=class extends Di{constructor(e=new H,t=new H,i=new H){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new H){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(uo(e,s.x,r.x,a.x),uo(e,s.y,r.y,a.y),uo(e,s.z,r.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Fc=class extends Di{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new qe){let i=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),l=r-a,o=s[a===0?a:a-1],c=s[a],u=s[a>s.length-2?s.length-1:a+1],f=s[a>s.length-3?s.length-1:a+2];return i.set(Xp(l,o.x,c.x,u.x,f.x),Xp(l,o.y,c.y,u.y,f.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new qe().fromArray(s))}return this}},Sx=Object.freeze({__proto__:null,ArcCurve:Sc,CatmullRomCurve3:zs,CubicBezierCurve:Ac,CubicBezierCurve3:Ec,EllipseCurve:wo,LineCurve:Tc,LineCurve3:wc,QuadraticBezierCurve:Cc,QuadraticBezierCurve3:Co,SplineCurve:Fc});var ks=class n extends Sa{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},Fo=class n extends An{constructor(e=[new qe(0,-.5),new qe(.5,0),new qe(0,.5)],t=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:s},t=Math.floor(t),s=Pt(s,0,Math.PI*2);let r=[],a=[],l=[],o=[],c=[],u=1/t,f=new H,d=new qe,g=new H,m=new H,b=new H,x=0,v=0;for(let A=0;A<=e.length-1;A++)switch(A){case 0:x=e[A+1].x-e[A].x,v=e[A+1].y-e[A].y,g.x=v*1,g.y=-x,g.z=v*0,b.copy(g),g.normalize(),o.push(g.x,g.y,g.z);break;case e.length-1:b.normalize(),o.push(b.x,b.y,b.z);break;default:x=e[A+1].x-e[A].x,v=e[A+1].y-e[A].y,g.x=v*1,g.y=-x,g.z=v*0,m.copy(g),g.x+=b.x,g.y+=b.y,g.z+=b.z,g.normalize(),o.push(g.x,g.y,g.z),b.copy(m)}for(let A=0;A<=t;A++){let I=i+A*u*s,C=Math.sin(I),L=Math.cos(I);for(let T=0;T<=e.length-1;T++){f.x=e[T].x*C,f.y=e[T].y,f.z=e[T].x*L,a.push(f.x,f.y,f.z),d.x=A/t,d.y=T/(e.length-1),l.push(d.x,d.y);let y=o[3*T+0]*C,F=o[3*T+1],V=o[3*T+0]*L;c.push(y,F,V)}}for(let A=0;A<t;A++)for(let I=0;I<e.length-1;I++){let C=I+A*e.length,L=C,T=C+e.length,y=C+e.length+1,F=C+1;r.push(L,T,F),r.push(y,F,T)}this.setIndex(r),this.setAttribute("position",new Vt(a,3)),this.setAttribute("uv",new Vt(l,2)),this.setAttribute("normal",new Vt(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}},Br=class n extends Sa{constructor(e=1,t=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},Or=class n extends An{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,a=t/2,l=Math.floor(i),o=Math.floor(s),c=l+1,u=o+1,f=e/l,d=t/o,g=[],m=[],b=[],x=[];for(let v=0;v<u;v++){let A=v*d-a;for(let I=0;I<c;I++){let C=I*f-r;m.push(C,-A,0),b.push(0,0,1),x.push(I/l),x.push(1-v/o)}}for(let v=0;v<o;v++)for(let A=0;A<l;A++){let I=A+c*v,C=A+c*(v+1),L=A+1+c*(v+1),T=A+1+c*v;g.push(I,C,T),g.push(C,L,T)}this.setIndex(g),this.setAttribute("position",new Vt(m,3)),this.setAttribute("normal",new Vt(b,3)),this.setAttribute("uv",new Vt(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var Ni=class n extends An{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,a=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:l},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let o=Math.min(a+l,Math.PI),c=0,u=[],f=new H,d=new H,g=[],m=[],b=[],x=[];for(let v=0;v<=i;v++){let A=[],I=v/i,C=a+I*l,L=e*Math.cos(C),T=Math.sqrt(e*e-L*L),y=0;v===0&&a===0?y=.5/t:v===i&&o===Math.PI&&(y=-.5/t);for(let F=0;F<=t;F++){let V=F/t,B=s+V*r;f.x=-T*Math.cos(B),f.y=L,f.z=T*Math.sin(B),m.push(f.x,f.y,f.z),d.copy(f).normalize(),b.push(d.x,d.y,d.z),x.push(V+y,1-I),A.push(c++)}u.push(A)}for(let v=0;v<i;v++)for(let A=0;A<t;A++){let I=u[v][A+1],C=u[v][A],L=u[v+1][A],T=u[v+1][A+1];(v!==0||a>0)&&g.push(I,C,T),(v!==i-1||o<Math.PI)&&g.push(C,L,T)}this.setIndex(g),this.setAttribute("position",new Vt(m,3)),this.setAttribute("normal",new Vt(b,3)),this.setAttribute("uv",new Vt(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Ki=class n extends An{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2,a=0,l=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r,thetaStart:a,thetaLength:l},i=Math.floor(i),s=Math.floor(s);let o=[],c=[],u=[],f=[],d=new H,g=new H,m=new H;for(let b=0;b<=i;b++){let x=a+b/i*l;for(let v=0;v<=s;v++){let A=v/s*r;g.x=(e+t*Math.cos(x))*Math.cos(A),g.y=(e+t*Math.cos(x))*Math.sin(A),g.z=t*Math.sin(x),c.push(g.x,g.y,g.z),d.x=e*Math.cos(A),d.y=e*Math.sin(A),m.subVectors(g,d).normalize(),u.push(m.x,m.y,m.z),f.push(v/s),f.push(b/i)}}for(let b=1;b<=i;b++)for(let x=1;x<=s;x++){let v=(s+1)*b+x-1,A=(s+1)*(b-1)+x-1,I=(s+1)*(b-1)+x,C=(s+1)*b+x;o.push(v,A,C),o.push(A,I,C)}this.setIndex(o),this.setAttribute("position",new Vt(c,3)),this.setAttribute("normal",new Vt(u,3)),this.setAttribute("uv",new Vt(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var or=class n extends An{constructor(e=new Co(new H(-1,-1,0),new H(-1,1,0),new H(1,1,0)),t=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let l=new H,o=new H,c=new qe,u=new H,f=[],d=[],g=[],m=[];b(),this.setIndex(m),this.setAttribute("position",new Vt(f,3)),this.setAttribute("normal",new Vt(d,3)),this.setAttribute("uv",new Vt(g,2));function b(){for(let I=0;I<t;I++)x(I);x(r===!1?t:0),A(),v()}function x(I){u=e.getPointAt(I/t,u);let C=a.normals[I],L=a.binormals[I];for(let T=0;T<=s;T++){let y=T/s*Math.PI*2,F=Math.sin(y),V=-Math.cos(y);o.x=V*C.x+F*L.x,o.y=V*C.y+F*L.y,o.z=V*C.z+F*L.z,o.normalize(),d.push(o.x,o.y,o.z),l.x=u.x+i*o.x,l.y=u.y+i*o.y,l.z=u.z+i*o.z,f.push(l.x,l.y,l.z)}}function v(){for(let I=1;I<=t;I++)for(let C=1;C<=s;C++){let L=(s+1)*(I-1)+(C-1),T=(s+1)*I+(C-1),y=(s+1)*I+C,F=(s+1)*(I-1)+C;m.push(L,T,F),m.push(T,y,F)}}function A(){for(let I=0;I<=t;I++)for(let C=0;C<=s;C++)c.x=I/t,c.y=C/s,g.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new Sx[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function Xr(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(Yp(s))s.isRenderTargetTexture?(vt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(Yp(s[0])){let r=[];for(let a=0,l=s.length;a<l;a++)r[a]=s[a].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function $n(n){let e={};for(let t=0;t<n.length;t++){let i=Xr(n[t]);for(let s in i)e[s]=i[s]}return e}function Yp(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Ax(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Rd(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Nt.workingColorSpace}var Bm={clone:Xr,merge:$n},Ex=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Tx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ui=class extends Us{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ex,this.fragmentShader=Tx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Xr(e.uniforms),this.uniformsGroups=Ax(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new et().setHex(s.value);break;case"v2":this.uniforms[i].value=new qe().fromArray(s.value);break;case"v3":this.uniforms[i].value=new H().fromArray(s.value);break;case"v4":this.uniforms[i].value=new $t().fromArray(s.value);break;case"m3":this.uniforms[i].value=new bt().fromArray(s.value);break;case"m4":this.uniforms[i].value=new zt().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Rc=class extends ui{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},bi=class extends Us{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new et(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new et(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ru,this.normalScale=new qe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Ic=class extends Us{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Sm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Pc=class extends Us{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function fa(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function tc(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var lr=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let a;t:{i:if(!(e<s)){for(let l=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===l)break;if(r=s,s=t[++i],e<s)break e}a=t.length;break t}if(!(e>=r)){let l=t[1];e<l&&(i=2,r=l);for(let o=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===o)break;if(s=r,r=t[--i-1],e>=r)break e}a=i,i=0;break t}break n}for(;i<a;){let l=i+a>>>1;e<t[l]?a=l:i=l+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Lc=class extends lr{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Jh,endingEnd:Jh}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,a=e+1,l=s[r],o=s[a];if(l===void 0)switch(this.getSettings_().endingStart){case $h:r=e,l=2*t-i;break;case Kh:r=s.length-2,l=t+s[r]-s[r+1];break;default:r=e,l=i}if(o===void 0)switch(this.getSettings_().endingEnd){case $h:a=e,o=2*i-t;break;case Kh:a=1,o=i+s[1]-s[0];break;default:a=e-1,o=t}let c=(i-t)*.5,u=this.valueSize;this._weightPrev=c/(t-l),this._weightNext=c/(o-i),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=e*l,c=o-l,u=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,g=this._weightNext,m=(i-t)/(s-t),b=m*m,x=b*m,v=-d*x+2*d*b-d*m,A=(1+d)*x+(-1.5-2*d)*b+(-.5+d)*m+1,I=(-1-g)*x+(1.5+g)*b+.5*m,C=g*x-g*b;for(let L=0;L!==l;++L)r[L]=v*a[u+L]+A*a[c+L]+I*a[o+L]+C*a[f+L];return r}},Dc=class extends lr{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=e*l,c=o-l,u=(i-t)/(s-t),f=1-u;for(let d=0;d!==l;++d)r[d]=a[c+d]*f+a[o+d]*u;return r}},Nc=class extends lr{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Uc=class extends lr{interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=e*l,c=o-l,u=this.inTangents,f=this.outTangents;if(!u||!f){let m=(i-t)/(s-t),b=1-m;for(let x=0;x!==l;++x)r[x]=a[c+x]*b+a[o+x]*m;return r}let d=l*2,g=e-1;for(let m=0;m!==l;++m){let b=a[c+m],x=a[o+m],v=g*d+m*2,A=f[v],I=f[v+1],C=e*d+m*2,L=u[C],T=u[C+1],y=Cx(i,t,A,L,s);r[m]=Om(y,b,I,T,x)}return r}};function Om(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function wx(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function Cx(n,e,t,i,s){let r=(n-e)/(s-e);for(let a=0;a<8;a++){let l=Om(r,e,t,i,s)-n;if(Math.abs(l)<1e-10)break;let o=wx(r,e,t,i,s);if(Math.abs(o)<1e-10)break;r=Math.max(0,Math.min(1,r-l/o))}return r}var Si=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=fa(t,this.TimeBufferType),this.values=fa(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:fa(e.times,Array),values:fa(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),tc(e.settings)&&(i.settings={inTangents:fa(e.settings.inTangents,Array),outTangents:fa(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Nc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Dc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Lc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Uc(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case fo:t=this.InterpolantFactoryMethodDiscrete;break;case gc:t=this.InterpolantFactoryMethodLinear;break;case rc:t=this.InterpolantFactoryMethodSmooth;break;case Zh:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return vt("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return fo;case this.InterpolantFactoryMethodLinear:return gc;case this.InterpolantFactoryMethodSmooth:return rc;case this.InterpolantFactoryMethodBezier:return Zh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;tc(this.settings)&&(jp(this.settings.inTangents,e),jp(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;tc(this.settings)&&(qp(this.settings.inTangents,e),qp(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let l=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*l,a*l)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(xt("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(xt("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let l=0;l!==r;l++){let o=i[l];if(typeof o=="number"&&isNaN(o)){xt("KeyframeTrack: Time is not a valid number.",this,l,o),e=!1;break}if(a!==null&&a>o){xt("KeyframeTrack: Out of order keys.",this,l,o,a),e=!1;break}a=o}if(s!==void 0&&Yg(s))for(let l=0,o=s.length;l!==o;++l){let c=s[l];if(isNaN(c)){xt("KeyframeTrack: Value is not a valid number.",this,l,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===rc,r=e.length-1,a=1;for(let l=1;l<r;++l){let o=!1,c=e[l],u=e[l+1];if(c!==u&&(l!==1||c!==e[0]))if(s)o=!0;else{let f=l*i,d=f-i,g=f+i;for(let m=0;m!==i;++m){let b=t[f+m];if(b!==t[d+m]||b!==t[g+m]){o=!0;break}}}if(o){if(l!==a){e[a]=e[l];let f=l*i,d=a*i;for(let g=0;g!==i;++g)t[d+g]=t[f+g]}++a}}if(r>0){e[a]=e[r];for(let l=r*i,o=a*i,c=0;c!==i;++c)t[o+c]=t[l+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,tc(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function jp(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function qp(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}Si.prototype.ValueTypeName="";Si.prototype.TimeBufferType=Float32Array;Si.prototype.ValueBufferType=Float32Array;Si.prototype.DefaultInterpolation=gc;var cr=class extends Si{constructor(e,t,i){super(e,t,i)}};cr.prototype.ValueTypeName="bool";cr.prototype.ValueBufferType=Array;cr.prototype.DefaultInterpolation=fo;cr.prototype.InterpolantFactoryMethodLinear=void 0;cr.prototype.InterpolantFactoryMethodSmooth=void 0;var Bc=class extends Si{constructor(e,t,i,s){super(e,t,i,s)}};Bc.prototype.ValueTypeName="color";var Oc=class extends Si{constructor(e,t,i,s){super(e,t,i,s)}};Oc.prototype.ValueTypeName="number";var zc=class extends lr{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=(i-t)/(s-t),c=e*l;for(let u=c+l;c!==u;c+=4)Ln.slerpFlat(r,0,a,c-l,a,c,o);return r}},Ro=class extends Si{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new zc(this.times,this.values,this.getValueSize(),e)}};Ro.prototype.ValueTypeName="quaternion";Ro.prototype.InterpolantFactoryMethodSmooth=void 0;var ur=class extends Si{constructor(e,t,i){super(e,t,i)}};ur.prototype.ValueTypeName="string";ur.prototype.ValueBufferType=Array;ur.prototype.DefaultInterpolation=fo;ur.prototype.InterpolantFactoryMethodLinear=void 0;ur.prototype.InterpolantFactoryMethodSmooth=void 0;var kc=class extends Si{constructor(e,t,i,s){super(e,t,i,s)}};kc.prototype.ValueTypeName="vector";var Gc=class{constructor(e,t,i){let s=this,r=!1,a=0,l=0,o,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(u){l++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,l),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,l),a===l&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),o?o(u):u},this.setURLModifier=function(u){return o=u,this},this.addHandler=function(u,f){return c.push(u,f),this},this.removeHandler=function(u){let f=c.indexOf(u);return f!==-1&&c.splice(f,2),this},this.getHandler=function(u){for(let f=0,d=c.length;f<d;f+=2){let g=c[f],m=c[f+1];if(g.global&&(g.lastIndex=0),g.test(u))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},zm=new Gc,Vc=class{constructor(e){this.manager=e!==void 0?e:zm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Vc.DEFAULT_MATERIAL_NAME="__DEFAULT";var Io=class extends ni{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new et(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},hr=class extends Io{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ni.DEFAULT_UP),this.updateMatrix(),this.groundColor=new et(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},qh=new zt,Zp=new H,Jp=new H,Hc=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new qe(512,512),this.mapType=hi,this.map=null,this.mapPass=null,this.matrix=new zt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new rr,this._frameExtents=new qe(1,1),this._viewportCount=1,this._viewports=[new $t(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Zp.setFromMatrixPosition(e.matrixWorld),t.position.copy(Zp),Jp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Jp),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){qh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(qh,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,l=s?s.w/r.y:1,o=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===va||e.reversedDepth?t.set(.5*a,0,0,.5*a+o,0,.5*l,0,.5*l+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+o,0,.5*l,0,.5*l+c,0,0,.5,.5,0,0,0,1),t.multiply(qh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},nc=new H,ic=new Ln,cs=new H,Po=class extends ni{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new zt,this.projectionMatrix=new zt,this.projectionMatrixInverse=new zt,this.coordinateSystem=Pi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(nc,ic,cs),cs.x===1&&cs.y===1&&cs.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(nc,ic,cs.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){let s=super.updateWorldMatrix(e,t,i);return this.matrixWorld.decompose(nc,ic,cs),cs.x===1&&cs.y===1&&cs.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(nc,ic,cs.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},sr=new H,$p=new qe,Kp=new qe,zn=class extends Po{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=xc*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(bh*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return xc*2*Math.atan(Math.tan(bh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){sr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(sr.x,sr.y).multiplyScalar(-e/sr.z),sr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(sr.x,sr.y).multiplyScalar(-e/sr.z)}getViewSize(e,t){return this.getViewBounds(e,$p,Kp),t.subVectors(Kp,$p)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(bh*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let o=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/o,t-=a.offsetY*i/c,s*=a.width/o,i*=a.height/c}let l=this.filmOffset;l!==0&&(r+=e*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Lo=class extends Po{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,l=s+t,o=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,l-=u*this.view.offsetY,o=l-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,l,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},ed=class extends Hc{constructor(){super(new Lo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},dr=class extends Io{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ni.DEFAULT_UP),this.updateMatrix(),this.target=new ni,this.shadow=new ed}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var pa=-90,ma=1,Aa=class extends ni{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new zn(pa,ma,e,t);s.layers=this.layers,this.add(s);let r=new zn(pa,ma,e,t);r.layers=this.layers,this.add(r);let a=new zn(pa,ma,e,t);a.layers=this.layers,this.add(a);let l=new zn(pa,ma,e,t);l.layers=this.layers,this.add(l);let o=new zn(pa,ma,e,t);o.layers=this.layers,this.add(o);let c=new zn(pa,ma,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,l,o]=t;for(let c of t)this.remove(c);if(e===Pi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(e===va)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,l,o,c,u]=this.children,f=e.getRenderTarget(),d=e.getActiveCubeFace(),g=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let b=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let x=!1;e.isWebGLRenderer===!0?x=e.state.buffers.depth.getReversed():x=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,3,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,4,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=b,e.setRenderTarget(i,5,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(f,d,g),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},Wc=class extends zn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Id="\\[\\]\\.:\\/",Fx=new RegExp("["+Id+"]","g"),Pd="[^"+Id+"]",Rx="[^"+Id.replace("\\.","")+"]",Ix=/((?:WC+[\/:])*)/.source.replace("WC",Pd),Px=/(WCOD+)?/.source.replace("WCOD",Rx),Lx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Pd),Dx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Pd),Nx=new RegExp("^"+Ix+Px+Lx+Dx+"$"),Ux=["material","materials","bones","map"],sc=["__proto__","constructor","prototype"],td=class{constructor(e,t,i){let s=i||on.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},on=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Fx,"")}static parseTrackName(e){let t=Nx.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Ux.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let l=r[a];if(l.name===t||l.uuid===t)return l;let o=i(l.children);if(o)return o}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){vt("PropertyBinding: No target node found for track: "+this.path+".");return}if(sc.includes(i)||sc.includes(t.objectIndex)||sc.includes(s)||sc.includes(r)){xt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){xt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){xt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){xt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){xt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){xt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){xt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){xt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;xt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let l=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?l=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let o=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){xt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){xt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){xt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}o=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(o=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(o=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[o],this.setValue=this.SetterByBindingTypeAndVersioning[o][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};on.Composite=td;on.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};on.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};on.prototype.GetterByBindingType=[on.prototype._getValue_direct,on.prototype._getValue_array,on.prototype._getValue_arrayElement,on.prototype._getValue_toArray];on.prototype.SetterByBindingTypeAndVersioning=[[on.prototype._setValue_direct,on.prototype._setValue_direct_setNeedsUpdate,on.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[on.prototype._setValue_array,on.prototype._setValue_array_setNeedsUpdate,on.prototype._setValue_array_setMatrixWorldNeedsUpdate],[on.prototype._setValue_arrayElement,on.prototype._setValue_arrayElement_setNeedsUpdate,on.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[on.prototype._setValue_fromArray,on.prototype._setValue_fromArray_setNeedsUpdate,on.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var tS=new Float32Array(1);var Od=class Od{constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};Od.prototype.isMatrix2=!0;var nd=Od;function Ld(n,e,t,i){let s=Bx(i);switch(t){case Md:return n*e;case Jc:return n*e/s.components*s.byteLength;case $c:return n*e/s.components*s.byteLength;case mr:return n*e*2/s.components*s.byteLength;case Kc:return n*e*2/s.components*s.byteLength;case bd:return n*e*3/s.components*s.byteLength;case ts:return n*e*4/s.components*s.byteLength;case Qc:return n*e*4/s.components*s.byteLength;case Bo:case Oo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case zo:case ko:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case tu:case iu:return Math.max(n,16)*Math.max(e,8)/4;case eu:case nu:return Math.max(n,8)*Math.max(e,8)/2;case su:case ru:case ou:case lu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case au:case Go:case cu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case uu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case hu:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case du:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case fu:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case pu:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case mu:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case gu:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case xu:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case vu:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case _u:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case yu:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Mu:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case bu:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Su:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Au:case Eu:case Tu:return Math.ceil(n/4)*Math.ceil(e/4)*16;case wu:case Cu:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Vo:case Fu:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Bx(n){switch(n){case hi:case xd:return{byteLength:1,components:1};case wa:case vd:case es:return{byteLength:2,components:1};case qc:case Zc:return{byteLength:2,components:4};case Qi:case jc:case ii:return{byteLength:4,components:1};case _d:case yd:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?vt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function o0(){let n=null,e=!1,t=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function Xx(n){let e=new WeakMap;function t(o,c){let u=o.array,f=o.usage,d=u.byteLength,g=n.createBuffer();n.bindBuffer(c,g),n.bufferData(c,u,f),o.onUploadCallback();let m;if(u instanceof Float32Array)m=n.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)m=n.HALF_FLOAT;else if(u instanceof Uint16Array)m=n.UNSIGNED_SHORT;else if(u instanceof Int16Array)m=n.SHORT;else if(u instanceof Uint32Array)m=n.UNSIGNED_INT;else if(u instanceof Int32Array)m=n.INT;else if(u instanceof Int8Array)m=n.BYTE;else if(u instanceof Uint8Array)m=n.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)m=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:g,type:m,bytesPerElement:u.BYTES_PER_ELEMENT,version:o.version,size:d}}function i(o,c,u){let f=c.array,d=c.updateRanges;if(n.bindBuffer(u,o),d.length===0)n.bufferSubData(u,0,f);else{d.sort(s);let g=0;for(let m=1;m<d.length;m++){let b=d[g],x=d[m];x.start<=b.start+b.count+1?b.count=Math.max(b.count,x.start+x.count-b.start):(++g,d[g]=x)}d.length=g+1;for(let m=0,b=d.length;m<b;m++){let x=d[m];n.bufferSubData(u,x.start*f.BYTES_PER_ELEMENT,f,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o,c){return o.start-c.start}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(n.deleteBuffer(c.buffer),e.delete(o))}function l(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let f=e.get(o);(!f||f.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let u=e.get(o);if(u===void 0)e.set(o,t(o,c));else if(u.version<o.version){if(u.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,o,c),u.version=o.version}}return{get:r,remove:a,update:l}}var Yx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,jx=`#ifdef USE_ALPHAHASH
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
#endif`,qx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Zx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Jx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,$x=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Kx=`#ifdef USE_AOMAP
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
#endif`,Qx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ev=`#ifdef USE_BATCHING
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
#endif`,tv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,nv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,iv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,sv=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,rv=`#ifdef USE_IRIDESCENCE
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
#endif`,av=`#ifdef USE_BUMPMAP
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
#endif`,ov=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,lv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,cv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,uv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,hv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,dv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,fv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,pv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,mv=`#define PI 3.141592653589793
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
} // validated`,gv=`vec3 transformedNormal = objectNormal;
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
#endif`,xv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,vv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,_v=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,yv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Mv="gl_FragColor = linearToOutputTexel( gl_FragColor );",bv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Sv=`#ifdef USE_ENVMAP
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
#endif`,Av=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Ev=`#ifdef USE_ENVMAP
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
#endif`,Tv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,wv=`#ifdef USE_ENVMAP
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
#endif`,Cv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Fv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Rv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Iv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Pv=`#ifdef USE_GRADIENTMAP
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
}`,Lv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Dv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Nv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Uv=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Bv=`#ifdef USE_ANISOTROPY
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
#endif`,Ov=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,zv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,kv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Gv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Vv=`PhysicalMaterial material;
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
#endif`,Hv=`uniform sampler2D dfgLUT;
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
}`,Wv=`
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
#endif`,Xv=`#if defined( RE_IndirectDiffuse )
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
#endif`,Yv=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,jv=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,qv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Zv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Jv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$v=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Kv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Qv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,e_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,t_=`#if defined( USE_POINTS_UV )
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
#endif`,n_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,i_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,s_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,r_=`#if defined( USE_MORPHCOLORS )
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
#endif`,a_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,o_=`#ifdef USE_MORPHTARGETS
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
#endif`,l_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,c_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,u_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,h_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,d_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,f_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,p_=`#ifdef USE_NORMALMAP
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
#endif`,m_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,g_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,x_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,v_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,__=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,y_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,M_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,b_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,S_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,A_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,E_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,T_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,w_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,C_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,F_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,R_=`float getShadowMask() {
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
}`,I_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,P_=`#ifdef USE_SKINNING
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
#endif`,L_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,D_=`#ifdef USE_SKINNING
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
#endif`,N_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,U_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,B_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,O_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,z_=`#ifdef USE_TRANSMISSION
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
#endif`,k_=`#ifdef USE_TRANSMISSION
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
#endif`,G_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,V_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,H_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,W_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,X_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Y_=`uniform sampler2D t2D;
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
}`,j_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,q_=`uniform float backgroundBlurriness;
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
}`,Z_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,J_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$_=`#include <common>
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
}`,K_=`#if DEPTH_PACKING == 3200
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
}`,Q_=`#define DISTANCE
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
}`,e1=`#define DISTANCE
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
}`,t1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,n1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,i1=`uniform float scale;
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
}`,s1=`uniform vec3 diffuse;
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
}`,r1=`#include <common>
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
}`,a1=`uniform vec3 diffuse;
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
}`,o1=`#define LAMBERT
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
}`,l1=`#define LAMBERT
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
}`,c1=`#define MATCAP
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
}`,u1=`#define MATCAP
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
}`,h1=`#define NORMAL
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
}`,d1=`#define NORMAL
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
}`,f1=`#define PHONG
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
}`,p1=`#define PHONG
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
}`,m1=`#define STANDARD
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
}`,g1=`#define STANDARD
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
}`,x1=`#define TOON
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
}`,v1=`#define TOON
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
}`,_1=`uniform float size;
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
}`,y1=`uniform vec3 diffuse;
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
}`,M1=`#include <common>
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
}`,b1=`uniform vec3 color;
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
}`,S1=`uniform float rotation;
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
}`,A1=`uniform vec3 diffuse;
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
}`,Ct={alphahash_fragment:Yx,alphahash_pars_fragment:jx,alphamap_fragment:qx,alphamap_pars_fragment:Zx,alphatest_fragment:Jx,alphatest_pars_fragment:$x,aomap_fragment:Kx,aomap_pars_fragment:Qx,batching_pars_vertex:ev,batching_vertex:tv,begin_vertex:nv,beginnormal_vertex:iv,bsdfs:sv,iridescence_fragment:rv,bumpmap_pars_fragment:av,clipping_planes_fragment:ov,clipping_planes_pars_fragment:lv,clipping_planes_pars_vertex:cv,clipping_planes_vertex:uv,color_fragment:hv,color_pars_fragment:dv,color_pars_vertex:fv,color_vertex:pv,common:mv,defaultnormal_vertex:gv,displacementmap_pars_vertex:xv,displacementmap_vertex:vv,emissivemap_fragment:_v,emissivemap_pars_fragment:yv,colorspace_fragment:Mv,colorspace_pars_fragment:bv,envmap_fragment:Sv,envmap_common_pars_fragment:Av,envmap_pars_fragment:Ev,envmap_pars_vertex:Tv,envmap_physical_pars_fragment:Bv,envmap_vertex:wv,fog_vertex:Cv,fog_pars_vertex:Fv,fog_fragment:Rv,fog_pars_fragment:Iv,gradientmap_pars_fragment:Pv,lightmap_pars_fragment:Lv,lights_lambert_fragment:Dv,lights_lambert_pars_fragment:Nv,lights_pars_begin:Uv,lights_toon_fragment:Ov,lights_toon_pars_fragment:zv,lights_phong_fragment:kv,lights_phong_pars_fragment:Gv,lights_physical_fragment:Vv,lights_physical_pars_fragment:Hv,lights_fragment_begin:Wv,lights_fragment_maps:Xv,lights_fragment_end:Yv,lightprobes_pars_fragment:jv,logdepthbuf_fragment:qv,logdepthbuf_pars_fragment:Zv,logdepthbuf_pars_vertex:Jv,logdepthbuf_vertex:$v,map_fragment:Kv,map_pars_fragment:Qv,map_particle_fragment:e_,map_particle_pars_fragment:t_,metalnessmap_fragment:n_,metalnessmap_pars_fragment:i_,morphinstance_vertex:s_,morphcolor_vertex:r_,morphnormal_vertex:a_,morphtarget_pars_vertex:o_,morphtarget_vertex:l_,normal_fragment_begin:c_,normal_fragment_maps:u_,normal_pars_fragment:h_,normal_pars_vertex:d_,normal_vertex:f_,normalmap_pars_fragment:p_,clearcoat_normal_fragment_begin:m_,clearcoat_normal_fragment_maps:g_,clearcoat_pars_fragment:x_,iridescence_pars_fragment:v_,opaque_fragment:__,packing:y_,premultiplied_alpha_fragment:M_,project_vertex:b_,dithering_fragment:S_,dithering_pars_fragment:A_,roughnessmap_fragment:E_,roughnessmap_pars_fragment:T_,shadowmap_pars_fragment:w_,shadowmap_pars_vertex:C_,shadowmap_vertex:F_,shadowmask_pars_fragment:R_,skinbase_vertex:I_,skinning_pars_vertex:P_,skinning_vertex:L_,skinnormal_vertex:D_,specularmap_fragment:N_,specularmap_pars_fragment:U_,tonemapping_fragment:B_,tonemapping_pars_fragment:O_,transmission_fragment:z_,transmission_pars_fragment:k_,uv_pars_fragment:G_,uv_pars_vertex:V_,uv_vertex:H_,worldpos_vertex:W_,background_vert:X_,background_frag:Y_,backgroundCube_vert:j_,backgroundCube_frag:q_,cube_vert:Z_,cube_frag:J_,depth_vert:$_,depth_frag:K_,distance_vert:Q_,distance_frag:e1,equirect_vert:t1,equirect_frag:n1,linedashed_vert:i1,linedashed_frag:s1,meshbasic_vert:r1,meshbasic_frag:a1,meshlambert_vert:o1,meshlambert_frag:l1,meshmatcap_vert:c1,meshmatcap_frag:u1,meshnormal_vert:h1,meshnormal_frag:d1,meshphong_vert:f1,meshphong_frag:p1,meshphysical_vert:m1,meshphysical_frag:g1,meshtoon_vert:x1,meshtoon_frag:v1,points_vert:_1,points_frag:y1,shadow_vert:M1,shadow_frag:b1,sprite_vert:S1,sprite_frag:A1},Yo=class extends yi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new So(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new $i(5,5,5),r=new ui({name:"CubemapFromEquirect",uniforms:Xr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:kn,blending:kr});r.uniforms.tEquirect.value=t;let a=new Bt(s,r),l=t.minFilter;return t.minFilter===Hr&&(t.minFilter=ti),new Aa(1,10,this).update(e,a),t.minFilter=l,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}},Du=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Aa(1,10,null),this._boxMesh=new Bt(new $i(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let i;return e.mapping===Gs||e.mapping===pr?(this._cubemapMaterial===null&&(this._cubemapMaterial=Gm(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=km(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(t,0,i),t}render(e,t,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Gm(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=km(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Nu(n,e,t){return new Yo(n,{minFilter:Hr,generateMipmaps:e,type:es,colorSpace:po,depthBuffer:t})}function Ia(n,e,t){return new ui({name:n,uniforms:e,vertexShader:Ct.cube_vert,fragmentShader:t,side:kn,blending:kr,depthTest:!1,depthWrite:!1})}function km(n){return Ia(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Gm(n){return Ia(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var E1=256,Vm=256,T1=512,Gd=class{constructor(e){this._cubeMapGenerator=new Du(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,i=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Iu(6/r),16),E1),l=Math.min(2*a,Vm),o=2/l,c=2/a,u=Math.max(Math.sqrt(Math.max(r*r-c*c/3-o*o/6,0)),.25*c);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=Nu(a,!1,!1),i.texture.minFilter=ti);let f=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=w1());let d=this._blurMaterial.uniforms;return d.envMap.value=f.texture,d.falloff.value=-.5/(u*u),d.level.value=Math.log2(f.width/l),d.sourceSize.value=l,d.radius.value=a>16?Math.ceil(4*u/o):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===Gs||e.mapping===pr?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Iu(s),Vm),T1);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Nu(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function w1(){return Ia("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Oe={common:{diffuse:{value:new et(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new bt},alphaMap:{value:null},alphaMapTransform:{value:new bt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new bt}},envmap:{envMap:{value:null},envMapRotation:{value:new bt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new bt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new bt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new bt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new bt},normalScale:{value:new qe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new bt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new bt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new bt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new bt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new et(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new et(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new bt},alphaTest:{value:0},uvTransform:{value:new bt}},sprite:{diffuse:{value:new et(16777215)},opacity:{value:1},center:{value:new qe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new bt},alphaMap:{value:null},alphaMapTransform:{value:new bt},alphaTest:{value:0}}},Ms={basic:{uniforms:$n([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.fog]),vertexShader:Ct.meshbasic_vert,fragmentShader:Ct.meshbasic_frag},lambert:{uniforms:$n([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,Oe.lights,{emissive:{value:new et(0)},envMapIntensity:{value:1}}]),vertexShader:Ct.meshlambert_vert,fragmentShader:Ct.meshlambert_frag},phong:{uniforms:$n([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,Oe.lights,{emissive:{value:new et(0)},specular:{value:new et(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ct.meshphong_vert,fragmentShader:Ct.meshphong_frag},standard:{uniforms:$n([Oe.common,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.roughnessmap,Oe.metalnessmap,Oe.fog,Oe.lights,{emissive:{value:new et(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ct.meshphysical_vert,fragmentShader:Ct.meshphysical_frag},toon:{uniforms:$n([Oe.common,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.gradientmap,Oe.fog,Oe.lights,{emissive:{value:new et(0)}}]),vertexShader:Ct.meshtoon_vert,fragmentShader:Ct.meshtoon_frag},matcap:{uniforms:$n([Oe.common,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,{matcap:{value:null}}]),vertexShader:Ct.meshmatcap_vert,fragmentShader:Ct.meshmatcap_frag},points:{uniforms:$n([Oe.points,Oe.fog]),vertexShader:Ct.points_vert,fragmentShader:Ct.points_frag},dashed:{uniforms:$n([Oe.common,Oe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ct.linedashed_vert,fragmentShader:Ct.linedashed_frag},depth:{uniforms:$n([Oe.common,Oe.displacementmap]),vertexShader:Ct.depth_vert,fragmentShader:Ct.depth_frag},normal:{uniforms:$n([Oe.common,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,{opacity:{value:1}}]),vertexShader:Ct.meshnormal_vert,fragmentShader:Ct.meshnormal_frag},sprite:{uniforms:$n([Oe.sprite,Oe.fog]),vertexShader:Ct.sprite_vert,fragmentShader:Ct.sprite_frag},background:{uniforms:{uvTransform:{value:new bt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ct.background_vert,fragmentShader:Ct.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new bt}},vertexShader:Ct.backgroundCube_vert,fragmentShader:Ct.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ct.cube_vert,fragmentShader:Ct.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ct.equirect_vert,fragmentShader:Ct.equirect_frag},distance:{uniforms:$n([Oe.common,Oe.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ct.distance_vert,fragmentShader:Ct.distance_frag},shadow:{uniforms:$n([Oe.lights,Oe.fog,{color:{value:new et(0)},opacity:{value:1}}]),vertexShader:Ct.shadow_vert,fragmentShader:Ct.shadow_frag}};Ms.physical={uniforms:$n([Ms.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new bt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new bt},clearcoatNormalScale:{value:new qe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new bt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new bt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new bt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new bt},sheen:{value:0},sheenColor:{value:new et(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new bt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new bt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new bt},transmissionSamplerSize:{value:new qe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new bt},attenuationDistance:{value:0},attenuationColor:{value:new et(0)},specularColor:{value:new et(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new bt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new bt},anisotropyVector:{value:new qe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new bt}}]),vertexShader:Ct.meshphysical_vert,fragmentShader:Ct.meshphysical_frag};var Pu={r:0,b:0,g:0},C1=new zt,l0=new bt;l0.set(-1,0,0,0,1,0,0,0,1);function F1(n,e,t,i,s,r){let a=new et(0),l=s===!0?0:1,o,c,u=null,f=0,d=null,g=new WeakMap,m=null;function b(L){let T=L.isScene===!0?L.background:null;if(T&&T.isTexture){let y=T.mapping;(y===Gs||y===pr||y===No||y===Uo)&&L.backgroundBlurriness>0&&T.isPMREMTexture===!1?T=x(L):T=e.get(T)}return T}function x(L){let T=L.background,y=g.get(L);y===void 0&&(y={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){y.texture.removeEventListener("dispose",y.onTextureDispose),y.texture=null,y.renderTarget.dispose(),y.renderTarget=null}},g.set(L,y));let F=L.backgroundBlurriness;if(y.texture!==T||y.version!==T.pmremVersion||y.blurriness!==F){let V=T.image;if(!(V&&(T.isCubeTexture===!0?V.length===6&&V.includes(void 0)===!1:V.height>0)))return null;m===null&&(m=new Gd(n)),y.renderTarget=m.fromTexture(T,F,y.renderTarget),y.texture!==T&&(y.texture!==null&&y.texture.removeEventListener("dispose",y.onTextureDispose),T.addEventListener("dispose",y.onTextureDispose),y.texture=T),y.version=T.pmremVersion,y.blurriness=F}return y.renderTarget.texture}function v(L){let T=!1,y=b(L);y===null?I(a,l):y&&y.isColor&&(I(y,1),T=!0);let F=n.xr.getEnvironmentBlendMode();F==="additive"?t.buffers.color.setClear(0,0,0,1,r):F==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||T)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function A(L,T){let y=b(T);y&&y.isCubeTexture?(c===void 0&&(c=new Bt(new $i(1,1,1),new ui({name:"BackgroundCubeMaterial",uniforms:Xr(Ms.backgroundCube.uniforms),vertexShader:Ms.backgroundCube.vertexShader,fragmentShader:Ms.backgroundCube.fragmentShader,side:kn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(F,V,B){this.matrixWorld.copyPosition(B.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=y,c.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(C1.makeRotationFromEuler(T.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(l0),c.material.toneMapped=Nt.getTransfer(y.colorSpace)!==Yt,(u!==y||f!==y.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,u=y,f=y.version,d=n.toneMapping),c.layers.enableAll(),L.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(o===void 0&&(o=new Bt(new Or(2,2),new ui({name:"BackgroundMaterial",uniforms:Xr(Ms.background.uniforms),vertexShader:Ms.background.vertexShader,fragmentShader:Ms.background.fragmentShader,side:fr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),o.geometry.deleteAttribute("normal"),Object.defineProperty(o.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(o)),o.material.uniforms.t2D.value=y,o.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,o.material.toneMapped=Nt.getTransfer(y.colorSpace)!==Yt,y.matrixAutoUpdate===!0&&y.updateMatrix(),o.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||f!==y.version||d!==n.toneMapping)&&(o.material.needsUpdate=!0,u=y,f=y.version,d=n.toneMapping),o.layers.enableAll(),L.unshift(o,o.geometry,o.material,0,0,null))}function I(L,T){L.getRGB(Pu,Rd(n)),t.buffers.color.setClear(Pu.r,Pu.g,Pu.b,T,r)}function C(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),o!==void 0&&(o.geometry.dispose(),o.material.dispose(),o=void 0),g=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return a},setClearColor:function(L,T=1){a.set(L),l=T,I(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(L){l=L,I(a,l)},render:v,addToRenderList:A,dispose:C}}function R1(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,a=!1;function l(q,Z,X,K,ne){let ce=!1,ie=f(q,K,X,Z);r!==ie&&(r=ie,c(r.object)),ce=g(q,K,X,ne),ce&&m(q,K,X,ne),ne!==null&&e.update(ne,n.ELEMENT_ARRAY_BUFFER),(ce||a)&&(a=!1,C(q,Z,X,K),ne!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(ne).buffer))}function o(){return n.createVertexArray()}function c(q){return n.bindVertexArray(q)}function u(q){return n.deleteVertexArray(q)}function f(q,Z,X,K){let ne=K.wireframe===!0,ce=i[Z.id];ce===void 0&&(ce={},i[Z.id]=ce);let ie=q.isInstancedMesh===!0?q.id:0,he=ce[ie];he===void 0&&(he={},ce[ie]=he);let re=he[X.id];re===void 0&&(re={},he[X.id]=re);let ge=re[ne];return ge===void 0&&(ge=d(o()),re[ne]=ge),ge}function d(q){let Z=[],X=[],K=[];for(let ne=0;ne<t;ne++)Z[ne]=0,X[ne]=0,K[ne]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:Z,enabledAttributes:X,attributeDivisors:K,object:q,attributes:{},index:null}}function g(q,Z,X,K){let ne=r.attributes,ce=Z.attributes,ie=0,he=X.getAttributes();for(let re in he)if(he[re].location>=0){let Ue=ne[re],Be=ce[re];if(Be===void 0&&(re==="instanceMatrix"&&q.instanceMatrix&&(Be=q.instanceMatrix),re==="instanceColor"&&q.instanceColor&&(Be=q.instanceColor)),Ue===void 0||Ue.attribute!==Be||Be&&Ue.data!==Be.data)return!0;ie++}return r.attributesNum!==ie||r.index!==K}function m(q,Z,X,K){let ne={},ce=Z.attributes,ie=0,he=X.getAttributes();for(let re in he)if(he[re].location>=0){let Ue=ce[re];Ue===void 0&&(re==="instanceMatrix"&&q.instanceMatrix&&(Ue=q.instanceMatrix),re==="instanceColor"&&q.instanceColor&&(Ue=q.instanceColor));let Be={};Be.attribute=Ue,Ue&&Ue.data&&(Be.data=Ue.data),ne[re]=Be,ie++}r.attributes=ne,r.attributesNum=ie,r.index=K}function b(){let q=r.newAttributes;for(let Z=0,X=q.length;Z<X;Z++)q[Z]=0}function x(q){v(q,0)}function v(q,Z){let X=r.newAttributes,K=r.enabledAttributes,ne=r.attributeDivisors;X[q]=1,K[q]===0&&(n.enableVertexAttribArray(q),K[q]=1),ne[q]!==Z&&(n.vertexAttribDivisor(q,Z),ne[q]=Z)}function A(){let q=r.newAttributes,Z=r.enabledAttributes;for(let X=0,K=Z.length;X<K;X++)Z[X]!==q[X]&&(n.disableVertexAttribArray(X),Z[X]=0)}function I(q,Z,X,K,ne,ce,ie){ie===!0?n.vertexAttribIPointer(q,Z,X,ne,ce):n.vertexAttribPointer(q,Z,X,K,ne,ce)}function C(q,Z,X,K){b();let ne=K.attributes,ce=X.getAttributes(),ie=Z.defaultAttributeValues;for(let he in ce){let re=ce[he];if(re.location>=0){let ge=ne[he];if(ge===void 0&&(he==="instanceMatrix"&&q.instanceMatrix&&(ge=q.instanceMatrix),he==="instanceColor"&&q.instanceColor&&(ge=q.instanceColor)),ge!==void 0){let Ue=ge.normalized,Be=ge.itemSize,pt=e.get(ge);if(pt===void 0)continue;let te=pt.buffer,we=pt.type,Xe=pt.bytesPerElement,nt=we===n.INT||we===n.UNSIGNED_INT||ge.gpuType===jc;if(ge.isInterleavedBufferAttribute){let De=ge.data,_t=De.isInterleavedBuffer===!0?De.stride:De.itemSize,pn=ge.offset;if(De.isInstancedInterleavedBuffer||De.isInstancedBufferAttribute){for(let it=0;it<re.locationSize;it++)v(re.location+it,De.meshPerAttribute);q.isInstancedMesh!==!0&&K._maxInstanceCount===void 0&&(K._maxInstanceCount=De.meshPerAttribute*De.count)}else for(let it=0;it<re.locationSize;it++)x(re.location+it);n.bindBuffer(n.ARRAY_BUFFER,te);for(let it=0;it<re.locationSize;it++)I(re.location+it,Be/re.locationSize,we,Ue,_t*Xe,(pn+Be/re.locationSize*it)*Xe,nt)}else{if(ge.isInstancedBufferAttribute){for(let De=0;De<re.locationSize;De++)v(re.location+De,ge.meshPerAttribute);q.isInstancedMesh!==!0&&K._maxInstanceCount===void 0&&(K._maxInstanceCount=ge.meshPerAttribute*ge.count)}else for(let De=0;De<re.locationSize;De++)x(re.location+De);n.bindBuffer(n.ARRAY_BUFFER,te);for(let De=0;De<re.locationSize;De++)I(re.location+De,Be/re.locationSize,we,Ue,Be*Xe,Be/re.locationSize*De*Xe,nt)}}else if(ie!==void 0){let Ue=ie[he];if(Ue!==void 0)switch(Ue.length){case 2:n.vertexAttrib2fv(re.location,Ue);break;case 3:n.vertexAttrib3fv(re.location,Ue);break;case 4:n.vertexAttrib4fv(re.location,Ue);break;default:n.vertexAttrib1fv(re.location,Ue)}}}}A()}function L(){V();for(let q in i){let Z=i[q];for(let X in Z){let K=Z[X];for(let ne in K){let ce=K[ne];for(let ie in ce)u(ce[ie].object),delete ce[ie];delete K[ne]}}delete i[q]}}function T(q){if(i[q.id]===void 0)return;let Z=i[q.id];for(let X in Z){let K=Z[X];for(let ne in K){let ce=K[ne];for(let ie in ce)u(ce[ie].object),delete ce[ie];delete K[ne]}}delete i[q.id]}function y(q){for(let Z in i){let X=i[Z];for(let K in X){let ne=X[K];if(ne[q.id]===void 0)continue;let ce=ne[q.id];for(let ie in ce)u(ce[ie].object),delete ce[ie];delete ne[q.id]}}}function F(q){for(let Z in i){let X=i[Z],K=q.isInstancedMesh===!0?q.id:0,ne=X[K];if(ne!==void 0){for(let ce in ne){let ie=ne[ce];for(let he in ie)u(ie[he].object),delete ie[he];delete ne[ce]}delete X[K],Object.keys(X).length===0&&delete i[Z]}}}function V(){B(),a=!0,r!==s&&(r=s,c(r.object))}function B(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:l,reset:V,resetDefaultState:B,dispose:L,releaseStatesOfGeometry:T,releaseStatesOfObject:F,releaseStatesOfProgram:y,initAttributes:b,enableAttribute:x,disableUnusedAttributes:A}}function I1(n,e,t){let i;function s(o){i=o}function r(o,c){n.drawArrays(i,o,c),t.update(c,i,1)}function a(o,c,u){u!==0&&(n.drawArraysInstanced(i,o,c,u),t.update(c,i,u))}function l(o,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,o,0,c,0,u);let d=0;for(let g=0;g<u;g++)d+=c[g];t.update(d,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=l}function P1(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let y=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(y){return!(y!==ts&&i.convert(y)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(y){let F=y===es&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(y!==hi&&y!==ii&&!F&&i.convert(y)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function o(y){if(y==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=o(c);u!==c&&(vt("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&vt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&vt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let g=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=n.getParameter(n.MAX_TEXTURE_SIZE),x=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),v=n.getParameter(n.MAX_VERTEX_ATTRIBS),A=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),I=n.getParameter(n.MAX_VARYING_VECTORS),C=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),L=n.getParameter(n.MAX_SAMPLES),T=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:o,textureFormatReadable:a,textureTypeReadable:l,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:g,maxVertexTextures:m,maxTextureSize:b,maxCubemapSize:x,maxAttributes:v,maxVertexUniforms:A,maxVaryings:I,maxFragmentUniforms:C,maxSamples:L,samples:T}}function L1(n){let e=this,t=null,i=0,s=!1,r=!1,a=new Ji,l=new bt,o={value:null,needsUpdate:!1};this.uniform=o,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let g=f.length!==0||d||i!==0||s;return s=d,i=f.length,g},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,d){t=u(f,d,0)},this.setState=function(f,d,g){let m=f.clippingPlanes,b=f.clipIntersection,x=f.clipShadows,v=n.get(f);if(!s||m===null||m.length===0||r&&!x)r?u(null):c();else{let A=r?0:i,I=A*4,C=v.clippingState||null;o.value=C,C=u(m,d,I,g);for(let L=0;L!==I;++L)C[L]=t[L];v.clippingState=C,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=A}};function c(){o.value!==t&&(o.value=t,o.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(f,d,g,m){let b=f!==null?f.length:0,x=null;if(b!==0){if(x=o.value,m!==!0||x===null){let v=g+b*4,A=d.matrixWorldInverse;l.getNormalMatrix(A),(x===null||x.length<v)&&(x=new Float32Array(v));for(let I=0,C=g;I!==b;++I,C+=4)a.copy(f[I]).applyMatrix4(A,l),a.normal.toArray(x,C),x[C+3]=a.constant}o.value=x,o.needsUpdate=!0}return e.numPlanes=b,e.numIntersection=0,x}}var Hm=256,D1=3,N1=20,c0=256,u0=16,U1=3,B1=new H,O1=new et,Fa=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Du(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:a=256,position:l=B1}=r,o=this._renderer;this._setSize(a);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let f=o.autoClear,d=o.autoClearColor,g=o.autoClearDepth,m=o.autoClearStencil,b=e.background;o.autoClear=!0,o.autoClearColor=!0,o.autoClearDepth=!0,o.autoClearStencil=!0,b===null&&(e.background=o.getClearColor(O1));let x=new Aa(i,s,u);return x.position.copy(l),x.update(o,e),o.autoClear=f,o.autoClearColor=d,o.autoClearDepth=g,o.autoClearStencil=m,e.background=b,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Hm,Iu(e))}_fromTexture(e,t){e.mapping===Gs||e.mapping===pr?this._setSize(e.image.length===0?Hm:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=Nu(e,!1,!1),i=Math.log2(e)-D1;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Nu(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=z1(),this._integrationMaterial=k1());let t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/u0);for(let a=0;a<=i;a++){let l=n.lodToRoughness(a,i);if(a>i-U1)r.roughness.value=l,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let o=l>0?Math.log2(t)+.5*Math.log2(6/(c0*Math.pow(l,4)))+.5:0;s.roughness.value=l,s.lodBias.value=o,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=G1());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,i),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,i)}};function z1(){return Ia("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${c0}u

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
	`)}function k1(){return Ia("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:u0}},`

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
	`)}function G1(){return Ia("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${N1}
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
	`)}function V1(n){let e=new WeakMap,t=new WeakMap,i=null;function s(d,g=!1){return d==null?null:g?a(d):r(d)}function r(d){if(d&&d.isTexture){let g=d.mapping;if(g===No||g===Uo)if(e.has(d)){let m=e.get(d).texture;return l(m,d.mapping)}else{let m=d.image;if(m&&m.height>0){let b=new Yo(m.height);return b.fromEquirectangularTexture(n,d),e.set(d,b),d.addEventListener("dispose",c),l(b.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let g=d.mapping,m=g===No||g===Uo,b=g===Gs||g===pr;if(m||b){let x=t.get(d),v=x!==void 0?x.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==v)return i===null&&(i=new Fa(n)),x=m?i.fromEquirectangular(d,x):i.fromCubemap(d,x),x.texture.pmremVersion=d.pmremVersion,t.set(d,x),x.texture;if(x!==void 0)return x.texture;{let A=d.image;return m&&A&&A.height>0||b&&A&&o(A)?(i===null&&(i=new Fa(n)),x=m?i.fromEquirectangular(d):i.fromCubemap(d),x.texture.pmremVersion=d.pmremVersion,t.set(d,x),d.addEventListener("dispose",u),x.texture):null}}}return d}function l(d,g){return g===No?d.mapping=Gs:g===Uo&&(d.mapping=pr),d}function o(d){let g=0,m=6;for(let b=0;b<m;b++)d[b]!==void 0&&g++;return g===m}function c(d){let g=d.target;g.removeEventListener("dispose",c);let m=e.get(g);m!==void 0&&(e.delete(g),m.dispose())}function u(d){let g=d.target;g.removeEventListener("dispose",u);let m=t.get(g);m!==void 0&&(t.delete(g),m.dispose())}function f(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:f}}function H1(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&hs("WebGLRenderer: "+i+" extension not supported."),s}}}function W1(n,e,t,i){let s={},r=new WeakMap,a=new FinalizationRegistry(m=>delete s[m]);function l(m){o(m.target)}function o(m){m.index!==null&&e.remove(m.index);for(let x in m.attributes)e.remove(m.attributes[x]);m.removeEventListener("dispose",l),delete s[m.id],a.unregister(m);let b=r.get(m);b&&(e.remove(b),r.delete(m)),i.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function c(m,b){return s[b.id]!==void 0||(b.addEventListener("dispose",l),s[b.id]=new WeakRef(b),a.register(b,b.id,b),t.memory.geometries++),b}function u(m){let b=m.attributes;for(let x in b)e.update(b[x],n.ARRAY_BUFFER)}function f(m){let b=m.index,x=m.attributes.position,v=0;if(x===void 0)return;let A=b!==null?b.count:x.count-1,I=x.count>=65535?Ur:Nr,C=new I(Math.ceil(A/3)*6,1),L=C.array;if(b!==null){let y=b.array;v=b.version;for(let F=0,V=0;F<A;F+=3){let B=y[F+0],q=y[F+1],Z=y[F+2];L[V++]=B,L[V++]=q,L[V++]=q,L[V++]=Z,L[V++]=Z,L[V++]=B}}else{v=x.version;for(let y=0,F=0;y<A;y+=3){let V=y+0,B=y+1,q=y+2;L[F++]=V,L[F++]=B,L[F++]=B,L[F++]=q,L[F++]=q,L[F++]=V}}C.version=v;let T=r.get(m);T&&e.remove(T),r.set(m,C)}function d(m){let b=r.get(m);if(b){let x=m.index;x!==null&&b.version<x.version&&f(m)}else f(m);return r.get(m)}function g(){for(let m in s){let b=s[m].deref();b!==void 0&&o(b)}}return{get:c,update:u,getWireframeAttribute:d,dispose:g}}function X1(n,e,t){let i;function s(f){i=f}let r,a;function l(f){r=f.type,a=f.bytesPerElement}function o(f,d){n.drawElements(i,d,r,f*a),t.update(d,i,1)}function c(f,d,g){g!==0&&(n.drawElementsInstanced(i,d,r,f*a,g),t.update(d,i,g))}function u(f,d,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,f,0,g);let b=0;for(let x=0;x<g;x++)b+=d[x];t.update(b,i,1)}this.setMode=s,this.setIndex=l,this.render=o,this.renderInstances=c,this.renderMultiDraw=u}function Y1(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,l){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=l*(r/3);break;case n.LINES:t.lines+=l*(r/2);break;case n.LINE_STRIP:t.lines+=l*(r-1);break;case n.LINE_LOOP:t.lines+=l*r;break;case n.POINTS:t.points+=l*r;break;default:xt("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function j1(n,e,t){let i=new WeakMap,s=new $t;function r(a,l,o){let c=a.morphTargetInfluences,u=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,f=u!==void 0?u.length:0,d=i.get(l);if(d===void 0||d.count!==f){let V=function(){y.dispose(),i.delete(l),l.removeEventListener("dispose",V)};d!==void 0&&d.texture.dispose();let g=l.morphAttributes.position!==void 0,m=l.morphAttributes.normal!==void 0,b=l.morphAttributes.color!==void 0,x=l.morphAttributes.position||[],v=l.morphAttributes.normal||[],A=l.morphAttributes.color||[],I=0;g===!0&&(I=1),m===!0&&(I=2),b===!0&&(I=3);let C=l.attributes.position.count*I,L=1;C>e.maxTextureSize&&(L=Math.ceil(C/e.maxTextureSize),C=e.maxTextureSize);let T=new Float32Array(C*L*4*f),y=new xo(T,C,L,f);y.type=ii,y.needsUpdate=!0;let F=I*4;for(let B=0;B<f;B++){let q=x[B],Z=v[B],X=A[B],K=C*L*4*B;for(let ne=0;ne<q.count;ne++){let ce=ne*F;g===!0&&(s.fromBufferAttribute(q,ne),T[K+ce+0]=s.x,T[K+ce+1]=s.y,T[K+ce+2]=s.z,T[K+ce+3]=0),m===!0&&(s.fromBufferAttribute(Z,ne),T[K+ce+4]=s.x,T[K+ce+5]=s.y,T[K+ce+6]=s.z,T[K+ce+7]=0),b===!0&&(s.fromBufferAttribute(X,ne),T[K+ce+8]=s.x,T[K+ce+9]=s.y,T[K+ce+10]=s.z,T[K+ce+11]=X.itemSize===4?s.w:1)}}d={count:f,texture:y,size:new qe(C,L)},i.set(l,d),l.addEventListener("dispose",V)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)o.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let g=0;for(let b=0;b<c.length;b++)g+=c[b];let m=l.morphTargetsRelative?1:1-g;o.getUniforms().setValue(n,"morphTargetBaseInfluence",m),o.getUniforms().setValue(n,"morphTargetInfluences",c)}o.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),o.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function q1(n,e,t,i,s){let r=new WeakMap;function a(c){let u=s.render.frame,f=c.geometry,d=e.get(c,f);if(r.get(d)!==u&&(e.update(d),r.set(d,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),r.get(c)!==u&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let g=c.skeleton;r.get(g)!==u&&(g.update(),r.set(g,u))}return d}function l(){r=new WeakMap}function o(c){let u=c.target;u.removeEventListener("dispose",o),i.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:l}}var Z1={[cd]:"LINEAR_TONE_MAPPING",[ud]:"REINHARD_TONE_MAPPING",[hd]:"CINEON_TONE_MAPPING",[dd]:"ACES_FILMIC_TONE_MAPPING",[pd]:"AGX_TONE_MAPPING",[Vr]:"NEUTRAL_TONE_MAPPING",[fd]:"CUSTOM_TONE_MAPPING"};function J1(n,e,t,i,s,r){let a=new yi(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),l=null,o=null,c=null,u=new An;u.setAttribute("position",new Vt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Vt([0,2,0,0,2,0],2));let f=new Rc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Bt(u,f),g=new Lo(-1,1,1,-1,0,1),m=null,b=null,x=!1,v,A=null,I=[],C=!1,L=performance.now();this.setSize=function(T,y){a.setSize(T,y),l!==null&&l.setSize(T,y),o!==null&&o.setSize(T,y);for(let F=0;F<I.length;F++){let V=I[F];V.setSize&&V.setSize(T,y)}},this.setEffects=function(T){I=T,C=I.length>0&&I[0].isRenderPass===!0;let y=a.width,F=a.height;I.length>0&&l===null&&(l=new yi(y,F,{type:es,depthBuffer:!1,stencilBuffer:!1}),o=new yi(y,F,{type:es,depthBuffer:!1,stencilBuffer:!1}));let V=s===!0&&I.some(B=>B.needsDepthTexture===!0);V!==(a.depthTexture!==null)&&(V===!0&&c===null&&(c=new Bs(y,F),r===!0&&(c.format=_s,c.type=Wr)),a.dispose(),a.depthTexture=V?c:null,a.resolveDepthBuffer=V,a.storeMultisampledDepthBuffer=V);for(let B=0;B<I.length;B++){let q=I[B];q.setSize&&q.setSize(y,F),V&&q.needsDepthTexture===!0&&q.setDepthTexture&&q.setDepthTexture(c)}},this.begin=function(T,y){if(x||T.toneMapping===vs&&I.length===0)return!1;if(A=y,y!==null){let F=y.width,V=y.height;(a.width!==F||a.height!==V)&&this.setSize(F,V)}return C===!1&&T.setRenderTarget(a),v=T.toneMapping,T.toneMapping=vs,!0},this.hasRenderPass=function(){return C},this.end=function(T){T.toneMapping=v,x=!0;let y=performance.now(),F=(y-L)/1e3;L=y;let V=a,B=l;for(let q=0;q<I.length;q++){let Z=I[q];Z.enabled!==!1&&(Z.render(T,B,V,F),Z.needsSwap!==!1&&(V=B,B=B===l?o:l))}if(m!==T.outputColorSpace||b!==T.toneMapping){m=T.outputColorSpace,b=T.toneMapping,f.defines={},Nt.getTransfer(m)===Yt&&(f.defines.SRGB_TRANSFER="");let q=Z1[b];q&&(f.defines[q]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=V.texture,T.setRenderTarget(A),T.render(d,g),A=null,x=!1},this.isCompositing=function(){return x},this.dispose=function(){a.dispose(),l!==null&&l.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),u.dispose(),f.dispose()}}var h0=new ci,d0=new Bs(1,1),f0=new Ao(1),p0=new xo,m0=new yc,g0=new So,Wm=[],Xm=[],Ym=new Float32Array(16),jm=new Float32Array(9),qm=new Float32Array(4);function Pa(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=Wm[s];if(r===void 0&&(r=new Float32Array(s),Wm[s]=r),e!==0){i.toArray(r,0);for(let a=1,l=0;a!==e;++a)l+=t,n[a].toArray(r,l)}return r}function Dn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Nn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Uu(n,e){let t=Xm[e];t===void 0&&(t=new Int32Array(e),Xm[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function $1(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function K1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Dn(t,e))return;n.uniform2fv(this.addr,e),Nn(t,e)}}function Q1(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Dn(t,e))return;n.uniform3fv(this.addr,e),Nn(t,e)}}function ey(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Dn(t,e))return;n.uniform4fv(this.addr,e),Nn(t,e)}}function ty(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Dn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Nn(t,e)}else{if(Dn(t,i))return;qm.set(i),n.uniformMatrix2fv(this.addr,!1,qm),Nn(t,i)}}function ny(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Dn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Nn(t,e)}else{if(Dn(t,i))return;jm.set(i),n.uniformMatrix3fv(this.addr,!1,jm),Nn(t,i)}}function iy(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Dn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Nn(t,e)}else{if(Dn(t,i))return;Ym.set(i),n.uniformMatrix4fv(this.addr,!1,Ym),Nn(t,i)}}function sy(n,e){let t=this.cache;e=Number(e),t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function ry(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Dn(t,e))return;n.uniform2iv(this.addr,e),Nn(t,e)}}function ay(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Dn(t,e))return;n.uniform3iv(this.addr,e),Nn(t,e)}}function oy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Dn(t,e))return;n.uniform4iv(this.addr,e),Nn(t,e)}}function ly(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function cy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Dn(t,e))return;n.uniform2uiv(this.addr,e),Nn(t,e)}}function uy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Dn(t,e))return;n.uniform3uiv(this.addr,e),Nn(t,e)}}function hy(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Dn(t,e))return;n.uniform4uiv(this.addr,e),Nn(t,e)}}function Bu(n){return n.version===0&&(n.compareFunction=Ed,n.needsUpdate=!0),n}function dy(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=Bu(d0):r=h0,t.setTexture2D(e||r,s)}function fy(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||m0,s)}function py(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Bu(f0):r=g0,t.setTextureCube(e||r,s)}function my(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||p0,s)}function gy(n){switch(n){case 5126:return $1;case 35664:return K1;case 35665:return Q1;case 35666:return ey;case 35674:return ty;case 35675:return ny;case 35676:return iy;case 5124:case 35670:return sy;case 35667:case 35671:return ry;case 35668:case 35672:return ay;case 35669:case 35673:return oy;case 5125:return ly;case 36294:return cy;case 36295:return uy;case 36296:return hy;case 35678:case 36198:case 36298:case 36306:case 35682:return dy;case 35679:case 36299:case 36307:return fy;case 35680:case 36300:case 36308:case 36293:return py;case 36289:case 36303:case 36311:case 36292:return my}}function xy(n,e){n.uniform1fv(this.addr,e)}function vy(n,e){let t=Pa(e,this.size,2);n.uniform2fv(this.addr,t)}function _y(n,e){let t=Pa(e,this.size,3);n.uniform3fv(this.addr,t)}function yy(n,e){let t=Pa(e,this.size,4);n.uniform4fv(this.addr,t)}function My(n,e){let t=Pa(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function by(n,e){let t=Pa(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Sy(n,e){let t=Pa(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Ay(n,e){n.uniform1iv(this.addr,e)}function Ey(n,e){n.uniform2iv(this.addr,e)}function Ty(n,e){n.uniform3iv(this.addr,e)}function wy(n,e){n.uniform4iv(this.addr,e)}function Cy(n,e){n.uniform1uiv(this.addr,e)}function Fy(n,e){n.uniform2uiv(this.addr,e)}function Ry(n,e){n.uniform3uiv(this.addr,e)}function Iy(n,e){n.uniform4uiv(this.addr,e)}function Py(n,e,t){let i=this.cache,s=e.length,r=Uu(t,s);Dn(i,r)||(n.uniform1iv(this.addr,r),Nn(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=Bu(d0):a=h0;for(let l=0;l!==s;++l)t.setTexture2D(e[l]||a,r[l])}function Ly(n,e,t){let i=this.cache,s=e.length,r=Uu(t,s);Dn(i,r)||(n.uniform1iv(this.addr,r),Nn(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||m0,r[a])}function Dy(n,e,t){let i=this.cache,s=e.length,r=Uu(t,s);Dn(i,r)||(n.uniform1iv(this.addr,r),Nn(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=Bu(f0):a=g0;for(let l=0;l!==s;++l)t.setTextureCube(e[l]||a,r[l])}function Ny(n,e,t){let i=this.cache,s=e.length,r=Uu(t,s);Dn(i,r)||(n.uniform1iv(this.addr,r),Nn(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||p0,r[a])}function Uy(n){switch(n){case 5126:return xy;case 35664:return vy;case 35665:return _y;case 35666:return yy;case 35674:return My;case 35675:return by;case 35676:return Sy;case 5124:case 35670:return Ay;case 35667:case 35671:return Ey;case 35668:case 35672:return Ty;case 35669:case 35673:return wy;case 5125:return Cy;case 36294:return Fy;case 36295:return Ry;case 36296:return Iy;case 35678:case 36198:case 36298:case 36306:case 35682:return Py;case 35679:case 36299:case 36307:return Ly;case 35680:case 36300:case 36308:case 36293:return Dy;case 36289:case 36303:case 36311:case 36292:return Ny}}var Vd=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=gy(t.type)}},Hd=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Uy(t.type)}},Wd=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let l=s[r];l.setValue(e,t[l.id],i)}}},zd=/(\w+)(\])?(\[|\.)?/g;function Zm(n,e){n.seq.push(e),n.map[e.id]=e}function By(n,e,t){let i=n.name,s=i.length;for(zd.lastIndex=0;;){let r=zd.exec(i),a=zd.lastIndex,l=r[1],o=r[2]==="]",c=r[3];if(o&&(l=l|0),c===void 0||c==="["&&a+2===s){Zm(t,c===void 0?new Vd(l,n,e):new Hd(l,n,e));break}else{let f=t.map[l];f===void 0&&(f=new Wd(l),Zm(t,f)),t=f}}}var Ca=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let l=e.getActiveUniform(t,a),o=e.getUniformLocation(t,l.name);By(l,o,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){let l=t[r],o=i[l.id];o.needsUpdate!==!1&&l.setValue(e,o.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&i.push(a)}return i}};function Jm(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var Oy=37297,zy=0;function ky(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let l=a+1;i.push(`${l===e?">":" "} ${l}: ${t[a]}`)}return i.join(`
`)}var $m=new bt;function Gy(n){Nt._getMatrix($m,Nt.workingColorSpace,n);let e=`mat3( ${$m.elements.map(t=>t.toFixed(4))} )`;switch(Nt.getTransfer(n)){case mo:return[e,"LinearTransferOETF"];case Yt:return[e,"sRGBTransferOETF"];default:return vt("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Km(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let l=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+ky(n.getShaderSource(e),l)}else return r}function Vy(n,e){let t=Gy(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Hy={[cd]:"Linear",[ud]:"Reinhard",[hd]:"Cineon",[dd]:"ACESFilmic",[pd]:"AgX",[Vr]:"Neutral",[fd]:"Custom"};function Wy(n,e){let t=Hy[e];return t===void 0?(vt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Lu=new H;function Xy(){Nt.getLuminanceCoefficients(Lu);let n=Lu.x.toFixed(4),e=Lu.y.toFixed(4),t=Lu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Yy(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Xo).join(`
`)}function jy(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function qy(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),a=r.name,l=1;r.type===n.FLOAT_MAT2&&(l=2),r.type===n.FLOAT_MAT3&&(l=3),r.type===n.FLOAT_MAT4&&(l=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:l}}return t}function Xo(n){return n!==""}function Qm(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function e0(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Zy=/^[ \t]*#include +<([\w\d./]+)>/gm;function Xd(n){return n.replace(Zy,Jy)}function Jy(n,e){let t=Ct[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Xd(t)}var $y=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function t0(n){return n.replace($y,Ky)}function Ky(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function n0(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}var Qy={[zr]:"SHADOWMAP_TYPE_PCF",[Ea]:"SHADOWMAP_TYPE_VSM"};function eM(n){return Qy[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var tM={[pr]:"ENVMAP_MODE_REFRACTION"};function nM(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":tM[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var iM={[ld]:"ENVMAP_BLENDING_MULTIPLY",[ym]:"ENVMAP_BLENDING_MIX",[Mm]:"ENVMAP_BLENDING_ADD"};function sM(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":iM[n.combine]||"ENVMAP_BLENDING_NONE"}function rM(n,e,t,i){let s=n.getContext(),r=t.defines,a=t.vertexShader,l=t.fragmentShader,o=eM(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=nM(t),f=sM(t),d=Yy(t),g=jy(r),m=s.createProgram(),b,x,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(b=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Xo).join(`
`),b.length>0&&(b+=`
`),x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Xo).join(`
`),x.length>0&&(x+=`
`)):(b=[n0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+o:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Xo).join(`
`),x=[n0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+o:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==vs?"#define TONE_MAPPING":"",t.toneMapping!==vs?Ct.tonemapping_pars_fragment:"",t.toneMapping!==vs?Wy("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ct.colorspace_pars_fragment,Vy("linearToOutputTexel",t.outputColorSpace),Xy(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Xo).join(`
`)),a=Xd(a),a=Qm(a,t),a=e0(a,t),l=Xd(l),l=Qm(l,t),l=e0(l,t),a=t0(a),l=t0(l),t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,b=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+b,x=["#define varying in",t.glslVersion===Td?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Td?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);let A=v+b+a,I=v+x+l,C=Jm(s,s.VERTEX_SHADER,A),L=Jm(s,s.FRAGMENT_SHADER,I);s.attachShader(m,C),s.attachShader(m,L),t.index0AttributeName!==void 0?s.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function T(B){if(n.debug.checkShaderErrors){let q=s.getProgramInfoLog(m)||"",Z=s.getShaderInfoLog(C)||"",X=s.getShaderInfoLog(L)||"",K=q.trim(),ne=Z.trim(),ce=X.trim(),ie=!0,he=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(ie=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,m,C,L);else{let re=Km(s,C,"vertex"),ge=Km(s,L,"fragment");xt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+B.name+`
Material Type: `+B.type+`

Program Info Log: `+K+`
`+re+`
`+ge)}else K!==""?vt("WebGLProgram: Program Info Log:",K):(ne===""||ce==="")&&(he=!1);he&&(B.diagnostics={runnable:ie,programLog:K,vertexShader:{log:ne,prefix:b},fragmentShader:{log:ce,prefix:x}})}s.deleteShader(C),s.deleteShader(L),y=new Ca(s,m),F=qy(s,m)}let y;this.getUniforms=function(){return y===void 0&&T(this),y};let F;this.getAttributes=function(){return F===void 0&&T(this),F};let V=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return V===!1&&(V=s.getProgramParameter(m,Oy)),V},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=zy++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=C,this.fragmentShader=L,this}var aM=0,Yd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new jd(e),t.set(e,i)),i}},jd=class{constructor(e){this.id=aM++,this.code=e,this.usedTimes=0}};function oM(n){return n===mr||n===Go||n===Vo}function lM(n,e,t,i,s,r){let a=new vo,l=new Yd,o=new Set,c=[],u=new Map,f=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(y){return o.add(y),y===0?"uv":`uv${y}`}function m(y,F,V,B,q,Z){let X=B.fog,K=q.geometry,ne=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?B.environment:null,ce=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,ie=e.get(y.envMap||ne,ce),he=d[y.type],re=i.precision;y.precision!==null&&(re=i.getMaxPrecision(y.precision),re!==y.precision&&vt("WebGLProgram.getParameters:",y.precision,"not supported, using",re,"instead."));let ge=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,Ue=ge!==void 0?ge.length:0,Be=0;K.morphAttributes.position!==void 0&&(Be=1),K.morphAttributes.normal!==void 0&&(Be=2),K.morphAttributes.color!==void 0&&(Be=3);let pt,te,we,Xe;if(he){let S=Ms[he];pt=S.vertexShader,te=S.fragmentShader}else{pt=y.vertexShader,te=y.fragmentShader;let S=l.getVertexShaderStage(y),E=l.getFragmentShaderStage(y);l.update(y,S,E),we=S.id,Xe=E.id}let nt=n.getRenderTarget(),De=n.state.buffers.depth.getReversed(),_t=q.isInstancedMesh===!0,pn=q.isBatchedMesh===!0,it=!!y.map,kt=!!y.matcap,tn=!!ie,Lt=tn&&ie.isPMREMTexture===!0,In=!!y.aoMap,sn=!!y.lightMap,ei=!!y.bumpMap&&y.wireframe===!1,Gt=!!y.normalMap,jn=!!y.displacementMap,Fn=!!y.emissiveMap,Wn=!!y.metalnessMap,qn=!!y.roughnessMap,Xn=y.anisotropy>0,Y=y.clearcoat>0,Yn=y.diffuseRoughness>0,qt=y.dispersion>0,Zt=y.retroreflectivity>0,Ie=y.iridescence>0,Sn=y.sheen>0,rt=y.transmission>0,mt=Xn&&!!y.anisotropyMap,D=Y&&!!y.clearcoatMap,w=Y&&!!y.clearcoatNormalMap,$=Y&&!!y.clearcoatRoughnessMap,ve=Yn&&!!y.diffuseRoughnessMap,ue=Ie&&!!y.iridescenceMap,Ee=Ie&&!!y.iridescenceThicknessMap,Ce=Sn&&!!y.sheenColorMap,oe=Sn&&!!y.sheenRoughnessMap,le=!!y.specularMap,Fe=!!y.specularColorMap,Ye=!!y.specularIntensityMap,k=rt&&!!y.transmissionMap,se=rt&&!!y.thicknessMap,xe=!!y.gradientMap,be=!!y.alphaMap,Pe=y.alphaTest>0,Ne=!!y.alphaHash,ot=!!y.extensions,fe=vs;y.toneMapped&&(nt===null||nt.isXRRenderTarget===!0)&&(fe=n.toneMapping);let Tt=Lt?ie.isCompressedCubeTexture?ie.image[0].mipmaps:ie.mipmaps:null,_={shaderID:he,shaderType:y.type,shaderName:y.name,vertexShader:pt,fragmentShader:te,defines:y.defines,customVertexShaderID:we,customFragmentShaderID:Xe,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:re,batching:pn,batchingColor:pn&&q._colorsTexture!==null,instancing:_t,instancingColor:_t&&q.instanceColor!==null,instancingMorph:_t&&q.morphTexture!==null,outputColorSpace:nt===null?n.outputColorSpace:nt.isXRRenderTarget===!0?nt.texture.colorSpace:Nt.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:it,matcap:kt,envMap:tn,envMapMode:tn&&ie.mapping,envMapPMREM:Lt,envMapMaxLod:Lt?Tt.length-1:null,envMapSize:Lt?Tt[0].width:null,aoMap:In,lightMap:sn,bumpMap:ei,normalMap:Gt,displacementMap:jn,emissiveMap:Fn,normalMapObjectSpace:Gt&&y.normalMapType===Am,normalMapTangentSpace:Gt&&y.normalMapType===Ru,packedNormalMap:Gt&&y.normalMapType===Ru&&oM(y.normalMap.format),metalnessMap:Wn,roughnessMap:qn,anisotropy:Xn,anisotropyMap:mt,clearcoat:Y,clearcoatMap:D,clearcoatNormalMap:w,clearcoatRoughnessMap:$,diffuseRoughness:Yn,diffuseRoughnessMap:ve,dispersion:qt,retroreflection:Zt,iridescence:Ie,iridescenceMap:ue,iridescenceThicknessMap:Ee,sheen:Sn,sheenColorMap:Ce,sheenRoughnessMap:oe,specularMap:le,specularColorMap:Fe,specularIntensityMap:Ye,transmission:rt,transmissionMap:k,thicknessMap:se,gradientMap:xe,opaque:y.transparent===!1&&y.blending===Ta&&y.alphaToCoverage===!1,alphaMap:be,alphaTest:Pe,alphaHash:Ne,combine:y.combine,mapUv:it&&g(y.map.channel),aoMapUv:In&&g(y.aoMap.channel),lightMapUv:sn&&g(y.lightMap.channel),bumpMapUv:ei&&g(y.bumpMap.channel),normalMapUv:Gt&&g(y.normalMap.channel),displacementMapUv:jn&&g(y.displacementMap.channel),emissiveMapUv:Fn&&g(y.emissiveMap.channel),metalnessMapUv:Wn&&g(y.metalnessMap.channel),roughnessMapUv:qn&&g(y.roughnessMap.channel),anisotropyMapUv:mt&&g(y.anisotropyMap.channel),clearcoatMapUv:D&&g(y.clearcoatMap.channel),clearcoatNormalMapUv:w&&g(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:$&&g(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ve&&g(y.diffuseRoughnessMap.channel),iridescenceMapUv:ue&&g(y.iridescenceMap.channel),iridescenceThicknessMapUv:Ee&&g(y.iridescenceThicknessMap.channel),sheenColorMapUv:Ce&&g(y.sheenColorMap.channel),sheenRoughnessMapUv:oe&&g(y.sheenRoughnessMap.channel),specularMapUv:le&&g(y.specularMap.channel),specularColorMapUv:Fe&&g(y.specularColorMap.channel),specularIntensityMapUv:Ye&&g(y.specularIntensityMap.channel),transmissionMapUv:k&&g(y.transmissionMap.channel),thicknessMapUv:se&&g(y.thicknessMap.channel),alphaMapUv:be&&g(y.alphaMap.channel),vertexTangents:!!K.attributes.tangent&&(Gt||Xn),vertexNormals:!!K.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,pointsUvs:q.isPoints===!0&&!!K.attributes.uv&&(it||be),fog:!!X,useFog:y.fog===!0,fogExp2:!!X&&X.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||K.attributes.normal===void 0&&Gt===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:De,skinning:q.isSkinnedMesh===!0,hasPositionAttribute:K.attributes.position!==void 0,morphTargets:K.morphAttributes.position!==void 0,morphNormals:K.morphAttributes.normal!==void 0,morphColors:K.morphAttributes.color!==void 0,morphTargetsCount:Ue,morphTextureStride:Be,numSunLights:F.sun.length,numDirLights:F.directional.length,numPointLights:F.point.length,numSpotLights:F.spot.length,numSpotLightMaps:F.spotLightMap.length,numRectAreaLights:F.rectArea.length,numHemiLights:F.hemi.length,numSunLightShadows:F.sunShadowMap.length,numDirLightShadows:F.directionalShadowMap.length,numPointLightShadows:F.pointShadowMap.length,numSpotLightShadows:F.spotShadowMap.length,numSpotLightShadowsWithMaps:F.numSpotLightShadowsWithMaps,numLightProbeGrids:Z.filter(S=>S.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:y.dithering,shadowMapEnabled:n.shadowMap.enabled&&V.length>0,shadowMapType:n.shadowMap.type,toneMapping:fe,decodeVideoTexture:it&&y.map.isVideoTexture===!0&&Nt.getTransfer(y.map.colorSpace)===Yt,decodeVideoTextureEmissive:Fn&&y.emissiveMap.isVideoTexture===!0&&Nt.getTransfer(y.emissiveMap.colorSpace)===Yt,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===xs,flipSided:y.side===kn,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:ot&&y.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ot&&y.extensions.multiDraw===!0||pn)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return _.vertexUv1s=o.has(1),_.vertexUv2s=o.has(2),_.vertexUv3s=o.has(3),o.clear(),_}function b(y){let F=[];if(y.shaderID?F.push(y.shaderID):(F.push(y.customVertexShaderID),F.push(y.customFragmentShaderID)),y.defines!==void 0)for(let V in y.defines)F.push(V),F.push(y.defines[V]);return y.isRawShaderMaterial===!1&&(x(F,y),v(F,y)),F.push(y.customProgramCacheKey),F.join()}function x(y,F){y.push(F.precision),y.push(F.outputColorSpace),y.push(F.envMapMode),y.push(F.envMapPMREM),y.push(F.envMapMaxLod),y.push(F.envMapSize),y.push(F.mapUv),y.push(F.alphaMapUv),y.push(F.lightMapUv),y.push(F.aoMapUv),y.push(F.bumpMapUv),y.push(F.normalMapUv),y.push(F.displacementMapUv),y.push(F.emissiveMapUv),y.push(F.metalnessMapUv),y.push(F.roughnessMapUv),y.push(F.anisotropyMapUv),y.push(F.clearcoatMapUv),y.push(F.clearcoatNormalMapUv),y.push(F.clearcoatRoughnessMapUv),y.push(F.diffuseRoughnessMapUv),y.push(F.iridescenceMapUv),y.push(F.iridescenceThicknessMapUv),y.push(F.sheenColorMapUv),y.push(F.sheenRoughnessMapUv),y.push(F.specularMapUv),y.push(F.specularColorMapUv),y.push(F.specularIntensityMapUv),y.push(F.transmissionMapUv),y.push(F.thicknessMapUv),y.push(F.combine),y.push(F.fogExp2),y.push(F.sizeAttenuation),y.push(F.morphTargetsCount),y.push(F.numSunLights),y.push(F.numDirLights),y.push(F.numPointLights),y.push(F.numSpotLights),y.push(F.numSpotLightMaps),y.push(F.numHemiLights),y.push(F.numRectAreaLights),y.push(F.numSunLightShadows),y.push(F.numDirLightShadows),y.push(F.numPointLightShadows),y.push(F.numSpotLightShadows),y.push(F.numSpotLightShadowsWithMaps),y.push(F.numLightProbeGrids),y.push(F.shadowMapType),y.push(F.toneMapping),y.push(F.numClippingPlanes),y.push(F.numClipIntersection),y.push(F.depthPacking)}function v(y,F){a.disableAll(),F.instancing&&a.enable(0),F.instancingColor&&a.enable(1),F.instancingMorph&&a.enable(2),F.matcap&&a.enable(3),F.envMap&&a.enable(4),F.normalMapObjectSpace&&a.enable(5),F.normalMapTangentSpace&&a.enable(6),F.clearcoat&&a.enable(7),F.iridescence&&a.enable(8),F.alphaTest&&a.enable(9),F.vertexColors&&a.enable(10),F.vertexAlphas&&a.enable(11),F.vertexUv1s&&a.enable(12),F.vertexUv2s&&a.enable(13),F.vertexUv3s&&a.enable(14),F.vertexTangents&&a.enable(15),F.anisotropy&&a.enable(16),F.alphaHash&&a.enable(17),F.batching&&a.enable(18),F.dispersion&&a.enable(19),F.retroreflection&&a.enable(24),F.diffuseRoughness&&a.enable(25),F.batchingColor&&a.enable(20),F.gradientMap&&a.enable(21),F.packedNormalMap&&a.enable(22),F.vertexNormals&&a.enable(23),y.push(a.mask),a.disableAll(),F.fog&&a.enable(0),F.useFog&&a.enable(1),F.flatShading&&a.enable(2),F.logarithmicDepthBuffer&&a.enable(3),F.reversedDepthBuffer&&a.enable(4),F.skinning&&a.enable(5),F.morphTargets&&a.enable(6),F.morphNormals&&a.enable(7),F.morphColors&&a.enable(8),F.premultipliedAlpha&&a.enable(9),F.shadowMapEnabled&&a.enable(10),F.doubleSided&&a.enable(11),F.flipSided&&a.enable(12),F.useDepthPacking&&a.enable(13),F.dithering&&a.enable(14),F.transmission&&a.enable(15),F.sheen&&a.enable(16),F.opaque&&a.enable(17),F.pointsUvs&&a.enable(18),F.decodeVideoTexture&&a.enable(19),F.decodeVideoTextureEmissive&&a.enable(20),F.alphaToCoverage&&a.enable(21),F.numLightProbeGrids>0&&a.enable(22),F.hasPositionAttribute&&a.enable(23),y.push(a.mask)}function A(y){let F=d[y.type],V;if(F){let B=Ms[F];V=Bm.clone(B.uniforms)}else V=y.uniforms;return V}function I(y,F){let V=u.get(F);return V!==void 0?++V.usedTimes:(V=new rM(n,F,y,s),c.push(V),u.set(F,V)),V}function C(y){if(--y.usedTimes===0){let F=c.indexOf(y);c[F]=c[c.length-1],c.pop(),u.delete(y.cacheKey),y.destroy()}}function L(y){l.remove(y)}function T(){l.dispose()}return{getParameters:m,getProgramCacheKey:b,getUniforms:A,acquireProgram:I,releaseProgram:C,releaseShaderCache:L,programs:c,dispose:T}}function cM(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let l=n.get(a);return l===void 0&&(l={},n.set(a,l)),l}function i(a){n.delete(a)}function s(a,l,o){n.get(a)[l]=o}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function uM(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function i0(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function s0(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(d){let g=0;return d.isInstancedMesh&&(g+=2),d.isSkinnedMesh&&(g+=1),g}function l(d,g,m,b,x,v){let A=n[e];return A===void 0?(A={id:d.id,object:d,geometry:g,material:m,materialVariant:a(d),groupOrder:b,renderOrder:d.renderOrder,z:x,group:v},n[e]=A):(A.id=d.id,A.object=d,A.geometry=g,A.material=m,A.materialVariant=a(d),A.groupOrder=b,A.renderOrder=d.renderOrder,A.z=x,A.group=v),e++,A}function o(d,g,m,b,x,v,A){A.reversedDepth===!0&&(x=-x);let I=l(d,g,m,b,x,v);m.transmission>0?i.push(I):m.transparent===!0?s.push(I):t.push(I)}function c(d,g,m,b,x,v){let A=l(d,g,m,b,x,v);m.transmission>0?i.unshift(A):m.transparent===!0?s.unshift(A):t.unshift(A)}function u(d,g){t.length>1&&t.sort(d||uM),i.length>1&&i.sort(g||i0),s.length>1&&s.sort(g||i0)}function f(){for(let d=e,g=n.length;d<g;d++){let m=n[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:o,unshift:c,finish:f,sort:u}}function hM(){let n=new WeakMap;function e(i,s){let r=n.get(i),a;return r===void 0?(a=new s0,n.set(i,[a])):s>=r.length?(a=new s0,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function dM(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new H,color:new et};break;case"SpotLight":t={position:new H,direction:new H,color:new et,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new H,color:new et,distance:0,decay:0};break;case"HemisphereLight":t={direction:new H,skyColor:new et,groundColor:new et};break;case"RectAreaLight":t={color:new et,position:new H,halfWidth:new H,halfHeight:new H};break}return n[e.id]=t,t}}}function fM(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qe,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var pM=0;function mM(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function gM(n){let e=new dM,t=fM(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new H,r=new zt,a=new zt;function l(c){let u=0,f=0,d=0,g=0,m=0,b=0,x=0,v=0,A=0,I=0,C=0,L=0,T=0,y=0,F=0,V=0;c.sort(mM);for(let q=0,Z=c.length;q<Z;q++){let X=c[q],K=X.color,ne=X.intensity,ce=X.distance,ie=null;if(X.shadow&&X.shadow.map&&(X.shadow.map.texture.format===mr?ie=X.shadow.map.texture:ie=X.shadow.map.depthTexture||X.shadow.map.texture),X.isAmbientLight)u+=K.r*ne,f+=K.g*ne,d+=K.b*ne;else if(X.isSunLight){let he=e.get(X);if(he.color.copy(X.color).multiplyScalar(X.intensity),X.castShadow){let re=X.shadow,ge=t.get(X);ge.shadowIntensity=re.intensity,ge.shadowBias=re.bias,ge.shadowNormalBias=re.normalBias,ge.shadowRadius=re.radius,ge.shadowMapSize.copy(re.mapSize).multiply(re.getFrameExtents()),i.sunShadow[m]=ge,i.sunShadowMap[m]=ie;let Ue=re.getViewportCount();for(let Be=0;Be<Ue;Be++)i.sunShadowMatrix[b+Be]=re.getMatrix(Be),i.sunShadowCascade[b+Be]=re._cascadeData[Be];b+=Ue,m++}i.sun[g]=he,g++}else if(X.isDirectionalLight){let he=e.get(X);if(he.color.copy(X.color).multiplyScalar(X.intensity),X.castShadow){let re=X.shadow,ge=t.get(X);ge.shadowIntensity=re.intensity,ge.shadowBias=re.bias,ge.shadowNormalBias=re.normalBias,ge.shadowRadius=re.radius,ge.shadowMapSize=re.mapSize,i.directionalShadow[x]=ge,i.directionalShadowMap[x]=ie,i.directionalShadowMatrix[x]=X.shadow.matrix,L++}i.directional[x]=he,x++}else if(X.isSpotLight){let he=e.get(X);he.position.setFromMatrixPosition(X.matrixWorld),he.color.copy(K).multiplyScalar(ne),he.distance=ce,he.coneCos=Math.cos(X.angle),he.penumbraCos=Math.cos(X.angle*(1-X.penumbra)),he.decay=X.decay,i.spot[A]=he;let re=X.shadow;if(X.map&&(i.spotLightMap[F]=X.map,F++,re.updateMatrices(X),X.castShadow&&V++),i.spotLightMatrix[A]=re.matrix,X.castShadow){let ge=t.get(X);ge.shadowIntensity=re.intensity,ge.shadowBias=re.bias,ge.shadowNormalBias=re.normalBias,ge.shadowRadius=re.radius,ge.shadowMapSize=re.mapSize,i.spotShadow[A]=ge,i.spotShadowMap[A]=ie,y++}A++}else if(X.isRectAreaLight){let he=e.get(X);he.color.copy(K).multiplyScalar(ne),he.halfWidth.set(X.width*.5,0,0),he.halfHeight.set(0,X.height*.5,0),i.rectArea[I]=he,I++}else if(X.isPointLight){let he=e.get(X);if(he.color.copy(X.color).multiplyScalar(X.intensity),he.distance=X.distance,he.decay=X.decay,X.castShadow){let re=X.shadow,ge=t.get(X);ge.shadowIntensity=re.intensity,ge.shadowBias=re.bias,ge.shadowNormalBias=re.normalBias,ge.shadowRadius=re.radius,ge.shadowMapSize=re.mapSize,ge.shadowCameraNear=re.camera.near,ge.shadowCameraFar=re.camera.far,i.pointShadow[v]=ge,i.pointShadowMap[v]=ie,i.pointShadowMatrix[v]=X.shadow.matrix,T++}i.point[v]=he,v++}else if(X.isHemisphereLight){let he=e.get(X);he.skyColor.copy(X.color).multiplyScalar(ne),he.groundColor.copy(X.groundColor).multiplyScalar(ne),i.hemi[C]=he,C++}}I>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Oe.LTC_FLOAT_1,i.rectAreaLTC2=Oe.LTC_FLOAT_2):(i.rectAreaLTC1=Oe.LTC_HALF_1,i.rectAreaLTC2=Oe.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=f,i.ambient[2]=d;let B=i.hash;(B.sunLength!==g||B.directionalLength!==x||B.pointLength!==v||B.spotLength!==A||B.rectAreaLength!==I||B.hemiLength!==C||B.numSunShadows!==m||B.numDirectionalShadows!==L||B.numPointShadows!==T||B.numSpotShadows!==y||B.numSpotMaps!==F)&&(i.sun.length=g,i.directional.length=x,i.spot.length=A,i.rectArea.length=I,i.point.length=v,i.hemi.length=C,i.sunShadow.length=m,i.sunShadowMap.length=m,i.sunShadowMatrix.length=b,i.sunShadowCascade.length=b,i.directionalShadow.length=L,i.directionalShadowMap.length=L,i.directionalShadowMatrix.length=L,i.pointShadow.length=T,i.pointShadowMap.length=T,i.pointShadowMatrix.length=T,i.spotShadow.length=y,i.spotShadowMap.length=y,i.spotLightMatrix.length=y+F-V,i.spotLightMap.length=F,i.numSpotLightShadowsWithMaps=V,B.sunLength=g,B.directionalLength=x,B.pointLength=v,B.spotLength=A,B.rectAreaLength=I,B.hemiLength=C,B.numSunShadows=m,B.numDirectionalShadows=L,B.numPointShadows=T,B.numSpotShadows=y,B.numSpotMaps=F,i.version=pM++)}function o(c,u){let f=0,d=0,g=0,m=0,b=0,x=0,v=u.matrixWorldInverse;for(let A=0,I=c.length;A<I;A++){let C=c[A];if(C.isSunLight){let L=i.sun[f];L.direction.setFromMatrixPosition(C.matrixWorld),L.direction.transformDirection(v),f++}else if(C.isDirectionalLight){let L=i.directional[d];L.direction.setFromMatrixPosition(C.matrixWorld),s.setFromMatrixPosition(C.target.matrixWorld),L.direction.sub(s),L.direction.transformDirection(v),d++}else if(C.isSpotLight){let L=i.spot[m];L.position.setFromMatrixPosition(C.matrixWorld),L.position.applyMatrix4(v),L.direction.setFromMatrixPosition(C.matrixWorld),s.setFromMatrixPosition(C.target.matrixWorld),L.direction.sub(s),L.direction.transformDirection(v),m++}else if(C.isRectAreaLight){let L=i.rectArea[b];L.position.setFromMatrixPosition(C.matrixWorld),L.position.applyMatrix4(v),a.identity(),r.copy(C.matrixWorld),r.premultiply(v),a.extractRotation(r),L.halfWidth.set(C.width*.5,0,0),L.halfHeight.set(0,C.height*.5,0),L.halfWidth.applyMatrix4(a),L.halfHeight.applyMatrix4(a),b++}else if(C.isPointLight){let L=i.point[g];L.position.setFromMatrixPosition(C.matrixWorld),L.position.applyMatrix4(v),g++}else if(C.isHemisphereLight){let L=i.hemi[x];L.direction.setFromMatrixPosition(C.matrixWorld),L.direction.transformDirection(v),x++}}}return{setup:l,setupView:o,state:i}}function r0(n){let e=new gM(n),t=[],i=[],s=[];function r(f){u.camera=f,t.length=0,i.length=0,s.length=0}function a(f){f.isLightProbeGrid?s.push(f):t.push(f)}function l(f){i.push(f)}function o(){e.setup(t),s.sort((f,d)=>f.priority-d.priority||f.id-d.id)}function c(f){e.setupView(t,f)}let u={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:o,setupLightsView:c,pushLight:a,pushShadow:l}}function xM(n){let e=new WeakMap;function t(s,r=0){let a=e.get(s),l;return a===void 0?(l=new r0(n),e.set(s,[l])):r>=a.length?(l=new r0(n),a.push(l)):l=a[r],l}function i(){e=new WeakMap}return{get:t,dispose:i}}var vM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,_M=`uniform sampler2D shadow_pass;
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
}`,yM=[new H(1,0,0),new H(-1,0,0),new H(0,1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1)],MM=[new H(0,-1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1),new H(0,-1,0),new H(0,-1,0)],a0=new zt,Wo=new H,kd=new H;function bM(n,e,t){let i=new rr,s=new qe,r=new qe,a=new $t,l=new Ic,o=new Pc,c={},u=t.maxTextureSize,f={[fr]:kn,[kn]:fr,[xs]:xs},d=new ui({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new qe},radius:{value:4}},vertexShader:vM,fragmentShader:_M}),g=d.clone();g.defines.HORIZONTAL_PASS=1;let m=new An;m.setAttribute("position",new mn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new Bt(m,d),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=zr;let v=this.type;this.render=function(T,y,F){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||T.length===0)return;this.type===tm&&(vt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=zr);let V=n.getRenderTarget(),B=n.getActiveCubeFace(),q=n.getActiveMipmapLevel(),Z=n.state;Z.setBlending(kr),Z.buffers.depth.getReversed()===!0?Z.buffers.color.setClear(0,0,0,0):Z.buffers.color.setClear(1,1,1,1),Z.buffers.depth.setTest(!0),Z.setScissorTest(!1);let X=v!==this.type;X&&y.traverse(function(K){K.material&&(Array.isArray(K.material)?K.material.forEach(ne=>ne.needsUpdate=!0):K.material.needsUpdate=!0)});for(let K=0,ne=T.length;K<ne;K++){let ce=T[K],ie=ce.shadow;if(ie===void 0){vt("WebGLShadowMap:",ce,"has no shadow.");continue}if(ie.autoUpdate===!1&&ie.needsUpdate===!1)continue;s.copy(ie.mapSize);let he=ie.getFrameExtents();s.multiply(he),r.copy(ie.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/he.x),s.x=r.x*he.x,ie.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/he.y),s.y=r.y*he.y,ie.mapSize.y=r.y));let re=n.state.buffers.depth.getReversed();if(ie.camera._reversedDepth=re,ie.map===null||X===!0){if(ie.map!==null&&(ie.map.depthTexture!==null&&(ie.map.depthTexture.dispose(),ie.map.depthTexture=null),ie.map.dispose()),this.type===Ea){if(ce.isPointLight){vt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}ie.map=new yi(s.x,s.y,{format:mr,type:es,minFilter:ti,magFilter:ti,generateMipmaps:!1}),ie.map.texture.name=ce.name+".shadowMap",ie.map.depthTexture=new Bs(s.x,s.y,ii),ie.map.depthTexture.name=ce.name+".shadowMapDepth",ie.map.depthTexture.format=fs,ie.map.depthTexture.compareFunction=null,ie.map.depthTexture.minFilter=gn,ie.map.depthTexture.magFilter=gn}else ce.isPointLight?(ie.map=new Yo(s.x),ie.map.depthTexture=new Ao(s.x,Qi)):(ie.map=new yi(s.x,s.y),ie.map.depthTexture=new Bs(s.x,s.y,Qi)),ie.map.depthTexture.name=ce.name+".shadowMap",ie.map.depthTexture.format=fs,this.type===zr?(ie.map.depthTexture.compareFunction=re?Ad:Sd,ie.map.depthTexture.minFilter=ti,ie.map.depthTexture.magFilter=ti):(ie.map.depthTexture.compareFunction=null,ie.map.depthTexture.minFilter=gn,ie.map.depthTexture.magFilter=gn);ie.camera.updateProjectionMatrix()}ie.map.isWebGLCubeRenderTarget!==!0&&(ie.map.width!==s.x||ie.map.height!==s.y)&&ie.map.setSize(s.x,s.y);let ge=ie.map.isWebGLCubeRenderTarget?6:ie.getViewportCount();ce.isPointLight!==!0&&ie.updateMatrices(ce,F);let Ue=(ie.camera.layers.mask&4294967294)!==0?ie.camera.layers:F.layers;for(let Be=0;Be<ge;Be++){let pt=ie.getCamera(Be);if(ce.isPointLight){let te=ie.camera,we=ie.matrix,Xe=ce.distance||te.far;Xe!==te.far&&(te.far=Xe,te.updateProjectionMatrix()),Wo.setFromMatrixPosition(ce.matrixWorld),te.position.copy(Wo),kd.copy(te.position),kd.add(yM[Be]),te.up.copy(MM[Be]),te.lookAt(kd),te.updateMatrixWorld(),we.makeTranslation(-Wo.x,-Wo.y,-Wo.z),a0.multiplyMatrices(te.projectionMatrix,te.matrixWorldInverse),ie._frustum.setFromProjectionMatrix(a0,te.coordinateSystem,te.reversedDepth)}if(ie.map.isWebGLCubeRenderTarget)n.setRenderTarget(ie.map,Be),n.clear();else{Be===0&&(n.setRenderTarget(ie.map),n.clear());let te=ie.getViewport(Be);a.set(r.x*te.x,r.y*te.y,r.x*te.z,r.y*te.w),Z.viewport(a)}i=ie.getFrustum(Be),C(y,F,pt,ce,Ue,this.type)}ie.isPointLightShadow!==!0&&this.type===Ea&&A(ie,F),ie.needsUpdate=!1}v=this.type,x.needsUpdate=!1,n.setRenderTarget(V,B,q)};function A(T,y){let F=e.update(b);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,g.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,g.needsUpdate=!0),T.mapPass===null?T.mapPass=new yi(s.x,s.y,{format:mr,type:es}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),d.uniforms.shadow_pass.value=T.map.depthTexture,d.uniforms.resolution.value.set(T.map.width,T.map.height),d.uniforms.radius.value=T.radius,n.setRenderTarget(T.mapPass),n.clear(),n.renderBufferDirect(y,null,F,d,b,null),g.uniforms.shadow_pass.value=T.mapPass.texture,g.uniforms.resolution.value.set(T.map.width,T.map.height),g.uniforms.radius.value=T.radius,n.setRenderTarget(T.map),n.clear(),n.renderBufferDirect(y,null,F,g,b,null)}function I(T,y,F,V){let B=null,q=F.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(q!==void 0)B=q;else if(B=F.isPointLight===!0?o:l,n.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){let Z=B.uuid,X=y.uuid,K=c[Z];K===void 0&&(K={},c[Z]=K);let ne=K[X];ne===void 0&&(ne=B.clone(),K[X]=ne,y.addEventListener("dispose",L)),B=ne}if(B.visible=y.visible,B.wireframe=y.wireframe,V===Ea?B.side=y.shadowSide!==null?y.shadowSide:y.side:B.side=y.shadowSide!==null?y.shadowSide:f[y.side],B.alphaMap=y.alphaMap,B.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,B.map=y.map,B.clipShadows=y.clipShadows,B.clippingPlanes=y.clippingPlanes,B.clipIntersection=y.clipIntersection,B.displacementMap=y.displacementMap,B.displacementScale=y.displacementScale,B.displacementBias=y.displacementBias,B.wireframeLinewidth=y.wireframeLinewidth,B.linewidth=y.linewidth,F.isPointLight===!0&&B.isMeshDistanceMaterial===!0){let Z=n.properties.get(B);Z.light=F}return B}function C(T,y,F,V,B,q){if(T.visible===!1)return;if(T.layers.test(B)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&q===Ea)&&(!T.frustumCulled||T.intersectsFrustum(i))){T.modelViewMatrix.multiplyMatrices(F.matrixWorldInverse,T.matrixWorld);let K=e.update(T),ne=T.material;if(Array.isArray(ne)){let ce=K.groups;for(let ie=0,he=ce.length;ie<he;ie++){let re=ce[ie],ge=ne[re.materialIndex];if(ge&&ge.visible){let Ue=I(T,ge,V,q);T.onBeforeShadow(n,T,y,F,K,Ue,re),n.renderBufferDirect(F,null,K,Ue,T,re),T.onAfterShadow(n,T,y,F,K,Ue,re)}}}else if(ne.visible){let ce=I(T,ne,V,q);T.onBeforeShadow(n,T,y,F,K,ce,null),n.renderBufferDirect(F,null,K,ce,T,null),T.onAfterShadow(n,T,y,F,K,ce,null)}}let X=T.children;for(let K=0,ne=X.length;K<ne;K++)C(X[K],y,F,V,B,q)}function L(T){T.target.removeEventListener("dispose",L);for(let F in c){let V=c[F],B=T.target.uuid;B in V&&(V[B].dispose(),delete V[B])}}}function SM(n,e){function t(){let k=!1,se=new $t,xe=null,be=new $t(0,0,0,0);return{setMask:function(Pe){xe!==Pe&&!k&&(n.colorMask(Pe,Pe,Pe,Pe),xe=Pe)},setLocked:function(Pe){k=Pe},setClear:function(Pe,Ne,ot,fe,Tt){Tt===!0&&(Pe*=fe,Ne*=fe,ot*=fe),se.set(Pe,Ne,ot,fe),be.equals(se)===!1&&(n.clearColor(Pe,Ne,ot,fe),be.copy(se))},reset:function(){k=!1,xe=null,be.set(-1,0,0,0)}}}function i(){let k=!1,se=!1,xe=null,be=null,Pe=null;return{setReversed:function(Ne){if(se!==Ne){let ot=e.get("EXT_clip_control");Ne?ot.clipControlEXT(ot.LOWER_LEFT_EXT,ot.ZERO_TO_ONE_EXT):ot.clipControlEXT(ot.LOWER_LEFT_EXT,ot.NEGATIVE_ONE_TO_ONE_EXT),se=Ne;let fe=Pe;Pe=null,this.setClear(fe)}},getReversed:function(){return se},setTest:function(Ne){Ne?De(n.DEPTH_TEST):_t(n.DEPTH_TEST)},setMask:function(Ne){xe!==Ne&&!k&&(n.depthMask(Ne),xe=Ne)},setFunc:function(Ne){if(se&&(Ne=Nm[Ne]),be!==Ne){switch(Ne){case oc:n.depthFunc(n.NEVER);break;case lc:n.depthFunc(n.ALWAYS);break;case cc:n.depthFunc(n.LESS);break;case xa:n.depthFunc(n.LEQUAL);break;case uc:n.depthFunc(n.EQUAL);break;case hc:n.depthFunc(n.GEQUAL);break;case dc:n.depthFunc(n.GREATER);break;case fc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}be=Ne}},setLocked:function(Ne){k=Ne},setClear:function(Ne){Pe!==Ne&&(Pe=Ne,se&&(Ne=1-Ne),n.clearDepth(Ne))},reset:function(){k=!1,xe=null,be=null,Pe=null,se=!1}}}function s(){let k=!1,se=null,xe=null,be=null,Pe=null,Ne=null,ot=null,fe=null,Tt=null;return{setTest:function(_){k||(_?De(n.STENCIL_TEST):_t(n.STENCIL_TEST))},setMask:function(_){se!==_&&!k&&(n.stencilMask(_),se=_)},setFunc:function(_,S,E){(xe!==_||be!==S||Pe!==E)&&(n.stencilFunc(_,S,E),xe=_,be=S,Pe=E)},setOp:function(_,S,E){(Ne!==_||ot!==S||fe!==E)&&(n.stencilOp(_,S,E),Ne=_,ot=S,fe=E)},setLocked:function(_){k=_},setClear:function(_){Tt!==_&&(n.clearStencil(_),Tt=_)},reset:function(){k=!1,se=null,xe=null,be=null,Pe=null,Ne=null,ot=null,fe=null,Tt=null}}}let r=new t,a=new i,l=new s,o={},c=new WeakMap,u={},f={},d={},g=new WeakMap,m=[],b=null,x=!1,v=null,A=null,I=null,C=null,L=null,T=null,y=null,F=new et(0,0,0),V=0,B=!1,q=null,Z=null,X=null,K=null,ne=null,ce=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),ie=!1,he=0,re=n.getParameter(n.VERSION);re.indexOf("WebGL")!==-1?(he=parseFloat(/^WebGL (\d)/.exec(re)[1]),ie=he>=1):re.indexOf("OpenGL ES")!==-1&&(he=parseFloat(/^OpenGL ES (\d)/.exec(re)[1]),ie=he>=2);let ge=null,Ue={},Be=n.getParameter(n.SCISSOR_BOX),pt=n.getParameter(n.VIEWPORT),te=new $t().fromArray(Be),we=new $t().fromArray(pt);function Xe(k,se,xe,be){let Pe=new Uint8Array(4),Ne=n.createTexture();n.bindTexture(k,Ne),n.texParameteri(k,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(k,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let ot=0;ot<xe;ot++)k===n.TEXTURE_3D||k===n.TEXTURE_2D_ARRAY?n.texImage3D(se,0,n.RGBA,1,1,be,0,n.RGBA,n.UNSIGNED_BYTE,Pe):n.texImage2D(se+ot,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Pe);return Ne}let nt={};nt[n.TEXTURE_2D]=Xe(n.TEXTURE_2D,n.TEXTURE_2D,1),nt[n.TEXTURE_CUBE_MAP]=Xe(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),nt[n.TEXTURE_2D_ARRAY]=Xe(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),nt[n.TEXTURE_3D]=Xe(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),l.setClear(0),De(n.DEPTH_TEST),a.setFunc(xa),Gt(!1),jn(id),De(n.CULL_FACE),sn(kr);function De(k){u[k]!==!0&&(n.enable(k),u[k]=!0)}function _t(k){u[k]!==!1&&(n.disable(k),u[k]=!1)}function pn(k,se){return k===n.FRAMEBUFFER?d[n.DRAW_FRAMEBUFFER]===se&&d[n.READ_FRAMEBUFFER]===se?!1:(n.bindFramebuffer(n.FRAMEBUFFER,se),d[n.DRAW_FRAMEBUFFER]=se,d[n.READ_FRAMEBUFFER]=se,!0):d[k]===se?!1:(n.bindFramebuffer(k,se),d[k]=se,!0)}function it(k){return k===n.FRAMEBUFFER&&(k=n.DRAW_FRAMEBUFFER),d[k]||null}function kt(k,se){let xe=m,be=!1;if(k){xe=g.get(se),xe===void 0&&(xe=[],g.set(se,xe));let Pe=k.textures;if(xe.length!==Pe.length||xe[0]!==n.COLOR_ATTACHMENT0){for(let Ne=0,ot=Pe.length;Ne<ot;Ne++)xe[Ne]=n.COLOR_ATTACHMENT0+Ne;xe.length=Pe.length,be=!0}}else xe[0]!==n.BACK&&(xe[0]=n.BACK,be=!0);be&&n.drawBuffers(xe)}function tn(k){return b!==k?(n.useProgram(k),b=k,!0):!1}let Lt={[Gr]:n.FUNC_ADD,[im]:n.FUNC_SUBTRACT,[sm]:n.FUNC_REVERSE_SUBTRACT};Lt[rm]=n.MIN,Lt[am]=n.MAX;let In={[om]:n.ZERO,[lm]:n.ONE,[cm]:n.SRC_COLOR,[ad]:n.SRC_ALPHA,[mm]:n.SRC_ALPHA_SATURATE,[fm]:n.DST_COLOR,[hm]:n.DST_ALPHA,[um]:n.ONE_MINUS_SRC_COLOR,[od]:n.ONE_MINUS_SRC_ALPHA,[pm]:n.ONE_MINUS_DST_COLOR,[dm]:n.ONE_MINUS_DST_ALPHA,[gm]:n.CONSTANT_COLOR,[xm]:n.ONE_MINUS_CONSTANT_COLOR,[vm]:n.CONSTANT_ALPHA,[_m]:n.ONE_MINUS_CONSTANT_ALPHA};function sn(k,se,xe,be,Pe,Ne,ot,fe,Tt,_){if(k===kr){x===!0&&(_t(n.BLEND),x=!1);return}if(x===!1&&(De(n.BLEND),x=!0),k!==nm){if(k!==v||_!==B){if((A!==Gr||L!==Gr)&&(n.blendEquation(n.FUNC_ADD),A=Gr,L=Gr),_)switch(k){case Ta:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Do:n.blendFunc(n.ONE,n.ONE);break;case sd:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case rd:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:xt("WebGLState: Invalid blending: ",k);break}else switch(k){case Ta:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Do:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case sd:xt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case rd:xt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:xt("WebGLState: Invalid blending: ",k);break}I=null,C=null,T=null,y=null,F.set(0,0,0),V=0,v=k,B=_}return}Pe=Pe||se,Ne=Ne||xe,ot=ot||be,(se!==A||Pe!==L)&&(n.blendEquationSeparate(Lt[se],Lt[Pe]),A=se,L=Pe),(xe!==I||be!==C||Ne!==T||ot!==y)&&(n.blendFuncSeparate(In[xe],In[be],In[Ne],In[ot]),I=xe,C=be,T=Ne,y=ot),(fe.equals(F)===!1||Tt!==V)&&(n.blendColor(fe.r,fe.g,fe.b,Tt),F.copy(fe),V=Tt),v=k,B=!1}function ei(k,se){k.side===xs?_t(n.CULL_FACE):De(n.CULL_FACE);let xe=k.side===kn;se&&(xe=!xe),Gt(xe),k.blending===Ta&&k.transparent===!1?sn(kr):sn(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),a.setFunc(k.depthFunc),a.setTest(k.depthTest),a.setMask(k.depthWrite),r.setMask(k.colorWrite);let be=k.stencilWrite;l.setTest(be),be&&(l.setMask(k.stencilWriteMask),l.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),l.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),Wn(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?De(n.SAMPLE_ALPHA_TO_COVERAGE):_t(n.SAMPLE_ALPHA_TO_COVERAGE)}function Gt(k){q!==k&&(k?n.frontFace(n.CW):n.frontFace(n.CCW),q=k)}function jn(k){k!==Qp?(De(n.CULL_FACE),k!==Z&&(k===id?n.cullFace(n.BACK):k===em?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):_t(n.CULL_FACE),Z=k}function Fn(k){k!==X&&(ie&&n.lineWidth(k),X=k)}function Wn(k,se,xe){k?(De(n.POLYGON_OFFSET_FILL),(K!==se||ne!==xe)&&(K=se,ne=xe,a.getReversed()&&(se=-se,xe=-xe),n.polygonOffset(se,xe))):_t(n.POLYGON_OFFSET_FILL)}function qn(k){k?De(n.SCISSOR_TEST):_t(n.SCISSOR_TEST)}function Xn(k){k===void 0&&(k=n.TEXTURE0+ce-1),ge!==k&&(n.activeTexture(k),ge=k)}function Y(k,se,xe){xe===void 0&&(ge===null?xe=n.TEXTURE0+ce-1:xe=ge);let be=Ue[xe];be===void 0&&(be={type:void 0,texture:void 0},Ue[xe]=be),(be.type!==k||be.texture!==se)&&(ge!==xe&&(n.activeTexture(xe),ge=xe),n.bindTexture(k,se||nt[k]),be.type=k,be.texture=se)}function Yn(){let k=Ue[ge];k!==void 0&&k.type!==void 0&&(n.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function qt(){try{n.compressedTexImage2D(...arguments)}catch(k){xt("WebGLState:",k)}}function Zt(){try{n.compressedTexImage3D(...arguments)}catch(k){xt("WebGLState:",k)}}function Ie(){try{n.texSubImage2D(...arguments)}catch(k){xt("WebGLState:",k)}}function Sn(){try{n.texSubImage3D(...arguments)}catch(k){xt("WebGLState:",k)}}function rt(){try{n.compressedTexSubImage2D(...arguments)}catch(k){xt("WebGLState:",k)}}function mt(){try{n.compressedTexSubImage3D(...arguments)}catch(k){xt("WebGLState:",k)}}function D(){try{n.texStorage2D(...arguments)}catch(k){xt("WebGLState:",k)}}function w(){try{n.texStorage3D(...arguments)}catch(k){xt("WebGLState:",k)}}function $(){try{n.texImage2D(...arguments)}catch(k){xt("WebGLState:",k)}}function ve(){try{n.texImage3D(...arguments)}catch(k){xt("WebGLState:",k)}}function ue(k){return f[k]!==void 0?f[k]:n.getParameter(k)}function Ee(k,se){f[k]!==se&&(n.pixelStorei(k,se),f[k]=se)}function Ce(k){te.equals(k)===!1&&(n.scissor(k.x,k.y,k.z,k.w),te.copy(k))}function oe(k){we.equals(k)===!1&&(n.viewport(k.x,k.y,k.z,k.w),we.copy(k))}function le(k,se){let xe=c.get(se);xe===void 0&&(xe=new WeakMap,c.set(se,xe));let be=xe.get(k);be===void 0&&(be=n.getUniformBlockIndex(se,k.name),n.uniformBlockBinding(se,be,be),xe.set(k,be))}function Fe(k,se,xe){let Pe=c.get(se).get(k);o[Pe]!==xe&&(n.bindBufferBase(n.UNIFORM_BUFFER,Pe,xe),o[Pe]=xe)}function Ye(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},f={},ge=null,Ue={},d={},o={},g=new WeakMap,m=[],b=null,x=!1,v=null,A=null,I=null,C=null,L=null,T=null,y=null,F=new et(0,0,0),V=0,B=!1,q=null,Z=null,X=null,K=null,ne=null,te.set(0,0,n.canvas.width,n.canvas.height),we.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),l.reset()}return{buffers:{color:r,depth:a,stencil:l},enable:De,disable:_t,bindFramebuffer:pn,getBoundFramebuffer:it,drawBuffers:kt,useProgram:tn,setBlending:sn,setMaterial:ei,setFlipSided:Gt,setCullFace:jn,setLineWidth:Fn,setPolygonOffset:Wn,setScissorTest:qn,activeTexture:Xn,bindTexture:Y,unbindTexture:Yn,compressedTexImage2D:qt,compressedTexImage3D:Zt,texImage2D:$,texImage3D:ve,pixelStorei:Ee,getParameter:ue,updateUBOMapping:le,uniformBlockBinding:Fe,texStorage2D:D,texStorage3D:w,texSubImage2D:Ie,texSubImage3D:Sn,compressedTexSubImage2D:rt,compressedTexSubImage3D:mt,scissor:Ce,viewport:oe,reset:Ye}}function AM(n,e,t,i,s,r,a){let l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,o=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new qe,u=new WeakMap,f=new Set,d,g=new WeakMap,m=new Set,b=new FinalizationRegistry(D=>m.delete(D)),x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(D,w){return x?new OffscreenCanvas(D,w):go("canvas")}function A(D,w,$){let ve=1,ue=mt(D);if((ue.width>$||ue.height>$)&&(ve=$/Math.max(ue.width,ue.height)),ve<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){let Ee=Math.floor(ve*ue.width),Ce=Math.floor(ve*ue.height);d===void 0&&(d=v(Ee,Ce));let oe=w?v(Ee,Ce):d;return oe.width=Ee,oe.height=Ce,oe.getContext("2d").drawImage(D,0,0,Ee,Ce),vt("WebGLRenderer: Texture has been resized from ("+ue.width+"x"+ue.height+") to ("+Ee+"x"+Ce+")."),oe}else return"data"in D&&vt("WebGLRenderer: Image in DataTexture is too big ("+ue.width+"x"+ue.height+")."),D;return D}function I(D){return D.type===ii&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:D.generateMipmaps}function C(D){n.generateMipmap(D)}function L(D){return D.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?n.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function T(D,w,$,ve,ue,Ee=!1){if(D!==null){if(n[D]!==void 0)return n[D];vt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let Ce;ve&&(Ce=e.get("EXT_texture_norm16"),Ce||vt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let oe=w;if(w===n.RED&&($===n.FLOAT&&(oe=n.R32F),$===n.HALF_FLOAT&&(oe=n.R16F),$===n.UNSIGNED_BYTE&&(oe=n.R8),$===n.UNSIGNED_SHORT&&Ce&&(oe=Ce.R16_EXT),$===n.SHORT&&Ce&&(oe=Ce.R16_SNORM_EXT)),w===n.RED_INTEGER&&($===n.UNSIGNED_BYTE&&(oe=n.R8UI),$===n.UNSIGNED_SHORT&&(oe=n.R16UI),$===n.UNSIGNED_INT&&(oe=n.R32UI),$===n.BYTE&&(oe=n.R8I),$===n.SHORT&&(oe=n.R16I),$===n.INT&&(oe=n.R32I)),w===n.RG&&($===n.FLOAT&&(oe=n.RG32F),$===n.HALF_FLOAT&&(oe=n.RG16F),$===n.UNSIGNED_BYTE&&(oe=n.RG8),$===n.UNSIGNED_SHORT&&Ce&&(oe=Ce.RG16_EXT),$===n.SHORT&&Ce&&(oe=Ce.RG16_SNORM_EXT)),w===n.RG_INTEGER&&($===n.UNSIGNED_BYTE&&(oe=n.RG8UI),$===n.UNSIGNED_SHORT&&(oe=n.RG16UI),$===n.UNSIGNED_INT&&(oe=n.RG32UI),$===n.BYTE&&(oe=n.RG8I),$===n.SHORT&&(oe=n.RG16I),$===n.INT&&(oe=n.RG32I)),w===n.RGB_INTEGER&&($===n.UNSIGNED_BYTE&&(oe=n.RGB8UI),$===n.UNSIGNED_SHORT&&(oe=n.RGB16UI),$===n.UNSIGNED_INT&&(oe=n.RGB32UI),$===n.BYTE&&(oe=n.RGB8I),$===n.SHORT&&(oe=n.RGB16I),$===n.INT&&(oe=n.RGB32I)),w===n.RGBA_INTEGER&&($===n.UNSIGNED_BYTE&&(oe=n.RGBA8UI),$===n.UNSIGNED_SHORT&&(oe=n.RGBA16UI),$===n.UNSIGNED_INT&&(oe=n.RGBA32UI),$===n.BYTE&&(oe=n.RGBA8I),$===n.SHORT&&(oe=n.RGBA16I),$===n.INT&&(oe=n.RGBA32I)),w===n.RGB&&($===n.UNSIGNED_SHORT&&Ce&&(oe=Ce.RGB16_EXT),$===n.SHORT&&Ce&&(oe=Ce.RGB16_SNORM_EXT),$===n.UNSIGNED_INT_5_9_9_9_REV&&(oe=n.RGB9_E5),$===n.UNSIGNED_INT_10F_11F_11F_REV&&(oe=n.R11F_G11F_B10F)),w===n.RGBA){let le=Ee?mo:Nt.getTransfer(ue);$===n.FLOAT&&(oe=n.RGBA32F),$===n.HALF_FLOAT&&(oe=n.RGBA16F),$===n.UNSIGNED_BYTE&&(oe=le===Yt?n.SRGB8_ALPHA8:n.RGBA8),$===n.UNSIGNED_SHORT&&Ce&&(oe=Ce.RGBA16_EXT),$===n.SHORT&&Ce&&(oe=Ce.RGBA16_SNORM_EXT),$===n.UNSIGNED_SHORT_4_4_4_4&&(oe=n.RGBA4),$===n.UNSIGNED_SHORT_5_5_5_1&&(oe=n.RGB5_A1)}return(oe===n.R16F||oe===n.R32F||oe===n.RG16F||oe===n.RG32F||oe===n.RGBA16F||oe===n.RGBA32F)&&e.get("EXT_color_buffer_float"),oe}function y(D,w){let $;return D?w===null||w===Qi||w===Wr?$=n.DEPTH24_STENCIL8:w===ii?$=n.DEPTH32F_STENCIL8:w===wa&&($=n.DEPTH24_STENCIL8,vt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Qi||w===Wr?$=n.DEPTH_COMPONENT24:w===ii?$=n.DEPTH_COMPONENT32F:w===wa&&($=n.DEPTH_COMPONENT16),$}function F(D,w){return I(D)===!0||D.isFramebufferTexture&&D.minFilter!==gn&&D.minFilter!==ti?Math.log2(Math.max(w.width,w.height))+1:D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?w.mipmaps.length:1}function V(D){let w=new WeakRef(D);i.get(D).__ref=w,m.add(w),b.register(D,w,w)}function B(D){let w=i.get(D).__ref;w!==void 0&&(m.delete(w),b.unregister(w))}function q(D){X(D.target)}function Z(D){K(D.target)}function X(D){D.removeEventListener("dispose",q),B(D),ce(D),D.isVideoTexture&&u.delete(D),D.isHTMLTexture&&f.delete(D)}function K(D){D.removeEventListener("dispose",Z),B(D),he(D)}function ne(){for(let D of m){let w=D.deref();w!==void 0&&(w.isRenderTarget===!0?K(w):X(w))}m.clear(),f.clear()}function ce(D){let w=i.get(D);if(w.__webglInit===void 0)return;let $=D.source,ve=g.get($);if(ve){let ue=ve[w.__cacheKey];ue.usedTimes--,ue.usedTimes===0&&ie(D),Object.keys(ve).length===0&&g.delete($)}i.remove(D)}function ie(D){let w=i.get(D);n.deleteTexture(w.__webglTexture);let $=D.source,ve=g.get($);delete ve[w.__cacheKey],a.memory.textures--}function he(D){let w=i.get(D);w.__depthDisposeCallback&&w.__depthDisposeCallback();let $=D.depthTexture;if($&&$.renderTarget===D&&X($),D.isWebGLCubeRenderTarget)for(let ue=0;ue<6;ue++){if(Array.isArray(w.__webglFramebuffer[ue]))for(let Ee=0;Ee<w.__webglFramebuffer[ue].length;Ee++)n.deleteFramebuffer(w.__webglFramebuffer[ue][Ee]);else n.deleteFramebuffer(w.__webglFramebuffer[ue]);w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer[ue])}else{if(Array.isArray(w.__webglFramebuffer))for(let ue=0;ue<w.__webglFramebuffer.length;ue++)n.deleteFramebuffer(w.__webglFramebuffer[ue]);else n.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&n.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let ue=0;ue<w.__webglColorRenderbuffer.length;ue++)w.__webglColorRenderbuffer[ue]&&n.deleteRenderbuffer(w.__webglColorRenderbuffer[ue]);w.__webglDepthRenderbuffer&&n.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let ve=D.textures;for(let ue=0,Ee=ve.length;ue<Ee;ue++){let Ce=i.get(ve[ue]);Ce.__webglTexture&&(n.deleteTexture(Ce.__webglTexture),a.memory.textures--),i.remove(ve[ue])}i.remove(D)}let re=0;function ge(){re=0}function Ue(){return re}function Be(D){re=D}function pt(){let D=re;return D>=s.maxTextures&&vt("WebGLTextures: Trying to use "+(D+1)+" texture units while this GPU supports only "+s.maxTextures),re+=1,D}function te(D){let w=[];return w.push(D.wrapS),w.push(D.wrapT),w.push(D.wrapR||0),w.push(D.magFilter),w.push(D.minFilter),w.push(D.anisotropy),w.push(D.internalFormat),w.push(D.format),w.push(D.type),w.push(D.generateMipmaps),w.push(D.mipmapsAutoUpdate),w.push(D.premultiplyAlpha),w.push(D.flipY),w.push(D.unpackAlignment),w.push(D.colorSpace),w.join()}function we(D,w){let $=i.get(D);if(D.isVideoTexture&&Sn(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&$.__version!==D.version){let ve=D.image;if(ve===null)vt("WebGLRenderer: Texture marked for update but no image data found.");else if(ve.complete===!1)vt("WebGLRenderer: Texture marked for update but image is incomplete");else{sn($,D,w);return}}else D.isExternalTexture&&($.__webglTexture=D.sourceTexture?D.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,$.__webglTexture,n.TEXTURE0+w)}function Xe(D,w){let $=i.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&$.__version!==D.version){sn($,D,w);return}else D.isExternalTexture&&($.__webglTexture=D.sourceTexture?D.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,$.__webglTexture,n.TEXTURE0+w)}function nt(D,w){let $=i.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&$.__version!==D.version){sn($,D,w);return}t.bindTexture(n.TEXTURE_3D,$.__webglTexture,n.TEXTURE0+w)}function De(D,w){let $=i.get(D);if(D.version>0&&$.__version!==D.version){ei($,D,w);return}t.bindTexture(n.TEXTURE_CUBE_MAP,$.__webglTexture,n.TEXTURE0+w)}let _t={[pc]:n.REPEAT,[us]:n.CLAMP_TO_EDGE,[mc]:n.MIRRORED_REPEAT},pn={[gn]:n.NEAREST,[Yc]:n.NEAREST_MIPMAP_NEAREST,[gd]:n.NEAREST_MIPMAP_LINEAR,[ti]:n.LINEAR,[bm]:n.LINEAR_MIPMAP_NEAREST,[Hr]:n.LINEAR_MIPMAP_LINEAR},it={[Tm]:n.NEVER,[Ed]:n.ALWAYS,[wm]:n.LESS,[Sd]:n.LEQUAL,[Cm]:n.EQUAL,[Ad]:n.GEQUAL,[Fm]:n.GREATER,[Rm]:n.NOTEQUAL};function kt(D,w){let $=w.magFilter,ve=w.minFilter;if(w.type===ii&&w.format!==fs&&w.format!==_s&&e.has("OES_texture_float_linear")===!1&&(($!==gn||ve!==gn&&ve!==Yc)&&hs("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),$=gn,ve=ve!==gn&&ve!==ti&&w.mipmaps.length>0?Yc:gn),n.texParameteri(D,n.TEXTURE_WRAP_S,_t[w.wrapS]),n.texParameteri(D,n.TEXTURE_WRAP_T,_t[w.wrapT]),(D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY)&&n.texParameteri(D,n.TEXTURE_WRAP_R,_t[w.wrapR]),n.texParameteri(D,n.TEXTURE_MAG_FILTER,pn[$]),n.texParameteri(D,n.TEXTURE_MIN_FILTER,pn[ve]),w.compareFunction&&(n.texParameteri(D,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(D,n.TEXTURE_COMPARE_FUNC,it[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===gn||w.minFilter!==gd&&w.minFilter!==Hr||w.type===ii&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||i.get(w).__currentAnisotropy){let ue=e.get("EXT_texture_filter_anisotropic");n.texParameterf(D,ue.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),i.get(w).__currentAnisotropy=w.anisotropy}}}function tn(D,w){let $=!1;D.__webglInit===void 0&&(D.__webglInit=!0,w.addEventListener("dispose",q),V(w));let ve=w.source,ue=g.get(ve);ue===void 0&&(ue={},g.set(ve,ue));let Ee=te(w);if(Ee!==D.__cacheKey){ue[Ee]===void 0&&(ue[Ee]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,$=!0),ue[Ee].usedTimes++;let Ce=ue[D.__cacheKey];Ce!==void 0&&(ue[D.__cacheKey].usedTimes--,Ce.usedTimes===0&&ie(w)),D.__cacheKey=Ee,D.__webglTexture=ue[Ee].texture}return $}function Lt(D,w,$){return Math.floor(Math.floor(D/$)/w)}function In(D,w,$,ve){let Ee=D.updateRanges;if(Ee.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,w.width,w.height,$,ve,w.data);else{Ee.sort((Ye,k)=>Ye.start-k.start);let Ce=0;for(let Ye=1;Ye<Ee.length;Ye++){let k=Ee[Ce],se=Ee[Ye],xe=k.start+k.count,be=Lt(se.start,w.width,4),Pe=Lt(k.start,w.width,4);se.start<=xe+1&&be===Pe&&Lt(se.start+se.count-1,w.width,4)===be?k.count=Math.max(k.count,se.start+se.count-k.start):(++Ce,Ee[Ce]=se)}Ee.length=Ce+1;let oe=t.getParameter(n.UNPACK_ROW_LENGTH),le=t.getParameter(n.UNPACK_SKIP_PIXELS),Fe=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,w.width);for(let Ye=0,k=Ee.length;Ye<k;Ye++){let se=Ee[Ye],xe=Math.floor(se.start/4),be=Math.ceil(se.count/4),Pe=xe%w.width,Ne=Math.floor(xe/w.width),ot=be,fe=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,Pe),t.pixelStorei(n.UNPACK_SKIP_ROWS,Ne),t.texSubImage2D(n.TEXTURE_2D,0,Pe,Ne,ot,fe,$,ve,w.data)}D.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,oe),t.pixelStorei(n.UNPACK_SKIP_PIXELS,le),t.pixelStorei(n.UNPACK_SKIP_ROWS,Fe)}}function sn(D,w,$){let ve=n.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(ve=n.TEXTURE_2D_ARRAY),w.isData3DTexture&&(ve=n.TEXTURE_3D);let ue=tn(D,w),Ee=w.source;t.bindTexture(ve,D.__webglTexture,n.TEXTURE0+$);let Ce=i.get(Ee);if(Ee.version!==Ce.__version||ue===!0){if(t.activeTexture(n.TEXTURE0+$),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){let fe=Nt.getPrimaries(Nt.workingColorSpace),Tt=w.colorSpace===Vs?null:Nt.getPrimaries(w.colorSpace),_=w.colorSpace===Vs||fe===Tt?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,_)}t.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment);let le=A(w.image,!1,s.maxTextureSize);le=rt(w,le);let Fe=r.convert(w.format,w.colorSpace),Ye=r.convert(w.type),k=T(w.internalFormat,Fe,Ye,w.normalized,w.colorSpace,w.isVideoTexture);kt(ve,w);let se,xe=w.mipmaps,be=w.isVideoTexture!==!0,Pe=Ce.__version===void 0||ue===!0,Ne=Ee.dataReady,ot=F(w,le);if(w.isDepthTexture)k=y(w.format===_s,w.type),Pe&&(be?t.texStorage2D(n.TEXTURE_2D,1,k,le.width,le.height):t.texImage2D(n.TEXTURE_2D,0,k,le.width,le.height,0,Fe,Ye,null));else if(w.isDataTexture)if(xe.length>0){be&&Pe&&t.texStorage2D(n.TEXTURE_2D,ot,k,xe[0].width,xe[0].height);for(let fe=0,Tt=xe.length;fe<Tt;fe++)se=xe[fe],be?Ne&&t.texSubImage2D(n.TEXTURE_2D,fe,0,0,se.width,se.height,Fe,Ye,se.data):t.texImage2D(n.TEXTURE_2D,fe,k,se.width,se.height,0,Fe,Ye,se.data);w.generateMipmaps=!1}else be?(Pe&&t.texStorage2D(n.TEXTURE_2D,ot,k,le.width,le.height),Ne&&In(w,le,Fe,Ye)):t.texImage2D(n.TEXTURE_2D,0,k,le.width,le.height,0,Fe,Ye,le.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){be&&Pe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ot,k,xe[0].width,xe[0].height,le.depth);for(let fe=0,Tt=xe.length;fe<Tt;fe++)if(se=xe[fe],w.format!==ts)if(Fe!==null)if(be){if(Ne)if(w.layerUpdates.size>0){let _=Ld(se.width,se.height,w.format,w.type);for(let S of w.layerUpdates){let E=se.data.subarray(S*_/se.data.BYTES_PER_ELEMENT,(S+1)*_/se.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,fe,0,0,S,se.width,se.height,1,Fe,E)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,fe,0,0,0,se.width,se.height,le.depth,Fe,se.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,fe,k,se.width,se.height,le.depth,0,se.data,0,0);else vt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else be?Ne&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,fe,0,0,0,se.width,se.height,le.depth,Fe,Ye,se.data):t.texImage3D(n.TEXTURE_2D_ARRAY,fe,k,se.width,se.height,le.depth,0,Fe,Ye,se.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{be&&Pe&&t.texStorage2D(n.TEXTURE_2D,ot,k,xe[0].width,xe[0].height);for(let fe=0,Tt=xe.length;fe<Tt;fe++)se=xe[fe],w.format!==ts?Fe!==null?be?Ne&&t.compressedTexSubImage2D(n.TEXTURE_2D,fe,0,0,se.width,se.height,Fe,se.data):t.compressedTexImage2D(n.TEXTURE_2D,fe,k,se.width,se.height,0,se.data):vt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):be?Ne&&t.texSubImage2D(n.TEXTURE_2D,fe,0,0,se.width,se.height,Fe,Ye,se.data):t.texImage2D(n.TEXTURE_2D,fe,k,se.width,se.height,0,Fe,Ye,se.data)}else if(w.isDataArrayTexture)if(be){if(Pe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ot,k,le.width,le.height,le.depth),Ne)if(w.layerUpdates.size>0){let fe=Ld(le.width,le.height,w.format,w.type);for(let Tt of w.layerUpdates){let _=le.data.subarray(Tt*fe/le.data.BYTES_PER_ELEMENT,(Tt+1)*fe/le.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Tt,le.width,le.height,1,Fe,Ye,_)}w.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,le.width,le.height,le.depth,Fe,Ye,le.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,k,le.width,le.height,le.depth,0,Fe,Ye,le.data);else if(w.isData3DTexture)be?(Pe&&t.texStorage3D(n.TEXTURE_3D,ot,k,le.width,le.height,le.depth),Ne&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,le.width,le.height,le.depth,Fe,Ye,le.data)):t.texImage3D(n.TEXTURE_3D,0,k,le.width,le.height,le.depth,0,Fe,Ye,le.data);else if(w.isFramebufferTexture){if(Pe)if(be)t.texStorage2D(n.TEXTURE_2D,ot,k,le.width,le.height);else{let fe=le.width,Tt=le.height;for(let _=0;_<ot;_++)t.texImage2D(n.TEXTURE_2D,_,k,fe,Tt,0,Fe,Ye,null),fe>>=1,Tt>>=1}}else if(w.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let fe=n.canvas;if(fe.getAttribute("content")!=="drawable"&&fe.setAttribute("content","drawable"),le.hasAttribute("drawable")||le.setAttribute("drawable",""),le.parentNode!==fe){fe.appendChild(le),f.add(w),fe.onpaint=E=>{let p=E.changedElements;for(let P of f)p.includes(P.image)&&(P.needsUpdate=!0)},fe.requestPaint();return}let Tt;try{Tt=fe.getElementImageDefaultSize(le)}catch(E){if(E.name!=="InvalidStateError")throw E;fe.requestPaint();return}let _=Math.ceil(Tt.width),S=Math.ceil(Tt.height);if(_===0||S===0)return;(Pe||D.__width!==_||D.__height!==S)&&(t.texImage2D(n.TEXTURE_2D,0,n.RGBA8,_,S,0,n.RGBA,n.UNSIGNED_BYTE,null),D.__width=_,D.__height=S),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,le,{width:_,height:S}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(xe.length>0){if(be&&Pe){let fe=mt(xe[0]);t.texStorage2D(n.TEXTURE_2D,ot,k,fe.width,fe.height)}for(let fe=0,Tt=xe.length;fe<Tt;fe++)se=xe[fe],be?Ne&&t.texSubImage2D(n.TEXTURE_2D,fe,0,0,Fe,Ye,se):t.texImage2D(n.TEXTURE_2D,fe,k,Fe,Ye,se);w.generateMipmaps=!1}else if(be){if(Pe){let fe=mt(le);t.texStorage2D(n.TEXTURE_2D,ot,k,fe.width,fe.height)}Ne&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Fe,Ye,le)}else t.texImage2D(n.TEXTURE_2D,0,k,Fe,Ye,le);I(w)&&w.mipmapsAutoUpdate===!0&&C(ve),Ce.__version=Ee.version,w.onUpdate&&w.onUpdate(w)}D.__version=w.version}function ei(D,w,$){if(w.image.length!==6)return;let ve=tn(D,w),ue=w.source;t.bindTexture(n.TEXTURE_CUBE_MAP,D.__webglTexture,n.TEXTURE0+$);let Ee=i.get(ue);if(ue.version!==Ee.__version||ve===!0){t.activeTexture(n.TEXTURE0+$);let Ce=Nt.getPrimaries(Nt.workingColorSpace),oe=w.colorSpace===Vs?null:Nt.getPrimaries(w.colorSpace),le=w.colorSpace===Vs||Ce===oe?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,le);let Fe=w.isCompressedTexture||w.image[0].isCompressedTexture,Ye=w.image[0]&&w.image[0].isDataTexture,k=[];for(let S=0;S<6;S++)!Fe&&!Ye?k[S]=A(w.image[S],!0,s.maxCubemapSize):k[S]=Ye?w.image[S].image:w.image[S],k[S]=rt(w,k[S]);let se=k[0],xe=r.convert(w.format,w.colorSpace),be=r.convert(w.type),Pe=T(w.internalFormat,xe,be,w.normalized,w.colorSpace),Ne=w.isVideoTexture!==!0,ot=Ee.__version===void 0||ve===!0,fe=ue.dataReady,Tt=F(w,se);kt(n.TEXTURE_CUBE_MAP,w);let _;if(w.isDepthTexture){if(Pe=y(w.format===_s,w.type),ot)if(Ne)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,Pe,se.width,se.height);else for(let S=0;S<6;S++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+S,0,Pe,se.width,se.height,0,xe,be,null)}else if(Fe){Ne&&ot&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Tt,Pe,se.width,se.height);for(let S=0;S<6;S++){_=k[S].mipmaps;for(let E=0;E<_.length;E++){let p=_[E];w.format!==ts?xe!==null?Ne?fe&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+S,E,0,0,p.width,p.height,xe,p.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+S,E,Pe,p.width,p.height,0,p.data):vt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ne?fe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+S,E,0,0,p.width,p.height,xe,be,p.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+S,E,Pe,p.width,p.height,0,xe,be,p.data)}}}else{if(_=w.mipmaps,Ne&&ot){_.length>0&&Tt++;let S=mt(k[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Tt,Pe,S.width,S.height)}for(let S=0;S<6;S++)if(Ye){Ne?fe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+S,0,0,0,k[S].width,k[S].height,xe,be,k[S].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+S,0,Pe,k[S].width,k[S].height,0,xe,be,k[S].data);for(let E=0;E<_.length;E++){let P=_[E].image[S].image;Ne?fe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+S,E+1,0,0,P.width,P.height,xe,be,P.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+S,E+1,Pe,P.width,P.height,0,xe,be,P.data)}}else{Ne?fe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+S,0,0,0,xe,be,k[S]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+S,0,Pe,xe,be,k[S]);for(let E=0;E<_.length;E++){let p=_[E];Ne?fe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+S,E+1,0,0,xe,be,p.image[S]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+S,E+1,Pe,xe,be,p.image[S])}}}I(w)&&w.mipmapsAutoUpdate===!0&&C(n.TEXTURE_CUBE_MAP),Ee.__version=ue.version,w.onUpdate&&w.onUpdate(w)}D.__version=w.version}function Gt(D,w,$,ve,ue,Ee){let Ce=r.convert($.format,$.colorSpace),oe=r.convert($.type),le=T($.internalFormat,Ce,oe,$.normalized,$.colorSpace),Fe=i.get(w),Ye=i.get($);if(Ye.__renderTarget=w,!Fe.__hasExternalTextures){let k=Math.max(1,w.width>>Ee),se=Math.max(1,w.height>>Ee);ue===n.TEXTURE_3D||ue===n.TEXTURE_2D_ARRAY?t.texImage3D(ue,Ee,le,k,se,w.depth,0,Ce,oe,null):t.texImage2D(ue,Ee,le,k,se,0,Ce,oe,null)}t.bindFramebuffer(n.FRAMEBUFFER,D),Ie(w)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ve,ue,Ye.__webglTexture,0,Zt(w)):(ue===n.TEXTURE_2D||ue>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ue<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ve,ue,Ye.__webglTexture,Ee),t.bindFramebuffer(n.FRAMEBUFFER,null)}function jn(D,w,$){if(n.bindRenderbuffer(n.RENDERBUFFER,D),w.depthBuffer){let ve=w.depthTexture,ue=ve&&ve.isDepthTexture?ve.type:null,Ee=y(w.stencilBuffer,ue),Ce=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Ie(w)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Zt(w),Ee,w.width,w.height):$?n.renderbufferStorageMultisample(n.RENDERBUFFER,Zt(w),Ee,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,Ee,w.width,w.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ce,n.RENDERBUFFER,D)}else{let ve=w.textures;for(let ue=0;ue<ve.length;ue++){let Ee=ve[ue],Ce=r.convert(Ee.format,Ee.colorSpace),oe=r.convert(Ee.type),le=T(Ee.internalFormat,Ce,oe,Ee.normalized,Ee.colorSpace);Ie(w)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Zt(w),le,w.width,w.height):$?n.renderbufferStorageMultisample(n.RENDERBUFFER,Zt(w),le,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,le,w.width,w.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Fn(D,w,$){let ve=w.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,D),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ue=i.get(w.depthTexture);ue.__renderTarget=w;let Ee=ve?w.depthTexture.image[0]:w.depthTexture.image;(!ue.__webglTexture||Ee.width!==w.width||Ee.height!==w.height)&&(Ee.width=w.width,Ee.height=w.height,w.depthTexture.needsUpdate=!0),ve?De(w.depthTexture,0):we(w.depthTexture,0);let Ce=ue.__webglTexture,oe=Zt(w),le=ve?n.TEXTURE_CUBE_MAP_POSITIVE_X+$:n.TEXTURE_2D,Fe=w.depthTexture.format===_s?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(w.depthTexture.format===fs)Ie(w)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Fe,le,Ce,0,oe):n.framebufferTexture2D(n.FRAMEBUFFER,Fe,le,Ce,0);else if(w.depthTexture.format===_s)Ie(w)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Fe,le,Ce,0,oe):n.framebufferTexture2D(n.FRAMEBUFFER,Fe,le,Ce,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Wn(D){let w=i.get(D),$=D.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==D.depthTexture){let ve=D.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),ve){let ue=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,ve.removeEventListener("dispose",ue)};ve.addEventListener("dispose",ue),w.__depthDisposeCallback=ue}w.__boundDepthTexture=ve}if(D.depthTexture&&!w.__autoAllocateDepthBuffer)if($)for(let ve=0;ve<6;ve++)Fn(w.__webglFramebuffer[ve],D,ve);else D.texture.mipmaps.length>0?Fn(w.__webglFramebuffer[0],D,0):Fn(w.__webglFramebuffer,D,0);else if($){w.__webglDepthbuffer=[];for(let ve=0;ve<6;ve++)if(t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[ve]),w.__webglDepthbuffer[ve]===void 0)w.__webglDepthbuffer[ve]=n.createRenderbuffer(),jn(w.__webglDepthbuffer[ve],D,!1);else{let ue=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ee=w.__webglDepthbuffer[ve];n.bindRenderbuffer(n.RENDERBUFFER,Ee),n.framebufferRenderbuffer(n.FRAMEBUFFER,ue,n.RENDERBUFFER,Ee)}}else if(D.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=n.createRenderbuffer(),jn(w.__webglDepthbuffer,D,!1);else{let ue=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ee=w.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Ee),n.framebufferRenderbuffer(n.FRAMEBUFFER,ue,n.RENDERBUFFER,Ee)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function qn(D,w,$){let ve=i.get(D);w!==void 0&&Gt(ve.__webglFramebuffer,D,D.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),$!==void 0&&Wn(D)}function Xn(D){let w=D.texture,$=i.get(D),ve=i.get(w);D.addEventListener("dispose",Z),V(D);let ue=D.textures,Ee=D.isWebGLCubeRenderTarget===!0,Ce=ue.length>1;if(Ce||(ve.__webglTexture===void 0&&(ve.__webglTexture=n.createTexture()),ve.__version=w.version,a.memory.textures++),Ee){$.__webglFramebuffer=[];for(let oe=0;oe<6;oe++)if(w.mipmaps.length>0){$.__webglFramebuffer[oe]=[];for(let le=0;le<w.mipmaps.length;le++)$.__webglFramebuffer[oe][le]=n.createFramebuffer()}else $.__webglFramebuffer[oe]=n.createFramebuffer()}else{if(w.mipmaps.length>0){$.__webglFramebuffer=[];for(let oe=0;oe<w.mipmaps.length;oe++)$.__webglFramebuffer[oe]=n.createFramebuffer()}else $.__webglFramebuffer=n.createFramebuffer();if(Ce)for(let oe=0,le=ue.length;oe<le;oe++){let Fe=i.get(ue[oe]);Fe.__webglTexture===void 0&&(Fe.__webglTexture=n.createTexture(),a.memory.textures++)}if(D.samples>0&&Ie(D)===!1){$.__webglMultisampledFramebuffer=n.createFramebuffer(),$.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let oe=0;oe<ue.length;oe++){let le=ue[oe];$.__webglColorRenderbuffer[oe]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,$.__webglColorRenderbuffer[oe]);let Fe=r.convert(le.format,le.colorSpace),Ye=r.convert(le.type),k=T(le.internalFormat,Fe,Ye,le.normalized,le.colorSpace,D.isXRRenderTarget===!0),se=Zt(D);n.renderbufferStorageMultisample(n.RENDERBUFFER,se,k,D.width,D.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+oe,n.RENDERBUFFER,$.__webglColorRenderbuffer[oe])}n.bindRenderbuffer(n.RENDERBUFFER,null),D.depthBuffer&&($.__webglDepthRenderbuffer=n.createRenderbuffer(),jn($.__webglDepthRenderbuffer,D,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Ee){t.bindTexture(n.TEXTURE_CUBE_MAP,ve.__webglTexture),kt(n.TEXTURE_CUBE_MAP,w);for(let oe=0;oe<6;oe++)if(w.mipmaps.length>0)for(let le=0;le<w.mipmaps.length;le++)Gt($.__webglFramebuffer[oe][le],D,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,le);else Gt($.__webglFramebuffer[oe],D,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0);I(w)?C(n.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}else if(Ce){for(let oe=0,le=ue.length;oe<le;oe++){let Fe=ue[oe],Ye=i.get(Fe),k=n.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(k=D.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(k,Ye.__webglTexture),kt(k,Fe),Gt($.__webglFramebuffer,D,Fe,n.COLOR_ATTACHMENT0+oe,k,0),I(Fe)&&C(k)}t.unbindTexture()}else{let oe=n.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(oe=D.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(oe,ve.__webglTexture),kt(oe,w),w.mipmaps.length>0)for(let le=0;le<w.mipmaps.length;le++)Gt($.__webglFramebuffer[le],D,w,n.COLOR_ATTACHMENT0,oe,le);else Gt($.__webglFramebuffer,D,w,n.COLOR_ATTACHMENT0,oe,0);I(w)?C(oe):w.mipmaps.length>0&&n.texParameteri(oe,n.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}D.depthBuffer&&Wn(D)}function Y(D){let w=D.textures;for(let $=0,ve=w.length;$<ve;$++){let ue=w[$];if(I(ue)&&ue.mipmapsAutoUpdate===!0){let Ee=L(D),Ce=i.get(ue).__webglTexture;t.bindTexture(Ee,Ce),C(Ee),t.unbindTexture()}}}let Yn=[];function qt(D){if(D.samples>0){if(Ie(D)===!1){let w=D.textures,$=D.width,ve=D.height,ue=n.COLOR_BUFFER_BIT,Ee=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ce=i.get(D),oe=w.length>1;if(oe)for(let Fe=0;Fe<w.length;Fe++)t.bindFramebuffer(n.FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Fe,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Ce.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Fe,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),D.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ce.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ce.__webglFramebuffer);for(let Fe=0;Fe<w.length;Fe++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(ue|=n.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(ue|=n.STENCIL_BUFFER_BIT)),oe){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ce.__webglColorRenderbuffer[Fe]);let Ye=i.get(w[Fe]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Ye,0)}n.blitFramebuffer(0,0,$,ve,0,0,$,ve,ue,n.NEAREST),o===!0&&(Yn.length=0,Yn.push(n.COLOR_ATTACHMENT0+Fe),D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&Yn.push(Ee),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Yn))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),oe)for(let Fe=0;Fe<w.length;Fe++){t.bindFramebuffer(n.FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Fe,n.RENDERBUFFER,Ce.__webglColorRenderbuffer[Fe]);let Ye=i.get(w[Fe]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Ce.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Fe,n.TEXTURE_2D,Ye,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ce.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&o){let w=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[w])}}}function Zt(D){return Math.min(s.maxSamples,D.samples)}function Ie(D){let w=i.get(D);return D.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Sn(D){let w=a.render.frame;u.get(D)!==w&&(u.set(D,w),D.update())}function rt(D,w){let $=D.colorSpace,ve=D.format,ue=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||$!==po&&$!==Vs&&(Nt.getTransfer($)===Yt?(ve!==ts||ue!==hi)&&vt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):xt("WebGLTextures: Unsupported texture color space:",$)),w}function mt(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(c.width=D.naturalWidth||D.width,c.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(c.width=D.displayWidth,c.height=D.displayHeight):(c.width=D.width,c.height=D.height),c}this.allocateTextureUnit=pt,this.resetTextureUnits=ge,this.getTextureUnits=Ue,this.setTextureUnits=Be,this.setTexture2D=we,this.setTexture2DArray=Xe,this.setTexture3D=nt,this.setTextureCube=De,this.rebindTextures=qn,this.setupRenderTarget=Xn,this.updateRenderTargetMipmap=Y,this.updateMultisampleRenderTarget=qt,this.setupDepthRenderbuffer=Wn,this.setupFrameBufferTexture=Gt,this.useMultisampledRTT=Ie,this.dispose=ne}function EM(n,e){function t(i,s=Vs){let r,a=Nt.getTransfer(s);if(i===hi)return n.UNSIGNED_BYTE;if(i===qc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Zc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===_d)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===yd)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===xd)return n.BYTE;if(i===vd)return n.SHORT;if(i===wa)return n.UNSIGNED_SHORT;if(i===jc)return n.INT;if(i===Qi)return n.UNSIGNED_INT;if(i===ii)return n.FLOAT;if(i===es)return n.HALF_FLOAT;if(i===Md)return n.ALPHA;if(i===bd)return n.RGB;if(i===ts)return n.RGBA;if(i===fs)return n.DEPTH_COMPONENT;if(i===_s)return n.DEPTH_STENCIL;if(i===Jc)return n.RED;if(i===$c)return n.RED_INTEGER;if(i===mr)return n.RG;if(i===Kc)return n.RG_INTEGER;if(i===Qc)return n.RGBA_INTEGER;if(i===Bo||i===Oo||i===zo||i===ko)if(a===Yt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Bo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Oo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===zo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ko)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Bo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Oo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===zo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ko)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===eu||i===tu||i===nu||i===iu)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===eu)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===tu)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===nu)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===iu)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===su||i===ru||i===au||i===ou||i===lu||i===Go||i===cu)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===su||i===ru)return a===Yt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===au)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===ou)return r.COMPRESSED_R11_EAC;if(i===lu)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Go)return r.COMPRESSED_RG11_EAC;if(i===cu)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===uu||i===hu||i===du||i===fu||i===pu||i===mu||i===gu||i===xu||i===vu||i===_u||i===yu||i===Mu||i===bu||i===Su)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===uu)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===hu)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===du)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===fu)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===pu)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===mu)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===gu)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===xu)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===vu)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===_u)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===yu)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Mu)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===bu)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Su)return a===Yt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Au||i===Eu||i===Tu)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Au)return a===Yt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Eu)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Tu)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===wu||i===Cu||i===Vo||i===Fu)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===wu)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Cu)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Vo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Fu)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Wr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var TM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,wM=`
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

}`,qd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Eo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new ui({vertexShader:TM,fragmentShader:wM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Bt(new Or(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Zd=class extends ps{constructor(e,t){super();let i=this,s=null,r=1,a=null,l="local-floor",o=1,c=null,u=null,f=null,d=null,g=null,m=null,b=typeof XRWebGLBinding<"u",x=new qd,v={},A=t.getContextAttributes(),I=null,C=null,L=[],T=[],y=new qe,F=null,V=null,B=new zn;B.viewport=new $t;let q=new zn;q.viewport=new $t;let Z=[B,q],X=new Wc,K=null,ne=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(te){let we=L[te];return we===void 0&&(we=new Ma,L[te]=we),we.getTargetRaySpace()},this.getControllerGrip=function(te){let we=L[te];return we===void 0&&(we=new Ma,L[te]=we),we.getGripSpace()},this.getHand=function(te){let we=L[te];return we===void 0&&(we=new Ma,L[te]=we),we.getHandSpace()};function ce(te){let we=T.indexOf(te.inputSource);if(we===-1)return;let Xe=L[we];Xe!==void 0&&(Xe.update(te.inputSource,te.frame,c||a),Xe.dispatchEvent({type:te.type,data:te.inputSource}))}function ie(){s.removeEventListener("select",ce),s.removeEventListener("selectstart",ce),s.removeEventListener("selectend",ce),s.removeEventListener("squeeze",ce),s.removeEventListener("squeezestart",ce),s.removeEventListener("squeezeend",ce),s.removeEventListener("end",ie),s.removeEventListener("inputsourceschange",he);for(let te=0;te<L.length;te++){let we=T[te];we!==null&&(T[te]=null,L[te].disconnect(we))}K=null,ne=null,x.reset();for(let te in v)delete v[te];if(e.setRenderTarget(I),g=null,d=null,f=null,s=null,C=null,pt.stop(),i.isPresenting=!1,e.setPixelRatio(F),e.setSize(y.width,y.height,!1),V!==null){let te=V.camera;te.fov=V.fov,te.zoom=V.zoom,te.updateProjectionMatrix(),V=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(te){r=te,i.isPresenting===!0&&vt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(te){l=te,i.isPresenting===!0&&vt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(te){c=te},this.getBaseLayer=function(){return d!==null?d:g},this.getBinding=function(){return f===null&&b&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(te){if(s=te,s!==null){if(I=e.getRenderTarget(),s.addEventListener("select",ce),s.addEventListener("selectstart",ce),s.addEventListener("selectend",ce),s.addEventListener("squeeze",ce),s.addEventListener("squeezestart",ce),s.addEventListener("squeezeend",ce),s.addEventListener("end",ie),s.addEventListener("inputsourceschange",he),A.xrCompatible!==!0&&await t.makeXRCompatible(),F=e.getPixelRatio(),e.getSize(y),b&&"createProjectionLayer"in XRWebGLBinding.prototype){let Xe=null,nt=null,De=null;A.depth&&(De=A.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Xe=A.stencil?_s:fs,nt=A.stencil?Wr:Qi);let _t={colorFormat:t.RGBA8,depthFormat:De,scaleFactor:r};f=this.getBinding(),d=f.createProjectionLayer(_t),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),C=new yi(d.textureWidth,d.textureHeight,{format:ts,type:hi,depthTexture:new Bs(d.textureWidth,d.textureHeight,nt,void 0,void 0,void 0,void 0,void 0,void 0,Xe),stencilBuffer:A.stencil,colorSpace:e.outputColorSpace,samples:A.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Xe={antialias:A.antialias,alpha:!0,depth:A.depth,stencil:A.stencil,framebufferScaleFactor:r};g=new XRWebGLLayer(s,t,Xe),s.updateRenderState({baseLayer:g}),e.setPixelRatio(1),e.setSize(g.framebufferWidth,g.framebufferHeight,!1),C=new yi(g.framebufferWidth,g.framebufferHeight,{format:ts,type:hi,colorSpace:e.outputColorSpace,stencilBuffer:A.stencil,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1,storeMultisampledDepthBuffer:g.ignoreDepthValues===!1,storeMultisampledStencilBuffer:g.ignoreDepthValues===!1})}C.isXRRenderTarget=!0,this.setFoveation(o),c=null,a=await s.requestReferenceSpace(l),pt.setContext(s),pt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function he(te){for(let we=0;we<te.removed.length;we++){let Xe=te.removed[we],nt=T.indexOf(Xe);nt>=0&&(T[nt]=null,L[nt].disconnect(Xe))}for(let we=0;we<te.added.length;we++){let Xe=te.added[we],nt=T.indexOf(Xe);if(nt===-1){for(let _t=0;_t<L.length;_t++)if(_t>=T.length){T.push(Xe),nt=_t;break}else if(T[_t]===null){T[_t]=Xe,nt=_t;break}if(nt===-1)break}let De=L[nt];De&&De.connect(Xe)}}function re(te,we){we===null?te.matrixWorld.copy(te.matrix):te.matrixWorld.multiplyMatrices(we.matrixWorld,te.matrix),te.matrixWorldInverse.copy(te.matrixWorld).invert()}this.updateCamera=function(te){if(s===null)return;let we=te.near,Xe=te.far;x.texture!==null&&(x.depthNear>0&&(we=x.depthNear),x.depthFar>0&&(Xe=x.depthFar)),X.near=q.near=B.near=we,X.far=q.far=B.far=Xe,(K!==X.near||ne!==X.far)&&(s.updateRenderState({depthNear:X.near,depthFar:X.far}),K=X.near,ne=X.far),X.layers.mask=te.layers.mask|6,B.layers.mask=X.layers.mask&-5,q.layers.mask=X.layers.mask&-3;let nt=te.parent,De=X.cameras;re(X,nt);for(let _t=0;_t<De.length;_t++)re(De[_t],nt);X.projectionMatrix.copy(B.projectionMatrix),X.projectionMatrixInverse.copy(B.projectionMatrixInverse),V===null&&te.isPerspectiveCamera&&(V={camera:te,fov:te.fov,zoom:te.zoom}),ge(te,X,nt)};function ge(te,we,Xe){Xe===null?te.matrix.copy(we.matrixWorld):(te.matrix.copy(Xe.matrixWorld),te.matrix.invert(),te.matrix.multiply(we.matrixWorld)),te.matrix.decompose(te.position,te.quaternion,te.scale),te.updateMatrixWorld(!0),te.projectionMatrix.copy(we.projectionMatrix),te.projectionMatrixInverse.copy(we.projectionMatrixInverse),te.isPerspectiveCamera&&(te.fov=xc*2*Math.atan(1/te.projectionMatrix.elements[5]),te.zoom=1)}this.getCamera=function(){return X},this.getFoveation=function(){if(!(d===null&&g===null))return o},this.setFoveation=function(te){o=te,d!==null&&(d.fixedFoveation=te),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=te)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(X)},this.getCameraTexture=function(te){return v[te]};let Ue=null;function Be(te,we){if(u=we.getViewerPose(c||a),m=we,u!==null){let Xe=u.views;g!==null&&(e.setRenderTargetFramebuffer(C,g.framebuffer),e.setRenderTarget(C));let nt=!1;Xe.length!==X.cameras.length&&(X.cameras.length=0,nt=!0);for(let it=0;it<Xe.length;it++){let kt=Xe[it],tn=null;if(g!==null)tn=g.getViewport(kt);else{let In=f.getViewSubImage(d,kt);tn=In.viewport,it===0&&(e.setRenderTargetTextures(C,In.colorTexture,In.depthStencilTexture),e.setRenderTarget(C))}let Lt=Z[it];Lt===void 0&&(Lt=new zn,Lt.layers.enable(it),Lt.viewport=new $t,Z[it]=Lt),Lt.matrix.fromArray(kt.transform.matrix),Lt.matrix.decompose(Lt.position,Lt.quaternion,Lt.scale),Lt.projectionMatrix.fromArray(kt.projectionMatrix),Lt.projectionMatrixInverse.copy(Lt.projectionMatrix).invert(),Lt.viewport.set(tn.x,tn.y,tn.width,tn.height),it===0&&(X.matrix.copy(Lt.matrix),X.matrix.decompose(X.position,X.quaternion,X.scale)),nt===!0&&X.cameras.push(Lt)}let De=s.enabledFeatures;if(De&&De.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&b){f=i.getBinding();let it=f.getDepthInformation(Xe[0]);it&&it.isValid&&it.texture&&x.init(it,s.renderState)}if(De&&De.includes("camera-access")&&b){e.state.unbindTexture(),f=i.getBinding();for(let it=0;it<Xe.length;it++){let kt=Xe[it].camera;if(kt){let tn=v[kt];tn||(tn=new Eo,v[kt]=tn);let Lt=f.getCameraImage(kt);tn.sourceTexture=Lt}}}}for(let Xe=0;Xe<L.length;Xe++){let nt=T[Xe],De=L[Xe];nt!==null&&De!==void 0&&De.update(nt,we,c||a)}Ue&&Ue(te,we),we.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:we}),m=null}let pt=new o0;pt.setAnimationLoop(Be),this.setAnimationLoop=function(te){Ue=te},this.dispose=function(){}}},CM=new zt,x0=new bt;x0.set(-1,0,0,0,1,0,0,0,1);function FM(n,e){function t(x,v){x.matrixAutoUpdate===!0&&x.updateMatrix(),v.value.copy(x.matrix)}function i(x,v){v.color.getRGB(x.fogColor.value,Rd(n)),v.isFog?(x.fogNear.value=v.near,x.fogFar.value=v.far):v.isFogExp2&&(x.fogDensity.value=v.density)}function s(x,v,A,I,C){v.isNodeMaterial?v.uniformsNeedUpdate=!1:v.isMeshBasicMaterial?r(x,v):v.isMeshLambertMaterial?(r(x,v),v.envMap&&(x.envMapIntensity.value=v.envMapIntensity)):v.isMeshToonMaterial?(r(x,v),f(x,v)):v.isMeshPhongMaterial?(r(x,v),u(x,v),v.envMap&&(x.envMapIntensity.value=v.envMapIntensity)):v.isMeshStandardMaterial?(r(x,v),d(x,v),v.isMeshPhysicalMaterial&&g(x,v,C)):v.isMeshMatcapMaterial?(r(x,v),m(x,v)):v.isMeshDepthMaterial?r(x,v):v.isMeshDistanceMaterial?(r(x,v),b(x,v)):v.isMeshNormalMaterial?r(x,v):v.isLineBasicMaterial?(a(x,v),v.isLineDashedMaterial&&l(x,v)):v.isPointsMaterial?o(x,v,A,I):v.isSpriteMaterial?c(x,v):v.isShadowMaterial?(x.color.value.copy(v.color),x.opacity.value=v.opacity):v.isShaderMaterial&&(v.uniformsNeedUpdate=!1)}function r(x,v){x.opacity.value=v.opacity,v.color&&x.diffuse.value.copy(v.color),v.emissive&&x.emissive.value.copy(v.emissive).multiplyScalar(v.emissiveIntensity),v.map&&(x.map.value=v.map,t(v.map,x.mapTransform)),v.alphaMap&&(x.alphaMap.value=v.alphaMap,t(v.alphaMap,x.alphaMapTransform)),v.bumpMap&&(x.bumpMap.value=v.bumpMap,t(v.bumpMap,x.bumpMapTransform),x.bumpScale.value=v.bumpScale,v.side===kn&&(x.bumpScale.value*=-1)),v.normalMap&&(x.normalMap.value=v.normalMap,t(v.normalMap,x.normalMapTransform),x.normalScale.value.copy(v.normalScale),v.side===kn&&x.normalScale.value.negate()),v.displacementMap&&(x.displacementMap.value=v.displacementMap,t(v.displacementMap,x.displacementMapTransform),x.displacementScale.value=v.displacementScale,x.displacementBias.value=v.displacementBias),v.emissiveMap&&(x.emissiveMap.value=v.emissiveMap,t(v.emissiveMap,x.emissiveMapTransform)),v.specularMap&&(x.specularMap.value=v.specularMap,t(v.specularMap,x.specularMapTransform)),v.alphaTest>0&&(x.alphaTest.value=v.alphaTest);let A=e.get(v),I=A.envMap,C=A.envMapRotation;I&&(x.envMap.value=I,x.envMapRotation.value.setFromMatrix4(CM.makeRotationFromEuler(C)).transpose(),I.isCubeTexture&&I.isRenderTargetTexture===!1&&x.envMapRotation.value.premultiply(x0),x.reflectivity.value=v.reflectivity,x.ior.value=v.ior,x.refractionRatio.value=v.refractionRatio),v.lightMap&&(x.lightMap.value=v.lightMap,x.lightMapIntensity.value=v.lightMapIntensity,t(v.lightMap,x.lightMapTransform)),v.aoMap&&(x.aoMap.value=v.aoMap,x.aoMapIntensity.value=v.aoMapIntensity,t(v.aoMap,x.aoMapTransform))}function a(x,v){x.diffuse.value.copy(v.color),x.opacity.value=v.opacity,v.map&&(x.map.value=v.map,t(v.map,x.mapTransform))}function l(x,v){x.dashSize.value=v.dashSize,x.totalSize.value=v.dashSize+v.gapSize,x.scale.value=v.scale}function o(x,v,A,I){x.diffuse.value.copy(v.color),x.opacity.value=v.opacity,x.size.value=v.size*A,x.scale.value=I*.5,v.map&&(x.map.value=v.map,t(v.map,x.uvTransform)),v.alphaMap&&(x.alphaMap.value=v.alphaMap,t(v.alphaMap,x.alphaMapTransform)),v.alphaTest>0&&(x.alphaTest.value=v.alphaTest)}function c(x,v){x.diffuse.value.copy(v.color),x.opacity.value=v.opacity,x.rotation.value=v.rotation,v.map&&(x.map.value=v.map,t(v.map,x.mapTransform)),v.alphaMap&&(x.alphaMap.value=v.alphaMap,t(v.alphaMap,x.alphaMapTransform)),v.alphaTest>0&&(x.alphaTest.value=v.alphaTest)}function u(x,v){x.specular.value.copy(v.specular),x.shininess.value=Math.max(v.shininess,1e-4)}function f(x,v){v.gradientMap&&(x.gradientMap.value=v.gradientMap)}function d(x,v){x.metalness.value=v.metalness,v.metalnessMap&&(x.metalnessMap.value=v.metalnessMap,t(v.metalnessMap,x.metalnessMapTransform)),x.roughness.value=v.roughness,v.roughnessMap&&(x.roughnessMap.value=v.roughnessMap,t(v.roughnessMap,x.roughnessMapTransform)),v.envMap&&(x.envMapIntensity.value=v.envMapIntensity)}function g(x,v,A){x.ior.value=v.ior,v.diffuseRoughness>0&&(x.diffuseRoughness.value=v.diffuseRoughness,v.diffuseRoughnessMap&&(x.diffuseRoughnessMap.value=v.diffuseRoughnessMap,t(v.diffuseRoughnessMap,x.diffuseRoughnessMapTransform))),v.sheen>0&&(x.sheenColor.value.copy(v.sheenColor).multiplyScalar(v.sheen),x.sheenRoughness.value=v.sheenRoughness,v.sheenColorMap&&(x.sheenColorMap.value=v.sheenColorMap,t(v.sheenColorMap,x.sheenColorMapTransform)),v.sheenRoughnessMap&&(x.sheenRoughnessMap.value=v.sheenRoughnessMap,t(v.sheenRoughnessMap,x.sheenRoughnessMapTransform))),v.clearcoat>0&&(x.clearcoat.value=v.clearcoat,x.clearcoatRoughness.value=v.clearcoatRoughness,v.clearcoatMap&&(x.clearcoatMap.value=v.clearcoatMap,t(v.clearcoatMap,x.clearcoatMapTransform)),v.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=v.clearcoatRoughnessMap,t(v.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),v.clearcoatNormalMap&&(x.clearcoatNormalMap.value=v.clearcoatNormalMap,t(v.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(v.clearcoatNormalScale),v.side===kn&&x.clearcoatNormalScale.value.negate())),v.dispersion>0&&(x.dispersion.value=v.dispersion),v.retroreflectivity>0&&(x.retroreflectivity.value=v.retroreflectivity),v.iridescence>0&&(x.iridescence.value=v.iridescence,x.iridescenceIOR.value=v.iridescenceIOR,x.iridescenceThicknessMinimum.value=v.iridescenceThicknessMinimum,x.iridescenceThicknessMaximum.value=v.iridescenceThicknessMaximum,v.iridescenceMap&&(x.iridescenceMap.value=v.iridescenceMap,t(v.iridescenceMap,x.iridescenceMapTransform)),v.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=v.iridescenceThicknessMap,t(v.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),v.transmission>0&&(x.transmission.value=v.transmission,x.transmissionSamplerMap.value=A.texture,x.transmissionSamplerSize.value.set(A.width,A.height),v.transmissionMap&&(x.transmissionMap.value=v.transmissionMap,t(v.transmissionMap,x.transmissionMapTransform)),x.thickness.value=v.thickness,v.thicknessMap&&(x.thicknessMap.value=v.thicknessMap,t(v.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=v.attenuationDistance,x.attenuationColor.value.copy(v.attenuationColor)),v.anisotropy>0&&(x.anisotropyVector.value.set(v.anisotropy*Math.cos(v.anisotropyRotation),v.anisotropy*Math.sin(v.anisotropyRotation)),v.anisotropyMap&&(x.anisotropyMap.value=v.anisotropyMap,t(v.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=v.specularIntensity,x.specularColor.value.copy(v.specularColor),v.specularColorMap&&(x.specularColorMap.value=v.specularColorMap,t(v.specularColorMap,x.specularColorMapTransform)),v.specularIntensityMap&&(x.specularIntensityMap.value=v.specularIntensityMap,t(v.specularIntensityMap,x.specularIntensityMapTransform))}function m(x,v){v.matcap&&(x.matcap.value=v.matcap)}function b(x,v){let A=e.get(v).light;x.referencePosition.value.setFromMatrixPosition(A.matrixWorld),x.nearDistance.value=A.shadow.camera.near,x.farDistance.value=A.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function RM(n,e,t,i){let s={},r={};function a(A,I){let C=I.program;i.uniformBlockBinding(A,C,s[A.id])}function l(A,I){let C=s[A.id];C===void 0&&(m(A),C=o(A),s[A.id]=C,A.addEventListener("dispose",x));let L=I.program;i.updateUBOMapping(A,L);let T=e.render.frame;r[A.id]!==T&&(c(A),r[A.id]=T)}function o(A){let I=n.createBuffer(),C=A.__size,L=A.usage;return n.bindBuffer(n.UNIFORM_BUFFER,I),n.bufferData(n.UNIFORM_BUFFER,C,L),n.bindBuffer(n.UNIFORM_BUFFER,null),I}function c(A){let I=s[A.id],C=A.uniforms,L=A.__cache;n.bindBuffer(n.UNIFORM_BUFFER,I);for(let T=0,y=C.length;T<y;T++){let F=C[T];if(Array.isArray(F))for(let V=0,B=F.length;V<B;V++)u(F[V],T,V,L);else u(F,T,0,L)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(A,I,C,L){if(d(A,I,C,L)===!0){let T=A.__offset,y=A.value;if(Array.isArray(y)){let F=0;for(let V=0;V<y.length;V++){let B=y[V],q=b(B,!0);f(B,A.__data,F),F+=q.storage/Float32Array.BYTES_PER_ELEMENT}}else f(y,A.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,T,A.__data)}}function f(A,I,C){typeof A=="number"||typeof A=="boolean"?I[C]=A:A.isMatrix3?(I[C]=A.elements[0],I[C+1]=A.elements[1],I[C+2]=A.elements[2],I[C+3]=0,I[C+4]=A.elements[3],I[C+5]=A.elements[4],I[C+6]=A.elements[5],I[C+7]=0,I[C+8]=A.elements[6],I[C+9]=A.elements[7],I[C+10]=A.elements[8],I[C+11]=0):ArrayBuffer.isView(A)?I.set(A.subarray(0,I.length-C),C):A.toArray(I,C)}function d(A,I,C,L){let T=A.value,y=I+"_"+C;if(Array.isArray(T)){L[y]===void 0&&(L[y]=[]);let F=L[y],V=!1;for(let B=0;B<T.length;B++)g(T[B],F,B)===!0&&(V=!0);return V}return g(T,L,y)}function g(A,I,C){if(I[C]===void 0)return typeof A=="number"||typeof A=="boolean"?I[C]=A:ArrayBuffer.isView(A)?I[C]=A.slice():I[C]=A.clone(),!0;{let L=I[C];if(typeof A=="number"||typeof A=="boolean"){if(L!==A)return I[C]=A,!0}else{if(ArrayBuffer.isView(A))return!0;if(L.equals(A)===!1)return L.copy(A),!0}}return!1}function m(A){let I=A.uniforms,C=0,L=16;for(let y=0,F=I.length;y<F;y++){let V=Array.isArray(I[y])?I[y]:[I[y]];for(let B=0,q=V.length;B<q;B++){let Z=V[B],X=Array.isArray(Z.value)?Z.value:[Z.value],K=Array.isArray(I[y])||Array.isArray(Z.value),ne=C;for(let ie=0,he=X.length;ie<he;ie++){let re=X[ie],ge=b(re,K),Ue=C%L,Be=Ue%ge.boundary,pt=Ue+Be;C+=Be,pt!==0&&L-pt<ge.storage&&(C+=L-pt),ie===0&&(ne=C),C+=ge.storage}let ce=Z.type==="int"?Int32Array:Z.type==="uint"?Uint32Array:Float32Array;Z.__data=new ce((C-ne)/Float32Array.BYTES_PER_ELEMENT),Z.__offset=ne}}let T=C%L;return T>0&&(C+=L-T),A.__size=C,A.__cache={},this}function b(A,I){let C={boundary:0,storage:0};return typeof A=="number"||typeof A=="boolean"?(C.boundary=4,C.storage=4):A.isVector2?(C.boundary=8,C.storage=8):A.isVector3||A.isColor?(C.boundary=16,C.storage=12):A.isVector4?(C.boundary=16,C.storage=16):A.isMatrix3?(C.boundary=16,C.storage=48):A.isMatrix4?(C.boundary=16,C.storage=64):A.isTexture?vt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(A)?(C.boundary=16,C.storage=A.byteLength):vt("WebGLRenderer: Unsupported uniform value type.",A),I===!0&&(C.boundary=16,C.storage=Math.ceil(C.storage/16)*16),C}function x(A){let I=A.target;I.removeEventListener("dispose",x),n.deleteBuffer(s[I.id]),delete s[I.id],delete r[I.id]}function v(){for(let A in s)n.deleteBuffer(s[A]);s={},r={}}return{bind:a,update:l,dispose:v}}var IM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ys=null;function PM(){return ys===null&&(ys=new Mo(IM,16,16,mr,es),ys.name="DFG_LUT",ys.minFilter=ti,ys.magFilter=ti,ys.wrapS=us,ys.wrapT=us,ys.generateMipmaps=!1,ys.needsUpdate=!0),ys}var Ra=class{constructor(e={}){let{canvas:t=Pm(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:l=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:d=!1,outputBufferType:g=hi}=e;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=a;let b=g,x=new Set([Qc,Kc,$c]),v=new Set([hi,Qi,wa,Wr,qc,Zc]),A=new Uint32Array(4),I=new Int32Array(4),C={textures:[],min:[],max:[],resolution:[],intensity:[]},L=null,T=null,y=[],F=[],V=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=vs,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let B=this,q=!1,Z=null,X=null,K=null,ne=null;this._outputColorSpace=_i;let ce=0,ie=0,he=null,re=-1,ge=null,Ue=new $t,Be=new $t,pt=null,te=new et(0),we=0,Xe=t.width,nt=t.height,De=1,_t=null,pn=null,it=new $t(0,0,Xe,nt),kt=new $t(0,0,Xe,nt),tn=!1,Lt=new rr,In=new Mc,sn=!1,ei=!1,Gt=new zt,jn=new H,Fn=new $t,Wn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},qn=!1;function Xn(){return he===null?De:1}let Y=i;function Yn(M,R){return t.getContext(M,R)}let qt,Zt,Ie,Sn,rt,mt,D,w,$,ve,ue,Ee,Ce,oe,le,Fe,Ye,k,se,xe,be,Pe,Ne;try{let M={alpha:!0,depth:s,stencil:r,antialias:l,premultipliedAlpha:o,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",Tt,!1),t.addEventListener("webglcontextrestored",_,!1),t.addEventListener("webglcontextcreationerror",S,!1),Y===null){let R="webgl2";if(Y=Yn(R,M),Y===null)throw Yn(R)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ot()}catch(M){throw t.removeEventListener("webglcontextlost",Tt,!1),t.removeEventListener("webglcontextrestored",_,!1),t.removeEventListener("webglcontextcreationerror",S,!1),xt("WebGLRenderer: "+M.message),M}function ot(){qt=new H1(Y),qt.init(),be=new EM(Y,qt),Zt=new P1(Y,qt,e,be),Ie=new SM(Y,qt),Zt.reversedDepthBuffer&&d&&Ie.buffers.depth.setReversed(!0),X=Y.createFramebuffer(),K=Y.createFramebuffer(),ne=Y.createFramebuffer(),Sn=new Y1(Y),rt=new cM,mt=new AM(Y,qt,Ie,rt,Zt,be,Sn),D=new V1(B),w=new Xx(Y),Pe=new R1(Y,w),$=new W1(Y,w,Sn,Pe),ve=new q1(Y,$,w,Pe,Sn),k=new j1(Y,Zt,mt),le=new L1(rt),ue=new lM(B,D,qt,Zt,Pe,le),Ee=new FM(B,rt),Ce=new hM,oe=new xM(qt),Ye=new F1(B,D,Ie,ve,m,o),Fe=new bM(B,ve,Zt),Ne=new RM(Y,Sn,Zt,Ie),se=new I1(Y,qt,Sn),xe=new X1(Y,qt,Sn),Sn.programs=ue.programs,B.capabilities=Zt,B.extensions=qt,B.properties=rt,B.renderLists=Ce,B.shadowMap=Fe,B.state=Ie,B.info=Sn}b!==hi&&(V=new J1(b,t.width,t.height,l,s,r));let fe=new Zd(B,Y);this.xr=fe,this.getContext=function(){return Y},this.getContextAttributes=function(){return Y.getContextAttributes()},this.forceContextLoss=function(){let M=qt.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){let M=qt.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return De},this.setPixelRatio=function(M){M===void 0||M===De||(De=M,this.setSize(Xe,nt,!1))},this.getSize=function(M){return M.set(Xe,nt)},this.setSize=function(M,R,N=!0){if(fe.isPresenting){vt("WebGLRenderer: Can't change size while VR device is presenting.");return}Xe=M,nt=R,t.width=Math.floor(M*De),t.height=Math.floor(R*De),N===!0&&(t.style.width=M+"px",t.style.height=R+"px"),V!==null&&V.setSize(t.width,t.height),this.setViewport(0,0,M,R)},this.getDrawingBufferSize=function(M){return M.set(Xe*De,nt*De).floor()},this.setDrawingBufferSize=function(M,R,N){Xe=M,nt=R,De=N,t.width=Math.floor(M*N),t.height=Math.floor(R*N),V!==null&&V.setSize(t.width,t.height),this.setViewport(0,0,M,R)},this.setEffects=function(M){if(b===hi){xt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(M){for(let R=0;R<M.length;R++)if(M[R].isOutputPass===!0){vt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}V.setEffects(M||[])},this.getCurrentViewport=function(M){return M.copy(Ue)},this.getViewport=function(M){return M.copy(it)},this.setViewport=function(M,R,N,z){M.isVector4?it.set(M.x,M.y,M.z,M.w):it.set(M,R,N,z),Ie.viewport(Ue.copy(it).multiplyScalar(Xn()).round())},this.getScissor=function(M){return M.copy(kt)},this.setScissor=function(M,R,N,z){M.isVector4?kt.set(M.x,M.y,M.z,M.w):kt.set(M,R,N,z),Ie.scissor(Be.copy(kt).multiplyScalar(Xn()).round())},this.getScissorTest=function(){return tn},this.setScissorTest=function(M){Ie.setScissorTest(tn=M)},this.setOpaqueSort=function(M){_t=M},this.setTransparentSort=function(M){pn=M},this.getClearColor=function(M){return M.copy(Ye.getClearColor())},this.setClearColor=function(){Ye.setClearColor(...arguments)},this.getClearAlpha=function(){return Ye.getClearAlpha()},this.setClearAlpha=function(){Ye.setClearAlpha(...arguments)},this.clear=function(M=!0,R=!0,N=!0){let z=0;if(M){let U=!1;if(he!==null){let j=he.texture.format;U=x.has(j)}if(U){let j=he.texture.type,ee=v.has(j),ae=Ye.getClearColor(),pe=Ye.getClearAlpha(),Me=ae.r,Ae=ae.g,O=ae.b;ee?(A[0]=Me,A[1]=Ae,A[2]=O,A[3]=pe,Y.clearBufferuiv(Y.COLOR,0,A)):(I[0]=Me,I[1]=Ae,I[2]=O,I[3]=pe,Y.clearBufferiv(Y.COLOR,0,I))}else z|=Y.COLOR_BUFFER_BIT}R&&(z|=Y.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),N&&(z|=Y.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z!==0&&Y.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(M){M.setRenderer(this),Z=M},this.dispose=function(){t.removeEventListener("webglcontextlost",Tt,!1),t.removeEventListener("webglcontextrestored",_,!1),t.removeEventListener("webglcontextcreationerror",S,!1),V!==null&&V.dispose(),Ye.dispose(),Ce.dispose(),oe.dispose(),mt.dispose(),rt.dispose(),D.dispose(),ve.dispose(),$.dispose(),Pe.dispose(),Ne.dispose(),ue.dispose(),fe.dispose(),fe.removeEventListener("sessionstart",Se),fe.removeEventListener("sessionend",Je),Le.stop()};function Tt(M){M.preventDefault(),wd("WebGLRenderer: Context Lost."),q=!0}function _(){wd("WebGLRenderer: Context Restored."),q=!1;let M=Sn.autoReset,R=Fe.enabled,N=Fe.autoUpdate,z=Fe.needsUpdate,U=Fe.type;ot(),Sn.autoReset=M,Fe.enabled=R,Fe.autoUpdate=N,Fe.needsUpdate=z,Fe.type=U}function S(M){xt("WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function E(M){let R=M.target;R.removeEventListener("dispose",E),p(R)}function p(M){P(M),rt.remove(M)}function P(M){let R=rt.get(M).programs;R!==void 0&&(R.forEach(function(N){ue.releaseProgram(N)}),(M.isShaderMaterial||M.isNodeMaterial)&&ue.releaseShaderCache(M))}this.renderBufferDirect=function(M,R,N,z,U,j){R===null&&(R=Wn);let ee=U.isMesh&&U.matrixWorld.determinantAffine()<0,ae=Qe(M,R,N,z,U);Ie.setMaterial(z,ee);let pe=N.index,Me=1;if(z.wireframe===!0){if(pe=$.getWireframeAttribute(N),pe===void 0)return;Me=2}let Ae=N.drawRange,O=N.attributes.position,ye=Ae.start*Me,ke=(Ae.start+Ae.count)*Me;j!==null&&(ye=Math.max(ye,j.start*Me),ke=Math.min(ke,(j.start+j.count)*Me)),pe!==null?(ye=Math.max(ye,0),ke=Math.min(ke,pe.count)):O!=null&&(ye=Math.max(ye,0),ke=Math.min(ke,O.count));let tt=ke-ye;if(tt<0||tt===1/0)return;Pe.setup(U,z,ae,N,pe);let We,$e=se;if(pe!==null&&(We=w.get(pe),$e=xe,$e.setIndex(We)),U.isMesh)z.wireframe===!0?(Ie.setLineWidth(z.wireframeLinewidth*Xn()),$e.setMode(Y.LINES)):$e.setMode(Y.TRIANGLES);else if(U.isLine){let ct=z.linewidth;ct===void 0&&(ct=1),Ie.setLineWidth(ct*Xn()),U.isLineSegments?$e.setMode(Y.LINES):U.isLineLoop?$e.setMode(Y.LINE_LOOP):$e.setMode(Y.LINE_STRIP)}else U.isPoints?$e.setMode(Y.POINTS):U.isSprite&&$e.setMode(Y.TRIANGLES);if(U.isBatchedMesh)if(qt.get("WEBGL_multi_draw"))$e.renderMultiDraw(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount);else{let ct=U._multiDrawStarts,Re=U._multiDrawCounts,At=U._multiDrawCount,st=pe?w.get(pe).bytesPerElement:1,Xt=rt.get(z).currentProgram.getUniforms();for(let It=0;It<At;It++)Xt.setValue(Y,"_gl_DrawID",It),$e.render(ct[It]/st,Re[It])}else if(U.isInstancedMesh)$e.renderInstances(ye,tt,U.count);else if(N.isInstancedBufferGeometry){let ct=N._maxInstanceCount!==void 0?N._maxInstanceCount:1/0,Re=Math.min(N.instanceCount,ct);$e.renderInstances(ye,tt,Re)}else $e.render(ye,tt)};function J(M,R,N,z){Z!==null&&M.isNodeMaterial&&Z.setObject(z,M),sn===!0&&le.setState(M,N,!1),M.transparent===!0&&M.side===xs&&M.forceSinglePass===!1?(M.side=kn,M.needsUpdate=!0,at(M,R,z),M.side=fr,M.needsUpdate=!0,at(M,R,z),M.side=xs):at(M,R,z)}this.compile=function(M,R,N=null){N===null&&(N=M),Z!==null&&Z.renderStart(M,R,N),T=oe.get(N),T.init(R),F.push(T),N.traverseVisible(function(U){U.isLight&&U.layers.test(R.layers)&&(T.pushLight(U),U.castShadow&&T.pushShadow(U))}),M!==N&&M.traverseVisible(function(U){U.isLight&&U.layers.test(R.layers)&&(T.pushLight(U),U.castShadow&&T.pushShadow(U))}),T.setupLights(),Z!==null&&Z.updateLights(T.state.lightsArray),ei=this.localClippingEnabled,sn=le.init(this.clippingPlanes,ei),sn===!0&&le.setGlobalState(this.clippingPlanes,R),Z!==null&&Fe.render(T.state.shadowsArray,N,R);let z=new Set;return M.traverse(function(U){if(!(U.isMesh||U.isPoints||U.isLine||U.isSprite))return;let j=U.material;if(j)if(Array.isArray(j))for(let ee=0;ee<j.length;ee++){let ae=j[ee];J(ae,N,R,U),z.add(ae)}else J(j,N,R,U),z.add(j)}),T=F.pop(),Z!==null&&Z.renderEnd(),z},this.compileAsync=function(M,R,N=null){let z=this.compile(M,R,N);return new Promise(U=>{function j(){if(z.forEach(function(ee){let pe=rt.get(ee).currentProgram;(pe===void 0||pe.isReady())&&z.delete(ee)}),z.size===0){U(M);return}setTimeout(j,10)}qt.get("KHR_parallel_shader_compile")!==null?j():setTimeout(j,10)})};let Q=null;function me(M){Q&&Q(M)}function Se(){Le.stop()}function Je(){Le.start()}let Le=new o0;Le.setAnimationLoop(me),typeof self<"u"&&Le.setContext(self),this.setAnimationLoop=function(M){Q=M,fe.setAnimationLoop(M),M===null?Le.stop():Le.start()},fe.addEventListener("sessionstart",Se),fe.addEventListener("sessionend",Je),this.render=function(M,R){if(R!==void 0&&R.isCamera!==!0){xt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(q===!0)return;Z!==null&&Z.renderStart(M,R);let N=fe.enabled===!0&&fe.isPresenting===!0,z=V!==null&&(he===null||N)&&V.begin(B,he);if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),R.parent===null&&R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),fe.enabled===!0&&fe.isPresenting===!0&&(V===null||V.isCompositing()===!1)&&(fe.cameraAutoUpdate===!0&&fe.updateCamera(R),R=fe.getCamera()),M.isScene===!0&&M.onBeforeRender(B,M,R,he),T=oe.get(M,F.length),T.init(R),T.state.textureUnits=mt.getTextureUnits(),F.push(T),Gt.multiplyMatrices(R.projectionMatrix,R.matrixWorldInverse),R.isArrayCamera?In.setFromArrayCamera(R):Lt.setFromProjectionMatrix(Gt,Pi,R.reversedDepth),ei=this.localClippingEnabled,sn=le.init(this.clippingPlanes,ei),L=Ce.get(M,y.length),L.init(),y.push(L),this.info.render.frame++,fe.enabled===!0&&fe.isPresenting===!0){let ee=B.xr.getDepthSensingMesh();ee!==null&&Dt(ee,R,-1/0,B.sortObjects)}Dt(M,R,0,B.sortObjects),L.finish(),Z!==null&&Z.updateLights(T.state.lightsArray),B.sortObjects===!0&&L.sort(_t,pn),qn=fe.enabled===!1||fe.isPresenting===!1||fe.hasDepthSensing()===!1,qn&&Ye.addToRenderList(L,M),this.info.autoReset===!0&&this.info.reset(),sn===!0&&le.beginShadows();let U=T.state.shadowsArray;if(Fe.render(U,M,R),sn===!0&&le.endShadows(),(z&&V.hasRenderPass())===!1){let ee=L.opaque,ae=L.transmissive;if(T.setupLights(),R.isArrayCamera){let pe=R.cameras;if(ae.length>0)for(let Me=0,Ae=pe.length;Me<Ae;Me++){let O=pe[Me];ht(ee,ae,M,O)}qn&&Ye.render(M);for(let Me=0,Ae=pe.length;Me<Ae;Me++){let O=pe[Me];Ve(L,M,O,O.viewport)}}else ae.length>0&&ht(ee,ae,M,R),qn&&Ye.render(M),Ve(L,M,R)}he!==null&&ie===0&&(mt.updateMultisampleRenderTarget(he),mt.updateRenderTargetMipmap(he)),z&&V.end(B),M.isScene===!0&&M.onAfterRender(B,M,R),Pe.resetDefaultState(),re=-1,ge=null,F.pop(),F.length>0?(T=F[F.length-1],mt.setTextureUnits(T.state.textureUnits),sn===!0&&le.setGlobalState(B.clippingPlanes,T.state.camera)):T=null,y.pop(),y.length>0?L=y[y.length-1]:L=null,Z!==null&&Z.renderEnd()};function Dt(M,R,N,z){if(M.visible===!1)return;if(M.layers.test(R.layers)){if(M.isGroup)N=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(R);else if(M.isLight)T.pushLight(M),M.castShadow&&T.pushShadow(M);else if(M.isSprite){let ee=R.isArrayCamera?In:Lt;if(!M.frustumCulled||M.intersectsFrustum(ee)){z&&Fn.setFromMatrixPosition(M.matrixWorld).applyMatrix4(Gt);let ae=ve.update(M),pe=M.material;pe.visible&&L.push(M,ae,pe,N,Fn.z,null,R)}}else if(M.isMesh||M.isLine||M.isPoints){let ee=R.isArrayCamera?In:Lt;if(!M.frustumCulled||M.intersectsFrustum(ee)){let ae=ve.update(M),pe=M.material;if(z&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),Fn.copy(M.boundingSphere.center)):(ae.boundingSphere===null&&ae.computeBoundingSphere(),Fn.copy(ae.boundingSphere.center)),Fn.applyMatrix4(M.matrixWorld).applyMatrix4(Gt)),Array.isArray(pe)){let Me=ae.groups;for(let Ae=0,O=Me.length;Ae<O;Ae++){let ye=Me[Ae],ke=pe[ye.materialIndex];ke&&ke.visible&&L.push(M,ae,ke,N,Fn.z,ye,R)}}else pe.visible&&L.push(M,ae,pe,N,Fn.z,null,R)}}}let j=M.children;for(let ee=0,ae=j.length;ee<ae;ee++)Dt(j[ee],R,N,z)}function Ve(M,R,N,z){let{opaque:U,transmissive:j,transparent:ee}=M;T.setupLightsView(N),sn===!0&&le.setGlobalState(B.clippingPlanes,N),z&&Ie.viewport(Ue.copy(z)),U.length>0&&lt(U,R,N),j.length>0&&lt(j,R,N),ee.length>0&&lt(ee,R,N),Ie.buffers.depth.setTest(!0),Ie.buffers.depth.setMask(!0),Ie.buffers.color.setMask(!0),Ie.setPolygonOffset(!1)}function ht(M,R,N,z){if((N.isScene===!0?N.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[z.id]===void 0){let ye=qt.has("EXT_color_buffer_half_float")||qt.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[z.id]=new yi(1,1,{generateMipmaps:!0,type:ye?es:hi,minFilter:Hr,samples:Math.max(4,Zt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Nt.workingColorSpace})}let j=T.state.transmissionRenderTarget[z.id],ee=z.viewport||Ue;j.setSize(ee.z*B.transmissionResolutionScale,ee.w*B.transmissionResolutionScale);let ae=B.getRenderTarget(),pe=B.getActiveCubeFace(),Me=B.getActiveMipmapLevel();B.setRenderTarget(j),B.getClearColor(te),we=B.getClearAlpha(),we<1&&B.setClearColor(16777215,.5),B.clear(),qn&&Ye.render(N);let Ae=B.toneMapping;B.toneMapping=vs;let O=z.viewport;if(z.viewport!==void 0&&(z.viewport=void 0),T.setupLightsView(z),sn===!0&&le.setGlobalState(B.clippingPlanes,z),lt(M,N,z),mt.updateMultisampleRenderTarget(j),mt.updateRenderTargetMipmap(j),qt.has("WEBGL_multisampled_render_to_texture")===!1){let ye=!1;for(let ke=0,tt=R.length;ke<tt;ke++){let We=R[ke],{object:$e,geometry:ct,material:Re,group:At}=We;if(Re.side===xs&&$e.layers.test(z.layers)){let st=Re.side;Re.side=kn,Re.needsUpdate=!0,St($e,N,z,ct,Re,At),Re.side=st,Re.needsUpdate=!0,ye=!0}}ye===!0&&(mt.updateMultisampleRenderTarget(j),mt.updateRenderTargetMipmap(j))}B.setRenderTarget(ae,pe,Me),B.setClearColor(te,we),O!==void 0&&(z.viewport=O),B.toneMapping=Ae}function lt(M,R,N){let z=R.isScene===!0?R.overrideMaterial:null;for(let U=0,j=M.length;U<j;U++){let ee=M[U],{object:ae,geometry:pe,group:Me}=ee,Ae=ee.material;Ae.allowOverride===!0&&z!==null&&(Ae=z),ae.layers.test(N.layers)&&St(ae,R,N,pe,Ae,Me)}}function St(M,R,N,z,U,j){Z!==null&&U.isNodeMaterial&&Z.setObject(M,U),M.onBeforeRender(B,R,N,z,U,j),M.modelViewMatrix.multiplyMatrices(N.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),U.onBeforeRender(B,R,N,z,M,j),U.transparent===!0&&U.side===xs&&U.forceSinglePass===!1?(U.side=kn,U.needsUpdate=!0,B.renderBufferDirect(N,R,z,U,M,j),U.side=fr,U.needsUpdate=!0,B.renderBufferDirect(N,R,z,U,M,j),U.side=xs):B.renderBufferDirect(N,R,z,U,M,j),M.onAfterRender(B,R,N,z,U,j)}function Mt(M){let R=0;for(let N of M)N.texture!==null&&R++;return R}function at(M,R,N){R.isScene!==!0&&(R=Wn);let z=rt.get(M),U=T.state.lights,j=T.state.shadowsArray,ee=U.state.version,ae=ue.getParameters(M,U.state,j,R,N,T.state.lightProbeGridArray),pe=ue.getProgramCacheKey(ae),Me=z.programs;z.environment=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?R.environment:null,z.fog=R.fog;let Ae=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap;z.envMap=D.get(M.envMap||z.environment,Ae),z.envMapRotation=z.environment!==null&&M.envMap===null?R.environmentRotation:M.envMapRotation,Me===void 0&&(M.addEventListener("dispose",E),Me=new Map,z.programs=Me,z.programVariants=new Map);let O=Me.get(pe);if(O!==void 0){if(z.currentProgram===O&&z.lightsStateVersion===ee)return He(M,ae),O}else ae.uniforms=ue.getUniforms(M),Z!==null&&M.isNodeMaterial&&Z.build(M,N,ae),M.onBeforeCompile(ae,B),O=ue.acquireProgram(ae,pe),Me.set(pe,O),z.uniforms=ae.uniforms;let ye=z.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(ye.clippingPlanes=le.uniform),He(M,ae),z.needsLights=je(M),z.lightsStateVersion=ee,z.needsLights&&(ye.ambientLightColor.value=U.state.ambient,ye.sunLights.value=U.state.sun,ye.sunLightShadows.value=U.state.sunShadow,ye.directionalLights.value=U.state.directional,ye.directionalLightShadows.value=U.state.directionalShadow,ye.spotLights.value=U.state.spot,ye.spotLightShadows.value=U.state.spotShadow,ye.rectAreaLights.value=U.state.rectArea,ye.ltc_1.value=U.state.rectAreaLTC1,ye.ltc_2.value=U.state.rectAreaLTC2,ye.pointLights.value=U.state.point,ye.pointLightShadows.value=U.state.pointShadow,ye.hemisphereLights.value=U.state.hemi,ye.sunShadowMatrix.value=U.state.sunShadowMatrix,ye.sunShadowCascade.value=U.state.sunShadowCascade,ye.directionalShadowMatrix.value=U.state.directionalShadowMatrix,ye.spotLightMatrix.value=U.state.spotLightMatrix,ye.spotLightMap.value=U.state.spotLightMap,ye.pointShadowMatrix.value=U.state.pointShadowMatrix),z.numLightProbeGrids=Mt(T.state.lightProbeGridArray),z.currentProgram=O,z.uniformsList=null,O}function yt(M,R,N,z,U){let j=rt.get(M),ee=j.currentProgram.id+","+z+","+U,ae=j.programVariants.get(ee);return ae===void 0?(ae=at(M,R,N),j.programVariants.set(ee,ae)):(j.currentProgram=ae,j.uniformsList=null,j.outputColorSpace=z,j.toneMapping=U),ae}function gt(M){if(M.uniformsList===null){let R=M.currentProgram.getUniforms();M.uniformsList=Ca.seqWithValue(R.seq,M.uniforms)}return M.uniformsList}function He(M,R){let N=rt.get(M);N.outputColorSpace=R.outputColorSpace,N.batching=R.batching,N.batchingColor=R.batchingColor,N.instancing=R.instancing,N.instancingColor=R.instancingColor,N.instancingMorph=R.instancingMorph,N.skinning=R.skinning,N.morphTargets=R.morphTargets,N.morphNormals=R.morphNormals,N.morphColors=R.morphColors,N.morphTargetsCount=R.morphTargetsCount,N.numClippingPlanes=R.numClippingPlanes,N.numIntersection=R.numClipIntersection,N.vertexAlphas=R.vertexAlphas,N.vertexTangents=R.vertexTangents,N.toneMapping=R.toneMapping}function Qe(M,R,N,z,U){R.isScene!==!0&&(R=Wn),mt.resetTextureUnits();let j=R.fog,ee=z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial?R.environment:null,ae=he===null?B.outputColorSpace:he.isXRRenderTarget===!0?he.texture.colorSpace:Nt.workingColorSpace,pe=z.isMeshStandardMaterial||z.isMeshLambertMaterial&&!z.envMap||z.isMeshPhongMaterial&&!z.envMap,Me=D.get(z.envMap||ee,pe),Ae=z.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,O=!!N.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),ye=!!N.morphAttributes.position,ke=!!N.morphAttributes.normal,tt=!!N.morphAttributes.color,We=vs;z.toneMapped&&(he===null||he.isXRRenderTarget===!0)&&(We=B.toneMapping);let $e=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,ct=$e!==void 0?$e.length:0,Re=rt.get(z),At=T.state.lights;if(sn===!0&&(ei===!0||M!==ge)){let an=M===ge&&z.id===re;le.setState(z,M,an)}let st=!1,Xt=!1;z.version===Re.__version?Re.needsLights&&Re.lightsStateVersion!==At.state.version||U.isBatchedMesh&&Re.batching===!1||!U.isBatchedMesh&&Re.batching===!0||U.isBatchedMesh&&Re.batchingColor===!0&&U._colorsTexture===null||U.isBatchedMesh&&Re.batchingColor===!1&&U._colorsTexture!==null||U.isInstancedMesh&&Re.instancing===!1||!U.isInstancedMesh&&Re.instancing===!0||U.isSkinnedMesh&&Re.skinning===!1||!U.isSkinnedMesh&&Re.skinning===!0||U.isInstancedMesh&&Re.instancingColor===!0&&U.instanceColor===null||U.isInstancedMesh&&Re.instancingColor===!1&&U.instanceColor!==null||U.isInstancedMesh&&Re.instancingMorph===!0&&U.morphTexture===null||U.isInstancedMesh&&Re.instancingMorph===!1&&U.morphTexture!==null||Re.envMap!==Me||z.fog===!0&&Re.fog!==j||Re.numClippingPlanes!==void 0&&(Re.numClippingPlanes!==le.numPlanes||Re.numIntersection!==le.numIntersection)||Re.vertexAlphas!==Ae||Re.vertexTangents!==O||Re.morphTargets!==ye||Re.morphNormals!==ke||Re.morphColors!==tt||Re.morphTargetsCount!==ct||Re.numLightProbeGrids!==Mt(T.state.lightProbeGridArray)?st=!0:(Re.outputColorSpace!==ae||Re.toneMapping!==We)&&(Xt=!0):(st=!0,Re.__version=z.version);let It=Re.currentProgram;(st===!0||Xt===!0)&&(It=Xt===!0?yt(z,R,U,ae,We):at(z,R,U),Z&&z.isNodeMaterial&&Z.onUpdateProgram(z,It,Re));let un=!1,rn=!1,hn=!1,dt=It.getUniforms(),On=Re.uniforms;if(Ie.useProgram(It.program)&&(un=!0,rn=!0,hn=!0),z.id!==re&&(re=z.id,rn=!0),un||ge!==M){Ie.buffers.depth.getReversed()&&M.reversedDepth!==!0&&(M._reversedDepth=!0,M.updateProjectionMatrix()),dt.setValue(Y,"projectionMatrix",M.projectionMatrix),dt.setValue(Y,"viewMatrix",M.matrixWorldInverse);let Pn=dt.map.cameraPosition;Pn!==void 0&&Pn.setValue(Y,jn.setFromMatrixPosition(M.matrixWorld)),Zt.logarithmicDepthBuffer&&dt.setValue(Y,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)&&dt.setValue(Y,"isOrthographic",M.isOrthographicCamera===!0),ge!==M&&(ge=M,rn=!0,hn=!0)}if(Re.needsLights&&(At.state.sunShadowMap.length>0&&dt.setValue(Y,"sunShadowMap",At.state.sunShadowMap,mt),At.state.directionalShadowMap.length>0&&dt.setValue(Y,"directionalShadowMap",At.state.directionalShadowMap,mt),At.state.spotShadowMap.length>0&&dt.setValue(Y,"spotShadowMap",At.state.spotShadowMap,mt),At.state.pointShadowMap.length>0&&dt.setValue(Y,"pointShadowMap",At.state.pointShadowMap,mt)),U.isSkinnedMesh){dt.setOptional(Y,U,"bindMatrix"),dt.setOptional(Y,U,"bindMatrixInverse");let an=U.skeleton;an&&(an.boneTexture===null&&an.computeBoneTexture(),dt.setValue(Y,"boneTexture",an.boneTexture,mt))}U.isBatchedMesh&&(dt.setOptional(Y,U,"batchingTexture"),dt.setValue(Y,"batchingTexture",U._matricesTexture,mt),dt.setOptional(Y,U,"batchingIdTexture"),dt.setValue(Y,"batchingIdTexture",U._indirectTexture,mt),dt.setOptional(Y,U,"batchingColorTexture"),U._colorsTexture!==null&&dt.setValue(Y,"batchingColorTexture",U._colorsTexture,mt));let Xi=N.morphAttributes;if((Xi.position!==void 0||Xi.normal!==void 0||Xi.color!==void 0)&&k.update(U,N,It),(rn||Re.receiveShadow!==U.receiveShadow)&&(Re.receiveShadow=U.receiveShadow,dt.setValue(Y,"receiveShadow",U.receiveShadow)),(z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial)&&z.envMap===null&&R.environment!==null&&(On.envMapIntensity.value=R.environmentIntensity),On.dfgLUT!==void 0&&(On.dfgLUT.value=PM()),rn){if(dt.setValue(Y,"toneMappingExposure",B.toneMappingExposure),Re.needsLights&&ze(On,hn),j&&z.fog===!0&&Ee.refreshFogUniforms(On,j),Ee.refreshMaterialUniforms(On,z,De,nt,T.state.transmissionRenderTarget[M.id]),Re.needsLights&&Re.numLightProbeGrids>0){let an=C,Pn=0;for(let os of T.state.lightProbeGridArray)os.texture!==null&&(an.textures[Pn]=os.texture,an.min[Pn]=os.boundingBox.min,an.max[Pn]=os.boundingBox.max,an.resolution[Pn]=os.resolution,an.intensity[Pn]=os.intensity,Pn++);for(let os in an)an[os].length=Pn;On.probesSH.value=an.textures,On.probesMin.value=an.min,On.probesMax.value=an.max,On.probesResolution.value=an.resolution,On.probesIntensity.value=an.intensity}Ca.upload(Y,gt(Re),On,mt)}if(z.isShaderMaterial&&z.uniformsNeedUpdate===!0&&(Ca.upload(Y,gt(Re),On,mt),z.uniformsNeedUpdate=!1),z.isSpriteMaterial&&dt.setValue(Y,"center",U.center),dt.setValue(Y,"modelViewMatrix",U.modelViewMatrix),dt.setValue(Y,"normalMatrix",U.normalMatrix),dt.setValue(Y,"modelMatrix",U.matrixWorld),z.uniformsGroups!==void 0){let an=z.uniformsGroups;for(let Pn=0,os=an.length;Pn<os;Pn++){let fp=an[Pn];Ne.update(fp,It),Ne.bind(fp,It)}}return It}function ze(M,R){M.ambientLightColor.needsUpdate=R,M.sunLights.needsUpdate=R,M.sunLightShadows.needsUpdate=R,M.directionalLights.needsUpdate=R,M.directionalLightShadows.needsUpdate=R,M.pointLights.needsUpdate=R,M.pointLightShadows.needsUpdate=R,M.spotLights.needsUpdate=R,M.spotLightShadows.needsUpdate=R,M.rectAreaLights.needsUpdate=R,M.hemisphereLights.needsUpdate=R}function je(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return ce},this.getActiveMipmapLevel=function(){return ie},this.getRenderTarget=function(){return he},this.setRenderTargetTextures=function(M,R,N){let z=rt.get(M);z.__autoAllocateDepthBuffer=M.resolveDepthBuffer===!1,z.__autoAllocateDepthBuffer===!1&&(z.__useRenderToTexture=!1),rt.get(M.texture).__webglTexture=R,rt.get(M.depthTexture).__webglTexture=z.__autoAllocateDepthBuffer?void 0:N,z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(M,R){let N=rt.get(M);N.__webglFramebuffer=R,N.__useDefaultFramebuffer=R===void 0},this.setRenderTarget=function(M,R=0,N=0){he=M,ce=R,ie=N;let z=null,U=!1,j=!1;if(M){let ae=rt.get(M);if(ae.__useDefaultFramebuffer!==void 0){Ie.bindFramebuffer(Y.FRAMEBUFFER,ae.__webglFramebuffer),Ue.copy(M.viewport),Be.copy(M.scissor),pt=M.scissorTest,Ie.viewport(Ue),Ie.scissor(Be),Ie.setScissorTest(pt),re=-1;return}else if(ae.__webglFramebuffer===void 0)mt.setupRenderTarget(M);else if(ae.__hasExternalTextures)mt.rebindTextures(M,rt.get(M.texture).__webglTexture,rt.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){let Ae=M.depthTexture;if(ae.__boundDepthTexture!==Ae){if(Ae!==null&&rt.has(Ae)&&(M.width!==Ae.image.width||M.height!==Ae.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");mt.setupDepthRenderbuffer(M)}}let pe=M.texture;(pe.isData3DTexture||pe.isDataArrayTexture||pe.isCompressedArrayTexture)&&(j=!0);let Me=rt.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(Me[R])?z=Me[R][N]:z=Me[R],U=!0):M.samples>0&&mt.useMultisampledRTT(M)===!1?z=rt.get(M).__webglMultisampledFramebuffer:Array.isArray(Me)?z=Me[N]:z=Me,Ue.copy(M.viewport),Be.copy(M.scissor),pt=M.scissorTest}else Ue.copy(it).multiplyScalar(De).round(),Be.copy(kt).multiplyScalar(De).round(),pt=tn;if(N!==0&&(z=X),Ie.bindFramebuffer(Y.FRAMEBUFFER,z)&&Ie.drawBuffers(M,z),Ie.viewport(Ue),Ie.scissor(Be),Ie.setScissorTest(pt),U){let ae=rt.get(M.texture);Y.framebufferTexture2D(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_CUBE_MAP_POSITIVE_X+R,ae.__webglTexture,N)}else if(j){let ae=R;for(let pe=0;pe<M.textures.length;pe++){let Me=rt.get(M.textures[pe]);Y.framebufferTextureLayer(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0+pe,Me.__webglTexture,N,ae)}}else if(M!==null&&N!==0){let ae=rt.get(M.texture);Y.framebufferTexture2D(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_2D,ae.__webglTexture,N)}re=-1};function Ze(M){let R=rt.get(M);return(R.__readFormat!==M.format||R.__readType!==M.type)&&(R.__readFormat=M.format,R.__readType=M.type,R.__formatReadable=Zt.textureFormatReadable(M.format),R.__typeReadable=Zt.textureTypeReadable(M.type)),R}this.readRenderTargetPixels=function(M,R,N,z,U,j,ee,ae=0){if(!(M&&M.isWebGLRenderTarget)){xt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let pe=rt.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&ee!==void 0&&(pe=pe[ee]),Array.isArray(pe)&&(pe=pe[0]),pe){let Me=Ie.getBoundFramebuffer(Y.READ_FRAMEBUFFER);Ie.bindFramebuffer(Y.READ_FRAMEBUFFER,pe);try{let Ae=M.textures[ae],O=Ae.format,ye=Ae.type;M.textures.length>1&&Y.readBuffer(Y.COLOR_ATTACHMENT0+ae);let ke=Ze(Ae);if(ke.__formatReadable===!1){xt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ke.__typeReadable===!1){xt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}R>=0&&R<=M.width-z&&N>=0&&N<=M.height-U&&Y.readPixels(R,N,z,U,be.convert(O),be.convert(ye),j)}finally{Ie.bindFramebuffer(Y.READ_FRAMEBUFFER,Me)}}},this.readRenderTargetPixelsAsync=async function(M,R,N,z,U,j,ee,ae=0){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let pe=rt.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&ee!==void 0&&(pe=pe[ee]),Array.isArray(pe)&&(pe=pe[0]),pe)if(R>=0&&R<=M.width-z&&N>=0&&N<=M.height-U){let Me=Ie.getBoundFramebuffer(Y.READ_FRAMEBUFFER);Ie.bindFramebuffer(Y.READ_FRAMEBUFFER,pe);let Ae=M.textures[ae],O=Ae.format,ye=Ae.type;M.textures.length>1&&Y.readBuffer(Y.COLOR_ATTACHMENT0+ae);let ke=Ze(Ae);if(ke.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ke.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let tt=Y.createBuffer();Y.bindBuffer(Y.PIXEL_PACK_BUFFER,tt),Y.bufferData(Y.PIXEL_PACK_BUFFER,j.byteLength,Y.STREAM_READ),Y.readPixels(R,N,z,U,be.convert(O),be.convert(ye),0),Y.bindBuffer(Y.PIXEL_PACK_BUFFER,null),Ie.bindFramebuffer(Y.READ_FRAMEBUFFER,Me);let We=Y.fenceSync(Y.SYNC_GPU_COMMANDS_COMPLETE,0);return Y.flush(),await Dm(Y,We,4),Y.bindBuffer(Y.PIXEL_PACK_BUFFER,tt),Y.getBufferSubData(Y.PIXEL_PACK_BUFFER,0,j),Y.bindBuffer(Y.PIXEL_PACK_BUFFER,null),Y.deleteBuffer(tt),Y.deleteSync(We),j}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(M,R=null,N=0){let z=Math.pow(2,-N),U=Math.floor(M.image.width*z),j=Math.floor(M.image.height*z),ee=R!==null?R.x:0,ae=R!==null?R.y:0;mt.setTexture2D(M,0),Ie.activeTexture(Y.TEXTURE0),Y.copyTexSubImage2D(Y.TEXTURE_2D,N,0,0,ee,ae,U,j),Ie.unbindTexture()},this.copyTextureToTexture=function(M,R,N=null,z=null,U=0,j=0){let ee,ae,pe,Me,Ae,O,ye,ke,tt,We=M.isCompressedTexture?M.mipmaps[j]:M.image;if(N!==null)ee=N.max.x-N.min.x,ae=N.max.y-N.min.y,pe=N.isBox3?N.max.z-N.min.z:1,Me=N.min.x,Ae=N.min.y,O=N.isBox3?N.min.z:0;else{let dt=Math.pow(2,-U);ee=Math.floor(M.width*dt),ae=Math.floor(M.height*dt),M.isDataArrayTexture?pe=We.depth:M.isData3DTexture?pe=Math.floor(We.depth*dt):pe=1,Me=0,Ae=0,O=0}z!==null?(ye=z.x,ke=z.y,tt=z.z):(ye=0,ke=0,tt=0);let $e=be.convert(R.format),ct=be.convert(R.type),Re;R.isData3DTexture?(mt.setTexture3D(R,0),Re=Y.TEXTURE_3D):R.isDataArrayTexture||R.isCompressedArrayTexture?(mt.setTexture2DArray(R,0),Re=Y.TEXTURE_2D_ARRAY):(mt.setTexture2D(R,0),Re=Y.TEXTURE_2D),Ie.activeTexture(Y.TEXTURE0),Ie.pixelStorei(Y.UNPACK_FLIP_Y_WEBGL,R.flipY),Ie.pixelStorei(Y.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),Ie.pixelStorei(Y.UNPACK_ALIGNMENT,R.unpackAlignment);let At=Ie.getParameter(Y.UNPACK_ROW_LENGTH),st=Ie.getParameter(Y.UNPACK_IMAGE_HEIGHT),Xt=Ie.getParameter(Y.UNPACK_SKIP_PIXELS),It=Ie.getParameter(Y.UNPACK_SKIP_ROWS),un=Ie.getParameter(Y.UNPACK_SKIP_IMAGES);Ie.pixelStorei(Y.UNPACK_ROW_LENGTH,We.width),Ie.pixelStorei(Y.UNPACK_IMAGE_HEIGHT,We.height),Ie.pixelStorei(Y.UNPACK_SKIP_PIXELS,Me),Ie.pixelStorei(Y.UNPACK_SKIP_ROWS,Ae),Ie.pixelStorei(Y.UNPACK_SKIP_IMAGES,O);let rn=M.isDataArrayTexture||M.isData3DTexture,hn=R.isDataArrayTexture||R.isData3DTexture;if(M.isDepthTexture){let dt=rt.get(M),On=rt.get(R),Xi=rt.get(dt.__renderTarget),an=rt.get(On.__renderTarget);Ie.bindFramebuffer(Y.READ_FRAMEBUFFER,Xi.__webglFramebuffer),Ie.bindFramebuffer(Y.DRAW_FRAMEBUFFER,an.__webglFramebuffer);for(let Pn=0;Pn<pe;Pn++)rn&&(Y.framebufferTextureLayer(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,rt.get(M).__webglTexture,U,O+Pn),Y.framebufferTextureLayer(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,rt.get(R).__webglTexture,j,tt+Pn)),Y.blitFramebuffer(Me,Ae,Me+ee,Ae+ae,ye,ke,ye+ee,ke+ae,Y.DEPTH_BUFFER_BIT,Y.NEAREST);Ie.bindFramebuffer(Y.READ_FRAMEBUFFER,null),Ie.bindFramebuffer(Y.DRAW_FRAMEBUFFER,null)}else if(U!==0||M.isRenderTargetTexture||rt.has(M)){let dt=rt.get(M),On=rt.get(R);Ie.bindFramebuffer(Y.READ_FRAMEBUFFER,K),Ie.bindFramebuffer(Y.DRAW_FRAMEBUFFER,ne);for(let Xi=0;Xi<pe;Xi++)rn?Y.framebufferTextureLayer(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,dt.__webglTexture,U,O+Xi):Y.framebufferTexture2D(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_2D,dt.__webglTexture,U),hn?Y.framebufferTextureLayer(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,On.__webglTexture,j,tt+Xi):Y.framebufferTexture2D(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_2D,On.__webglTexture,j),U!==0?Y.blitFramebuffer(Me,Ae,Me+ee,Ae+ae,ye,ke,ye+ee,ke+ae,Y.COLOR_BUFFER_BIT,Y.NEAREST):hn?Y.copyTexSubImage3D(Re,j,ye,ke,tt+Xi,Me,Ae,ee,ae):Y.copyTexSubImage2D(Re,j,ye,ke,Me,Ae,ee,ae);Ie.bindFramebuffer(Y.READ_FRAMEBUFFER,null),Ie.bindFramebuffer(Y.DRAW_FRAMEBUFFER,null)}else hn?M.isDataTexture||M.isData3DTexture?Y.texSubImage3D(Re,j,ye,ke,tt,ee,ae,pe,$e,ct,We.data):R.isCompressedArrayTexture?Y.compressedTexSubImage3D(Re,j,ye,ke,tt,We.width,We.height,pe,$e,We.data):Y.texSubImage3D(Re,j,ye,ke,tt,ee,ae,pe,$e,ct,We):M.isDataTexture?Y.texSubImage2D(Y.TEXTURE_2D,j,ye,ke,ee,ae,$e,ct,We.data):M.isCompressedTexture?Y.compressedTexSubImage2D(Y.TEXTURE_2D,j,ye,ke,We.width,We.height,$e,We.data):Y.texSubImage2D(Y.TEXTURE_2D,j,ye,ke,ee,ae,$e,ct,We);Ie.pixelStorei(Y.UNPACK_ROW_LENGTH,At),Ie.pixelStorei(Y.UNPACK_IMAGE_HEIGHT,st),Ie.pixelStorei(Y.UNPACK_SKIP_PIXELS,Xt),Ie.pixelStorei(Y.UNPACK_SKIP_ROWS,It),Ie.pixelStorei(Y.UNPACK_SKIP_IMAGES,un),j===0&&R.generateMipmaps===!0&&R.mipmapsAutoUpdate===!0&&Y.generateMipmap(Re),Ie.unbindTexture()},this.initRenderTarget=function(M){rt.get(M).__webglFramebuffer===void 0&&mt.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?mt.setTextureCube(M,0):M.isData3DTexture?mt.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?mt.setTexture2DArray(M,0):mt.setTexture2D(M,0),Ie.unbindTexture()},this.resetState=function(){ce=0,ie=0,he=null,Ie.reset(),Pe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Pi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Nt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Nt._getUnpackColorSpace()}};var bf={};Mh(bf,{AMBIENTES:()=>xn,BASICAS:()=>Zr,BICHOS:()=>wi,CLASES:()=>zu,COSTO_CLASE:()=>Na,COSTO_MEJORA:()=>qo,DIFICULTAD:()=>Qo,ESPECIALES:()=>Bi,EVOLUCION:()=>As,GOLPES:()=>jo,JEFES:()=>Oi,LLEVA:()=>is,MEJORAS:()=>Hu,METAS:()=>Qd,MURO:()=>jr,MUTACIONES:()=>za,MUTS:()=>sf,NB:()=>Ua,NIVELES:()=>zi,PLANTAS:()=>Kt,PURO:()=>Ei,REGLAS:()=>Ko,TIPOS:()=>Ai,TORRE:()=>Xs,TUTORIAL:()=>Mf,VERSION:()=>Vu,alcance:()=>b0,aliados:()=>yn,amurallar:()=>cf,angulo:()=>Ti,aplicarFoto:()=>xf,armar:()=>uf,atacar:()=>ff,ataque:()=>bs,automatica:()=>df,chance:()=>rl,clase:()=>lf,completar:()=>yf,construir:()=>af,costoNivel:()=>Yu,costoSubir:()=>el,crear:()=>Es,cria:()=>S0,criaBichos:()=>vr,cuentas:()=>rf,desdeInvitacion:()=>_f,diario:()=>Xu,disponibles:()=>sl,enviar:()=>Ba,estrellas:()=>tf,evolucionar:()=>hf,foto:()=>gf,ganadas:()=>$o,gastadas:()=>Kd,guardia:()=>nf,invitacion:()=>vf,jefeEn:()=>_r,libre:()=>Oa,libres:()=>Jr,media:()=>Un,mezcla:()=>w0,muroMax:()=>qr,nivelDe:()=>Ss,nivelMax:()=>tl,orden:()=>Zu,paso:()=>pf,pensar:()=>R0,posicion:()=>Ju,premios:()=>ef,protegido:()=>Va,puede:()=>gr,rapidez:()=>M0,rasgos:()=>di,renta:()=>il,reunir:()=>C0,ruta:()=>Ga,sinNidos:()=>ju,subir:()=>of,tierra:()=>Wu,todosA:()=>T0,tope:()=>nl,valorVenta:()=>Jo,vecinosDe:()=>yr,vender:()=>E0,vida:()=>Ui,vidaMax:()=>si});var Ti=(n,e)=>Math.acos(Math.max(-1,Math.min(1,n[0]*e[0]+n[1]*e[1]+n[2]*e[2]))),Vu=6,ns=(n,e=2)=>Math.round(n*10**e)/10**e,La=n=>String(ns(n,1)).replace(".",Fr),Kt={flor:{nombre:h("Flor solar"),corto:h("da savia"),costo:30,v:14,a:0,f:0,c:2,lado:"fondo",dato:n=>La(1.2*n)+h(" de savia por segundo")},nido:{nombre:h("Nido"),corto:h("cría bichos"),costo:40,v:20,a:1,f:1,c:1,lado:"fondo",dato:n=>h("un bicho cada ")+La(5/n)+h(" s, hasta ")+(10+8*n)},espino:{nombre:h("Espino"),corto:h("dispara"),costo:35,v:18,a:3,f:1,c:0,lado:"frente",dato:n=>h("saca ")+La(.42*n)+h(" bichos por segundo al que pasa cerca")},roble:{nombre:h("Roble escudo"),corto:h("aguanta"),costo:45,v:46,a:1,f:5,c:1,lado:"frente",dato:n=>h("da +")+12*n+h("% de defensa a los claros vecinos")},hongo:{nombre:h("Hongo nodriza"),corto:h("cría al lado"),costo:50,v:18,a:0,f:1,c:5,lado:"fondo",dato:n=>h("cría acá y en cada claro vecino, hasta ")+(4+4*n)+h(" bichos")},helecho:{nombre:h("Helecho escarcha"),corto:h("frena"),costo:45,v:20,a:2,f:2,c:1,lado:"frente",dato:n=>h("los enemigos cercanos van ")+(25+12*n)+h("% más lento")},catapulta:{nombre:h("Lanzasemillas"),corto:h("bombardea"),costo:70,v:20,a:3,f:0,c:0,lado:"frente",dato:n=>h("cada 6 s saca ")+2*n+h(" bichos de un claro enemigo a distancia")},liana:{nombre:h("Liana veloz"),corto:h("acelera"),costo:35,v:16,a:1,f:1,c:3,lado:"fondo",dato:n=>h("la tropa que sale de acá va ")+(35+25*n)+h("% más rápido")},magma:{nombre:h("Flor de magma"),corto:h("quema"),costo:55,v:24,a:5,f:2,c:0,lado:"frente",dato:n=>h("quema ")+La(.8*n)+h(" por segundo a quien ataque acá o al lado")},loto:{nombre:h("Loto dorado"),corto:h("mucha savia"),costo:65,v:12,a:0,f:0,c:3,lado:"fondo",dato:n=>La(2.4*n)+h(" de savia por segundo, pero se defiende mal")},carnivora:{nombre:h("Carnívora"),corto:h("devora"),costo:60,v:26,a:4,f:2,c:1,lado:"frente",dato:n=>h("cada 7 s se come ")+(2+2*n)+h(" enemigos de un bocado")},bomba:{nombre:h("Cactus bomba"),corto:h("explota"),costo:40,v:10,a:2,f:0,c:0,lado:"frente",dato:n=>h("si la toman, explota y mata ")+(6+6*n)},diente:{nombre:h("Diente de león"),corto:h("toma claros"),costo:60,v:14,a:2,f:0,c:2,lado:"frente",dato:n=>h("cada ")+(15-3*n)+h(" s saca ")+2*n+h(" de un claro vecino, y si queda vacío es tuyo")},prisma:{nombre:h("Prisma"),corto:h("potencia"),costo:55,v:30,a:1,f:3,c:2,lado:"fondo",dato:n=>h("las plantas vecinas rinden ")+20*n+h("% más")},madre:{nombre:h("Árbol madre"),corto:h("savia y bichos"),costo:120,v:40,a:1,f:3,c:4,lado:"fondo",dato:n=>La(1*n)+h(" de savia y cría, hasta ")+(14+8*n)+h(" bichos")}},LM={a:4,f:3,c:4};function di(n,e){let t=n==="corazon"?LM:Kt[n];return{vida:n==="corazon"?60+25*e:Math.round(t.v*(1+.5*(e-1))),ataque:ns(t.a*.1*(.6+.4*e)),defensa:ns(t.f*.1*(.7+.3*e)),cura:ns(t.c*.12*(.6+.4*e))}}var Ss=(n,e)=>e.k==="corazon"?n.era[e.d]:e.n,si=(n,e)=>e.k?Math.round(di(e.k,Ss(n,e)).vida*(1+.1*Zo(n,e.d,3))*(xr(n,"fragil")?.5:1)):0,Hu=[{id:"raices",nombre:h("Raíces hondas"),dato:n=>h("Empezás cada batalla con ")+15*n+h(" de savia extra")},{id:"savia",nombre:h("Savia espesa"),dato:n=>h("Entra ")+5*n+h("% más de savia")},{id:"crias",nombre:h("Crías sanas"),dato:n=>h("Tus bichos nacen ")+5*n+h("% más rápido")},{id:"corteza",nombre:h("Corteza dura"),dato:n=>h("Tus plantas tienen ")+10*n+h("% más de vida")},{id:"colmillos",nombre:h("Colmillos"),dato:n=>h("Tus bichos pegan ")+3*n+h("% más fuerte")}],qo=[4,8,14],Kd=n=>n.reduce((e,t)=>e+qo.slice(0,t).reduce((i,s)=>i+s,0),0),Zo=(n,e,t)=>e===1&&n.mej&&n.mej[t]||0,xr=(n,e)=>n.pl.regla===e,wi=[{id:"comun",nombre:h("Común"),corto:h("parejo en todo"),atq:1,vid:1,vel:1,rom:1,cur:0,cri:1,era:1},{id:"blindado",nombre:h("Blindado"),corto:h("aguanta mucho, camina lento"),atq:.9,vid:1.85,vel:.75,rom:.85,cur:0,cri:.84,era:1},{id:"veloz",nombre:h("Veloz"),corto:h("llega antes, aguanta menos"),atq:1,vid:.82,vel:1.7,rom:.8,cur:0,cri:1.05,era:1},{id:"escupidor",nombre:h("Escupidor"),corto:h("pega fuerte, es frágil"),atq:1.85,vid:.76,vel:.95,rom:1.1,cur:0,cri:.92,era:2},{id:"taladro",nombre:h("Taladro"),corto:h("rompe plantas y muros"),atq:.98,vid:1.08,vel:.92,rom:3,cur:0,cri:.93,era:2},{id:"sanador",nombre:h("Sanador"),corto:h("cura a su grupo en la pelea"),atq:.7,vid:1,vel:1,rom:.7,cur:1,cri:.8,era:3}],Na=15,Ua=wi.length,Ei=n=>wi.map((e,t)=>t===n?1:0),Un=(n,e)=>{let t=0;for(let i=0;i<Ua;i++)t+=n[i]*wi[i][e];return t},Ou=(n,e,t)=>{let i=n.tr+e;if(i<=1e-6){n.mx=t.slice();return}n.mx=n.mx.map((s,r)=>(s*Math.max(0,n.tr)+t[r]*e)/i),n.tr=i},vr=n=>n==="corazon"||n==="nido"||n==="madre"||n==="hongo",jr={costo:[50,90,140],vida:[35,70,115]},Xs={costo:[60,100,150],pega:[.45,.9,1.4]},qr=n=>n.mu?jr.vida[n.mu-1]:0,Jo=n=>{let e=0;for(let t=1;t<=n.n;t++)e+=Yu(n.k,t);return Math.floor(e/2)},Zr=["flor","nido","espino"],Bi=Object.keys(Kt).filter(n=>!Zr.includes(n)),zu=[null,"corazon",...Object.keys(Kt)],is=3,$o=n=>Bi.slice(0,Math.min(Bi.length,Math.floor(n/4))),xn=[{id:"tierra",nombre:h("Tierra"),regla:h("Sin sorpresas: ideal para aprender."),mundos:[h("Musgo"),h("Pradera"),h("Arcilla"),h("Raíz")]},{id:"lluvia",nombre:h("Lluvia"),regla:h("Cuando llueve, la savia rinde 40% más y todos caminan más lento."),general:"lluvia",mundos:[h("Llovizna"),h("Charco"),h("Aguacero"),h("Diluvio")]},{id:"fuego",nombre:h("Fuego"),regla:h("Se prenden claros. Sacá la tropa cuando veas el aviso."),golpe:["fuego"],cada:11,mundos:[h("Chispa"),h("Brasa"),h("Hoguera"),h("Incendio")]},{id:"hielo",nombre:h("Hielo"),regla:h("Algunos claros se congelan: ni crían ni dejan salir tropa."),golpe:["hielo"],cada:9,mundos:[h("Escarcha"),h("Nevada"),h("Glaciar"),h("Ventisca")]},{id:"rayo",nombre:h("Rayo"),regla:h("Caen rayos que matan media tropa. El aviso dura poco."),golpe:["rayo"],cada:8,mundos:[h("Nubarrón"),h("Relámpago"),h("Trueno"),h("Tormenta")]},{id:"arena",nombre:h("Arena"),regla:h("La tormenta de arena frena la tropa y ciega a los espinos."),general:"arena",mundos:[h("Duna"),h("Espejismo"),h("Oasis"),h("Simún")]},{id:"lava",nombre:h("Lava"),regla:h("La lava brota en los claros y quema a quien esté ahí."),golpe:["lava"],cada:9,mundos:[h("Fumarola"),h("Basalto"),h("Cráter"),h("Erupción")]},{id:"esporas",nombre:h("Esporas"),regla:h("Nubes tóxicas frenan las crías y enferman la tropa."),golpe:["veneno"],cada:9,mundos:[h("Ciénaga"),h("Moho"),h("Bruma"),h("Pantano")]},{id:"meteoritos",nombre:h("Meteoritos"),regla:h("Un meteorito mata casi toda la tropa y baja un nivel la planta."),golpe:["meteorito"],cada:11,mundos:[h("Cometa"),h("Impacto"),h("Enjambre"),h("Cinturón")]},{id:"viento",nombre:h("Viento"),regla:h("Con las ráfagas todos corren 70% más: atacá y defendé rápido."),general:"viento",mundos:[h("Brisa"),h("Ráfaga"),h("Vendaval"),h("Ciclón")]},{id:"cristal",nombre:h("Cristal"),regla:h("La luz rebota: todo lo que dispara llega 40% más lejos."),general:"cristal",fijo:!0,mundos:[h("Cuarzo"),h("Amatista"),h("Geoda"),h("Espectro")]},{id:"eclipse",nombre:h("Eclipse"),regla:h("Durante el eclipse casi no hay savia, pero se cría 70% más."),general:"eclipse",mundos:[h("Penumbra"),h("Ocaso"),h("Umbra"),h("Medianoche")]},{id:"origen",nombre:h("Origen del Óxido"),regla:h("Rayos, meteoritos y eclipses, todo junto."),general:"eclipse",golpe:["rayo","meteorito"],cada:9,mundos:[h("Ceniza"),h("Núcleo")]}],jo={fuego:{aviso:4,dura:6,quema:.07},hielo:{aviso:2.5,dura:9},rayo:{aviso:2.5,dura:0,mata:.5},lava:{aviso:4,dura:8,quema:.09},veneno:{aviso:3,dura:10,quema:.035},meteorito:{aviso:5,dura:0,mata:.7}},Ai=[null,...Object.keys(jo)],Qd={corazon:{nombre:h("Tomá el Corazón de Óxido")},conquista:{nombre:h("Llegá a tener {v} claros")},rescate:{nombre:h("Tomá el claro dorado y aguantalo {v} segundos")},aguante:{nombre:h("Aguantá {m} sin perder tu Corazón")},sinnido:{nombre:h("Tomá el Corazón de Óxido sin plantar Nidos")},jefe:{nombre:h("Derrotá al jefe: {j}")}},Oi=[{id:"escarabajo",nombre:h("Escarabajo Herrumbre"),corto:h("Pisa fuerte: los claros vecinos pierden parte de la tropa."),n:130,pega:1.3,cada:13},{id:"reina",nombre:h("Reina Colmena"),corto:h("Pare bichos y los manda a tus claros."),n:160,pega:1.5,cada:15},{id:"gusano",nombre:h("Gusano Taladro"),corto:h("Se entierra y aparece en tu frontera."),n:190,pega:1.7,cada:21},{id:"arana",nombre:h("Araña de Cristal"),corto:h("Teje telarañas que congelan tus claros."),n:320,pega:2.4,cada:14},{id:"coloso",nombre:h("Coloso del Núcleo"),corto:h("Usa los golpes de todos los demás jefes."),n:230,pega:1.6,cada:16}],Ko={abundancia:{nombre:h("Lluvia de savia"),dato:h("Entra 80% más de savia para los dos.")},sequia:{nombre:h("Sequía"),dato:h("Entra 40% menos de savia, pero los dos arrancan con 140.")},veloces:{nombre:h("Todos corren"),dato:h("La tropa camina 60% más rápido.")},adultos:{nombre:h("Sin infancia"),dato:h("Los dos arrancan en la etapa 2.")},fragil:{nombre:h("Plantas de papel"),dato:h("Todas las plantas tienen la mitad de vida.")},bombardeo:{nombre:h("Cielo enojado"),dato:h("Caen rayos, lava, hielo y meteoritos sin parar.")},criadero:{nombre:h("Superpoblación"),dato:h("Los bichos nacen 60% más rápido.")},jefe:{nombre:h("Visita del jefe"),dato:h("Un jefe camina por el planeta. Derrotalo para ganar.")}},DM=30,v0=13,zi=xn.flatMap((n,e)=>n.mundos.map(t=>({nombre:t,amb:e}))).map((n,e)=>{let t=e/49;return{...n,num:e+1,n:Math.round(18+24*t),ia:ns(.42+.72*t),cada:ns(5.8-4*Math.pow(t,.9)),espera:Math.round(85-73*Math.pow(t,.7)),salvaje:Math.round(4+9*t),base:Math.round(60+50*t),semilla:11+e*37,mazo:Bi.slice(0,Math.floor(e/4)).filter((i,s,r)=>s>=r.length-4)}}).map(n=>NM(n));function NM(n){let e=(n.num-1)/49,t=n.num%10,i=t===0?"jefe":t===3?"conquista":t===5?"rescate":t===7?"aguante":t===9?"sinnido":"corazon";return n.meta={t:i,v:i==="conquista"?Math.ceil(n.n*.65):i==="rescate"?25:i==="aguante"?210+Math.round(e*6)*15:0},i==="jefe"&&(n.jefe=n.num/10-1,n.ia=ns(n.ia*(n.num===50?.74:.85)),n.espera=Math.max(40,n.espera)),i==="aguante"&&(n.ia=ns(n.ia*1.15),n.espera=Math.round(n.espera*.4)),n.par=Math.round((4+5*e)*2)*30,n.pierde=(1+Math.round(4*e))*(i==="jefe"?3:1),n}var ef=n=>[n.meta&&n.meta.t==="jefe"?"jefe":"ganar",n.meta&&n.meta.t==="aguante"?"tierra":"rapido","cuida"],Wu=n=>Math.ceil(n.n*.3),tf=n=>n.fin!==1?0:1|((n.pl.meta&&n.pl.meta.t==="aguante"?n.nodos.filter(e=>e.d===1).length>=Wu(n.pl):n.t<=n.pl.par)?2:0)|((n.cta?n.cta.pe:99)<=n.pl.pierde?4:0);function Xu(n){let e=2166136261;for(let c of"brotal"+n)e=Math.imul(e^c.charCodeAt(0),16777619)>>>0;let t=c=>(e=Math.imul(e^e>>>15,2246822519)>>>0,e=(e^e>>>13)>>>0,e%c),i=Object.keys(Ko),s=i[t(i.length)],r=Bi.slice(),a=c=>Array.from({length:c},()=>r.splice(t(r.length),1)[0]),l=a(3);return{nombre:"",amb:t(xn.length),num:0,diario:n,regla:s,presta:l,n:28,ia:s==="sequia"?.8:.72,cada:3.4,espera:45,salvaje:7,base:s==="sequia"?140:60,semilla:1+t(1e6),mazo:a(2),meta:{t:s==="jefe"?"jefe":"corazon",v:0},...s==="jefe"?{jefe:t(4)}:{},par:420,pierde:s==="jefe"?9:3}}var Qo=[[h("Fácil"),.55,4.8,60],[h("Normal"),.9,2.9,30],[h("Difícil"),1.25,1.8,14]],Oa=(n,e,t="solo")=>{let[,i,s,r]=Qo[e];return{nombre:xn[n].nombre,amb:n,num:0,n:t==="coop"?37:30,ia:t==="coop"?ns(i*1.36):i,cada:t==="coop"?ns(s*.8,1):s,espera:r,salvaje:7,base:60,semilla:1,mazo:e?["roble","catapulta","loto"].slice(0,e+1):[]}},nf=(n,e)=>e.k==="corazon"?10+5*n.era[e.d]:0,Jr=(n,e,t=1)=>e.fx==="hielo"?0:Math.max(0,Math.floor((e.tr-nf(n,e))*t+1e-6)),As=[0,110,260,460],za={2:[["caparazon",h("Caparazón"),h("+30% de vida para tus bichos")],["alas",h("Alas"),h("Tus bichos se mueven 50% más rápido")]],3:[["cosecha",h("Cosecha"),h("+35% de savia en todo el planeta")],["espinas",h("Espinas vivas"),h("Tus espinos pegan el doble")]],4:[["marea",h("Marea"),h("Tus nidos crían 50% más rápido")],["titanes",h("Titanes"),h("+40% de ataque: bichos gigantes")]]},sf=[2,3,4].flatMap(n=>za[n].map(e=>e[0])),En=n=>(n.sem=n.sem*1664525+1013904223>>>0,n.sem/4294967296),ka=(n,e,t)=>n.mut[e].includes(t),yn=(n,e,t)=>!!e&&!!t&&n.eq[e]===n.eq[t],Yr=(n,e)=>n.cl.on===e,bs=(n,e)=>e?(1+.3*(n.era[e]-1))*(1+.03*Zo(n,e,4))*(ka(n,e,"titanes")?1.4:1):.7,Ui=(n,e)=>e?(1+.3*(n.era[e]-1))*(ka(n,e,"caparazon")?1.3:1):1,M0=(n,e)=>.15*(xr(n,"veloces")?1.6:1)*(ka(n,e,"alas")?1.5:1)*(Yr(n,"lluvia")?.7:Yr(n,"arena")?.65:Yr(n,"viento")?1.7:1),b0=n=>Yr(n,"cristal")?1.4:1,el=n=>Math.round(Kt[n.k].costo*(1+n.n*.9)),Yu=(n,e)=>e<2?Kt[n].costo:el({k:n,n:e-1}),tl=(n,e)=>Math.min(3,n.era[e]),ju=(n,e)=>e===1&&!!n.pl.meta&&n.pl.meta.t==="sinnido",gr=(n,e,t)=>!(t==="nido"&&ju(n,e))&&(Zr.includes(t)||n.mazo[e].includes(t)),qu=(n,e,t)=>{let i=0;for(let s of e.v){let r=n.nodos[s];r.k===t&&yn(n,r.d,e.d)&&(i+=r.n)}return i},Da=(n,e)=>1+.2*qu(n,e,"prisma"),nl=(n,e)=>{let t=qu(n,e,"hongo");return Math.max(e.k==="corazon"?(ju(n,e.d)?44:30)+14*n.era[e.d]:e.k==="nido"?10+8*e.n:e.k==="madre"?14+8*e.n:e.k==="hongo"?4+4*e.n:0,t?4+4*t:0)};function S0(n,e){if(e.fx==="hielo"||e.fx==="veneno")return 0;let t=Da(n,e),i=(ka(n,e.d,"marea")?1.5:1)*(Yr(n,"eclipse")?1.7:1);return((e.k==="corazon"?ju(n,e.d)?.8:.32:0)+(e.k==="nido"?.2*e.n*t*i:e.k==="madre"?.22*e.n*t*i:e.k==="hongo"?.08*e.n*t*i:0)+.07*qu(n,e,"hongo")*i)*n.fac[e.d]*(1+.05*Zo(n,e.d,2))*(xr(n,"criadero")?1.6:1)}function il(n,e){let t=0;for(let i of n.nodos)i.d===e&&i.fx!=="hielo"&&(t+=i.k==="corazon"?2:i.k==="flor"?1.2*i.n*Da(n,i):i.k==="loto"?2.4*i.n*Da(n,i):i.k==="madre"?i.n*Da(n,i):0);return t*(ka(n,e,"cosecha")?1.35:1)*(Yr(n,"lluvia")?1.4:Yr(n,"eclipse")?.35:1)*n.fac[e]*(1+.05*Zo(n,e,1))*(xr(n,"abundancia")?1.8:xr(n,"sequia")?.6:1)}var rf=()=>({cr:0,to:0,pe:0,sa:0,ma:0,pl:{},his:[]}),Hs=(n,e,t,i)=>{if(!n.cta||!(i>0))return;let s=n.cta.pl[e]||(n.cta.pl[e]={s:0,b:0,m:0});s[t]+=i};function Es(n,e={}){typeof n=="number"&&(n=zi[n]);let t=e.modo||"solo",i={v:2,modo:t,pl:n,sem:(e.semilla||n.semilla)>>>0,t:0,nodos:[],esc:[],savia:[0,60,t==="duelo"?60:n.base,60],era:[0,1,1,1],mut:[[],[],[],[]],eq:[0,1,2,1],fac:[1,1,t==="duelo"?1:n.ia,1],mazo:[[],e.mazo||[],t==="duelo"?e.mazo2||[]:n.mazo||[],e.mazo2||[]],cpu:t==="duelo"?[]:[2],mej:t==="solo"?(e.mej||[0,0,0,0,0]).slice(0,5):null,cta:rf(),tc:0,mt:0,fin:0,tIA:0,id:1,cl:{on:xn[n.amb].fijo?xn[n.amb].general:null,t:14,g:12}};for(let u=0;u<5;u++)En(i);let s=n.n,r=Math.PI*(3-Math.sqrt(5));for(let u=0;u<s;u++){let f=1-2*(u+.5)/s,d=Math.sqrt(1-f*f),g=u*r,m=.22/Math.sqrt(s/12),b=[Math.cos(g)*d+(En(i)-.5)*m,f+(En(i)-.5)*m,Math.sin(g)*d+(En(i)-.5)*m],x=Math.hypot(...b);i.nodos.push({p:b.map(v=>ns(v/x,5)),v:[],d:0,k:null,n:0,tr:n.salvaje+Math.floor(En(i)*4),rel:0,vida:0,mx:Ei(0),cr:0,mu:0,mv:0,to:0,fx:null,ft:0,ax:null,av:0,auto:-1,ao:0})}let a=1.22*Math.sqrt(4*Math.PI/s),l=(u,f)=>Ti(i.nodos[u].p,i.nodos[f].p);i.nodos.forEach((u,f)=>i.nodos.forEach((d,g)=>{g>f&&l(f,g)<a&&(u.v.push(g),d.v.push(f))}));let o=[0,0,0];i.nodos.forEach((u,f)=>i.nodos.forEach((d,g)=>{let m=l(f,g);g>f&&m>o[2]&&(o=[f,g,m])}));let c=[[1,o[0]],[2,o[1]]];if(t==="coop"){let u=[-9,0];i.nodos.forEach((f,d)=>{if(d===o[0]||d===o[1])return;let g=l(d,o[0]),m=Math.min(g,1.15)*2+l(d,o[1]);g>a*1.5&&m>u[0]&&(u=[m,d])}),c.push([3,u[1]])}for(let[u,f]of c)Object.assign(i.nodos[f],{d:u,k:"corazon",n:1,tr:24,vida:di("corazon",1).vida});for(let[u,f]of c)i.nodos[f].v.filter(d=>!i.nodos[d].d).sort((d,g)=>l(d,f)-l(g,f)).slice(0,2).forEach(d=>Object.assign(i.nodos[d],{d:u,tr:0}));xr(i,"adultos")&&(i.era=[0,2,2,2]),xr(i,"sequia")&&(i.savia=[0,140,140,140]),i.savia[1]+=15*Zo(i,1,0);for(let[,u]of c)i.nodos[u].vida=si(i,i.nodos[u]);if(n.meta&&n.meta.t==="rescate"){let u=[9,-1];i.nodos.forEach((f,d)=>{if(f.d)return;let g=Math.abs(l(d,o[0])-l(d,o[1]))+.15*Math.max(l(d,o[0]),l(d,o[1]));g<u[0]&&(u=[g,d])}),i.oro=u[1],i.nodos[i.oro].tr=n.salvaje+8}if(Number.isInteger(n.jefe)){let u=Oi[n.jefe];i.jefe={c:n.jefe,d:2,n:u.n,max:u.n,mx:Ei(0),i:o[1],a:-1,t:0,esp:6,hab:u.cada,pos:i.nodos[o[1]].p}}return i}function af(n,e,t,i){let s=n.nodos[t];return!s||s.d!==e||s.k||!Kt[i]||!gr(n,e,i)||n.savia[e]<Kt[i].costo?!1:(n.savia[e]-=Kt[i].costo,s.k=i,s.n=1,s.rel=0,s.vida=si(n,s),!0)}function of(n,e,t){let i=n.nodos[t];if(!i||i.d!==e||!i.k||i.k==="corazon"||i.n>=tl(n,e))return!1;let s=el(i);return n.savia[e]<s?!1:(n.savia[e]-=s,i.n++,i.vida=si(n,i),!0)}var A0=(n,e,t)=>{let i=n.nodos[t];return i&&i.d===e&&i.k==="corazon"?i:null};function E0(n,e,t){let i=n.nodos[t];if(!i||i.d!==e||!i.k||i.k==="corazon")return!1;let s=Jo(i);return n.savia[e]=Math.min(999,n.savia[e]+s),i.k=null,i.n=0,i.vida=0,i.cr=0,s||!0}function lf(n,e,t,i){let s=n.nodos[t];return!s||s.d!==e||!vr(s.k)||!wi[i]||s.cr===i||wi[i].era>n.era[e]||n.savia[e]<Na?!1:(n.savia[e]-=Na,s.cr=i,!0)}function cf(n,e,t){let i=A0(n,e,t);return!i||i.mu>=3||n.savia[e]<jr.costo[i.mu]?!1:(n.savia[e]-=jr.costo[i.mu],i.mu++,i.mv=qr(i),!0)}function uf(n,e,t){let i=A0(n,e,t);return!i||i.to>=3||n.savia[e]<Xs.costo[i.to]?!1:(n.savia[e]-=Xs.costo[i.to],i.to++,!0)}function hf(n,e,t){let i=n.era[e];if(i>=4||n.savia[e]<As[i]||!za[i+1].some(s=>s[0]===t))return!1;n.savia[e]-=As[i],n.era[e]++,n.mut[e].push(t);for(let s of n.nodos)s.d===e&&s.k==="corazon"&&(s.vida=Math.min(si(n,s),s.vida+40));return!0}function Ga(n,e,t,i){if(t===i)return null;let s={[t]:-1},r=[t];for(;r.length;){let a=r.shift();for(let l of n.nodos[a].v)if(!(l in s)){if(s[l]=a,l===i){let o=[i],c=a;for(;c!==-1;)o.unshift(c),c=s[c];return o}yn(n,n.nodos[l].d,e)&&r.push(l)}}return null}var Va=(n,e,t)=>!!n.jefe&&n.jefe.n>0&&n.nodos[t].k==="corazon"&&!yn(n,n.nodos[t].d,e),_r=(n,e)=>!!n.jefe&&n.jefe.n>0&&n.jefe.a<0&&n.jefe.i===e;function df(n,e,t,i){let s=n.nodos[t];return!s||s.d!==e||i===t||i>=0&&(!n.nodos[i]||!yn(n,n.nodos[i].d,e))?!1:(s.auto=i,s.ao=e,!0)}function T0(n,e,t){let i=0;return n.nodos.forEach((s,r)=>{s.d===e&&r!==t&&(vr(s.k)||nl(n,s)>0)&&(i+=df(n,e,r,t)?1:0)}),n.nodos[t]&&(n.nodos[t].auto=-1),i}function UM(n,e){n.nodos.forEach((t,i)=>{if(!(t.auto>=0))return;let s=n.nodos[t.auto];if(t.d!==t.ao||!s){t.auto=-1;return}if(!yn(n,s.d,t.d)){e.push({e:"sinauto",i,d:t.d}),t.auto=-1;return}if(t.ax||_r(n,i))return;let r=Jr(n,t);r>=5&&Ba(n,t.d,i,t.auto,(r-1)/Math.max(1,t.tr-nf(n,t)))})}function Ba(n,e,t,i,s=1){let r=n.nodos[t];if(!r||!n.nodos[i]||r.d!==e||Va(n,e,i)||n.esc.some(o=>o.sitio&&o.ruta[o.i]===t))return 0;let a=Jr(n,r,s);if(a<1)return 0;let l=Ga(n,e,t,i);return l?(r.tr-=a,n.esc.push({id:n.id++,d:e,n:a,ruta:l,i:0,t:0,v:r.k==="liana"?1.35+.25*r.n:1,mx:r.mx.slice(),sitio:!1,pelea:!1}),a):0}var yr=(n,e,t)=>n.nodos[t].v.filter(i=>n.nodos[i].d===e),sl=(n,e,t,i=1)=>yr(n,e,t).reduce((s,r)=>s+Jr(n,n.nodos[r],i),0),w0=(n,e,t)=>{let i={tr:0,mx:Ei(0)};for(let s of yr(n,e,t))Ou(i,Jr(n,n.nodos[s]),n.nodos[s].mx);return i.mx};function ff(n,e,t,i=1){return yr(n,e,t).reduce((s,r)=>s+Ba(n,e,r,t,i),0)}function C0(n,e,t,i=1){return n.nodos.reduce((s,r,a)=>s+(r.d===e&&a!==t?Ba(n,e,a,t,i):0),0)}function Zu(n,e,t){if(!Array.isArray(t)||n.fin)return!1;let[i,s,r]=t,a=Number.isInteger(s)&&s>=0&&s<n.nodos.length;if(i==="evolucionar")return typeof s=="string"&&hf(n,e,s);if(!a)return!1;if(i==="construir")return typeof r=="string"&&Object.hasOwn(Kt,r)&&af(n,e,s,r);if(i==="subir")return of(n,e,s);if(i==="vender")return E0(n,e,s);if(i==="muro")return cf(n,e,s);if(i==="torre")return uf(n,e,s);if(i==="auto")return Number.isInteger(r)&&r<n.nodos.length&&df(n,e,s,Math.max(-1,r));if(i==="todos")return n.nodos[s].d===e&&T0(n,e,s);if(i==="clase")return Number.isInteger(r)&&lf(n,e,s,r);let l=r===.5?.5:1;return i==="atacar"?yn(n,e,n.nodos[s].d)?!1:ff(n,e,s,l):i==="reunir"&&yn(n,e,n.nodos[s].d)?C0(n,e,s,l):!1}var F0=(n,e)=>Math.max(.6,1.1+(e.k==="corazon"?1.4:e.k?di(e.k,e.n).defensa:0)+(e.k==="roble"?.2*e.n:e.k==="loto"?-.35:0)+(e.d?.12*qu(n,e,"roble"):0)),ku=.42;function rl(n,e,t,i,s=w0(n,e,t)){let r=n.nodos[t],a=bs(n,e)*Un(s,"atq"),l=Ui(n,e)*Un(s,"vid"),o=bs(n,e)*Un(s,"rom"),c=bs(n,r.d)*Un(r.mx,"atq")*F0(n,r);if(_r(n,t)){let u=n.jefe;return i*i*a*Ws*l/(2*Oi[u.c].pega*u.n)}if(Va(n,e,t))return 0;if(r.k==="bomba"&&(i-=Math.min(i,(6+6*r.n)*.5)),r.k&&r.d&&i>0){let u=di(r.k,Ss(n,r));r.mv>0&&(i=Math.max(0,i-(r.tr*c*Ws*.6+u.ataque)/l*r.mv/(i*o*ku))),i>0&&(i=Math.max(0,i-u.ataque*r.vida*(1+u.defensa)/(i*o*ku))),r.to&&(i=Math.max(0,i-Xs.pega[r.to-1]*9))}return r.tr<.5?i>0?9:0:i*i*a*l/(r.tr*r.tr*c*Ui(n,r.d)*Un(r.mx,"vid"))}function Ju(n,e){let t=n.nodos[e.ruta[e.i]].p;if(e.sitio||e.i>=e.ruta.length-1)return t;let i=n.nodos[e.ruta[e.i+1]].p,s=Ti(t,i),r=Math.sin(s),a=Math.sin((1-e.t)*s)/r,l=Math.sin(e.t*s)/r;return[t[0]*a+i[0]*l,t[1]*a+i[1]*l,t[2]*a+i[2]*l]}function BM(n,e,t){let i=xr(n,"bombardeo")?{...xn[n.pl.amb],golpe:["rayo","lava","hielo","meteorito","fuego"],cada:4.5}:xn[n.pl.amb],s=n.cl;if(i.general&&!i.fijo&&(s.g-=e,s.g<=0&&(s.on=s.on?null:i.general,s.g=s.on?v0:DM-v0,t.push({e:"clima",on:s.on?1:0}))),i.golpe&&(s.t-=e,s.t<=0)){let r=n.nodos.map((o,c)=>c).filter(o=>n.nodos[o].k!=="corazon"&&!n.nodos[o].ax&&!n.nodos[o].fx),a=r.filter(o=>n.nodos[o].d),l=a.length&&En(n)<.7?a:r;if(s.t=i.cada*(.75+En(n)*.5),l.length){let o=l[Math.floor(En(n)*l.length)],c=n.nodos[o];c.ax=i.golpe[Math.floor(En(n)*i.golpe.length)],c.av=jo[c.ax].aviso,t.push({e:"aviso",i:o,x:Ai.indexOf(c.ax),d:c.d})}}n.nodos.forEach((r,a)=>{if(!r.ax||(r.av-=e,r.av>0))return;let l=jo[r.ax];if(t.push({e:"golpe",i:a,x:Ai.indexOf(r.ax),d:r.d}),l.dura&&(r.fx=r.ax,r.ft=l.dura),l.mata){r.tr*=1-l.mata;for(let o of n.esc)o.sitio&&o.ruta[o.i]===a&&(o.n*=1-l.mata)}r.ax==="meteorito"&&r.k&&(--r.n<1&&(r.k=null,r.n=0),r.vida=Math.min(r.vida,si(n,r))),r.ax=null,r.av=0})}var Ws=.34;function pf(n,e){let t=GM(n,e);if(n.espejo||!n.cta)return t;for(let i of t)i.e==="captura"&&(i.d===1?n.cta.to++:i.antes===1&&n.cta.pe++);return t}function OM(n,e){n.cta&&(n.nodos.forEach(s=>{if(s.d!==1||s.fx==="hielo")return;let r=Da(n,s),a=s.k==="flor"?1.2*s.n*r:s.k==="loto"?2.4*s.n*r:s.k==="madre"?s.n*r:0;Hs(n,s.k,"s",a)}),n.cta.sa+=il(n,1),Math.round(n.t)%5===0&&n.cta.his.length<720&&n.cta.his.push([n.nodos.filter(s=>s.d===1).length,n.nodos.filter(s=>s.d===2).length])),UM(n,e);let t=n.pl.meta;if(!t||n.fin)return;let i=!1;t.t==="conquista"?i=n.nodos.filter(s=>s.d===1).length>=t.v:t.t==="aguante"?i=n.t>=t.v:t.t==="rescate"&&(n.mt=n.nodos[n.oro].d===1?n.mt+1:0,i=n.mt>=t.v),i&&(n.fin=1,e.push({e:"fin",d:1}))}function zM(n,e,t){let i=n.jefe,s=n.nodos,r=Oi[i.c];if(i.n<=0)return;let a=c=>s[c].d&&!yn(n,s[c].d,2),l=n.t<75;if(i.a>=0){let c=s[i.i].p,u=s[i.a].p,f=Ti(c,u);if(i.t+=.06*e/f,i.t>=1)i.i=i.a,i.a=-1,i.t=0,i.esp=11,i.pos=s[i.i].p,t.push({e:"pisa",i:i.i,d:s[i.i].d}),s[i.i].d||(Object.assign(s[i.i],{d:2,tr:5,mx:Ei(0),cr:0}),t.push({e:"captura",i:i.i,d:2,antes:0}));else{let d=Math.sin(f),g=Math.sin((1-i.t)*f)/d,m=Math.sin(i.t*f)/d;i.pos=[0,1,2].map(b=>c[b]*g+u[b]*m)}return}let o=s[i.i];if(i.pos=o.p,a(i.i)){let c=o.tr*bs(n,o.d)*Un(o.mx,"atq")*Ws*e+(o.k?di(o.k,Ss(n,o)).ataque*2*e:0);if(i.n-=c,o.d===1&&n.cta&&(n.cta.ma+=c),o.mv>0)o.mv=Math.max(0,o.mv-r.pega*2.5*e);else if(o.tr=Math.max(0,o.tr-r.pega*e/(Ui(n,o.d)*Un(o.mx,"vid"))),o.tr<=.4&&o.k&&(o.vida-=r.pega*2*e),o.tr<=.4&&(!o.k||o.vida<=0)){let u=o.d,f=o.k==="corazon";if(Object.assign(o,{d:2,tr:5,mx:Ei(0),cr:0,mu:0,mv:0,to:0}),(f||o.k&&--o.n<1)&&(o.k=null,o.n=0),o.vida=si(n,o)*.4,t.push({e:"captura",i:i.i,d:2,antes:u}),f){n.fin=2,t.push({e:"fin",d:2});return}}}else if(!l&&(i.esp-=e,i.esp<=0&&!n.esc.some(c=>c.sitio&&c.ruta[c.i]===i.i))){let c=kM(n,i.i,a);c&&c.length>1?(i.a=c[1],i.t=0):i.esp=4}if(!l&&(i.hab-=e)<=0){i.hab=r.cada;let c=i.c===4?Math.floor(En(n)*4):i.c,u=s.map((f,d)=>d).filter(f=>s[f].d===1&&s[f].k!=="corazon").sort((f,d)=>Ti(s[f].p,i.pos)-Ti(s[d].p,i.pos));if(c===0){for(let f of[i.i,...o.v])a(f)&&(s[f].tr*=.7);t.push({e:"jefe",i:i.i,x:0})}else if(c===1&&o.d===2){let f=0;for(let d of u){if(f>1)break;let g=Ga(n,2,i.i,d);g&&(f++,n.esc.push({id:n.id++,d:2,n:5+2*n.era[2]+i.c,ruta:g,i:0,t:0,v:1,mx:Ei(0),sitio:!1,pelea:!1}))}t.push({e:"jefe",i:i.i,x:1})}else if(c===2&&!a(i.i)){let f=s.map((d,g)=>g).filter(d=>d!==i.i&&!a(d)&&s[d].k!=="corazon"&&s[d].v.some(a));if(f.length){let d=i.i;i.i=f[Math.floor(En(n)*f.length)],i.pos=s[i.i].p,i.esp=5,s[i.i].d||(Object.assign(s[i.i],{d:2,tr:5,mx:Ei(0),cr:0}),t.push({e:"captura",i:i.i,d:2,antes:0})),t.push({e:"jefe",i:i.i,x:2,de:d})}}else if(c===3){let f=u.slice(0,2).filter(d=>!s[d].fx);for(let d of f)s[d].fx="hielo",s[d].ft=7;f.length&&t.push({e:"jefe",i:f[0],x:3})}}}function kM(n,e,t){let i={[e]:-1},s=[e];for(;s.length;){let r=s.shift();if(r!==e&&t(r)){let a=[],l=r;for(;l!==-1;)a.unshift(l),l=i[l];return a}for(let a of n.nodos[r].v)a in i||(i[a]=r,s.push(a))}return null}function GM(n,e){let t=[];if(n.fin)return t;n.t+=e;let i=n.nodos;n.espejo||BM(n,e,t);for(let a of[1,2,3])n.savia[a]=Math.min(999,n.savia[a]+il(n,a)*e);let s=new Set(n.esc.filter(a=>a.sitio).map(a=>a.ruta[a.i]));n.jefe&&n.jefe.n>0&&n.jefe.a<0&&s.add(n.jefe.i),i.forEach((a,l)=>{if(a.fx){let u=jo[a.fx];if(u.quema){a.tr*=1-u.quema*e;for(let f of n.esc)f.ruta[f.i]===l&&(f.sitio||f.t<.2)&&(f.n*=1-u.quema*e)}a.ft-=e,a.ft<=0&&!n.espejo&&(a.fx=null,a.ft=0)}if(!a.d)return;let o=s.has(l);if(a.k&&a.fx!=="hielo"){let u=di(a.k,Ss(n,a)).cura;for(let f of a.v){let d=i[f];d.k&&yn(n,d.d,a.d)&&(u+=di(d.k,Ss(n,d)).cura*.3)}a.vida=Math.min(si(n,a),a.vida+u*(o?.4:1)*e)}if(o)return;let c=nl(n,a);if(a.mu&&a.mv<qr(a)&&(a.mv=Math.min(qr(a),a.mv+.5*e)),a.tr<c){let u=S0(n,a);if(u>0){let f=Math.min(c-a.tr,u*wi[a.cr].cri*e);Ou(a,f,Ei(a.cr)),a.d===1&&n.cta&&(n.cta.cr+=f,a.k&&Hs(n,a.k,"b",f))}}});for(let a of n.esc)a.pelea=a.sitio,a.pos=Ju(n,a);for(let a=0;a<n.esc.length;a++)for(let l=a+1;l<n.esc.length;l++){let o=n.esc[a],c=n.esc[l];if(yn(n,o.d,c.d)||Ti(o.pos,c.pos)>.11)continue;o.pelea=c.pelea=!0;let u=o.n*bs(n,o.d)*Un(o.mx,"atq")*Ws*e/(Ui(n,c.d)*Un(c.mx,"vid")),f=c.n*bs(n,c.d)*Un(c.mx,"atq")*Ws*e/(Ui(n,o.d)*Un(o.mx,"vid"));c.n-=u,o.n-=f}let r=i.filter(a=>a.k==="helecho"&&a.fx!=="hielo");for(let a of n.esc)if(!(a.n<=.4)){if(a.max=Math.max(a.max||0,a.n),a.pelea&&a.mx[5]>0&&(a.n=Math.min(a.max,a.n+a.n*a.mx[5]*.07*e)),a.sitio){let l=a.ruta[a.i],o=i[l];if(yn(n,o.d,a.d)){Ou(o,a.n,a.mx),a.n=0;continue}let c=Ui(n,a.d)*Un(a.mx,"vid"),u=bs(n,a.d)*Un(a.mx,"atq"),f=bs(n,a.d)*Un(a.mx,"rom"),d=o.k&&o.d?di(o.k,Ss(n,o)):null,g=o.mv>0;if(_r(n,l)&&!yn(n,a.d,2)){let x=n.jefe,v=n.esc.filter(A=>A.sitio&&A.ruta[A.i]===l).length;x.n-=a.n*u*Ws*e,a.d===1&&n.cta&&(n.cta.ma+=a.n*u*Ws*e),a.n-=Oi[x.c].pega*e/c/v;continue}let m=a.n*u*Ws*e/(Ui(n,o.d)*Un(o.mx,"vid")),b=o.tr*bs(n,o.d)*Un(o.mx,"atq")*F0(n,o)*Ws*(g?.6:1)*e/c;if(g?(o.mv=Math.max(0,o.mv-a.n*f*ku*e),o.mv||t.push({e:"muro",i:l,d:o.d})):(o.tr-=m,a.d===1&&n.cta&&(n.cta.ma+=m)),a.n-=b,o.d===1&&n.cta&&(n.cta.ma+=b),o.mx[5]>0&&o.tr>.4&&(o.tr+=o.tr*o.mx[5]*.05*e),d&&(a.n-=d.ataque*e/c,o.d===1&&Hs(n,o.k,"m",d.ataque*e/c),!g&&o.tr<=.4&&a.n>.4&&(o.tr=Math.max(0,o.tr),o.vida-=a.n*f*ku*e/(1+d.defensa))),n.espejo){o.vida=Math.max(o.vida,.5),d||(o.tr=Math.max(o.tr,.5)),a.n=Math.max(a.n,.5);continue}if(o.tr<=.4&&a.n>.4&&!g&&(!d||o.vida<=0)){let x=o.d,v=o.k,A=v==="bomba"?6+6*o.n:0;if(o.d=a.d,o.tr=a.n,o.mx=a.mx.slice(),o.cr=0,o.mu=o.mv=o.to=0,a.n=0,A&&(o.tr=Math.max(1,o.tr-A),o.k=null,o.n=0,t.push({e:"bum",i:l,d:x})),v==="corazon"?(n.fin=n.eq[a.d],o.k=null,o.n=0):o.k&&--o.n<1&&(o.k=null,o.n=0),o.vida=si(n,o)*.4,t.push({e:"captura",i:l,d:o.d,antes:x}),n.fin)return t.push({e:"fin",d:n.fin}),t}}else if(!a.pelea){let l=i[a.ruta[a.i]].p,o=i[a.ruta[a.i+1]].p,c=M0(n,a.d)*a.v*Un(a.mx,"vel"),u=1;for(let f of r)f.d&&!yn(n,f.d,a.d)&&Ti(f.p,a.pos)<.8&&(u=Math.min(u,.75-.12*f.n));if(a.t+=c*u*e/Ti(l,o),a.t>=1){a.t=0,a.i++;let f=i[a.ruta[a.i]];yn(n,f.d,a.d)?a.i===a.ruta.length-1&&(Ou(f,a.n,a.mx),a.n=0):(a.sitio=!0,t.push({e:"sitio",i:a.ruta[a.i],d:a.d,contra:f.d}))}}}if(i.forEach((a,l)=>VM(n,a,l,e,t)),!n.espejo&&(n.jefe&&(zM(n,e,t),n.jefe.n<=0&&!n.fin&&(n.jefe.n=0,n.fin=1,t.push({e:"cae",p:n.jefe.pos,d:1},{e:"fin",d:1}))),!n.fin&&(n.tc+=e)>=1&&(n.tc-=1,OM(n,t)),n.fin))return t;for(let a of n.esc)a.n<=.4&&a.n!==0&&t.push({e:"baja",p:a.pos,d:a.d});if(n.esc=n.esc.filter(a=>a.n>.4),!n.espejo&&n.cpu.length&&(n.tIA+=e,n.tIA>=n.pl.cada)){n.tIA=0;for(let a of n.cpu)R0(n,a,t)}return t}var $d=(n,e,t)=>{let i=null;for(let s of n.jefe&&n.jefe.n>0?[...n.esc,n.jefe]:n.esc)if(!yn(n,s.d,e.d)&&s.n>.4){let r=Ti(e.p,s.pos||Ju(n,s));r<t&&(t=r,i=s)}return i};function VM(n,e,t,i,s){if(!e.k||!e.d||e.fx==="hielo")return;let r=Da(n,e),a=b0(n),l=o=>(e.rel+=i,e.rel<o?!1:(e.rel=0,!0));if(e.to){let o=$d(n,e,.75*a);if(o){let c=Xs.pega[e.to-1]*i/(Ui(n,o.d)*Un(o.mx,"vid"));o.n-=c,e.d===1&&Hs(n,"corazon","m",c),l(.5)&&s.push({e:"tiro",i:t,a:o.pos,d:e.d})}}if(e.k==="espino"){if(n.cl.on==="arena")return;let o=$d(n,e,.72*a);if(o){let c=.42*e.n*r*(ka(n,e.d,"espinas")?2:1)*i/Ui(n,o.d);o.n-=c,e.d===1&&Hs(n,e.k,"m",c),l(.55)&&s.push({e:"tiro",i:t,a:o.pos,d:e.d})}}else if(e.k==="magma"){let o=!1;for(let c of n.esc)c.sitio&&!yn(n,c.d,e.d)&&(c.ruta[c.i]===t||e.v.includes(c.ruta[c.i]))&&(c.n-=.8*e.n*r*i/Ui(n,c.d),o=c,e.d===1&&Hs(n,e.k,"m",.8*e.n*r*i/Ui(n,c.d)));o&&l(.4)&&s.push({e:"tiro",i:t,a:o.pos,d:e.d})}else if(e.k==="carnivora"){if(e.rel=Math.min(7,e.rel+i),e.rel>=7){let o=$d(n,e,.55*a);o&&(e.rel=0,e.d===1&&Hs(n,e.k,"m",Math.min(o.n,(2+2*e.n)*r)),o.n-=(2+2*e.n)*r,s.push({e:"mordida",i:t,a:o.pos,d:e.d}))}}else{if(n.espejo)return;if(e.k==="catapulta"){if(l(6)){let o=null,c=1.2*a;for(let u of n.nodos)if(u.d&&!yn(n,u.d,e.d)&&(u.tr>=1||u.k)){let f=Ti(u.p,e.p);f<c&&(c=f,o=u)}o&&(o.tr<1&&(o.vida=Math.max(1,o.vida-4*e.n*r)),e.d===1&&Hs(n,e.k,"m",Math.min(o.tr,2*e.n*r)),o.tr=Math.max(0,o.tr-2*e.n*r),s.push({e:"lanza",i:t,a:o.p,d:e.d}))}}else if(e.k==="diente"&&l(15-3*e.n)){let o=e.v.filter(c=>!yn(n,n.nodos[c].d,e.d)&&n.nodos[c].k!=="corazon").sort((c,u)=>n.nodos[c].tr-n.nodos[u].tr);if(o.length&&n.nodos[o[0]].k&&n.nodos[o[0]].tr<1&&n.nodos[o[0]].vida>8){let c=n.nodos[o[0]];s.push({e:"lanza",i:t,a:c.p,d:e.d}),c.vida-=5*e.n*r}else if(o.length){let c=n.nodos[o[0]];if(s.push({e:"lanza",i:t,a:c.p,d:e.d}),e.d===1&&Hs(n,e.k,"m",Math.min(c.tr,2*e.n*r)),c.tr-=2*e.n*r,c.tr<=.4){let u=c.d;c.d=e.d,c.tr=2,c.mx=Ei(0),c.cr=0,c.k&&--c.n<1&&(c.k=null,c.n=0),c.vida=si(n,c)*.4,s.push({e:"captura",i:o[0],d:e.d,antes:u})}}}}}function R0(n,e,t=[]){let i=n.nodos,s=i.map((x,v)=>v).filter(x=>i[x].d===e),r=x=>i[x].v.some(v=>!yn(n,i[v].d,e)),a=x=>s.filter(v=>i[v].k===x).length,l=x=>x&&!yn(n,x,e);for(let x of n.esc){if(!l(x.d))continue;let v=x.ruta[x.ruta.length-1];if(i[v].d===e&&x.n>i[v].tr*.9&&(i[v].k||En(n)<.4)){let A=x.n*1.2-i[v].tr;for(let I of yr(n,e,v))A>0&&(A-=Ba(n,e,I,v,1))}}let o=n.era[e],c=a("flor")+a("loto"),u=a("nido")+a("hongo")+a("madre");if(o<4&&c>=o&&(u>=1||!gr(n,e,"nido"))&&n.savia[e]>=As[o]){let x=za[o+1];hf(n,e,x[En(n)<.5?0:1][0])&&t.push({e:"evoluciona",d:e})}let f=n.pl.num===0?!n.pl.tuto:n.pl.num>8,d=s.find(x=>i[x].k==="corazon");if(f&&d!==void 0&&c>2&&En(n)<.12){let x=i[d];x.mu<=x.to&&x.mu<o?cf(n,e,d):x.to<o-1&&uf(n,e,d)}if(n.pl.num!==0?n.pl.num>4:!n.pl.tuto){let x=s.filter(v=>vr(i[v].k)&&!i[v].cr);x.length&&n.savia[e]>70&&En(n)<.2&&lf(n,e,x[Math.floor(En(n)*x.length)],1+Math.floor(En(n)*(o<2?2:o<3?4:5)))}if(!(o<4&&c>=o+1&&u>=2&&En(n)<.6))for(let x=0;x<2;x++){let v=s.filter(A=>!i[A].k);if(v.length){let A=v.find(L=>r(L)),I=v.find(L=>!r(L)),C=c<=u||!gr(n,e,"nido")?gr(n,e,"nido")||c<s.length/2.5?"flor":"espino":"nido";if(a("espino")<s.length/6&&c>1&&A!==void 0&&(C="espino"),c>1&&(u>0||!gr(n,e,"nido"))&&En(n)<.4){let L=n.mazo[e].filter(T=>n.savia[e]>=Kt[T].costo&&a(T)<=s.length/7&&(Kt[T].lado==="frente"?A:I)!==void 0);L.length&&(C=L[Math.floor(En(n)*L.length)])}af(n,e,Kt[C].lado==="frente"&&A!==void 0?A:I!==void 0?I:v[0],C)}else{let A=s.filter(I=>i[I].k!=="corazon"&&i[I].n<tl(n,e)).sort((I,C)=>i[I].n-i[C].n||(i[I].k==="nido"?-1:1))[0];A!==void 0&&of(n,e,A)}}let m=n.cpu.includes(e)&&n.t<n.pl.espera,b=null;i.forEach((x,v)=>{if(yn(n,x.d,e)||m&&x.d||Va(n,e,v))return;let A=sl(n,e,v);if(A<3)return;let I=n.esc.some(T=>T.d===e&&T.ruta[T.ruta.length-1]===v),C=rl(n,e,v,A);if(C<1.5||I)return;let L=(_r(n,v)||n.oro===v&&e===1?10:x.k==="corazon"?9:x.k?3:1.5)+(x.d?1:0)+Math.min(3,C)*.4+En(n)-x.tr*.06;(!b||L>b[0])&&(b=[L,v])}),b&&ff(n,e,b[1]);for(let x of s)if(!r(x)&&i[x].tr>=5){let v=null;for(let A of s)if(r(A)&&A!==x){let I=Ga(n,e,x,A);I&&(!v||I.length<v.length)&&(v=I)}v&&Ba(n,e,x,v[v.length-1])}}var mf={duelo:[0,2,1,3],coop:[0,3,2,1]},Gu=["captura","sitio","evoluciona","fin","clima","aviso","golpe","bum","lanza","mordida","muro","sinauto"];function gf(n,e=[],t=0){let i=mf[n.modo],s=a=>Math.round(a*10),r=a=>a.map(l=>Math.round(l*1e4));return{a:t,t:s(n.t),s:i.map(a=>s(n.savia[a])),e:i.map(a=>n.era[a]),m:i.map(a=>n.mut[a].map(l=>sf.indexOf(l))),f:n.fin?n.modo==="duelo"?3-n.fin:n.fin:0,c:[n.cl.on?1:0,s(n.cl.g)],n:n.nodos.map(a=>[i[a.d],zu.indexOf(a.k),a.n,s(a.tr),Ai.indexOf(a.fx),s(a.ft),Ai.indexOf(a.ax),s(a.av),s(a.rel),s(a.vida),_0(a.mx),a.cr,a.mu,s(a.mv),a.to,a.auto??-1]),x:n.esc.map(a=>[a.id,i[a.d],s(a.n),a.i,Math.round(a.t*1e3),a.sitio?1:0,s(a.v),_0(a.mx),...a.ruta]),v:e.filter(a=>Gu.includes(a.e)).map(a=>[Gu.indexOf(a.e),a.i??0,a.e==="fin"?n.modo==="duelo"?3-a.d:a.d:a.e==="clima"?a.on:i[a.d]??0,a.x??i[a.antes??a.contra??0],...a.a?r(a.a):[]])}}var _0=n=>n.reduce((e,t)=>e*10+Math.min(9,Math.round(t*9)),0),y0=n=>{let e=[];n=Ft(n,0,999999);for(let i=0;i<Ua;i++)e.unshift(n%10),n=Math.floor(n/10);let t=e.reduce((i,s)=>i+s,0);return t?e.map(i=>i/t):Ei(0)},Ft=(n,e,t)=>Number.isFinite(n)?Math.max(e,Math.min(t,Math.round(n))):e;function xf(n,e){let t=n.nodos.length;if(!e||!Array.isArray(e.n)||e.n.length!==t||!Array.isArray(e.x)||!Array.isArray(e.s)||!Array.isArray(e.e)||!Array.isArray(e.m)||!Array.isArray(e.c))return null;n.t=Ft(e.t,0,1e6)/10;for(let s=1;s<4;s++)n.savia[s]=Ft(e.s[s],0,9990)/10,n.era[s]=Ft(e.e[s],1,4),n.mut[s]=(Array.isArray(e.m[s])?e.m[s]:[]).slice(0,3).map(r=>sf[Ft(r,0,5)]);n.cl.on=e.c[0]&&xn[n.pl.amb].general||null,n.cl.g=Ft(e.c[1],0,999)/10,e.n.forEach((s,r)=>{if(!Array.isArray(s))return;let a=n.nodos[r];a.d=Ft(s[0],0,3),a.k=zu[Ft(s[1],0,zu.length-1)],a.d||(a.k=null),a.n=a.k?Ft(s[2],1,3):0,a.tr=Ft(s[3],0,9999)/10,a.fx=Ai[Ft(s[4],0,Ai.length-1)],a.ft=Ft(s[5],0,999)/10,a.ax=Ai[Ft(s[6],0,Ai.length-1)],a.av=Ft(s[7],0,999)/10,a.rel=Ft(s[8],0,999)/10,a.vida=a.k?Ft(s[9],0,9999)/10:0,a.mx=y0(s[10]),a.cr=Ft(s[11],0,Ua-1),a.mu=Ft(s[12],0,3),a.mv=a.mu?Ft(s[13],0,9999)/10:0,a.to=Ft(s[14],0,3),a.auto=Ft(s[15],-1,t-1),a.ao=a.d}),n.esc=e.x.slice(0,200).filter(s=>Array.isArray(s)&&s.length>=10).map(s=>{let r=s.slice(8,8+t).map(o=>Ft(o,0,t-1)),a=Ft(s[3],0,r.length-1),l={id:Ft(s[0],0,1e9),d:Ft(s[1],1,3),n:Ft(s[2],1,9999)/10,ruta:r,i:a,t:Ft(s[4],0,1e3)/1e3,sitio:!!s[5]||a===r.length-1,v:Ft(s[6],5,30)/10,mx:y0(s[7])};return l.pelea=l.sitio,l.pos=Ju(n,l),l});let i=(Array.isArray(e.v)?e.v.slice(0,60):[]).filter(Array.isArray).map(s=>{let r=Gu[Ft(s[0],0,Gu.length-1)],a=Ft(s[3],0,9),l={e:r,i:Ft(s[1],0,t-1),d:Ft(s[2],0,3),on:s[2]?1:0,antes:Ft(s[3],0,3),contra:Ft(s[3],0,3),x:Math.min(a,Ai.length-1)};return s.length>=7&&(l.a=s.slice(4,7).map(o=>Ft(o,-1e4,1e4)/1e4)),l});return n.fin=Ft(e.f,0,2),i}var vf=(n,e,t)=>({modo:n.modo,amb:e,dif:t,sem:n.semIni,mazo:n.mazo[mf[n.modo][1]],mazo2:n.mazo[1],p:n.nodos.flatMap(i=>i.p.map(s=>Math.round(s*1e4))),v:n.nodos.map(i=>i.v)});function _f(n){if(!n||!mf[n.modo]||!Array.isArray(n.p)||!Array.isArray(n.v))return null;let e=Ft(n.amb,0,xn.length-1),t=Ft(n.dif,0,2),i=a=>(Array.isArray(a)?a:[]).filter(l=>Bi.includes(l)).slice(0,is),s=Es(Oa(e,t,n.modo),{modo:n.modo,mazo:i(n.mazo),mazo2:i(n.mazo2)}),r=s.nodos.length;return n.p.length!==r*3||n.v.length!==r?null:(s.nodos.forEach((a,l)=>{let o=[0,1,2].map(u=>Ft(n.p[l*3+u],-1e4,1e4)/1e4),c=Math.hypot(...o)||1;a.p=o.map(u=>u/c),a.v=(Array.isArray(n.v[l])?n.v[l]:[]).slice(0,r).map(u=>Ft(u,0,r-1))}),s.espejo=!0,s.cpu=[],s)}var yf=n=>{if(n.cta||(n.cta=rf()),n.mej||(n.mej=[0,0,0,0,0]),Number.isFinite(n.tc)||(n.tc=n.mt=0),!n.pl.par){let e=zi[n.pl.num-1];e&&(n.pl.par=e.par,n.pl.pierde=e.pierde),n.pl.meta={t:"corazon",v:0}}for(let e of n.nodos){(!Array.isArray(e.mx)||e.mx.length!==Ua)&&(e.mx=Ei(0));for(let t of["cr","mu","mv","to"])Number.isFinite(e[t])||(e[t]=0);Number.isInteger(e.auto)||(e.auto=-1,e.ao=0),Number.isFinite(e.vida)||(e.vida=e.d?si(n,e):0)}for(let e of n.esc)(!Array.isArray(e.mx)||e.mx.length!==Ua)&&(e.mx=Ei(0));return n},Mf={nombre:h("Tutorial"),amb:0,num:0,tuto:!0,n:12,ia:.35,cada:6,espera:1e6,salvaje:3,base:40,semilla:21,mazo:[]};var Wa={};Mh(Wa,{DECO:()=>Rf,ESTRUCTURA:()=>ss,arbolito:()=>nb,aro:()=>wf,asteroide:()=>nh,azular:()=>th,bicho:()=>cl,bichoG:()=>Ha,canto:()=>rb,detalle:()=>Af,estructura:()=>Cf,florcita:()=>ib,jefe:()=>If,mata:()=>Ef,muro:()=>vb,nube:()=>eh,oxidar:()=>hl,oxido:()=>G0,piedra:()=>Tf,pincho:()=>sb,torres:()=>_b,tropa:()=>Ff});function D0(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},a={},l=n[0].morphTargetsRelative,o=new An;o.morphTargetsRelative=l;let c=0;for(let u=0;u<n.length;++u){let f=n[u],d=0,g=0;if(t!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let m in f.attributes){if(!i.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;r[m]===void 0&&(r[m]=[]),r[m].push(f.attributes[m]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(l!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let m in f.morphAttributes){if(!s.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[m].length!==n[0].morphAttributes[m].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+m+'" morph attribute.'),null;a[m]===void 0&&(a[m]=[]),a[m].push(f.morphAttributes[m]),g++}if(g!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(e){let m;if(t)m=f.index.count;else if(f.attributes.position!==void 0)m=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;o.addGroup(c,m,u),c+=m}}if(t){let u=0,f=[];for(let d=0;d<n.length;++d){let g=n[d].index;for(let m=0;m<g.count;++m)f.push(g.getX(m)+u);u+=n[d].attributes.position.count}o.setIndex(f)}for(let u in r){let f=I0(r[u]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;o.setAttribute(u,f)}for(let u in a){let f=a[u][0].length;if(f!==0){o.morphAttributes=o.morphAttributes||{},o.morphAttributes[u]=[];for(let d=0;d<f;++d){let g=[];for(let b=0;b<a[u].length;++b)g.push(a[u][b][d]);let m=I0(g);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;o.morphAttributes[u].push(m)}}}return o}function I0(n){let e,t,i,s=-1,r=0;for(let c=0;c<n.length;++c){let u=n[c];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=u.normalized),i!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let f=u.isInterleavedBufferAttribute?ii:u.gpuType;if(s===-1&&(s=f),s!==f)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*t}let a=new e(r),l=new mn(a,t,i),o=0;for(let c=0;c<n.length;++c){let u=n[c];if(u.isInterleavedBufferAttribute){let f=o/t;for(let d=0,g=u.count;d<g;d++)for(let m=0;m<t;m++){let b=u.getComponent(d,m);l.setComponent(d+f,m,b)}}else a.set(u.array,o);o+=u.count*t}return s!==void 0&&(l.gpuType=s),l}var N0=new Float64Array(1),P0=new Int32Array(N0.buffer);function al(n,e=1e-4){e=Math.max(e,Number.EPSILON);let t=n.getIndex(),i=Object.values(n.attributes),s=0;for(let T of i)s+=T.itemSize;let r=i.length>0?i[0].count:0,a=t?t.count:r,l=e*.5,o=Math.pow(10,Math.log10(1/e)),c=l*o,u=new Float64Array(r*s),f=0;for(let T of i){let y=T.itemSize;for(let F=0;F<r;F++)for(let V=0;V<y;V++){let B=Math.trunc(T.getComponent(F,V)*o+c)+0;u[F*s+f+V]=B===B?B:.5}f+=y}let d=1;for(;d<r*2;)d<<=1;let g=d-1,m=new Uint32Array(d).fill(4294967295),b=new Uint32Array(r).fill(4294967295),x=new Uint32Array(r),v=new Uint32Array(a),A=0;for(let T=0;T<a;T++){let y=t?t.getX(T):T,F=b[y];if(F===4294967295){let V=y*s,B=-2128831035;for(let Z=0;Z<s;Z++)N0[0]=u[V+Z],B^=P0[0]^P0[1],B=Math.imul(B,2654435761),B^=B>>>16;B=Math.imul(B,2246822507),B^=B>>>13,B=Math.imul(B,3266489909),B^=B>>>16;let q=B&g;for(;;){let Z=m[q];if(Z===4294967295){x[A]=y,F=A++,m[q]=y;break}let X=Z*s,K=!0;for(let ne=0;ne<s;ne++)if(u[X+ne]!==u[V+ne]){K=!1;break}if(K){F=b[Z];break}q=q+1&g}b[y]=F}v[T]=F}let I=x.subarray(0,A),C=new Map,L=n.clone();for(let T in n.attributes)L.setAttribute(T,L0(n.attributes[T],I,C));for(let T in n.morphAttributes)L.morphAttributes[T]=n.morphAttributes[T].map(y=>L0(y,I,C));return L.setIndex(A>65535?new Ur(v.buffer,1):new Nr(v,1)),L}function L0(n,e,t=new Map){let i=n.isInterleavedBufferAttribute,s=i?n.data:n,r=i?s.stride:n.itemSize,a=i?t.get(s):void 0;if(a===void 0){let o=new s.array.constructor(e.length*r);for(let c=0;c<e.length;c++)for(let u=0;u<r;u++)o[c*r+u]=s.array[e[c]*r+u];a=i?new s.constructor(o,r,s.meshPerAttribute):new n.constructor(o,n.itemSize,n.normalized,n.meshPerAttribute),a.setUsage(s.usage),i&&t.set(s,a)}let l=i?new n.constructor(a,n.itemSize,n.offset,n.normalized):a;return l.name=n.name,i||(l.gpuType=n.gpuType),l}var ol=(n,e,t)=>new H(n,e,t),HM=new Ln,WM=new zt,ll=0,ri=(n,e)=>{let t=ll;ll=n;try{return e()}finally{ll=t}},XM=["#FFFFFF","#1B2540","#3A0D12","#4A1740"];function vn(n,e,t,i=3){if(n.attributes.uv){let f=n.attributes.uv,d=new Float32Array(f.count*3),g=i===7;XM.includes(e)&&i===3?i=0:ll===6?i=6:ll===4&&i===3&&(i=4),i===7&&(i=2);for(let m=0;m<f.count;m++)d[m*3]=i,d[m*3+1]=g?f.getY(m):f.getX(m),d[m*3+2]=g?f.getX(m):f.getY(m);n.setAttribute("aT",new mn(d,3))}n=n.index?n:al(n),n.attributes.uv&&n.deleteAttribute("uv"),n.computeBoundingBox();let s=n.attributes.position,r=new Float32Array(s.count*3),a=new et(e),l=new et(t||e),o=new et,c=n.boundingBox.min.y,u=n.boundingBox.max.y-c||1;for(let f=0;f<s.count;f++)o.copy(a).lerp(l,(s.getY(f)-c)/u),r.set([o.r,o.g,o.b],f*3);return n.setAttribute("color",new mn(r,3)),n}var W=(n,e=0,t=0,i=0,s=1,r=0,a=0,l=0)=>{let o=Array.isArray(s)?ol(...s):ol(s,s,s);return n.applyMatrix4(WM.compose(ol(e,t,i),HM.setFromEuler(new Mi(r,a,l)),o))},Sf=1.6,k0=.8,Ci=Sf,Af=(n,e)=>{Sf=Ci=n,k0=e},ul=n=>{Ci=k0;try{return n()}finally{Ci=Sf}},de=(n,e,t,i=16)=>(i=Math.max(5,Math.round(i*Ci)),vn(new Ni(n,i,Math.max(4,Math.ceil(i*.7))),e,t)),ln=(n,e,t,i,s=8)=>vn(new Os(n,e,s,3).translate(0,e/2,0),t,i,5),dn=(n,e,t,i=14)=>(i=Ci>1.2&&i>12?Math.round(i*1.7):i,vn(new Fo(n.map(s=>new qe(...s)),i),e,t,2)),Rt=(n,e,t,i,s=!0)=>{let r=new zs(n.map(u=>ol(...u))),a=Ci<.85?6:Ci<1.2?11:18,l=Ci<.85?5:Ci<1.2?7:10,o=new or(r,a,e,l,!1),c=o.attributes.position;if(s)for(let u=0;u<=a;u++){let f=r.getPointAt(u/a),d=1-u/a*.82;for(let g=0;g<=l;g++){let m=u*(l+1)+g;c.setXYZ(m,f.x+(c.getX(m)-f.x)*d,f.y+(c.getY(m)-f.y)*d,f.z+(c.getZ(m)-f.z)*d)}}return o.computeVertexNormals(),vn(o,t,i,7)},Jt=(n,e,t,i)=>vn(new Ni(1,Ci<.85?6:Ci<1.2?8:12,Ci<.85?4:Ci<1.2?6:9).scale(e,n/2,e*.28).translate(0,n/2,0),t,i,1),Et=n=>D0(n),Qu=Math.PI*2,ut=(n,e)=>Array.from({length:n},(t,i)=>e(i/n*Qu,i)).flat();function YM(n){let e=[dn([[1.15,0],[.62,.22],[.42,.7],[.36,1.2],[.5,1.7],[0,1.8]],"#8A4B6B","#E08A7A")];e.push(...ut(5,s=>[Rt([[Math.cos(s)*.3,.3,Math.sin(s)*.3],[Math.cos(s)*.9,.2,Math.sin(s)*.9],[Math.cos(s)*1.45,.02,Math.sin(s)*1.45]],.16,"#8A4B6B")]));let t=4+n*2,i=.75+n*.13;e.push(W(de(.95+n*.07,"#1F9E7A","#7BE39A",16),0,2.2,0,[1,.85,1])),e.push(...ut(t,(s,r)=>[W(de(.52+n*.03,r%2?"#2BB389":"#1B8F86",r%2?"#B6F27C":"#6FE0B0"),Math.cos(s)*i,1.95+r%3*.22,Math.sin(s)*i)])),e.push(...ut(3+n*2,s=>[W(de(.17,"#FF4D7E","#FFC2A8",8),Math.cos(s+.4)*(i+.5),2+Math.sin(s*3)*.35,Math.sin(s+.4)*(i+.5))]));for(let s=0;s<30+n*10;s++){let r=.95-1.5*(s+.5)/(30+n*10),a=Math.sqrt(1-r*r),l=s*2.4,o=i+.47+n*.02;e.push(W(Jt(.26+s%3*.05,.12,["#17876F","#2BB389","#5FCB7A"][s%3],"#D8F77A"),Math.cos(l)*a*o,2.12+r*.92,Math.sin(l)*a*o,1,0,-l,-1.1-r*.4))}return e.push(...ut(10,s=>[Rt([[Math.cos(s)*.62,.24,Math.sin(s)*.62],[Math.cos(s+.15)*.44,.8,Math.sin(s+.15)*.44],[Math.cos(s+.1)*.42,1.45,Math.sin(s+.1)*.42]],.045,"#5E2F4A","#C9786E",!1)]),...ut(5,(s,r)=>[W(dn([[.05,0],[.06,.16],[.17,.17],[.13,.27],[0,.31]],"#FFE9C9",r%2?"#FFB45C":"#FF7A9C",10),Math.cos(s+.6)*1.18,.02,Math.sin(s+.6)*1.18,1+r%2*.4)])),n>1&&e.push(...ut(6,s=>[W(Jt(1,.3,"#FF7A9C","#FFE1C4"),Math.cos(s)*.25,2.95,Math.sin(s)*.25,1,0,-s,-.95)]),W(de(.32,"#FFC83D","#FFF2A8"),0,3.08,0)),n>2&&e.push(...ut(4,s=>[Rt([[Math.cos(s)*.7,2.3,Math.sin(s)*.7],[Math.cos(s)*1.7,2.9,Math.sin(s)*1.7],[Math.cos(s)*1.75,3.6,Math.sin(s)*1.75]],.13,"#1B8F86","#B6F27C"),W(de(.24,"#FFC83D","#FFF6C9"),Math.cos(s)*1.75,3.65,Math.sin(s)*1.75)])),n>3&&e.push(...ut(8,s=>[W(Jt(1.35,.34,"#7C4DE0","#FF9BD2"),Math.cos(s)*.3,3.05,Math.sin(s)*.3,1,0,-s,-.5)]),W(de(.42,"#FFF2A8","#FFFFFF"),0,3.7,0)),Et(e)}function $u(n,e,t,i,s,r){n.push(Rt([[e*.3,0,t*.3],[e*.8,i*.5,t*.8],[e,i,t]],.1*s,"#1B8F6A","#7BE05A",!1)),n.push(W(Jt(.7*s,.22*s,"#2BB36B","#B6F27C"),e*.55,i*.35,t*.55,1,0,r,1),W(Jt(.7*s,.22*s,"#2BB36B","#B6F27C"),e*.55,i*.42,t*.55,1,0,r+2.6,1)),[...ut(9,l=>[W(Jt(.78,.24,"#FF9F1C","#FFE45C"),Math.cos(l)*.22,0,Math.sin(l)*.22,1,0,-l,-1.25)]),W(de(.34,"#B5462E","#FF8A4C"),0,.08,0,[1,.55,1])].forEach(l=>n.push(W(l,e,i,t,s,.35,r,0)))}function jM(n){let e=[];return $u(e,0,0,1.5,1.05,0),n>1&&$u(e,.85,.35,1.05,.74,1.6),n>2&&($u(e,-.75,.55,1.2,.78,4),$u(e,-.1,-.95,.85,.66,5.4)),Et(e)}function qM(n){let e=[],t=(i,s,r)=>{[dn([[.35,0],[.78,.25],[.92,.75],[.72,1.3],[.36,1.62],[.42,1.78],[.3,1.74],[.2,1.5]],"#E0487C","#FFB59E",16),W(de(.27,"#4A1740"),0,.72,.78,[1,1.15,.45]),W(dn([[.27,-.05],[.36,0],[.27,.06]],"#FFE3C2"),0,.72,.83,[1,1,1.15],Math.PI/2),...ut(6,a=>[W(Jt(.75,.28,"#159179","#8FEA8B"),Math.cos(a)*.55,.02,Math.sin(a)*.55,1,0,-a,-1.05)]),...ut(5,(a,l)=>[W(de(.1,"#FFE3C2","#FFF",6),Math.cos(a+.9)*.85,.8+l%2*.3,Math.sin(a+.9)*.85)])].forEach(a=>e.push(W(a,i,0,s,r)))};return t(0,0,n>1?.95:1.05),n>1&&t(1,.5,.62),n>2&&t(-.95,.55,.68),Et(e)}function ZM(n){let e=[],t=1.7+n*.35;e.push(Rt([[0,0,0],[.22,t*.33,.1],[-.16,t*.66,-.08],[0,t,0]],.4,"#126E72","#4FD0A5"));for(let i=0;i<7+n*3;i++){let s=i*2.4,r=.25+i/(7+n*3)*(t-.6);e.push(W(ln(.09,.5,"#F6E7B8","#FFFFFF",6),Math.cos(s)*.2,r,Math.sin(s)*.2,1,0,-s,-1.1))}return e.push(...ut(5,i=>[W(Jt(.62,.17,"#7C4DE0","#E59BFF"),Math.cos(i)*.12,t-.05,Math.sin(i)*.12,1,0,-i,-.65)]),W(de(.27+n*.04,"#C56BFF","#FFE3FF"),0,t+.25,0)),Et(e)}var Qt="#4A1E1C",Ht="#A8412A",Gi="#FF8A2B",Bn="#FFD45E",U0=(n,e,t,i)=>Rt([[Math.cos(n)*e,0,Math.sin(n)*e],[Math.cos(n)*e*1.5,t*.5,Math.sin(n)*e*1.5],[Math.cos(n)*e*.55,t,Math.sin(n)*e*.55]],i,Qt,Ht);function JM(n){let e=[dn([[1.5,0],[1.2,.35],[.6,.55],[.75,1],[.4,1.3]],Qt,Ht,9),W(de(.8+n*.06,"#FF5A1F",Bn,14),0,1.75,0),...ut(5+n,t=>[U0(t,.95,2.5+n*.35,.27)])];return e.push(...ut(9,(t,i)=>[W(de(.34,Qt,Ht,8),Math.cos(t)*1.02,.3+i%2*.16,Math.sin(t)*1.02,[.5,.9,1],0,-t,.5),W(de(.065,Bn,"#FFFFFF",6),Math.cos(t)*1.2,.42+i%2*.16,Math.sin(t)*1.2)]),...ut(7,t=>[Rt([[Math.cos(t)*.84,1.45,Math.sin(t)*.84],[Math.cos(t+.25)*.9,1.8,Math.sin(t+.25)*.9],[Math.cos(t)*.6,2.35,Math.sin(t)*.6]],.05,Bn,"#FFFFFF",!1)])),n>1&&e.push(...ut(7,t=>[W(ln(.16,.9,Ht,Gi,6),Math.cos(t)*1.25,.2,Math.sin(t)*1.25,1,0,-t,-.9)])),n>2&&e.push(...ut(4,t=>[U0(t+.4,1.4,2+n*.4,.2)])),Et(e)}function $M(n){let e=[],t=(i,s,r)=>{[dn([[.85,0],[.5,.35],[.34,1.1],[.62,1.7],[.5,1.72],[.25,1.3]],Qt,Ht,9),W(de(.42,"#FF6A1F",Bn,9),0,1.6,0,[1,.4,1]),...ut(3,a=>[Rt([[Math.cos(a)*.45,1,Math.sin(a)*.45],[Math.cos(a)*1.05,.8,Math.sin(a)*1.05],[Math.cos(a)*1.05,0,Math.sin(a)*1.05]],.12,Ht,Qt,!1)])].forEach(a=>e.push(W(a,i,0,s,r)))};return t(0,0,1),n>1&&t(1.05,.4,.65),n>2&&t(-.9,.65,.7),Et(e)}function KM(n){return Et([dn([[.6,0],[1,.5],[.85,1.1],[.4,1.35],[0,1.4]],Qt,Ht,9),...ut(3,e=>[W(de(.24,"#FF6A1F",Bn,8),Math.cos(e)*.82,.65,Math.sin(e)*.82,1)]),...ut(5+n*2,(e,t)=>[W(ln(.17,.75+t%2*.35,Ht,Gi,6),Math.cos(e)*.55,1,Math.sin(e)*.55,1,0,-e,-.55)])])}function QM(n){let e=1.9+n*.3;return Et([dn([[.65,0],[.3,.4],[.2,1]],Qt,Ht,8),Rt([[0,.4,0],[.1,e*.7,0],[.55,e,0],[.95,e*.82,0]],.24,Qt,Ht),W(de(.23,"#FF5A1F",Bn,9),.55,e*.74,0),...ut(4,t=>[W(ln(.12,.7,Ht,Gi,6),Math.cos(t)*.4,.1,Math.sin(t)*.4,1,0,-t,-.8)])])}var ss={1:{corazon:YM,flor:jM,nido:qM,espino:ZM},2:{corazon:JM,flor:$M,nido:KM,espino:QM}},cl=(n,e,t)=>ul(()=>ri(4,()=>Ha(n,e,t))),G0=n=>ul(()=>ri(6,()=>tb(n)));function eb(n){let e=[],t=i=>ri(0,i);if(n===1&&e.push(...ri(3,()=>[W(de(.47,"#6B4A3A","#D9A066",18),0,.5,-.08,[1.04,.88,.98]),...ut(8,(i,s)=>[W(ln(.07,.2,"#FFE9B0","#FFFFFF",6),Math.cos(i)*.38,.66,Math.sin(i)*.36-.08,1,0,-i,-.9)]),W(de(.17,"#C98A4A","#FFE0A0",12),0,.93,-.08,[1,.5,1])])),n===2){for(let i of[-1,1])e.push(W(Jt(.85,.16,"#1F9E7A","#F4FF9A"),i*.14,.72,-.12,1,-.95,0,-i*.3),W(Jt(.5,.14,"#FFC83D","#FFF6C9"),i*.36,.35,-.2,1,-1.5,i*.5,-i*.7),W(de(.13,"#FFC83D","#FFE98A",8),i*.22,.06,.16,[.9,.55,1.9]));e.push(W(Jt(.6,.13,"#FFC83D","#FFF6C9"),0,.5,-.38,1,-1.75))}if(n===3&&e.push(Rt([[0,.4,.36],[0,.42,.56],[0,.47,.72]],.13,"#7C4DE0","#E59BFF",!1),W(vn(new Ki(.13,.045,8,14),"#C56BFF","#FFE3FF"),0,.475,.73,1,-.2),W(de(.2,"#7C4DE0","#E59BFF",12),.33,.3,.16),W(de(.2,"#7C4DE0","#E59BFF",12),-.33,.3,.16),...t(()=>[W(de(.075,"#B8FF5A","#F4FFD0",8),0,.48,.76)])),n===4&&ri(0,()=>{e.push(W(ln(.2,.62,"#8A93A8","#F4F8FF",14),0,.42,.36,1,Math.PI/2));for(let i=0;i<3;i++)e.push(W(vn(new Ki(.17-i*.05,.028,6,14),"#5A6478","#C9D4E8"),0,.42,.46+i*.16,1,0,0,i));for(let i of[-1,1])e.push(W(de(.15,"#FFB03A","#FFE45C",10),i*.4,.28,.22));e.push(W(de(.3,"#FFB03A","#FFE98A",14),0,.72,-.02,[1.1,.5,1.1]))}),n===5){e.push(...ut(8,i=>[W(Jt(.36,.12,"#FFFFFF","#FFD0E0"),Math.cos(i)*.1,.84,Math.sin(i)*.1-.02,1,0,-i,-1.05)]),W(de(.12,"#FFC83D","#FFF2A8",9),0,.9,-.02),W(vn(new $i(.24,.08,.05),"#FF5E8E","#FF9BB8"),0,.3,.5),W(vn(new $i(.08,.24,.05),"#FF5E8E","#FF9BB8"),0,.3,.5));for(let i of[-1,1])e.push(W(Jt(.4,.16,"#8FEAC0","#F4FFF0"),i*.36,.42,-.05,1,0,0,-i*1.1))}return e}function Ha(n,e,t=0){let i=[W(de(.42,"#17A088","#9CF08A",26),0,.42,0,[1,.92,1.08]),W(de(.3,"#FFE7C7","#FFF6E0",18),0,.3,.235,[.95,.78,.85])];for(let s of[-1,1])i.push(W(de(.135,"#FFFFFF","#FFFFFF",15),s*.16,.56,.33),W(de(.082,"#1B2540","#1B2540",14),s*.165,.57,.43),W(de(.03,"#FFFFFF","#FFFFFF",5),s*.165+.025,.605,.5),W(de(.06,"#FF8FA8","#FFB9B0",6),s*.27,.43,.36,[1,.7,.5]),W(de(.085,"#17A088","#7BE39A",6),s*.4,.33,.12,[.8,1.1,.8]),W(de(.05,"#0F8F7C","#2BB389",5),s*.22,.74,-.2,[1,.5,1]),W(de(.12,"#0F7F74","#0F7F74",7),s*.2,.07,.1,[1,.6,1.4]),W(Jt(.5,.15,"#2BB36B","#D8F77A"),s*.1,.76,0,1,-.25,0,-s*.55));if(i.push(W(de(.055,"#7A2440","#B5405E",8),0,.44,.455,[1.4,.6,.5]),W(de(.05,"#0F8F7C","#2BB389",5),0,.8,-.12,[1,.5,1])),e.includes("caparazon")&&i.push(W(de(.42,"#7A3FA8","#E07AD0",12),0,.5,-.14,[1.08,.92,.95]),...ut(5,s=>[W(de(.075,"#FFD9F2","#FFF",6),Math.cos(s)*.28,.72+Math.sin(s)*.1,-.42+Math.abs(Math.cos(s))*.13)])),e.includes("alas"))for(let s of[-1,1])i.push(W(Jt(.95,.3,"#5CD6FF","#EAFBFF"),s*.22,.55,-.2,1,-.5,s*.5,-s*1),W(Jt(.6,.2,"#9B8CFF","#EAFBFF"),s*.22,.45,-.25,1,-.7,s*.5,-s*1.7));if(n>2&&i.push(...ut(6,s=>[W(Jt(.3,.1,"#FF5E8E","#FFD0B0"),Math.cos(s)*.07,.82,Math.sin(s)*.07,1,0,-s,-1)]),W(de(.09,"#FFC83D","#FFF2A8",7),0,.87,0)),n>3)for(let s of[-1,1])i.push(W(ln(.09,.5,"#FFF2C9","#FFFFFF",6),s*.3,.62,.1,1,.2,0,-s*.8),W(de(.16,"#FF8A5C","#FFC2A8",8),s*.42,.3,.2));return i.push(...eb(t)),Et(i)}function tb(n){let e=[W(de(.36,Qt,Ht,16),0,.45,0,[1,.85,1.1]),ri(0,()=>W(de(.2,"#FFFFFF","#FFFFFF",15),0,.5,.3)),W(de(.085,"#3A0D12","#3A0D12",12),0,.5,.47),W(de(.03,"#FFFFFF","#FFFFFF",5),.03,.54,.54),...[-.12,0,.12].map(t=>W(ln(.03,.1,"#FFF0D0","#FFFFFF",4),t,.3,.36,1,Math.PI)),...[-1,1].map(t=>W(de(.05,Gi,Bn,5),t*.28,.52,-.12))];e.push(...ut(5+n,(t,i)=>[W(ln(.1,.38+n*.05,Ht,Gi,5),Math.cos(t)*.2,.62,Math.sin(t)*.2-.08,1,0,-t,-.75)]));for(let t of[-1,1])for(let i of[-.2,.18])e.push(Rt([[t*.2,.4,i],[t*.58,.5,i*1.4],[t*.62,0,i*1.7]],.07,Ht,Qt));if(n>2)for(let t of[-1,1])e.push(Rt([[t*.15,.5,.3],[t*.5,.6,.62],[t*.16,.55,.85]],.09,Ht,Bn));return Et(e)}var nb=()=>ul(()=>Et([Rt([[0,0,0],[.05,.3,0],[0,.6,0]],.08,"#8A4B6B","#C97B6E",!1),W(de(.32,"#1B9A7C","#A6F07C",14),0,.82,0,[1,1.1,1]),W(de(.21,"#25B08A","#C9F77F",10),.25,.62,.08),W(de(.2,"#1F9E7A","#B6F27C",10),-.22,.72,.1),W(de(.17,"#25B08A","#D8F77A",9),.05,.98,-.2),...[[.2,.92,.2],[-.12,.7,.3],[.33,.6,.2]].map(([n,e,t])=>W(de(.05,"#FF5E7E","#FFC2A8",5),n,e,t))])),ib=()=>Et([Rt([[0,0,0],[.02,.2,0],[0,.42,0]],.035,"#2BB36B","#7BE05A",!1),...ut(5,n=>[W(Jt(.25,.1,"#FFFFFF","#FFFFFF"),0,.42,0,1,0,-n,-1.2)]),W(de(.08,"#FFC83D","#FFF2A8",6),0,.45,0)]),sb=()=>ri(6,()=>Et([W(ln(.16,.95,Qt,Gi,6),0,0,0,1,.1,0,.12),W(ln(.11,.6,Qt,Ht,6),.2,0,.1,1,.1,0,-.4),W(ln(.09,.45,Qt,Ht,6),-.15,0,-.1,1,-.4,0,.4)])),rb=()=>Et([W(de(.28,"#8E86B8","#D6CFF0",8),0,.1,0,[1.2,.7,1]),W(de(.17,"#7C74A8","#C9C1E8",7),.3,.06,.1,[1,.8,1.1])]),eh=()=>Et([[0,0,0,.8],[.85,-.1,.1,.6],[-.8,-.12,-.05,.55],[.25,-.05,.6,.42],[.35,.4,-.1,.52],[-.4,.32,.12,.5],[1.35,-.2,-.05,.36],[-1.3,-.22,.05,.34],[-.35,-.1,.5,.4]].map(([n,e,t,i])=>W(de(i,"#D3E4FA","#FFFFFF",11),n,e,t))),Ef=()=>{let n=[],e=[];for(let i=0;i<5;i++){let s=i*1.26,r=Math.cos(s)*.05,a=Math.sin(s)*.05,l=.2+i%3*.05,o=Math.cos(s)*.1,c=Math.sin(s)*.1,u=.042,f=[r-u*Math.sin(s),0,a+u*Math.cos(s)],d=[r+u*Math.sin(s),0,a-u*Math.cos(s)],g=[r+o,l,a+c],m=[.74,.78,.7],b=[1.12,1.12,1];n.push(...f,...d,...g,...d,...f,...g),e.push(...m,...m,...b,...m,...m,...b)}let t=new An;return t.setAttribute("position",new mn(new Float32Array(n),3)),t.setAttribute("color",new mn(new Float32Array(e),3)),t.setAttribute("normal",new mn(new Float32Array(n.map((i,s)=>s%3===1?1:0)),3)),t},Tf=()=>vn(new To(.13,1).scale(1,.5,1),"#D9BE98","#FFF8E6"),wf=()=>{let n=t=>Array.from({length:73},(i,s)=>{let r=s/72*Qu,a=1.32+Math.cos(r*18+t)*.055;return ol(Math.cos(r)*a,Math.sin(r*18+t)*.055,Math.sin(r)*a)}),e=(t,i)=>vn(new or(new zs(n(t),!0),150,.062,6,!0),i,"#FFFFFF");return Et([e(0,"#D8D8D8"),e(Math.PI,"#A8A8A8"),...ut(9,(t,i)=>[W(Jt(.24,.08,"#B0B0B0","#FFFFFF"),Math.cos(t)*1.36,.02,Math.sin(t)*1.36,1,0,-t+(i%2?.6:-.6),-1.05)])])},V0=(n,e)=>[[0,0,1],[1,.45,.62],[-.92,.55,.66]].slice(0,n).flatMap(([t,i,s])=>e().map(r=>W(r,t,0,i,s))),Ys=(n,e,t,i,s,r,a,l=0,o=0)=>ut(n,c=>[W(Jt(t,i,s,r),Math.cos(c+o)*e,l,Math.sin(c+o)*e,1,0,-(c+o),-a)]);function ab(n){let e=1.35+n*.2,t=[dn([[.95,0],[.5,.25],[.4,e*.6],[.52,e],[0,e+.1]],"#6B4A3A","#B98A5E"),...ut(5,i=>[Rt([[Math.cos(i)*.3,.25,Math.sin(i)*.3],[Math.cos(i)*1.05,.02,Math.sin(i)*1.05]],.15,"#6B4A3A")]),W(de(.8+n*.08,"#2F7D3C","#9ED45A"),0,e+.5,0,[1.15,.72,1.15])];return t.push(...ut(3+n*2,(i,s)=>[W(de(.42+n*.03,s%2?"#3E9A45":"#2A7A4A","#B4E06A"),Math.cos(i)*.72,e+.42+s%2*.22,Math.sin(i)*.72)])),t.push(...ut(2+n,i=>[W(de(.42,"#C98A4A","#FFE0A0",12),Math.cos(i+.4)*1.02,.62,Math.sin(i+.4)*1.02,[.26,1.15,.9],0,-(i+.4),0),W(de(.13,"#FFF2C9","#FFFFFF",7),Math.cos(i+.4)*1.13,.68,Math.sin(i+.4)*1.13)])),Et(t)}function ob(n){return Et(V0(n,()=>[dn([[.34,0],[.24,.4],[.2,1],[.26,1.25],[0,1.3]],"#FFE9C9","#FFF9EA"),dn([[.02,1.95],[.55,1.78],[.95,1.38],[1.02,1.12],[.8,1.16],[.22,1.24],[0,1.24]].reverse(),"#FFD9B0","#E5486B",20),...ut(7,(e,t)=>[W(de(.13+t%3*.03,"#FFF6E0","#FFFFFF",8),Math.cos(e)*(.5+t%2*.25),1.76-t%2*.24,Math.sin(e)*(.5+t%2*.25),[1,.55,1])]),...ut(4,e=>[W(de(.15,"#9CF08A","#EFFFD0",8),Math.cos(e)*.62,.16,Math.sin(e)*.62)])]))}function lb(n){let e=[];for(let t=0;t<4+n*2;t++){let i=t*2.4,s=1.1+t%3*.18+n*.08,r=1+t%2*.5+n*.08,a=[[0,.1,0],[Math.cos(i)*s*.45,r,Math.sin(i)*s*.45],[Math.cos(i)*s,r*.72,Math.sin(i)*s]];e.push(Rt(a,.07,"#3C8FB8","#BFF4FF"));for(let l of[-1,1])for(let o of[.35,.55,.75,.92]){let c=Math.cos(i)*s*o,u=Math.sin(i)*s*o,f=r*(o<.5?o*1.9:1.02-(o-.5)*.5);e.push(W(Jt(.42*(1.2-o*.75),.085,"#3FA6D0","#EFFFFF"),c,f,u,1,0,-i+l*1.1,-1.5))}}return e.push(...ut(4+n,t=>[W(vn(new Br(.2),"#8FE3FF","#FFFFFF"),Math.cos(t)*.45,.55+n*.08,Math.sin(t)*.45,[.7,1.8,.7])]),W(vn(new Br(.3+n*.04),"#A8EFFF","#FFFFFF"),0,1.55+n*.1,0,[.8,1.7,.8])),Et(e)}function cb(n){let e=[W(de(.72,"#4C8F3B","#A9D95B"),0,.5,0,[1.1,.72,1.1]),...Ys(6,.55,.85,.3,"#2E7A43","#9EE06A",1.15),Rt([[0,.6,-.1],[-.25,1.4,-.35],[.05,2.15,-.1],[.62,2.35,.25]],.24,"#4C8F3B","#C2EC6B",!1)];e.push(W(dn([[.1,0],[.42,.15],[.55,.55],[.48,.62],[.3,.3],[0,.22]],"#B4532E","#FFB45C",14),.62,2.2,.25,1,.2,0,-.5),W(de(.36+n*.03,"#7A3FA8","#F08AD8",12),.85,2.62,.32));for(let t=0;t<n*2;t++){let i=.6+t*.95;e.push(W(de(.22+n*.02,"#7A3FA8","#F08AD8",10),Math.cos(i)*1.05,.24,Math.sin(i)*1.05))}return Et(e)}function ub(n){let e=[dn([[.7,0],[.38,.2],[.28,.5],[0,.55]],"#2E7A43","#6BC45A")];for(let t=0;t<2+n;t++){let i=t/(2+n)*Qu,s=[];for(let a=0;a<=8;a++){let l=i+a*.75,o=.62-a*.045;s.push([Math.cos(l)*o,.1+a*(.22+n*.03),Math.sin(l)*o])}e.push(Rt(s,.13,"#1E8F5E","#D8F77A"));for(let a of[2,4,6])e.push(W(Jt(.6,.22,"#22A06B","#E6FF8F"),...s[a],1,0,-(i+a*.75),-.9));let r=s[8];e.push(W(de(.15,"#FF8A2B","#FFE45C",8),...r))}return e.push(W(Jt(.95,.3,"#5CD6FF","#EAFBFF"),.1,2+n*.25,0,1,0,0,-.8),W(Jt(.95,.3,"#5CD6FF","#EAFBFF"),-.1,2+n*.25,0,1,0,0,.8)),Et(e)}function hb(n){let e=[dn([[1.05,0],[.85,.3],[.5,.85],[.42,1.05],[.3,.9]],"#4B3A45","#8A6470",12),W(de(.36,"#FF6A1F","#FFE45C",10),0,.95,0,[1,.5,1]),...ut(4,t=>[Rt([[Math.cos(t)*.4,.95,Math.sin(t)*.4],[Math.cos(t)*.72,.55,Math.sin(t)*.72],[Math.cos(t)*1.02,.06,Math.sin(t)*1.02]],.09,"#FF7A1F","#FFD45E",!1)])];return e.push(Rt([[0,.9,0],[.08,1.35,0],[0,1.75,0]],.13,"#B5342E","#FF8A4C",!1),...Ys(7+n,.1,.75+n*.08,.24,"#E2402B","#FFD45E",.85,1.72),...Ys(6,.06,.55+n*.06,.18,"#FF8A2B","#FFF2A8",.35,1.8),W(de(.2,"#FFE45C","#FFFFFF",10),0,1.95+n*.05,0)),n>1&&e.push(...ut(n+1,t=>[W(de(.24,"#3A2B35","#7A5560",8),Math.cos(t+1)*1.1,.14,Math.sin(t+1)*1.1),W(de(.1,"#FF8A2B","#FFE45C",6),Math.cos(t+1)*1.1,.36,Math.sin(t+1)*1.1)])),Et(e)}function db(n){let e=[...Ys(8,.5,.95,.42,"#148F7C","#8FEAC0",1.42,.06),Rt([[0,0,0],[0,.5,0],[0,.85,0]],.16,"#148F7C","#7BE05A",!1)];for(let t=0;t<2+n;t++)e.push(...Ys(9-t,.16,1.05-t*.13,.27,["#F08A0C","#FFA51E","#FFC02E","#FFD648","#FFE98A"][t],["#FFC93E","#FFD85A","#FFE680","#FFF0A8","#FFFBE0"][t],1.12-t*.24,.85+t*.05,t*.35));return e.push(W(de(.24+n*.03,"#FF8A4C","#FFF2A8",12),0,1.15+n*.06,0)),e.push(...ut(n*2,t=>[W(de(.13,"#FFC83D","#FFF6C9",8),Math.cos(t+.3)*1.15,.55+Math.sin(t*2)*.15,Math.sin(t+.3)*1.15)])),Et(e)}function fb(n){let e=[...Ys(7,.35,.85,.3,"#1F7F4C","#8FE06A",1.2)],t=(i,s,r,a,l)=>{let o=[W(dn([[0,-.5],[.4,-.42],[.62,-.12],[.6,.02],[.45,-.08],[0,-.3]],"#2BA05A","#B4EC6A",16),0,0,0),W(dn([[0,.55],[.4,.46],[.62,.2],[.6,.06],[.45,.16],[0,.36]].reverse(),"#D8325E","#FF8AA8",16),-.12,.16,0,1,0,0,.5),...ut(9,c=>Math.cos(c)>-.6?[W(ln(.07,.26,"#FFFFFF","#FFF6E0",6),Math.cos(c)*.55,-.02,Math.sin(c)*.55)]:[]),W(Jt(.75,.16,"#FF5E8E","#FFC2D8"),.1,-.05,0,1,0,0,-1.35)];e.push(Rt([[0,0,0],[i*.3-.3,r*.5,s*.5],[i,r-.35*a,s]],.16*a,"#1F7F4C","#8FE06A",!1)),o.forEach(c=>e.push(W(c,i,r,s,a,0,l,0)))};return t(0,0,1.7+n*.1,.95+n*.05,-.9),n>1&&t(.8,.5,1.05,.6,-.3),n>2&&t(-.8,.5,1.15,.62,-2.4),Et(e)}function pb(n){return Et(V0(n,()=>[W(de(.8,"#1E7F55","#8FE07A",20),0,.82,0,[1,1.08,1]),...Array.from({length:26},(e,t)=>{let i=1-2*(t+.5)/26,s=Math.sqrt(1-i*i),r=t*2.4;return i<-.65?null:W(ln(.05,.3,"#FFF2C9","#FF7A33",5),Math.cos(r)*s*.78,.82+i*.84,Math.sin(r)*s*.78,1,0,-r,-Math.acos(i))}).filter(Boolean),Rt([[0,1.6,0],[.1,1.85,0],[.3,1.98,0]],.06,"#7A5236","#C99A5E",!1),W(de(.15,"#FF6A1F","#FFF2A8",8),.33,2.02,0),...Ys(6,.06,.32,.12,"#FF5E8E","#FFD0B0",.95,1.62)]))}function mb(n){let e=t=>{let i=[Rt([[0,0,0],[.08,.8,.04],[0,1.65,0]],.08,"#3E9A45","#B4E06A",!1),...Ys(6,.12,.85,.2,"#2E8F4A","#A5E86A",1.2),W(de(.2,"#C99A5E","#FFE9B0",10),0,1.7,0)];for(let s=0;s<34;s++){let r=1-2*(s+.5)/34,a=Math.sqrt(1-r*r),l=s*2.4;i.push(W(ln(.02,t*.9,"#FFFFFF","#FFFFFF",4),0,1.7,0,1,0,-l,-Math.acos(r)),W(de(.085,"#E8F6FF","#FFFFFF",6),Math.cos(l)*a*t,1.7+r*t,Math.sin(l)*a*t))}return i};return Et([...e(.72),...n>1?e(.6).map(t=>W(t,1,0,.4,.62)):[],...n>2?e(.6).map(t=>W(t,-.9,0,.5,.68)):[]])}function gb(n){let e=(r,a,l,o)=>vn(al(new ar(a,a*.8,r,6).translate(0,r/2,0)).toNonIndexed(),l,o),t=(r,a,l,o)=>vn(new Os(a,r,6).translate(0,r/2,0),l,o),i=(r,a,l,o,c,u)=>[W(e(l,o,"#7A4DE0","#8FD8FF"),r,0,a,1,c,0,u),W(t(o*1.5,o,"#8FD8FF","#FFFFFF").translate(0,l,0),r,0,a,1,c,0,u)],s=[...i(0,0,1.6+n*.15,.36,0,0),...ut(4+n,(r,a)=>i(Math.cos(r)*.45,Math.sin(r)*.45,.75+a%3*.28,.2,Math.sin(r)*.42,-Math.cos(r)*.42)),...Ys(7,.6,.7,.24,"#159179","#B6F27C",1.2)];return Et(s)}function xb(n){let e=[dn([[1.2,0],[.6,.3],[.46,1],[.62,1.6],[0,1.7]],"#7A4A2E","#D9A066"),W(de(.2,"#4A1740"),.16,.85,.48,[.8,1.2,.4]),W(de(.2,"#4A1740"),-.2,.85,.47,[.8,1.2,.4]),...ut(5,t=>[Rt([[Math.cos(t)*.35,1.2,Math.sin(t)*.35],[Math.cos(t)*1.05,1.6,Math.sin(t)*1.05],[Math.cos(t)*1.3,2.2,Math.sin(t)*1.3]],.15,"#7A4A2E","#C99A5E")])];return e.push(W(de(1,"#D85A8E","#FFD0E0"),0,2.4,0,[1.05,.8,1.05]),...ut(6+n*2,(t,i)=>[W(de(.46,i%2?"#F07AA8":"#E0608F","#FFE3EC"),Math.cos(t)*(.95+n*.05),2.2+i%3*.24,Math.sin(t)*(.95+n*.05))]),...ut(3+n*2,t=>[W(de(.17,"#FFC83D","#FFF6C9",8),Math.cos(t)*1.35,1.75+Math.sin(t*3)*.2,Math.sin(t)*1.35)])),Et(e)}Object.assign(ss[1],{roble:ab,hongo:ob,helecho:lb,catapulta:cb,liana:ub,magma:hb,loto:db,carnivora:fb,bomba:pb,diente:mb,prisma:gb,madre:xb});var H0=(n,e)=>{let t=n.attributes.color,i=new et;for(let s=0;s<t.count;s++)i.setRGB(t.getX(s),t.getY(s),t.getZ(s)),e(i),t.setXYZ(s,i.r,i.g,i.b);return n},B0=[Qt,"#8A3422",Ht,Gi,Bn].map(n=>new et(n)),hl=n=>H0(n,e=>{let t=Math.min(.999,Math.sqrt(.3*e.r+.55*e.g+.15*e.b))*4,i=Math.floor(t);e.copy(B0[i]).lerp(B0[Math.min(4,i+1)],t-i)}),O0=[new et("#1746B8"),new et("#A6E6FF")],th=n=>H0(n,e=>{e.g>e.r*1.05&&e.g>e.b*.7&&e.copy(O0[0]).lerp(O0[1],Math.min(1,Math.pow(.25*e.r+.65*e.g+.1*e.b,.55)*1.1))}),Cf=(n,e,t)=>n===3?th(ss[1][e](t)):ss[n][e]?n===2?ri(6,()=>ss[2][e](t)):ss[n][e](t):hl(ri(6,()=>ss[1][e](t))),Ff=(n,e,t,i,s=0)=>n===1?cl(e,t,s):n===3?th(cl(e,t,s)):i||s?hl(ul(()=>ri(6,()=>Ha(e,t,s)))):G0(e);function vb(n,e){let t=[],r=()=>{for(let l=0;l<26;l++){let o=l/26*Qu,c=.55+n*.16+l%2*.08;n===1?t.push(W(dn([[.17,0],[.15,c*.8],[0,c+.16]],"#7A4A2E","#E0B070",8),Math.cos(o)*1.62,0,Math.sin(o)*1.62,1,0,l)):(t.push(...[0,1,2].slice(0,n).map(u=>W(vn(new $i(.4,.27,.28,2,2,2),["#7F8AA0","#949FB5","#6E7890"][(l+u)%3],"#E4EAF5"),Math.cos(o+u%2*.12)*1.62,.14+u*.27,Math.sin(o+u%2*.12)*1.62,1,0,-o-u%2*.12+Math.PI/2))),l%2&&t.push(W(vn(new $i(.22,.2,.28),"#A9B4C9","#F4F8FF"),Math.cos(o)*1.62,.1+n*.27,Math.sin(o)*1.62,1,0,-o+Math.PI/2)),n===3&&t.push(W(ln(.075,.42,"#C2480F","#FFD45E",6),Math.cos(o)*1.7600000000000002,.34,Math.sin(o)*1.7600000000000002,1,0,-o,-1.2)))}if(n===1)for(let l of[.24,.5])t.push(W(vn(new Ki(1.62,.045,6,48).rotateX(Math.PI/2),"#C99A5E","#FFE0A0"),0,l,0))};e===2?ri(6,r):r();let a=Et(t);return e===2?hl(a):a}function _b(n,e){let t=[],i=()=>ut(n,r=>{let a=r+.9,l=Math.cos(a)*1.68,o=Math.sin(a)*1.68;return t.push(W(dn([[.34,0],[.24,.2],[.2,.95],[.32,1.15],[.34,1.32],[.24,1.28],[0,1.2]],"#7F8AA0","#EEF3FB",14),l,0,o),...ut(6,c=>[W(Jt(.42,.15,"#7C4DE0","#E59BFF"),l+Math.cos(c)*.07,1.3,o+Math.sin(c)*.07,1,0,-c,-.7)]),W(ri(0,()=>de(.16,"#FFE45C","#FFFFFF",10)),l,1.52,o)),[]});e===2?ri(6,i):i();let s=Et(t);return e===2?hl(s):e===3?th(s):s}var fi=n=>()=>ul(n),Ku=(n,e,t)=>Rt([[0,0,0],[.04,n*.5,0],[0,n,0]],.08,e,t,!1),Rf={pino:fi(()=>Et([Ku(.4,"#7A4A3A","#A56B4E"),...[0,1,2].map(n=>W(ln(.42-n*.1,.5,"#2E7A5E","#F4FCFF",7),0,.28+n*.27,0))])),hielo:fi(()=>Et([[0,0,.9,0],[.2,.1,.6,-.35],[-.18,-.08,.5,.4]].map(([n,e,t,i])=>W(vn(new Os(.15,t,5).translate(0,t/2,0),"#6FC6EE","#FFFFFF"),n,0,e,1,0,0,i)))),seco:fi(()=>Et([Ku(.85,"#3A2430","#6B4450"),...[[.3,.75,.5],[-.3,.95,-.4],[.1,1.1,.1]].map(([n,e,t])=>Rt([[0,.45,0],[n*.6,e*.75,t*.4],[n,e,t*.6]],.05,"#4A2E3A","#8A5A5E")),W(de(.07,"#FF8A2B","#FFE45C",6),.3,.77,.3)])),brasa:fi(()=>Et([W(de(.28,"#2E1E28","#6B4450",7),0,.1,0,[1.2,.7,1]),W(de(.13,"#FF6A1F","#FFD45E",6),.06,.26,.06),W(de(.16,"#3A2430","#7A5058",7),.3,.06,.1)])),cactus:fi(()=>Et([W(de(.2,"#2E8F5E","#A5E07A",9),0,.45,0,[1,2.3,1]),Rt([[.12,.4,0],[.42,.42,0],[.44,.8,0]],.1,"#2E8F5E","#A5E07A",!1),Rt([[-.12,.55,0],[-.36,.58,0],[-.38,.86,0]],.09,"#2E8F5E","#A5E07A",!1),W(de(.09,"#FF5E8E","#FFD0B0",6),0,.92,0)])),arenisca:fi(()=>Et([W(de(.32,"#B5743E","#FFD79A",7),0,.1,0,[1.3,.55,.9]),W(de(.2,"#C98A4E","#FFE3B0",7),.02,.32,0,[1.2,.55,.9])])),volcan:fi(()=>Et([dn([[.55,0],[.36,.3],[.18,.66],[.12,.56]],"#33202A","#7A4A4E",9),W(de(.13,"#FF6A1F","#FFE45C",7),0,.6,0,[1,.6,1]),Rt([[.13,.6,0],[.3,.34,.04],[.5,.03,.05]],.05,"#FF7A1F","#FFD45E",!1)])),seta:fi(()=>Et([Ku(.6,"#E8DCC0","#FFF9EA"),W(de(.36,"#6B3FA8","#D88AF0",12),0,.62,0,[1,.6,1]),W(de(.07,"#C9FF7A","#F4FFD0",6),.16,.8,.12),W(de(.06,"#C9FF7A","#F4FFD0",6),-.14,.8,.14),W(de(.18,"#8A5AC0","#E8A0FF",8),.34,.22,0,[1,.6,1])])),bulbo:fi(()=>Et([W(de(.2,"#5E9A2E","#D8F77A",9),0,.16,0),W(de(.13,"#7AB53E","#E8FF9A",8),.25,.1,.08),W(de(.09,"#5E9A2E","#D8F77A",7),-.2,.08,.1)])),crater:fi(()=>Et([vn(new Ki(.34,.12,6,12).rotateX(Math.PI/2),"#5E5470","#B8AECB"),W(de(.2,"#8A5AC0","#FFB0E0",7),0,.02,0,[1.2,.5,1.2])])),meteoro:fi(()=>Et([W(de(.3,"#4E4458","#A89AB8",6),0,.2,0,[1.1,.9,1]),W(de(.12,"#FF8A2B","#FFE45C",6),.14,.32,.14)])),pluma:fi(()=>Et([Ku(.75,"#A5743E","#E0B070"),...[0,1,2,3,4].map(n=>W(Jt(.6,.13,"#4FC08A","#F0FFB0"),0,.7,0,1,0,n*.25-.5,-.9-n*.12))])),cristal:fi(()=>Et([[0,0,.95,0,"#B06AF0"],[.2,.08,.6,-.45,"#5EC8FF"],[-.2,-.05,.55,.5,"#FF8AD8"]].map(([n,e,t,i,s])=>W(vn(new Br(.18).scale(1,t*2.6,1).translate(0,t*.42,0),s,"#FFFFFF"),n,0,e,1,0,0,i)))),farol:fi(()=>Et([Rt([[0,0,0],[.05,.6,0],[.3,.85,0],[.4,.7,0]],.05,"#2E3A6B","#6B7AC0",!1),W(de(.15,"#8FF0FF","#FFFFFF",9),.41,.58,0,[1,1.2,1])]))},nh=()=>{let n=vn(new ks(1,1),"#5E5068","#C9B8D0"),e=n.attributes.position;for(let t=0;t<e.count;t++){let i=.82+.3*Math.abs(Math.sin(e.getX(t)*5+e.getY(t)*7+e.getZ(t)*3));e.setXYZ(t,e.getX(t)*i,e.getY(t)*i,e.getZ(t)*i)}return n.computeVertexNormals(),n},ki=(n,e,t,i,s="#FFD45E")=>[ri(0,()=>W(de(i,"#FFFFFF","#FFFFFF",14),n,e,t)),W(de(i*.55,s,"#FFFFFF",10),n,e,t+i*.62),W(de(i*.3,"#2A0A0E","#2A0A0E",8),n,e,t+i*.98)],z0=(n,e,t,i,s=.13)=>Rt([[n*.6,i,e],[n*t*.75,i*1.5,e*1.35],[n*t,0,e*1.6]],s,Ht,Qt),yb=[()=>{let n=[W(de(1.15,"#7A2E22","#D9622F",22),0,1.25,-.15,[1.05,.82,1.2]),W(Rt([[0,0,-1.35],[0,.98,-.2],[0,.35,1.05]],.05,"#2A0F12","#2A0F12",!1),0,1.25,0),W(de(.62,Qt,Ht,16),0,1.05,1.15,[1.1,.85,.9]),Rt([[0,1.3,1.45],[0,2,2.05],[0,2.75,1.85]],.26,Qt,Gi),...ki(-.36,1.25,1.55,.17),...ki(.36,1.25,1.55,.17)];for(let e of[-1,1]){for(let t of[-.75,.05,.8])n.push(z0(e,t,1.75,.85,.17));n.push(Rt([[e*.3,.85,1.6],[e*.7,.75,2],[e*.2,.7,2.25]],.1,Ht,Bn));for(let t=0;t<4;t++)n.push(W(de(.17,"#FF8A2B",Bn,9),e*(.35+t%2*.4),2.05-t%2*.22,-.95+t*.42,[1,.5,1]))}return n},()=>{let n=[W(de(1.05,Qt,"#C2480F",20),0,1.15,-.95,[1,.92,1.35]),W(de(.6,Qt,Ht,16),0,1.5,.35),W(de(.5,"#5E2320",Gi,16),0,2.15,.75,[1,.9,.95]),...ki(-.24,2.25,1.12,.16),...ki(.24,2.25,1.12,.16),...ut(7,(e,t)=>[W(ln(.1,.55+t%2*.2,Bn,"#FFFFFF",6),Math.cos(e)*.3,2.5,.7+Math.sin(e)*.3,1,0,-e,-.3)])];for(let e=0;e<3;e++)n.push(...ut(9,(t,i)=>[W(de(.17,"#FF6A1F",Bn,9),Math.cos(t)*(.98-e*.16),1.15+Math.sin(t)*(.9-e*.16),-.75-e*.45)]));for(let e of[-1,1]){for(let t of[0,.35,.7])n.push(z0(e,t,1.4,1.15,.1));n.push(W(Jt(2.1,.5,"#FFB45C","#FFF2C9"),e*.3,1.85,.1,1,-1.1,0,-e*.85),Rt([[e*.15,2.5,.95],[e*.45,3.1,1.3],[e*.75,3,1.7]],.06,Ht,Bn,!1))}return n},()=>{let n=[],e=r=>{let a=r/9;return[Math.sin(a*5)*.45,.3+Math.sin(a*Math.PI*.62)*2.7,-1.5+a*2.6]};for(let r=0;r<10;r++){let[a,l,o]=e(r),c=.5+Math.sin(r/9*2.6)*.28;n.push(W(de(c,r%2?"#7A2E22":Qt,r%2?Gi:Ht,14),a,l,o,[1,.85,1]),...ut(6,u=>[W(ln(.07,.28,Bn,"#FFF",5),a+Math.cos(u)*c*.9,l+Math.sin(u)*c*.75,o,1,0,0,u-Math.PI/2)]))}let[t,i,s]=e(9);return n.push(W(ln(.62,1.5,"#8A93A8","#F2F6FF",9),t,i-.1,s+.3,1,1.35),...[0,1,2,3].map(r=>W(dn([[.56-r*.13,0],[.66-r*.13,.06],[.54-r*.13,.12]],"#5E667A","#D6DEEE",12),t,i-.08+r*.06,s+.42+r*.27,1,1.35)),...ki(t-.42,i+.42,s+.15,.18),...ki(t+.42,i+.42,s+.15,.18),...ut(9,(r,a)=>[W(de(.3,"#6B4A3A","#C98A5E",7),Math.cos(r)*1.1,.08,-1.4+Math.sin(r)*.8,[1,.7,1])])),n},()=>{let n="#3E6FB8",e="#CFF4FF",t=[W(vn(new ks(1,1),"#5A3FA8","#9AE4FF"),0,1.55,-.75,[1.05,.9,1.2]),W(de(.58,Qt,Ht,14),0,1.3,.55),...ki(-.22,1.5,1,.17,"#7CF0FF"),...ki(.22,1.5,1,.17,"#7CF0FF"),...ki(-.45,1.72,.82,.1,"#7CF0FF"),...ki(.45,1.72,.82,.1,"#7CF0FF")];t.push(...ut(7,(i,s)=>[W(ln(.2,.95+s%3*.3,n,e,5),Math.cos(i)*.55,2.1,-.75+Math.sin(i)*.55,1,0,-i,-.5)]),W(ln(.26,1.5,n,"#FFFFFF",5),0,2.2,-.75));for(let i of[-1,1]){for(let[s,r]of[[-.9,2],[-.25,2.25],[.35,2.25],[.9,1.9]])t.push(Rt([[i*.4,1.3,s*.4],[i*r*.55,2.35,s],[i*r*.85,1.2,s*1.45],[i*r,0,s*1.7]],.11,"#5A3FA8",e));t.push(W(ln(.09,.42,Bn,"#FFFFFF",6),i*.17,1.05,1.02,1,Math.PI))}return t},()=>{let n=[dn([[.95,.7],[1.25,1.5],[1.35,2.3],[.95,2.95],[0,3.05]],Qt,Ht,11),W(de(.52,"#FF5A1F","#FFF2A8",16),0,2,1.05,[1,1,.6]),W(dn([[.5,-.06],[.66,0],[.5,.1]],"#8A93A8","#E4EAF5",14),0,2,1.12,1,Math.PI/2),W(de(.55,Qt,Ht,14),0,3.25,.35,[1.15,.8,1]),...ki(-.25,3.35,.78,.15),...ki(.25,3.35,.78,.15),...ut(6,(e,t)=>[Rt([[Math.cos(e)*1.05,1.15,Math.sin(e)*1.05],[Math.cos(e+.2)*1.38,1.8,Math.sin(e+.2)*1.38],[Math.cos(e)*1.1,2.7,Math.sin(e)*1.1]],.07,"#FF6A1F",Bn,!1)])];for(let e of[-1,1])n.push(W(de(.62,Ht,Gi,12),e*1.5,2.65,0,[1,.85,1]),Rt([[e*1.5,2.5,0],[e*2.05,1.7,.35],[e*1.8,.75,.9]],.4,Qt,Ht,!1),W(de(.52,Qt,"#C2480F",12),e*1.8,.7,.95),...[-.25,0,.25].map(t=>W(ln(.1,.4,Bn,"#FFF",5),e*1.8+t,.75,1.35,1,1.4)),W(dn([[.62,0],[.55,.3],[.42,.9]],Qt,Ht,9),e*.55,0,0),...[0,1,2].map(t=>W(ln(.2,.8-t*.12,Ht,Gi,6),e*(1.25+t*.28),3-t*.12,-.15,1,-.2,0,-e*(.25+t*.25))),Rt([[e*.3,3.6,.3],[e*.8,4.1,.2],[e*.65,4.6,.45]],.15,Qt,Bn));return n}],If=n=>ri(6,()=>Et(yb[n]()));var cn=8,Xa=Math.PI*2,fl=[{cielo:["#8FE9D2","#1D7F97"],suelo:"#C9B6E4",vivo:["#4CC97A","#B9EE6B"],agua:"#36B6D9",luz:"#FFF1D0",deco:["canto","arbolito"]},{cielo:["#9FC6DC","#2E4F73"],suelo:"#9FB0C9",vivo:["#2FB58A","#A5EE8E"],agua:"#3F86D8",luz:"#DCEBFF",deco:["canto","arbolito"],aire:["lluvia","#DFF3FF",1.5,5]},{cielo:["#FFB46B","#A62A2E"],suelo:"#B87A66",vivo:["#4CBF6E","#D2EE62"],agua:"#F0672E",luz:"#FFD9A8",deco:["brasa","seco"],aire:["sube","#FFC24A",.35,7]},{cielo:["#EAF9FF","#5E9FD6"],suelo:"#E9F3FB",vivo:["#36B79A","#B4F0B0"],agua:"#7FD0F2",luz:"#F4FBFF",deco:["hielo","pino"],aire:["nieve","#FFFFFF",.22,8]},{cielo:["#6F68BE","#17133C"],suelo:"#8583B5",vivo:["#2FC4A0","#92F0A0"],agua:"#4668D8",luz:"#E3E0FF",deco:["canto","arbolito"],aire:["lluvia","#B9B4F5",1.9,4]},{cielo:["#FFE3A3","#D0863A"],suelo:"#EFC487",vivo:["#57B96A","#D2EE62"],agua:"#2FB5B0",luz:"#FFF0C0",deco:["arenisca","cactus"],aire:["arena","#FFE0A0",.8,5]},{cielo:["#FF8A5E","#4A1420"],suelo:"#5E4650",vivo:["#3FB56E","#C2F070"],agua:"#FF5A1F",brilla:"#C23A0A",luz:"#FFC9A0",deco:["brasa","volcan"],aire:["sube","#FF9A3A",.5,8]},{cielo:["#C9E88A","#3F6B3A"],suelo:"#9C8FB0",vivo:["#2FA98A","#A5EE8E"],agua:"#8FBF2E",luz:"#F4FFD0",deco:["bulbo","seta"],aire:["flota","#E4FF9A",.1,11]},{cielo:["#B08AD0","#1E1436"],suelo:"#8C7FA0",vivo:["#45C980","#C2F070"],agua:"#5A48A8",luz:"#FFE0D0",deco:["crater","meteoro"],anillo:!0,aire:["flota","#FFFFFF",.05,4]},{cielo:["#D8F4FF","#4FA8C9"],suelo:"#DCC9A8",vivo:["#4CC07A","#D8F56B"],agua:"#5FD0E0",luz:"#FFFBE8",deco:["arenisca","pluma"],aire:["viento","#FFFFFF",1.1,5]},{cielo:["#F7C9FF","#6B4FC0"],suelo:"#C9B0F0",vivo:["#2FC4A8","#B0F5C0"],agua:"#B07AF0",luz:"#FFF0FF",deco:["cristal","cristal"],aire:["flota","#FFFFFF",.07,9]},{cielo:["#5E6BC0","#0E1030"],suelo:"#6F78B0",vivo:["#28B59A","#7FE8B0"],agua:"#2E3F9E",luz:"#C9D4FF",deco:["canto","farol"],eclipse:!0,aire:["flota","#9FF0FF",.08,9]},{cielo:["#F0604E","#2A0A1E"],suelo:"#7A5560",vivo:["#45C980","#C2F070"],agua:"#A82E3A",brilla:"#5E0E14",luz:"#FFC9B0",deco:["brasa","seco"],anillo:!0,eclipse:!0,aire:["sube","#FF7A4A",.4,7]}],br=[["#F4EFFF"],["#B9F27C","#FFF2A8"],["#FF8A2B","#FFD45E"],["#8FD8FF","#E0F4FF"]],Gn=n=>new H(n[0],n[1],n[2]),js=new H(0,1,0),ai=new Ln,Vi=new zt,fn=new H,Mr=new H,Ya=new et,Pf={value:1},X0={value:0},Mb=`
float rP=.5;if(uD>.5){float px=length(fwidth(vO)),fd=smoothstep(.07,.018,px),k=vT.x,u=vT.y,v=vT.z;vec3 C=diffuseColor.rgb;vec2 q=vec2(cos(u*6.2832),sin(u*6.2832));
if(k<.5){rP=.08;dN=.5;}
else if(k<1.5){float x=abs(q.x)*sin(v*3.1416),me=smoothstep(.13,.02,x),f=abs(fract(v*6.5-x*1.5)-.5),ve=smoothstep(.13,.02,f)*smoothstep(.95,.3,x)*smoothstep(.04,.16,v);C*=1.+fd*(.3*me+.2*ve-.16*smoothstep(.45,.95,x))+(v-.4)*.22;dN=mix(.5,dN*.3+me*.4+ve*.28,fd);rP=.36+.2*ve;}
else if(k<2.5){float a=n3(vec3(q*4.5,v*3.)),b=n3(vec3(q*10.,v*7.+3.)),s=1.-abs(2.*a-1.),g=smoothstep(.72,1.,s);C*=1.+fd*((b-.5)*.34-g*.36);dN=mix(.5,b*.5-g*.8,fd);rP=.72;}
else if(k<3.5){float a=n3(vO*13.),p=smoothstep(.64,.76,a),g=.5+.5*sin(u*62.8);C*=1.+fd*(p*.2-(1.-g)*.07);C=mix(C,C*C*1.25,fd*.3*smoothstep(.55,.2,n3(vO*3.+4.)));dN=mix(.5,dN*.45+p*.14+g*.1,fd);rP=.38;}
else if(k<4.5){float l=v*4.+n3(vec3(q*3.,v*4.))*1.6,a=n3(vec3(q*13.,l)),b=n3(vec3(q*24.,l*1.7+9.)),h=a*.6+b*.4,m=smoothstep(.56,.68,n3(vO*5.5+2.));C*=1.+fd*(h-.48)*1.05;C=mix(C,C*vec3(.62,.82,.72),m*.5);C+=fd*smoothstep(.62,.85,h)*.07;dN=mix(.5,h*1.3,fd);rP=.8;}
else if(k<5.5){float a=.5+.5*sin(v*46.+n3(vO*9.)*3.);C*=1.+fd*(a-.5)*.3;dN=mix(.5,a,fd);rP=.4;}
else{float a=n3(vO*4.2),b=n3(vO*15.),g=smoothstep(.05,.0,abs(a-.5));C*=1.+fd*((b-.5)*.8-.12);C=mix(C,vec3(.95,.36,.06),fd*smoothstep(.62,.8,n3(vO*7.+5.))*.35);C=mix(C,vec3(.05,.015,.012),g*fd*.8);dN=mix(.5,b*.6-g*.7,fd);rP=mix(.42,.85,b);}
diffuseColor.rgb=C;}`,dl=(n,{esc:e=6,mancha:t=.3,relieve:i=.05,borde:s=.35,fibra:r=1,onda:a=0,piel:l=!1})=>(n.onBeforeCompile=o=>{o.uniforms.uD=Pf,o.uniforms.uT=X0,o.vertexShader=(l?`attribute vec3 aT;varying vec3 vT;
`:"")+`varying vec3 vO;
`+o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vO=position;`+(l?"vT=aT;":"")),o.fragmentShader=`${l?"varying vec3 vT;":""}varying vec3 vO;uniform float uD,uT;float h3(vec3 p){p=fract(p*.3183+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float n3(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}
`+o.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
float dN=.5;if(uD>.5){vec3 pp=vO*${e.toFixed(2)}*vec3(1.,${(1/r).toFixed(3)},1.)${a?"+vec3(uT*.35,uT*.2,-uT*.28)":""};dN=n3(pp)*.62+n3(pp*2.7+7.)*.38;diffuseColor.rgb*=1.+(dN-.5)*${t.toFixed(2)}*2.;}${l?Mb:""}`).replace("#include <roughnessmap_fragment>","#include <roughnessmap_fragment>"+(l?`
if(uD>.5)roughnessFactor=rP;`:"")).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
if(uD>.5){vec3 dx=dFdx(-vViewPosition),dy=dFdy(-vViewPosition);float hx=dFdx(dN),hy=dFdy(dN);vec3 r1=cross(dy,normal),r2=cross(normal,dx);float dt=dot(dx,r1);normal=normalize(abs(dt)*normal-${i.toFixed(3)}*sign(dt)*(hx*r1+hy*r2));}`).replace("#include <opaque_fragment>",`outgoingLight+=(diffuseColor.rgb*.75+.12)*pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),3.)*${s.toFixed(2)};
#include <opaque_fragment>`)},n.customProgramCacheKey=()=>[e,t,i,s,r,a,l].join(),n),W0=(n,e,t)=>Math.sin(n*1.7+e*2.3)+Math.sin(e*3.1-t*1.9+1.3)*.8+Math.sin(t*2.7+n*3.7+.6)*.6+Math.sin((n+e+t)*6.1)*.25,ih=class{constructor(e){this.r=new Ra({canvas:e,antialias:!0,powerPreference:"high-performance"}),this.r.toneMapping=Vr,this.r.toneMappingExposure=1.02,this.r.shadowMap.enabled=!0,this.r.shadowMap.type=zr,this.esc=new Ds,this.cam=new zn(32,1,1,200),this.dist=41,this.distMeta=41,this.g=new ds,this.esc.add(this.g),this.hem=new hr("#FFFFFF","#6A4FB0",1.35),this.sol=new dr("#FFF1D0",3.1),this.sol.position.set(-9,15,17),this.sol.castShadow=!0;let t=this.sol.shadow;t.mapSize.set(1024,1024),t.camera.left=t.camera.bottom=-11.4,t.camera.right=t.camera.top=11.4,t.camera.near=5,t.camera.far=42,t.bias=-.002,t.normalBias=.05,this.esc.add(this.hem,this.sol),this.giro=new Ln,this.vel=[0,0],this.metaGiro=null,this.t=0,this.temblor=0,this.alza=3.1,this.pr=Math.min(2,devicePixelRatio||1),this.nivel=2,this.ojo=new H(0,0,1),this.seVe=[],this.mat=dl(new bi({vertexColors:!0,roughness:.5,metalness:0,envMapIntensity:.55}),{esc:7,mancha:.17,relieve:.028,borde:.55,fibra:2.2,piel:!0});{let i=new Ds,s=new Ni(5,24,16),r=s.attributes.position,a=new Float32Array(r.count*3),l=new et("#FFFFFF"),o=new et("#3E5E7A"),c=new et;for(let f=0;f<r.count;f++){let d=r.getY(f)/5;c.copy(o).lerp(l,Math.max(0,Math.min(1,d*.7+.4))),d>.75&&c.multiplyScalar(2.2),a.set([c.r,c.g,c.b],f*3)}s.setAttribute("color",new mn(a,3)),i.add(new Bt(s,new Li({vertexColors:!0,side:kn})));let u=new Fa(this.r);this.esc.environment=u.fromScene(i,.02).texture,this.esc.environmentIntensity=.55,u.dispose(),s.dispose()}this.cache={},this.vc=new H,this.fondo(),this.particulas()}fondo(){this.fondoM=new ui({depthWrite:!1,depthTest:!1,uniforms:{a:{value:new et},b:{value:new et},t:{value:0},asp:{value:1},o:{value:0},l:{value:0},e:{value:0}},vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,1.,1.);}",fragmentShader:`varying vec2 u;uniform vec3 a,b;uniform float t,asp,o,l,e;float h(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5);}void main(){vec2 p=(u-vec2(.5,.55))*vec2(asp,1.);float d=length(p);vec3 c=mix(a,b,smoothstep(.12,.72,d));c+=(a-b)*.10*sin(p.x*7.+sin(p.y*5.+t*.1)*2.)*smoothstep(.2,.6,d);vec2 g=u*vec2(asp,1.)*26.;vec2 i=floor(g);float r=h(i);vec2 q=fract(g)-.5-(vec2(h(i+3.),h(i+7.))-.5)*.6;float s=step(.9,r)*smoothstep(.09*r,.0,length(q))*(.55+.45*sin(t*1.5+r*60.));c+=s*.8*smoothstep(.25,.5,d);c*=1.-o;c+=l;vec2 k=p-vec2(-.15,.2);float dk=length(k);c=mix(c,vec3(1.,.72,.35),e*smoothstep(.12,.05,dk)*.9);c=mix(c,vec3(.02,.02,.06),e*smoothstep(.053,.049,dk));gl_FragColor=vec4(c,1.);
#include <colorspace_fragment>
}`});let e=new Bt(new Or(2,2),this.fondoM);e.frustumCulled=!1,e.renderOrder=-10,this.esc.add(e),this.atmM=new ui({transparent:!0,depthWrite:!1,side:kn,blending:Do,uniforms:{c:{value:new et("#fff")}},vertexShader:"varying vec3 n,v;void main(){n=normalize(normalMatrix*normal);vec4 p=modelViewMatrix*vec4(position,1.);v=normalize(-p.xyz);gl_Position=projectionMatrix*p;}",fragmentShader:"varying vec3 n,v;uniform vec3 c;void main(){float f=pow(clamp(-dot(n,v)*1.9,0.,1.),2.2);gl_FragColor=vec4(c*f*.42,f);}"}),this.esc.add(new Bt(new Ni(cn*1.23,48,32),this.atmM))}particulas(){this.maxP=260,this.pm=new gs(new Ni(.12,6,5),new Li({toneMapped:!1}),this.maxP),this.pm.frustumCulled=!1,this.ps=[],this.pm.count=0,this.pm.setColorAt(0,Ya.set("#fff")),this.g.add(this.pm),this.ondas=[]}altura(e){return this.hAt(e[0],e[1],e[2])}hAt(e,t,i){let s=this.fase,r=W0(e*1.5+s,t*1.5-s,i*1.5+s*.5)*.17,a=9;for(let o of this.N){let c=(e-o[0])**2+(t-o[1])**2+(i-o[2])**2;c<a&&(a=c)}let l=Math.min(1,Math.sqrt(a)*cn/2.52);return cn+r*l*l+.08}cargar(e){if(this.sucio){this.sucio=!1;for(let m in this.cache)this.cache[m].dispose();this.cache={},this.gAro=null}if(this.marcas=[],this.aire=null,this.planeta){this.aire=null,this.marcas=[];for(let m of this.propios)this.g.remove(m),m.geometry&&!m.userData.comp&&m.geometry.dispose(),m.isInstancedMesh&&m.dispose()}this.propios=[];let t=this.pal=fl[e.pl.amb],i=m=>(this.g.add(m),this.propios.push(m),m);this.fondoM.uniforms.a.value.set(t.cielo[0]),this.fondoM.uniforms.b.value.set(t.cielo[1]),this.atmM.uniforms.c.value.set(t.cielo[0]),this.sol.color.set(t.luz),this.N=e.nodos.map(m=>m.p),this.fase=(e.pl.num||e.pl.amb)*2.7+1,this.S=e,this.vis=e.nodos.map(()=>({})),this.ondas.forEach(m=>this.g.remove(m.m)),this.ondas=[],this.ps=[];let s=new ks(1,38);s.deleteAttribute("uv"),s.deleteAttribute("normal"),s=al(s,1e-5);let r=s.attributes.position,a=r.count;this.dir=new Float32Array(r.array),this.pes=new Float32Array(a*3),this.idx=new Uint8Array(a*3),this.tono=new Float32Array(a),this.orilla=new Float32Array(a);for(let m=0;m<a;m++){let b=r.getX(m),x=r.getY(m),v=r.getZ(m),A=this.hAt(b,x,v),I=this.N.map((T,y)=>[b*T[0]+x*T[1]+v*T[2],y]).sort((T,y)=>y[0]-T[0]).slice(0,3),C=0,L=I.map(T=>{let y=Math.exp((T[0]-I[0][0])*38);return C+=y,y});for(let T=0;T<3;T++)this.pes[m*3+T]=L[T]/C,this.idx[m*3+T]=I[T][1];this.tono[m]=Math.max(0,Math.min(1,.5+(A-cn-.08)*1.6+W0(b*5,x*5,v*5)*.1)),this.orilla[m]=Math.max(0,1-Math.abs(A-(cn-.07))/.075),r.setXYZ(m,b*A,x*A,v*A)}s.setAttribute("color",new mn(new Float32Array(a*3),3)),s.computeVertexNormals(),this.planeta=i(new Bt(s,this.mSuelo||(this.mSuelo=dl(new bi({vertexColors:!0,roughness:.88,envMapIntensity:.4}),{esc:5.5,mancha:.26,relieve:.05,borde:.18})))),this.planeta.receiveShadow=!0,i(new Bt(new Ni(cn-.1,64,44),this.mAgua||(this.mAgua=dl(new bi({roughness:.1,metalness:.1,transparent:!0,opacity:.9}),{esc:3.2,mancha:.14,relieve:.05,borde:.6,onda:1})))),this.mAgua.color.set(t.agua),this.mAgua.emissive.set(t.brilla||"#000000"),this.dueno=e.nodos.map(m=>[0,1,2,3].map(b=>m.d===b?1:0)),this.pintar();let l=[];e.nodos.forEach((m,b)=>m.v.forEach(x=>{if(x<b)return;let v=Gn(m.p),A=Gn(e.nodos[x].p),I=Math.max(3,Math.round(Ti(m.p,e.nodos[x].p)*12));for(let C=2;C<I-1;C++){let L=v.clone().lerp(A,C/I).normalize();l.push(L)}}));let o=i(new gs(Tf(),this.mat,l.length));l.forEach((m,b)=>o.setMatrixAt(b,Vi.compose(fn.copy(m).multiplyScalar(this.altura([m.x,m.y,m.z])),ai.setFromUnitVectors(js,m).multiply(new Ln().setFromAxisAngle(js,b*2.1)),Mr.set(.8+b*7%5*.11,1,.8+b*3%4*.12)))),o.receiveShadow=!0,this.nodo=e.nodos.map((m,b)=>{let x=new ds,v=Gn(m.p);x.position.copy(v).multiplyScalar(cn+.06),x.quaternion.setFromUnitVectors(js,v),x.rotateY(b*1.3),i(x);let A=new Bt(this.gAro||(this.gAro=wf()),dl(new bi({vertexColors:!0,roughness:.5}),{esc:9,mancha:.2,relieve:.02,borde:.4})),I=new Bt(this.gDis||(this.gDis=new ar(1.3,1.42,.1,36)),dl(new bi({roughness:.85}),{esc:8,mancha:.3,relieve:.045,borde:.1}));return A.position.y=.08,I.receiveShadow=!0,x.add(A,I),{o:x,aro:A,dis:I,e:null,clave:"",esc:1,dir:v}});let c=[],u=a,f=7,d=()=>(f=f*16807%2147483647)/2147483647;for(let m=0;m<520;m++){let b=1-2*d(),x=d()*Xa,v=Math.sqrt(1-b*b),A=[Math.cos(x)*v,b,Math.sin(x)*v],I=this.altura(A),C=0,L=-2;this.N.forEach((T,y)=>{let F=T[0]*A[0]+T[1]*A[1]+T[2]*A[2];F>L&&(L=F,C=y)}),!(Math.acos(L)<1.68/cn||I<cn+.02||l.some(T=>T.x*A[0]+T.y*A[1]+T.z*A[2]>.9988))&&c.push({o:Gn(A),h:I,n:C,s:.55+d()*.75,g:d()*Xa,tipo:d(),c:Math.floor(d()*4),e:[0,0,0]})}this.deco=c;let g=m=>{let b=i(new gs(this.cache[m]||(this.cache[m]=(Wa[m]||Rf[m])()),this.mat,c.length));return b.userData.comp=!0,b.castShadow=!0,b.frustumCulled=!1,b};this.dm=[g(t.deco[0]),g(t.deco[1]),g("pincho")],this.df=g("florcita"),this.cf=["#FF7AA8","#FFFFFF","#FFD23F","#B08CFF"],c.forEach((m,b)=>this.df.setColorAt(b,Ya.set(this.cf[m.c]))),this.decoViva=!0;{let m=[];for(let x=0;x<5200;x++){let v=1-2*d(),A=d()*Xa,I=Math.sqrt(1-v*v),C=[Math.cos(A)*I,v,Math.sin(A)*I],L=this.altura(C);if(L<cn+.03)continue;let T=0,y=-2;this.N.forEach((F,V)=>{let B=F[0]*C[0]+F[1]*C[1]+F[2]*C[2];B>y&&(y=B,T=V)}),!(Math.acos(y)<1.365/cn)&&m.push({o:Gn(C),h:L,n:T,s:.6+d()*.8,g:d()*Xa})}this.pasto=m;let b=this.mp=i(new gs(this.cache.mata||(this.cache.mata=Ef()),this.mPasto||(this.mPasto=new bi({vertexColors:!0,roughness:.8})),m.length));b.userData.comp=!0,b.frustumCulled=!1,b.receiveShadow=!0,b.count=0,b.setColorAt(0,Ya.set("#fff")),this.pastoCol=[t.vivo[0],t.vivo[1],"#5FA8FF"].map(x=>new et(x))}this.nubes=Array.from({length:5},(m,b)=>{let x=i(new Bt(this.cache.nube||(this.cache.nube=eh()),this.mNube||(this.mNube=new bi({vertexColors:!0,transparent:!0,opacity:.82,roughness:1}))));return x.userData.comp=!0,x.castShadow=!0,{m:x,a:b*1.26,inc:-.9+b*.45,v:.018+b*.004}}),this.ambiente(t,i),this.tropa={},this.muros={},this.mirar(e.nodos.findIndex(m=>m.d===1&&m.k==="corazon"),!0)}pintar(){let e=this.pal,t=this.planeta.geometry.attributes.color,i=this.C||(this.C=[0,1,2,3,4,5,6,7].map(()=>new et));i[0].set(e.suelo).multiplyScalar(.72),i[1].set(e.suelo),i[2].set(e.vivo[0]),i[3].set(e.vivo[1]),i[4].set("#5A2622"),i[5].set("#D9622F"),i[6].set("#2F6FD8"),i[7].set("#8FD8FF");let s=t.array;for(let r=0;r<this.tono.length;r++){let a=0,l=0,o=0,c=this.tono[r];for(let u=0;u<3;u++){let f=this.pes[r*3+u];if(f<.01)continue;let d=this.dueno[this.idx[r*3+u]];for(let g=0;g<4;g++){let m=f*d[g];if(!m)continue;let b=i[g*2],x=i[g*2+1],v=g===2?c*c:c;a+=(b.r+(x.r-b.r)*v)*m,l+=(b.g+(x.g-b.g)*v)*m,o+=(b.b+(x.b-b.b)*v)*m}}{let u=this.orilla[r]*.8;a+=(1-a)*u*.92,l+=(.86-l)*u*.92,o+=(.62-o)*u*.92}s[r*3]=a,s[r*3+1]=l,s[r*3+2]=o}t.needsUpdate=!0}mirar(e,t){if(e<0)return;let i=new Ln().setFromUnitVectors(Gn(this.N[e]),new H(0,.62,1).normalize());t?(this.giro.copy(i),this.metaGiro=null):this.metaGiro=i,this.vel=[0,0]}arrastrar(e,t){this.metaGiro=null;let i=this.dist/41*.0054;this.vel=[e*i,t*i],this.rotar(this.vel[0],this.vel[1])}rotar(e,t){ai.setFromAxisAngle(fn.set(0,1,0),e),this.giro.premultiply(ai),ai.setFromAxisAngle(fn.set(1,0,0),t),this.giro.premultiply(ai).normalize()}proyectar(e,t=0){fn.set(e[0],e[1],e[2]).multiplyScalar(cn+t).applyQuaternion(this.g.quaternion).add(this.g.position);let i=Mr.set(e[0],e[1],e[2]).applyQuaternion(this.g.quaternion),s=i.dot(this.vc.copy(this.cam.position).sub(fn).normalize());return s<.12?null:(fn.project(this.cam),{x:(fn.x+1)/2*this.w,y:(1-fn.y)/2*this.h,v:s})}medir(e,t,i=0,s=0){this.w=e,this.h=t,this.r.setPixelRatio(this.pr),this.r.setSize(e,t,!1),this.cam.aspect=e/t,this.corre=(s-i)/2,this.cam.setViewOffset(e,t,0,this.corre,e,t),this.cam.updateProjectionMatrix(),this.fondoM.uniforms.asp.value=e/t}chispas(e,t,i,s=1,r=.6){let a=Gn(e),l=cn+r;for(let o=0;o<i&&this.ps.length<this.maxP;o++){let c=new H(Math.random()-.5,Math.random()-.5,Math.random()-.5).multiplyScalar(5*s).addScaledVector(a,2.6*s*Math.random()+1);this.ps.push({p:a.clone().multiplyScalar(l),v:c,o:a,t:.5+Math.random()*.7,s:.6+Math.random()*1.2,c:new et(Array.isArray(t)?t[o%t.length]:t)})}}onda(e,t,i=3){let s=Gn(e),r=new Bt(this.gO||(this.gO=new Ki(1,.07,6,44).rotateX(Math.PI/2)),new Li({color:t,transparent:!0,toneMapped:!1}));r.position.copy(s).multiplyScalar(cn+.35),r.quaternion.setFromUnitVectors(js,s),this.g.add(r),this.ondas.push({m:r,t:0,tam:i})}tiro(e,t,i){let s=Gn(e).multiplyScalar(cn+2.2),r=Gn(t).multiplyScalar(cn+.5);for(let a=0;a<5&&this.ps.length<this.maxP;a++)this.ps.push({p:s.clone(),a:s,b:r,k:-a*.07,t:1,s:1.25-a*.18,c:new et(i),o:Gn(t)})}rebote(e){this.nodo[e]&&(this.nodo[e].esc=.35)}tropas(e){let t=this.S,i=[0,0,0,0],s=t.modo==="coop"?[1,2,3]:[1,2],r=(c,u)=>{let f=c+"-"+u,d=this.nivel+t.era[c]+t.mut[c].join(),g=this.tropa[f];if(g&&g.k!==d&&(this.g.remove(g.m),g.m.geometry.dispose(),g.m.dispose(),this.propios.splice(this.propios.indexOf(g.m),1),g=null),!g){let m=new gs(Ff(c,t.era[c],t.mut[c],t.modo==="duelo",u),this.mat,u?260:420);m.castShadow=this.nivel===2,m.frustumCulled=!1,m.count=0,this.g.add(m),this.propios.push(m),g=this.tropa[f]={m,k:d,n:0}}return g};for(let c in this.tropa)this.tropa[c].n=0;for(let c of s)r(c,0);let a=(c,u,f)=>{let d=0,g=(u+.5)/f;for(let m=0;m<c.length;m++)if(d+=c[m],g<d)return m;return 0},l=(c,u,f,d,g,m=0)=>{let b=r(c,m),x=b.m;if(++i[c]>420||b.n>=x.instanceMatrix.count)return;let v=f.clone().addScaledVector(u,-f.dot(u));v.lengthSq()<1e-6&&v.set(u.y,-u.x,.01),v.normalize();let A=new H().crossVectors(u,v);Vi.makeBasis(A,u,v),ai.setFromRotationMatrix(Vi),Vi.compose(fn.copy(u).multiplyScalar(this.hAt(u.x,u.y,u.z)+d),ai,Mr.set(g*(1+d*.25),g*(1-d*.2),g)),x.setMatrixAt(b.n++,Vi)},o=c=>(c!==2&&t.mut[c].includes("titanes")?1.16:1)*(.72+t.era[c]*.05);t.nodos.forEach((c,u)=>{if(!c.d||!this.seVe[u])return;let f=Math.min(this.nivel?12:8,Math.ceil(c.tr/2)),d=this.nodo[u],g=c.mu?.32:0,m=new H(1,0,0).applyQuaternion(d.o.quaternion),b=new H(0,0,1).applyQuaternion(d.o.quaternion);for(let x=0;x<f;x++){let v=x/f*Xa+this.t*.12,A=(1.78+g+(f>7?x%2*.5:0))/cn,I=d.dir.clone().addScaledVector(m,Math.cos(v)*A).addScaledVector(b,Math.sin(v)*A).normalize(),C=I.clone().sub(d.dir);l(c.d,I,C,Math.abs(Math.sin(this.t*2.5+x*1.9))*.1,o(c.d)*.82,a(c.mx,x,f))}});for(let c of t.esc){if(!c.pos)continue;let u=Gn(c.pos);if(u.dot(this.ojo)<-.12)continue;let f=o(c.d),d=Math.min(f>1?14:20,Math.ceil(c.n/1.5)),g=c.sitio?Gn(this.N[c.ruta[c.i]]):Gn(this.N[c.ruta[Math.min(c.i+1,c.ruta.length-1)]]),m=c.sitio?Gn(this.N[c.ruta[Math.max(0,c.i-1)]]).sub(u).negate():g.clone().sub(u);m.addScaledVector(u,-m.dot(u)).normalize();let b=new H().crossVectors(u,m);for(let x=0;x<d;x++){let v,A=m,I;if(c.sitio){let C=x*2.4+c.id,L=(1.45+x%3*.42*f+Math.sin(this.t*9+x*2)*.16)/cn;v=u.clone().addScaledVector(m,Math.cos(C)*L).addScaledVector(b,Math.sin(C)*L).normalize(),A=u.clone().sub(v),I=Math.abs(Math.sin(this.t*10+x*1.3))*.45}else{let C=Math.floor(x/3),L=x%3-1;v=u.clone().addScaledVector(m,(-C*.8*f+Math.sin(x*7)*.12)/cn).addScaledVector(b,(L*.74*f+Math.sin(x*3.3)*.1)/cn).normalize(),I=Math.abs(Math.sin(this.t*(c.pelea?12:8)+x*1.1))*(c.pelea?.4:.3)}l(c.d,v,A,I,o(c.d),a(c.mx,x*7%d,d))}c.pelea&&Math.random()<e*7&&this.chispas(c.pos,br[c.d],3,.8,.5)}for(let c in this.tropa){let u=this.tropa[c];u.m.count=u.n,u.m.instanceMatrix.needsUpdate=!0}}cuadro(e,t,i){let s=this.S;if(this.t+=e,this.fondoM.uniforms.t.value=this.t,X0.value=this.t%500,this.metaGiro)this.giro.slerp(this.metaGiro,1-Math.exp(-e*6)),this.giro.angleTo(this.metaGiro)<.01&&(this.metaGiro=null);else if(i)this.rotar(e*.16,0);else if(!this.dedo){this.rotar(this.vel[0],this.vel[1]);let o=Math.exp(-e*4.5);this.vel[0]*=o,this.vel[1]*=o}this.g.quaternion.copy(this.giro),this.dist+=(this.distMeta-this.dist)*(1-Math.exp(-e*5)),this.temblor*=Math.exp(-e*4),this.cam.position.set(Math.sin(this.t*41)*this.temblor*.35,Math.cos(this.t*37)*this.temblor*.35+this.alza,this.dist),this.ojo.copy(this.cam.position).normalize().applyQuaternion(ai.copy(this.giro).invert()),this.nodo.forEach((o,c)=>{this.seVe[c]=o.o.visible=o.dir.dot(this.ojo)>-.12});let r=!1;if(s.nodos.forEach((o,c)=>{let u=this.dueno[c];for(let f=0;f<4;f++){let d=o.d===f?1:0;u[f]!==d&&(r=!0,u[f]=Math.abs(d-u[f])<.02?d:u[f]+(d-u[f])*(1-Math.exp(-e*3.2)))}}),r&&(this.pintar(),this.decoViva=!0),this.decoViva){this.decoViva=!1;let o=[0,0,0,0];this.deco.forEach(c=>{let u=this.dueno[c.n];ai.setFromUnitVectors(js,c.o).multiply(new Ln().setFromAxisAngle(js,c.g)),fn.copy(c.o).multiplyScalar(c.h-.04);for(let d=0;d<3;d++){let g=(d===1?u[1]+u[3]:u[d])*c.s*(d===0&&c.tipo>.45?0:1)*(d===1&&c.tipo>.6?0:1)*(d===2&&c.tipo>.7?0:1);g>.02&&this.dm[d].setMatrixAt(o[d]++,Vi.compose(fn,ai,Mr.setScalar(g)))}let f=c.tipo>.6?(u[1]+u[3])*c.s*1.1:0;f>.02&&(this.df.setColorAt(o[3],Ya.set(this.cf[c.c])),this.df.setMatrixAt(o[3]++,Vi.compose(fn,ai,Mr.setScalar(f))))});{let c=0;Pf.value&&this.pasto.forEach((u,f)=>{let d=this.dueno[u.n],g=Math.max(d[1],d[3])*u.s;g<.05||(ai.setFromUnitVectors(js,u.o).multiply(new Ln().setFromAxisAngle(js,u.g)),this.mp.setMatrixAt(c,Vi.compose(fn.copy(u.o).multiplyScalar(u.h-.02),ai,Mr.setScalar(g))),this.mp.setColorAt(c++,d[3]>d[1]?Ya.copy(this.pastoCol[2]):Ya.copy(this.pastoCol[0]).lerp(this.pastoCol[1],f*37%100/100)))}),this.mp.count=c,this.mp.instanceMatrix.needsUpdate=!0,this.mp.instanceColor&&(this.mp.instanceColor.needsUpdate=!0)}[...this.dm,this.df].forEach((c,u)=>{c.count=o[u],c.instanceMatrix.needsUpdate=!0}),this.df.instanceColor.needsUpdate=!0}let a=["#F4EFFF","#7BF08A","#FF7A33","#6FC0FF"],l=["#C6BCE6","#9BE070","#8A3422","#7FB8F0"];this.nodo.forEach((o,c)=>{let u=s.nodos[c],f=u.k==="corazon"?s.era[u.d]:u.n,d=u.k?u.d+u.k+f:"";if(o.clave!==d&&(o.e&&(o.o.remove(o.e),o.e=null),d&&(o.e=new Bt(this.cache[d]||(this.cache[d]=Cf(u.d,u.k,f)),this.mat),o.e.castShadow=o.e.receiveShadow=!0,o.o.add(o.e),o.esc=.1),o.clave=d),o.vr=(o.vr||0)+(1-o.esc)*e*130,o.vr*=Math.exp(-e*8),o.esc+=o.vr*e,o.e){let b=u.k==="corazon"?Math.sin(this.t*3)*.025:Math.sin(this.t*2+c)*.015,x=u.k==="corazon"?1.02:1;o.e.scale.set(x*o.esc*(1-b),x*o.esc*(1+b),x*o.esc*(1-b)),o.e.rotation.z=Math.sin(this.t*1.3+c)*.03}let g=t===c||this.apunta===c;o.aro.material.color.set(s.oro===c?"#FFC83D":a[u.d]),o.aro.material.emissive.set(g?"#FFFFFF":"#000000"),o.aro.material.emissiveIntensity=g?.28+.16*Math.sin(this.t*7):0;let m=g?1.12+Math.sin(this.t*7)*.04:1;o.aro.scale.set(m,g?1.8:1,m),o.dis.material.color.set(l[u.d])}),this.nubes.forEach(o=>{let c=o.a+this.t*o.v*3,u=Math.cos(o.inc);fn.set(Math.cos(c)*u,Math.sin(o.inc),Math.sin(c)*u),o.m.position.copy(fn).multiplyScalar(cn+3.7),o.m.quaternion.setFromUnitVectors(js,fn),o.m.scale.set(.95,.5,.8)}),this.tropas(e),this.vivoAmbiente(e),this.ps=this.ps.filter(o=>{if(o.a){if(o.k+=e*3.4,o.k>=1)return!1;let c=Math.max(0,o.k);return o.p.lerpVectors(o.a,o.b,c).addScaledVector(o.o,Math.sin(c*Math.PI)*1.4),o.z=o.k<0?0:o.s,!0}return o.t-=e,o.t<=0?!1:(o.v.addScaledVector(o.o,-9*e),o.p.addScaledVector(o.v,e),o.z=o.s*Math.min(1,o.t*2.5),!0)}),this.ps.forEach((o,c)=>{this.pm.setMatrixAt(c,Vi.compose(o.p,ai.identity(),Mr.setScalar(o.z))),this.pm.setColorAt(c,o.c)}),this.pm.count=this.ps.length,this.pm.instanceMatrix.needsUpdate=!0,this.pm.instanceColor.needsUpdate=!0,this.ondas=this.ondas.filter(o=>{if(o.t+=e*1.5,o.t>=1)return this.g.remove(o.m),o.m.material.dispose(),o.rayo&&o.m.geometry.dispose(),!1;if(o.rayo)return o.t+=e*1.6,o.m.material.opacity=Math.max(0,o.rayo*(1-o.t))*(Math.random()>.25?1:.3),!0;let c=.8+o.t*o.tam;return o.m.scale.set(c,1,c),o.m.material.opacity=1-o.t,!0}),this.r.render(this.esc,this.cam)}ambiente(e,t){if(this.oscuro=0,this.fuerza=.35,e.aire){let[i,s,r,a]=e.aire,l=260,o=new Float32Array(l*3);for(let g=0;g<o.length;g++)o[g]=Math.random();let c=new An;c.setAttribute("position",new mn(o,3));let u={lluvia:0,sube:1,nieve:2,arena:3,viento:3,flota:4}[i],f=new ui({transparent:!0,depthWrite:!1,depthTest:!1,uniforms:{t:{value:0},c:{value:new et(s)},f:{value:.35},z:{value:a*this.pr}},vertexShader:`uniform float t,f,z;varying float o;varying float s;void main(){vec3 p=position;s=p.z;float v=${r.toFixed(2)}*(.6+.8*p.z);${["p.y=fract(p.y-t*v);p.x=fract(p.x+t*v*.12);","p.y=fract(p.y+t*v);p.x=fract(p.x+sin(t*.7+p.z*30.)*.03);","p.y=fract(p.y-t*v);p.x=fract(p.x+sin(t*.6+p.z*40.)*.05);","p.x=fract(p.x+t*v);p.y=fract(p.y+sin(t+p.z*30.)*.02);","p.x=fract(p.x+sin(t*.2+p.z*30.)*.06);p.y=fract(p.y+t*v*(p.z-.4));"][u]}gl_Position=vec4(p.x*2.2-1.1,p.y*2.2-1.1,0.,1.);o=step(position.x,f)*(.35+.65*s);gl_PointSize=z*(.6+s)*${u===0||u===3?"3.":"1."};}`,fragmentShader:`uniform vec3 c;varying float o,s;void main(){vec2 q=gl_PointCoord-.5;${u===0?"float a=smoothstep(.07,.0,abs(q.x-q.y*-.12))*smoothstep(.5,.1,abs(q.y));":u===3?"float a=smoothstep(.07,.0,abs(q.y))*smoothstep(.5,.1,abs(q.x));":"float a=smoothstep(.5,.12,length(q));"}gl_FragColor=vec4(c,a*o*.85);
#include <colorspace_fragment>
}`}),d=new bo(c,f);d.frustumCulled=!1,d.renderOrder=20,d.userData.esc=!0,t(d),this.aire=f}if(e.anillo){let s=t(new gs(this.cache.ast||(this.cache.ast=nh()),this.mat,70));s.userData.comp=!0,s.frustumCulled=!1;for(let r=0;r<70;r++){let a=r/70*Xa+Math.random()*.1,l=cn+4.6+Math.random()*1.7;s.setMatrixAt(r,Vi.compose(fn.set(Math.cos(a)*l,(Math.random()-.5)*.8,Math.sin(a)*l),ai.setFromEuler(new Mi(r,r*2,0)),Mr.setScalar(.1+Math.random()*.22)))}s.rotation.set(.5,0,.35),this.anillo=s}else this.anillo=null}marca(e,t){let i=this.marcas[e]||(this.marcas[e]={});if(i[t])return i[t];let s=this.nodo[e].o,r;return t==="aviso"?(r=new Bt(this.gO||(this.gO=new Ki(1,.07,6,44).rotateX(Math.PI/2)),new Li({color:"#FF2E4A",transparent:!0,toneMapped:!1})),r.position.y=.5):t==="hielo"?(r=new Bt(this.gHielo||(this.gHielo=new ks(1.45,1)),new bi({color:"#BFEFFF",roughness:.08,transparent:!0,opacity:.5,flatShading:!0,emissive:"#3FA8E0",emissiveIntensity:.25})),r.position.y=.85,r.scale.y=1.15):t==="lava"?(r=new Bt(this.gLava||(this.gLava=new Ni(1.45,24,8).scale(1,.16,1)),new Li({color:"#FF7A1F",toneMapped:!1})),r.position.y=.12):t==="veneno"?(r=new Bt(this.gNube||(this.gNube=eh()),new bi({color:"#A8E03A",transparent:!0,opacity:.55,roughness:1})),r.position.y=1.5):r=new Bt(this.gRoca||(this.gRoca=nh()),this.mat),s.add(r),i[t]=r}rayo(e){let t=Gn(e),i=t.clone().multiplyScalar(cn+.2),s=t.clone().multiplyScalar(cn+9),r=[];for(let a=0;a<=9;a++){let l=i.clone().lerp(s,a/9);a&&a<9&&l.add(new H(Math.random()-.5,Math.random()-.5,Math.random()-.5).multiplyScalar(1.1)),r.push(l)}for(let[a,l,o]of[[.13,"#FFFFFF",1],[.36,"#C9B8FF",.5]]){let c=new Bt(new or(new zs(r,!1,"catmullrom",.05),40,a,5),new Li({color:l,transparent:!0,opacity:o,toneMapped:!1}));this.g.add(c),this.ondas.push({m:c,t:0,tam:0,rayo:o})}this.destello=1}golpe(e,t){e==="rayo"?(this.rayo(t),this.chispas(t,["#FFFFFF","#B9A8FF","#FFF2A8"],26,1.4)):e==="meteorito"?(this.temblor=Math.max(this.temblor,1),this.onda(t,"#FFB03A",5),this.chispas(t,["#FF8A2B","#FFE45C","#6B5868"],60,1.7)):this.onda(t,{fuego:"#FF8A2B",hielo:"#DFF8FF",lava:"#FF6A1F",veneno:"#B8F03A"}[e],3)}obras(){this.S.nodos.forEach((t,i)=>{let s=t.mu||t.to?t.d+"-"+t.mu+"-"+t.to:"",r=this.muros[i];if(r?r.k!==s:s){if(r)for(let o of[r.m,r.t])o&&this.nodo[i].o.remove(o);if(!s){delete this.muros[i];return}let l=(o,c,u)=>{if(!c)return null;let f=u+t.d+c,d=new Bt(this.cache[f]||(this.cache[f]=Wa[o](c,t.d)),this.mat);return d.castShadow=d.receiveShadow=!0,this.nodo[i].o.add(d),d};this.muros[i]={k:s,m:l("muro",t.mu,"mu"),t:l("torres",t.to,"to")}}let a=this.muros[i];if(a&&a.m){let l=t.mv/[35,70,115][t.mu-1];a.m.visible=l>.01,a.m.scale.y=.35+.65*l}})}guia(e){this.gG===void 0&&(this.gG=new Bt(new Os(.42,.85,5).rotateX(Math.PI),new Li({color:"#FFC83D",toneMapped:!1})));let t=this.gG;if(e<0||!this.nodo[e]){t.parent&&t.parent.remove(t);return}t.parent!==this.nodo[e].o&&this.nodo[e].o.add(t),t.position.y=3.6+Math.sin(this.t*5)*.35,t.rotation.y=this.t*2}elJefe(e){let t=this.S.jefe;if(!t)return;let i="jefe"+t.c;(!this.gj||this.gj.userData.S!==this.S)&&(this.gj=new Bt(this.cache[i]||(this.cache[i]=If(t.c)),this.mat),this.gj.userData={S:this.S,comp:!0,salto:0,mira:new H(0,0,1)},this.gj.castShadow=!0,this.g.add(this.gj),this.propios.push(this.gj));let s=this.gj,r=s.userData,a=Gn(t.pos).normalize();if(s.visible=t.n>0&&a.dot(this.ojo)>-.2,r.salto=Math.max(0,r.salto-e*1.6),!s.visible)return;let l=t.a>=0?Gn(this.N[t.a]).sub(a):this.ojo.clone().sub(a);l.addScaledVector(a,-l.dot(a)),l.lengthSq()>1e-5&&r.mira.lerp(l.normalize(),1-Math.exp(-e*3)),r.mira.addScaledVector(a,-r.mira.dot(a)),r.mira.lengthSq()<1e-5&&r.mira.set(a.y,-a.x,.01),r.mira.normalize();let o=new H().crossVectors(a,r.mira);Vi.makeBasis(o,a,r.mira),s.quaternion.setFromRotationMatrix(Vi);let c=t.a>=0,u=Math.sin(this.t*(c?9:2.6))*(c?.05:.03),f=Math.sin(r.salto*Math.PI)*1.6;c&&s.rotateZ(Math.sin(this.t*6)*.07),s.position.copy(a).multiplyScalar(this.hAt(a.x,a.y,a.z)+(t.a<0&&this.S.nodos[t.i].k?.35:0)+f);let d=.95+t.c*.035;s.scale.set(d*(1-u),d*(1+u),d*(1-u)),c&&Math.random()<e*8&&this.chispas(t.pos,["#C2480F","#6B4A3A","#FF8A2B"],2,.5,.2)}saltaJefe(){this.gj&&(this.gj.userData.salto=1)}vivoAmbiente(e){this.obras(),this.elJefe(e);let t=this.S,i=this.pal,s=t.cl&&t.cl.on;if(this.aire){this.aire.uniforms.z.value=i.aire[3]*this.pr,this.aire.uniforms.t.value=(this.aire.uniforms.t.value+e)%1e3;let a=s&&s!=="cristal"&&s!=="eclipse"?1:i.aire[0]==="nieve"||i.aire[0]==="sube"||i.aire[0]==="flota"?.55:.1;this.fuerza+=(a-this.fuerza)*(1-Math.exp(-e*1.5)),this.aire.uniforms.f.value=this.fuerza}this.anillo&&(this.anillo.rotation.y+=e*.05);let r=s==="eclipse"?1:s==="arena"||s==="lluvia"?.35:0;this.oscuro+=(r-this.oscuro)*(1-Math.exp(-e*1.5)),this.destello=Math.max(0,(this.destello||0)-e*3.5),this.sol.intensity=3.1*(1-this.oscuro*.62)+this.destello*4,this.hem.intensity=1.35*(1-this.oscuro*.35)+this.destello*1.5,this.fondoM.uniforms.o.value=this.oscuro*.55,this.fondoM.uniforms.l.value=this.destello*.5,this.fondoM.uniforms.e.value=i.eclipse?this.oscuro:0,t.nodos.forEach((a,l)=>{let o=this.marcas[l];if(!a.ax&&!a.fx){if(o)for(let c in o)o[c].visible=!1;return}if(o)for(let c in o)o[c].visible=!1;if(a.ax){let c=this.marca(l,"aviso"),u=1.3+Math.abs(Math.sin(this.t*7))*.55;if(c.visible=!0,c.scale.set(u,2.2,u),a.ax==="meteorito"){let f=this.marca(l,"roca"),d=Math.min(1,Math.max(0,a.av/5));if(f.visible=!0,f.position.set(d*9,.6+d*13,d*4),f.rotation.set(this.t*3,this.t*2,0),f.scale.setScalar(.75),Math.random()<e*40){fn.copy(f.position),this.nodo[l].o.localToWorld(fn),this.g.worldToLocal(fn);let g=fn.length();this.chispas([fn.x/g,fn.y/g,fn.z/g],["#FF8A2B","#FFE45C"],2,.25,g-cn)}}}if(a.fx&&a.fx!=="fuego"){let c=this.marca(l,a.fx),u=Math.min(1,a.ft);c.visible=!0,a.fx==="lava"?(c.scale.set(u*(1+Math.sin(this.t*4)*.04),1,u),c.material.color.setHSL(.05+Math.sin(this.t*5+l)*.015,1,.55)):a.fx==="veneno"?(c.rotation.y=this.t*.4,c.scale.setScalar(u*(1.15+Math.sin(this.t*2)*.06))):c.scale.set(u,1.15*u,u)}(a.fx==="fuego"||a.fx==="lava")&&Math.random()<e*16&&this.chispas(t.nodos[l].p,["#FF6A1F","#FFC83D","#FFE9A0"],2,.6,.5)})}calidad(e){this.nivel=e;let t=devicePixelRatio||1;this.pr=Math.min([1.1,1.5,2][e],t),Pf.value=e?1:0,this.sombras=e>0,this.sol.castShadow=this.sombras,this.r.shadowMap.enabled=this.sombras,Af([.8,1,1.5][e],[.5,.6,.8][e]),this.sucio=!0,this.decoViva=!0,this.r.setPixelRatio(this.pr),this.w&&this.r.setSize(this.w,this.h,!1)}aliviar(){return this.nivel>0?(this.calidad(this.nivel-1),!0):this.pr>.85?(this.pr=.85,this.r.setPixelRatio(this.pr),this.r.setSize(this.w,this.h,!1),!0):!1}};var Bf={};Mh(Bf,{SERVIDORES:()=>q0,Sala:()=>pl,leerCodigo:()=>Uf,nuevoCodigo:()=>rh});var qs=Gg(j0(),1),q0=["wss://broker.emqx.io:8084/mqtt","wss://broker.hivemq.com:8884/mqtt"],bb=[{urls:["stun:stun.l.google.com:19302","stun:stun.cloudflare.com:3478"]}],Sb="ABCDEFGHJKMNPQRSTUVWXYZ23456789",Lf=new TextEncoder,Ab=new TextDecoder,Df=n=>Array.from(n,e=>e.toString(16).padStart(2,"0")).join(""),rh=()=>{let n="";for(;n.length<7;){let e=qs.default.randomBytes(1)[0];e<248&&(n+=Sb[e%31])}return/[0-9]/.test(n)?n:rh()},Uf=n=>{let e=String(n).toUpperCase(),t=e.match(/(?:^|[^A-Z0-9])([A-HJKMNP-Z2-9]{7})(?![A-Z0-9])/g);if(t){let s=t.map(r=>r.slice(-7));return s.find(r=>/[0-9]/.test(r))||s[s.length-1]}let i=e.replace(/[^A-Z0-9]/g,"");return/^[A-HJKMNP-Z2-9]{7}$/.test(i)?i:null},Nf=class{constructor(e,t,i,s){Object.assign(this,{url:e,tema:t,alRecibir:i,alCambiar:s,lista:!1,espera:800,vivo:!0,buf:new Uint8Array(0)}),this.abrir()}abrir(){if(!this.vivo)return;let e;try{e=new WebSocket(this.url,"mqtt")}catch{return this.reintentar()}this.w=e,e.binaryType="arraybuffer",this.buf=new Uint8Array(0);let t=setTimeout(()=>{try{e.close()}catch{}},9e3);e.onopen=()=>{let i="br"+Df(qs.default.randomBytes(9));this.paquete(16,[...this.cad("MQTT"),4,2,0,45,...this.cad(i)])},e.onmessage=i=>{let s=new Uint8Array(i.data),r=new Uint8Array(this.buf.length+s.length);if(r.set(this.buf),r.set(s,this.buf.length),this.buf=r,r.length>4e5)return e.close();this.leer()},e.onclose=()=>{if(clearTimeout(t),clearInterval(this.latido),this.w!==e)return;let i=this.lista;this.lista=!1,i&&this.alCambiar(),this.reintentar()},e.onerror=()=>{},this.lim=t}reintentar(){this.vivo&&(setTimeout(()=>this.abrir(),this.espera),this.espera=Math.min(8e3,this.espera*1.7))}cad(e){let t=Lf.encode(e);return[t.length>>8,t.length&255,...t]}paquete(e,t){let i=[],s=t.length;do{let a=s%128;s=Math.floor(s/128),s&&(a|=128),i.push(a)}while(s);let r=new Uint8Array(1+i.length+t.length);r[0]=e,r.set(i,1),r.set(t,1+i.length);try{this.w.send(r)}catch{}}leer(){for(;;){let e=this.buf;if(e.length<2)return;let t=0,i=1,s=1,r;do{if(s>=e.length)return;r=e[s++],t+=(r&127)*i,i*=128}while(r&128&&s<5);if(e.length<s+t)return;let a=e.subarray(s,s+t),l=e[0]>>4;if(this.buf=e.slice(s+t),l===2){if(a[1]!==0){this.w.close();return}this.paquete(130,[0,1,...this.cad(this.tema),0])}else if(l===9){if(a[2]>2){this.w.close();return}clearTimeout(this.lim),this.lista=!0,this.espera=800,this.latido=setInterval(()=>this.paquete(192,[]),2e4),this.alCambiar()}else if(l===3){let o=a[0]*256+a[1];this.alRecibir(a.slice(2+o+(e[0]>>1&3?2:0)))}}}publicar(e,t){if(!this.lista||this.w.bufferedAmount>2e5)return;let i=this.cad(e),s=new Uint8Array(i.length+t.length);s.set(i),s.set(t,i.length),this.paquete(48,s)}cerrar(){this.vivo=!1,clearInterval(this.latido),clearTimeout(this.lim);try{this.w.close()}catch{}}},pl=class{constructor(e,t,i,s={}){Object.assign(this,{codigo:e,anfitrion:t,al:i,op:s,u:Df(qs.default.randomBytes(6)),otro:null,q:0,uq:0,rn:0,rv:0,pend:[],fuera:new Map,vivo:!0,visto:performance.now(),dc:null});let r=qs.default.hash(Lf.encode("brotal-sala-1:"+e));for(let l=0;l<400;l++)r=qs.default.hash(r);this.clave=r.slice(0,32);let a="brotal/1/"+Df(r.slice(32,48))+"/";this.para=a+(t?"b":"a"),this.mq=(s.servidores||q0).map(l=>new Nf(l,a+(t?"a":"b"),o=>this.cifrado(o),()=>this.cambio())),this.reloj=setInterval(()=>this.tic(),700),this.inicio=performance.now()}get directo(){return!!this.dc&&this.dc.readyState==="open"}get silencio(){return(performance.now()-this.visto)/1e3}cambio(){this.al.estado(this.mq.some(e=>e.lista)?"lista":"conectando")}tic(){if(!this.vivo)return;let e=document.hidden;if(!this.otro){!this.anfitrion&&this.mq.some(t=>t.lista)&&this.crudo({k:"hola"}),!this.mq.some(t=>t.lista)&&performance.now()-this.inicio>14e3&&(this.inicio=performance.now(),this.al.error("sin-red"));return}e||this.crudo({k:"vivo"});for(let t of this.pend)this.crudo(t)}crudo(e){let t=JSON.stringify({u:this.u,q:++this.q,...e});if(this.directo&&this.dc.bufferedAmount<2e5)try{this.dc.send(t);return}catch{}let i=qs.default.randomBytes(24),s=qs.default.secretbox(Lf.encode(t),i,this.clave),r=new Uint8Array(24+s.length);r.set(i),r.set(s,24);for(let a of this.mq)a.publicar(this.para,r)}enviar(e){this.otro&&this.crudo({k:"m",m:e})}seguro(e){if(!this.otro)return;let t={k:"s",r:++this.rn,m:e};this.pend.push(t),this.crudo(t)}cifrado(e){if(e.length<41||e.length>6e4)return;let t=qs.default.secretbox.open(e.subarray(24),e.subarray(0,24),this.clave);t&&this.texto(Ab.decode(t))}texto(e){let t;try{t=JSON.parse(e)}catch{return}if(!(!t||typeof t.u!="string"||t.u===this.u||!this.vivo)){if(!this.otro){if(this.anfitrion?t.k!=="hola":t.k!=="pasa"||t.a!==this.u)return;this.otro=t.u,this.visto=performance.now(),this.anfitrion&&this.crudo({k:"pasa",a:t.u}),this.al.junto(),this.anfitrion&&this.directoAbrir();return}if(t.u!==this.otro){this.anfitrion&&t.k==="hola"&&this.crudo({k:"llena",a:t.u});return}if(this.visto=performance.now(),t.k==="hola"&&this.anfitrion)return this.crudo({k:"pasa",a:t.u});if(t.k==="c"){this.pend=this.pend.filter(i=>i.r>t.r);return}if(t.k==="s"){if(!Number.isInteger(t.r))return;for(t.r>this.rv&&this.fuera.size<200&&this.fuera.set(t.r,t.m);this.fuera.has(this.rv+1);){let i=this.fuera.get(++this.rv);this.fuera.delete(this.rv),this.recibido(i)}this.vivo&&this.crudo({k:"c",r:this.rv});return}if(t.k==="m"){if(!(t.q>this.uq))return;this.uq=t.q,this.al.mensaje(t.m)}}}recibido(e){e&&e.$==="sdp"?this.senal(e):this.al.mensaje(e)}par(){if(this.op.sinDirecto||typeof RTCPeerConnection>"u")return null;if(this.pc)return this.pc;let e;try{e=new RTCPeerConnection({iceServers:this.op.stun||bb})}catch{return null}return this.pc=e,e.onicecandidate=t=>{t.candidate&&this.seguro({$:"sdp",c:t.candidate.toJSON()})},e.ondatachannel=t=>this.canal(t.channel),e}canal(e){this.dc=e,e.onmessage=t=>{typeof t.data=="string"&&t.data.length<6e4&&this.texto(t.data)},e.onopen=e.onclose=()=>this.al.estado(this.directo?"directo":"lista")}async directoAbrir(){let e=this.par();if(e)try{this.canal(e.createDataChannel("b")),await e.setLocalDescription(await e.createOffer()),this.seguro({$:"sdp",d:e.localDescription.toJSON()})}catch{}}async senal(e){let t=this.par();if(t){this.cola=this.cola||[];try{if(e.d){await t.setRemoteDescription(e.d),e.d.type==="offer"&&(await t.setLocalDescription(await t.createAnswer()),this.seguro({$:"sdp",d:t.localDescription.toJSON()}));for(let i of this.cola.splice(0))await t.addIceCandidate(i)}else e.c&&(t.remoteDescription?await t.addIceCandidate(e.c):this.cola.push(e.c))}catch{}}}cerrar(e=!0){if(this.vivo){if(e&&this.otro)for(let t=0;t<2;t++)this.crudo({k:"m",m:{k:"chau"}});this.vivo=!1,clearInterval(this.reloj),setTimeout(()=>{for(let t of this.mq)t.cerrar();try{this.pc&&this.pc.close()}catch{}},250)}}};_p();var _e=n=>document.getElementById(n),Qn=window.Telefono,gi=(n,e)=>{try{let t=Qn&&Qn.leer?Qn.leer(n):null;return t==null&&(t=localStorage.getItem("brotal."+n)),t===null?e:JSON.parse(t)}catch{return e}},nn=(n,e)=>{let t=e===null?null:JSON.stringify(e);try{Qn&&Qn.guardar&&Qn.guardar(n,t)}catch{}try{t===null?localStorage.removeItem("brotal."+n):localStorage.setItem("brotal."+n,t)}catch{}},Ks=!0;function Kf(){if(!Qn||!Qn.leer)return location.reload();Ks=!1,cancelAnimationFrame(Tl);try{Vn&&Vn.close()}catch{}try{Te.r.dispose(),Te.r.forceContextLoss()}catch{}setTimeout(()=>{document.body.innerHTML=vp;let n=document.createElement("script");n.src="juego.js",document.body.append(n)},60)}var ch="3.2";_e("ver").textContent=h("Versión ")+ch;var Cr=zi.length;var G=null,Te=null,ft="carga",wt=-1,vl=1,ja=!1,Za=0,Ml=0,_l=-1,mi="",en=0,_n=0,jt=[],Ar=0,Er=1,Qr="coop",Mn=null,Wt=null,Qa=[],eo=0,Qf=0,ph=0,Fi=null,tg=0,rs=gi("sonido",!0),Of={};{let n=gi("mundo",null),e=gi("abierto",0);en=Math.max(0,Math.min(Cr,Number.isInteger(n)?n:e*4+(gi("campeon",!1)?4:0))),nn("mundo",en);for(let t of["partida","equipo","sonido"]){let i=gi(t,null);i!==null&&nn(t,i)}}var Hn=gi("estrellas",null),bn=gi("mejoras",null),Ut=gi("desafio",null);{let n=Array.isArray(Hn)?Hn:[];Hn=Array.from({length:Cr},(t,i)=>(Number.isInteger(n[i])?n[i]&7:0)|(i<en?1:0)),bn=Array.from({length:Hu.length},(t,i)=>Array.isArray(bn)&&Number.isInteger(bn[i])?Math.max(0,Math.min(3,bn[i])):0);let e=t=>Number.isInteger(t)&&t>0?t:0;Ut={n:e(Ut&&Ut.n),racha:e(Ut&&Ut.racha),mejor:e(Ut&&Ut.mejor),ultimo:Ut&&/^\d{4}-\d\d-\d\d$/.test(Ut.ultimo)?Ut.ultimo:""}}var bl=n=>(n&1)+(n>>1&1)+(n>>2&1),Z0=()=>Hn.reduce((n,e)=>n+bl(e),0)+Ut.n,Hf=()=>{let n=Z0()-Kd(bn);return n<0?(bn=bn.map(()=>0),nn("mejoras",bn),Z0()):n},Sl=(n=0)=>{let e=new Date;return e.setDate(e.getDate()+n),e.getFullYear()+"-"+String(e.getMonth()+1).padStart(2,"0")+"-"+String(e.getDate()).padStart(2,"0")},Eb=()=>Ut.ultimo>=Sl(-1)?Ut.racha:0,mh=(n,e="")=>'<svg viewBox="0 0 24 24" class="'+(n?"si ":"")+e+'"><path d="M12 1.800l3.100 6.500 7.100.900-5.200 4.900 1.300 7.100L12 17.700l-6.300 3.500 1.300-7.100L1.800 9.200l7.100-.900z" fill="'+(n?"#FFC83D":"rgba(140,165,150,.45)")+'"/></svg>',ep=n=>[1,2,4].map(e=>mh(n&e)).join(""),ng=n=>n.tuto?h("Tutorial"):n.diario?h("Desafío del día"):n.num?zi[n.num-1].nombre:xn[n.amb].nombre,vh=n=>{let e=n.meta||{t:"corazon"};return Qd[e.t].nombre.replace("{v}",e.v).replace("{m}",pi(e.v)).replace("{j}",e.t==="jefe"?Oi[n.jefe].nombre:"")},Tb=n=>ef(n).map(e=>({ganar:h("Ganar"),jefe:h("Derrotar al jefe"),rapido:h("Ganar en menos de ")+pi(n.par),tierra:h("Terminar con ")+Wu(n)+h(" claros o más"),cuida:n.pierde===1?h("Perder 1 claro como mucho"):h("Perder ")+n.pierde+h(" claros como mucho")})[e]),tp=(n,e)=>'<div class="metas">'+Tb(n).map((t,i)=>"<div>"+mh(e&1<<i)+"<span>"+t+"</span></div>").join("")+"</div>",Tr=()=>$o(en);jt=gi("equipo",null);jt=(Array.isArray(jt)?jt:Tr()).filter(n=>Tr().includes(n)).slice(0,is);_n=Math.min(Cr-1,en);var Hi=n=>n==="corazon"?h("Corazón"):Kt[n].nombre,J0={corazon:h("Corazón de Óxido"),flor:h("Pozo de Óxido"),nido:h("Criadero de Óxido"),espino:h("Garfio de Óxido")},wb={fuego:h("Se prende fuego un claro tuyo"),hielo:h("Se te va a congelar un claro"),rayo:h("Va a caer un rayo en un claro tuyo"),lava:h("Va a brotar lava en un claro tuyo"),veneno:h("Una nube tóxica va a un claro tuyo"),meteorito:h("Cae un meteorito en un claro tuyo")},$0={lluvia:h("Llueve: 40% más savia, tropa más lenta"),arena:h("Tormenta de arena: tropa lenta, espinos ciegos"),viento:h("Ráfagas: todos corren 70% más"),eclipse:h("Eclipse: poca savia, 70% más crías")},Cb={fuego:h("En llamas"),hielo:h("Congelado"),lava:h("Lava"),veneno:h("Nube tóxica")},Fb='<svg viewBox="0 0 24 28"><path d="M12 1c5 8 10 12 10 17a10 10 0 0 1-20 0C2 13 7 9 12 1z" fill="#E8A200"/></svg>',Js=n=>'<span class="precio">'+Fb+n+"</span>",ah={vida:[h("Vida"),'<path d="M12 21C5 15 2 12 2 8a5 5 0 0 1 10-2 5 5 0 0 1 10 2c0 4-3 7-10 13z" fill="#E0355F"/>'],ataque:[h("Ataque"),'<path d="M20 2l2 2-9 11-4-4zM7 12l5 5-2 1-2-2-4 5-2-2 5-4-2-2z" fill="#C2480F"/>'],defensa:[h("Defensa"),'<path d="M12 2l9 3v7c0 5-4 8-9 10-5-2-9-5-9-10V5z" fill="#2C6FB5"/>'],cura:[h("Curación"),'<path d="M9 3h6v6h6v6h-6v6H9v-6H3V9h6z" fill="#1F8A4C"/>']},gl=(n,e,t,i)=>{let s={...di(n,e)},r=i?di(n,e+1):null,a=o=>String(o).replace(".",Fr);t&&(s.vida=si(G,t));let l={vida:s.vida,ataque:s.ataque,defensa:Math.round(s.defensa*100),cura:s.cura};return'<div class="rasgos">'+Object.keys(ah).map(o=>{let c=o==="defensa"?l[o]+"%":a(l[o]),u=r?o==="defensa"?Math.round(r[o]*100)+"%":a(r[o]):"";return"<span"+(l[o]?"":' class="cero"')+' aria-label="'+ah[o][0]+" "+c+'"><svg viewBox="0 0 24 24">'+ah[o][1]+"</svg><b>"+(t&&o==="vida"?Math.ceil(Math.max(0,t.vida))+"/"+c:c)+"</b><small>"+ah[o][0]+"</small></span>"}).join("")+"</div>"},io=(n,e=1)=>Al(n+e,()=>ss[1][n](e),({espino:6.4,roble:6.8,catapulta:7.4,madre:8.2,diente:6.6,liana:7,carnivora:6.4,magma:6.4,helecho:6.4}[n]||5.6)*(1+(e-1)*.09),{catapulta:1.45,madre:1.6,espino:1.15,roble:1.15,diente:1.2,liana:1.2,carnivora:1.1,magma:1.05}[n]||.95);function Al(n,e,t=6.2,i=1.1){if(Of[n])return Of[n];typeof e=="function"&&(e=e());let s=Te.r,r=new Ds,a=new zn(32,1,.1,50),l=new Bt(e,Te.mat),o=192,c=document.createElement("canvas"),u=s.getPixelRatio();r.add(l,new hr("#fff","#8A78C0",2.1));let f=new dr("#FFF1D0",3);return f.position.set(-3,5,5),r.add(f),l.rotation.y=.5,a.position.set(0,i+1.4,t),a.lookAt(0,i,0),s.setPixelRatio(1),s.setSize(o,o,!1),s.setClearColor("#E4F3D4",1),s.render(r,a),c.width=c.height=o,c.getContext("2d").drawImage(s.domElement,0,0),s.setPixelRatio(u),s.setSize(Te.w,Te.h,!1),Of[n]=c.toDataURL()}var Zs=n=>G.nodos.findIndex(e=>e.d===1&&n(e)),oh=n=>G.nodos.findIndex(e=>e.d===n&&e.k==="corazon"),Rb=()=>{let n=-1,e=-1;return G.nodos.forEach((t,i)=>{if(t.d||!yr(G,1,i).length)return;let s=rl(G,1,i,sl(G,1,i));s>e&&(e=s,n=i)}),n},to=[{t:h("Claro"),d:h("Cada círculo del planeta es un claro. Los verdes son tuyos, los grises son salvajes y los naranjas son del Óxido."),h:h("Tocá el claro verde vacío que señala la flecha."),donde:()=>Zs(n=>!n.k),listo:()=>wt>=0&&G.nodos[wt].d===1&&!G.nodos[wt].k},{t:h("Savia"),d:h("La savia es tu moneda: con ella plantás y mejorás. Está arriba a la izquierda. La Flor solar te da más."),h:h("Plantá una Flor solar en un claro vacío."),da:40,donde:()=>Zs(n=>!n.k),listo:()=>Zs(n=>n.k==="flor")>=0},{t:h("Bichos"),d:h("Los bichos son tu tropa: defienden y atacan. El número de cada claro es cuántos hay. Nacen en los Nidos."),h:h("Plantá un Nido en el otro claro vacío."),da:60,donde:()=>Zs(n=>!n.k),listo:()=>Zs(n=>n.k==="nido")>=0},{t:h("Clases"),d:h("Hay seis clases de bichos: el blindado aguanta, el veloz llega antes, el taladro rompe muros. Cada Nido cría una."),h:h('Tocá el Nido, después "Cría bichos", y elegí otra clase.'),da:40,donde:()=>Zs(n=>n.k==="nido"),listo:()=>Zs(n=>n.cr>0)>=0},{t:h("Atacar"),d:h("Para crecer, tomá claros vecinos. El panel te dice antes si ganás, si está parejo o si perdés."),h:h("Tocá el claro gris que señala la flecha y atacalo."),da:0,donde:Rb,listo:()=>G.nodos.filter(n=>n.d===1).length>3},{t:h("Rasgos"),d:h("Cada planta tiene vida, ataque, defensa y curación. Al mejorarla suben. Si no te sirve más, vendela por la mitad."),h:h("Tocá la Flor solar para ver sus rasgos."),donde:()=>Zs(n=>n.k==="flor"),listo:()=>wt>=0&&G.nodos[wt].d===1&&G.nodos[wt].k==="flor"},{t:h("Etapa"),d:h("Evolucionar te pasa de etapa: tus bichos pegan y aguantan más, y se abren mejoras. Además elegís una mutación."),h:h('Tocá el botón amarillo "Evolucionar" de arriba.'),da:130,donde:()=>-1,listo:()=>G.era[1]>1},{t:h("Corazón"),d:h("Es tu planta principal: si cae, perdés. Podés rodearlo con un muro y sumarle torres que disparan."),h:h("Tocá tu Corazón y hacé un muro."),da:90,donde:()=>oh(1),listo:()=>G.nodos[oh(1)]&&G.nodos[oh(1)].mu>0},{t:h("Reunir"),d:h("Reunir junta en un claro los bichos libres de todos los demás. También podés mandar solo la mitad."),h:h('Tocá un claro tuyo de la frontera y usá "Reunir".'),donde:()=>Zs(n=>n.k!=="corazon"&&n.k),listo:()=>np},{t:h("Ganar"),d:h("Ganás cuando tomás el Corazón de Óxido. Avanzá claro por claro y llegá con mucha tropa."),h:h("Tomá el Corazón de Óxido. Ya podés jugar solo."),da:150,donde:()=>oh(2),listo:()=>!1}],$s=-1,np=!1;function wl(){np=!1,$s=-1,Qs(Es(Mf)),G.savia[1]=40,ig()}function ig(){$s++;let n=to[$s];n.da&&(G.savia[1]=Math.max(G.savia[1],n.da)),ft="evo",n.listo()&&(wt=-1),mi="",li(),oi(h('<p class="nota2">Tutorial, ')+($s+1)+h(" de ")+to.length+"</p><h2>"+n.t+"</h2><p>"+n.d+"</p><p><b>"+n.h+"</b></p>",[[h("Entendido"),()=>{Kn();let e=n.donde();e>=0&&Te.mirar(e)},"v"],[h("Salir del tutorial"),wn,"c"]])}function Ib(){if(!G||!G.pl.tuto||ft!=="jugar")return;let n=to[$s];if(n.listo()){Ke("toma"),ig();return}n.da&&(G.savia[1]=Math.max(G.savia[1],n.da*.999))}var Pb=[[h("Claro"),h("Cada círculo del planeta. Verde es tuyo, azul de tu aliado, gris salvaje y naranja del Óxido o de tu rival. En cada claro entra una planta.")],[h("Corazón"),h("La planta principal de cada bando. Quien pierde el suyo pierde la batalla. Siempre guarda una parte de su tropa.")],[h("Óxido"),h("Tu enemigo: oxida el planeta y maneja sus claros con la inteligencia del juego.")],[h("Savia"),h("La moneda. Sirve para plantar, mejorar, evolucionar y construir. El número verde es cuánta entra por segundo.")],[h("Bichos"),h("La tropa. El número de cada claro dice cuántos hay ahí. Defienden donde están y atacan los claros vecinos.")],[h("Clase de bicho"),()=>wi.map(n=>n.nombre+": "+n.corto+".").join(" ")+h(" La elegís en cada Nido, Corazón, Hongo nodriza y Árbol madre.")],[h("Vida"),h("Lo que resiste una planta cuando se quedó sin bichos que la defiendan.")],[h("Ataque"),h("Cuántos bichos por segundo le saca una planta a quien la sitia.")],[h("Defensa"),h("Cuánto menos daño recibe la planta y su tropa.")],[h("Curación"),h("Cuánta vida recupera por segundo. También ayuda a las plantas vecinas.")],[h("Nivel"),h("Lo que mejora una planta: de 1 a 3. Para subirlo hace falta savia y una etapa igual o mayor.")],[h("Etapa"),h("Lo que evoluciona tu bando: de 1 a 4. Mejora a todos tus bichos y abre niveles y clases nuevas.")],[h("Mutación"),h("La ventaja que elegís al evolucionar. Dura toda la batalla.")],[h("Muro"),h("Protege al Corazón: hay que romperlo antes de tocar a la tropa o a la planta. Se repara solo cuando nadie ataca.")],[h("Torres"),h("Le disparan a los enemigos que se acercan al Corazón.")],[h("Reunir"),h("Junta en un claro los bichos libres de los demás: todos o la mitad.")],[h("Vender"),h("Saca una planta y devuelve la mitad de lo que costó, con mejoras incluidas. El claro queda libre.")],[h("Plantas especiales"),h("Ganás una cada 4 mundos y llevás hasta 3 a cada batalla.")],[h("Objetivo"),h("Casi siempre es tomar el Corazón de Óxido. En algunos mundos es otro: tener cierta cantidad de claros, aguantar un tiempo, cuidar el claro dorado o ganar sin Nidos.")],[h("Estrellas"),h("Hay tres por mundo: ganar, hacerlo rápido y perder pocos claros. Podés juntarlas en intentos distintos.")],[h("Mejoras"),h("Lo que comprás con estrellas. Quedan para siempre, menos en las partidas de a dos.")],[h("Jefe"),h("Un gigante cada 10 mundos. Camina hacia tus claros y protege el Corazón de Óxido: se gana derrotándolo a él. La vida que pierde no la recupera.")],[h("Orden automática"),h("Un claro manda solo su tropa a otro, o todos los que crían mandan al que elijas. Los puntos claros muestran el camino.")],[h("Desafío del día"),h("Un mundo nuevo por día con una regla rara y tres plantas prestadas. Si ganás días seguidos, sube tu racha.")],[h("Ambiente"),h("Cambia cada 4 mundos y trae su peligro: rayos, lava, hielo, eclipses. El círculo rojo avisa dónde va a golpear.")]];function sg(){as(h("Cómo se juega"),n=>{n.append(Ge("p","nota",h("Una batalla corta que explica cada concepto a medida que lo usás. Es opcional y no cambia tu avance.")),Ot(h("Empezar el tutorial"),"bot f grande",wl),Ge("h3","",h("Conceptos")));let e=Ge("dl","conceptos");Pb.forEach(([t,i])=>e.append(Ge("dt","",t),Ge("dd","",typeof i=="function"?i():i))),n.append(e)})}function wn(){Mn&&Ka(),ft="menu",wt=-1,_e("modal").hidden=_e("hoja").hidden=!0,_e("juego").hidden=!0,_e("menu").hidden=!1;let n=_n<en;G=Es(_n),G.nodos.forEach((e,t)=>{if(!e.d&&t%3===0&&(e.d=n?1:2),n&&e.d===2&&(e.d=1,e.k&&(e.k="flor",e.n=1)),n&&e.d===1&&!e.k&&t%2){let i=[...Zr,...Tr()];e.k=i[t%i.length],e.n=1+t%2}}),Te.distMeta=51,Te.alza=.6,Te.cargar(G),Fl(),rg(),ip()}var uh=null;window.alVersion=n=>{uh=n,ft==="menu"&&ip()};function ip(){uh==="nueva"&&_e("hoja").hidden&&(uh=null,_e("carga").textContent=h("Actualizando Zarvia…"),_e("carga").hidden=!1,setTimeout(()=>Qn.aplicar(),500)),_e("bNueva").hidden=uh!=="instalar"}function rg(){let n=zi[_n],e=xn[n.amb],t=_n<=en;_e("pNom").textContent=n.num+". "+n.nombre,_e("pEst").innerHTML=t?ep(Hn[_n]):"",_e("pFra").textContent=t?n.meta.t==="corazon"?e.regla:vh(n)+".":h("Se abre al ganar el mundo ")+(n.num-1)+".",_e("jugar").textContent=t?_n<en?h("Volver a jugar"):h("A brotar"):h("Cerrado"),_e("jugar").classList.toggle("no",!t),_e("ant").classList.toggle("no",!_n),_e("sig").classList.toggle("no",_n===Cr-1),_e("seguir").hidden=!og(),_e("bMejoras").innerHTML=h("Mejoras")+(Lb()?'<span class="punto"></span>':""),_e("bDia").innerHTML=h("Desafío del día")+(Ut.ultimo===Sl()?"":'<span class="punto"></span>')}var Lb=()=>{let n=Hf();return bn.some(e=>e<3&&qo[e]<=n)};function ag(){if(_n>en)return Ke("no");let n=zi[_n],e=xn[n.amb];Ke("toque"),oi("<h2>"+n.num+". "+n.nombre+"</h2><p><b>"+vh(n)+".</b> "+(n.jefe>=0?Oi[n.jefe].corto+" ":"")+e.nombre+": "+e.regla.charAt(0).toLowerCase()+e.regla.slice(1)+"</p>"+tp(n,Hn[_n])+h('<p class="nota2">Podés juntar las estrellas en intentos distintos.</p>'),[[h("Jugar"),()=>Cl(null),"v"],[h("Cerrar"),()=>{_e("modal").hidden=!0},"c"]])}function og(){let n=gi("partida",null);return n&&n.v===2&&!n.fin&&n.modo==="solo"&&n.pl&&Array.isArray(n.nodos)&&n.nodos.length===n.pl.n&&Array.isArray(n.esc)&&Array.isArray(n.mut)&&n.mut.length===4&&xn[n.pl.amb]?n:null}var _h=()=>Date.now()%1e6+7;function Cl(n){Qs(n||Es(_n,{semilla:_h(),mazo:jt,mej:bn}))}function sp(n){let e=Xu(n||Sl());Qs(Es(e,{mazo:e.presta,mej:bn}))}function hh(){if(G.pl.tuto)return wl();if(G.pl.diario)return sp(G.pl.diario);G.pl.num?(_n=G.pl.num-1,Cl(null)):Qs(Es(Oa(G.pl.amb,Er),{semilla:_h(),mazo:jt,mej:bn}))}function Qs(n){G=n,ea=-1,no=[],G.pl.num&&(_n=G.pl.num-1),wt=-1,Za=0,vl=1,Qa=[],eo=0,_e("vel").textContent="x1",_e("vel").hidden=!!Wt,Ml=0,_e("aviso").className="",_e("hoja").hidden=!0,Te.cargar(G),Te.alza=3.1,Te.dist=64,Te.distMeta=39,ft="jugar",_e("menu").hidden=!0,_e("modal").hidden=!0,_e("juego").hidden=!1,_e("panel").hidden=_e("aviso").hidden=!1,mi="",li(),Fl()}function Fl(){Te.medir(innerWidth,innerHeight,100,ft==="menu"?_e("abajo").offsetHeight-20:_e("panel").offsetHeight+10);let n=_e("rotulos"),e=Math.min(2,devicePixelRatio||1);n.width=innerWidth*e,n.height=innerHeight*e}function oi(n,e){_e("caja").innerHTML=n;let t=document.createElement("div");t.style.cssText="display:flex;flex-direction:column;gap:8px",e.forEach(([i,s,r])=>{let a=document.createElement("button");a.className="bot "+(r||""),a.textContent=i,a.onclick=s,t.appendChild(a)}),_e("caja").appendChild(t),_e("modal").hidden=!1}function rp(){if(ft!=="jugar")return;ft="pausa";let n=[rs?h("Sonido: sí"):h("Sonido: no"),t=>{hg(),t.target.textContent=rs?h("Sonido: sí"):h("Sonido: no")},"c"],e=[h("Gráficos ")+lg[Wi],Db,"c"];if(Wt)return oi(h("<h2>Partida de a dos</h2><p>La batalla sigue mientras mirás esto.</p>"),[[h("Seguir"),Kn,"v"],n,e,[h("Abandonar la partida"),wn,"c"]]);G.pl.tuto||nn("partida",G),oi(h("<h2>Pausa</h2><p>")+(G.pl.num?h("Mundo ")+G.pl.num+", ":"")+ng(G.pl)+". "+pi(G.t)+h(" de batalla.</p>")+(G.pl.par?"<p><b>"+vh(G.pl)+".</b></p>"+(G.pl.num?tp(G.pl,Hn[G.pl.num-1]):""):""),[[h("Seguir"),Kn,"v"],n,e,[h("Empezar de nuevo"),hh,"c"],[h("Salir al menú"),wn,"c"]])}var Kn=()=>{_e("modal").hidden=!0,ft="jugar"},pi=n=>Math.floor(n/60)+":"+String(Math.floor(n%60)).padStart(2,"0"),Ja=["auto",2,1,0],lg={auto:h("automáticos"),2:h("altos"),1:h("medios"),0:h("bajos")},Wi=gi("graf","auto");Ja.includes(Wi)||(Wi="auto");var cg=()=>{if(Wi!=="auto")return Wi;let n=gi("grafAuto",null);return[0,1,2].includes(n)?n:/iPhone|iPad|iPod/.test(navigator.userAgent)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1?1:2};function Db(n){ug(Ja[(Ja.indexOf(Wi)+1)%Ja.length]),Ke("toque"),n.currentTarget.textContent=h("Gráficos ")+lg[Wi]}function ug(n){Wi=n,nn("graf",Wi),Wi==="auto"&&nn("grafAuto",null),Te.calidad(cg()),fh=dh=0,ft==="menu"&&Te.cargar(G)}function hg(){rs=!rs,nn("sonido",rs),!rs&&Vn?Vn.suspend():Ke("toque")}function dg(n){ft="fin",wt=-1,Te.temblor=1.4,Ke(n===1?"gana":"pierde"),ws(250);let e=G.pl.num,t=en,i=G.modo==="solo",s=i?tf(G):0,r=i?bg():null;i&&nn("partida",null);let a=null,l=0;n===1&&e&&(l=bl(s&~Hn[e-1]),Hn[e-1]|=s,nn("estrellas",Hn));let o=!1;if(n===1&&G.pl.diario&&G.pl.diario>Ut.ultimo){let u=new Date(G.pl.diario+"T12:00:00");u.setDate(u.getDate()-1);let f=u.getFullYear()+"-"+String(u.getMonth()+1).padStart(2,"0")+"-"+String(u.getDate()).padStart(2,"0");o=!0,Ut={n:Ut.n+1,racha:Ut.ultimo===f?Ut.racha+1:1,mejor:0,ultimo:G.pl.diario,m0:Ut.mejor},Ut.mejor=Math.max(Ut.m0,Ut.racha),delete Ut.m0,nn("desafio",Ut)}n===1&&(G.nodos.forEach((u,f)=>{u.d!==1&&u.d!==3&&(u.d=G.modo==="coop"&&f%2?3:1,u.k=null,u.n=0),u.fx=u.ax=null}),e&&e>en&&(en=e,nn("mundo",en),a=Tr().find(u=>!$o(t).includes(u)),a&&jt.length<is&&(jt.push(a),nn("equipo",jt)))),G.esc=[],G.cl.on=null,_e("panel").hidden=_e("aviso").hidden=_e("modal").hidden=!0,_e("panel").hidden=_e("aviso").hidden=!0;let c=G;setTimeout(()=>{if(G!==c||ft!=="fin")return;if(!i)return Jb(n);if(G.pl.tuto)return oi(n===1?h('<h2>Ya sabés jugar</h2><p>Terminaste el tutorial. Los conceptos quedan en "Cómo se juega".</p>'):h("<h2>Tu Corazón se oxidó</h2><p>Pasa. Probá de nuevo o andá directo al primer mundo.</p>"),[...n===1?[]:[[h("Repetir el tutorial"),wl,"v"]],[h("Ir a los mundos"),wn,n===1?"v":"c"]]);let u=[h("Ver el resumen"),()=>Ag(r),"c"],f=n===1?"":Sg(r);if(G.pl.diario)return oi(n===1?h("<h2>Desafío ganado</h2><p>")+pi(G.t)+h(" de batalla.")+(o?h(" Sumaste una estrella. Racha: ")+(Ut.racha===1?h("1 día"):Ut.racha+h(" días"))+".":"")+h(" Mañana hay otro.</p>"):h("<h2>Tu Corazón se oxidó</h2><p>Aguantaste ")+pi(G.t)+". "+f+h(" Podés probar de nuevo las veces que quieras.</p>"),[...n===1?[[h("Salir al menú"),wn,"v"],u]:[[h("Otra vez"),hh,"v"],u,[h("Salir al menú"),wn,"c"]]]);if(!e)return oi(n===1?h("<h2>Ganaste</h2><p>")+pi(G.t)+h(" de batalla.</p>"):h("<h2>Tu Corazón se oxidó</h2><p>Aguantaste ")+pi(G.t)+". "+f+"</p>",[[h("Otra vez"),hh,"v"],u,[h("Salir al menú"),wn,"c"]]);if(n!==1)return oi(h("<h2>Tu Corazón se oxidó</h2><p>Aguantaste ")+pi(G.t)+". "+f+"</p>",[[h("Otra vez"),hh,"v"],u,...Tr().length?[[h("Cambiar mis plantas"),()=>{wn(),xh()},"c"]]:[],[h("Salir al menú"),wn,"c"]]);let d=e===Cr,g=!d&&zi[e].amb!==G.pl.amb?xn[zi[e].amb]:null,m=[d?h("Volver al menú"):h("Mundo ")+(e+1),()=>{d?wn():(_n=e,Cl(null))},"v"];oi("<h2>"+(d?h("El Óxido se terminó"):ng(G.pl)+h(" volvió a brotar"))+'</h2><div class="grandes">'+ep(s)+h("</div><p>Ganaste en ")+pi(G.t)+"."+(l?l===1?h(" Una estrella nueva."):" "+l+h(" estrellas nuevas."):"")+(d?h(" Completaste los 50 mundos."):"")+(g?h(" Ahora viene ")+g.nombre+": "+g.regla.charAt(0).toLowerCase()+g.regla.slice(1):"")+"</p>"+(s<7?tp(G.pl,Hn[e-1]):"")+(a?'<div class="premio"><img alt="" src="'+io(a,2)+h('"><div><b>Planta nueva: ')+Hi(a)+"</b><span>"+gh(Kt[a].dato(1))+h(".</span><span>Plantarla cuesta ")+Js(Kt[a].costo)+"</span></div></div>":""),[m,u,...a&&!jt.includes(a)?[[h("Elegir qué plantas llevo"),()=>{wn(),xh()},"c"]]:[],...d?[]:[[h("Salir al menú"),wn,"c"]]])},3400)}var gh=n=>n.charAt(0).toUpperCase()+n.slice(1),Nb=()=>({fuego:h("Cuando un claro titila en rojo, sacá la tropa: se está por prender."),hielo:h("No dejes toda la tropa en un solo claro: si se congela, no sale."),rayo:h("Repartí la tropa: un rayo mata la mitad de la que encuentre."),arena:h("Atacá entre una tormenta de arena y la siguiente."),lava:h("Corré la tropa apenas veas el aviso de lava."),esporas:h("Repartí los nidos: la nube tóxica frena las crías."),meteoritos:h("Tenés 5 segundos para vaciar el claro donde va a caer."),viento:h("Aprovechá la ráfaga para atacar lejos y volver."),cristal:h("Los espinos llegan más lejos: poné uno cerca de cada frontera."),eclipse:h("Juntá savia antes del eclipse y criá tropa mientras dura."),origen:h("Repartí la tropa y guardá savia para el eclipse.")})[xn[G.pl.amb].id]||h("Plantá espinos en la frontera y no dejes claros sin tropa.");function fg(){let n=G.era[1];if(ft!=="jugar")return;if(n>=4)return Cn(h("Ya estás en la última etapa."));if(G.savia[1]<As[n])return Cn(h("Te faltan ")+Math.ceil(As[n]-G.savia[1])+h(" de savia para evolucionar."));ft="evo";let e=za[n+1];_e("caja").innerHTML=h("<h2>Etapa ")+(n+1)+h("</h2><p>Todos tus bichos pegan y aguantan más")+(n<3?h(", y tus plantas pueden subir a nivel ")+(n+1):"")+h(". Cuesta ")+Js(As[n])+h('. Elegí una mutación:</p><div class="fila"></div><button class="bot c">Ahora no</button>');let t=_e("caja").querySelector(".fila");e.forEach(([i,s,r])=>{let a=document.createElement("button"),l=[...G.mut[1],i],o=i==="espinas"?Al("espino3",ss[1].espino(3),7.4,1.4):Al("b"+(n+1)+l.join(),cl(n+1,l),i==="titanes"?2.5:3,.42);a.className="carta",a.innerHTML='<img alt="" src="'+o+'">'+s+"<small>"+r+"</small>",a.onclick=()=>{Ri("evolucionar",i)&&(Wt==="anfitrion"&&Qa.push({e:"evoluciona",d:1}),Kn(),ap(1),mi="",li())},t.appendChild(a)}),_e("caja").querySelector(".bot").onclick=Kn,_e("modal").hidden=!1,Ke("toque")}function ap(n){G.nodos.forEach((e,t)=>{e.d===n&&e.k&&(Te.rebote(t),Te.chispas(e.p,n===1?["#FFF2A8","#B9F27C","#FF9BD2"]:br[n],e.k==="corazon"?50:9,1.3,2),e.k==="corazon"&&(Te.onda(e.p,n===1?"#FFF2A8":br[n][0],6),n===1&&Te.mirar(t)))}),n===1?(Te.temblor=.7,Ke("evo"),ws(80)):(Cn(Ub(n)+h(" evolucionó a la etapa ")+G.era[n]+".",n===2),Ke(n===2?"mal":"toma"))}var Ub=n=>n===3?h("Tu aliado"):G.modo==="duelo"?h("Tu rival"):h("El Óxido");function Ri(n,e,t){let i=Zu(G,1,[n,e,t]);return i&&n==="reunir"&&(np=!0),i&&Wt==="invitado"&&(tg=performance.now(),Mn.seguro({k:"o",n:++Qf,o:[n,e,t??null]})),i}function Cn(n,e,t=-1){_e("aviso").textContent=n,_e("aviso").className=e?"mal":"",Ml=3.6,_l=t}function Bb(){if(G.pl.tuto)return $s>=0?to[$s].h:"";let n=e=>G.nodos.some(t=>t.d===1&&t.k===e);return G.cl.on&&$0[G.cl.on]?$0[G.cl.on]:G.modo==="coop"&&G.t<12?h("Los azules son de tu aliado. Si cae cualquiera de los dos Corazones, pierden."):G.modo==="duelo"&&G.t<12?h("Tomá el Corazón de tu rival antes de que tome el tuyo."):G.t<10&&G.pl.meta&&G.pl.meta.t!=="corazon"?vh(G.pl)+".":G.pl.diario&&G.t<18?Ko[G.pl.regla].dato:G.pl.num!==1?G.t<(G.pl.meta&&G.pl.meta.t!=="corazon"?18:9)?xn[G.pl.amb].regla:"":n("flor")?n("nido")?G.nodos.filter(e=>e.d===1).length<4?h("Tocá un claro vecino y atacalo cuando diga que ganás."):G.era[1]<2?h("Juntá ")+As[1]+h(" de savia y tocá Evolucionar."):G.t<200?h("Buscá el Corazón de Óxido y tomalo."):"":h("Bien. Ahora un Nido, que cría bichos."):h("Tocá un claro verde vacío y plantá una Flor solar.")}var K0=0;function li(){if(!G||ft==="fin"||_e("juego").hidden)return;let n=G.era[1],e=As[n];_e("sav").textContent=Math.floor(G.savia[1]),_e("ren").textContent="+"+il(G,1).toFixed(1).replace(".",Fr),_e("evo").style.setProperty("--p",n<4?Math.min(1,G.savia[1]/e):1),_e("evo").classList.toggle("lista",n<4&&G.savia[1]>=e),_e("evoT").textContent=n<4?G.savia[1]>=e?h("Evolucionar"):h("Etapa ")+n+": "+Math.floor(G.savia[1])+"/"+e:h("Etapa 4");let t=_e("estadoRed");if(Wt){let i=Mn.silencio>4?"corte":Mn.directo?"directo":"servidor";t.hidden=i!=="corte",i==="corte"&&(t.textContent=h("Se cortó con ")+(G.modo==="coop"?h("tu aliado"):h("tu rival"))+h(". Esperando ")+Math.max(0,Math.ceil(25-Mn.silencio))+" s…")}else t.hidden=!0;{let i=G.nodos.find(s=>s.d===1&&s.k==="corazon");if(i){let s=i.vida/si(G,i);s<.5&&K0>=.5&&(Cn(h("¡Tu Corazón va por la mitad de vida!"),!0,G.nodos.indexOf(i)),Ke("alerta")),K0=s}}if(Ob(),Ml<=0){let i=Bb();_e("aviso").textContent=i,_e("aviso").className="",_e("aviso").hidden=!i,_l=-1}else _e("aviso").hidden=!1;kb()}function Ob(){let n=_e("metaHud"),e=G.pl.meta,t=G.jefe,i=e&&e.t;if(n.hidden=!i||i==="corazon"||i==="sinnido",n.hidden)return;let s="",r=0,a=G.nodos.filter(l=>l.d===1).length;n.className=i==="rescate"?"oro":"",i==="jefe"?(s=Oi[t.c].nombre+" "+Math.ceil(t.n)+"/"+t.max,r=t.n/t.max):i==="conquista"?(s=h("Tus claros: ")+a+h(" de ")+e.v,r=a/e.v):i==="aguante"?(s=h("Aguantá ")+pi(Math.max(0,e.v-G.t)),r=G.t/e.v):(s=G.mt?h("Aguantá el claro dorado: ")+Math.floor(G.mt)+h(" de ")+e.v+" s":h("Tomá el claro dorado"),r=G.mt/e.v),(i==="conquista"||i==="aguante")&&(n.className="oro"),n.lastChild.textContent=s,n.firstChild.style.setProperty("--p",Math.max(0,Math.min(1,r)))}var ea=-1,no=[],zb=n=>n.auto>=0?h("manda a otro claro"):h("ninguna");function Wf(){if(ft!=="jugar"||wt<0)return;let n=wt,e=G.nodos[n],t=vr(e.k)||nl(G,e)>0,i=G.nodos.filter(s=>s.d===1&&s.auto===n).length;ft="evo",Ke("toque"),oi(h("<h2>Orden automática</h2><p>La tropa que se junta en un claro sale sola hacia otro, sin que la toques. Dura hasta que la quites o pierdas el destino.")+(i?h(" Ahora ")+(i===1?h("1 claro manda"):i+h(" claros mandan"))+h(" acá."):"")+"</p>",[...t?[[e.auto>=0?h("Cambiar adónde manda este claro"):h("Que este claro mande a otro"),()=>{Kn(),ea=n,li()},"v"]]:[],[h("Que todos los que crían manden acá"),()=>{Kn();let s=Ri("todos",n);Cn(s?(s===1?h("1 claro va a mandar"):s+h(" claros van a mandar"))+h(" su tropa acá."):h("Todavía no tenés otros claros que críen.")),Ke(s?"marcha":"no"),ta(),mi="",li()},t?"c":"v"],...e.auto>=0?[[h("Quitar la orden de este claro"),()=>{Kn(),Ri("auto",n,-1),ta(),mi="",li()},"c"]]:[],...G.nodos.some(s=>s.d===1&&s.auto>=0)?[[h("Quitar todas las órdenes"),()=>{Kn(),G.nodos.forEach((s,r)=>{s.d===1&&s.auto>=0&&Ri("auto",r,-1)}),ta(),mi="",li()},"c"]]:[],[h("Cerrar"),Kn,"c"]])}function ta(){no=[],!(!G||ft==="menu")&&G.nodos.forEach((n,e)=>{if(n.d!==1||!(n.auto>=0))return;let t=Ga(G,1,e,n.auto);t&&no.push(t)})}function Ot(n,e,t,i){let s=document.createElement("button");return s.className=e+(i?" no":""),s.innerHTML=n,s.onclick=t,s}var Xf=n=>er?{comun:"basic",blindado:"armored",veloz:"fast",escupidor:"spitters",taladro:"drillers",sanador:"healers"}[n.id]:{comun:"comunes",veloz:"veloces"}[n.id]||n.nombre.toLowerCase()+(/[rn]$/.test(n.nombre)?"es":"s"),qa=n=>{let e=n.map((t,i)=>[t,i]).filter(t=>t[0]>.05).sort((t,i)=>i[0]-t[0]);return e.length===1?e[0][1]?Xf(wi[e[0][1]]):"":e.slice(0,3).map(([t,i])=>Math.round(t*100)+"% "+Xf(wi[i])).join(", ")},Kr=-1;function kb(){let n=_e("panel"),e=wt>=0?G.nodos[wt]:null,t=G.savia[1],i,s,r=e?G.nodos.reduce((m,b,x)=>m+(b.d===1&&x!==wt?Jr(G,b):0),0):0,a=e&&(e.ax?h("Aviso: ")+{fuego:h("Fuego"),hielo:h("Hielo"),rayo:h("Rayo"),lava:h("Lava"),veneno:h("Nube tóxica"),meteorito:h("Meteorito")}[e.ax]:Cb[e.fx]),l=m=>m+(m===1?h(" bicho"):h(" bichos")),o=()=>Ot(Kr===wt?h("¿Seguro? <b>+")+Jo(e)+"</b>":h("Vender ")+Js("+"+Jo(e)),"bot "+(Kr===wt?"f":"c"),()=>{if(Kr!==wt){Kr=wt,mi="",li();return}Kr=-1;let m=Ri("vender",wt);m&&(Cn(h("Vendida por ")+m+h(" de savia. El claro quedó libre.")),Te.chispas(e.p,["#FFC83D","#FFF2A8"],20,1),Ke("planta"),mi="",li())}),c=()=>{let m=wi[e.cr];return Ot(h("Cría bichos<b>")+Xf(m)+"</b>","",pg)},u=(m,b)=>Ot(m,"bot c",()=>{let x=Ri("reunir",wt,b);Cn(x?h("Marchan ")+x+h(" bichos."):h("No hay bichos libres para mover.")),Ke(x?"marcha":"no")},!r),f=()=>[u(e.d===3?h("Mandar todos"):h("Reunir todos"),1),u(e.d===3?h("Mandar la mitad"):h("Reunir mitad"),.5)],d=()=>Ot(h("Orden automática<b>")+zb(e)+"</b>","",Wf),g=(...m)=>{let b=document.createElement("div");return b.className="duo",b.append(...m),b};if(ea>=0)i="eligiendo",s=()=>n.append(Sr(h("¿Adónde manda?"),""),ml(h("Tocá en el planeta uno de tus claros.")),$r(Ot(h("Cancelar"),"bot c",()=>{ea=-1,mi="",li()})));else if(!e)i="nada"+G.modo+(G.jefe?"j":""),s=()=>{n.append(Sr(h("Tocá un claro del planeta"),""),$r(Ot(h("Mi Corazón"),"bot c",()=>zf(1)),...G.modo==="coop"?[Ot(h("Aliado"),"bot c",()=>zf(3))]:[],G.jefe?Ot(h("Ver al jefe"),"bot c",()=>{let m=G.jefe.i;Rl(m),Te.mirar(m)}):Ot(G.modo==="coop"?h("Enemigo"):h("Corazón enemigo"),"bot c",()=>zf(2))))};else if(e.d===1){let m=e.k==="corazon"?G.era[1]:e.n,b=tl(G,1),x=e.k&&e.k!=="corazon"&&e.n<3?el(e):0,v=[...Zr,...G.mazo[1]].filter(I=>gr(G,1,I)),A=_r(G,wt);i=["mio",wt,e.auto,A,Kr,e.cr,e.mu,e.to,Math.ceil(e.mv),G.era[1],t>=Na,t>=(jr.costo[e.mu]||0),t>=(Xs.costo[e.to]||0),qa(e.mx),e.k,m,b,Math.floor(e.tr),Math.ceil(e.vida),r>0,t>=x,a,v.map(I=>t>=Kt[I].costo).join()].join(),s=()=>{let I=(A?h("¡Está el jefe! "):"")+(a?a+" · ":"")+l(Math.floor(e.tr))+(e.tr>=1&&qa(e.mx)?": "+qa(e.mx):"");if(e.k)if(e.k==="corazon")n.append(Sr(h("Corazón, etapa ")+m,I),xl(gl("corazon",m,e)),g(c(),d()),Gb(e),$r(...f()));else{let C=Kt[e.k].dato;if(n.append(Sr(Hi(e.k)+h(", nivel ")+e.n,I),xl(gl(e.k,e.n,e)),vr(e.k)?g(c(),d()):ml(gh(C(e.n))+"."),...vr(e.k)?[]:[g(d())]),e.n<3){let L=document.createElement("p"),T=di(e.k,e.n+1);L.className="prox",L.innerHTML=h("<b>Nivel ")+(e.n+1)+"</b> "+Js(x)+" "+C(e.n+1)+h(". Vida ")+T.vida+".",n.append(L)}n.append($r(...e.n>=3?[]:[e.n>=b?Ot(h("Falta evolucionar"),"bot c",fg):Ot(h("Subir ")+Js(x),"bot v",()=>{Ri("subir",wt)?(Te.rebote(wt),Te.chispas(e.p,["#FFF2A8","#B9F27C"],24,1.1,1.5),Ke("planta")):(Cn(h("Te falta savia.")),Ke("no"))},t<x)],...f(),o()))}else{let C=document.createElement("div");C.className="plantar"+(v.length>3?" seis":""),C.append(...v.map(L=>Ot('<img alt="" src="'+io(L)+'"><span>'+Hi(L)+"<small>"+Kt[L].corto+"</small>"+Js(Kt[L].costo)+"</span>","carta",()=>{Ri("construir",wt,L)?(Te.chispas(e.p,["#B9F27C","#FFF2A8"],18,1),Ke("planta"),ws(15)):(Cn(h("Te falta savia: ")+Hi(L)+h(" cuesta ")+Kt[L].costo+"."),Ke("no"))},t<Kt[L].costo))),n.append(Sr(h("Claro libre"),I),C,$r(...f(),Ot(h("Que vengan solos"),"bot c",Wf)))}}}else if(e.d===3)i=["ali",wt,e.k,e.n,Math.floor(e.tr),Math.ceil(e.vida),r>0,a].join(),s=()=>n.append(Sr(e.k?Hi(e.k)+h(" de tu aliado"):h("Claro de tu aliado"),(a?a+" · ":"")+l(Math.floor(e.tr))),...e.k?[xl(gl(e.k,Ss(G,e),e))]:[],ml(h("Podés cruzar por acá y mandarle bichos para defender.")),$r(...f()));else{let m=sl(G,1,wt,ja?.5:1),b=yr(G,1,wt).length,x=b?rl(G,1,wt,m):0,v=b?m<1?1:x>1.35?4:x>.8?3:2:0,A=G.modo==="duelo"||!J0[e.k];jf=_r(G,wt),pro=Va(G,1,wt),i=["otro",wt,jf?Math.ceil(G.jefe.n):0,pro,e.d,e.k,e.n,Math.ceil(e.tr),m,v,ja,a,Math.ceil(e.vida),Math.ceil(e.mv),e.to,qa(e.mx)].join(),s=()=>{var I;if(jf){let C=G.jefe,L=Oi[C.c];n.append(Sr(L.nombre,Math.ceil(C.n)+h(" de vida")),ml(L.corto+" "+[h("Está lejos: acercate tomando claros."),h("No tenés bichos libres al lado."),h("Con ")+m+h(" bichos no alcanza, pero la vida que le saques no la recupera."),h("Con ")+m+h(" bichos está parejo."),h("Con ")+m+h(" bichos lo derrotás.")][v]))}else n.append(Sr(e.d===2?e.k?A?Hi(e.k)+(G.modo==="duelo"?h(" rival"):h(" de Óxido")):J0[e.k]:G.modo==="duelo"?h("Claro rival"):h("Claro oxidado"):h("Claro salvaje"),(a?a+" · ":"")+Math.ceil(e.tr)+h(" defienden")+(qa(e.mx)?": "+qa(e.mx):"")),...e.d===2&&e.k?[xl(gl(e.k,Ss(G,e),e))]:[],ml(pro?h("El jefe protege este Corazón. Derrotalo a él para ganar."):[h("Está lejos: primero tomá un claro vecino."),h("No tenés bichos libres al lado."),h("Con ")+m+h(" bichos perdés."),h("Con ")+m+h(" bichos está parejo."),h("Con ")+m+h(" bichos ganás.")][v]+(e.mu?h(" Tiene un muro de ")+Math.ceil(e.mv)+h(": los taladros lo rompen el triple de rápido."):"")+(e.d===2&&e.k&&A?" "+gh(((I=Kt[e.k])==null?void 0:I.dato(e.n))||"")+".":"")));b&&!pro&&n.append($r(Ot(h("Atacar con ")+m,"bot f",()=>{Ri("atacar",wt,ja?.5:1)?(Cn(h("¡Al ataque!")),Ke("marcha"),ws(20)):Ke("no")},m<1),Ot(ja?h("Va la mitad"):h("Van todos"),"bot c",()=>{ja=!ja,Ke("toque")})))}}if(i!==mi){let m=n.offsetHeight;mi=i,n.textContent="",s(),Math.abs(n.offsetHeight-m)>4&&Fl()}}function Gb(n){let e=G.savia[1],t=document.createElement("div");t.className="obras";let i=(s,r,a,l,o,c)=>{let u=a.costo[r],f=Ot("<b>"+s+(r?" "+r:"")+"</b><small>"+(r?c:l)+"</small>"+(r<3?"<span>"+(r?h("Mejorar "):h("Hacer "))+Js(u)+"</span>":h("<span>Al máximo</span>")),"obra",()=>{r>=3||(Ri(o,wt)?(Te.rebote(wt),Te.onda(n.p,"#FFF2A8",3),Ke("planta"),ws(30),mi="",li()):(Cn(h("Te falta savia: cuesta ")+u+"."),Ke("no")))},r<3&&e<u);t.append(f)};return i(h("Muro"),n.mu,jr,h("Protege al Corazón y su tropa"),"muro",h("Resiste ")+Math.ceil(n.mv)+"/"+qr(n)),i(h("Torres"),n.to,Xs,h("Disparan al que se acerca"),"torre",h("Sacan ")+String(Xs.pega[n.to-1]).replace(".",Fr)+h(" por segundo")),t}var Vb=n=>Al("cl"+n+G.era[1]+G.mut[1].join(),()=>Ha(G.era[1],G.mut[1],n),2.5,.5);function pg(){if(ft!=="jugar")return;ft="evo";let n=wt,e=G.nodos[n];_e("caja").innerHTML=h("<h2>¿Qué bichos cría?</h2><p>Cambiar cuesta ")+Js(Na)+h('. Los que ya nacieron no cambian.</p><div class="clases"></div><button class="bot c">Cerrar</button>');let t=_e("caja").querySelector(".clases");wi.forEach((i,s)=>{let r=i.era>G.era[1],a=Ot('<img alt="" src="'+Vb(s)+'"><b>'+i.nombre+"</b><small>"+(r?h("Se abre en la etapa ")+i.era:i.corto)+"</small>","carta"+(e.cr===s?" puesta":""),()=>{if(r){Ke("no");return}if(e.cr===s)return Kn();Ri("clase",n,s)?(Ke("planta"),Kn(),mi="",li()):(Ke("no"),a.querySelector("small").textContent=h("Te falta savia"))},r);t.append(a)}),_e("caja").querySelector(".bot").onclick=Kn,_e("modal").hidden=!1,Ke("toque")}var Sr=(n,e)=>{let t=document.createElement("div");t.className="cab";let i=document.createElement("h2"),s=document.createElement("p");return i.textContent=n,s.textContent=e,t.append(i,s),t},ml=n=>{let e=document.createElement("p");return e.textContent=n,e},xl=n=>{let e=document.createElement("div");return e.innerHTML=n,e.firstChild},$r=(...n)=>{let e=document.createElement("div");return e.className="fila",e.append(...n),e},zf=n=>{let e=G.nodos.findIndex(t=>t.d===n&&t.k==="corazon");Rl(e),Te.mirar(e)};function Rl(n){if(ea>=0){let e=ea;if(n===e||n>=0&&G.nodos[n].d!==1&&G.nodos[n].d!==3){Cn(h("Elegí otro de tus claros.")),Ke("no");return}ea=-1,mi="",n>=0&&Ri("auto",e,n)&&(Cn(h("Listo: ese claro manda solo su tropa.")),Ke("marcha"),ta(),n=e)}if(wt=n,Kr=-1,n>=0&&Ke("toque"),li(),n>=0){let e=Te.proyectar(G.nodos[n].p,.5);(!e||e.x<innerWidth*.14||e.x>innerWidth*.86||e.y>_e("panel").getBoundingClientRect().top-40||e.y<130)&&Te.mirar(n)}}function yl(n){for(let e of n){if(e.e==="captura"){let t=G.nodos[e.i].p,i=e.d===1;Te.onda(t,br[e.d][0],3.4),Te.chispas(t,i?["#B9F27C","#FF9BD2","#FFF2A8"]:br[e.d],34,1.3),i?(Ke("toma"),ws(35),Te.temblor=Math.max(Te.temblor,.3)):e.antes===1&&(Cn(h("Perdiste un claro. Tocá para verlo."),!0,e.i),Ke("mal"),ws(90))}if(e.e==="sitio"&&e.d===2&&e.contra===1&&(Cn(G.nodos[e.i].k?h("¡Atacan tu ")+Hi(G.nodos[e.i].k)+h("! Tocá para verlo."):h("¡Te atacan! Tocá para verlo."),!0,e.i),Ke("alerta")),e.e==="sitio"&&e.d===2&&e.contra===3&&G.nodos[e.i].k==="corazon"&&(Cn(h("¡Atacan el Corazón de tu aliado!"),!0,e.i),Ke("alerta")),(e.e==="tiro"||e.e==="mordida"||e.e==="lanza")&&(Te.tiro(G.nodos[e.i].p,e.a,e.e==="mordida"?"#FF5E8E":e.d===1?e.e==="lanza"?"#FFF2A8":"#E9A6FF":br[e.d][0]),Ke(e.e==="tiro"?"tiro":"lanza"),e.e==="mordida"&&Te.rebote(e.i)),e.e==="bum"&&(Te.chispas(G.nodos[e.i].p,["#FFE45C","#FF7A33","#FFFFFF"],50,1.7),Te.onda(G.nodos[e.i].p,"#FFC83D",5),Te.temblor=Math.max(Te.temblor,.7),Ke("trueno")),e.e==="aviso"&&e.d===1&&(Cn(wb[Ai[e.x]]+h(". Tocá para verlo."),!0,e.i),Ke("alerta")),e.e==="golpe"){let t=Ai[e.x];Te.golpe(t,G.nodos[e.i].p),(t==="rayo"||t==="meteorito")&&Ke("trueno"),e.d===1&&ws(60)}if(e.e==="muro"){let t=G.nodos[e.i].p;Te.chispas(t,["#C9D4E8","#8A93A8","#FFE0A0"],40,1.4),Te.temblor=Math.max(Te.temblor,.6),Ke("trueno"),e.d===1&&Cn(h("¡Rompieron tu muro!"),!0,e.i)}if(e.e==="sinauto"&&e.d===1&&(Cn(h("Se cortó una orden automática: perdiste el destino."),!0,e.i),ta()),e.e==="jefe"){Te.saltaJefe();let t=G.nodos[e.i].p;Te.onda(t,["#FF8A2B","#FFD45E","#C98A5E","#9AE4FF"][e.x],6),Te.chispas(t,["#FF8A2B","#FFD45E","#FFFFFF"],40,1.5),Te.temblor=Math.max(Te.temblor,.6),Ke("trueno"),Cn([h("¡El jefe pisó fuerte!"),h("¡El jefe mandó bichos nuevos!"),h("¡El jefe salió de abajo de la tierra! Tocá para verlo."),h("¡El jefe congeló claros tuyos! Tocá para verlos.")][e.x],!0,e.i)}e.e==="pisa"&&(Te.temblor=Math.max(Te.temblor,.35),Te.chispas(G.nodos[e.i].p,["#C2480F","#6B4A3A"],18,1),e.d===1&&(Cn(h("¡El jefe llegó a un claro tuyo! Tocá para verlo."),!0,e.i),Ke("alerta"),ws(80))),e.e==="cae"&&(Te.chispas(e.p,["#FFE45C","#FF7A33","#FFFFFF","#B9F27C"],120,2.4),Te.onda(e.p,"#FFF2A8",8),Te.temblor=1.4,Ke("trueno")),e.e==="clima"&&Ke(e.on?"alerta":"toque"),e.e==="baja"&&e.p&&Te.chispas(e.p,br[e.d],8,.9),e.e==="evoluciona"&&ap(e.d),e.e==="fin"&&dg(e.d)}}function Hb(){let n=_e("rotulos"),e=Math.min(2,devicePixelRatio||1),t=n.getContext("2d");if(t.setTransform(e,0,0,e,0,0),t.clearRect(0,0,innerWidth,innerHeight),ft==="menu"||ft==="fin")return;let i=["#FFFFFF","#C9F77F","#FF8A4A","#9ADBFF"],s=(r,a,l,o,c)=>{t.font="800 "+c+"px Baloo,sans-serif";let u=Math.max(c*1.55,t.measureText(l).width+c*.9),f=c*1.4;t.fillStyle="rgba(18,59,58,.9)",t.beginPath(),t.arc(r-u/2+f/2,a,f/2,Math.PI/2,Math.PI*1.5),t.arc(r+u/2-f/2,a,f/2,-Math.PI/2,Math.PI/2),t.fill(),t.fillStyle=o,t.textAlign="center",t.textBaseline="middle",t.fillText(l,r,a+c*.08)};G.nodos.forEach((r,a)=>{let l=Te.proyectar(r.p,.3);if(!l)return;let o=r.d?Math.floor(r.tr):Math.ceil(r.tr);if(G.cl.on==="arena"&&r.d!==1&&r.d!==3)return t.globalAlpha=Math.min(1,(l.v-.12)*5),s(l.x,l.y+1230/Te.dist*innerWidth/412,"?",i[r.d],16);let c=r.d===1&&!r.k;o<1&&r.d&&!c||(t.globalAlpha=Math.min(1,(l.v-.12)*5),s(l.x,l.y+1230/Te.dist*innerWidth/412,o<1?"+":String(o),o<1?"#FFC83D":i[r.d],wt===a||o<1?20:16))}),G.nodos.forEach((r,a)=>{if(!r.k||!r.d)return;let l=si(G,r),o=r.k==="corazon";if(!o&&r.vida>l-.6)return;let c=Te.proyectar(r.p,.3);if(!c)return;let u=41/Te.dist*innerWidth/412,f=(o?62:40)*u,d=c.y+(o?48:46)*u,g=Math.max(0,Math.min(1,r.vida/l));t.globalAlpha=Math.min(1,(c.v-.12)*5);let m=(b,x,v)=>{t.fillStyle=v,t.beginPath(),t.arc(c.x-f/2,d,x,Math.PI/2,Math.PI*1.5),t.arc(c.x-f/2+b,d,x,-Math.PI/2,Math.PI/2),t.fill()};m(f,5,"rgba(18,59,58,.92)"),r.mu&&r.mv>0&&(t.fillStyle="#E4EAF5",t.fillRect(c.x-f/2,d+7,f*r.mv/qr(r),3.5)),g>0&&m(f*g,3,g<.35?"#FF4D5E":["","#8BF07A","#FFA04A","#7CC8FF"][r.d])});for(let r of no){let a=r.length-1;for(let l=0;l<a;l++){let o=G.nodos[r[l]].p,c=G.nodos[r[l+1]].p;for(let u=0;u<6;u++){let f=(u+Te.t*1.2%1)/6,d=[0,1,2].map(b=>o[b]*(1-f)+c[b]*f),g=Math.hypot(...d),m=Te.proyectar(d.map(b=>b/g),.5);m&&(t.globalAlpha=Math.min(.95,(m.v-.12)*5),t.fillStyle="#FFF2A8",t.strokeStyle="rgba(18,59,58,.8)",t.lineWidth=1.5,t.beginPath(),t.arc(m.x,m.y,3.4*41/Te.dist*innerWidth/412,0,7),t.fill(),t.stroke())}}}if(G.oro>=0){let r=Te.proyectar(G.nodos[G.oro].p,1.7);r&&(t.globalAlpha=Math.min(1,(r.v-.12)*5),s(r.x,r.y,"★","#FFC83D",22))}if(G.jefe&&G.jefe.n>0){let r=Te.proyectar(G.jefe.pos,4.6);if(r){let a=G.jefe.n/G.jefe.max,l=84;t.globalAlpha=Math.min(1,(r.v-.12)*5);let o=(c,u,f)=>{t.lineCap="round",t.lineWidth=u,t.strokeStyle=f,t.beginPath(),t.moveTo(r.x-l/2,r.y),t.lineTo(r.x-l/2+c,r.y),t.stroke()};o(l,16,"rgba(18,59,58,.92)"),o(Math.max(.1,l*a),9,a<.35?"#FFC83D":"#FF5A2B")}}for(let r of G.esc){if(!r.pos)continue;let a=Te.proyectar(r.pos,1.5);a&&(t.globalAlpha=Math.min(1,(a.v-.12)*5),s(a.x,a.y-(r.sitio?34:6),String(Math.ceil(r.n)),i[r.d],15))}t.globalAlpha=1}var Ts=new Map,El=0,Yf=0,wr=_e("lienzo");wr.addEventListener("pointerdown",n=>{Ts.set(n.pointerId,[n.clientX,n.clientY]);try{wr.setPointerCapture(n.pointerId)}catch{}if(Ts.size===1)El=0,Te.dedo=!0,Te.vel=[0,0];else{El=99;let[e,t]=[...Ts.values()];Yf=Math.hypot(e[0]-t[0],e[1]-t[1])}});wr.addEventListener("pointermove",n=>{let e=Ts.get(n.pointerId);if(!e)return;let t=n.clientX-e[0],i=n.clientY-e[1];if(Ts.set(n.pointerId,[n.clientX,n.clientY]),Ts.size===1)El+=Math.hypot(t,i),El>8&&Te.arrastrar(t,i);else if(Ts.size===2){let[s,r]=[...Ts.values()],a=Math.hypot(s[0]-r[0],s[1]-r[1]);a>10&&(Te.distMeta=Math.max(28,Math.min(64,Te.distMeta*Yf/a))),Yf=a}});var mg=n=>{if(Ts.delete(n.pointerId)&&(Ts.size||(Te.dedo=!1),n.type==="pointerup"&&El<=8&&ft==="jugar")){let e=-1,t=52;G.nodos.forEach((i,s)=>{let r=Te.proyectar(i.p,.8);if(r){let a=Math.hypot(r.x-n.clientX,r.y-n.clientY);a<t&&(t=a,e=s)}}),Rl(e)}};wr.addEventListener("pointerup",mg);wr.addEventListener("pointercancel",mg);var Vn=null,qf=null,Q0={},lh=0,Tn=(n,e,t,i,s=0,r)=>{let a=Vn.createOscillator(),l=Vn.createGain(),o=Vn.currentTime+s;a.type=t,a.frequency.setValueAtTime(n,o),r&&a.frequency.exponentialRampToValueAtTime(r,o+e),l.gain.setValueAtTime(1e-4,o),l.gain.exponentialRampToValueAtTime(i,o+.012),l.gain.exponentialRampToValueAtTime(1e-4,o+e),a.connect(l),l.connect(qf),a.start(o),a.stop(o+e+.02)};function gg(){Vn||(Vn=new(window.AudioContext||window.webkitAudioContext),qf=Vn.createDynamicsCompressor(),qf.connect(Vn.destination)),Vn.state!=="running"&&Vn.resume()}function Ke(n){if(!rs||!Ks)return;let e=performance.now();if(!(e-(Q0[n]||0)<90)){Q0[n]=e;try{gg(),{toque:()=>Tn(520,.09,"sine",.16,0,700),planta:()=>{Tn(260,.18,"triangle",.22,0,520),Tn(780,.2,"sine",.14,.1)},marcha:()=>[0,.09,.18].forEach((t,i)=>Tn(170+i*45,.1,"triangle",.22,t)),toma:()=>[392,523,659].forEach((t,i)=>Tn(t,.24,"triangle",.18,i*.07)),evo:()=>[262,330,392,523,659,784].forEach((t,i)=>{Tn(t,.5,"triangle",.17,i*.08),Tn(t*2,.4,"sine",.07,i*.08+.04)}),lanza:()=>Tn(300,.3,"triangle",.16,0,760),trueno:()=>{Tn(95,.7,"sawtooth",.16,0,32),Tn(1400,.09,"square",.05,0,200)},tiro:()=>Tn(900,.12,"sine",.06,0,380),alerta:()=>{Tn(330,.16,"square",.06),Tn(262,.22,"square",.06,.17)},mal:()=>Tn(190,.45,"sawtooth",.1,0,70),no:()=>Tn(170,.12,"triangle",.14),gana:()=>[392,494,587,784,988,1175].forEach((t,i)=>{Tn(t,.6,"triangle",.18,i*.13),Tn(t/2,.6,"sine",.12,i*.13)}),pierde:()=>[330,277,220,165].forEach((t,i)=>Tn(t,.6,"triangle",.18,i*.22))}[n]()}catch{}}}var Wb=[0,3,5,7,10,12,15,17],kf=3;(function n(){if(!Ks)return;let e=430;try{if(rs&&Vn&&Vn.state==="running"&&!document.hidden&&G){let t=ft==="jugar"&&G.esc.some(s=>s.pelea);e=t?230:430,kf=Math.max(0,Math.min(7,kf+[-2,-1,-1,1,1,2][Math.floor(Math.random()*6)]));let i=196*Math.pow(2,G.pl.amb%5/8);Math.random()<.72&&Tn(i*Math.pow(2,Wb[kf]/12),.7,"sine",.055),lh%4===0&&Tn(i/2*(lh%16<8?1:1.122),t?.5:1.5,"triangle",.075),t&&lh%2&&Tn(72,.1,"sine",.16,0,42),lh++}}catch{}setTimeout(n,e)})();var ws=n=>{if(navigator.vibrate)try{navigator.vibrate(n)}catch{}},Zf=0,Tl=0,dh=0,fh=0,Gf=0;function xg(n){let e=ft==="jugar"||Wt&&(ft==="evo"||ft==="pausa"),t=Wt&&Mn.silencio>4;if(Wt&&e){if(Mn.silencio>25)return Dg();if(Wt==="invitado"&&Fi&&(Fi.a>=Qf||performance.now()-tg>1500)){let i=Fi;Fi=null;let s=G.fin,r=xf(G,i);if(r&&(yl(r.filter(a=>a.e!=="fin"&&!(a.e==="evoluciona"&&a.d===1))),G.fin&&!s)){yl([{e:"fin",d:G.fin}]);return}}}if(e&&!t){Za+=n*vl;let i=0;for(;Za>=.05&&i++<12;){Za-=.05;let s=pf(G,.05);if(Wt==="anfitrion"&&Qa.push(...s),yl(Wt==="invitado"?s.filter(r=>r.e==="tiro"||r.e==="baja"):s),ft==="fin")break}Za>.5&&(Za=0)}Wt==="anfitrion"&&(e||ft==="fin")&&!t&&(eo-=n,eo<=0&&!(ft==="fin"&&op)&&vg()),Ml>0&&(Ml-=n),Gf+=n,Gf>.15&&(Gf=0,ft==="jugar"&&((G.nodos.some(i=>i.auto>=0)||no.length)&&ta(),Te.apunta=-1,li(),Ib()),Te.guia(G&&G.pl.tuto&&ft==="jugar"?to[$s].donde():-1))}var op=!1;function vg(){let n=gf(G,Qa,ph);Qa=[],eo=Mn.directo?.13:.3,G.fin?(op=!0,Mn.seguro({k:"f",f:n})):Mn.enviar({k:"f",f:n})}function lp(n){if(!Ks)return;Tl=requestAnimationFrame(lp);let e=n-Zf;if(e<14)return;Zf=n;let t=Math.min(.06,e/1e3);xg(t),Te.cuadro(!Wt&&(ft==="pausa"||ft==="evo")?t*.25:t,wt,ft==="menu"||ft==="fin"),Hb(),e<400&&(fh++,e>36&&dh++,fh>=60&&(dh>32&&!window.sinAlivio&&Wi==="auto"&&Te.aliviar()&&nn("grafAuto",Te.nivel),fh=dh=0))}window.atras=()=>_e("hoja").hidden?ft==="menu"&&!_e("modal").hidden?(_e("modal").hidden=!0,!0):ft==="menu"||ft==="carga"?!1:(ft==="jugar"?rp():ft==="pausa"||ft==="evo"?Kn():wn(),!0):(up(),!0);window.pausarApp=()=>{Wt||(ft==="evo"&&Kn(),rp()),Vn&&Vn.state==="running"&&Vn.suspend()};document.addEventListener("visibilitychange",()=>{Ks&&(cancelAnimationFrame(Tl),document.hidden?window.pausarApp():(Zf=performance.now(),Tl=requestAnimationFrame(lp)))});document.addEventListener("contextmenu",n=>n.preventDefault());window.addEventListener("resize",()=>{Te&&Ks&&Fl()});document.addEventListener("pointerdown",()=>{if(rs&&Ks)try{gg()}catch{}},!0);_e("ant").onclick=()=>{_n&&(_n--,Ke("toque"),wn())};_e("sig").onclick=()=>{_n<Cr-1&&(_n++,Ke("toque"),wn())};_e("jugar").onclick=()=>{_n<=en?Cl(null):Ke("no")};_e("seguir").onclick=()=>{let n=og();n&&Qs(yf(n))};_e("bAyuda").onclick=sg;_e("bNueva").onclick=()=>Qn.instalar();_e("bMapa").onclick=_g;_e("bPlantas").onclick=()=>xh();_e("bIA").onclick=Mg;_e("bDos").onclick=dp;_e("tarjeta").onclick=ag;_e("bMejoras").onclick=Eg;_e("bDia").onclick=Tg;_e("bAjustes").onclick=hp;_e("evo").onclick=fg;_e("pau").onclick=rp;_e("vel").onclick=()=>{vl=vl===1?2:1,_e("vel").textContent="x"+vl,Ke("toque")};_e("aviso").onclick=()=>{_l>=0&&(Te.mirar(_l),Rl(_l))};wr.addEventListener("webglcontextlost",n=>{Ks&&(n.preventDefault(),ft==="jugar"&&!Wt&&nn("partida",G),_e("carga").hidden=!1)});wr.addEventListener("webglcontextrestored",()=>{Ks&&Kf()});function Xb(){let n=new Ra({alpha:!0,antialias:!0,preserveDrawingBuffer:!0}),e=new Ds,t=new zn(28,1,.1,50),i=new Bt(Ha(2,["alas"]),Te.mat),s=new dr("#FFF1D0",3);return n.toneMapping=Vr,n.setSize(512,512,!1),s.position.set(-3,5,5),i.rotation.y=.35,e.add(i,s,new hr("#fff","#8A78C0",2)),t.position.set(0,1.1,3.4),t.lookAt(0,.56,0),n.render(e,t),n.domElement.toDataURL()}var Jf=null,cp="linear-gradient(rgba(18,40,58,.38),rgba(18,40,58,.38)),";function as(n,e,t){Jf=t||null,_e("hTit").textContent=n;let i=_e("hCuerpo");i.textContent="",_e("hoja").hidden=!1,i.scrollTop=0,e(i),Ke("toque")}function up(){let n=Jf;Jf=null,_e("hoja").hidden=!0,n&&n(),ft==="menu"&&(rg(),ip())}_e("hCerrar").onclick=up;var Ge=(n,e,t)=>{let i=document.createElement(n);return e&&(i.className=e),t!==void 0&&(i.innerHTML=t),i};function _g(){as(h("50 mundos"),n=>{let e=null;n.append(Ge("p","nota",h("Juntaste ")+Hn.reduce((t,i)=>t+bl(i),0)+h(" de 150 estrellas. En los mundos 10, 20, 30, 40 y 50 hay un jefe."))),xn.forEach((t,i)=>{let s=fl[i],r=zi.filter(c=>c.amb===i),a=Ge("section","zona");a.style.background=cp+s.cielo[1],a.append(Ge("h3","",t.nombre),Ge("p","",t.regla));let l=Ge("div","mundos");r.forEach(c=>{let u=c.num-1,f=Ot("<b>"+c.num+"</b>"+c.nombre+(u<=en?'<span class="est">'+ep(Hn[u])+"</span>":c.meta.t==="jefe"?h("<br>Jefe"):""),u<en?"hecho":u===en?"actual":"cerrado",()=>{if(u>en){Ke("no");return}_n=u,_e("hoja").hidden=!0,wn(),Ke("toque")});f.disabled=u>en,u===en&&(e=a),l.append(f)}),a.append(l);let o=Bi[i];o&&r.length===4&&a.append(Ge("p","gana",(en>=r[3].num?h("Ganaste: "):h("Premio: "))+Hi(o))),n.append(a)}),e&&setTimeout(()=>e.scrollIntoView({block:"center"}),0)})}function xh(n){as(h("Mis plantas"),e=>{let t=Ge("p","nota"),i=()=>{t.textContent=Tr().length?h("Llevás ")+jt.length+h(" de ")+is+h(" especiales a la batalla, además de las 3 básicas."):h("Ganás una planta nueva cada 4 mundos. Podés llevar hasta 3 a cada batalla.")};i(),e.append(t),Object.keys(Kt).forEach(s=>{let r=Kt[s],a=Zr.includes(s),l=Bi.indexOf(s),o=a||Tr().includes(s),c=Ge("article","planta"+(o?"":" falta")),u=Ge("img");u.alt="",u.src=io(s,o?2:1);let f=Ge("div");if(f.append(Ge("h3","",r.nombre),xl(gl(s,1)),Ge("table","",[1,2,3].map(d=>"<tr><th>"+(d===1?h("Plantar"):h("Nivel ")+d)+'</th><td class="pr">'+Js(Yu(s,d))+"</td><td>"+gh(r.dato(d))+h(". Vida ")+di(s,d).vida+"</td></tr>").join(""))),!o)f.append(Ge("p","gana",h("Se gana en el mundo ")+(l+1)*4));else if(!a){let d=Ot("","bot",()=>{if(jt.includes(s))jt=jt.filter(m=>m!==s);else if(jt.length>=is){t.textContent=h("Ya llevás ")+is+h(". Sacá una para sumar ")+r.nombre+".",_e("hCuerpo").scrollTop=0,Ke("no");return}else jt=[...jt,s];nn("equipo",jt),Ke("toque"),i(),g()}),g=()=>{let m=jt.includes(s);d.textContent=m?h("La llevás. Tocá para sacarla"):h("Llevar a la batalla"),d.className="bot "+(m?"v":"c")};g(),f.append(d)}c.append(u,f),e.append(c)})},n)}function yg(n){let e=Ge("div","ambs"),t=zi[Math.min(Cr-1,en)].amb;Ar>t&&(Ar=0);let i=Ge("p","nota");xn.forEach((r,a)=>{let l=Ot(r.nombre,"",()=>{Ar=a,s(),Ke("toque")});l.style.background=cp+fl[a].cielo[1],l.disabled=a>t,e.append(l)});let s=()=>{[...e.children].forEach((r,a)=>r.setAttribute("aria-pressed",a===Ar)),i.textContent=xn[Ar].regla};s(),n.append(Ge("h3","",h("Ambiente")),e,i),t<xn.length-1&&i.after(Ge("p","nota",h("Los demás se abren al avanzar en los mundos.")))}function $a(n,e,t,i,s){let r=Ge("div","fila");t.length>3&&(r.style.cssText="grid-auto-flow:row;grid-template-columns:1fr 1fr"),t.forEach((l,o)=>r.append(Ot(l,"bot c",()=>{s(o),a(o),Ke("toque")})));let a=l=>[...r.children].forEach((o,c)=>{o.className="bot "+(c===l?"v":"c"),o.setAttribute("aria-pressed",c===l)});a(i),n.append(Ge("h3","",e),r)}var Yb=n=>{Tr().length&&n.append(Ge("p","nota",h("Plantas especiales que llevás: ")+(jt.map(Hi).join(", ")||h("ninguna"))+"."))};function Mg(){as(h("Contra la IA"),n=>{n.append(Ge("p","nota",h("Una batalla suelta, sin internet. No cambia tu avance en los mundos."))),yg(n),$a(n,h("Dificultad"),Qo.map(e=>e[0]),Er,e=>{Er=e}),Yb(n),n.append(Ot(h("Jugar"),"bot f grande",()=>Qs(Es(Oa(Ar,Er),{semilla:_h(),mazo:jt,mej:bn}))))})}var Vf=n=>n.s/3+n.b+n.m*1.5;function bg(){let n=G.cta,e=Object.entries(n.pl).filter(([t,i])=>Vf(i)>=1).sort((t,i)=>Vf(i[1])-Vf(t[1]));return{t:G.t,c:n,pl:e,e1:G.era[1],e2:G.era[2],gano:G.fin===1}}function Sg(n){let e=n.c,t=Math.max(1,n.t),i=e.sa/t,s=e.cr/t;if(n.t>60){if(n.e2>n.e1)return h("El Óxido llegó a la etapa ")+n.e2+h(" y vos a la ")+n.e1+h(": evolucioná antes.");if(i<4.5)return h("Te entró poca savia, ")+jb(i)+h(" por segundo: plantá más Flores solares al principio.");if(s<.5)return h("Criaste pocos bichos, ")+Math.round(e.cr)+h(" en toda la batalla: sumá Nidos y subilos de nivel.");if(e.pe>6)return h("Perdiste ")+e.pe+h(" claros: poné Espinos o Robles en la frontera.")}return Nb()}var jb=n=>String(Math.round(n*10)/10).replace(".",Fr);function Ag(n){_e("modal").hidden=!0,as(h("Resumen"),e=>{let t=n.c,i=Ge("div","datos");[[pi(n.t),h("duró la batalla")],[Math.round(t.cr),h("bichos criaste")],[Math.round(t.ma),h("enemigos sacaste")],[t.to,h("claros tomaste")],[t.pe,h("claros perdiste")],[Math.round(t.sa),h("de savia juntaste")]].forEach(([r,a])=>i.append(Ge("div","","<b>"+r+"</b>"+a))),e.append(i);let s=t.his;if(s.length>3){let l=Math.max(6,...s.flat()),o=m=>24+m/(s.length-1)*230,c=m=>10+(1-m/l)*90,u=m=>s.map((b,x)=>(x?"L":"M")+o(x).toFixed(1)+" "+c(b[m]).toFixed(1)).join(""),f=s[s.length-1],d=c(f[0]),g=c(f[1]);if(Math.abs(d-g)<15){let m=(d+g)/2;[d,g]=d<=g?[m-8,m+8]:[m+8,m-8]}e.append(Ge("h3","",h("Claros de cada uno")),Ge("div","grafico",'<svg viewBox="0 0 320 120'+h('" role="img" aria-label="Vos terminaste con ')+f[0]+h(" claros y el Óxido con ")+f[1]+'"><path d="M24 '+c(0)+"H254M24 "+c(l)+'H254" stroke="#3F726B" fill="none"/><text x="18" y="'+(c(l)+4)+'" text-anchor="end">'+l+'</text><text x="18" y="'+(c(0)+4)+'" text-anchor="end">0</text><text x="24" y="117">0:00</text><text x="254" y="117" text-anchor="end">'+pi(n.t)+'</text><path d="'+u(1)+'" stroke="#FF8A4A" stroke-width="2.500" fill="none" stroke-linejoin="round"/><path d="'+u(0)+'" stroke="#8BF07A" stroke-width="2.500" fill="none" stroke-linejoin="round"/><text x="260" y="'+(d+4)+h('" style="fill:#8BF07A">Vos ')+f[0]+'</text><text x="260" y="'+(g+4)+h('" style="fill:#FF9A62">Óxido ')+f[1]+"</text></svg>"))}n.pl.length&&(e.append(Ge("h3","",h("Lo que más rindió"))),n.pl.slice(0,5).forEach(([r,a])=>{let l=[a.s>=1?Math.round(a.s)+h(" de savia"):"",a.b>=1?Math.round(a.b)+h(" bichos criados"):"",a.m>=1?h("sacó ")+Math.round(a.m)+h(" enemigos"):""].filter(Boolean);e.append(Ge("div","rinde",'<img alt="" src="'+(r==="corazon"?Al("cor",ss[1].corazon(1),9.4,1.8):io(r,2))+'"><div><b>'+Hi(r)+"</b>"+l.join(", ")+"</div>"))})),n.gano||e.append(Ge("h3","",h("Para la próxima")),Ge("p","nota",Sg(n))),e.append(Ot(h("Volver"),"bot v grande",up))},()=>{_e("modal").hidden=!1})}function Eg(){as(h("Mejoras"),n=>{let e=()=>{n.textContent="";let t=Hf();n.append(Ge("div","monedas",mh(1)+"<b>"+t+h("</b><span>para gastar. Se ganan 3 en cada mundo y 1 en cada desafío del día.</span>")),Ge("p","nota",h("Quedan para siempre en los mundos, en el desafío y contra la IA. De a dos no se usan, para que sea parejo."))),Hu.forEach((i,s)=>{let r=bn[s],a=Ge("article","mejora"),l=qo[r];a.append(Ge("h3","","<span>"+i.nombre+'</span><i aria-label="'+r+'/3">'+[0,1,2].map(o=>"<u"+(o<r?' class="si"':"")+"></u>").join("")+"</i>")),r&&a.append(Ge("div","",h("<b>Ahora:</b> ")+i.dato(r)+".")),r<3?a.append(Ge("div","",(r?h("<b>Después:</b> "):"")+i.dato(r+1)+"."),Ot(h("Mejorar por ")+mh(1)+" "+l,"bot "+(t>=l?"v":"c"),()=>{if(Hf()<l){Ke("no");return}bn[s]++,nn("mejoras",bn),Ke("evo"),ws(30);let o=n.scrollTop;e(),n.scrollTop=o},t<l)):a.append(Ge("div","",h("<b>Al máximo.</b>"))),n.append(a)}),bn.some(i=>i)&&n.append(Ot(h("Recuperar todas las estrellas gastadas"),"bot c",()=>{bn=bn.map(()=>0),nn("mejoras",bn),Ke("planta"),e()}))};e()})}function Tg(){as(h("Desafío del día"),n=>{let e=Xu(Sl()),t=Ko[e.regla],i=xn[e.amb],s=Ut.ultimo===Sl(),r=Eb(),a=Ge("section","dia");a.style.background=cp+fl[e.amb].cielo[1],a.append(Ge("h3","",t.nombre),Ge("div","",t.dato),...e.jefe>=0?[Ge("div","",Oi[e.jefe].nombre+". "+Oi[e.jefe].corto)]:[],Ge("div","",i.nombre+": "+i.regla.charAt(0).toLowerCase()+i.regla.slice(1)));let l=Ge("div","prest");e.presta.forEach(c=>l.append(Ge("div","",'<img alt="" src="'+io(c,1)+'">'+Hi(c)+"<br><small>"+Kt[c].corto+"</small>"))),n.append(a,Ge("h3","",h("Hoy te prestan estas plantas")),l,Ge("p","nota",s?h("Ya lo ganaste. Mañana hay uno nuevo."):h("Es el mismo mundo para todos y cambia cada día. Ganarlo da una estrella.")));let o=Ge("div","datos");[[r,r===1?h("día seguido"):h("días seguidos")],[Ut.mejor,h("mejor racha")],[Ut.n,Ut.n===1?h("desafío ganado"):h("desafíos ganados")]].forEach(([c,u])=>o.append(Ge("div","","<b>"+c+"</b>"+u))),n.append(o,Ot(s?h("Jugarlo otra vez"):h("Jugar"),"bot f grande",()=>sp()))})}function hp(){as(h("Ajustes"),n=>{$a(n,er?"Language":"Idioma (language)",["Español","English"],er?1:0,e=>{!!e!==er&&(nn("idioma",e?"en":"es"),Kf())}),$a(n,h("Sonido"),[h("Sí"),h("No")],rs?0:1,e=>{rs===!!e&&hg()}),$a(n,h("Gráficos"),[h("Automáticos"),h("Altos"),h("Medios"),h("Bajos")],Ja.indexOf(Wi),e=>{ug(Ja[e])}),n.append(Ge("p","nota",h("En automático el juego los baja solo si el teléfono no llega.")),Ge("h3","",h("Tu avance")),Ge("p","nota",h("Se guarda en este teléfono. Si lo cambiás o borrás la app, lo recuperás con un código.")),Ot(h("Guardar o recuperar mi avance"),"bot c grande",Ig))})}var $f="0123456789ABCDEFGHJKMNPQRSTVWXYZ",wg=Date.UTC(2020,0,1),qb=n=>n?Math.round((Date.parse(n+"T00:00:00Z")-wg)/864e5):0,Cg=n=>{let e=65535;for(let t of n){e^=t<<8;for(let i=0;i<8;i++)e=e&32768?(e<<1^4129)&65535:e<<1&65535}return e};function Fg(){let n="",e=(r,a)=>{n+=Math.min(2**a-1,Math.max(0,r)).toString(2).padStart(a,"0")};e(1,4),e(en,6),Hn.forEach(r=>e(r,3)),bn.forEach(r=>e(r,2)),e(Ut.n,12),e(Ut.racha,12),e(Ut.mejor,12),e(qb(Ut.ultimo),14);for(let r=0;r<is;r++)e(jt[r]?Bi.indexOf(jt[r])+1:0,4);for(;n.length%8;)n+="0";let t=n.match(/.{8}/g).map(r=>parseInt(r,2)),i=Cg(t);t.push(i>>8,i&255);let s=t.map(r=>r.toString(2).padStart(8,"0")).join("");for(;s.length%5;)s+="0";return s.match(/.{5}/g).map(r=>$f[parseInt(r,2)]).join("").replace(/(.{4})(?=.)/g,"$1-")}function Rg(n){n=String(n).toUpperCase();let e=n.match(/(?:[0-9A-Z]{4}[\s-]+){6,}[0-9A-Z]{1,4}/);if(n=(e?e[0]:n).replace(/O/g,"0").replace(/[IL]/g,"1").replace(/[^0-9A-Z]/g,""),[...n].some(u=>!$f.includes(u)))return null;let t=[...n].map(u=>$f.indexOf(u).toString(2).padStart(5,"0")).join(""),i=(t.match(/.{8}/g)||[]).map(u=>parseInt(u,2));if(i.length!==31)return null;let s=i.splice(-2);if(Cg(i)!==(s[0]<<8|s[1]))return null;let r=i.map(u=>u.toString(2).padStart(8,"0")).join(""),a=0,l=u=>{let f=parseInt(r.slice(a,a+u),2);return a+=u,f};if(l(4)!==1)return null;let o={abierto:Math.min(Cr,l(6))};o.ests=Hn.map((u,f)=>{let d=l(3);return f<o.abierto?d|1:0}),o.mej=bn.map(()=>l(2)),o.dias={n:l(12),racha:l(12),mejor:l(12)};let c=l(14);return o.dias.ultimo=c?new Date(wg+c*864e5).toISOString().slice(0,10):"",o.equipo=Array.from({length:is},()=>Bi[l(4)-1]).filter((u,f,d)=>u&&d.indexOf(u)===f&&$o(o.abierto).includes(u)),o}function Ig(){as(h("Copia del avance"),n=>{let e=Fg(),t=h("Mi avance en Zarvia: ")+e,i=Ge("div","clave",e);n.append(Ge("h3","",h("Guardar")),Ge("p","nota",h("Este código tiene tus mundos, estrellas, mejoras y plantas. Mandátelo por WhatsApp o sacale una foto. Cambia a medida que avanzás.")),i,Ot(h("Mandarme el código"),"bot v grande",()=>{try{Qn&&Qn.compartir?Qn.compartir(t):navigator.share&&navigator.share({text:t})}catch{}}));let s=Ge("textarea"),r=Ge("p","nota mal");s.placeholder=h("Pegá o escribí el código"),s.setAttribute("aria-label",h("Código del avance")),s.autocomplete="off",s.maxLength=400,r.hidden=!0,n.append(Ge("h3","corte",h("Recuperar")),s,r,Ot(h("Recuperar"),"bot f grande",()=>{let a=Rg(s.value);if(!a){r.textContent=h("Ese código no es válido. Fijate que esté completo."),r.hidden=!1,Ke("no");return}s.blur();let l=a.ests.reduce((o,c)=>o+bl(c),0);oi(h("<h2>¿Reemplazar tu avance?</h2><p>El código tiene ")+a.abierto+h(" mundos ganados y ")+l+h(" estrellas. En este teléfono hay ")+en+h(" mundos y ")+Hn.reduce((o,c)=>o+bl(c),0)+h(" estrellas, que se van a perder.</p>"),[[h("Reemplazar"),()=>{nn("mundo",a.abierto),nn("estrellas",a.ests),nn("mejoras",a.mej),nn("desafio",a.dias),nn("equipo",a.equipo),nn("partida",null),Kf()},"f"],[h("Cancelar"),()=>{_e("modal").hidden=!0},"c"]])}))},()=>{ft==="menu"&&setTimeout(hp,0)})}function dp(){as(h("Dos jugadores"),n=>{n.append(Ge("p","nota",h("Cada uno en su teléfono, con internet y la misma versión de Zarvia.")));let e=Ge("input");e.placeholder=h("Código de tu amigo"),e.maxLength=200,e.autocomplete="off",e.setAttribute("autocapitalize","characters"),e.setAttribute("aria-label",h("Código de tu amigo"));let t=Ge("p","nota mal");t.hidden=!0;let i=()=>{let a=Uf(e.value);if(!a){t.textContent=h("Ese código no está completo. Son 7 letras y números."),t.hidden=!1,Ke("no");return}e.blur(),eg(a,!1)};e.onkeydown=a=>{a.key==="Enter"&&i()},n.append(Ge("h3","",h("Tengo un código")),e,t,Ot(h("Entrar a la partida"),"bot v grande",i),Ge("h3","corte",h("Quiero invitar")));let s=Ge("div","bloque");$a(n,h("Cómo juegan"),[h("Juntos contra la IA"),h("Uno contra uno")],Qr==="coop"?0:1,a=>{Qr=a?"duelo":"coop",r()}),n.append(s);let r=()=>{s.textContent="",yg(s),Qr==="coop"&&$a(s,h("Dificultad"),Qo.map(a=>a[0]),Er,a=>{Er=a}),s.append(Ge("p","nota",Qr==="coop"?h("Cada uno tiene su Corazón y usa sus propias plantas especiales. Si cae uno de los dos, pierden."):h("Para que sea parejo, los dos juegan con tus plantas especiales")+(jt.length?": "+jt.map(Hi).join(", "):h(": por ahora ninguna"))+"."))};r(),n.append(Ot(h("Crear partida"),"bot f grande",()=>eg(rh(),!0)))})}function Ka(){let n=Mn;Mn=null,Wt=null,Fi=null,n&&n.cerrar()}function eg(n,e){Mn&&Ka();let t,i,s=h('Jugá conmigo a Zarvia. Abrí "Dos jugadores" y poné este código: ')+n;as(e?h("Tu partida"):h("Entrando"),a=>{i=Ge("p","nota",e?h("Pasale este código a tu amigo. No cierres Zarvia por mucho rato mientras lo esperás."):h("Buscando la partida ")+n+h(". Tu amigo tiene que tener Zarvia abierto.")),a.append(i),e&&(a.append(Ge("div","codigo",n)),a.append(Ot(h("Mandar por WhatsApp u otra app"),"bot v grande",()=>{try{window.Telefono?window.Telefono.compartir(s):navigator.share&&navigator.share({text:s})}catch{}}))),t=Ge("p","nota"),t.setAttribute("aria-live","polite"),t.textContent=h("Conectando…"),a.append(t,Ot(h("Cancelar"),"bot c",()=>{Ka(),dp()}))},()=>{Mn&&!Wt&&Ka()});let r=Mn=new pl(n,e,{estado:a=>{Mn===r&&!Wt&&(t.textContent=a==="conectando"?h("Conectando…"):r.otro?h("Conectados. Preparando la batalla…"):e?h("Listo. Esperando a tu amigo…"):h("Buscando a tu amigo…"))},error:()=>{Mn===r&&!Wt&&(t.textContent=h("No se puede conectar. Fijate si tenés internet; sigo intentando."))},junto:()=>{Mn===r&&(t.textContent=h("Conectados. Preparando la batalla…"),Ke("toma"),e||r.seguro({k:"mazo",v:Vu,mazo:jt}))},mensaje:a=>{Mn===r&&Zb(a,e,t)}},window.SALA||{})}var Pg=[];function Zb(n,e,t){if(!(!n||typeof n!="object")){if(n.k==="chau"){if(Wt&&ft!=="fin")return Dg(!0);if(Wt){let i=_e("caja");return Ka(),_e("modal").hidden||oi(h("<h2>Tu amigo salió</h2><p>La partida de a dos terminó.</p>"),[[h("Salir al menú"),wn,"v"]]),i}return}if(n.k==="version"){t.textContent=h("Tienen versiones distintas de Zarvia. Instalen la misma en los dos teléfonos.");return}if(e){if(n.k==="mazo"&&!Wt){if(n.v!==Vu){Mn.seguro({k:"version"}),t.textContent=h("Tienen versiones distintas de Zarvia. Instalen la misma en los dos teléfonos.");return}Pg=(Array.isArray(n.mazo)?n.mazo:[]).filter(i=>Bi.includes(i)).slice(0,is),Lg()}if(n.k==="o"&&Wt&&Number.isInteger(n.n)&&n.n>ph&&(ph=n.n,ft!=="fin")){let i=G.modo==="duelo"?2:3,s=G.era[i];if(Zu(G,i,n.o),G.era[i]>s){let r={e:"evoluciona",d:i};Qa.push(r),yl([r])}eo=Math.min(eo,.05)}}else{if(n.k==="ini"){let i=_f(n.g);if(!i)return;Wt="invitado",Qf=0,Fi=null,Qs(i)}n.k==="f"&&Wt&&(Fi=Fi&&Array.isArray(Fi.v)&&n.f&&Array.isArray(n.f.v)?{...n.f,v:[...Fi.v,...n.f.v].slice(-60)}:n.f,(!Fi||!Number.isInteger(Fi.a))&&(Fi=null))}}}function Lg(){let n=Es(Oa(Ar,Er,Qr),{modo:Qr,semilla:_h(),mazo:jt,mazo2:Qr==="duelo"?jt:Pg});Wt="anfitrion",ph=0,op=!1,Mn.seguro({k:"ini",g:vf(n,Ar,Er)}),Qs(n)}function Jb(n){let e=G.modo==="coop";oi(n===1?"<h2>"+(e?h("Ganaron juntos"):h("Le ganaste"))+"</h2><p>"+pi(G.t)+h(" de batalla.</p>"):"<h2>"+(e?h("Cayó un Corazón"):h("Ganó tu rival"))+"</h2><p>"+pi(G.t)+h(" de batalla.")+(e?h(" Mándense bichos cuando ataquen al otro."):"")+"</p>",[...Wt==="anfitrion"?[[h("Jugar otra"),Lg,"v"]]:[],[h("Salir al menú"),wn,Wt==="anfitrion"?"c":"v"]]),Wt==="invitado"&&_e("caja").querySelector("p").append(h(' Si tu amigo toca "Jugar otra", arranca sola.'))}function Dg(n){let e=Wt==="anfitrion",t=G.modo==="coop";Ka(),ft="corte",_e("estadoRed").hidden=!0;let i=n?h("Tu amigo salió de la partida."):h("Se perdió la conexión con tu amigo.");oi(h("<h2>Quedaste solo</h2><p>")+i+(e?h(" Podés terminarla: la IA maneja ")+(t?h("a tu aliado."):h("a tu rival.")):"")+"</p>",[...e?[[h("Seguir contra la IA"),()=>{t?G.cpu=[2,3]:(G.cpu=[2],G.fac[2]=.9),Kn()},"v"]]:[],[h("Salir al menú"),wn,e?"c":"v"]])}window.B={desafio:Tg,mejoras:Eg,ajustes:hp,copia:Ig,hacerCodigo:Fg,leerAvance:Rg,resumen:bg,verResumen:Ag,jugarDia:sp,detalle:ag,abreAuto:Wf,trazar:ta,get lineas(){return no},get ests(){return Hn},set ests(n){Hn=n},get dias(){return Ut},tutorial:wl,ayuda:sg,eligeClase:pg,get paso(){return $s},PASOS:to,M:bf,Red:Bf,X:Wa,plantita:io,mandar:Ri,menu:wn,arrancar:Qs,empezar:Cl,final:dg,vivero:xh,mapa:_g,contraIA:Mg,dosJugadores:dp,get sala(){return Mn},get rol(){return Wt},get abierto(){return en},set abierto(n){en=n},set equipo(n){jt=n},set cual(n){_n=n},mandarFoto:vg,icono:Xb,get S(){return G},set S(n){G=n},get w(){return Te},get modo(){return ft},elegir:Rl,avanzar:xg,eventos:yl,hud:li,evolucion:ap,get sel(){return wt}};setTimeout(()=>{try{Te=new ih(wr),Te.calidad(cg())}catch(e){console.error(e),_e("carga").textContent=/Android/.test(navigator.userAgent)?h('Este teléfono no puede mostrar gráficos 3D. Probá actualizar "Android System WebView" en Play Store.'):h("Este teléfono no puede mostrar gráficos 3D. Probá actualizar el sistema.");return}Te.medir(innerWidth,innerHeight),wn(),Fl(),_e("carga").hidden=!0,Tl=requestAnimationFrame(lp);let n=gi("version",null);n!==ch&&(nn("version",ch),n&&(_e("ver").textContent=h("Actualizado a la ")+ch)),Qn&&Qn.listo&&Qn.listo(),!en&&!gi("visto",!1)&&(nn("visto",!0),oi(h('<h2>Bienvenido a Zarvia</h2><p>¿Querés un tutorial corto? Explica cada concepto mientras jugás. Lo podés hacer cuando quieras desde "Cómo se juega".</p>'),[[h("Hacer el tutorial"),wl,"v"],[h("Ahora no"),()=>{_e("modal").hidden=!0},"c"]]))},40);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
