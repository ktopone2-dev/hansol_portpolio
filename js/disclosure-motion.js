/* Shared plus-to-minus indicator for every native disclosure. */
(()=>{
 function enhance(root){
  const summaries=[...(root.matches?.('details > summary')?[root]:[]),...(root.querySelectorAll?.('details > summary')||[])];
  summaries.forEach(summary=>{
   if(summary.querySelector(':scope > .disclosure-icon'))return;
   summary.querySelectorAll(':scope > span[aria-hidden="true"]').forEach(span=>{if(/^[+−–—-]$/.test(span.textContent.trim()))span.remove();});
   const icon=document.createElement('span');icon.className='disclosure-icon';icon.setAttribute('aria-hidden','true');summary.append(icon);
  });
 }
 enhance(document);
 new MutationObserver(records=>records.forEach(record=>record.addedNodes.forEach(node=>{if(node.nodeType===1)enhance(node);}))).observe(document.body,{childList:true,subtree:true});
})();
