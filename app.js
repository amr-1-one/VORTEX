const menuToggle=document.getElementById("menuToggle");
const nav=document.getElementById("nav");
const toast=document.getElementById("toast");
menuToggle?.addEventListener("click",()=>nav.classList.toggle("open"));
nav?.querySelectorAll("a").forEach(link=>link.addEventListener("click",()=>nav.classList.remove("open")));
function showToast(message){if(!toast)return;toast.textContent=message;toast.classList.add("show");window.setTimeout(()=>toast.classList.remove("show"),2600);}
const SUPABASE_URL="https://avzefngjuomgljwwolgz.supabase.co";
const SUPABASE_PUBLISHABLE_KEY="sb_publishable_oVSUuHUgkVfRlj9d4f7dPw_uSolzGqJ";
const supabaseClient=window.supabase?.createClient(SUPABASE_URL,SUPABASE_PUBLISHABLE_KEY);
const overlay=document.getElementById("authOverlay");
const accountOverlay=document.getElementById("accountOverlay");
const accountEmail=document.getElementById("accountEmail");
const accountMessage=document.getElementById("accountMessage");
const loginBtn=document.getElementById("loginBtn");
const logoutBtn=document.getElementById("logoutBtn");
function setAuthMessage(message){const el=document.getElementById("authMessage");if(el)el.textContent=message;}
function openAuth(){overlay?.classList.add("open");overlay?.setAttribute("aria-hidden","false");}
function closeAuth(){overlay?.classList.remove("open");overlay?.setAttribute("aria-hidden","true");}
function closeAccount(){accountOverlay?.classList.remove("open");accountOverlay?.setAttribute("aria-hidden","true");}
function applyTheme(color){document.documentElement.style.setProperty("--accent",color);document.querySelectorAll("#themeOptions button").forEach(b=>b.classList.toggle("selected",b.dataset.theme===color));}
let selectedTheme="#8b5cf6";
function openAccount(user){
 const meta=user?.user_metadata||{};
 accountEmail.textContent=user?.email||"—";
 document.getElementById("profileName").value=meta.profile_name||meta.full_name||meta.name||"";
 document.getElementById("businessName").value=meta.business_name||"";
 selectedTheme=meta.theme_color||"#8b5cf6";applyTheme(selectedTheme);
 accountMessage.textContent="";accountOverlay?.classList.add("open");accountOverlay?.setAttribute("aria-hidden","false");
}
loginBtn?.addEventListener("click",async()=>{
 if(!supabaseClient)return showToast("تعذر تحميل خدمة تسجيل الدخول.");
 const {data}=await supabaseClient.auth.getSession();
 if(data.session)openAccount(data.session.user);else openAuth();
});
document.getElementById("authClose")?.addEventListener("click",closeAuth);
document.getElementById("accountClose")?.addEventListener("click",closeAccount);
overlay?.addEventListener("click",e=>{if(e.target===overlay)closeAuth();});
accountOverlay?.addEventListener("click",e=>{if(e.target===accountOverlay)closeAccount();});
document.addEventListener("keydown",e=>{if(e.key==="Escape"){closeAuth();closeAccount();}});
document.querySelector('a[href="#start"].btn-primary')?.addEventListener("click",e=>{e.preventDefault();openAuth();});
document.getElementById("googleLogin")?.addEventListener("click",async()=>{
 if(!supabaseClient)return setAuthMessage("خدمة تسجيل الدخول غير متاحة.");
 const {error}=await supabaseClient.auth.signInWithOAuth({provider:"google",options:{redirectTo:"https://amr-1-one.github.io/VORTEX/"}});
 if(error)setAuthMessage(error.message);
});
document.getElementById("themeOptions")?.addEventListener("click",e=>{
 const b=e.target.closest("button[data-theme]");if(!b)return;selectedTheme=b.dataset.theme;applyTheme(selectedTheme);
});
document.getElementById("saveProfileBtn")?.addEventListener("click",async()=>{
 if(!supabaseClient)return;
 const {data:{user},error:getError}=await supabaseClient.auth.getUser();
 if(getError||!user){accountMessage.textContent="سجّل الدخول مرة أخرى.";return;}
 const profile_name=document.getElementById("profileName").value.trim();
 const business_name=document.getElementById("businessName").value.trim();
 const {error}=await supabaseClient.auth.updateUser({data:{profile_name,business_name,theme_color:selectedTheme}});
 if(error){accountMessage.textContent=error.message;return;}
 accountMessage.style.color="#6ee7b7";accountMessage.textContent="تم حفظ بيانات الحساب واللون.";
});
logoutBtn?.addEventListener("click",async()=>{
 logoutBtn.disabled=true;logoutBtn.textContent="جارٍ تسجيل الخروج...";
 const {error}=await supabaseClient.auth.signOut();
 if(error){accountMessage.textContent=error.message;logoutBtn.disabled=false;logoutBtn.textContent="تسجيل الخروج";return;}
 closeAccount();closeAuth();showToast("تم تسجيل الخروج بنجاح.");logoutBtn.disabled=false;logoutBtn.textContent="تسجيل الخروج";
});
if(supabaseClient){
 supabaseClient.auth.getSession().then(({data})=>{
  const session=data.session;if(loginBtn)loginBtn.textContent=session?"حسابي":"تسجيل الدخول";
  if(session)applyTheme(session.user?.user_metadata?.theme_color||"#8b5cf6");
 });
 supabaseClient.auth.onAuthStateChange((_event,session)=>{
  if(loginBtn)loginBtn.textContent=session?"حسابي":"تسجيل الدخول";
  if(session)applyTheme(session.user?.user_metadata?.theme_color||"#8b5cf6");
  else{closeAccount();applyTheme("#8b5cf6");}
 });
}