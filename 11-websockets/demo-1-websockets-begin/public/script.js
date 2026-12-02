(() => {
  const ws = new WebSocket("ws://localhost:3000/chat")

  function init() {
    setInterval(
      () => ws.send("ping"),
      2000
    )

    fibinnaci(60);

    ws.onerror = e => {
      console.log(e);
    }

    ws.onmessage = text => {
      if (text === "pong") {
        // connection is active, if we haven't heard a pong, try reconnect.
      }
      console.log("got text:" + text.data)
      id("output").innerText += text.data + "\n";
    }

    id('sendBtn').addEventListener('click', e => {
      e.preventDefault();
      sendChat();
    })
  }

  function sendChat() {
    const chatMsg = id("textInput").value;
    ws.send(chatMsg);
    id("textInput").value = "";
  }

  const id = elemId => document.getElementById(elemId);

  window.addEventListener('load', init);
})();