const API_KEY = "API_KEY"; // Place your own API_KEY here. 
let MODEL = "gemini-1.5-flash";

let input = document.querySelector("input");
let arrowBtn = document.querySelector(".arrow");
let chatBox = document.querySelector(".box");
let welcomeHeading = document.querySelector("#welcome");







arrowBtn.addEventListener("click", sendMessage);

input.addEventListener("keypress", (e) => {
      if(e.key === "Enter"){
        sendMessage();
      }
    });
    
    function newChat(){
      chatBox.innerHTML = "";
      welcomeHeading.style.display = "block";
    }
    

async function sendMessage() {
  
  let userMsg = input.value.trim();
   if(!userMsg) return;


   welcomeHeading.style.display = "none";

   chatBox.innerHTML += `
     <div class="myMessage">
                <p class="request">${userMsg}</p>
                <img src="./myImg.jpg" class="myImg" alt="">
            </div>
   `; 

    input.value = "";

   
    try {
      let response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent?key=${API_KEY}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
            contents: [{parts: [{text: userMsg}] }],
        })
      });
      
     let data = await response.json();

      let botMsg = data?.candidates?.[0]?.content?.parts[0]?.text;

      chatBox.innerHTML += `
        <div class="botMessage">
                <img src="./gemini-logo.png" class="gemini-img" alt="">
                <p class="response">${botMsg}</p>
            </div>
      `;

    }
    catch(err){
       alert(err);
    }
   
}
