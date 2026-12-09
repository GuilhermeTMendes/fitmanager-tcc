const STORAGE_KEY="fitmanager_demo_students_v1";
const PAYMENT_KEY="fitmanager_demo_payments_v1";
const initialStudents=[
{id:1,nome:"Ana Carolina Souza",email:"ana.souza@email.com",telefone:"(38) 99123-4567",plano:"Premium",situacao:"Ativo"},
{id:2,nome:"Lucas Ferreira",email:"lucas.ferreira@email.com",telefone:"(38) 99234-5678",plano:"Performance",situacao:"Ativo"},
{id:3,nome:"Mariana Oliveira",email:"mariana.oliveira@email.com",telefone:"(38) 99345-6789",plano:"Essencial",situacao:"Ativo"},
{id:4,nome:"Pedro Henrique Lima",email:"pedro.lima@email.com",telefone:"(38) 99456-7890",plano:"Performance",situacao:"Ativo"}];
const plans=[
{name:"Essencial",price:79,description:"Para quem quer manter uma rotina ativa.",features:["Acesso à musculação","Área de cardio","Avaliação inicial"],symbol:"◈"},
{name:"Performance",price:119,description:"Mais recursos para evoluir nos treinos.",features:["Todos os benefícios Essencial","Aulas coletivas","Acompanhamento mensal"],symbol:"✦",featured:true},
{name:"Premium",price:159,description:"Uma experiência completa de academia.",features:["Todos os benefícios Performance","Avaliação física periódica","Acompanhamento prioritário"],symbol:"♛"}];
const initialPayments=[
{id:1,student:"Ana Carolina Souza",plan:"Premium",due:"05/12/2026",amount:159,status:"Paga",method:"PIX"},
{id:2,student:"Lucas Ferreira",plan:"Performance",due:"08/12/2026",amount:119,status:"Pendente",method:"Cartão de crédito"},
{id:3,student:"Mariana Oliveira",plan:"Essencial",due:"10/12/2026",amount:79,status:"Paga",method:"Dinheiro"},
{id:4,student:"Pedro Henrique Lima",plan:"Performance",due:"12/12/2026",amount:119,status:"Paga",method:"PIX"}];
const workouts=[
{name:"Treino A · Superiores",focus:"Peito, costas e braços",level:"Intermediário",days:"Segunda e quinta",items:["Supino máquina · 3 × 12","Puxada frontal · 3 × 12","Remada baixa · 3 × 12","Rosca direta · 3 × 10"]},
{name:"Treino B · Inferiores",focus:"Quadríceps e posterior",level:"Intermediário",days:"Terça e sexta",items:["Agachamento guiado · 3 × 12","Cadeira extensora · 3 × 12","Mesa flexora · 3 × 12","Elevação pélvica · 3 × 12"]},
{name:"Treino C · Condicionamento",focus:"Resistência e mobilidade",level:"Iniciante",days:"Quarta e sábado",items:["Esteira · 15 minutos","Bicicleta · 10 minutos","Prancha · 3 × 30s","Alongamento · 8 minutos"]}];
const $=s=>document.querySelector(s);
const ADMIN_KEY="fitmanager_demo_admins_v1";
const DEFAULT_ADMIN={id:1,name:"Administrador principal",email:"admin@fitmanager.com",password:"fitmanager123"};
function loadAdmins(){try{const saved=JSON.parse(localStorage.getItem(ADMIN_KEY));if(Array.isArray(saved)&&saved.length)return saved;}catch{}localStorage.setItem(ADMIN_KEY,JSON.stringify([DEFAULT_ADMIN]));return [{...DEFAULT_ADMIN}];}
let admins=loadAdmins();
let currentAdminEmail=sessionStorage.getItem("fitmanager_demo_admin")||"";
function saveAdmins(){localStorage.setItem(ADMIN_KEY,JSON.stringify(admins));}
function showApp(){ $("#login-screen").hidden=true; $("#app-shell").hidden=false; }
function showLogin(){ $("#app-shell").hidden=true; $("#login-screen").hidden=false; sessionStorage.removeItem("fitmanager_demo_session");sessionStorage.removeItem("fitmanager_demo_admin");currentAdminEmail=""; }
$("#login-form").addEventListener("submit",e=>{e.preventDefault();const f=e.currentTarget,email=f.elements.email.value.trim().toLowerCase(),password=f.elements.password.value;const account=admins.find(a=>a.email.toLowerCase()===email&&a.password===password);if(!account){$("#login-error").hidden=false;f.elements.password.focus();return;}currentAdminEmail=account.email;sessionStorage.setItem("fitmanager_demo_admin",currentAdminEmail);sessionStorage.setItem("fitmanager_demo_session","active");$("#login-error").hidden=true;f.reset();showApp();showToast("Login realizado com sucesso.");});
$("#logout-button").addEventListener("click",()=>{showLogin();showToast("Você saiu do painel.");});
if(sessionStorage.getItem("fitmanager_demo_session")==="active"&&admins.some(a=>a.email===currentAdminEmail))showApp();else{$("#login-screen").hidden=false;$("#app-shell").hidden=true;}

