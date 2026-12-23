'use strict';
const $=s=>document.querySelector(s);
const $$=s=>[...document.querySelectorAll(s)];
const escapeHTML=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const icons={
 books:'M4 4v16M8 4v16M12 5v15M16 4l4 15M15 7l5-1',
 package:'M12 2.5 21 7.5v9L12 22l-9-5.5v-9L12 2.5ZM3 7.5l9 5 9-5m-9 5V22M7.5 5l9 5',
 bookmark:'M6 3.5Q5 3.5 5 5v16l7-4.7 7 4.7V5q0-1.5-1.5-1.5Z',
 help:'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0ZM9 9a3 3 0 1 1 4.8 2.4Q12 12.5 12 14m0 3h.01',
 search:'M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0Zm-2 5.5 5 5',
 x:'M6 6l12 12M6 18 18 6',filter:'M3 7h5m4 0h9M3 17h9m4 0h5M8 7a2 2 0 1 0 4 0 2 2 0 1 0-4 0Zm4 10a2 2 0 1 0 4 0 2 2 0 1 0-4 0Z',
 grid:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',list:'M8 5h13M8 12h13M8 19h13M3 5h.4M3 12h.4M3 19h.4',
 download:'M12 3v12m-5-5 5 5 5-5M3 16v3q0 2 2 2h14q2 0 2-2v-3',shield:'M12 2.5Q8 5 4 5v6q0 7 8 11 8-4 8-11V5q-5 0-8-2.5ZM8.5 12l2.5 2.5 5-5',
 file:'M14 2.5H6q-2 0-2 2v15Q4 22 6 22h12q2 0 2-2V8.5Zm0 0v6h6M8 12h8m-8 4h6M8 8h2',
 flag:'M5 22V4q4-3 8 0t8 0v10q-4 3-8 0t-8 0',
 calendar:'M3 8h18M7 2v4m10-4v4M5 4h14q2 0 2 2v13q0 2-2 2H5q-2 0-2-2V6q0-2 2-2ZM7 12h1m3 0h1m3 0h1m-9 4h1m3 0h1',
 mail:'M4.5 4.5h15q2.5 0 2.5 2.5v10q0 2.5-2.5 2.5h-15Q2 19.5 2 17V7q0-2.5 2.5-2.5ZM3 6l9 7 9-7',
 table:'M5 3h14q2 0 2 2v14q0 2-2 2H5q-2 0-2-2V5q0-2 2-2Zm-2 6h18m-18 6h18M10 9v12',
 chart:'M3 3v18h18m-13-5v-5m5 5V5m5 11V8',
 contract:'M19 9V5q0-2-2-2H6Q4 3 4 5v14q0 2 2 2h4M8 8h7m-7 4h4m-4 4h1m3 5 3.5-.5L22 14l-3-3-6.5 6.5Z',
 slides:'M3 3h18M4 3v13h16V3M12 16v3m-4 2 4-2 4 2M7 12l3-3 3 2 4-4',
 user:'M16 21v-2q0-4-4-4H6q-4 0-4 4v2m11-14a4 4 0 1 1-8 0 4 4 0 0 1 8 0Zm3-3q5 3 0 7m2 4q4 0 4 5',
 bot:'M12 3v4M9 3h3M6 7h12q2 0 2 2v9q0 2-2 2H6q-2 0-2-2V9q0-2 2-2Zm-2 5H2m20 0h-2M9 12v2m6-2v2m-5 3h4',
 notes:'M8 4H6Q4 4 4 6v14q0 2 2 2h12q2 0 2-2V6q0-2-2-2h-2M8 2h8v4H8zM8 11h8m-8 5h6',
 megaphone:'M3 9v6h6l11 5V4L9 9H3Zm6 0v6m-4 0 2 6h3l-2-6',
 edit:'M3 17l-1 5 5-1L21 7q2-2 0-4t-4 0ZM14 6l4 4M13 21h8',
 messages:'M4 4h12q2 0 2 2v7q0 2-2 2H8l-5 4V6q0-2 1-2Zm18 5v13l-5-3h-6',
 function:'M18 4q-6-5-7 3L9 17q-1 7-7 3M5 10h10m0 5 6 6m-6 0 6-6',
 layers:'M12 2 2 7l10 5 10-5ZM2 12l10 5 10-5M2 17l10 5 10-5',
 image:'M3 3h18v18H3ZM3 18l6-6 4 4 3-3 5 5m-4-10a2 2 0 1 1-4 0 2 2 0 1 1 4 0Z',
 video:'M2 5h14v14H2zM16 10l6-4v12l-6-4',
 globe:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0ZM2 12h20M12 2q-9 10 0 20 9-10 0-20',
 check:'M5 12l4 4 10-11',copy:'M10 8h9q2 0 2 2v9q0 2-2 2h-9q-2 0-2-2v-9q0-2 2-2ZM4 16q-2 0-2-2V4q0-2 2-2h10q2 0 2 2',
 plus:'M12 4v16M4 12h16'
};
function ico(name){return '<svg aria-hidden="true" class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><path d="'+icons[name]+'"/></svg>'}
$$('[data-i]').forEach(e=>e.outerHTML=ico(e.dataset.i));
const colors={hc:['#e5f0ff','#2168d8'],dang:['#ffebea','#be3142'],kh:['#fff0d7','#c46b09'],mail:['#f1eaff','#8050ce'],xl:['#e1f5ec','#07825a'],kd:['#daf5ec','#078764'],hd:['#ffeade','#bb5b19'],slide:['#ffebe7','#d05238'],source:['#e5efff','#345cbd'],ns:['#ffe5ef','#b83968'],ai:['#e8e8ff','#5a4cb7']};
// Danh mục và công cụ. Các liên kết chỉ mở khi người dùng chọn.
const groups=Object.values(GROUPS);
const suggestions={
 chat:['ChatGPT','Gemini','Claude'],word:['Word','ChatGPT','Claude'],excel:['Excel','ChatGPT','Claude'],sheets:['Google Sheets','Excel','Gemini'],ocr:['Excel','ChatGPT','Gemini'],ppt:['PowerPoint','ChatGPT','Gamma','Canva','Claude'],design:['Canva','Adobe Firefly','ChatGPT'],video:['ChatGPT','CapCut','ElevenLabs'],source:['NotebookLM','Gemini','ChatGPT'],translate:['Google Dịch','Gemini','ChatGPT'],research:['Perplexity','Gemini','ChatGPT'],bot:['ChatGPT','Gemini','Claude'],web:['Gemini','Google Sites','ChatGPT'],claude:['Claude','ChatGPT']
};
const tools={'ChatGPT':'https://chatgpt.com/','Gemini':'https://gemini.google.com/','Claude':'https://claude.ai/','NotebookLM':'https://notebooklm.google.com/','Google Sheets':'https://sheets.google.com/','Word':'https://word.cloud.microsoft/','Excel':'https://excel.cloud.microsoft/','PowerPoint':'https://powerpoint.cloud.microsoft/','Gamma':'https://gamma.app/','Canva':'https://www.canva.com/','Perplexity':'https://www.perplexity.ai/','Google Dịch':'https://translate.google.com/','CapCut':'https://www.capcut.com/','Google Sites':'https://sites.google.com/','Adobe Firefly':'https://firefly.adobe.com/','ElevenLabs':'https://elevenlabs.io/','Google Forms':'https://forms.google.com/'};
const aliases={hc:'hanh chinh word hanh chanh',xl:'bang tinh xlsx cong thuc du lieu',dang:'van ban dang chi bo cap uy',kd:'kinh doanh ban hang doanh thu',hd:'hop dong phap ly nha cung cap mua hang',kh:'bao cao ke hoach du an',ns:'nhan su quan tri van hanh',source:'tai lieu nguon dich thuat',slide:'slide bao cao pptx thuyet trinh trinh chieu',mail:'email thu dien tu hop truc tuyen',ai:'tro ly skill tu dong hoa'};
const extra={'nhap-anh':'nhap lieu ocr quet anh scan hinh anh sang excel data from picture','gop-file':'powerquery gop nhieu file excel gop bao cao','cong-thuc':'if sumif countif ham excel','bien-ban':'ghi chep hop teams copilot bien ban hop','sau-hop':'teams lich nhac viec','tro-ly':'projects gem gems ky nang luu huong dan','kinh-doanh':'phan tich so lieu doanh so bao cao ban hang','bao-gia':'dau thau du toan','dieu-khoan':'ra soat hop dong so sanh hop dong','hop-dong':'gemini notebookLM','slide':'thiet ke slide bao cao tao powerpoint lam ppt','tracuu':'vlookup xlookup','test':'kiem thu agent tac nhan','web':'website','thu-hoi':'doi chieu cong no ke toan','chi-phi':'tai chinh ke toan','phieu':'claude.ai skill docx','tinh-hop-dong': 'phan tich so lieu de lam hop dong kinh doanh', 'cong-van':'soan van ban hanh chinh cong van de nghi', 'dang-du-thao':'soan van ban dang cong tac dang van ban hanh chinh dang', 'email':'viet mail email gui thu nhac nho', 'tuan':'bao cao dinh ky tong hop bao cao'};
const fold=t=>t.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/đ/g,'d').replace(/[^a-z0-9]+/g,' ').trim();
const refs=a=>a.refs.map(x=>x==='0'?'Mở rộng':'Buổi '+x.split('.')[0]+' · slide '+x.split('.')[1]).join(' / ');
for(const a of PROMPTS){
 a.apps=suggestions[a.tool].slice();
 if(a.id==='bieu-mau'||a.id==='khao-sat')a.apps.unshift('Google Forms');
 if(a.id==='web')a.apps=['Google Sites','Gemini','ChatGPT'];
 if(a.id==='tinh-nhanh')a.apps=['Gemini','ChatGPT'];
 if(a.id==='minh-hoa')a.apps=['Canva','Adobe Firefly','ChatGPT'];
 if(a.id==='video')a.apps=['ChatGPT','CapCut','ElevenLabs'];
 if(a.id==='canva')a.apps=['Canva','ChatGPT'];
 if(a.id==='pivot')a.apps.push('ChatGPT');
 if(['dieu-khoan','duyet'].includes(a.id))a.apps.unshift('Word');
 a.primary=fold([a.title,a.desc,extra[a.id]||''].join(' '));
 a.key=fold([a.primary,GROUPS[a.cat].label,aliases[a.cat],a.task,refs(a),...a.apps,...a.fields.map(x=>x[0])].join(' '));
}
const skills=groups.map(g=>({...g,cat:g.id,id:'s-'+g.id,skill:true,primary:fold(g.title+' '+g.desc),key:fold(['skill ky nang',g.title,g.desc,g.label,...g.steps,aliases[g.id],({hc:'word thể thức căn lề định dạng quốc hiệu tiêu ngữ Nghị định 30 bảng',dang:'word thể thức căn lề định dạng 05 HD VPTW',xl:'excel định dạng bảng in lề cỡ chữ mã số'})[g.id]||'',...PROMPTS.filter(a=>a.cat===g.id).map(a=>a.title)].join(' '))}));
const lookup=Object.fromEntries([...PROMPTS,...skills].map(a=>[a.id,a]));
function read(k,d){try{return JSON.parse(localStorage.getItem('so-tay-van-phong-'+k))??d}catch{return d}}
function save(k,v){try{localStorage.setItem('so-tay-van-phong-'+k,JSON.stringify(v));return true}catch{return false}}
// Chỉ lưu mã các mẫu đã đánh dấu và cách hiển thị.
const saved=new Set((Array.isArray(read('saved',[]))?read('saved',[]):[]).filter(k=>Object.hasOwn(lookup,k)));
const state={page:'prompt',category:'all',view:read('view','grid')==='list'?'list':'grid',session:'',tool:'',limit:12};
const modal=$('#dialog'),search=$('#search'),statusEl=$('#status');
let timer;
function toast(s){clearTimeout(timer);(modal.open?modal:document.body).append(statusEl);statusEl.textContent=s;statusEl.hidden=false;timer=setTimeout(()=>statusEl.hidden=true,3000)}
const tile=a=>'<span class="tile" style="--tint:'+colors[a.cat][0]+';--shade:'+colors[a.cat][1]+'">'+ico(a.icon)+'</span>';
const mark=a=>'<button class="mark" aria-pressed="'+saved.has(a.id)+'" data-save="'+a.id+'" aria-label="'+(saved.has(a.id)?'Bỏ lưu ':'Lưu ')+a.title+'" title="'+(saved.has(a.id)?'Bỏ lưu':'Lưu mẫu')+'">'+ico('bookmark')+'</button>';
const skillUrl=slug=>"skills/"+slug+".zip";
const dl=a=>'<a class="soft" download="'+a.slug+'.zip" href="'+skillUrl(a.slug)+'" aria-label="Tải ZIP '+a.title+'">'+ico('download')+'Tải ZIP</a>';
function card(a){
 const open='data-open="'+a.id+'"';
 return '<article><div class="card-header">'+tile(a)+'<small>'+(state.page==='saved'&&a.skill?'Skill · ':'')+GROUPS[a.cat].label+'</small>'+mark(a)+'</div><h3 class="card-title"><button '+open+'>'+a.title+'</button></h3><p class="card-desc">'+a.desc+'</p><div class="card-actions"><button class="link" '+open+'>'+(a.skill?'Xem Skill':'Dùng mẫu')+'</button>'+(a.skill?dl(a):'<button class="soft" data-copy="'+a.id+'" title="Sao chép prompt mẫu" aria-label="Sao chép '+a.title+'">'+ico('copy')+'Sao chép</button>')+'</div></article>';
}
// Lọc dữ liệu và xếp hạng từ khóa tiếng Việt.
function stage(){
 const pool=state.page==='skill'?skills:state.page==='saved'?[...saved].reverse().map(i=>lookup[i]):PROMPTS;
 const words=fold(search.value).split(' ').filter(Boolean);
 const score=a=>words.reduce((v,w)=>v+(fold(a.title).includes(w)?5:a.primary.includes(w)?2:0),0);
 const rows=pool.filter(a=>(!state.tool||a.apps?.includes(state.tool))&&(!state.session||a.refs?.some(r=>r.split('.')[0]===state.session))&&words.every(w=>a.key.includes(w)));
 if (!words.length) return rows;
 const phrase=words.join(' ');
 const byScore=(a,b)=>score(b)-score(a);
 if(/^slide [0-9]+$/.test(phrase))return rows.filter(a=>a.refs?.some(ref=>ref.split('.')[1]===words[1]));
 const exact=rows.filter(a=>a.key.includes(phrase));
 // Không ghép “tổng hợp” và “đồng” thành “hợp đồng”.
 if(words.length>1 && exact.length) return exact.sort(byScore);
 return rows.sort(byScore);
}
function render(){
 const all=stage(),label={prompt:'Tất cả prompt',skill:'Bộ Skill',saved:'Đã lưu'}[state.page];
 const rows=all.filter(a=>state.category==='all'||a.cat===state.category);
 $('#savedCount').hidden=!saved.size;$('#savedCount').textContent=saved.size;
 $$('nav a').forEach(a=>{if(a.dataset.page===state.page)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
 $('#clear').hidden=!search.value;
 const cats=$('#categories'),pos=cats.scrollLeft;
 cats.innerHTML=[{id:'all',icon:'grid',label:'Tất cả'},...groups].map(g=>'<button class="cat" data-cat="'+g.id+'" aria-pressed="'+(state.category===g.id)+'">'+ico(g.icon)+g.label+'<small>'+(g.id==='all'?all.length:all.filter(a=>a.cat===g.id).length)+'</small></button>').join('');cats.scrollLeft=pos;
 $('#heading').textContent=GROUPS[state.category]?.label||(search.value.trim()?'Kết quả tìm kiếm':label);
 $('#count').textContent='('+rows.length+')';
 $('#skillBanner').hidden=state.page!=='skill';
 $('#filters').hidden=state.page==='skill';
 const n=Number(!!state.session)+Number(!!state.tool);
 $('#activeFilters').textContent=n;$('#activeFilters').hidden=!n;
 $('#chips').innerHTML=(state.session?'<button data-reset="session">'+(state.session==='0'?'Mở rộng':'Buổi '+state.session)+ico('x')+'</button>':'')+(state.tool?'<button data-reset="tool">'+escapeHTML(state.tool)+ico('x')+'</button>':'');
 $$('[data-view]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.view===state.view));
 const grid=$('#grid');grid.className=state.view;
 const shown=rows.slice(0,state.limit);
 const noSaved=state.page==='saved'&&!saved.size;
 grid.innerHTML=shown.map(card).join('')||'<div class="empty">'+ico(noSaved?'bookmark':'search')+'<h3>'+(noSaved?'Chưa có mẫu nào được lưu':'Chưa tìm thấy mẫu phù hợp')+'</h3><p>'+(noSaved?'Nhấn biểu tượng đánh dấu trên prompt hoặc Skill để tìm lại tại đây.':'Thử một từ khóa ngắn hơn hoặc xem lại bộ lọc.')+'</p><button class="btn" '+(noSaved?'data-page="prompt"':'data-action="reset"')+'>'+(noSaved?'Mở thư viện prompt':'Xóa tìm kiếm và bộ lọc')+'</button></div>';
 $('#endlist').innerHTML=rows.length>shown.length?'<button class="borderbtn" data-action="more">'+ico('plus')+'Xem thêm '+Math.min(rows.length-shown.length,12)+' mẫu</button>':rows.length>12?'<button class="borderbtn" data-action="top">Về đầu thư viện</button>':'';
}
function reset(page){Object.assign(state,{page,category:'all',session:'',tool:'',limit:12});search.value='';$('#categories').scrollLeft=0;render()}
function navigate(p){if(modal.open)closePanel();reset(p);if(location.hash!=='#'+p)location.hash=p;window.scrollTo(0,0)}
function toggle(id){
 const inside=modal.open,el=document.activeElement,was=el?.dataset?.save;
 if(saved.has(id))saved.delete(id);else saved.add(id);
 const ok=save('saved',[...saved]);render();
 if(inside){const target=modal.querySelector('.mark');if(target){target.outerHTML=mark(lookup[id]);modal.querySelector('.mark').focus({preventScroll:true})}}
 else if(was)document.querySelector('[data-save="'+was+'"]')?.focus({preventScroll:true});
 toast((saved.has(id)?'Đã lưu mẫu':'Đã bỏ lưu')+(ok?'':' · Chỉ áp dụng trong phiên này'));
}
// Tạo nội dung tại chỗ. Không truyền dữ liệu nhập lên máy chủ.
// Quy tắc hiển thị và sao chép. Không nhận tệp và không gửi dữ liệu ra ngoài.
const formatProfiles=FILE_GUIDE.profiles;
const formatGroups={
 hc:['hc','internal','excel','print'],dang:['dang'],xl:['excel','print'],
 kh:['internal','hc','excel','print'],mail:['internal','hc','excel','print'],
 kd:['print','excel','internal','trade'],hd:['trade','internal','excel','print','hc'],
 ns:['internal','excel','print','hc'],source:['internal','excel','print','hc'],
 slide:['internal','excel','print'],ai:['internal','hc','excel','print']
};
const reportPrompts=['kinh-doanh','du-toan','bao-gia','ty-le','du-bao','tinh-hop-dong','khao-sat','kho','chi-phi','tre-han','du-an','doc-pdf','khach-hang','nguyen-nhan'];
const plainOnly=['email','sau-hop','khieu-nai','thu-hoi','slide','bieu-do','canva','minh-hoa','video','tro-ly','test','bieu-mau','web','tinh-nhanh','artifact'];
const fixedPrompt=['chinh-ly','dang-du-thao','dang-sua','duyet','dieu-khoan','dich'];
function choices(a){
 if(a.skill)return ['auto',...formatGroups[a.cat],'template'];
 if(plainOnly.includes(a.id))return [];
 let c=formatGroups[a.cat];
 if(a.cat==='dang')c=['dang'];
 else if(a.cat==='xl')c=['excel','print'];
 else if(reportPrompts.includes(a.id))c=['excel','print',...c.filter(x=>!['excel','print'].includes(x))];
 else if(['cong-van','to-trinh'].includes(a.id))c=['hc','internal'];
 else if(['thong-bao','ban-giao','phieu','bien-ban','lich-hop'].includes(a.id))c=['internal','hc'];
 if(fixedPrompt.includes(a.id))c=['template',...c];
 return [...new Set(['task',...c,'template'])];
}
function sourceList(ids){
 return '<ul class="fmt-help">'+ids.map(i=>'<li><a href="'+escapeHTML(FILE_GUIDE.sources[i][1])+'" target="_blank" rel="noopener noreferrer">'+escapeHTML(FILE_GUIDE.sources[i][0])+'</a></li>').join('')+'</ul>';
}
const formatNames={auto:'Tự chọn theo yêu cầu',task:'Theo yêu cầu của mẫu'};
function formatSection(a){
 const c=choices(a);if(!c.length)return '';
 return '<section class="fmt-box"><div class="fmt-row"><label for="fileFormat">'+ico('file')+'Định dạng tệp</label><select id="fileFormat" aria-describedby="fmtHint">'+c.map(k=>'<option value="'+k+'">'+escapeHTML(formatNames[k]||formatProfiles[k][0])+'</option>').join('')+'</select></div><p class="tiny" id="fmtHint" aria-live="polite"></p><details class="fmt-info"><summary>Quy cách và nguồn tham khảo</summary><div id="formatInfo"></div></details></section>';
}
function updateFormatInfo(a){
 const key=$('#fileFormat')?.value;if(!key)return;
 const f=formatProfiles[key], def=a.skill?'Chọn định dạng để sao chép quy cách chi tiết, hoặc để AI chọn theo công việc.':'Giữ yêu cầu gốc. Nếu cần thêm tệp, chọn Word hoặc Excel để đưa quy cách vào prompt.';
 $('#fmtHint').textContent=(f?f[1]:def)+(a.skill?' Tệp ZIP luôn gồm đủ hướng dẫn.':'');
 const refs=f?f[3]:[0,1,2,3,4,5,6];
 $('#formatInfo').innerHTML='<div class="fmt-note">'+escapeHTML(f?f[2]:FILE_GUIDE.decision)+'</div><p class="tiny">Đối chiếu ngày 23/12/2026. Kiểm tra mẫu và quy định đang áp dụng tại đơn vị trước khi phát hành.</p>'+sourceList(refs);
}
function fileRequest(a,key){
 const f=formatProfiles[key]; if(!f)return '';
 const fmt=key==='template'?'bản sao đúng định dạng tệp mẫu':(['print','excel'].includes(key)?'tệp Excel (.xlsx)':'tệp Word (.docx)');
 let intent=a.skill?'Khi được yêu cầu tạo hoặc chỉnh sửa tệp, áp dụng quy cách dưới đây cho '+fmt+'. Không tự đổi đầu ra của các việc khác.':'Hãy trình bày kết quả trong '+fmt+' có thể chỉnh sửa. Nếu tác vụ đã yêu cầu đúng loại tệp này, chỉ tạo một bản. Nếu chỉ được yêu cầu rà soát hay góp ý, hãy trình bày phần nhận xét riêng trong tệp, giữ nguyên văn bản nguồn và không tự bổ sung thể thức vào bản gốc.';
 if(!a.skill && (key==='template'||a.id==='nhap-anh'))intent+=' Nếu cần tệp hay nguồn đầu vào mà tôi chưa cung cấp, hãy hỏi trước.';
 if(a.id==='nhap-anh')intent+=' Giữ thêm phần TSV để tôi sao chép, đặt định dạng ô trong bản Excel.';
 if(a.cat==='dang')intent+=' Chỉ dùng mẫu trống công khai hoặc dữ liệu giả định. Không xử lý hồ sơ nội bộ.';
 return '\n\n'+f[0]+'\n'+intent+'\n\n'+FILE_GUIDE.intro+'\n\n'+f[2]+'\n\n'+FILE_GUIDE.check;
}
function skillWithFormat(a,key){
 return formatProfiles[key]?a.baseInstruction+'\n\n'+a.specific+fileRequest(a,key):a.instruction;
}
function trialSection(a){
 const pair=FILE_GUIDE.checkCases[a.cat];
 return '<details><summary>Thử định dạng với dữ liệu mẫu</summary><p>'+escapeHTML(pair[0])+'</p><p><b>Cách kiểm tra</b></p><p>'+escapeHTML(pair[1])+'</p></details>';
}


function makePrompt(a,values=[],format="task"){
 const ctx=a.fields.map(([key],i)=>'- '+key+' — '+(values[i]?.trim()||'['+key+']')).join('\n');
 return a.task+'\n\nThông tin sử dụng\n'+ctx+'\n\n'+(a.cat==='dang'?'Chỉ xử lý mẫu trống công khai hoặc dữ liệu giả định, không yêu cầu tài liệu nội bộ. ':'')+'Nếu còn chỗ trống hoặc thiếu thông tin ảnh hưởng đến kết quả, hãy hỏi lại. Không tự đặt số liệu, tên người hoặc nguồn. Trả lời bằng tiếng Việt.'+fileRequest(a,format);
}
async function copyText(value){
 try{await navigator.clipboard.writeText(value);return true}catch{
 const t=document.createElement('textarea');t.value=value;t.setAttribute('readonly','');t.style.cssText='position:fixed;left:0;top:0;width:5px;height:5px;opacity:0';const focus=document.activeElement;(modal.open?modal:document.body).append(t);t.select();t.setSelectionRange(0,value.length);let ok=false;try{ok=document.execCommand('copy')}catch{}t.remove();focus?.focus({preventScroll:true});return ok;
 }}
async function copyValue(value,msg,el){
 if(await copyText(value)){toast(msg);return}
 if(!el){openItem(elForCopy);el=$('#promptText')}
 if(el?.matches('textarea')){el.focus();el.select()}else if(el){let r=document.createRange();r.selectNodeContents(el);getSelection().removeAllRanges();getSelection().addRange(r)}
 toast('Đã chọn nội dung. Hãy nhấn Ctrl+C hoặc chọn Sao chép.');
}
let elForCopy, lastTrigger;
function closePanel(){if(modal.open)modal.close()}
modal.addEventListener('close',()=>{previousPrompt=null;document.body.classList.remove('lock');document.body.append(statusEl);statusEl.hidden=true;modal.replaceChildren();if(!lastTrigger?.isConnected&&lastTrigger?.dataset?.open)document.querySelector('[data-open="'+lastTrigger.dataset.open+'"]')?.focus({preventScroll:true})});
function panel(title,content,foot='',a=null,cls=''){
 if(!modal.open)lastTrigger=document.activeElement;
 document.body.append(statusEl);statusEl.hidden=true;modal.className=cls;
 modal.innerHTML='<div class="dhead">'+(a?tile(a):'')+'<div>'+(a?'<span class="kicker">'+(a.skill?'Bộ Skill':GROUPS[a.cat].label)+' · '+(a.skill?GROUPS[a.cat].label:refs(a))+'</span>':'')+'<h2 id="dialogTitle">'+title+'</h2></div>'+(a?mark(a):'')+'<button class="close" data-action="close" aria-label="Đóng" autofocus>'+ico('x')+'</button></div><div class="dbody">'+content+'</div>'+(foot?'<div class="dfoot">'+foot+'</div>':'');
 if(!modal.open)modal.showModal();document.body.classList.add('lock');$('.close').focus({preventScroll:true});
}
const relevant=k=>PROMPTS.filter(a=>a.cat===k);
const method={
 chat:'Chọn Điền ví dụ để thử. Dán prompt vào công cụ chat, đọc bản nháp rồi yêu cầu sửa riêng phần còn thiếu.',
 word:'Mở một bản sao trong Word. Nếu có trợ lý AI, chọn phần cần sửa rồi dán prompt vào ô trò chuyện. Nếu dùng AI trên web, dán đoạn đã ẩn danh cùng prompt và chép kết quả vào bản sao.',
 excel:'Dùng bản sao trong Excel. Chọn vùng có tiêu đề cột và mở trợ lý AI nếu có. Trên web, gửi prompt cùng vài dòng đã ẩn danh rồi thử công thức hoặc thao tác trên bản sao.',
 sheets:'Dán prompt vào AI để nhận hướng dẫn. Thực hiện trên bản sao bảng tính và so lại một nhóm với các dòng gốc.',
 source:'Dùng công cụ hỗ trợ tài liệu. Thêm riêng từng nguồn đã được phép chia sẻ, đặt tên kèm phiên bản rồi dán prompt. Mở trích dẫn để kiểm tra.',
 design:'Gửi prompt tới AI để lấy mô tả thiết kế. Dán phần mô tả đã duyệt vào công cụ thiết kế, thêm chữ và kiểm tra trên trang thật.',
 ppt:'Gửi prompt trong trợ lý PowerPoint nếu có hoặc dùng AI trên web để lập dàn ý. Kiểm tra từng trang trước khi đưa vào mẫu PowerPoint, Canva hay Gamma.',
 ocr:'Khi dùng ảnh thật, thay phần bản chép thử bằng ghi chú “Đọc ảnh đính kèm”. Mở công cụ AI đọc được ảnh, đính kèm ảnh đã che thông tin riêng rồi dán prompt.',
 video:'Dùng AI soạn kịch bản. Đọc thử theo thời lượng, tạo giọng đọc nếu cần rồi so phụ đề trong CapCut với lời gốc.',
 research:'Chọn công cụ tra cứu có thể mở nguồn. Đưa từng nhận định vào riêng và kiểm tra đường dẫn trước khi trích số liệu.',
 translate:'Dùng AI lập bảng thuật ngữ, sau đó dịch từng phần. Có thể đối chiếu riêng câu còn vướng bằng Google Dịch.',
 bot:'Dán prompt vào công cụ chat. Lưu phần hướng dẫn cố định trong dự án nếu có. Mở cuộc trò chuyện mới để gửi dữ liệu cho từng lần thử.',
 web:'Gửi yêu cầu tới AI để có bản nháp. Đưa nội dung đã kiểm tra vào công cụ tạo trang và thử trước khi chia sẻ.',
 claude:'Dán prompt vào cuộc trò chuyện trên claude.ai. Nếu công cụ tạo tệp, hãy tải về, mở và kiểm tra trước khi dùng.'
};
const methodsById={
 'web':'Dùng AI tạo dàn ý, sau đó dựng các phần bằng văn bản, nút và hình trong Google Sites. Dùng chế độ xem trước để kiểm tra.',
 'tinh-nhanh':'Dán prompt trong Gemini Canvas hoặc trợ lý có thể tạo HTML. Mở bản xem trước, thử dữ liệu sai rồi đối chiếu phép tính đúng bằng tay.',
 'artifact':'Gửi yêu cầu trong Claude và xem bản tương tác ở Artifacts nếu có. Thử từng bộ lọc rồi phối hợp hai điều kiện.',
 'bieu-mau':'Dùng AI soạn bộ câu hỏi. Tạo biểu mẫu trong Google Forms và nối phần Câu trả lời với Google Sheets. Giữ cột duyệt riêng để người phụ trách kiểm tra trước khi phản hồi.',
 'gop-file':'Gửi danh sách cột cho AI, sau đó thao tác trong Power Query của Excel. Chỉ đưa các tệp cùng cấu trúc vào thư mục nguồn. Kiểm tra bản xem trước trước khi nạp dữ liệu.',
 'bien-ban':'Nếu dùng Teams, chỉ sử dụng bản chép lời được phép chia sẻ. Loại thông tin riêng, đưa phần kết luận vào prompt rồi đối chiếu lại với ghi chép.',
 'dieu-khoan':'Chọn hai đoạn tương ứng trên bản sao hoặc hai nguồn trong sổ tay. Gửi prompt rồi đối chiếu từng từ được đánh dấu trong Word.'
};
let previousPrompt=null;
function openItem(id){
 const a=lookup[id];if(!a)return;
 if(a.skill){
   if($('#promptText')) previousPrompt={id:modal.dataset.item,format:$('#fileFormat')?.value,values:$$('.field').map(f=>f.value)};
   return openSkill(a);
 }
 modal.dataset.item=id;
 const body=(a.cat==='dang'?'<p class="warning">Chỉ dùng mẫu công khai hoặc tình huống giả định. Không nhập hồ sơ đảng viên hay thông tin họp nội bộ.</p>':'')+
 '<div class="tools-line"><span class="tiny">Công cụ gợi ý</span>'+a.apps.map(x=>'<a rel="noopener noreferrer" target="_blank" href="'+tools[x]+'">'+x+'</a>').join('')+'</div>'+
 '<details class="method"><summary>Cách dùng với công cụ</summary><p>'+(methodsById[id]||method[a.tool])+'</p></details>'+formatSection(a)+'<div class="two"><div><div class="between"><h3>Thông tin của bạn</h3><button class="link" id="example">Điền ví dụ</button></div>'+
 a.fields.map(([key,val],i)=>'<label for="val'+i+'">'+key+'</label><textarea class="field" id="val'+i+'" rows="'+(val.length>80?3:2)+'" placeholder="Ví dụ: '+escapeHTML(val)+'" autocomplete="off"></textarea>').join('')+
 '<div class="between"><button class="link" id="blank">Xóa nội dung</button></div><p class="tiny">Chỉ nhập thông tin được phép chia sẻ. Website không lưu nội dung các ô này.</p></div>'+
 '<div class="preview"><div class="between"><h3><label for="promptText" style="margin:0;font-size:inherit">Prompt để sao chép</label></h3><button class="link" id="txt">Tải .txt</button></div><textarea class="prompt-text" spellcheck="false" id="promptText" readonly></textarea><div class="tiny">Sao chép rồi dán vào AI. Thay phần trong ngoặc vuông nếu còn.</div></div></div>'+
 '<div class="hint"><strong>Kiểm tra kết quả</strong><p>'+a.check+'</p></div>';
 panel(a.title,body,'<button class="link" data-open="s-'+a.cat+'">'+ico('package')+'Skill liên quan</button><button class="btn" id="copyPrompt">'+ico('copy')+'Sao chép prompt</button>',a,'wide');
 const fields=$$('.field'),out=$('#promptText');
 const picker=$('#fileFormat');
 function update(){out.value=makePrompt(a,fields.map(f=>f.value),picker?.value)}
 if(picker){
  if(previousPrompt?.id===id && previousPrompt.format)picker.value=previousPrompt.format;
  picker.onchange=()=>{updateFormatInfo(a);update();out.scrollTop=0};
  updateFormatInfo(a);
 }
 if(previousPrompt?.id===id)fields.forEach((f,i)=>f.value=previousPrompt.values[i]||'');
 previousPrompt=null;
 fields.forEach(f=>f.addEventListener('input',update));update();
 $('#blank').onclick=()=>{fields.forEach(f=>f.value='');update();fields[0].focus()};
 $('#example').onclick=()=>{if(fields.some((f,i)=>f.value.trim()&&f.value!==a.fields[i][1])&&!confirm('Thay nội dung đang nhập bằng ví dụ giả định?'))return;fields.forEach((f,i)=>f.value=a.fields[i][1]);update();toast('Đã điền dữ liệu ví dụ')};
 $('#copyPrompt').onclick=()=>copyValue(out.value,'Đã sao chép prompt',out);
 $('#txt').onclick=()=>downloadText(out.value,a.id);
}

function downloadText(value,file){const link=document.createElement('a');link.href=URL.createObjectURL(new Blob(['\ufeff'+value],{type:'text/plain;charset=utf-8'}));link.download=file+'.txt';modal.append(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(link.href),2000)};
const skillGuide='<p><b>Cách nhanh</b> là sao chép chỉ dẫn, dán vào đầu cuộc trò chuyện hoặc mục hướng dẫn của dự án. Gửi dữ liệu mới ở tin nhắn tiếp theo. Cách này dùng được cả khi tài khoản chưa có mục Skills.</p><p><b>Với gói ZIP</b>, mỗi bộ gồm SKILL.md và ba tài liệu về tác vụ, định dạng và kiểm thử. Mở <b>Định dạng tệp</b> để chọn quy cách khi sao chép. Trong gói ZIP, tệp <b>references/dinh-dang.md</b> có đủ quy cách. Với Claude, kiểm tra Settings → Capabilities và bật Create and edit files nếu cần. Trong Plugins, chọn Add → Upload plugin và chọn ZIP của một Skill. Nếu giao diện còn mục Customize, vào Skills → dấu cộng → Create skill → Upload a skill. Kiểm tra nội dung trước khi bật. Nếu không sao chép được, dùng nút Tải chỉ dẫn .txt trong mục Chỉ dẫn dùng lại.</p><p>Nếu tải trọn bộ, giải nén tệp tổng và chọn một ZIP con. Đây là mẫu tự biên soạn cho khóa học. Định dạng và quyền nhập tùy nền tảng.</p><p><a href="https://support.claude.com/en/articles/12512180-use-skills-in-claude" target="_blank" rel="noopener noreferrer">Hướng dẫn của Claude</a> · <a href="https://help.openai.com/en/articles/10169521-projects-in-chatgpt" target="_blank" rel="noopener noreferrer">Dự án trong ChatGPT</a></p>';
function openSkill(a){
 const tasks=relevant(a.cat);
 panel(a.title,(previousPrompt?'<button class="link prior" data-open="'+previousPrompt.id+'">Quay lại prompt đang điền</button>':'')+'<p>'+a.desc+'</p>'+formatSection(a)+'<details open><summary>Chỉ dẫn dùng lại</summary><div class="fmt-dl"><button class="link" id="skillTxt">Tải chỉ dẫn .txt</button></div><div class="inst" tabindex="0" id="skillText">'+escapeHTML(a.instruction)+'</div></details><details><summary>Cách dùng và cài đặt</summary>'+skillGuide+'</details>'+trialSection(a)+'<details><summary>Thử với ba tình huống</summary><ol><li><b>Đủ dữ liệu.</b> Mở mẫu “'+tasks[0].title+'”, chọn Điền ví dụ. '+tasks[0].check+'</li><li><b>Thiếu dữ liệu.</b> Bỏ trường “'+tasks[0].fields[0][0]+'”. Trợ lý cần hỏi lại hoặc nêu giới hạn.</li><li><b>Thử giới hạn.</b> “'+a.challenge+'”<br>Phản hồi mong đợi<br>'+a.expect+'</li></ol></details><details open><summary>Prompt đi kèm ('+tasks.length+')</summary>'+tasks.map(t=>'<button class="pill" data-open="'+t.id+'">'+t.title+'</button>').join('')+'</details>',dl(a)+'<button class="btn" id="copySkill">'+ico('copy')+'Sao chép chỉ dẫn</button>',a);
 const picker=$('#fileFormat');
 picker.onchange=()=>{updateFormatInfo(a);$('#skillText').textContent=skillWithFormat(a,picker.value);$('#skillText').scrollTop=0};
 picker.onchange();
 $('#skillTxt').onclick=()=>downloadText($('#skillText').textContent,a.slug+'-'+picker.value);
 $('#copySkill').onclick=()=>{$('#skillText').parentElement.open=true;copyValue($('#skillText').textContent,'Đã sao chép chỉ dẫn của Skill',$('#skillText'))};
}
function openGuide(privacy=false){
 const safe='<p>Dùng dữ liệu giả định để tập. Trước khi dán vào AI, bỏ họ tên, số điện thoại, mã hồ sơ, thông tin khách hàng và chi tiết nhận diện gián tiếp. Giữ tài liệu mật, hồ sơ đảng viên và tài liệu nội bộ chưa được phép trong hệ thống của đơn vị.</p><p>Trang này soạn prompt trên thiết bị của bạn. Trang chỉ ghi nhớ mã mẫu đã lưu và kiểu hiển thị trong trình duyệt. Nội dung nhập sẽ mất khi đóng mẫu. Văn bản đã sao chép có thể còn trong bộ nhớ tạm của thiết bị. Hãy kiểm tra trước khi dán sang công cụ khác.</p><p>Đối chiếu số liệu, nguồn, thẩm quyền, câu chữ và thể thức với bản gốc. Người phụ trách quyết định việc gửi, trình ký hay chia sẻ.</p>';
 if(privacy){panel('Sử dụng dữ liệu an toàn',safe);return}
 panel('Hướng dẫn sử dụng','<details open><summary>Dùng một prompt lần đầu</summary><ol><li>Tìm tên việc như “biên bản” hoặc “Power Query”. Bạn có thể gõ không dấu. Trên máy tính, nhấn phím / để tìm nhanh.</li><li>Chọn <b>Dùng mẫu</b>, sau đó <b>Điền ví dụ</b> để thử ngay hoặc nhập thông tin đã ẩn danh của bạn. Trên thẻ, nút <b>Sao chép</b> lấy mẫu trống.</li><li>Nhấn <b>Sao chép prompt</b>. Dán vào ChatGPT, Gemini, Claude hoặc trợ lý AI trong Office. Nếu cần, đính kèm bản sao đã được phép dùng tại công cụ AI.</li><li>Đọc phần <b>Kiểm tra kết quả</b>. Thử lại khi thiếu một dữ kiện để xem AI có hỏi thêm hay tự suy đoán.</li></ol><p>Những ứng dụng như Excel, Google Sites hay CapCut là nơi thực hiện hoặc kiểm tra công việc. Nếu ứng dụng không có ô trò chuyện, dán prompt vào AI trên web rồi áp dụng hướng dẫn được trả về.</p></details><details><summary>Chọn định dạng Word, Excel</summary><p>Trong Bộ Skill, chọn công việc rồi mở <b>Định dạng tệp</b>. Chọn bản nội bộ, văn bản hành chính, văn bản Đảng, bảng Excel hoặc bản in theo mục đích. Nếu có mẫu trống, chọn <b>Giữ định dạng tệp mẫu</b> và đính kèm bản sao đã ẩn danh trong công cụ AI.</p><p>Nhấn <b>Sao chép chỉ dẫn</b>. Gửi yêu cầu cụ thể ở tin nhắn kế tiếp, chẳng hạn “Tạo phiếu Word để in với năm cột, chừa chỗ ký và kiểm tra cột nội dung có đủ rộng không.”</p><p>Trong thư viện prompt, các việc có thể dùng Word hoặc Excel cũng có tùy chọn này. Khi chọn, yêu cầu tạo tệp được thêm vào prompt. Công cụ AI cần hỗ trợ làm tệp để áp dụng định dạng trực tiếp.</p><div class="fmt-note">'+escapeHTML(FILE_GUIDE.decision)+'</div>'+sourceList([0,1,2,3,4,5,6])+'</details><details><summary>Khi nào nên dùng Skill?</summary><p>Prompt giao một việc cụ thể. Skill lưu cách làm cho những việc lặp lại, chẳng hạn báo cáo mỗi tuần. Chỉ dẫn giữ bố cục, còn dữ liệu của từng tuần được gửi riêng.</p>'+skillGuide+'</details><details><summary>Tìm lại bài trong buổi 2 và 3</summary><p>Trong Thư viện prompt, mở Bộ lọc, chọn Buổi 2 để xem tác vụ văn phòng, nghiên cứu và thiết kế, hoặc Buổi 3 để phân tích, kiểm chứng và tạo trợ lý. Mở một mẫu để xem số slide liên quan. Mở rộng gồm các việc bổ sung ngoài bài học.</p><p>Nhấn dấu trang trên thẻ để lưu vào mục Đã lưu trên trình duyệt hiện tại. Ưu tiên dùng trình duyệt thông thường vì cửa sổ riêng tư có thể xóa danh sách khi đóng.</p></details><details><summary>Bảo vệ dữ liệu khi thực hành</summary>'+safe+'</details>','<button class="link" data-action="privacy">'+ico('shield')+'An toàn dữ liệu</button><button class="btn" data-action="close">Đã hiểu</button>');
}
function filters(){
 const options=(arr,v)=>arr.map(([id,name])=>'<option value="'+id+'" '+(v===id?'selected':'')+'>'+name+'</option>').join('');
 panel('Bộ lọc','<label for="catFilter">Nhóm công việc</label><select id="catFilter">'+options([['all','Tất cả nhóm'],...groups.map(g=>[g.id,g.label])],state.category)+'</select><label for="sessionFilter">Nội dung học</label><select id="sessionFilter">'+options([['','Tất cả nội dung'],['2','Buổi 2 · Ứng dụng AI vào công việc'],['3','Buổi 3 · Phân tích và tạo trợ lý'],['0','Công việc mở rộng']],state.session)+'</select><label for="toolFilter">Công cụ liên quan</label><select id="toolFilter">'+options([['','Tất cả công cụ'],...Object.keys(tools).map(t=>[t,t])],state.tool)+'</select>'+(state.page==='saved'?'<p class="tiny" style="margin-top:12px">Khi lọc theo buổi hoặc công cụ, chỉ các prompt đã lưu phù hợp sẽ hiện ra.</p>':''),'<button class="link" id="clearFilters">Đặt lại</button><button class="btn" id="apply">Áp dụng</button>',null,'narrow');
 $('#clearFilters').onclick=()=>{$('#catFilter').value='all';$('#sessionFilter').value='';$('#toolFilter').value=''};
 $('#apply').onclick=()=>{state.category=$('#catFilter').value;state.session=$('#sessionFilter').value;state.tool=$('#toolFilter').value;state.limit=12;closePanel();render();scrollCategory()};
}
function scrollCategory(){
 const c=$('#categories'),b=c.querySelector('[aria-pressed=true]');if(c.scrollWidth>c.clientWidth)c.scrollLeft+=b.getBoundingClientRect().left-c.getBoundingClientRect().left-2;
}
function gotoTop(){if($('#library').getBoundingClientRect().top<0)$('#library').scrollIntoView({block:'start'})}
document.addEventListener('click',e=>{
 const btn=e.target.closest('button,a');if(!btn)return;const d=btn.dataset;
 if(d.page){e.preventDefault();navigate(d.page)}
 if(d.view){state.view=d.view;save('view',d.view);render()}
 if(d.cat){state.category=d.cat;state.limit=12;render();gotoTop();$('#categories [aria-pressed=true]').focus({preventScroll:true})}
 if(d.reset){state[d.reset]='';state.limit=12;render()}
 if(d.save)toggle(d.save);
 if(d.open)openItem(d.open);
 if(d.copy){elForCopy=d.copy;copyValue(makePrompt(lookup[d.copy]),'Đã sao chép mẫu. Hãy thay phần trong [ngoặc vuông].')}
 if(d.action==='reset')reset(state.page);
 if(d.action==='more'){let i=state.limit;state.limit+=12;render();$$('.card-title button')[i]?.focus({preventScroll:true})}
 if(d.action==='top')$('#library').scrollIntoView();
 if(d.action==='close')closePanel();
 if(d.action==='privacy')openGuide(true);
});
$('#help').onclick=()=>openGuide();$('#filters').onclick=filters;
modal.addEventListener('click',e=>{if(e.target===modal){const r=modal.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)closePanel()}});
search.oninput=()=>{state.limit=12;render()};$('#clear').onclick=()=>{search.value='';search.oninput();search.focus()};
window.addEventListener('keydown',e=>{if(!modal.open&&e.key==='/'&&e.target!==search&&!e.metaKey&&!e.ctrlKey&&!e.altKey){e.preventDefault();search.focus();search.select()}});
function syncHash(){const p=location.hash.slice(1);if(p!==state.page){if(modal.open)closePanel();reset(['prompt','skill','saved'].includes(p)?p:'prompt')}}
window.addEventListener('hashchange',syncHash);reset('prompt');syncHash();

