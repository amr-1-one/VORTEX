
const menuToggle=document.getElementById("menuToggle");
const nav=document.getElementById("nav");
const toast=document.getElementById("toast");
menuToggle?.addEventListener("click",()=>nav.classList.toggle("open"));
nav?.querySelectorAll("a").forEach(link=>link.addEventListener("click",()=>nav.classList.remove("open")));
function showToast(message){if(!toast)return;toast.textContent=message;toast.classList.add("show");window.setTimeout(()=>toast.classList.remove("show"),2600);}
const SUPABASE_URL="https://avzefngjuomgljwwolgz.supabase.co";
const SUPABASE_PUBLISHABLE_KEY="sb_publishable_oVSUuHUgkVfRlj9d4f7dPw_uSolzGqJ";
const EMAIL_REDIRECT_URL="https://amr-1-one.github.io/VORTEX/";
const supabaseClient=window.supabase?.createClient(SUPABASE_URL,SUPABASE_PUBLISHABLE_KEY);
const overlay=document.getElementById("authOverlay"),authForm=document.getElementById("authForm");
const accountOverlay=document.getElementById("accountOverlay");
const accountEmail=document.getElementById("accountEmail");
const accountMessage=document.getElementById("accountMessage");
const logoutBtn=document.getElementById("logoutBtn");
const authTitle=document.getElementById("authTitle"),authSubtitle=document.getElementById("authSubtitle");
const authSubmit=document.getElementById("authSubmit"),authSwitch=document.getElementById("authSwitch");
const authSwitchText=document.getElementById("authSwitchText"),authMessage=document.getElementById("authMessage");
const loginBtn=document.getElementById("loginBtn");let authMode="login";
function setAuthMessage(message,success=false){authMessage.textContent=message;authMessage.classList.toggle("success",success);}
function setAuthMode(mode){authMode=mode;const login=mode==="login";authTitle.textContent=login?"أهلاً بعودتك":"أنشئ حسابك";authSubtitle.textContent=login?"سجّل الدخول لإدارة نشاطك التجاري.":"ابدأ حسابك على VORTEX في خطوات بسيطة.";authSubmit.textContent=login?"تسجيل الدخول":"إنشاء حساب";authSwitchText.firstChild.textContent=login?"ليس لديك حساب؟ ":"لديك حساب بالفعل؟ ";authSwitch.textContent=login?"إنشاء حساب":"تسجيل الدخول";document.getElementById("authPassword").autocomplete=login?"current-password":"new-password";setAuthMessage("");}
function openAuth(mode){setAuthMode(mode);overlay.classList.add("open");overlay.setAttribute("aria-hidden","false");document.getElementById("authEmail").focus();}
function closeAuth(){overlay.classList.remove("open");overlay.setAttribute("aria-hidden","true");}
function openAccount(user){if(!accountOverlay)return;accountEmail.textContent=user?.email||"—";accountMessage.textContent="";accountOverlay.classList.add("open");accountOverlay.setAttribute("aria-hidden","false");}
function closeAccount(){accountOverlay?.classList.remove("open");accountOverlay?.setAttribute("aria-hidden","true");}
loginBtn?.addEventListener("click",async()=>{if(!supabaseClient)return showToast("تعذر تحميل خدمة تسجيل الدخول. حدّث الصفحة وحاول مجدداً.");const {data}=await supabaseClient.auth.getSession();if(data.session)openAccount(data.session.user);else openAuth("login");});
document.getElementById("accountClose")?.addEventListener("click",closeAccount);
accountOverlay?.addEventListener("click",event=>{if(event.target===accountOverlay)closeAccount();});
logoutBtn?.addEventListener("click",async()=>{if(!supabaseClient)return;logoutBtn.disabled=true;logoutBtn.textContent="جارٍ تسجيل الخروج...";const {error}=await supabaseClient.auth.signOut();if(error){accountMessage.textContent=error.message;logoutBtn.disabled=false;logoutBtn.textContent="تسجيل الخروج";return;}closeAccount();closeAuth();showToast("تم تسجيل الخروج بنجاح.");logoutBtn.disabled=false;logoutBtn.textContent="تسجيل الخروج";});
document.querySelector('a[href="#start"].btn-primary')?.addEventListener("click",event=>{event.preventDefault();supabaseClient?openAuth("signup"):showToast("تعذر تحميل خدمة تسجيل الدخول. حدّث الصفحة وحاول مجدداً.");});
document.getElementById("authClose")?.addEventListener("click",closeAuth);
overlay?.addEventListener("click",event=>{if(event.target===overlay)closeAuth();});
document.addEventListener("keydown",event=>{if(event.key==="Escape")closeAuth();});
authSwitch?.addEventListener("click",()=>setAuthMode(authMode==="login"?"signup":"login"));
authForm?.addEventListener("submit",async event=>{
 event.preventDefault();if(!supabaseClient)return setAuthMessage("خدمة تسجيل الدخول غير متاحة حالياً. أعد تحميل الصفحة.");
 const email=document.getElementById("authEmail").value.trim(),password=document.getElementById("authPassword").value;
 authSubmit.disabled=true;authSubmit.textContent="جارٍ التنفيذ...";setAuthMessage("");
 try{
  const result=authMode==="login"
   ?await supabaseClient.auth.signInWithPassword({email,password})
   :await supabaseClient.auth.signUp({email,password,options:{emailRedirectTo:EMAIL_REDIRECT_URL}});
  if(result.error)throw result.error;
  if(authMode==="signup"&&!result.data.session){
   setAuthMessage("الحساب اتعمل، لكن تأكيد البريد ما زال مفعّلًا في Supabase. أوقف Confirm email ثم جرّب بحساب جديد.");
  }
  else{setAuthMessage(authMode==="login"?"تم تسجيل الدخول بنجاح.":"تم إنشاء حسابك بنجاح.",true);showToast(authMode==="login"?"أهلاً بعودتك إلى VORTEX.":"تم إنشاء حسابك على VORTEX.");window.setTimeout(closeAuth,900);}
 }catch(error){setAuthMessage(error?.message||"حدث خطأ غير متوقع. حاول مرة أخرى.");}
 finally{authSubmit.disabled=false;authSubmit.textContent=authMode==="login"?"تسجيل الدخول":"إنشاء حساب";}
});
if(supabaseClient){supabaseClient.auth.getSession().then(({data})=>{if(loginBtn)loginBtn.textContent=data.session?"حسابي":"تسجيل الدخول";});supabaseClient.auth.onAuthStateChange((_event,session)=>{if(loginBtn)loginBtn.textContent=session?"حسابي":"تسجيل الدخول";if(!session)closeAccount();});}
