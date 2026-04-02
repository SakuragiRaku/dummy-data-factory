(function(){
'use strict';
const $=id=>document.getElementById(id);
const FIELDS=[
    {cat:'個人情報',icon:'👤',fields:[
        {id:'fullName',name:'氏名',key:'name',on:true},
        {id:'gender',name:'性別',key:'gender',on:false},
        {id:'age',name:'年齢',key:'age',on:false},
        {id:'birthday',name:'生年月日',key:'birthday',on:false},
        {id:'bloodType',name:'血液型',key:'blood_type',on:false}
    ]},
    {cat:'連絡先',icon:'📱',fields:[
        {id:'email',name:'メールアドレス',key:'email',on:true},
        {id:'phone',name:'電話番号',key:'phone',on:true},
        {id:'postalCode',name:'郵便番号',key:'postal_code',on:false},
        {id:'address',name:'住所',key:'address',on:true}
    ]},
    {cat:'ビジネス',icon:'💼',fields:[
        {id:'company',name:'会社名',key:'company',on:false},
        {id:'department',name:'部署名',key:'department',on:false},
        {id:'position',name:'役職',key:'position',on:false},
        {id:'employeeId',name:'社員番号',key:'employee_id',on:false}
    ]},
    {cat:'Web',icon:'🌐',fields:[
        {id:'username',name:'ユーザー名',key:'username',on:false},
        {id:'password',name:'パスワード',key:'password',on:false},
        {id:'url',name:'URL',key:'url',on:false},
        {id:'ipv4',name:'IPv4アドレス',key:'ip',on:false},
        {id:'userAgent',name:'User Agent',key:'user_agent',on:false}
    ]},
    {cat:'数値・日付',icon:'📅',fields:[
        {id:'integer',name:'整数',key:'number',on:false},
        {id:'date',name:'日付',key:'date',on:false},
        {id:'timestamp',name:'タイムスタンプ',key:'timestamp',on:false}
    ]},
    {cat:'テキスト',icon:'📝',fields:[
        {id:'lorem',name:'ダミー文章',key:'text',on:false},
        {id:'uuid',name:'UUID',key:'uuid',on:false},
        {id:'boolean',name:'ブール値',key:'is_active',on:false}
    ]}
];

let theme=localStorage.getItem('ddf-theme')||'dark';
let generatedData='';

function applyTheme(){document.body.setAttribute('data-theme',theme);$('btn-theme').textContent=theme==='dark'?'☀️':'🌙'}
$('btn-theme').onclick=()=>{theme=theme==='dark'?'light':'dark';localStorage.setItem('ddf-theme',theme);applyTheme()};
applyTheme();

// Render categories
function renderCategories(){
    const container=$('categories');
    container.innerHTML='';
    FIELDS.forEach((cat,ci)=>{
        const block=document.createElement('div');
        block.className='cat-block'+(ci===0?' open':'');
        block.innerHTML=`<div class="cat-header"><span>${cat.icon} ${cat.cat}</span><span class="arrow">▸</span></div><div class="cat-body"></div>`;
        const body=block.querySelector('.cat-body');
        cat.fields.forEach(f=>{
            const row=document.createElement('div');
            row.className='field-row';
            row.innerHTML=`<input type="checkbox" class="field-toggle" data-id="${f.id}" ${f.on?'checked':''}><span class="field-name">${f.name}</span><input type="text" class="field-key" data-id="${f.id}" value="${f.key}">`;
            body.appendChild(row);
        });
        block.querySelector('.cat-header').onclick=()=>block.classList.toggle('open');
        container.appendChild(block);
    });
}
renderCategories();

// Format toggle
$('format').onchange=()=>{$('sql-table-row').style.display=$('format').value==='sql'?'':'none'};

// Generate
function getActiveFields(){
    const active=[];
    document.querySelectorAll('.field-toggle:checked').forEach(toggle=>{
        const id=toggle.dataset.id;
        const keyInput=document.querySelector(`.field-key[data-id="${id}"]`);
        active.push({id,key:keyInput?keyInput.value:id});
    });
    return active;
}

function generateRow(fields,lang,seq){
    const row={};
    const nameData=Gen.name(lang);
    fields.forEach(f=>{
        switch(f.id){
            case 'fullName':row[f.key]=nameData.fullName;break;
            case 'gender':row[f.key]=lang==='ja'?Gen.gender(nameData.gender):Gen.genderEn(nameData.gender);break;
            case 'age':row[f.key]=Gen.age();break;
            case 'birthday':row[f.key]=Gen.birthday();break;
            case 'bloodType':row[f.key]=Gen.bloodType();break;
            case 'email':row[f.key]=Gen.email(nameData.fullName);break;
            case 'phone':row[f.key]=Gen.phone();break;
            case 'postalCode':row[f.key]=Gen.postalCode();break;
            case 'address':row[f.key]=Gen.address(lang).full;break;
            case 'company':row[f.key]=Gen.company(lang);break;
            case 'department':row[f.key]=Gen.department(lang);break;
            case 'position':row[f.key]=Gen.position(lang);break;
            case 'employeeId':row[f.key]=Gen.employeeId();break;
            case 'username':row[f.key]=Gen.username(nameData.fullName);break;
            case 'password':row[f.key]=Gen.password();break;
            case 'url':row[f.key]=Gen.url();break;
            case 'ipv4':row[f.key]=Gen.ipv4();break;
            case 'userAgent':row[f.key]=Gen.userAgent();break;
            case 'integer':row[f.key]=Gen.integer();break;
            case 'date':row[f.key]=Gen.date();break;
            case 'timestamp':row[f.key]=Gen.timestamp();break;
            case 'lorem':row[f.key]=lang==='ja'?Gen.loremJa():Gen.lorem();break;
            case 'uuid':row[f.key]=Gen.uuid();break;
            case 'boolean':row[f.key]=Gen.boolean();break;
        }
    });
    return row;
}

function format(data,fmt,tableName){
    if(fmt==='json')return JSON.stringify(data,null,2);
    if(fmt==='csv'||fmt==='tsv'){
        if(data.length===0)return'';
        const sep=fmt==='csv'?',':'\t';
        const keys=Object.keys(data[0]);
        const header=keys.join(sep);
        const rows=data.map(r=>keys.map(k=>{const v=String(r[k]??'');return v.includes(sep)||v.includes('"')||v.includes('\n')?'"'+v.replace(/"/g,'""')+'"':v}).join(sep));
        return[header,...rows].join('\n');
    }
    if(fmt==='sql'){
        if(data.length===0)return'';
        const keys=Object.keys(data[0]);
        return data.map(r=>{
            const vals=keys.map(k=>{const v=r[k];return typeof v==='number'||typeof v==='boolean'?String(v):"'"+String(v).replace(/'/g,"''")+"'"});
            return`INSERT INTO ${tableName} (${keys.join(', ')}) VALUES (${vals.join(', ')});`;
        }).join('\n');
    }
}

$('btn-generate').onclick=()=>{
    const fields=getActiveFields();
    if(fields.length===0){toast('項目を1つ以上選択してください');return}
    const lang=$('lang').value;
    const count=Math.min(1000,Math.max(1,parseInt($('count').value)||10));
    const fmt=$('format').value;
    const tableName=$('table-name').value||'users';
    const data=[];
    for(let i=0;i<count;i++)data.push(generateRow(fields,lang,i+1));
    generatedData=format(data,fmt,tableName);
    $('preview').textContent=generatedData;
    $('preview-count').textContent=`${count}件 / ${fmt.toUpperCase()}`;
    toast(`${count}件のデータを生成しました`);
};

$('btn-copy').onclick=()=>{
    if(!generatedData){toast('先にデータを生成してください');return}
    navigator.clipboard.writeText(generatedData).then(()=>toast('📋 コピーしました'));
};

$('btn-download').onclick=()=>{
    if(!generatedData){toast('先にデータを生成してください');return}
    const fmt=$('format').value;
    const ext={json:'.json',csv:'.csv',tsv:'.tsv',sql:'.sql'}[fmt];
    const mime={json:'application/json',csv:'text/csv',tsv:'text/tab-separated-values',sql:'text/sql'}[fmt];
    const blob=new Blob([generatedData],{type:mime});
    const a=document.createElement('a');
    a.href=URL.createObjectURL(blob);
    a.download='dummy_data'+ext;
    a.click();
    URL.revokeObjectURL(a.href);
    toast('💾 ダウンロードしました');
};

function toast(msg){const t=$('toast');t.textContent=msg;t.classList.add('show');setTimeout(()=>t.classList.remove('show'),2000)}
})();
