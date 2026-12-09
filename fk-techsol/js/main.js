/* ===== EDIT YOUR CONTENT HERE ===== */
const CONFIG = {
  whatsapp: "",            // digits only with country code, e.g. "923001234567"
  appsStoreBase: ""        // optional: your Odoo Apps Store publisher URL
};
const values = [
  ["Quality","We write clean, tested, maintainable code."],
  ["Honesty","Clear scope, realistic timelines, no surprises."],
  ["Ownership","We treat your system as if it were our own."],
  ["Support","We stay available after go-live."]];
const services = [
  ["Odoo Custom Module Development","Purpose-built modules that extend Odoo to match your processes."],
  ["Odoo Implementation and Customization","Setup, configuration and tailoring of Odoo for your business."],
  ["Odoo Version Migration (14–19)","Move data and custom code safely between Odoo versions."],
  ["Odoo API and Third-Party Integrations","Connect Odoo with payment, shipping, CRM and other systems."],
  ["Odoo Bug Fixing and Maintenance","Diagnose issues, fix errors and keep your system healthy."],
  ["Odoo Dashboards and Reports","Clear dashboards and reports built on your Odoo data."],
  ["Workflow Automation","Approvals, notifications and rules that remove manual steps."],
  ["PostgreSQL and Python Development","Backend development, queries and database optimization."]];
/* url: add the real Odoo Apps Store link. versions: add supported Odoo versions. */
const products = [
  ["Purchase Order Approval","Approval workflow for purchase orders before confirmation."],
  ["Delivery Approval","Approval step for delivery orders before validation."],
  ["MRP Approval","Approval step for manufacturing orders."],
  ["Invoice Approval","Approval workflow for invoices before posting."],
  ["Payment Approval","Approval workflow for payments before they are posted."],
  ["Sales Order Dashboard","Dashboard view of sales order data."],
  ["MRP Dashboard","Dashboard view of manufacturing data."],
  ["Inventory Aging Dashboard","Dashboard view of inventory age."]
].map(([name,desc])=>({name,desc,versions:"",url:"",image:""}));
const portfolio = [
  ["Odoo ERP Implementation"],["Odoo 14 to 19 Migration"],["Custom HR and Inventory Solutions"],
  ["API and Third-Party Integrations"],["Business Dashboards and Reporting"]
].map(([t])=>({title:t,desc:"Placeholder: replace with a verified project description.",image:""}));
/* ===== END EDITABLE CONTENT ===== */

const $=s=>document.querySelector(s);
const esc=t=>String(t).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const img=(src,label)=>src?`<img src="${esc(src)}" alt="${esc(label)}" loading="lazy" style="width:100%;border-radius:8px;margin-bottom:1rem">`:`<div class="ph">Image placeholder</div>`;

$("#values").innerHTML=values.map(([t,d])=>`<article class="card"><h3>${t}</h3><p>${d}</p></article>`).join("");
$("#service-list").innerHTML=services.map(([t,d])=>`<article class="card"><h3>${t}</h3><p>${d}</p></article>`).join("");
$("#product-list").innerHTML=products.map((p,i)=>`<article class="card">${img(p.image,p.name)}<h3>${esc(p.name)}</h3><p>${esc(p.desc)}</p><p class="muted small">Odoo versions: ${esc(p.versions||"to be added")}</p><button class="btn btn-sm" data-i="${i}">View Details</button></article>`).join("");
$("#portfolio-list").innerHTML=portfolio.map(p=>`<article class="card">${img(p.image,p.title)}<h3>${esc(p.title)}</h3><p>${esc(p.desc)}</p></article>`).join("");

const dlg=$("#pd");
$("#product-list").addEventListener("click",e=>{
  const b=e.target.closest("button[data-i]");if(!b)return;const p=products[b.dataset.i];
  $("#pd-t").textContent=p.name;$("#pd-d").textContent=p.desc;
  $("#pd-v").textContent="Odoo versions: "+(p.versions||"to be added");
  const l=$("#pd-l");
  if(p.url){l.href=p.url;l.removeAttribute("aria-disabled");l.textContent="Odoo Apps Store"}
  else{l.removeAttribute("href");l.setAttribute("aria-disabled","true");l.textContent="Apps Store link to be added"}
  dlg.showModal();
});
$("#pd-x").onclick=()=>dlg.close();
dlg.addEventListener("click",e=>{if(e.target===dlg)dlg.close()});

const burger=document.querySelector(".burger"),nav=$("#nav");
burger.onclick=()=>{const o=nav.classList.toggle("open");burger.setAttribute("aria-expanded",o);burger.setAttribute("aria-label",o?"Close menu":"Open menu")};
nav.addEventListener("click",e=>{if(e.target.tagName==="A"){nav.classList.remove("open");burger.setAttribute("aria-expanded","false")}});

const wa=$("#wa");
if(CONFIG.whatsapp){wa.href="https://wa.me/"+CONFIG.whatsapp.replace(/\D/g,"");wa.textContent="Chat on WhatsApp";wa.target="_blank";wa.rel="noopener noreferrer"}
$("#yr").textContent=new Date().getFullYear();

const f=$("#cf"),fs=$("#fs");
f.addEventListener("submit",async e=>{
  e.preventDefault();fs.className="small";
  if(!f.checkValidity()){fs.textContent="Please complete every field with a valid email.";fs.classList.add("err");return}
  if(f.action.includes("YOUR_FORM_ID")){fs.textContent="Form not connected yet. Add a Formspree form ID in index.html (see README). Please email us directly for now.";fs.classList.add("err");return}
  try{const r=await fetch(f.action,{method:"POST",body:new FormData(f),headers:{Accept:"application/json"}});
    if(r.ok){f.reset();fs.textContent="Message sent. We will reply by email."}else throw 0}
  catch{fs.textContent="Could not send. Please email fayazwazir470@gmail.com.";fs.classList.add("err")}
});
