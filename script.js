const projects = [
["Operations Analytics · AI governance","IndiGo Flight Disruption Analysis","A flight-operations case study to identify disruption hotspots, quantify passenger impact and design a controlled Copilot workflow with human approval gates.",["54 non-Restricted records used from 60 total records","BLR–DEL and DEL–BOM identified as pilot priorities","Delay, cancellation, misconnection, complaint and compensation analysis","Privacy, hallucination and source-completeness controls"],"Figures are from an academic case dataset, not live airline operating data.","assets/projects/IndiGo_Flight_Disruption_Analysis/CA2_MGNM544_ManmayShukla_RegNo_12620740_Indigo_Flight_Disruption_Analysis_Set_A.docx","assets/projects/IndiGo_Project_Source.zip"],
["Forecasting · Regression · Classification","Starbucks Demand Forecasting & Predictive Modelling","A retail-operations assessment covering demand forecasting, fulfilment-time estimation and classification of orders at risk of delay.",["Naive, SES and ARIMA(1,1,1) demand forecast comparison","Linear regression for fulfilment-time estimation","Logistic regression and decision-tree delay classification","Store prioritisation using delay rates and queue metrics"],"The supplied notebook is a starter answer sheet with unfilled code cells; no model scores are claimed.","assets/projects/Starbucks_Demand_Forecasting/Starbucks_Demand_Forecasting_and_Predictive_Modelling_CA2_Assessment.pdf","assets/projects/Starbucks_Project_Source.zip"],
["Entrepreneurship · Brand strategy · Sales","Almost Human — BrandSell Project","A customised streetwear concept for Gen Z, combining personalised garments with an NFC-enabled brand tag linked to the buyer’s selected social profile.",["21 recorded sales transactions and ₹28,160 revenue","₹18,633 recorded costs and ₹9,527 profit","33.8% net profit margin calculated from tracker totals","Segmentation, targeting, positioning and brand identity"],"Based on the supplied project tracker/report dated 15 October 2026.","assets/projects/Almost_Human_BrandSell/Almost_Human_CA_Report_Formatted_Final(new).pptx","assets/projects/Almost_Human_Project_Source.zip"],
["Corporate Finance · Research","Blue Star — Cost of Capital & Firm Value","Research paper examining the cost of capital and its impact on firm value, using Blue Star Limited as the case study.",["Accepted for publication in IJSREM","Volume 10, Issue 10 · October 2026","Manuscript reference: IJSREM68045"],"The supplied certificate confirms acceptance; the full manuscript was not included.","assets/certificates/Research_Paper-IJSREM68045_certificate.pdf","assets/certificates/Research_Paper-IJSREM68045_certificate.pdf"]
];
const certs = [
["Power BI Essential Training","LinkedIn Learning","Oct 2026","assets/certificates/CertificateOfCompletion_Power BI Essential Training (1).pdf"],
["SQL: Data Reporting and Analysis","LinkedIn Learning","Nov 2026","assets/certificates/CertificateOfCompletion_SQL Data Reporting and Analysis.pdf"],
["Excel for Business Analysts","LinkedIn Learning","Nov 2026","assets/certificates/CertificateOfCompletion_Excel for Business Analysts (1).pdf"],
["Learning Data Analytics: 1 Foundations","LinkedIn Learning","Oct 2026","assets/certificates/CertificateOfCompletion_Learning Data Analytics 1 Foundations (1).pdf"],
["Data Analysis with Python and Pandas","LinkedIn Learning","Dec 2026","assets/certificates/CertificateOfCompletion_Data Analysis with Python and Pandas.pdf"],
["Excel for Data Analytics","LinkedIn Learning","Dec 2026","assets/certificates/CertificateOfCompletion_Excel for Data Analytics.pdf"],
["Excel Business Intelligence: Power Pivot, DAX and Data Modeling","LinkedIn Learning","Dec 2026","assets/certificates/CertificateOfCompletion_Excel Business Intelligence Power Pivot DAX and Data Modeling.pdf"],
["AI Literacy Essentials","Ernst & Young (EY)","Sep 2026","assets/certificates/AI Literacy Essentials-certificate (2).pdf"],
["AI for Productivity","Ernst & Young (EY)","Sep 2026","assets/certificates/AI for Productivity -certificate (1).pdf"],
["Prompt Engineering for Study and Work","Ernst & Young (EY)","Oct 2026","assets/certificates/Prompt Engineering for Study and Work-certificate (1).pdf"],
["AI Creativity","Ernst & Young (EY)","Oct 2026","assets/certificates/AI Creativity -certificate (2).pdf"],
["AI in Spreadsheets","Ernst & Young (EY)","Nov 2026","assets/certificates/AI in Spreadsheets -certificate (1).pdf"],
["AI Powered Cybersecurity","Ernst & Young (EY)","Nov 2026","assets/certificates/AI Powered Cybersecurity -certificate (2).pdf"],
["Design Thinking & UX/UI Fundamentals","Ernst & Young (EY)","Nov 2026","assets/certificates/Design Thinking & UX_UI-certificate (1).pdf"],
["Information & Media Literacy","Ernst & Young (EY)","Nov 2026","assets/certificates/Information & Media Literacy-certificate (1).pdf"],
["Agentic AI","Ernst & Young (EY)","Nov 2026","assets/certificates/Agentic AI-certificate (1).pdf"],
["Entrepreneurship & Innovation","Ernst & Young (EY)","Nov 2026","assets/certificates/Entrepreneurship & Innovation-certificate (1).pdf"],
["Responsible AI & Ethics","Ernst & Young (EY)","Nov 2026","assets/certificates/Responsible AI & Ethics-certificate (1).pdf"],
["AI for Career Readiness","Ernst & Young (EY)","Nov 2026","assets/certificates/AI for Career Readiness-certificate.pdf"],
["Research paper acceptance — IJSREM","Other","Oct 2026","assets/certificates/Research_Paper-IJSREM68045_certificate.pdf"],
["Business Analytics Internship — Outlook Publishing India","Other","Jun–Jul 2025","assets/certificates/Manmay_Outlook.pdf"],
["Advanced Excel (Skill Course)","Other","See certificate","assets/certificates/excel certificate.pdf"],
["Additional certificate","Other","See certificate","assets/certificates/Manmay Shukla_Certificate.pdf"]
];
const projectGrid=document.getElementById("projectGrid");
projects.forEach((p,i)=>{const el=document.createElement("article");el.className="project-card";el.innerHTML=`<span class="project-type">0${i+1} / ${p[0]}</span><h3>${p[1]}</h3><p>${p[2]}</p><ul>${p[3].map(x=>`<li>${x}</li>`).join("")}</ul><p class="project-note">${p[4]}</p><div class="project-links"><a href="${p[5]}" target="_blank">VIEW PROJECT ↗</a><a href="${p[6]}" target="_blank">SOURCE FILES ↓</a></div>`;projectGrid.appendChild(el)});
const certGrid=document.getElementById("certGrid");
function renderCerts(filter="all"){certGrid.innerHTML="";certs.filter(c=>filter==="all"||c[1]===filter).forEach(c=>{const el=document.createElement("article");el.className="cert-card";el.innerHTML=`<div><h4>${c[0]}</h4><p>${c[1]} · ${c[2]}</p></div><a href="${c[3]}" target="_blank">OPEN CERTIFICATE ↗</a>`;certGrid.appendChild(el)});document.getElementById("allCount").textContent=certs.length}
document.querySelectorAll(".filter").forEach(b=>b.addEventListener("click",()=>{document.querySelectorAll(".filter").forEach(x=>x.classList.remove("active"));b.classList.add("active");renderCerts(b.dataset.filter)}));
renderCerts();
document.getElementById("menu").addEventListener("click",()=>document.getElementById("nav").classList.toggle("open"));
document.querySelectorAll("#nav a").forEach(a=>a.addEventListener("click",()=>document.getElementById("nav").classList.remove("open")));
