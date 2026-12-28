'use client'
import {createContext,useContext,useState,useEffect,type ReactNode} from 'react'
import words from './words'
type Lang='no'|'sv'|'en'
const key='floorlab.language'
const valid=(s:unknown):s is Lang=>s==='no'||s==='sv'||s==='en'
const Context=createContext({lang:'no' as Lang,choose:(_s:Lang)=>{}})
export function Language({children}:{children:ReactNode}){
 const [lang,set]=useState<Lang>('no')
 useEffect(()=>{
  let saved
  try{saved=localStorage.getItem(key)}catch{}
  const detected=navigator.language.split('-')[0].toLowerCase()
  set(valid(saved)?saved:valid(detected)?detected:'no')
 },[])
 useEffect(()=>{document.documentElement.lang=lang==='no'?'nb':lang},[lang])
 function choose(s:Lang){
  if(!valid(s))return
  set(s)
  try{localStorage.setItem(key,s)}catch{}
 }
 return <Context.Provider value={{lang,choose}}>{children}</Context.Provider>
}
export function useLanguage(){
 const ctx=useContext(Context)
 function tr(s:string){
  if(ctx.lang==='no'||!Object.prototype.hasOwnProperty.call(words,s))return s
  return words[s][ctx.lang==='sv'?0:1]
 }
 return {...ctx,tr}
}
export function Languages(){
 const {lang,choose,tr}=useLanguage()
 return <label style={{display:'inline-flex',alignItems:'center',gap:5,margin:'3px 6px',color:'#8ce5df'}}>
 <svg width="17" height="17" viewBox="0 0 24 24" stroke="currentColor" fill="none" strokeWidth="1.6" aria-hidden="true"><circle cx="12" cy="12" r="10"/><ellipse cx="12" cy="12" rx="4" ry="10"/><path d="M2 12h20"/></svg>
 <select aria-label={tr('Språk')} value={lang} onChange={e=>choose(e.target.value as Lang)} style={{width:'auto',fontSize:14,padding:'6px',color:'#eef7ff',background:'#172e47',border:'1px solid #47657d',borderRadius:8}}>
 <option value="no">Norsk</option><option value="sv">Svenska</option><option value="en">English</option></select></label>
}
