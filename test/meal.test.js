import test from 'node:test';
import assert from 'node:assert/strict';
import {parseMeal,appLink} from '../meal.js';
const valid={name:'Șnițel & rizs',kcal:650,protein:42,carbs:70,fat:22,fiber:6,confidence:'medium',date:'2026-12-21',slot:'snack'};
const location=(values=valid)=>({search:'',hash:'#'+new URLSearchParams(values)});
test('Fragment URL keeps Unicode, whole-meal nutrients and app URI',()=>{const meal=parseMeal(location());assert.equal(meal.name,valid.name);assert.equal(meal.fiber,6);assert.ok(appLink(meal).startsWith('nutritrack://log-meal?'));assert.ok(appLink(meal).includes('%20'));});
for(const [field,value] of Object.entries({kcal:-1,protein:'1e2',carbs:'NaN',fat:3001,fiber:1001,name:'x'.repeat(61),date:'2026-02-31',slot:'unknown',confidence:'certain',assumptions:'two\nlines',redirect:'https://evil.invalid'}))test(`Reject invalid ${field}`,()=>assert.throws(()=>parseMeal(location({...valid,[field]:value}))));
test('Reject duplicate values, malformed encoding and mixed query/fragment',()=>{assert.throws(()=>parseMeal({...location(),search:'?evil=1'}));assert.throws(()=>parseMeal({...location(),hash:location().hash+'&kcal=20'}));assert.throws(()=>parseMeal({...location(),hash:location().hash+'&name=%ZZ'}));});
test('Legacy query is supported but no redirect parameter or HTML execution exists',()=>{const meal=parseMeal({hash:'',search:location().hash.replace('#','?')});assert.equal(meal.kcal,650);assert.throws(()=>parseMeal({hash:'#name=x',search:''}));});

test('Parentheses in names/assumptions stay inside the generated link',()=>{const link=appLink({...valid,name:'Omlett (2 tojás)'});assert.ok(link.includes('%28'));assert.ok(link.includes('%29'));});
