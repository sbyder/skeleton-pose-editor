const WeaponTemplates = (() => {
  // Head paths share a collar at (0,0). The shaft runs along +Y.
  const designs = {
    sword: ['青霜 · 长剑', 85, 48, 310, 'M-12 0L-9 -258 0 -310 9 -258 12 0Z','M0 -299L8 -256 10 -4 0 -25Z'],
    saber: ['流火 · 弯刀', 90, 78, 275, 'M-12 0Q-9 -184 -63 -275Q8 -218 18 -47L12 0Z','M-54 -260Q3 -192 15 -47L10 -8Q1 -169 -54 -260'],
    great: ['镇岳 · 重剑', 165, 65, 380, 'M-24 0L-34 -64 -25 -330 0 -380 25 -330 34 -64 24 0Z','M0 -364L22 -327 29 -65 0 -23Z'],
    spear: ['赤翎 · 长枪', 490, 40, 150, 'M-9 0L-21 -55 0 -150 21 -55 9 0Z','M0 -142L17 -55 0 -14Z'],
    axe: ['裂谷 · 战斧', 300, 126, 138, 'M-50 -101L0 -109Q62 -99 104 -138Q141 -43 66 0Q69 -64 0 -61L-50 -73Z','M100 -131Q134 -49 71 -7Q97 -53 84 -120Z'],
    hammer: ['鸣雷 · 战锤', 325, 106, 115, 'M-103 -99L-84 -115 -60 -105 60 -105 84 -115 103 -99 103 -16 84 0 60 -10 -60 -10 -84 0 -103 -16Z','M-100 -96L-84 -110 -74 -100 -74 -9 -99 -18ZM75 -99L84 -110 99 -95 99 -18 75 -9Z'],
    scythe: ['残月 · 长镰', 420, 230, 110, 'M-43 -53Q102 -186 225 0Q104 -94 -8 -20Z','M-25 -41Q92 -126 214 -11Q94 -95 -8 -25Z']
  };
  const blade=['M-10 0L-16 -58 0 -159 16 -58 10 0Z','M0 -146L13 -58 0 -12Z'];
  Object.assign(designs,{
    dagger:['夜牙 · 匕首',72,48,160,...blade],
    dual:['逐影 · 双刀',74,55,218,'M-11 0Q-6 -135 -45 -218Q9 -175 16 -28L10 0Z','M-36 -204Q3 -149 12 -25L5 -16Q0 -146 -36 -204Z'],
    katana:['落樱 · 太刀',132,55,352,'M-10 0Q-3 -207 -49 -352L-29 -330Q11 -193 10 0Z','M-44 -341L-31 -325Q6 -167 6 -10L1 -10Q3 -182 -44 -341Z'],
    halberd:['破阵 · 方天戟',430,72,194,'M0 -193L19 -104 10 -64Q65 -83 42 -145Q109 -45 10 -27L10 0H-10L-10 -27Q-109 -45 -42 -145Q-65 -83 -10 -64L-19 -104Z','M0 -181L15 -104 0 -60ZM50 -120Q92 -54 15 -35Q73 -65 50 -120Z'],
    staff:['游龙 · 长棍',530,24,44,'M-12 0V-32L-17 -37 0 -44 17 -37 12 -32V0Z','M-9 -30H8V-25H-9Z'],
    wand:['星芒 · 短杖',195,52,118,'M-10 0L-43 -66 -31 -102 0 -69 31 -102 43 -66 10 0Z','M0 -117L21 -78 0 -41 -21 -78Z'],
    mage:['月轮 · 法杖',395,80,176,'M-11 0Q-115 -97 -18 -166Q-68 -78 0 -56Q68 -78 18 -166Q115 -97 11 0Z','M0 -173L24 -116 0 -69 -24 -116Z'],
    shield:['守誓 · 剑盾',88,48,310,...designs.sword.slice(4)],
    bow:['惊弦 · 反曲弓',100],
    crossbow:['飞隼 · 手弩',80],
    fists:['赤铜 · 拳套',75],
    claws:['幽刃 · 双爪',75],
    fan:['流云 · 折扇',70]
  });
  const paired=key=>['dual','shield','fists','claws'].includes(key);
  const two=key=>['great','spear','axe','hammer','scythe','katana','halberd','staff'].includes(key);
  const defaults=key=>({
    length:designs[key][1],thickness:two(key)?18:13,size:100,position:two(key)?38:50,
    support:two(key)?Math.min(85,38+Math.round(11500/designs[key][1])):0,
    tone:'#36b7ad',offSize:100,span:415,depth:85,draw:0
  });
  function fields(key){
    const dual=two(key);
    const color=['tone','镶嵌色'];
    if(key==='bow')return [['span','弓身跨度',240,650],['depth','弓身弧深',45,150],['length','握柄长度',50,140],['thickness','弓臂粗细',8,24],['draw','拉弦跟随 %',0,100],color];
    if(['fists','claws','crossbow','fan'].includes(key))return [['size','主手比例 %',60,170],...(paired(key)?[['offSize','副手比例 %',60,170]]:[]),color];
    return [['length','握柄长度',dual?120:50,['wand','mage'].includes(key)||dual?720:220],['thickness','握柄粗细',8,30],['size','头部比例 %',60,160],['position','主手位置 %',dual?12:25,dual?60:75],
      ...(dual?[['support','副手位置 %',10,90]]:[]),...(paired(key)?[['offSize','副手比例 %',60,170]]:[]),color];
  }
  function description(key){
    if(key==='bow')return '右手持弓。跟随为 0 时弦静止，100% 时弦中点跟随左手，需配合拉弓姿势。';
    if(paired(key))return '右手为主手，左手为副手。两件装备分别跟随各自手腕。';
    return two(key)?'双手 · 握点从头端向柄尾计算，适配通用动作时默认开启辅手约束。':'单手 · 右手持用。';
  }
  function special(key,v,left){
    const scale=(left?v.offSize:v.size)/100;
    const accent=/^#[0-9a-f]{6}$/i.test(v.tone)?v.tone:'#36b7ad';
    let shape,box,string;
    if(key==='bow'){
      const a=v.span/2,d=v.depth,l=v.length/2;
      box=[-a-18,-32,2*a+36,d+55];
      string={tips:[{x:-a,y:d},{x:a,y:d}],pullBoneId:"hand_l",follow:v.draw/100};
      shape=[1,-1].map(sign=>`<g transform="scale(${sign} 1)">
        <path d="M0 0H${l} C${a*.86} -12 ${a*.7} ${d+12} ${a} ${d}" fill="none" stroke="#29374b" stroke-width="${v.thickness+5}"/>
        <path d="M0 0H${l} C${a*.86} -12 ${a*.7} ${d+12} ${a} ${d}" fill="none" stroke="#c38a4c" stroke-width="${v.thickness}"/>
        <path d="M0 0H${l}" stroke="#573337" stroke-width="${v.thickness+2}"/>
        <circle cx="${l}" r="10" fill="${accent}"/><circle cx="${a}" cy="${d}" r="6" fill="#e8bb69"/></g>`).join('');
    }else if(key==='shield'){
      box=[-120,-138,240,288];
      shape=`<path d="M0 -132L111 -89Q108 80 0 143Q-108 80 -111 -89Z" fill="#e7b568"/>
      <path d="M0 -111L92 -76Q85 64 0 118Q-85 64 -92 -76Z" fill="#39495e"/>
      <path d="M0 -98L20 -20 76 0 18 18 0 101 -18 18 -76 0 -20 -20Z" fill="#e7b568"/><circle r="29" fill="${accent}"/>`;
    }else if(key==='crossbow'){
      box=[-154,-192,308,264];
      shape=`<path d="M-146 -75L0 -5 146 -75" fill="none" stroke="#d5dfec"/>
        <path d="M-148 -70Q0 -184 148 -70Q0 -140 -148 -70Z" fill="#8399b1"/>
        <path d="M-13 64L-20 -137 0 -155 20 -137 13 64Z" fill="#a46239"/>
        <path d="M0 -24V-174" stroke="#f6d79c" stroke-width="6"/><path d="M0 -186L-13 -156H13Z" fill="#dbe6ee"/><circle r="13" fill="${accent}"/>`;
    }else if(key==='fan'){
      box=[-186,-198,372,222];
      shape=`<path d="M-180 -57A189 189 0 0 1 180 -57L56 -18Q0 -94 -56 -18Z" fill="${accent}"/>
        ${Array.from({length:11},(_,i)=>`<path transform="rotate(${i*14-70})" d="M0 10V-188" stroke="#72452f" stroke-width="5"/>`).join('')}<circle r="11" fill="#ebbb69"/>`;
    }else{
      box=[-59,-179,118,239];
      if(key==='fists')box=[-59,-65,118,125];
      shape=`<path d="M-51 -32L-28 -58H28L51 -32 38 43H-38Z" fill="#824832"/>
        ${[-32,0,32].map(x=>`<g transform="translate(${x} 0)">${key==='claws'?'<path d="M-12 -39L0 -174 12 -39Z" fill="#c8dae6"/>':''}<rect x="-14" y="-46" width="28" height="51" rx="9" fill="#dfaa61"/></g>`).join('')}
        <path d="M-48 10H48V46H-48Z" fill="#324156"/><path d="M0 3L22 27 0 54 -22 27Z" fill="${accent}"/>`;
    }
    const [x,y,width,height]=box.map(n=>n*scale);
    const svg=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${x} ${y} ${width} ${height}"><g transform="scale(${scale})" stroke="#172239" stroke-width="4" stroke-linejoin="round">${shape}</g></svg>`;
    return {svg,bounds:{x,y,width,height},string};
  }
  function build(key,v){
    v={...defaults(key),...v};
    const id='template_'+key;
    const handGrip=side=>({mode:'perpendicular_to_attachment_edge',attachmentEdge:['wrist_'+side,'hand_'+side],point:{x:0,y:0},axisStart:{x:0,y:1},axisEnd:{x:0,y:0}});
    const custom=['bow','crossbow','fan','fists','claws'].includes(key);
    const side='r';
    const result=custom?{weapon:{id,name:designs[key][0],template:{key,...v},grip:handGrip(side)},part:{id,weaponId:id,boneId:'hand_'+side,slot:'weapon',asset:'parts/'+id+'.svg'}}:shaft(key,v);
    if(custom){
      const {svg,bounds,string}=special(key,v,false);
      result.svg=svg;result.part.bounds=bounds;
      if(string){
        result.part.bowString=string;
        result.preview=svg.replace('</svg>',`<path d="M${-v.span/2} ${v.depth}h${v.span}" stroke="#eddfbd" stroke-width="3"/></svg>`);
      }
    }
    if(paired(key)){
      const other=key==='dual'?shaft(key,{...v,size:v.offSize}):special(key,v,true);
      const grip=key==='dual'?{...other.weapon.grip,attachmentEdge:['wrist_l','hand_l']}:handGrip('l');
      result.offhand={svg:other.svg,part:{...result.part,id:id+'_left',asset:'parts/'+id+'_left.svg',boneId:'hand_l',bounds:other.part?.bounds||other.bounds,grip}};
    }
    return result;
  }
  function shaft(key, values) {
    const [name,,width,height,outline,facet] = designs[key];
    const {length:h,thickness:w,size,position,tone} = values;
    const s=size/100, x=Math.ceil(width*s)+10, y=Math.ceil(height*s)+10;
    const bounds={x:-x,y:-y,width:x*2,height:y+h+29};
    const guard=['great','sword','saber','shield','dual','katana','dagger'].includes(key);
    const jewel=/^#[0-9a-f]{6}$/i.test(tone)?tone:'#36b7ad';
    const svg=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${Object.values(bounds).join(' ')}">
      <defs>
        <linearGradient id="steel"><stop stop-color="#f3fcff"/><stop offset=".22" stop-color="#95afbe"/><stop offset=".52" stop-color="#415067"/><stop offset="1" stop-color="#17243a"/></linearGradient>
        <pattern id="wrap" width="30" height="13" patternUnits="userSpaceOnUse"><rect width="30" height="13" fill="#513438"/><path d="M0 0L30 13M0 13L30 0" stroke="#aa7154" stroke-width="3"/></pattern>
      </defs>
      <g stroke="#192235" stroke-width="3" stroke-linejoin="round">
        <rect x="${-w/2}" y="-6" width="${w}" height="${h+8}" fill="url(#wrap)"/>
        <g transform="translate(0 ${h})"><path d="M-15 -5H15L12 10 0 24 -12 10Z" fill="#dca95f"/><path d="M-7 4H7L0 15Z" fill="${jewel}"/></g>
        <g transform="scale(${s})">
          <path d="${outline}" fill="url(#steel)"/><path d="${facet}" fill="#deeff6" stroke="none"/>
          ${guard?'<path d="M-44 -18L-14 -10 0 -26 14 -10 44 -18 38 -3 0 8 -38 -3Z" fill="#e3b96e"/>':'<path d="M-14 -55L0 -76 14 -55 10 6H-10Z" fill="#ae784a"/>'}
          <path d="M0 -20L10 -6 0 8 -10 -6Z" fill="${jewel}"/>
          ${key==='spear'?'<path d="M-10 0Q-68 19 -35 87Q-35 38 8 7Z" fill="#cd4341"/>':''}
        </g>
      </g></svg>`;
    const id='template_'+key, asset='parts/'+id+'.svg';
    const a=Math.round(h*position/100), b=Math.round(h*values.support/100);
    const grip={mode:'perpendicular_to_attachment_edge',attachmentEdge:['wrist_r','hand_r'],
      point:{x:0,y:a},axisStart:{x:0,y:h},axisEnd:{x:0,y:0},primarySlideRangePx:[12-a,h-12-a]};
    if(two(key)) grip.secondary={boneId:'hand_l',point:{x:0,y:b},slideDirection:'toward_axis_start',slideRangePx:[12-b,h-12-b],stopBoneId:'shoulder_l'};
    return {weapon:{id,name,grip,twoHandedRender:two(key),gripDirection:'outward',template:{key,...values}},
      part:{id,weaponId:id,boneId:'hand_r',slot:'weapon',asset,bounds,zIndex:231},svg};
  }
  // Both the editor and offline authoring tools use this writer.
  function install(bundle,item){
    const {weapon,part,svg}=item;
    const data=bundle.data, weapons=data.weapons||[];
    const previous=weapons.find(w=>w.id===weapon.id);
    if(previous&&previous.template?.key!==weapon.template.key)throw Error('武器 ID 已被其他装备使用');
    const items=[{part,svg},...(item.offhand?[item.offhand]:[])];
    const retained=data.parts.filter(p=>p.weaponId!==weapon.id);
    for(const {part:p} of items){
      if(retained.some(other=>other.id===p.id||other.asset===p.asset))throw Error('部件或资源冲突 '+p.id);
      if(Object.hasOwn(bundle.files,p.asset)&&!data.parts.some(old=>old.weaponId===weapon.id&&old.asset===p.asset))throw Error('文件已存在 '+p.asset);
    }
    data.weapons=previous?weapons.map(w=>w===previous?{...previous,...weapon}:w):[...weapons,weapon];
    data.parts=[...retained,...items.map(entry=>entry.part)];
    bundle.files={...bundle.files,...Object.fromEntries(items.map(entry=>[entry.part.asset,entry.svg]))};
    return weapon.id;
  }
  function equip(bundle,key,changes={}){
    if(!Object.hasOwn(designs,key))throw Error('未知模板 '+key);
    if(!Array.isArray(bundle?.data?.parts)||!bundle.files)throw Error('需要含 data.parts 和 files 的角色包');
    if(!changes||typeof changes!=='object'||Array.isArray(changes))throw Error('参数必须为 JSON 对象');
    const specs=new Map(fields(key).map(row=>[row[0],row]));
    for(const [name,value] of Object.entries(changes)){
      if(!specs.has(name))throw Error('不支持的参数 '+name);
      const [,,min,max]=specs.get(name);
      if(name==='tone'?typeof value!=='string'||!/^#[0-9a-f]{6}$/i.test(value):!Number.isInteger(value)||value<min||value>max)
        throw Error('参数超出范围 '+name);
    }
    const prev=bundle.data.weapons?.find(w=>w.id==='template_'+key)?.template;
    const item=build(key,{...prev,...changes,key});
    if(bundle.rig?.bones){
      const ids=new Set(bundle.rig.bones.map(b=>b.id));
      const required=new Set(item.weapon.grip.attachmentEdge);
      if(two(key)||paired(key)||key==='bow')for(const id of ['wrist_l','hand_l','hand_r'])required.add(id);
      for(const id of required)if(!ids.has(id))throw Error('缺少骨骼 '+id);
    }
    return install(bundle,item);
  }
  function migrateBow(data){
    const bow=data.weapons?.find(w=>w.id==='template_bow'&&w.template?.key==='bow');
    const part=bow&&data.parts?.find(p=>p.weaponId===bow.id&&p.bowString);
    if(!part||part.bowString.pullBoneId||part.boneId!=='hand_l')return;
    part.boneId='hand_r';
    part.bowString.pullBoneId='hand_l';
    bow.grip.attachmentEdge=['wrist_r','hand_r'];
  }
  function catalog(){
    return Object.entries(designs).map(([key,[name]])=>({
      key,name,weaponId:'template_'+key,mode:paired(key)?'paired':two(key)?'two_hand':key==='bow'?'bow':'single',
      fields:fields(key).map(([id,label,min,max])=>({id,label,min,max,default:defaults(key)[id]}))
    }));
  }
  return {designs,defaults,build,two,paired,fields,description,install,equip,catalog,migrateBow};
})();
if(typeof module!=='undefined'&&module.exports)module.exports=WeaponTemplates;
if(typeof window!=='undefined')window.WeaponTemplates=WeaponTemplates;
