(self.webpackChunk_N_E=self.webpackChunk_N_E||[]).push([[2920],{283:(e,a,t)=>{"use strict";t.d(a,{i8:()=>s,ne:()=>o,pd:()=>r});let n={AF:"Africa",AS:"Asia",EU:"Europe",NA:"North America",SA:"South America",OC:"Oceania"},i=`Afghanistan|93|AS
Albania|355|EU
Algeria|213|AF
Andorra|376|EU
Angola|244|AF
Antigua and Barbuda|1 268|NA
Argentina|54|SA
Armenia|374|AS
Australia|61|OC
Austria|43|EU
Azerbaijan|994|AS
Bahamas|1 242|NA
Bahrain|973|AS
Bangladesh|880|AS
Barbados|1 246|NA
Belarus|375|EU
Belgium|32|EU
Belize|501|NA
Benin|229|AF
Bhutan|975|AS
Bolivia|591|SA
Bosnia and Herzegovina|387|EU
Botswana|267|AF
Brazil|55|SA
Brunei|673|AS
Bulgaria|359|EU
Burkina Faso|226|AF
Burundi|257|AF
Cambodia|855|AS
Cameroon|237|AF
Canada|1|NA
Cape Verde|238|AF
Central African Republic|236|AF
Chad|235|AF
Chile|56|SA
China|86|AS
Colombia|57|SA
Comoros|269|AF
Congo|242|AF
Costa Rica|506|NA
C\xf4te d’Ivoire|225|AF
Croatia|385|EU
Cuba|53|NA
Cyprus|357|EU
Czechia|420|EU
Democratic Republic of the Congo|243|AF
Denmark|45|EU
Djibouti|253|AF
Dominica|1 767|NA
Dominican Republic|1 809|NA
Ecuador|593|SA
Egypt|20|AF
El Salvador|503|NA
Equatorial Guinea|240|AF
Eritrea|291|AF
Estonia|372|EU
Eswatini|268|AF
Ethiopia|251|AF
Fiji|679|OC
Finland|358|EU
France|33|EU
Gabon|241|AF
Gambia|220|AF
Georgia|995|AS
Germany|49|EU
Ghana|233|AF
Greece|30|EU
Grenada|1 473|NA
Guatemala|502|NA
Guinea|224|AF
Guinea-Bissau|245|AF
Guyana|592|SA
Haiti|509|NA
Honduras|504|NA
Hong Kong|852|AS
Hungary|36|EU
Iceland|354|EU
India|91|AS
Indonesia|62|AS
Iran|98|AS
Iraq|964|AS
Ireland|353|EU
Israel|972|AS
Italy|39|EU
Jamaica|1 876|NA
Japan|81|AS
Jordan|962|AS
Kazakhstan|7|AS
Kenya|254|AF
Kiribati|686|OC
Kosovo|383|EU
Kuwait|965|AS
Kyrgyzstan|996|AS
Laos|856|AS
Latvia|371|EU
Lebanon|961|AS
Lesotho|266|AF
Liberia|231|AF
Libya|218|AF
Liechtenstein|423|EU
Lithuania|370|EU
Luxembourg|352|EU
Madagascar|261|AF
Malawi|265|AF
Malaysia|60|AS
Maldives|960|AS
Mali|223|AF
Malta|356|EU
Marshall Islands|692|OC
Mauritania|222|AF
Mauritius|230|AF
Mexico|52|NA
Micronesia|691|OC
Moldova|373|EU
Monaco|377|EU
Mongolia|976|AS
Montenegro|382|EU
Morocco|212|AF
Mozambique|258|AF
Myanmar|95|AS
Namibia|264|AF
Nauru|674|OC
Nepal|977|AS
Netherlands|31|EU
New Zealand|64|OC
Nicaragua|505|NA
Niger|227|AF
Nigeria|234|AF
North Korea|850|AS
North Macedonia|389|EU
Norway|47|EU
Oman|968|AS
Pakistan|92|AS
Palau|680|OC
Palestine|970|AS
Panama|507|NA
Papua New Guinea|675|OC
Paraguay|595|SA
Peru|51|SA
Philippines|63|AS
Poland|48|EU
Portugal|351|EU
Qatar|974|AS
Romania|40|EU
Russia|7|EU
Rwanda|250|AF
Saint Kitts and Nevis|1 869|NA
Saint Lucia|1 758|NA
Saint Vincent and the Grenadines|1 784|NA
Samoa|685|OC
San Marino|378|EU
S\xe3o Tom\xe9 and Pr\xedncipe|239|AF
Saudi Arabia|966|AS
Senegal|221|AF
Serbia|381|EU
Seychelles|248|AF
Sierra Leone|232|AF
Singapore|65|AS
Slovakia|421|EU
Slovenia|386|EU
Solomon Islands|677|OC
Somalia|252|AF
South Africa|27|AF
South Korea|82|AS
South Sudan|211|AF
Spain|34|EU
Sri Lanka|94|AS
Sudan|249|AF
Suriname|597|SA
Sweden|46|EU
Switzerland|41|EU
Syria|963|AS
Taiwan|886|AS
Tajikistan|992|AS
Tanzania|255|AF
Thailand|66|AS
Timor-Leste|670|AS
Togo|228|AF
Tonga|676|OC
Trinidad and Tobago|1 868|NA
Tunisia|216|AF
Turkey|90|EU
Turkmenistan|993|AS
Tuvalu|688|OC
Uganda|256|AF
Ukraine|380|EU
United Arab Emirates|971|AS
United Kingdom|44|EU
United States|1|NA
Uruguay|598|SA
Uzbekistan|998|AS
Vanuatu|678|OC
Vatican City|379|EU
Venezuela|58|SA
Vietnam|84|AS
Yemen|967|AS
Zambia|260|AF
Zimbabwe|263|AF`.split("\n").map(e=>{let[a,t,i]=e.split("|");return{name:a,dial:`+${t}`,continent:n[i]}}),r=i.map(e=>e.name),l=new Map(i.map(e=>[e.name,e]));function s(e){return l.get(e)}let o=i.map(e=>({value:e.name,label:`${e.name} (${e.dial})`}))},1070:(e,a,t)=>{Promise.resolve().then(t.t.bind(t,8500,23)),Promise.resolve().then(t.t.bind(t,8437,23)),Promise.resolve().then(t.bind(t,2664))},2664:(e,a,t)=>{"use strict";t.d(a,{Form:()=>s,v:()=>l,w:()=>o});var n=t(5155),i=t(2115),r=t(283);let l="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-slate-900 placeholder:text-slate-400 focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20";function s({action:e,fields:a,submitLabel:t,hidden:d,ui:m={submitted:"Submitted",sending:"Sending…",select:"Select…"}}){let[c,A,u]=(0,i.useActionState)(e,{ok:!1,message:""}),b=a.filter(e=>e.storageKey);(0,i.useEffect)(()=>{for(let e of b)try{let a=document.getElementById(`f-${e.name}`),t=localStorage.getItem(e.storageKey);a&&!a.value&&t&&(a.value=t)}catch{}},[]);let[p,h]=(0,i.useState)({});return((0,i.useEffect)(()=>{c.ok&&c.redirect&&window.location.assign(c.redirect)},[c.ok,c.redirect]),c.ok)?(0,n.jsxs)("div",{role:"status",className:"rounded-2xl bg-emerald-50 p-8 text-emerald-900 ring-1 ring-emerald-200",children:[(0,n.jsx)("p",{className:"text-lg font-semibold",children:m.submitted}),(0,n.jsx)("p",{className:"mt-2",children:c.message}),c.redirect&&(0,n.jsx)("a",{href:c.redirect,className:"mt-4 inline-block rounded-full bg-brand px-6 py-2.5 font-semibold text-white hover:bg-brand-dark",children:m.pay??"Continue to payment"})]}):(0,n.jsxs)("form",{action:A,className:"grid gap-5 sm:grid-cols-2",noValidate:!0,children:[d&&Object.entries(d).map(([e,a])=>(0,n.jsx)("input",{type:"hidden",name:e,value:a},e)),a.map(e=>{if("section"===e.type)return(0,n.jsx)(o,{title:e.label,text:e.hint},e.name);let a=`f-${e.name}`,t=c.errors?.[e.name],i={id:a,name:e.name,required:e.required,placeholder:e.placeholder,defaultValue:e.defaultValue,"aria-invalid":!!t||void 0,"aria-describedby":t?`${a}-error`:e.hint?`${a}-hint`:void 0,className:`${l} ${t?"border-red-500":""}`};return"checkbox"===e.type?(0,n.jsxs)("div",{className:"sm:col-span-2",children:[(0,n.jsxs)("label",{className:`flex items-start gap-3 rounded-xl bg-slate-50 p-4 text-sm text-slate-800 ring-1 ${t?"ring-red-400":"ring-slate-200"}`,children:[(0,n.jsx)("input",{id:a,type:"checkbox",name:e.name,value:"yes","aria-invalid":!!t||void 0,className:"mt-0.5 h-4 w-4 shrink-0 accent-[var(--brand)]"}),(0,n.jsxs)("span",{children:[e.label,e.required&&(0,n.jsx)("span",{className:"text-red-600",children:" *"})]})]}),t&&(0,n.jsx)("p",{className:"mt-1.5 text-sm text-red-600",children:t})]},e.name):(0,n.jsxs)("div",{className:e.full||"textarea"===e.type?"sm:col-span-2":"",children:[(0,n.jsxs)("label",{htmlFor:a,className:"text-sm font-medium text-slate-800",children:[e.label,e.required&&(0,n.jsx)("span",{className:"text-red-600",children:" *"})]}),e.link&&(0,n.jsxs)("a",{href:e.link.href,className:"ml-3 text-sm font-semibold text-brand underline",children:[e.link.label," →"]}),"textarea"===e.type?(0,n.jsx)("textarea",{rows:5,...i}):"select"===e.type?(0,n.jsxs)("select",{...i,children:[(0,n.jsx)("option",{value:"",children:m.select}),e.options?.map(e=>{let a="string"==typeof e?{value:e,label:e}:e;return(0,n.jsx)("option",{value:a.value,children:a.label},a.value)})]}):"phone"===e.type?(0,n.jsxs)("div",{className:"grid grid-cols-[minmax(0,2fr)_minmax(0,3fr)] gap-2",children:[(0,n.jsxs)("select",{name:`${e.name}Country`,"aria-label":"Country code",required:e.required,defaultValue:"",className:`${l} ${c.errors?.[`${e.name}Country`]?"border-red-500":""}`,children:[(0,n.jsx)("option",{value:"",children:m.code??"Code"}),r.ne.map(e=>(0,n.jsx)("option",{value:e.value,children:e.label},e.value))]}),(0,n.jsx)("input",{type:"tel",autoComplete:"tel-national",...i})]}):"file"===e.type?(0,n.jsx)("input",{...i,defaultValue:void 0,type:"file",accept:e.accept,onChange:e.reject?a=>{let t=(a.currentTarget.files?.length??0)>0;t&&(a.currentTarget.value=""),h(a=>({...a,[e.name]:t}))}:void 0,className:`${i.className} file:mr-3 file:rounded-md file:border-0 file:bg-brand/10 file:px-3 file:py-1 file:text-sm file:font-semibold file:text-brand`}):(0,n.jsx)("input",{type:e.type??"text",...i}),e.reject&&(p[e.name]||t)&&(0,n.jsxs)("div",{role:"alert",className:"mt-2 rounded-lg bg-amber-50 p-3 text-sm text-amber-900 ring-1 ring-amber-200",children:[e.reject.message," ",(0,n.jsxs)("a",{href:e.reject.href,className:"font-semibold text-brand underline",children:[e.reject.linkLabel," →"]})]}),e.hint&&!t&&(0,n.jsx)("p",{id:`${a}-hint`,className:"mt-1.5 text-xs text-slate-500",children:e.hint}),"phone"===e.type&&c.errors?.[`${e.name}Country`]&&!t&&(0,n.jsx)("p",{className:"mt-1.5 text-sm text-red-600",children:c.errors[`${e.name}Country`]}),t&&!e.reject&&(0,n.jsx)("p",{id:`${a}-error`,className:"mt-1.5 text-sm text-red-600",children:t})]},e.name)}),(0,n.jsxs)("div",{className:"sm:col-span-2",children:[c.message&&!c.ok&&(0,n.jsx)("p",{role:"alert",className:"mb-4 text-sm font-medium text-red-600",children:c.message}),(0,n.jsx)("button",{type:"submit",disabled:u,className:"w-full rounded-full bg-brand px-8 py-3 font-semibold text-white transition-colors hover:bg-brand-dark disabled:opacity-60 sm:w-auto",children:u?m.sending:t})]})]})}function o({title:e,text:a}){return(0,n.jsxs)("div",{className:"border-b border-slate-200 pb-2 pt-3 sm:col-span-2",children:[(0,n.jsx)("h3",{className:"text-lg font-bold text-brand-dark",children:e}),a&&(0,n.jsx)("p",{className:"mt-1 text-sm text-slate-600",children:a})]})}}},e=>{e.O(0,[8500,8437,8441,3794,7358],()=>e(e.s=1070)),_N_E=e.O()}]);