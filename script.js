const wall=document.getElementById("wall");
const modal=document.getElementById("modal");
const input=document.getElementById("messageInput");

let notes=JSON.parse(localStorage.getItem("notes"))||[];

let lang="th";

let isDragging=false;

const text={

th:{
title:"กำแพงแปะใจ💌",
write:"+ เขียนกำลังใจ",
guide:"❔ คำแนะนำ",
introTitle:"แปะหัวใจของคุณ❤️",
introText:"นี้คือกำแพงกำลังแปะใจ ส่งต่อข้อความดี ๆ แปะใจให้เพื่อน ๆ รับพลังบวกไปด้วยกัน🌟💌",
start:"❤️ แปะใจเลย!"
},

en:{
title:"HeartSpace💌",
write:"+ Write Message",
guide:"❔ Guide",
introTitle:"Stick it here!💌",
introText:"This is HeartSpace Stick your heart, spread joy, and feel the positivity together! ✨❤️.",
start:"💌 Stick Your Heart"
}

};

function applyLang(){

let t=text[lang];

document.getElementById("title").innerText=t.title;
document.getElementById("writeBtn").innerText=t.write;
document.getElementById("guideBtn").innerText=t.guide;

document.getElementById("introTitle").innerText=t.introTitle;
document.getElementById("introText").innerText=t.introText;
document.getElementById("startBtn").innerText=t.start;

}

function setLang(l){
lang=l;
localStorage.setItem("lang",l);
applyLang();
}

function loadLang(){
let saved=localStorage.getItem("lang");
if(saved)lang=saved;
applyLang();
}

/* popup */

function closeIntro(){
document.getElementById("introPopup").style.display="none";
}

function openIntro(){
document.getElementById("introPopup").style.display="flex";
}

/* modal */

function openModal(){
modal.style.display="block";
}

function closeModal(){
modal.style.display="none";
}

/* create note */

function createNote(data,index){

const note=document.createElement("div");

note.className="note "+data.style+" note-pop";

note.innerText=data.text;

note.style.left=data.x+"px";
note.style.top=data.y+"px";

note.style.transform=`rotate(${data.rotate}deg)`;

/* click zoom */

note.onclick=function(e){

if(isDragging) return;

if(note.classList.contains("zoom")){
note.classList.remove("zoom");
}else{

document.querySelectorAll(".note").forEach(n=>{
n.classList.remove("zoom");
});

note.classList.add("zoom");

}

};

enableDrag(note,index);

wall.appendChild(note);

}

/* submit note */

function submitNote(){

const textMsg=input.value.trim();

if(textMsg==="")return;

const style=document.querySelector('input[name="style"]:checked').value;

const x=Math.random()*(wall.clientWidth-120);
const y=Math.random()*(wall.clientHeight-120);

const rotate=Math.random()*10-5;

const noteData={text:textMsg,style,x,y,rotate};

notes.push(noteData);

localStorage.setItem("notes",JSON.stringify(notes));

createNote(noteData,notes.length-1);

document.getElementById("count").innerText=notes.length;

input.value="";

closeModal();

}

/* drag */

function enableDrag(note,index){

let offsetX,offsetY;

note.onmousedown=function(e){

isDragging=false;

offsetX=e.clientX-note.offsetLeft;
offsetY=e.clientY-note.offsetTop;

document.onmousemove=function(e){

isDragging=true;

let x=e.clientX-offsetX;
let y=e.clientY-offsetY;

note.style.left=x+"px";
note.style.top=y+"px";

};

document.onmouseup=function(){

document.onmousemove=null;

notes[index].x=parseInt(note.style.left);
notes[index].y=parseInt(note.style.top);

localStorage.setItem("notes",JSON.stringify(notes));

};

};

}



/* sparkles */

const sparkles=document.getElementById("sparkles");

function createSparkle(){

const s=document.createElement("div");

s.className="sparkle";

s.style.left=Math.random()*100+"%";

const size=3+Math.random()*4;

s.style.width=size+"px";
s.style.height=size+"px";

s.style.animationDuration=5+Math.random()*5+"s";

sparkles.appendChild(s);

setTimeout(()=>s.remove(),10000);

}

setInterval(createSparkle,400);

/* bubbles */

const bubbles=document.getElementById("bubbles");

function createBubble(){

const b=document.createElement("div");

b.className="bubble";

const size=10+Math.random()*20;

b.style.width=size+"px";
b.style.height=size+"px";

b.style.left=Math.random()*100+"%";

b.style.animationDuration=8+Math.random()*6+"s";

bubbles.appendChild(b);

setTimeout(()=>b.remove(),15000);

}

setInterval(createBubble,1200);

const zoomOverlay=document.getElementById("zoomOverlay");
const zoomNote=document.getElementById("zoomNote");

function openZoom(note){

zoomNote.className=note.className;
zoomNote.innerText=note.innerText;

zoomOverlay.style.display="flex";

}

zoomOverlay.onclick=function(){

zoomOverlay.style.display="none";

}



/* load notes */

notes.forEach((n,i)=>createNote(n,i));

loadLang();
openIntro();
