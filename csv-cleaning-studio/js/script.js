const sampleCsv = `customer_id,customer_name,city,orders,revenue
C001,  Lina Ben Salem ,Tunis,4,520
C002,Omar Trabelsi,Sousse,2,210
C003,Sarah Mansour,Sfax,3,340
C004,Amine Gharbi,Tunis,1,95
C002,Omar Trabelsi,Sousse,2,210
C005,  Yasmine Kallel  ,Nabeul,5,670
C006,,Bizerte,2,180
C007,Mehdi Jaziri,,3,310
C008,Ines Hmida,Monastir,1,120
C009,Karim Ayari,Tunis,,
`;
let headers=[]; let rows=[];
const $=id=>document.getElementById(id);
function parseCSV(text){
  const result=[];let row=[],cell='',quoted=false;
  for(let i=0;i<text.length;i++){const ch=text[i];
    if(ch==='"'&&quoted&&text[i+1]==='"'){cell+='"';i++;}
    else if(ch==='"'){quoted=!quoted;}
    else if(ch===','&&!quoted){row.push(cell);cell='';}
    else if((ch==='\n'||ch==='\r')&&!quoted){if(ch==='\r'&&text[i+1]==='\n')i++;row.push(cell);if(row.some(v=>v!==''))result.push(row);row=[];cell='';}
    else cell+=ch;
  }
  row.push(cell);if(row.some(v=>v!==''))result.push(row);
  return result;
}
function loadText(text){const parsed=parseCSV(text);if(parsed.length<2)throw new Error('The CSV needs a header row and at least one data row.');headers=parsed[0].map((h,i)=>h.trim()||`column_${i+1}`);rows=parsed.slice(1).map(r=>headers.map((_,i)=>r[i]??''));render();$('importStatus').textContent=`Imported ${rows.length} records with ${headers.length} columns.`;$('importStatus').className='status success';$('cleanStatus').textContent='Ready to clean. Original file remains unchanged until you download the result.';}
function quality(){let empty=0;for(const r of rows)for(const v of r)if(String(v).trim()==='')empty++;const seen=new Set();let dup=0;for(const r of rows){const k=JSON.stringify(r);if(seen.has(k))dup++;else seen.add(k);}return{empty,dup};}
function render(){const q=quality();$('rowCount').textContent=rows.length;$('columnCount').textContent=headers.length;$('emptyCount').textContent=q.empty;$('duplicateCount').textContent=q.dup;const head=$('tableHead');head.innerHTML='';const tr=document.createElement('tr');headers.forEach(h=>{const th=document.createElement('th');th.textContent=h;tr.append(th);});head.append(tr);const body=$('tableBody');body.innerHTML='';rows.slice(0,12).forEach(r=>{const tr=document.createElement('tr');r.forEach(v=>{const td=document.createElement('td');td.textContent=v===''?'—':v;tr.append(td);});body.append(tr);});if(!rows.length)body.innerHTML='<tr><td class="empty">No rows remain.</td></tr>'; $('previewCount').textContent=`Showing ${Math.min(rows.length,12)} of ${rows.length} rows`;
  ['trimValues','removeEmpty','removeDuplicates','downloadCsv'].forEach(id=>$(id).disabled=headers.length===0);
}
function csvEscape(value){const s=String(value??'');return /[",\n\r]/.test(s)?'"'+s.replaceAll('"','""')+'"':s;}
function download(){const csv=[headers,...rows].map(r=>r.map(csvEscape).join(',')).join('\r\n');const blob=new Blob([csv],{type:'text/csv;charset=utf-8'});const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download='cleaned-data.csv';a.click();URL.revokeObjectURL(url);$('cleanStatus').textContent='Cleaned CSV downloaded.';$('cleanStatus').className='status success';}
$('loadSample').addEventListener('click',()=>loadText(sampleCsv));
$('csvFile').addEventListener('change',async e=>{const file=e.target.files[0];if(!file)return;try{loadText(await file.text());}catch(err){$('importStatus').textContent=err.message;$('importStatus').className='status error';}});
$('trimValues').addEventListener('click',()=>{rows=rows.map(r=>r.map(v=>v.trim()));render();$('cleanStatus').textContent='Removed leading and trailing spaces from all cells.';$('cleanStatus').className='status success';});
$('removeEmpty').addEventListener('click',()=>{const before=rows.length;rows=rows.filter(r=>r.some(v=>v.trim()!==''));render();$('cleanStatus').textContent=`Removed ${before-rows.length} fully empty rows. Rows with some missing values were kept.`;$('cleanStatus').className='status success';});
$('removeDuplicates').addEventListener('click',()=>{const before=rows.length;const seen=new Set();rows=rows.filter(r=>{const key=JSON.stringify(r);if(seen.has(key))return false;seen.add(key);return true;});render();$('cleanStatus').textContent=`Removed ${before-rows.length} duplicate rows.`;$('cleanStatus').className='status success';});
$('downloadCsv').addEventListener('click',download);
loadText(sampleCsv);
