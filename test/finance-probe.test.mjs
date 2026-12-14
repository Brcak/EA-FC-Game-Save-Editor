import test from 'node:test';
import assert from 'node:assert/strict';
import {editBudgetCandidate} from '../finance-probe.mjs';
test('add 100 million without mutating source',()=>{
 const raw=Buffer.alloc(20,255);raw.writeUInt32LE(1477573,7);
 const result=editBudgetCandidate(raw,1477573,100000000);
 assert.equal(result.target,101477573);assert.equal(result.raw.readUInt32LE(7),101477573);
 assert.equal(raw.readUInt32LE(7),1477573);
});
test('reject ambiguous, absent and overflowing values',()=>{
 const raw=Buffer.alloc(12,255);raw.writeUInt32LE(123,0);raw.writeUInt32LE(123,8);
 assert.throws(()=>editBudgetCandidate(raw,123,100));
 assert.throws(()=>editBudgetCandidate(raw,456,100));
 raw.writeUInt32LE(124,8);
 assert.throws(()=>editBudgetCandidate(raw,123,2147483647));
});
