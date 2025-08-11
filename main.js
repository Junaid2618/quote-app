let button = document.querySelector("button")
let h1 = document.querySelector("h1")
let p = document.querySelector("p")



const getquotes = async () => {
    
    const response = await fetch ('https://dummyjson.com/quotes/random')
    const data = await response.json()
   
    h1.innerText = data.quote
    p.innerText =  data.author


}

button.addEventListener("click" , getquotes )


getquotes()


let copyBtn = document.createElement("button");
copyBtn.innerText = "Copy Quote";
document.querySelector(".card").appendChild(copyBtn);

copyBtn.addEventListener("click", () => {
    let textToCopy = `"${h1.innerText}" — ${p.innerText}`;
    navigator.clipboard.writeText(textToCopy);
    alert("Quote copied!");
});



let speakBtn = document.createElement("button");
speakBtn.innerText = "🔊 Listen";
document.querySelector(".card").appendChild(speakBtn);

speakBtn.addEventListener("click", () => {
    let speech = new SpeechSynthesisUtterance(`${h1.innerText} by ${p.innerText}`);
    speech.lang = "en-US";
    speech.pitch = 3;
    speech.rate = 1;
    window.speechSynthesis.speak(speech);
});


