const Gen={
    _r(arr){return arr[Math.floor(Math.random()*arr.length)]},
    _ri(min,max){return Math.floor(Math.random()*(max-min+1))+min},
    name(lang){
        const d=Dict[lang];
        const gender=Math.random()>.5?'male':'female';
        const last=this._r(d.lastNames);
        const first=this._r(gender==='male'?d.firstNamesMale:d.firstNamesFemale);
        return{lastName:last,firstName:first,fullName:lang==='ja'?last+' '+first:first+' '+last,gender}
    },
    furigana(name,type){
        // Simplified: return name as-is for demo (real would need kana conversion)
        return name;
    },
    gender(g){return g==='male'?(Math.random()>.5?'男':'男性'):(Math.random()>.5?'女':'女性')},
    genderEn(g){return g==='male'?'Male':'Female'},
    age(min=18,max=80){return this._ri(min,max)},
    birthday(minAge=18,maxAge=80){
        const age=this._ri(minAge,maxAge);
        const now=new Date();
        const y=now.getFullYear()-age;
        const m=this._ri(1,12);
        const d=this._ri(1,28);
        return`${y}-${String(m).padStart(2,'0')}-${String(d).padStart(2,'0')}`
    },
    bloodType(){return this._r(Dict.bloodTypes)},
    email(name){
        const u=name.toLowerCase().replace(/\s+/g,'.')+this._ri(1,999);
        return u+'@'+this._r(Dict.emailDomains);
    },
    phone(type='mobile'){
        if(type==='mobile')return'0'+this._r(['70','80','90'])+'-'+this._ri(1000,9999)+'-'+this._ri(1000,9999);
        return'0'+this._ri(3,99)+'-'+this._ri(100,9999)+'-'+this._ri(1000,9999);
    },
    postalCode(){return this._ri(100,999)+'-'+this._ri(1000,9999)},
    address(lang){
        if(lang==='ja'){
            const pref=this._r(Dict.ja.prefectures);
            const city=this._r(Dict.ja.cities);
            const town=this._r(Dict.ja.towns);
            const num=this._ri(1,30)+'-'+this._ri(1,20);
            return{prefecture:pref,city,town,street:town+num,full:pref+city+town+num}
        }
        const num=this._ri(1,9999);
        const st=this._r(Dict.en.streets);
        const city=this._r(Dict.en.cities);
        return{street:num+' '+st,city,full:num+' '+st+', '+city}
    },
    company(lang){return this._r(Dict[lang].companies)},
    department(lang){return this._r(Dict[lang].departments)},
    position(lang){return this._r(Dict[lang].positions)},
    employeeId(prefix='EMP'){return prefix+String(this._ri(1000,99999)).padStart(5,'0')},
    username(name){return name.toLowerCase().replace(/\s+/g,'')+this._ri(1,9999)},
    password(len=12){const c='abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%';return Array.from({length:len},()=>c[this._ri(0,c.length-1)]).join('')},
    url(){return'https://'+this._r(['www','app','api','dev'])+'.'+this._r(['example','test','sample','demo'])+'.'+this._r(['com','org','net','io'])},
    ipv4(){return[this._ri(1,255),this._ri(0,255),this._ri(0,255),this._ri(1,254)].join('.')},
    ipv6(){return Array.from({length:8},()=>this._ri(0,65535).toString(16).padStart(4,'0')).join(':')},
    userAgent(){return this._r(['Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36','Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15','Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15','Mozilla/5.0 (Linux; Android 14) AppleWebKit/537.36'])},
    integer(min=0,max=1000){return this._ri(min,max)},
    float(min=0,max=1000,decimals=2){return(Math.random()*(max-min)+min).toFixed(decimals)},
    date(start='2020-01-01',end='2025-12-31'){
        const s=new Date(start).getTime(),e=new Date(end).getTime();
        return new Date(s+Math.random()*(e-s)).toISOString().split('T')[0];
    },
    time(){return String(this._ri(0,23)).padStart(2,'0')+':'+String(this._ri(0,59)).padStart(2,'0')+':'+String(this._ri(0,59)).padStart(2,'0')},
    timestamp(){return new Date(Date.now()-this._ri(0,365*24*3600*1000)).toISOString()},
    lorem(){
        const s=['Lorem ipsum dolor sit amet, consectetur adipiscing elit.','Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.','Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.','Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore.'];
        return this._r(s);
    },
    loremJa(){
        const s=['吾輩は猫である。名前はまだ無い。','どこで生まれたかとんと見当がつかぬ。','薄暗いじめじめした所でニャーニャー泣いていた事だけは記憶している。','ここで始めて人間というものを見た。'];
        return this._r(s);
    },
    uuid(){return'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g,c=>{const r=Math.random()*16|0;return(c==='x'?r:(r&0x3|0x8)).toString(16)})},
    sequential(n){return n},
    boolean(){return Math.random()>.5}
};
