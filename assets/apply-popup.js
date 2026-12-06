/* Apply pop-up for Marie's pages (2026-12-05).
   Same questions, country picker, qualification and Calendly step as the application page
   selection-audit.datingbymarie.workers.dev/apply (kept as it is), opened in a pop-up over the page.
   Any link to .../apply on the page opens the pop-up. Answers go to the same service (/api/apply, /api/event). */
(function(){
if(window.__mpApply)return;window.__mpApply=1;
var BASE="https://selection-audit.datingbymarie.workers.dev";
var CAL="https://calendly.com/datingbymarie/the-selection-method-strategy-session-clone";
var EMAIL="datingbymarie@gmail.com",WHATSAPP="";
var PACK_URL="https://buy.stripe.com/eVq4gs9Xyfxv8HP8Rh6Vq0d",PACK_PRICE="$1,000";
var INCOME=["Under $5,000/month","$5,000 – $10,000/month","$10,000 – $25,000/month","$25,000 – $100,000/month","$100,000+/month"],QUALIFIED_FROM=1;
var Q=[
 {k:"first",t:"What's your first name?",type:"text",ph:"First name",ac:"given-name"},
 {k:"last",t:"What's your last name?",type:"text",ph:"Last name",ac:"family-name"},
 {k:"email",t:"What's your email address?",type:"email",ph:"you@email.com",ac:"email"},
 {k:"phone",t:"What's your phone number?",hint:"Ideally your WhatsApp number.",type:"tel"},
 {k:"age",t:"How old are you?",type:"text",ph:"Your age",im:"numeric"},
 {k:"work",t:"What do you do for work?",type:"text",ph:"e.g. I run a logistics company"},
 {k:"goal",t:"What is your ultimate goal in your dating life?",type:"area"},
 {k:"missing",t:"What do you feel is missing or holding you back from achieving successful interactions with women?",type:"area"},
 {k:"soon",t:"How soon are you looking to start making significant changes in your approach to dating?",type:"area"},
 {k:"income",t:"What is your current professional situation?",type:"choice",opts:INCOME}
];
var CONTACT_AFTER=3;
var PREVIEW=/googleusercontent\.com$/.test(location.hostname)||location.href==="about:srcdoc";   // Marie Pages preview: nothing is sent
var LEADS="https://script.google.com/macros/s/AKfycbya0Snk5fbYX-Z6D5nd4txCw4SEQtWQPnTnqLxGB3AKVBc16QVKNYnhXTmmK-xo7GIgBg/exec";
function lead(stage,q){if(!A.email||PREVIEW)return;var u={};["utm_source","utm_medium","utm_campaign","utm_content"].forEach(function(k){var v=QS.get(k);if(v)u[k]=v});if(VID)u.video=VID;var b={t:"apply",pg:(location.pathname.split("/")[1]||"").slice(0,60),email:A.email,first:A.first||"",last:A.last||"",phone:A.phone?fullPhone(A.phone):"",answers:A,stage:stage,s:src(),u:u};if(q!==undefined)b.q=q;try{fetch(LEADS,{method:"POST",mode:"no-cors",headers:{"Content-Type":"text/plain;charset=UTF-8"},body:JSON.stringify(b),keepalive:true}).catch(function(){})}catch(e){}}
var CSS='.apx{position:fixed;inset:0;z-index:99999;display:flex;align-items:flex-start;justify-content:center;padding:4vh 14px;background:rgba(17,17,17,.6);overflow-y:auto;opacity:0;transition:opacity .2s;font:16px/1.5 Inter,system-ui,-apple-system,sans-serif;color:#111;-webkit-font-smoothing:antialiased}'+
'.apx.on{opacity:1}.apx *{box-sizing:border-box;min-width:0}'+
'.apx .apw{position:relative;width:100%;max-width:620px;background:#fff;border-radius:22px;box-shadow:0 30px 80px rgba(0,0,0,.35);transform:translateY(12px);transition:transform .2s,max-width .25s;margin:auto 0}'+
'.apx.on .apw{transform:none}.apx.wide .apw{max-width:1120px}'+
'.apx .apx-x{position:absolute;top:12px;right:12px;width:38px;height:38px;border-radius:50%;border:0;background:#f4f2f2;color:#111;font-size:22px;line-height:1;cursor:pointer;z-index:5}'+
'.apx .aph{padding:30px 30px 0;text-align:center}'+
'.apx .aph .k{display:inline-block;background:#62080E;color:#fff;border-radius:999px;padding:4px 12px;font-size:11px;font-weight:700;letter-spacing:.12em;margin-bottom:10px}'+
'.apx .aph h2{font:900 26px/1.15 Inter,system-ui,sans-serif;letter-spacing:-.035em;margin:0 0 4px}.apx .aph p{margin:0;color:#55504f;font-size:15px}'+
'.apx .bar{height:6px;background:#ece8e8;border-radius:999px;overflow:hidden;margin:20px 30px 0}.apx .bar b{display:block;height:100%;width:0;background:#62080E;transition:width .35s}'+
'.apx .in{padding:22px 30px 30px;min-height:300px}'+
'.apx .back{background:none;border:0;padding:0;color:rgba(17,17,17,.5);font:500 13px Inter,sans-serif;cursor:pointer;margin-bottom:10px;min-height:28px}.apx .back:hover{color:#111}'+
'.apx .q{font:600 21px/1.35 Inter,system-ui,sans-serif;color:#111;margin:0 0 6px}.apx .q i{color:#b3121f;font-style:normal}'+
'.apx .hint{color:rgba(17,17,17,.55);font-size:14px;margin:0 0 14px}'+
'.apx .field{width:100%;border:0;border-bottom:1.5px solid #111;background:transparent;font:18px Inter,sans-serif;color:#111;padding:12px 2px;outline:none;margin-top:12px;border-radius:0}'+
'.apx .field:focus{border-bottom-color:#62080E}.apx textarea.field{resize:vertical;min-height:90px;line-height:1.5}'+
'.apx .tel{display:flex;gap:10px;align-items:flex-end;position:relative}.apx .tel .field{flex:1}'+
'.apx #ccb{display:flex;align-items:center;gap:6px;border:0;border-bottom:1.5px solid #111;background:transparent;font:16px Inter,sans-serif;color:#111;padding:12px 4px;cursor:pointer;white-space:nowrap;min-height:50px}'+
'.apx .fl{font-family:"Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif;font-size:20px;line-height:1}.apx #ccb small{font-size:11px;color:rgba(17,17,17,.5)}'+
'.apx .ccp{position:absolute;top:calc(100% + 6px);left:0;z-index:20;width:min(340px,100%);background:#fff;border:1px solid #e3dddc;border-radius:12px;box-shadow:0 18px 40px -16px rgba(0,0,0,.25);padding:8px}'+
'.apx .ccp input{width:100%;border:1px solid #e3dddc;border-radius:8px;padding:10px 12px;font:15px Inter,sans-serif;outline:none;margin-bottom:6px}'+
'.apx .ccp ul{list-style:none;margin:0;padding:0;max-height:240px;overflow-y:auto;overscroll-behavior:contain}'+
'.apx .ccp li{display:flex;align-items:center;gap:10px;padding:9px 10px;border-radius:8px;cursor:pointer;font-size:15px}.apx .ccp li:hover,.apx .ccp li.on{background:#f7eaea}.apx .ccp li em{margin-left:auto;font-style:normal;color:rgba(17,17,17,.5)}'+
'.apx .opts{display:grid;gap:10px;margin-top:14px}'+
'.apx .opt{display:flex;align-items:center;gap:12px;width:100%;min-height:50px;padding:10px 14px;border-radius:12px;border:1px solid #e3dddc;background:#f8f6f6;color:#111;font:15px Inter,sans-serif;text-align:left;cursor:pointer}'+
'.apx .opt:hover,.apx .opt.sel{border-color:#62080E}.apx .opt.sel{background:#f7eaea}'+
'.apx .opt kbd{flex:none;width:24px;height:24px;display:grid;place-items:center;border-radius:6px;border:1px solid #62080E;color:#62080E;font:600 12px Inter,sans-serif;background:#fff}'+
'.apx .btn{display:flex;align-items:center;justify-content:center;gap:8px;width:100%;min-height:52px;margin-top:22px;border:0;border-radius:999px;background:#62080E;color:#fff!important;font:600 16px Inter,sans-serif;cursor:pointer;text-decoration:none;box-shadow:0 14px 34px rgba(98,8,14,.22)}'+
'.apx .err{color:#b3121f;font-size:14px;min-height:20px;margin-top:8px}'+
'.apx .wait{text-align:center;padding-top:40px}.apx .wait h2{font:700 22px Inter,sans-serif;margin:0 0 18px}'+
'.apx .spin{height:4px;max-width:340px;margin:0 auto 14px;background:#ece8e8;border-radius:4px;overflow:hidden;position:relative}.apx .spin b{position:absolute;inset:0 auto 0 0;width:40%;background:#62080E;animation:apsl 1.1s ease-in-out infinite}'+
'@keyframes apsl{0%{left:-40%}100%{left:100%}}'+
'.apx .calgrid{display:grid;grid-template-columns:minmax(0,1fr);border:1px solid #e3dddc;border-radius:14px;overflow:hidden;margin-top:18px}'+
'.apx .evinfo{padding:24px;border-bottom:1px solid #e3dddc}.apx .evinfo img{width:64px;height:64px;border-radius:50%;object-fit:cover;display:block;margin-bottom:12px}'+
'.apx .evby{font:600 15px Inter,sans-serif;color:rgba(17,17,17,.5)}.apx .evinfo h3{font:800 21px/1.3 Inter,sans-serif;margin:4px 0 14px}'+
'.apx .evmeta{list-style:none;margin:0 0 16px;padding:0;color:rgba(17,17,17,.55);font-size:14px;font-weight:500}.apx .evmeta li{margin:6px 0}'+
'.apx .evdesc{font-size:15px;line-height:1.6}.apx .evdesc p{margin:0 0 10px}.apx .evdesc ol{margin:0;padding-left:20px}.apx .evdesc li{margin:6px 0}'+
'.apx .cal{height:1000px}'+
'@media(min-width:960px){.apx .calgrid{grid-template-columns:360px minmax(0,1fr)}.apx .evinfo{border-bottom:0;border-right:1px solid #e3dddc;padding:30px}.apx .cal{height:700px}}'+
'.apx .alt{background:#f7eaea;border-radius:12px;padding:12px 16px;font-size:14px;margin-top:10px}.apx .alt a{color:#62080E;font-weight:600}'+
'.apx .pack{border:1px solid #e3dddc;border-radius:12px;padding:18px 20px;margin:18px 0}.apx .pack .price{font:800 34px/1 Inter,sans-serif;color:#62080E;margin:4px 0 12px}.apx .pack ul{margin:0;padding-left:20px}.apx .pack li{margin:6px 0}'+
'.apx .cdl{font-size:11px;font-weight:700;letter-spacing:.16em;text-transform:uppercase;color:rgba(17,17,17,.5);margin:16px 0 8px;text-align:center}'+
'.apx .cd{display:flex;justify-content:center;gap:8px}.apx .cd div{flex:1;max-width:96px;background:#f4f2f2;border-radius:10px;padding:8px 4px;text-align:center}'+
'.apx .cd b{display:block;font:900 24px/1.1 Inter,sans-serif;letter-spacing:-.03em;color:#111}.apx .cd span{font-size:10px;color:rgba(17,17,17,.5);text-transform:uppercase;letter-spacing:.1em}'+
'.apx .small{font-size:12px;color:rgba(17,17,17,.5);text-align:center;margin-top:16px;line-height:1.5}.apx .hide{display:none!important}'+
'.apx.solo .aph{display:none}.apx.solo .bar{margin-top:56px}'+
'@media(max-width:600px){.apx{padding:0}.apx .apw{border-radius:0;min-height:100%}.apx .aph{padding:26px 20px 0}.apx .aph h2{font-size:22px}.apx .bar{margin:16px 20px 0}.apx .in{padding:18px 20px 26px}.apx .q{font-size:19px}}';
var CL=[["AF","Afghanistan","93"],["AL","Albania","355"],["DZ","Algeria","213"],["AS","American Samoa","1"],["AD","Andorra","376"],["AO","Angola","244"],["AI","Anguilla","1"],["AG","Antigua and Barbuda","1"],["AR","Argentina","54"],["AM","Armenia","374"],["AW","Aruba","297"],["AU","Australia","61"],["AT","Austria","43"],["AZ","Azerbaijan","994"],["BS","Bahamas","1"],["BH","Bahrain","973"],["BD","Bangladesh","880"],["BB","Barbados","1"],["BY","Belarus","375"],["BE","Belgium","32"],["BZ","Belize","501"],["BJ","Benin","229"],["BM","Bermuda","1"],["BT","Bhutan","975"],["BO","Bolivia","591"],["BQ","Bonaire, Sint Eustatius and Saba","599"],["BA","Bosnia and Herzegovina","387"],["BW","Botswana","267"],["BR","Brazil","55"],["IO","British Indian Ocean Territory","246"],["VG","British Virgin Islands","1"],["BN","Brunei","673"],["BG","Bulgaria","359"],["BF","Burkina Faso","226"],["BI","Burundi","257"],["KH","Cambodia","855"],["CM","Cameroon","237"],["CA","Canada","1"],["CV","Cape Verde","238"],["KY","Cayman Islands","1"],["CF","Central African Republic","236"],["TD","Chad","235"],["CL","Chile","56"],["CN","China","86"],["CX","Christmas Island","61"],["CC","Cocos Islands","61"],["CO","Colombia","57"],["KM","Comoros","269"],["CG","Congo","242"],["CK","Cook Islands","682"],["CR","Costa Rica","506"],["HR","Croatia","385"],["CU","Cuba","53"],["CW","Curaçao","599"],["CY","Cyprus","357"],["CZ","Czech Republic","420"],["CI","Côte d'Ivoire","225"],["DK","Denmark","45"],["DJ","Djibouti","253"],["DM","Dominica","1"],["DO","Dominican Republic","1"],["EC","Ecuador","593"],["EG","Egypt","20"],["SV","El Salvador","503"],["GQ","Equatorial Guinea","240"],["ER","Eritrea","291"],["EE","Estonia","372"],["ET","Ethiopia","251"],["FK","Falkland Islands","500"],["FO","Faroe Islands","298"],["FJ","Fiji","679"],["FI","Finland","358"],["FR","France","33"],["GF","French Guiana","594"],["PF","French Polynesia","689"],["GA","Gabon","241"],["GM","Gambia","220"],["GE","Georgia","995"],["DE","Germany","49"],["GH","Ghana","233"],["GI","Gibraltar","350"],["GR","Greece","30"],["GL","Greenland","299"],["GD","Grenada","1"],["GP","Guadeloupe","590"],["GU","Guam","1"],["GT","Guatemala","502"],["GG","Guernsey","44"],["GN","Guinea","224"],["GW","Guinea-Bissau","245"],["GY","Guyana","592"],["HT","Haiti","509"],["HN","Honduras","504"],["HK","Hong Kong","852"],["HU","Hungary","36"],["IS","Iceland","354"],["IN","India","91"],["ID","Indonesia","62"],["IR","Iran","98"],["IQ","Iraq","964"],["IE","Ireland","353"],["IM","Isle Of Man","44"],["IL","Israel","972"],["IT","Italy","39"],["JM","Jamaica","1"],["JP","Japan","81"],["JE","Jersey","44"],["JO","Jordan","962"],["KZ","Kazakhstan","7"],["KE","Kenya","254"],["KI","Kiribati","686"],["KW","Kuwait","965"],["KG","Kyrgyzstan","996"],["LA","Laos","856"],["LV","Latvia","371"],["LB","Lebanon","961"],["LS","Lesotho","266"],["LR","Liberia","231"],["LY","Libya","218"],["LI","Liechtenstein","423"],["LT","Lithuania","370"],["LU","Luxembourg","352"],["MO","Macao","853"],["MK","Macedonia","389"],["MG","Madagascar","261"],["MW","Malawi","265"],["MY","Malaysia","60"],["MV","Maldives","960"],["ML","Mali","223"],["MT","Malta","356"],["MH","Marshall Islands","692"],["MQ","Martinique","596"],["MR","Mauritania","222"],["MU","Mauritius","230"],["YT","Mayotte","262"],["MX","Mexico","52"],["FM","Micronesia","691"],["MD","Moldova","373"],["MC","Monaco","377"],["MN","Mongolia","976"],["ME","Montenegro","382"],["MS","Montserrat","1"],["MA","Morocco","212"],["MZ","Mozambique","258"],["MM","Myanmar","95"],["NA","Namibia","264"],["NR","Nauru","674"],["NP","Nepal","977"],["NL","Netherlands","31"],["NC","New Caledonia","687"],["NZ","New Zealand","64"],["NI","Nicaragua","505"],["NE","Niger","227"],["NG","Nigeria","234"],["NU","Niue","683"],["NF","Norfolk Island","672"],["KP","North Korea","850"],["MP","Northern Mariana Islands","1"],["NO","Norway","47"],["OM","Oman","968"],["PK","Pakistan","92"],["PW","Palau","680"],["PS","Palestine","970"],["PA","Panama","507"],["PG","Papua New Guinea","675"],["PY","Paraguay","595"],["PE","Peru","51"],["PH","Philippines","63"],["PL","Poland","48"],["PT","Portugal","351"],["PR","Puerto Rico","1"],["QA","Qatar","974"],["RE","Reunion","262"],["RO","Romania","40"],["RU","Russia","7"],["RW","Rwanda","250"],["BL","Saint Barthélemy","590"],["SH","Saint Helena","290"],["KN","Saint Kitts And Nevis","1"],["LC","Saint Lucia","1"],["MF","Saint Martin","590"],["PM","Saint Pierre And Miquelon","508"],["VC","Saint Vincent And The Grenadines","1"],["WS","Samoa","685"],["SM","San Marino","378"],["ST","Sao Tome And Principe","239"],["SA","Saudi Arabia","966"],["SN","Senegal","221"],["RS","Serbia","381"],["SC","Seychelles","248"],["SL","Sierra Leone","232"],["SG","Singapore","65"],["SX","Sint Maarten (Dutch part)","1"],["SK","Slovakia","421"],["SI","Slovenia","386"],["SB","Solomon Islands","677"],["SO","Somalia","252"],["ZA","South Africa","27"],["KR","South Korea","82"],["SS","South Sudan","211"],["ES","Spain","34"],["LK","Sri Lanka","94"],["SD","Sudan","249"],["SR","Suriname","597"],["SJ","Svalbard And Jan Mayen","47"],["SZ","Swaziland","268"],["SE","Sweden","46"],["CH","Switzerland","41"],["SY","Syria","963"],["TW","Taiwan","886"],["TJ","Tajikistan","992"],["TZ","Tanzania","255"],["TH","Thailand","66"],["CD","The Democratic Republic Of Congo","243"],["TL","Timor-Leste","670"],["TG","Togo","228"],["TK","Tokelau","690"],["TO","Tonga","676"],["TT","Trinidad and Tobago","1"],["TN","Tunisia","216"],["TR","Turkey","90"],["TM","Turkmenistan","993"],["TC","Turks And Caicos Islands","1"],["TV","Tuvalu","688"],["VI","U.S. Virgin Islands","1"],["UG","Uganda","256"],["UA","Ukraine","380"],["AE","United Arab Emirates","971"],["GB","United Kingdom","44"],["US","United States","1"],["UY","Uruguay","598"],["UZ","Uzbekistan","998"],["VU","Vanuatu","678"],["VA","Vatican","39"],["VE","Venezuela","58"],["VN","Vietnam","84"],["WF","Wallis And Futuna","681"],["EH","Western Sahara","212"],["YE","Yemen","967"],["ZM","Zambia","260"],["ZW","Zimbabwe","263"],["AX","Åland Islands","358"]];
var MAIN={"1":"US","7":"RU","20":"EG","27":"ZA","30":"GR","31":"NL","32":"BE","33":"FR","34":"ES","36":"HU","39":"IT","40":"RO","41":"CH","43":"AT","44":"GB","45":"DK","46":"SE","47":"NO","48":"PL","49":"DE","51":"PE","52":"MX","53":"CU","54":"AR","55":"BR","56":"CL","57":"CO","58":"VE","60":"MY","61":"AU","62":"ID","63":"PH","64":"NZ","65":"SG","66":"TH","81":"JP","82":"KR","84":"VN","86":"CN","90":"TR","91":"IN","92":"PK","93":"AF","94":"LK","95":"MM","98":"IR","211":"SS","212":"MA","213":"DZ","216":"TN","218":"LY","220":"GM","221":"SN","222":"MR","223":"ML","224":"GN","225":"CI","226":"BF","227":"NE","228":"TG","229":"BJ","230":"MU","231":"LR","232":"SL","233":"GH","234":"NG","235":"TD","236":"CF","237":"CM","238":"CV","239":"ST","240":"GQ","241":"GA","242":"CG","243":"CD","244":"AO","245":"GW","246":"IO","247":"AC","248":"SC","249":"SD","250":"RW","251":"ET","252":"SO","253":"DJ","254":"KE","255":"TZ","256":"UG","257":"BI","258":"MZ","260":"ZM","261":"MG","262":"RE","263":"ZW","264":"NA","265":"MW","266":"LS","267":"BW","268":"SZ","269":"KM","290":"SH","291":"ER","297":"AW","298":"FO","299":"GL","350":"GI","351":"PT","352":"LU","353":"IE","354":"IS","355":"AL","356":"MT","357":"CY","358":"FI","359":"BG","370":"LT","371":"LV","372":"EE","373":"MD","374":"AM","375":"BY","376":"AD","377":"MC","378":"SM","380":"UA","381":"RS","382":"ME","383":"XK","385":"HR","386":"SI","387":"BA","389":"MK","420":"CZ","421":"SK","423":"LI","500":"FK","501":"BZ","502":"GT","503":"SV","504":"HN","505":"NI","506":"CR","507":"PA","508":"PM","509":"HT","590":"GP","591":"BO","592":"GY","593":"EC","594":"GF","595":"PY","596":"MQ","597":"SR","598":"UY","599":"CW","670":"TL","672":"NF","673":"BN","674":"NR","675":"PG","676":"TO","677":"SB","678":"VU","679":"FJ","680":"PW","681":"WF","682":"CK","683":"NU","685":"WS","686":"KI","687":"NC","688":"TV","689":"PF","690":"TK","691":"FM","692":"MH","850":"KP","852":"HK","853":"MO","855":"KH","856":"LA","880":"BD","886":"TW","960":"MV","961":"LB","962":"JO","963":"SY","964":"IQ","965":"KW","966":"SA","967":"YE","968":"OM","970":"PS","971":"AE","972":"IL","973":"BH","974":"QA","975":"BT","976":"MN","977":"NP","992":"TJ","993":"TM","994":"AZ","995":"GE","996":"KG","998":"UZ"};
var BYISO={};CL.forEach(function(c){BYISO[c[0]]=c});
function fl(c){return String.fromCodePoint.apply(null,c.split("").map(function(x){return 127397+x.charCodeAt(0)}))}
var QS=new URLSearchParams(location.search);
var VID=((QS.get("v")||QS.get("utm_content")||"").match(/^[\w-]{1,40}$/)||[""])[0];
var SRC=((QS.get("utm_source")||"").match(/^[\w-]{1,30}$/)||[""])[0];
var A={},i=0,cc="",sent=false,root=null,DEF_SRC="page";
try{var s0=JSON.parse(localStorage.getItem("tsm_apply")||"null");if(s0&&s0.A){A=s0.A;cc=s0.cc||cc}}catch(e){}
function save(){try{localStorage.setItem("tsm_apply",JSON.stringify({A:A,cc:cc}))}catch(e){}}
var PID=(function(){try{var p=localStorage.getItem("tsm_pid");if(!p){p=Math.random().toString(36).slice(2,12)+Date.now().toString(36);localStorage.setItem("tsm_pid",p)}return p}catch(e){return ""}})();
function src(){return SRC||DEF_SRC}
function send(path,obj){if(PREVIEW)return null;try{return fetch(BASE+path,{method:"POST",headers:{"Content-Type":"text/plain;charset=UTF-8"},body:JSON.stringify(obj),keepalive:true})}catch(e){return null}}
function ev(t){var p=send("/api/event",{t:t,v:VID,p:PID,s:src().slice(0,40),c:(QS.get("utm_campaign")||"").slice(0,80),e:(QS.get("e")||"").slice(0,200)});if(p&&p.catch)p.catch(function(){})}
window.addEventListener("message",function(e){if(e.data&&e.data.event==="calendly.event_scheduled"){ev("booked");lead("booked",true);/* after booking he always lands on the "not confirmed yet" page (Calendly's own redirect may stay inside the pop-up) */setTimeout(function(){location.href="/call-confirmed?invitee_first_name="+encodeURIComponent(cap(A.first||""))+"&invitee_email="+encodeURIComponent(A.email||"")},1200)}});
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
function qualified(){return INCOME.indexOf(A.income)>=QUALIFIED_FROM}
function $(id){return root?root.querySelector("#"+id):null}
if(!BYISO[cc]){var nl=((navigator.language||"").split("-")[1]||"").toUpperCase();cc=BYISO[nl]?nl:"US"}
function dialOf(v){var d=v.replace(/^00/,"+").replace(/[^\d+]/g,"");if(d[0]!=="+")return null;var n=d.slice(1);for(var k=3;k>0;k--){var p=n.slice(0,k);if(MAIN[p])return p}return null}
function fullPhone(v){v=String(v||"").trim();if(/^(\+|00)/.test(v))return "+"+v.replace(/^00/,"").replace(/\D/g,"");var n=v.replace(/\D/g,"");var d=BYISO[cc][2];if(d!=="39")n=n.replace(/^0/,"");return "+"+d+n}
function setCC(iso){cc=iso;save();var b=$("ccb");if(b)b.innerHTML='<span class="fl">'+fl(iso)+"</span>+"+BYISO[iso][2]+" <small>▾</small>"}
function ccList(q){q=(q||"").toLowerCase().replace(/^\+/,"");var r=CL.filter(function(c){return !q||c[1].toLowerCase().indexOf(q)>=0||c[2].indexOf(q)===0||c[0].toLowerCase()===q}).sort(function(x,y){return q?(x[1].toLowerCase().indexOf(q)===0?0:1)-(y[1].toLowerCase().indexOf(q)===0?0:1):0});$("ccl").innerHTML=r.map(function(c,j){return '<li role="option" data-c="'+c[0]+'"'+(j===0&&q?' class="on"':"")+'><span class="fl">'+fl(c[0])+"</span>"+esc(c[1])+"<em>+"+c[2]+"</em></li>"}).join("")||"<li>No match</li>"}
function ccOpen(o){var p=$("ccp");if(!p)return;p.classList.toggle("hide",!o);$("ccb").setAttribute("aria-expanded",o);if(o){$("ccs").value="";ccList("");setTimeout(function(){$("ccs").focus()},0)}}
function pickCC(iso){var f=$("f"),old=BYISO[cc][2];setCC(iso);if(f&&/^\+/.test(f.value.trim())){f.value=f.value.trim().replace(new RegExp("^\\+"+old),"+"+BYISO[iso][2])}ccOpen(false);if(f)f.focus()}
function post(stage){var p=send("/api/apply",{stage:stage,answers:A,phone:fullPhone(A.phone),qualified:qualified(),video:VID,source:src(),pid:PID});if(p&&p.catch)p.catch(function(){});return p}
function render(){
  var q=Q[i];
  $("bar").style.width=(i/Q.length*100)+"%";
  var h=(i>0?'<button class="back" id="back" type="button">← Back</button>':"")+'<p class="q" id="ql">'+esc(q.t)+"<i>*</i></p>"+(q.hint?'<p class="hint">'+esc(q.hint)+"</p>":"");
  var v=A[q.k]||"";
  if(q.type==="choice"){h+='<div class="opts" role="radiogroup" aria-labelledby="ql">'+q.opts.map(function(o,j){return '<button type="button" class="opt'+(v===o?" sel":"")+'" data-o="'+j+'" role="radio" aria-checked="'+(v===o)+'"><kbd>'+"ABCDEFG"[j]+"</kbd>"+esc(o)+"</button>"}).join("")+"</div>"}
  else if(q.type==="area"){h+='<textarea class="field" id="f" rows="3" placeholder="Type your answer here…" aria-labelledby="ql">'+esc(v)+"</textarea>"}
  else if(q.type==="tel"){h+='<div class="tel"><button type="button" id="ccb" aria-haspopup="listbox" aria-expanded="false" aria-label="Country code"></button><input class="field" id="f" type="tel" inputmode="tel" autocomplete="tel" name="phone" placeholder="Phone number" value="'+esc(v)+'" aria-labelledby="ql"><div class="ccp hide" id="ccp"><input id="ccs" type="text" placeholder="Search country or code" aria-label="Search country" autocomplete="off"><ul id="ccl" role="listbox"></ul></div></div>'}
  else{var nm={"given-name":"fname","family-name":"lname","email":"email"}[q.ac]||q.k;h+='<input class="field" id="f" type="'+(q.type==="email"?"email":"text")+'" '+(q.im?'inputmode="'+q.im+'"':"")+" "+(q.ac?'autocomplete="'+q.ac+'" name="'+nm+'"':"")+' placeholder="'+esc(q.ph||"")+'" value="'+esc(v)+'" aria-labelledby="ql">'}
  if(q.type!=="choice")h+='<button class="btn" id="next" type="button">Continue →</button>';
  h+='<p class="err" id="err" role="alert"></p>';
  $("box").innerHTML=h;
  if($("back"))$("back").onclick=function(){i--;render()};
  if(q.type==="choice"){Array.prototype.forEach.call($("box").querySelectorAll(".opt"),function(b){b.onclick=function(){A[q.k]=q.opts[+b.getAttribute("data-o")];save();b.classList.add("sel");setTimeout(next,180)}})}
  else{
    var f=$("f");try{f.focus({preventScroll:true})}catch(e){}
    if($("ccb")){setCC(cc);$("ccb").onclick=function(e){e.stopPropagation();ccOpen($("ccp").classList.contains("hide"))};
      $("ccs").oninput=function(e){ccList(e.target.value)};
      $("ccs").onkeydown=function(e){if(e.key==="Enter"){e.preventDefault();var li=$("ccl").querySelector("li[data-c]");if(li)pickCC(li.getAttribute("data-c"))}if(e.key==="Escape")ccOpen(false)};
      $("ccl").onclick=function(e){var li=e.target.closest("li[data-c]");if(li)pickCC(li.getAttribute("data-c"))};
      f.addEventListener("input",function(){var d=dialOf(f.value);if(d&&BYISO[cc][2]!==d)setCC(MAIN[d])});
      var d0=dialOf(f.value);if(d0&&BYISO[cc][2]!==d0)setCC(MAIN[d0]);}
    $("next").onclick=next;
    f.addEventListener("keydown",function(e){if(e.key==="Enter"&&(q.type!=="area"||e.metaKey||e.ctrlKey)){e.preventDefault();next()}});
  }
}
function next(){
  var q=Q[i];
  if(q.type!=="choice"){
    var val=$("f").value.trim();
    if(!val){$("err").textContent="Please answer to continue.";return}
    if(q.type==="email"&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)){$("err").textContent="That email doesn't look right.";return}
    if(q.type==="tel"&&fullPhone(val).replace(/\D/g,"").length<8){$("err").textContent="Add your full phone number.";return}
    A[q.k]=val;save();
    if(Q.indexOf(q)>=2)lead(q.k==="email"?"email":(q.k==="phone"?"contact":"answers"));
    if(i<CONTACT_AFTER){var p=send("/api/event",{t:"partial",p:PID,v:VID,f:A.first||"",l:A.last||"",e:A.email||""});if(p&&p.catch)p.catch(function(){})}
  }
  if(i===0)ev("a_start");
  if(q.k===Q[CONTACT_AFTER].k&&!sent){sent=true;ev("a_contact");post("contact")}
  if(i<Q.length-1){i++;render();return}
  finish();
}
function finish(){
  $("bar").style.width="100%";
  var ok=qualified();
  ev(ok?"a_qualified":"a_pack");lead(ok?"qualified":"pack",ok);var pr=post(ok?"qualified":"pack");
  if(ok&&pr)pr.then(function(r){return r&&r.json()}).then(function(j){if(j&&j.wa){WHATSAPP=j.wa;var c=$("alt");if(c)c.outerHTML=contactLine()}}).catch(function(){});
  $("box").innerHTML='<div class="wait" id="wait"><h2>Please wait</h2><div class="spin"><b></b></div><p class="hint">'+(ok?"Finding the best available times…":"Reviewing your answers…")+'</p></div><div id="stage" class="hide"></div>';
  if(ok){calendar();setTimeout(reveal,1000)}else setTimeout(pack,1000);
}
function reveal(){var w=$("wait"),s=$("stage");if(w)w.remove();if(s)s.classList.remove("hide");root.classList.add("solo","wide");root.scrollTop=0}
function contactLine(){
  var wa=WHATSAPP?' or WhatsApp me at <a href="https://wa.me/'+WHATSAPP+"?text="+encodeURIComponent("Hi Marie, I just applied for The Selection Method and couldn't find a time that works.")+'" target="_blank" rel="noopener">+'+WHATSAPP.replace(/^(971)(\d{2})(\d{3})(\d{4})$/,"$1 $2 $3 $4")+"</a>":"";
  return '<div class="alt" id="alt">Can\'t find a time that works? Email me at <a href="mailto:'+EMAIL+"?subject="+encodeURIComponent("Strategy call: no time slot works")+'">'+EMAIL+"</a>"+wa+", and we'll find a moment to talk.</div>";
}
function cap(s){return String(s||"").trim().replace(/^./,function(c){return c.toUpperCase()})}
function calendar(){
  var u=new URL(CAL);
  u.searchParams.set("name",(A.first+" "+A.last).trim());u.searchParams.set("email",A.email);
  u.searchParams.set("hide_gdpr_banner","1");u.searchParams.set("hide_event_type_details","1");
  var app=[["Phone",fullPhone(A.phone)],["Age",A.age],["Work",A.work],["Goal",A.goal],["Holding him back",A.missing],["How soon",A.soon],["Income",A.income]].filter(function(x){return x[1]}).map(function(x){return x[0]+": "+String(x[1]).trim()}).join("\n");
  u.searchParams.set("a1",app.slice(0,1800));
  u.searchParams.set("primary_color","62080e");
  u.searchParams.set("utm_source",src());u.searchParams.set("utm_medium",(QS.get("utm_medium")||"apply").slice(0,30));u.searchParams.set("utm_campaign","application");u.searchParams.set("utm_term",PID);if(VID)u.searchParams.set("utm_content",VID);
  $("stage").innerHTML='<p class="q">You qualify, '+esc(cap(A.first))+". Schedule your Selection Method call below.</p>"+contactLine()+
   '<div class="calgrid"><aside class="evinfo"><img src="https://yt3.googleusercontent.com/hTTEa95ZXolNi-MJOrKplvw07A2_lbyeFQTZ4AxSM_XZhmFG28dTwbmPqgK_83M0USjg8mME=s160-c-k-c0x00ffffff-no-rj" alt="Marie" width="64" height="64">'+
   '<div class="evby">Dating by Marie</div><h3>The Selection Method - Strategy Session</h3><ul class="evmeta"><li>🕒 45 min</li><li>🎥 Google Meet, link sent after booking</li></ul>'+
   '<div class="evdesc"><p><b>The Selection Method, win in dating like you win everywhere else</b></p><ol><li>I look at where you are now and where you want to be in your dating life.</li><li>I pinpoint the <b>real bottleneck</b> keeping you stuck.</li><li><b>You choose:</b> fix it alone, or with me.</li></ol></div></aside><div class="cal" id="calbox"></div></div>';
  var go=function(){window.Calendly.initInlineWidget({url:u.toString().replace(/\+/g,"%20"),parentElement:$("calbox")})};
  if(window.Calendly)go();else{var sc=document.createElement("script");sc.src="https://assets.calendly.com/assets/external/widget.js";sc.onload=go;document.body.appendChild(sc)}
}
function pack(){
  root.classList.add("solo");root.scrollTop=0;
  var buy='<a class="btn" href="'+PACK_URL+"?prefilled_email="+encodeURIComponent(A.email)+'" target="_blank" rel="noopener" id="packbuy">Get the 3 sessions →</a>';
  $("box").innerHTML='<p class="q">Thank you, '+esc(cap(A.first))+'.</p><p class="hint">Right now, the 6-month program isn\'t the right fit for where you are. But you don\'t have to figure this out alone. Here\'s where to start.</p>'+
   '<div class="pack"><strong>3 private coaching sessions with Marie</strong><div class="price">'+PACK_PRICE+'</div><ul><li>Three 45-minute 1:1 calls on Google Meet</li><li>We work on your real bottleneck, built around your situation</li><li>Completely confidential, no judgment</li></ul>'+
   '<div class="cdl" id="pkcdl">This offer ends in</div><div class="cd" id="pkcd"><div><b data-k="h">48</b><span>Hours</span></div><div><b data-k="m">00</b><span>Minutes</span></div><div><b data-k="s">00</b><span>Seconds</span></div></div></div>'+buy+
   '<p class="small"><b>This offer is reserved for you for 48 hours.</b> Secure payment by Stripe. Within 24 hours of payment, I reach out personally to book your first session.</p>';
  var pb=$("packbuy");if(pb)pb.onclick=function(){ev("a_packclick")};
  /* live 48-hour countdown, same end time as the $1,000 page and the emails (kept in this browser) */
  var KEY="mp_pack_until",now=Date.now(),until=0;try{until=Number(localStorage.getItem(KEY))||0}catch(e){}
  if(!(until>now&&until<now+49*3600e3))until=now+48*3600e3;try{localStorage.setItem(KEY,String(until))}catch(e){}
  var pad=function(n){return n<10?"0"+n:String(n)};
  var tick=function(){var cd=$("pkcd");if(!cd){clearInterval(t);return}var ms=until-Date.now();
    if(ms<=0){clearInterval(t);cd.style.display="none";$("pkcdl").textContent="This offer has ended.";if(pb)pb.style.display="none";return}
    var h=Math.floor(ms/3600e3),m=Math.floor(ms%3600e3/6e4),x=Math.floor(ms%6e4/1e3);
    cd.querySelector('[data-k="h"]').textContent=pad(h);cd.querySelector('[data-k="m"]').textContent=pad(m);cd.querySelector('[data-k="s"]').textContent=pad(x)};
  var t=setInterval(tick,1000);tick();
}
function close(){if(!root)return;var r=root;r.classList.remove("on");document.documentElement.style.overflow="";document.removeEventListener("keydown",onKey);setTimeout(function(){r.remove()},200);root=null}
function onKey(e){if(e.key==="Escape")close()}
function open(source,at){
  if(root)return;DEF_SRC=source||DEF_SRC;i=at||0;sent=i>CONTACT_AFTER;
  if(!document.getElementById("apx-css")){var st=document.createElement("style");st.id="apx-css";st.textContent=CSS;document.head.appendChild(st)}
  root=document.createElement("div");root.className="apx";root.setAttribute("role","dialog");root.setAttribute("aria-modal","true");
  root.innerHTML='<div class="apw"><button type="button" class="apx-x" aria-label="Close">×</button>'+
    '<div class="aph"><span class="k">STEP 1</span><h2>Fill in the form to see if you qualify</h2><p>It takes 2 minutes. I read every application myself.</p></div>'+
    '<div class="bar"><b id="bar"></b></div><div class="in" id="box" aria-live="polite"></div></div>';
  document.body.appendChild(root);document.documentElement.style.overflow="hidden";
  requestAnimationFrame(function(){root.classList.add("on")});
  root.querySelector(".apx-x").onclick=close;
  root.addEventListener("click",function(e){if(e.target===root)close();if(!e.target.closest("#ccp,#ccb"))ccOpen(false)});
  document.addEventListener("keydown",onKey);
  if(!window.__mpVisit){window.__mpVisit=1;ev("a_visit")}if(i>=Q.length){i=Q.length-1;finish()}else render();
}
window.MPApply={open:open,close:close};
/* every visit of the page counts as a visit (per video via utm_content), like the old /apply page did, for YouTube HQ */
if(!PREVIEW&&!QS.get("resume")&&!window.__mpVisit){window.__mpVisit=1;ev("a_visit")}
/* "Finish your application" link from the follow-up emails (2026-12-06): fills in what he already answered, opens where he stopped */
(function(){var tok=QS.get("resume");if(!tok||PREVIEW)return;
  try{var u=new URL(location.href);u.searchParams.delete("resume");history.replaceState(null,"",u.toString())}catch(e){}
  // open the form at once with a loading step, so he never sees the page without it (2026-12-06)
  var shown=false,show=function(){if(shown)return;shown=true;open("resume",0);var b=$("box");if(b&&!A.email)b.innerHTML='<div class="wait" id="wait"><h2>Loading your answers</h2><div class="spin"><b></b></div><p class="hint">One moment, you continue where you stopped.</p></div>'};
  if(document.body)show();else document.addEventListener("DOMContentLoaded",show);
  var goTo=function(at){if(!root){open("resume",at);return}i=at;sent=at>CONTACT_AFTER;if(i>=Q.length){i=Q.length-1;finish()}else render()};
  fetch(LEADS+"?resume="+encodeURIComponent(tok)).then(function(r){return r.json()}).then(function(d){
    if(!d||!d.ok){goTo(0);return}
    A={first:d.first||"",last:d.last||"",email:d.email||"",phone:d.phone||""};var an=d.answers||{};Object.keys(an).forEach(function(k){A[k]=an[k]});save();
    var at=0;while(at<Q.length&&A[Q[at].k])at++;
    var go=function(){show();goTo(at)};if(document.body)go();else document.addEventListener("DOMContentLoaded",go);
  }).catch(function(){goTo(0)});
})();
document.addEventListener("click",function(e){
  var a=e.target.closest&&e.target.closest('a[href*="selection-audit.datingbymarie.workers.dev/apply"]');
  if(!a||e.metaKey||e.ctrlKey)return;
  e.preventDefault();var s="";try{s=new URL(a.href).searchParams.get("utm_source")||""}catch(x){}
  open(s||"page");
},true);
})();
