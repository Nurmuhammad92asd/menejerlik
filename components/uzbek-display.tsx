'use client'
import {useEffect} from 'react'
import {newUzbek} from '@/lib/uzbek-alphabet'

// Translate visible text only, not React props, input data, option values,
// question identifiers, answer indexes, form fields or persisted records.
const skip='[data-alphabet-preserve], [translate="no"], [lang]:not([lang^="uz"]), script, style, noscript, code, pre, textarea, [contenteditable="true"]'
const attrs=['placeholder','title','aria-label','alt'] as const
export function UzbekDisplay(){
 useEffect(()=>{
  const labels=new WeakMap<HTMLOptionElement,{source:string;display:string;implicit:boolean}>()
  function ignored(el:Element|null){return !el||!!el.closest(skip)}
  function option(el:HTMLOptionElement){
   if(ignored(el))return
   // An option without an explicit value derives its value from textContent.
   // Set only its visual label; the original value stays intact.
   const previous=labels.get(el)
   const current=el.getAttribute('label')
   const implicit=current===null||(previous?.implicit===true&&current===previous.display)
   const source=implicit?(el.textContent??''):(current===previous?.display?(previous?.source??current??''):current??'')
   const display=newUzbek(source)
   if(display!==source||current===previous?.display){
    labels.set(el,{source,display,implicit})
    if(current!==display)el.setAttribute('label',display)
   }
  }
  function text(node:Text){
   const el=node.parentElement
   if(ignored(el))return
   const opt=el?.closest('option')
   if(opt){option(opt as HTMLOptionElement);return}
   // Changing only the existing text-node value preserves React's DOM structure.
   const next=newUzbek(node.data)
   if(next!==node.data)node.data=next
  }
  function element(el:Element){
   if(ignored(el))return
   if(el.tagName==='OPTION')option(el as HTMLOptionElement)
   for(const key of attrs){
    const val=el.getAttribute(key);if(val===null)continue
    const next=newUzbek(val);if(next!==val)el.setAttribute(key,next)
   }
  }
  function walk(root:Node){
   if(root.nodeType===Node.TEXT_NODE){text(root as Text);return}
   if(root.nodeType!==Node.ELEMENT_NODE&&root.nodeType!==Node.DOCUMENT_FRAGMENT_NODE)return
   if(root instanceof Element){if(ignored(root))return;element(root)}
   const walker=document.createTreeWalker(root,NodeFilter.SHOW_ELEMENT|NodeFilter.SHOW_TEXT,{
    acceptNode(node){return node instanceof Element&&ignored(node)?NodeFilter.FILTER_REJECT:NodeFilter.FILTER_ACCEPT}
   })
   for(let n=walker.nextNode();n;n=walker.nextNode()){if(n instanceof Element)element(n);else if(n.nodeType===Node.TEXT_NODE)text(n as Text)}
  }
  walk(document.body)
  document.title=newUzbek(document.title)
  const observer=new MutationObserver(records=>{
   for(const r of records){
    if(r.type==='characterData')text(r.target as Text)
    else if(r.type==='attributes'&&r.target instanceof Element)element(r.target)
    else if(r.type==='childList'){for(const n of r.addedNodes)walk(n);if(r.target instanceof HTMLOptionElement)option(r.target)}
   }
  })
  observer.observe(document.body,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:[...attrs,'label']})
  return()=>observer.disconnect()
 },[])
 return null
}
