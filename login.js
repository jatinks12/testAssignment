const input1 =document.querySelector('.input1');
const input2 = document.querySelector('.input2');
const loginForm=document.querySelector('.container');
const loginBtn = document.querySelector('.LoginBtn');

loginBtn.onclick=(e)=>{
  e.preventDefault();
  if(!loginForm.checkValidity()){
    loginForm.reportValidity();
  }

  renderDashboard();
}

async function renderDashboard(){

  const { data , error } = await supabaseClient.auth.signInWithPassword({
  email: input1.value,
  password: input2.value,
})

if(!error){
  alert("Login Successfully");
  window.location.href="dashboard.html";
}else{
  alert("error : " ,error);
}

}