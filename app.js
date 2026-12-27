const modeButtons=document.querySelectorAll(".mode");
const homePanel=document.getElementById("home-panel");
const projectPanel=document.getElementById("project-panel");
const chatLog=document.getElementById("chat-log");
const input=document.getElementById("message-input");
const voiceNote=document.getElementById("voice-note");
const voiceButton=document.getElementById("voice-button");
const assistantStatus=document.getElementById("assistant-status");
const capability=document.getElementById("voice-capability");
const stopSpeaking=document.getElementById("stop-speaking");
const SpeechRecognition=window.SpeechRecognition||window.webkitSpeechRecognition;
let recognition=null;
let listening=false;

modeButtons.forEach(button=>button.addEventListener("click",()=>{
 const project=button.dataset.mode==="project";
 modeButtons.forEach(item=>{const active=item===button;item.classList.toggle("active",active);item.setAttribute("aria-pressed",String(active));});
 homePanel.classList.toggle("hidden",project);projectPanel.classList.toggle("hidden",!project);
}));

function addMessage(text,kind){
 const bubble=document.createElement("div");bubble.className="bubble "+(kind==="user"?"user-bubble":"joker-bubble");
 bubble.textContent=text;chatLog.appendChild(bubble);chatLog.scrollTop=chatLog.scrollHeight;
}
function demoReply(message){
 const text=message.toLowerCase();
 if(text.includes("clean")||text.includes("room"))return "Let's start small. Pick up rubbish, put clothes in one place, clear your bed, then arrange the floor. This is a demo reply; the live AI brain is not connected yet.";
 if(text.includes("project")||text.includes("plan")||text.includes("task"))return "Break the work into small steps. Choose one next action, set a deadline, and track what is finished. The live project assistant will come in a later build.";
 if(text.includes("robot")||text.includes("dock"))return "The future robot needs a safe mobile base, sensors, battery monitoring and a charging dock. We must test movement and charging safely before allowing automatic movement.";
 return "I heard your message. This is the voice prototype, not the connected AI brain yet. I can capture your voice and speak a demo reply, but I cannot research live information or control a robot at this stage.";
}
function speak(text){
 if(!("speechSynthesis" in window)){voiceNote.textContent="Your browser cannot speak replies. You can still read them on screen.";return;}
 window.speechSynthesis.cancel();
 const utterance=new SpeechSynthesisUtterance(text);
 const voices=window.speechSynthesis.getVoices();
 utterance.voice=voices.find(v=>v.lang==="en-NG")||voices.find(v=>v.lang.startsWith("en"))||null;
 utterance.lang=utterance.voice?.lang||"en";
 utterance.rate=1;utterance.pitch=1;
 utterance.onstart=()=>{assistantStatus.textContent="Joker is speaking";voiceNote.textContent="Joker is replying aloud…";};
 utterance.onend=()=>{assistantStatus.textContent="Joker is ready to listen";voiceNote.textContent="Tap the microphone when you want to speak again.";};
 utterance.onerror=()=>{assistantStatus.textContent="Joker is ready";voiceNote.textContent="Spoken reply unavailable. Read the reply on screen.";};
 window.speechSynthesis.speak(utterance);
}
function sendMessage(message,fromVoice=false){
 const clean=message.trim();if(!clean)return;
 addMessage(clean,"user");input.value="";
 const reply=demoReply(clean);
 window.setTimeout(()=>{addMessage(reply,"joker");speak(reply);},250);
 if(fromVoice)voiceNote.textContent="Voice captured. Joker is preparing a demo reply…";
}
document.getElementById("chat-form").addEventListener("submit",event=>{event.preventDefault();sendMessage(input.value);});
document.querySelectorAll(".quick-card").forEach(button=>button.addEventListener("click",()=>sendMessage(button.dataset.prompt||"")));
stopSpeaking.addEventListener("click",()=>{if("speechSynthesis"in window)window.speechSynthesis.cancel();assistantStatus.textContent="Joker is ready to listen";voiceNote.textContent="Joker stopped speaking.";});

if(SpeechRecognition){
 recognition=new SpeechRecognition();recognition.lang="en-NG";recognition.interimResults=false;recognition.maxAlternatives=1;recognition.continuous=false;
 capability.textContent="Voice input and spoken replies available where supported";
 voiceButton.addEventListener("click",()=>{
  if(listening){recognition.stop();return;}
  if("speechSynthesis"in window)window.speechSynthesis.cancel();
  try{recognition.start();}catch(error){voiceNote.textContent="Microphone is starting or busy. Wait a moment and try again.";}
 });
 recognition.onstart=()=>{listening=true;voiceButton.classList.add("listening");voiceButton.querySelector("b").textContent="Listening… tap to stop";assistantStatus.textContent="Joker is listening";voiceNote.textContent="Speak clearly. Joker will reply after you finish.";};
 recognition.onresult=event=>{const transcript=event.results?.[0]?.[0]?.transcript||"";if(transcript)sendMessage(transcript,true);};
 recognition.onerror=event=>{voiceNote.textContent=event.error==="not-allowed"?"Microphone permission was blocked. Allow microphone access in your browser settings.":"I could not hear that. Check your microphone or type instead.";assistantStatus.textContent="Joker is ready to listen";};
 recognition.onend=()=>{listening=false;voiceButton.classList.remove("listening");voiceButton.querySelector("b").textContent="Tap to speak";if(assistantStatus.textContent==="Joker is listening")assistantStatus.textContent="Joker is ready to listen";};
}else{
 capability.textContent="Voice recognition is not supported in this browser";
 voiceButton.disabled=true;voiceButton.querySelector("b").textContent="Voice not supported";
 voiceNote.textContent="Try opening this page in Chrome and allow microphone access. Typing still works.";
}
if(!("speechSynthesis"in window))stopSpeaking.hidden=true;
