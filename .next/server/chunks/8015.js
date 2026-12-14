"use strict";exports.id=8015,exports.ids=[8015],exports.modules={16056:(a,b,c)=>{c.d(b,{a:()=>j,r:()=>i});var d=c(91986),e=c(20903),f=c(31211);let g="pricing";async function h(){return(await (0,e.Lf)()).collection(e._f.content)}let i=(0,d.cache)(async()=>{try{let a=await (await h()).findOne({key:g}),b=a?.value??{};return{...f.qS,...b,visaTypes:b.visaTypes?.length?b.visaTypes.map(a=>({...a,fee:a.fee??0})):f.qS.visaTypes,routeFees:{...f.qS.routeFees,...b.routeFees},countryVisas:b.countryVisas?.length?b.countryVisas:f.qS.countryVisas,paymentMethods:b.paymentMethods?.length?b.paymentMethods:f.qS.paymentMethods}}catch(a){if(a instanceof e.$J)return f.qS;throw a}});async function j(a,b){await (await h()).updateOne({key:g},{$set:{key:g,value:a,updatedAt:new Date,updatedBy:b}},{upsert:!0})}},51799:(a,b,c)=>{c.d(b,{FR:()=>j,Mp:()=>h,tt:()=>i});var d=c(91986),e=c(20903),f=c(75690);async function g(){return(await (0,e.Lf)()).collection(e._f.content)}let h=(0,d.cache)(async a=>{try{let b=await (await g()).findOne({key:`form:${a}`});return{fields:b?.value?.fields??{},custom:b?.value?.custom??[]}}catch(a){if(a instanceof e.$J)return f.bi;throw a}});async function i(a){return(0,f.Ju)((0,f.KS)(a),await h(a))}async function j(a,b,c){await (await g()).updateOne({key:`form:${a}`},{$set:{key:`form:${a}`,value:b,updatedAt:new Date,updatedBy:c}},{upsert:!0})}},62477:(a,b,c)=>{c.d(b,{i8:()=>h,ne:()=>i,pd:()=>f});let d={AF:"Africa",AS:"Asia",EU:"Europe",NA:"North America",SA:"South America",OC:"Oceania"},e=`Afghanistan|93|AS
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
Zimbabwe|263|AF`.split("\n").map(a=>{let[b,c,e]=a.split("|");return{name:b,dial:`+${c}`,continent:d[e]}}),f=e.map(a=>a.name),g=new Map(e.map(a=>[a.name,a]));function h(a){return g.get(a)}let i=e.map(a=>({value:a.name,label:`${a.name} (${a.dial})`}))},75690:(a,b,c)=>{c.d(b,{ED:()=>l,Ju:()=>i,K3:()=>e,KS:()=>g,Le:()=>m,NX:()=>f,SP:()=>j,Xy:()=>d,bi:()=>h,gx:()=>k,w6:()=>n});let d=[{id:"text",label:"Short text"},{id:"textarea",label:"Long text"},{id:"email",label:"Email"},{id:"tel",label:"Phone"},{id:"number",label:"Number"},{id:"date",label:"Date"},{id:"select",label:"Dropdown"},{id:"file",label:"File upload"},{id:"section",label:"Section heading"}],e=/^custom_[a-z0-9]{1,24}$/,f=[{id:"visa",title:"Visa application",description:"The five-step application at /visa-application.",page:"/visa-application",inbox:"visa",sections:[{id:"personal",label:"Step 1 \xb7 Personal information"},{id:"travel",label:"Step 2 \xb7 Travel information"},{id:"documents",label:"Step 3 \xb7 Supporting documents"}],fields:[{key:"firstName",label:"First name",required:!0,section:"personal"},{key:"middleName",label:"Middle name",required:!1,section:"personal"},{key:"lastName",label:"Last name",required:!0,section:"personal"},{key:"birthDate",label:"Date of birth",required:!0,section:"personal"},{key:"gender",label:"Gender",required:!0,section:"personal"},{key:"nationality",label:"Nationality",required:!0,section:"personal"},{key:"passport",label:"Passport number",required:!0,section:"personal"},{key:"issueDate",label:"Date of issue",required:!0,section:"personal"},{key:"expiryDate",label:"Date of expiry",required:!0,section:"personal"},{key:"issuePlace",label:"Place of issue",required:!0,section:"personal"},{key:"authority",label:"Issuing authority",required:!0,section:"personal"},{key:"email",label:"Email address",required:!0,section:"personal"},{key:"phone",label:"Phone number (with country code)",required:!0,section:"personal"},{key:"address1",label:"Address line 1",required:!0,section:"personal"},{key:"address2",label:"Address line 2",required:!1,section:"personal"},{key:"city",label:"City",required:!0,section:"personal"},{key:"province",label:"State / Province",required:!0,section:"personal"},{key:"postal",label:"Postal / Zip code",required:!0,section:"personal"},{key:"homeCountry",label:"Country (address)",required:!0,section:"personal"},{key:"originCountry",label:"Departure country",required:!0,section:"travel"},{key:"country",label:"Destination country",required:!0,core:!0,section:"travel"},{key:"visaType",label:"Visa type",required:!0,core:!0,section:"travel"},{key:"startDate",label:"Preferred start date",required:!1,section:"travel"},{key:"applicants",label:"Number of applicants",required:!0,section:"travel"},{key:"employment",label:"Current employment status (not asked for student visas)",required:!0,section:"travel"},{key:"occupation",label:"Occupation (not asked for student visas)",required:!0,section:"travel"},{key:"employer",label:"Employer / Company name (not asked for student visas)",required:!1,section:"travel"},{key:"income",label:"Monthly income (not asked for student visas)",required:!1,section:"travel"},{key:"doc_passport",label:"Passport bio page",required:!0,section:"documents"},{key:"doc_certificates",label:"Relevant certificates",required:!1,section:"documents"},{key:"doc_photo",label:"Passport-sized photograph",required:!0,section:"documents"},{key:"paymentMethod",label:"Payment method",required:!0,core:!0}]},{id:"ticket",title:"Air ticket booking",description:"The booking request at /air-ticket-booking.",page:"/air-ticket-booking",inbox:"tickets",fields:[{key:"from",label:"Departure country",required:!0,core:!0},{key:"to",label:"Destination",required:!0,core:!0},{key:"departDate",label:"Departure date",required:!0},{key:"returnDate",label:"Return date",required:!1},{key:"passengers",label:"Passengers",required:!0},{key:"travelClass",label:"Travel class",required:!0},{key:"passengerDetails",label:"Passenger details (name, date of birth, gender, nationality, passport number, expiry and country, for each passenger)",required:!0},{key:"email",label:"Email address",required:!0},{key:"phone",label:"Phone (with country code)",required:!0},{key:"homeAddress",label:"Home address",required:!0},{key:"stayAddress",label:"Address where you will stay at the destination (hotel / host)",required:!1},{key:"passportFile",label:"Travelling passport (bio page)",required:!0},{key:"notes",label:"Additional notes",required:!1}]},{id:"application",title:"Job application",description:"The “Apply for this job” form on every job page.",page:"/jobs",inbox:"applications",fields:[{key:"name",label:"Full name",required:!0},{key:"email",label:"Email",required:!0},{key:"phone",label:"Phone",required:!0},{key:"location",label:"Current location",required:!1},{key:"cv",label:"CV (PDF or Word, max 4 MB)",required:!0},{key:"coverLetter",label:"Cover letter (PDF or Word, max 4 MB)",required:!1},{key:"message",label:"Notes",required:!1}]},{id:"contact",title:"Contact us",description:"The message form at /contact-us.",page:"/contact-us",inbox:"messages",fields:[{key:"name",label:"Full name",required:!0},{key:"email",label:"Email",required:!0},{key:"phone",label:"Phone",required:!1},{key:"country",label:"Country",required:!1},{key:"topic",label:"I am…",required:!1},{key:"message",label:"Message",required:!0}]},{id:"staff",title:"Request staff",description:"The employer form at /employers/request-staff.",page:"/employers/request-staff",inbox:"requests",fields:[{key:"name",label:"Your name",required:!0},{key:"company",label:"Company",required:!0},{key:"email",label:"Work email",required:!0},{key:"phone",label:"Phone",required:!1},{key:"service",label:"Service",required:!1},{key:"industry",label:"Industry",required:!1},{key:"role",label:"Role(s) you're hiring for",required:!0},{key:"headcount",label:"Number of people",required:!1},{key:"start",label:"Ideal start date",required:!1},{key:"details",label:"Tell us more",required:!0}]}];function g(a){return f.find(b=>b.id===a)}let h={fields:{},custom:[]};function i(a,b){let c={};for(let d of a.fields){let a=b.fields[d.key]??{};c[d.key]={shown:d.core||!a.hidden,required:a.required??d.required}}return{fields:c,custom:b.custom}}function j(a,b){return a.fields[b]?.shown??!0}function k(a,b){let c=a.fields[b];return c?c.shown&&c.required:a.custom.some(a=>a.key===b&&a.required)}function l(a){return a.custom.flatMap(a=>[a.label,a.hint,...a.options]).filter(Boolean)}let m=["application/pdf","image/jpeg","image/png","image/webp","application/msword","application/vnd.openxmlformats-officedocument.wordprocessingml.document"],n=".pdf,.jpg,.jpeg,.png,.webp,.doc,.docx"},77968:(a,b,c)=>{c.d(b,{Form:()=>h,v:()=>g,w:()=>i});var d=c(48249),e=c(67484),f=c(62477);let g="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-slate-900 placeholder:text-slate-400 focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20";function h({action:a,fields:b,submitLabel:c,hidden:j,ui:k={submitted:"Submitted",sending:"Sending…",select:"Select…"}}){let[l,m,n]=(0,e.useActionState)(a,{ok:!1,message:""});b.filter(a=>a.storageKey);let[o,p]=(0,e.useState)({});return l.ok?(0,d.jsxs)("div",{role:"status",className:"rounded-2xl bg-emerald-50 p-8 text-emerald-900 ring-1 ring-emerald-200",children:[(0,d.jsx)("p",{className:"text-lg font-semibold",children:k.submitted}),(0,d.jsx)("p",{className:"mt-2",children:l.message}),l.redirect&&(0,d.jsx)("a",{href:l.redirect,className:"mt-4 inline-block rounded-full bg-brand px-6 py-2.5 font-semibold text-white hover:bg-brand-dark",children:k.pay??"Continue to payment"})]}):(0,d.jsxs)("form",{action:m,className:"grid gap-5 sm:grid-cols-2",noValidate:!0,children:[j&&Object.entries(j).map(([a,b])=>(0,d.jsx)("input",{type:"hidden",name:a,value:b},a)),b.map(a=>{if("section"===a.type)return(0,d.jsx)(i,{title:a.label,text:a.hint},a.name);let b=`f-${a.name}`,c=l.errors?.[a.name],e={id:b,name:a.name,required:a.required,placeholder:a.placeholder,defaultValue:a.defaultValue,"aria-invalid":!!c||void 0,"aria-describedby":c?`${b}-error`:a.hint?`${b}-hint`:void 0,className:`${g} ${c?"border-red-500":""}`};return"checkbox"===a.type?(0,d.jsxs)("div",{className:"sm:col-span-2",children:[(0,d.jsxs)("label",{className:`flex items-start gap-3 rounded-xl bg-slate-50 p-4 text-sm text-slate-800 ring-1 ${c?"ring-red-400":"ring-slate-200"}`,children:[(0,d.jsx)("input",{id:b,type:"checkbox",name:a.name,value:"yes","aria-invalid":!!c||void 0,className:"mt-0.5 h-4 w-4 shrink-0 accent-[var(--brand)]"}),(0,d.jsxs)("span",{children:[a.label,a.required&&(0,d.jsx)("span",{className:"text-red-600",children:" *"})]})]}),c&&(0,d.jsx)("p",{className:"mt-1.5 text-sm text-red-600",children:c})]},a.name):(0,d.jsxs)("div",{className:a.full||"textarea"===a.type?"sm:col-span-2":"",children:[(0,d.jsxs)("label",{htmlFor:b,className:"text-sm font-medium text-slate-800",children:[a.label,a.required&&(0,d.jsx)("span",{className:"text-red-600",children:" *"})]}),a.link&&(0,d.jsxs)("a",{href:a.link.href,className:"ml-3 text-sm font-semibold text-brand underline",children:[a.link.label," →"]}),"textarea"===a.type?(0,d.jsx)("textarea",{rows:5,...e}):"select"===a.type?(0,d.jsxs)("select",{...e,children:[(0,d.jsx)("option",{value:"",children:k.select}),a.options?.map(a=>{let b="string"==typeof a?{value:a,label:a}:a;return(0,d.jsx)("option",{value:b.value,children:b.label},b.value)})]}):"phone"===a.type?(0,d.jsxs)("div",{className:"grid grid-cols-[minmax(0,2fr)_minmax(0,3fr)] gap-2",children:[(0,d.jsxs)("select",{name:`${a.name}Country`,"aria-label":"Country code",required:a.required,defaultValue:"",className:`${g} ${l.errors?.[`${a.name}Country`]?"border-red-500":""}`,children:[(0,d.jsx)("option",{value:"",children:k.code??"Code"}),f.ne.map(a=>(0,d.jsx)("option",{value:a.value,children:a.label},a.value))]}),(0,d.jsx)("input",{type:"tel",autoComplete:"tel-national",...e})]}):"file"===a.type?(0,d.jsx)("input",{...e,defaultValue:void 0,type:"file",accept:a.accept,onChange:a.reject?b=>{let c=(b.currentTarget.files?.length??0)>0;c&&(b.currentTarget.value=""),p(b=>({...b,[a.name]:c}))}:void 0,className:`${e.className} file:mr-3 file:rounded-md file:border-0 file:bg-brand/10 file:px-3 file:py-1 file:text-sm file:font-semibold file:text-brand`}):(0,d.jsx)("input",{type:a.type??"text",...e}),a.reject&&(o[a.name]||c)&&(0,d.jsxs)("div",{role:"alert",className:"mt-2 rounded-lg bg-amber-50 p-3 text-sm text-amber-900 ring-1 ring-amber-200",children:[a.reject.message," ",(0,d.jsxs)("a",{href:a.reject.href,className:"font-semibold text-brand underline",children:[a.reject.linkLabel," →"]})]}),a.hint&&!c&&(0,d.jsx)("p",{id:`${b}-hint`,className:"mt-1.5 text-xs text-slate-500",children:a.hint}),"phone"===a.type&&l.errors?.[`${a.name}Country`]&&!c&&(0,d.jsx)("p",{className:"mt-1.5 text-sm text-red-600",children:l.errors[`${a.name}Country`]}),c&&!a.reject&&(0,d.jsx)("p",{id:`${b}-error`,className:"mt-1.5 text-sm text-red-600",children:c})]},a.name)}),(0,d.jsxs)("div",{className:"sm:col-span-2",children:[l.message&&!l.ok&&(0,d.jsx)("p",{role:"alert",className:"mb-4 text-sm font-medium text-red-600",children:l.message}),(0,d.jsx)("button",{type:"submit",disabled:n,className:"w-full rounded-full bg-brand px-8 py-3 font-semibold text-white transition-colors hover:bg-brand-dark disabled:opacity-60 sm:w-auto",children:n?k.sending:c})]})]})}function i({title:a,text:b}){return(0,d.jsxs)("div",{className:"border-b border-slate-200 pb-2 pt-3 sm:col-span-2",children:[(0,d.jsx)("h3",{className:"text-lg font-bold text-brand-dark",children:a}),b&&(0,d.jsx)("p",{className:"mt-1 text-sm text-slate-600",children:b})]})}}};