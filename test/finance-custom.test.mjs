import test from 'node:test';
import assert from 'node:assert/strict';
import {editBudgetCandidate} from '../finance-probe.mjs';
test('custom budget amounts support set and add',()=>{
 const raw=Buffer.alloc(24,255);raw.writeUInt32LE(1477573,8);
 for(const amount of [12345678,100000000,500000000,1000000000]){
  assert.equal(editBudgetCandidate(raw,1477573,amount,'set').raw.readUInt32LE(8),amount);
  assert.equal(editBudgetCandidate(raw,1477573,amount,'add').target,1477573+amount);
 }
 assert.throws(()=>editBudgetCandidate(raw,1477573,-1,'set'));
 assert.throws(()=>editBudgetCandidate(raw,1477573,1.5,'set'));
});
