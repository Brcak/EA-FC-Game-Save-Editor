// Experimental raw payload candidate editor. A unique match is not proof of field identity.
export function budgetCandidates(raw,current){
 if(!Buffer.isBuffer(raw)||!Number.isSafeInteger(current)||current<0||current>2147483647)throw Error('Invalid current budget');
 const needle=Buffer.alloc(4);needle.writeUInt32LE(current);
 const hits=[];for(let p=raw.indexOf(needle);p!==-1;p=raw.indexOf(needle,p+1))hits.push(p);
 return hits;
}
export function editBudgetCandidate(raw,current,amount,mode='add'){
 if(!Number.isSafeInteger(amount)||amount<0||!['add','set'].includes(mode))throw Error('Invalid budget request');
 const hits=budgetCandidates(raw,current);
 if(hits.length!==1)throw Error('Budget candidate is missing or ambiguous: '+hits.length);
 const target=mode==='add'?current+amount:amount;
 if(target>2147483647)throw Error('Budget exceeds supported integer range');
 const out=Buffer.from(raw);out.writeUInt32LE(target,hits[0]);
 return {raw:out,offset:hits[0],target};
}
