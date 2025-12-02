import{a as p,S as m,i}from"./assets/vendor-MgecxatS.js";(function(){const a=document.createElement("link").relList;if(a&&a.supports&&a.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const t of s)if(t.type==="childList")for(const o of t.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function e(s){const t={};return s.integrity&&(t.integrity=s.integrity),s.referrerPolicy&&(t.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?t.credentials="include":s.crossOrigin==="anonymous"?t.credentials="omit":t.credentials="same-origin",t}function n(s){if(s.ep)return;s.ep=!0;const t=e(s);fetch(s.href,t)}})();function h(r){return p("https://pixabay.com/api/",{params:{key:"53503669-da6de2716d59628c83ce4fe17",q:`${r}`,image_type:"photo",orientation:"horizontal",safesearch:"true"}}).then(a=>(console.log(a.data),a.data.hits)).catch(a=>console.log(a))}const d=document.querySelector(".gallery"),f=document.querySelector(".loader");let l=null;function y(r){let a=r.map(e=>`
    <li>
    <div class="li-el">
     <a href="${e.largeImageURL}" class="link"><img src="${e.webformatURL}" alt="${e.tags}"/></a>
      <div class="img-desc">
       <div class="label">
        <span class="name">Likes</span>
        <span class="value">${e.likes}</span>
       </div>
       <div class="label">
        <span class="name">Views</span>
        <span class="value">${e.views}</span>
       </div>
       <div class="label">
        <span class="name">Comments</span>
        <span class="value">${e.comments}</span>
       </div>
       <div class="label">
        <span class="name">Downloads </span>
        <span class="value">${e.downloads}</span>
       </div>
      </div>
      </div>
    </li>
    `).join("");d.innerHTML=a,l?l.refresh():l=new m(".gallery a",{captions:!0,captionsData:"alt",captionDelay:250})}function g(){d.innerHTML=""}function v(){f.style.display="inline-block"}function c(){f.style.display="none"}const u=document.querySelector(".form");u.addEventListener("submit",r=>{r.preventDefault();const a=u.elements["search-text"].value.trim();if(a===""){i.show({message:"Please enter a search query!",backgroundColor:"#EF4040",messageColor:"#ffffff",position:"topRight",maxWidth:"432px"});return}g(),v(),h(a).then(e=>{if(c(),!e||e.length===0){i.show({message:" Sorry, there are no images matching your search query. Please try again!",backgroundColor:"#EF4040",messageColor:"#ffffff",position:"topRight",maxWidth:"432px"});return}y(e)}).catch(e=>{c(),console.log(e)})});
//# sourceMappingURL=index.js.map
