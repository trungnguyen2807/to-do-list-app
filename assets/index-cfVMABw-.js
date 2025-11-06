(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))l(r);new MutationObserver(r=>{for(const o of r)if(o.type==="childList")for(const a of o.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&l(a)}).observe(document,{childList:!0,subtree:!0});function n(r){const o={};return r.integrity&&(o.integrity=r.integrity),r.referrerPolicy&&(o.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?o.credentials="include":r.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function l(r){if(r.ep)return;r.ep=!0;const o=n(r);fetch(r.href,o)}})();const c=document.getElementById("add-task-button"),i=document.getElementById("task-list"),d=document.getElementById("toggle-theme");localStorage.getItem("theme")==="dark"?(document.documentElement.classList.add("dark"),d.textContent="Dark mode"):(document.documentElement.classList.remove("dark"),d.textContent="Light mode");d.addEventListener("click",()=>{document.documentElement.classList.toggle("dark");const e=document.documentElement.classList.contains("dark");d.textContent=e?"Dark mode":"Light mode",localStorage.setItem("theme",e?"dark":"light")});let s;try{const e=localStorage.getItem("userTaskList");s=e?JSON.parse(e):[]}catch(e){console.error("Lỗi khi đọc localStorage:",e),s=[]}function g(e){const t=`<li id="${e.id}" class="flex w-full max-w-lg shadow-md gap-4 p-3 h-15 justify-center items-center
          bg-white dark:bg-gray-700 
          text-gray-900 dark:text-gray-100 
            rounded-xl ">
      <h2 class="w-full h-auto text-2xl text-start indent-6 ${e.completed?"line-through text-gray-400":""}">
        ${e.text}
      </h2>
      <div class="flex gap-4">
        <button class="completed w-10 h-10 rounded-xl bg-green-200 hover:bg-green-300 dark:bg-green-700 dark:hover:bg-green-600">✅</button>
        <button class="delete w-10 h-10 rounded-xl bg-red-200 hover:bg-red-300 dark:bg-red-700 dark:hover:bg-red-600">❎</button>
      </div>
    </li>`;i.insertAdjacentHTML("beforeend",t)}c.addEventListener("click",function(){const e=document.getElementById("task-input"),t=Date.now();if(e.value===""){alert("Enter your task");return}const n=`<li id="${t}" class="flex w-full max-w-md shadow-md h-15
                    bg-white dark:bg-gray-800 
                    text-gray-900 dark:text-gray-100 
                      rounded-xl transition-colors duration-300">
                      <h2 completed="false" class="w-full h-auto text-2xl text-start indent-6">${e.value}</h2>
                      <div class="flex gap-2">
                        <button class="completed w-10 h-10 rounded-xl bg-green-200 hover:bg-green-300 dark:bg-green-700 dark:hover:bg-green-600">✅</button>
                        <button class="delete w-10 h-10 rounded-xl bg-red-200 hover:bg-red-300 dark:bg-red-700 dark:hover:bg-red-600">❎</button>
                      </div>
                  </li>`;s.push({id:t,text:e.value,completed:!1}),localStorage.setItem("userTaskList",JSON.stringify(s)),i.insertAdjacentHTML("beforeend",n),e.value=""});i.addEventListener("click",e=>{if(e.target.classList.contains("completed")){const t=e.target.closest("li").querySelector("h2");t.classList.toggle("line-through"),t.classList.toggle("text-gray-400");const n=t.getAttribute("completed");t.setAttribute("completed",!n),s=s.map(l=>(l.id===Number(e.target.closest("li").id)&&(l.completed=!l.completed),l)),localStorage.setItem("userTaskList",JSON.stringify(s))}e.target.classList.contains("delete")&&(e.target.closest("li").remove(),s=s.filter(t=>t.id!==Number(e.target.closest("li").id)),localStorage.setItem("userTaskList",JSON.stringify(s)))});s.forEach(e=>g(e));
