let onlinebtn = document.getElementById("onlinebtn");
let offlinebtn = document.getElementById("offlinebtn");
let darkbtn = document.getElementById("darkbtn");

let userstatus = document.getElementById("userstatus");
let typingstatus = document.getElementById("typingstatus");
let msgcount = document.getElementById("msgcount");
let msginput = document.getElementById("msginput");
let chatform = document.getElementById("chatform");
let chatmessages = document.getElementById("chatmessages");

function chatSession(username) {
  let isOnline = false;
  let isTyping = false;
  let messageCount = 0;

  function addBubble(text, type="sent") {
    let msg = document.createElement("div");
    msg.className = `max-w-[70%] px-3 py-2 rounded-lg text-sm shadow ${
      type === "sent"
        ? "bg-green-500 text-white self-end"
        : "bg-gray-300 dark:bg-[#2a3942] dark:text-white self-start"
    }`;
    msg.innerText = text;
    chatmessages.appendChild(msg);
    chatmessages.scrollTop = chatmessages.scrollHeight;
  }

  return {
    goOnline() {
      isOnline = true;
      userstatus.innerText = "online";
      userstatus.className = "text-xs text-blue-500";
      addBubble(username + " is online", "system");
    },

    goOffline() {
      isOnline = false;
      isTyping = false;
      userstatus.innerText = "offline";
      userstatus.className = "text-xs text-red-500";
      typingstatus.innerText = "";
      addBubble(username + " is offline", "system");
    },

    startTyping() {
      if (!isOnline || isTyping) return;
      isTyping = true;
      typingstatus.innerText = "Typing...";
    },

    stopTyping() {
      if (!isTyping) return;
      isTyping = false;
      typingstatus.innerText = "";
    },

    sendMessage(message) {
      if (!isOnline) {
        addBubble("You are offline!", "system");
        return;
      }
      if (message.trim() === "") return;

      messageCount++;
      msgcount.innerText = messageCount;
      addBubble(message, "sent");
      msginput.value = "";
    }
  };
}

let Rishi = chatSession("Rishi");

onlinebtn.addEventListener("click", () => Rishi.goOnline());
offlinebtn.addEventListener("click", () => Rishi.goOffline());

msginput.addEventListener("focus", () => Rishi.startTyping());
msginput.addEventListener("blur", () => Rishi.stopTyping());
msginput.addEventListener("input", () => {
  msginput.value.length > 0 ? Rishi.startTyping() : Rishi.stopTyping();
});

chatform.addEventListener("submit", (e) => {
  e.preventDefault();
  Rishi.stopTyping();
  Rishi.sendMessage(msginput.value);
});

darkbtn.addEventListener("click", () => {
  document.documentElement.classList.toggle("dark");
  darkbtn.innerText = document.documentElement.classList.contains("dark") ? "Light Mode" : "Dark Mode";
});