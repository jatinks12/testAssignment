const headerTitle = document.querySelector(".headerTitle");
const logout = document.querySelector(".logout");
const addBtn = document.querySelector(".add-btn");
const div1 = document.querySelector('.lists');
const input1 = document.querySelector(".task-input");
const error = document.querySelector(".errorMsg");

addBtn.onclick = async () => {
  if (input1.value == "") {
    error.classList.add("show");
    error.textContent = "Please enter the project name";
    return;
  } else {
    error.classList.remove("show");
    uploadList();
  }
};

async function uploadList() {

  const {data:{user},error}= await supabaseClient.auth.getUser();
  
  if(error || !user){
    alert("use is not login");
    window.location.replace("login.html");
    return;
  }


  const { data, err } = await supabaseClient.from("Projects").insert([
    {
      name: input1.value,
      user_id: user.id,
    },
  ]).select();

  if (!error && data && data.length>0) {
    const newdiv = createList(data[0]);
    div1.appendChild(newdiv);
    input1.value="";
   
  } else {
    alert("error");
    console.log("error: " + error);
  }
}

async function loadUser() {
  const {
    data: { user },
    error,
  } = await supabaseClient.auth.getUser();

  if (!user) {
    window.location.replace("login.html");
    return;
  }

  headerTitle.textContent = user.email;  
}

logout.onclick = async () => {
  const { error } = await supabaseClient.auth.signOut();
  if (!error) {
    alert("logout successfully");
    window.location.replace("login.html");
  } else {
    alert("having error to logout");
    console.log("error: " + error);
  }
};
 
async function renderList(){
  
  
   const {data:{user},err}= await supabaseClient.auth.getUser();
  
  if(err || !user){
    alert("use is not login");
    window.location.replace("login.html");
    return;
  }

  const {data}= await supabaseClient.from("Projects").select('*').eq('user_id',user.id);
  
  for(let key of data){
  
   div1.appendChild(createList(key));
  }
   input1.value="";
}
function createList(key){
 const div2 = document.createElement('div');
   div2.className="list-item";
   const div3 =document.createElement('div');
   div3.className="task-title";
   div3.textContent=key.name;
   const deleteBtn =document.createElement('button');
   deleteBtn.className="delete-btn";
   deleteBtn.textContent='Delete'

   deleteBtn.onclick=async()=>{
     const {data,err}=await supabaseClient.from("Projects").delete().eq('id',key.id);
     if(!err){
      div2.remove();
    
     }else{
      alert('unable to delete : '+ key.name);
      console.log(err);
     }
   }
   
   div3.onclick=()=>{
    console.log("hello clicked");
    window.location.replace(`project.html?id=${key.id}`);
   }

   div3.addEventListener('dblclick',()=>{

   })

   div2.appendChild(div3);
   div2.appendChild(deleteBtn);
   return div2;
}

renderList();
loadUser();
 