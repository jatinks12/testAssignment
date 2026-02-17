const singupForm = document.querySelector('.container');
const input2=document.querySelector('.input2');
const input3=document.querySelector('.input3');
const signUp = document.querySelector(".SignUp")
const errorMsg = document.querySelector(".error");

signUp.onclick =(e)=>{
 e.preventDefault();
  if(!singupForm.checkValidity()){
    singupForm.reportValidity();
  }
  handleupload();

 }

 async function handleupload(){
   try{
    const{data,error} = await supabaseClient.auth.signUp({
      email:input2.value,
      password:input3.value,
    })
    if(!error){
    alert("SignUp Successfull");
    window.location.replace('login.html');
    }
   }catch(error){
   alert("unexpected error " + error );
   }
}
