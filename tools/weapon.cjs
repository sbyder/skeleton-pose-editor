#!/usr/bin/env node
'use strict';
const fs=require('node:fs');
const lib=require('../weapon-templates.js');
const [cmd,key,input,output,patch='{}']=process.argv.slice(2);
try{
  if(cmd==='list'){
    const entries=lib.catalog().filter(row=>!key||row.key===key);
    if(!entries.length)throw Error('未知模板 '+key);
    console.log(JSON.stringify(entries,null,2));
  }else if(cmd==='equip'&&input&&output){
    const bundle=JSON.parse(fs.readFileSync(input,'utf8'));
    const weaponId=lib.equip(bundle,key,JSON.parse(patch));
    fs.writeFileSync(output,JSON.stringify(bundle,null,2)+'\n',{flag:'wx'});
    console.log(JSON.stringify({output,weaponId,mode:lib.catalog().find(row=>row.key===key).mode,
      motions:(bundle.weaponMotions||[]).filter(m=>m.weaponId===weaponId).map(m=>m.id)}));
  }else throw Error('node tools/weapon.cjs list [key] | equip <key> <input.json> <new-output.json> [JSON]');
}catch(error){console.error(error.message);process.exitCode=1}