const money=v=>Number(v).toLocaleString("pt-BR",{style:"currency",currency:"BRL"});
const initials=n=>n.split(" ").filter(Boolean).slice(0,2).map(p=>p[0]).join("").toUpperCase();
const escapeHTML=v=>String(v??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
function load(key,fallback){try{const value=JSON.parse(localStorage.getItem(key));return Array.isArray(value)?value:fallback.map(x=>({...x}))}catch{return fallback.map(x=>({...x}))}}
let students=load(STORAGE_KEY,initialStudents);
let payments=load(PAYMENT_KEY,initialPayments);
function saveStudents(){localStorage.setItem(STORAGE_KEY,JSON.stringify(students))}
function savePayments(){localStorage.setItem(PAYMENT_KEY,JSON.stringify(payments))}
function showToast(message){const t=$("#toast");t.textContent=message;t.classList.add("show");clearTimeout(showToast.timer);showToast.timer=setTimeout(()=>t.classList.remove("show"),2600)}
function navigate(page){document.querySelectorAll(".page").forEach(s=>s.classList.toggle("active",s.id===page));document.querySelectorAll("[data-page]").forEach(b=>b.classList.toggle("selected",b.dataset.page===page));const labels={inicio:["Visão geral","VISÃO GERAL"],alunos:["Alunos","ALUNOS"],planos:["Planos","PLANOS"],mensalidades:["Mensalidades","MENSALIDADES"],treinos:["Treinos","TREINOS"],administradores:["Administradores","ADMINISTRADORES"]};$("#title").textContent=labels[page][0];$("#crumb").textContent=labels[page][1];({inicio:renderDashboard,alunos:renderStudents,planos:renderPlans,mensalidades:renderPayments,treinos:renderWorkouts,administradores:renderAdmins}[page]||(()=>{}))()}
document.querySelectorAll("[data-page]").forEach(b=>b.addEventListener("click",()=>navigate(b.dataset.page)));
document.querySelectorAll("[data-go]").forEach(b=>b.addEventListener("click",()=>navigate(b.dataset.go)));
function renderDashboard(){const paid=payments.filter(p=>p.status==="Paga"),open=payments.filter(p=>p.status!=="Paga"),received=paid.reduce((s,p)=>s+Number(p.amount),0);$("#stat-students").textContent=students.filter(s=>(s.situacao||"Ativo")==="Ativo").length;$("#stat-plans").textContent=plans.length;$("#stat-paid").textContent=paid.length;$("#stat-open").textContent=open.length;$("#finance-total").textContent=money(received);$("#finance-progress").style.width=(payments.length?paid.length/payments.length*100:0)+"%";$("#recent-students").innerHTML=students.slice(-4).reverse().map(s=>'<div class="recent-item"><div class="student-avatar">'+escapeHTML(initials(s.nome))+'</div><div><strong>'+escapeHTML(s.nome)+'</strong><small>'+escapeHTML(s.email)+'</small></div></div>').join("")||'<p class="muted">Nenhum aluno cadastrado.</p>'}
function renderStudents(filter=""){const q=filter.trim().toLowerCase(),list=students.filter(s=>(s.nome+" "+s.email).toLowerCase().includes(q));$("#student-count").textContent=students.length+" cadastro(s)";$("#student-empty").hidden=list.length>0;$("#student-list").innerHTML=list.map(s=>'<article class="student-row"><div class="student-avatar">'+escapeHTML(initials(s.nome))+'</div><div class="student-info"><strong>'+escapeHTML(s.nome)+'</strong><small>'+escapeHTML(s.email)+' · '+escapeHTML(s.telefone||"Sem telefone")+'</small></div><span class="student-plan">'+escapeHTML(s.plano)+'</span><span class="student-state '+((s.situacao||"Ativo")==="Ativo"?"active":"inactive")+'">'+escapeHTML(s.situacao||"Ativo")+'</span><div class="row-actions"><button class="small-action" data-edit="'+s.id+'">Editar</button><button class="small-action delete" data-delete="'+s.id+'">Excluir</button></div></article>').join("");$("#student-list").querySelectorAll("[data-edit]").forEach(b=>b.addEventListener("click",()=>editStudent(Number(b.dataset.edit))));$("#student-list").querySelectorAll("[data-delete]").forEach(b=>b.addEventListener("click",()=>deleteStudent(Number(b.dataset.delete))))}
function openForm(s){const f=$("#student-form");f.hidden=false;f.elements.id.value=s?.id||"";f.elements.nome.value=s?.nome||"";f.elements.email.value=s?.email||"";f.elements.telefone.value=s?.telefone||"";f.elements.plano.value=s?.plano||"Essencial";f.elements.situacao.value=s?.situacao||"Ativo";$("#form-title").textContent=s?"Editar cadastro":"Novo cadastro";f.scrollIntoView({behavior:"smooth",block:"center"});f.elements.nome.focus()}
function closeForm(){$("#student-form").hidden=true;$("#student-form").reset()}
function editStudent(id){const s=students.find(x=>x.id===id);if(s)openForm(s)}
function deleteStudent(id){const s=students.find(x=>x.id===id);if(!s||!confirm("Deseja excluir "+s.nome+"?"))return;students=students.filter(x=>x.id!==id);saveStudents();renderStudents($("#student-search").value);renderDashboard();showToast("Aluno excluído com sucesso.")}
$("#new-student").addEventListener("click",()=>openForm());$("#cancel-form").addEventListener("click",closeForm);$("#cancel-form-bottom").addEventListener("click",closeForm);$("#student-search").addEventListener("input",e=>renderStudents(e.target.value));
$("#student-form").addEventListener("submit",e=>{e.preventDefault();const f=e.currentTarget,d={nome:f.elements.nome.value.trim(),email:f.elements.email.value.trim(),telefone:f.elements.telefone.value.trim(),plano:f.elements.plano.value,situacao:f.elements.situacao.value};if(!d.nome||!d.email){showToast("Preencha nome e e-mail.");return}const id=Number(f.elements.id.value);if(id){students=students.map(s=>s.id===id?{...s,...d}:s);showToast("Cadastro atualizado.")}else{students.push({id:Date.now(),...d});showToast("Aluno cadastrado com sucesso.")}saveStudents();closeForm();renderStudents($("#student-search").value);renderDashboard()});
function renderPlans(){$("#plan-list").innerHTML=plans.map(p=>'<article class="plan-card '+(p.featured?"featured":"")+'"><div class="plan-symbol">'+p.symbol+'</div><h3>'+p.name+'</h3><div class="plan-price">'+money(p.price)+'<small> / mês</small></div><p>'+p.description+'</p><ul>'+p.features.map(x=>"<li>"+x+"</li>").join("")+'</ul>'+(p.featured?'<span class="mini-badge">MAIS ESCOLHIDO</span>':"")+'</article>').join("")}
function renderPayments(){const paid=payments.filter(p=>p.status==="Paga"),open=payments.filter(p=>p.status!=="Paga"),received=paid.reduce((s,p)=>s+Number(p.amount),0),pending=open.reduce((s,p)=>s+Number(p.amount),0);$("#payment-paid").textContent=paid.length;$("#payment-open").textContent=open.length;$("#payment-total").textContent=money(received);$("#payment-pending").textContent=money(pending);$("#payment-list").innerHTML=payments.map(p=>'<tr><td>'+escapeHTML(p.student)+'</td><td>'+escapeHTML(p.plan)+'</td><td>'+escapeHTML(p.due)+'</td><td>'+money(p.amount)+'</td><td><select class="payment-control" data-method="'+p.id+'" aria-label="Forma de pagamento de '+escapeHTML(p.student)+'">'+["PIX","Dinheiro","Cartão de crédito","Cartão de débito","Transferência"].map(m=>'<option '+(p.method===m?"selected":"")+'>'+m+'</option>').join("")+'</select></td><td><span class="status '+(p.status==="Paga"?"paid":p.status==="Atrasada"?"late":"open")+'">'+escapeHTML(p.status)+'</span></td><td><select class="payment-control status-control" data-status="'+p.id+'" aria-label="Situação do pagamento de '+escapeHTML(p.student)+'">'+["Pendente","Paga","Atrasada"].map(s=>'<option '+(p.status===s?"selected":"")+'>'+s+'</option>').join("")+'</select></td></tr>').join("");$("#payment-list").querySelectorAll("[data-status]").forEach(c=>c.addEventListener("change",()=>{const p=payments.find(x=>x.id===Number(c.dataset.status));if(p){p.status=c.value;savePayments();renderPayments();renderDashboard();showToast("Situação do pagamento atualizada.")}}));$("#payment-list").querySelectorAll("[data-method]").forEach(c=>c.addEventListener("change",()=>{const p=payments.find(x=>x.id===Number(c.dataset.method));if(p){p.method=c.value;savePayments();showToast("Forma de pagamento atualizada.")}}))}
function openPaymentForm(){const f=$("#payment-form"),sel=$("#payment-student");sel.innerHTML=students.map(s=>'<option>'+escapeHTML(s.nome)+'</option>').join("");if(!students.length){showToast("Cadastre um aluno antes de lançar uma mensalidade.");return}f.hidden=false;f.elements.due.value=new Date().toISOString().slice(0,10);f.scrollIntoView({behavior:"smooth",block:"center"})}
function closePaymentForm(){$("#payment-form").hidden=true;$("#payment-form").reset()}
$("#new-payment").addEventListener("click",openPaymentForm);$("#cancel-payment").addEventListener("click",closePaymentForm);$("#cancel-payment-bottom").addEventListener("click",closePaymentForm);$("#payment-form").addEventListener("submit",e=>{e.preventDefault();const f=e.currentTarget;const due=f.elements.due.value.split("-").reverse().join("/");payments.push({id:Date.now(),student:f.elements.student.value,plan:f.elements.plan.value,due,amount:Number(f.elements.amount.value),method:f.elements.method.value,status:f.elements.status.value});savePayments();closePaymentForm();renderPayments();renderDashboard();showToast("Mensalidade registrada com sucesso.")});

function renderAdmins(){
  $("#admin-count").textContent=admins.length+" conta(s)";
  $("#admin-list").innerHTML=admins.map(a=>'<tr><td>'+escapeHTML(a.name)+'</td><td>'+escapeHTML(a.email)+'</td><td>'+(a.email===currentAdminEmail?'<span class="status paid">Conectado</span>':'—')+'</td><td>'+(a.email===currentAdminEmail?'<span class="muted">Conta em uso</span>':'<button class="small-action delete" data-remove-admin="'+a.id+'">Excluir</button>')+'</td></tr>').join("");
  $("#admin-list").querySelectorAll("[data-remove-admin]").forEach(b=>b.addEventListener("click",()=>removeAdmin(Number(b.dataset.removeAdmin))));
}
function removeAdmin(id){
  const account=admins.find(a=>a.id===id);if(!account)return;
  if(admins.length<=1){showToast("Não é possível excluir o último administrador.");return;}
  if(account.email===currentAdminEmail){showToast("Não é possível excluir a conta que está em uso.");return;}
  if(!confirm("Deseja excluir o acesso de "+account.name+" ("+account.email+")?"))return;
  admins=admins.filter(a=>a.id!==id);saveAdmins();renderAdmins();showToast("Conta de administrador excluída.");
}
$("#admin-form").addEventListener("submit",e=>{
  e.preventDefault();const f=e.currentTarget,name=f.elements.name.value.trim(),email=f.elements.email.value.trim().toLowerCase(),password=f.elements.password.value,confirmPassword=f.elements.confirmPassword.value;
  if(password.length<6){showToast("A senha precisa ter pelo menos 6 caracteres.");return;}
  if(password!==confirmPassword){showToast("As senhas não coincidem.");f.elements.confirmPassword.focus();return;}
  if(admins.some(a=>a.email.toLowerCase()===email)){showToast("Já existe uma conta com esse e-mail.");f.elements.email.focus();return;}
  admins.push({id:Date.now(),name,email,password});saveAdmins();f.reset();renderAdmins();showToast("Novo administrador criado com sucesso.");
});

function renderWorkouts(){$("#workout-list").innerHTML=workouts.map(w=>'<article class="workout-card"><div class="workout-icon">⌁</div><h3>'+w.name+'</h3><p>'+w.focus+'</p><div class="workout-meta">'+w.level+' · '+w.days+'</div><div class="exercise-list">'+w.items.map(x=>"• "+x).join("<br>")+'</div></article>').join("")}
$("#today").textContent=new Intl.DateTimeFormat("pt-BR",{dateStyle:"long"}).format(new Date());
renderDashboard();renderStudents();