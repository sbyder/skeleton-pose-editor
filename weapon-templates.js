window.WeaponTemplates = (() => {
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
  const two = key => !['sword','saber'].includes(key);
  const defaults = key => ({length: designs[key][1], thickness: two(key)?18:13, size:100, position:two(key)?38:50, support:two(key)?Math.min(85,38+Math.round(11500/designs[key][1])):0, tone:'#36b7ad'});
  function build(key, values) {
    const [name,,width,height,outline,facet] = designs[key];
    const {length:h,thickness:w,size,position,tone} = values;
    const s=size/100, x=Math.ceil(width*s)+10, y=Math.ceil(height*s)+10;
    const bounds={x:-x,y:-y,width:x*2,height:y+h+29};
    const guard=['great','sword','saber'].includes(key);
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
  return {designs,defaults,build,two};
})();
