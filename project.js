
const headerTitle = document.querySelector('.headerTitle');
const logout = document.querySelector('.logout');
const addTask = document.querySelector(".add-btn");
const title = document.querySelector(".task-input")
const errorMsg = document.querySelector(".errorMsg")
const dashboard = document.querySelector(".dashboard");
const div1 = document.querySelector('.lists');
const params = new URLSearchParams(window.location.search);
const projId = params.get('id');
const totalTask = document.querySelector('.totalTask');
const completedTask = document.querySelector('.completedTask');
const Taskpercent = document.querySelector('.taskpercent');

const allBtn = document.querySelector('.allbtn');
const completedBtn = document.querySelector(".completedBtn");
const pendingBtn = document.querySelector(".pendingBtn");



dashboard.onclick=()=>{
   window.location.replace('dashboard.html');
}
 
addTask.onclick=()=>{
  let titleVal=title.value.trim();
  if(titleVal==""){
    errorMsg.classList.add("show");
    errorMsg.textContent="Please enter the title";
    return;
  }else{
    errorMsg.classList.remove('show');
    uploadList();
  }
}

async function uploadList(){
  const {data:{user},error} = await supabaseClient.auth.getUser();
   if(error){
    alert("unable to get the user please re login");
      window.location.replace('login.html');
      return;
   }

   const {data:titles,e}=await supabaseClient.from('tasks').select('*').eq('title',title.value.trim()).eq('user_id',user.id).eq('project_id',projId);

   if(titles.length>0){
    errorMsg.classList.add('show');
    errorMsg.textContent="title already exist";
    title.value="";
    return;
   }
   const {data,err}= await supabaseClient.from('tasks').insert([{
    title:title.value.trim(),
    project_id: projId,
    user_id:user.id,
   }]).select();
   if(!err && data && data.length>0){
    const newdiv = createList(data[0]);
    div1.appendChild(newdiv);
    updateTaskUi({total:1,completed:0});
    title.value=""; 
   }
   else{
    alert("error in adding the task");
   }
  
}

async function renderList(){
  div1.innerHTML="";
 const {data:{user},err}= await supabaseClient.auth.getUser();
  
  if(err || !user){
    alert("user is not login");
    window.location.replace("login.html");
    return;
  }

  const {data,error}= await supabaseClient.from("tasks").select('*').eq('user_id',user.id).eq('project_id',projId);

  totalTask.textContent=data.length;
  let count =0;
  for(let key of data){
    if(key.is_connected==true){
      count++;
    }

   div1.appendChild(createList(key));
  }
  completedTask.textContent=count;
  Taskpercent.textContent=`${(count*100)/data.length}%`;
  title.value="";
}
 function createList(key){
   const div2 = document.createElement('div');
   div2.className="list-item";
   const inputcheck = document.createElement('input');
   inputcheck.type="checkbox";
   inputcheck.className="task-check";
   inputcheck.checked=key.is_connected;
   const div3 =document.createElement('div');
   div3.className="task-title";
   div3.textContent=key.title;
   const deleteBtn =document.createElement('button');
   deleteBtn.className="delete-btn";
   deleteBtn.textContent='Delete'

   deleteBtn.onclick=async()=>{
     const {data,err}=await supabaseClient.from("tasks").delete().eq('id',key.id).eq('project_id',projId);
     if(!err){
    const completed = inputcheck.checked;
     div2.remove(); 
    updateTaskUi({total:-1,completed:completed?-1:0});
     
     }else{
      alert('unable to delete : '+ key.name);
      console.log(err);
     }
   }

   inputcheck.onchange=async()=>{
     
    let check = inputcheck.checked;
    const {data,error} = await supabaseClient.from("tasks").update({is_connected:check}).eq('id',key.id).eq('project_id',projId);
    
    if(error){
     inputcheck.value=!check;
    }else{
      updateTaskUi({total:0,completed:check?1:-1});
    }
   }
   div3.addEventListener('dblclick',()=>{
   })
   div2.appendChild(inputcheck);
   div2.appendChild(div3);
   div2.appendChild(deleteBtn);
   return div2;
 }

 function updateTaskUi(obj = { total:0 ,completed:0}){
  const total = parseInt(totalTask.textContent||'0') + obj.total;
  const completed = parseInt(completedTask.textContent || '0')+obj.completed;

  totalTask.textContent=total;
  completedTask.textContent=completed;
  Taskpercent.textContent=`${(completed*100)/total}%`;
 }

async function loadUser() {
  const { data: { user }, error } = await supabaseClient.auth.getUser();

  if (!user) {
    window.location.replace("login.html");
    return;
  }

 

  const {data,err} = await supabaseClient.from("Projects").select('*').eq('id',projId);
  headerTitle.textContent=`${user.email}  ------   ${data[0].name}`;

}

logout.onclick=async()=>{
 const {error}=await supabaseClient.auth.signOut();
 if(!error){
  alert("logout successfully");
  window.location.replace('login.html');
 }else{
  alert("having error to logout");
  console.log("error: " + error);
 }
}

loadUser();
renderList(); 
