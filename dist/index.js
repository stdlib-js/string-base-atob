"use strict";var e=function(r,t){return function(){try{return t||r((t={exports:{}}).exports,t),t.exports}catch(f){throw (t=0, f)}};};var a=e(function(h,i){
var p=typeof atob=="function"?atob:null;i.exports=p
});var s=e(function(m,o){
var v=a();function q(r){try{return v(r)}catch(t){return null}}o.exports=q
});var l=e(function(C,n){
var x=/[^\u0000-\u007F]/;n.exports=x
});var c=e(function(E,b){
var A=require('@stdlib/buffer-from-string/dist'),I=l();function N(r){return I.test(r)?null:A(r,"base64").toString("utf8")}b.exports=N
});var S=require('@stdlib/assert-has-atob-support/dist'),_=s(),g=c(),u;S()?u=_:u=g;module.exports=u;
/** @license Apache-2.0 */
//# sourceMappingURL=index.js.map
