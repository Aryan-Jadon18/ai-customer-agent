(function () {
  var API_URL = 'http://localhost:3000/api/chat';
  var STORE_ID = 'support-saas-ai.myshopify.com';
  var CUSTOMER = { email: 'test@example.com', name: 'Test User' };

  var toggle = document.getElementById('chat-toggle');
  var box = document.getElementById('chat-box');
  var messages = document.getElementById('chat-messages');
  var input = document.getElementById('chat-input');
  var sendBtn = document.getElementById('chat-send');

  // Open / close widget
  toggle.addEventListener('click', function () {
    box.classList.toggle('open');
    if (box.classList.contains('open')) input.focus();
  });

  // Send on button click or Enter key
  sendBtn.addEventListener('click', sendMessage);
  input.addEventListener('keydown', function (e) {
    if (e.key === 'Enter') sendMessage();
  });

  function sendMessage() {
    var text = input.value.trim();
    if (!text) return;

    appendMessage(text, 'user');
    input.value = '';
    sendBtn.disabled = true;

    fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        storeId: STORE_ID,
        message: text,
        customer: CUSTOMER,
      }),
    })
      .then(function (res) { return res.json(); })
      .then(function (data) {
        appendMessage(data.reply || 'No response.', 'bot');
      })
      .catch(function () {
        appendMessage('Something went wrong. Please try again.', 'bot');
      })
      .finally(function () {
        sendBtn.disabled = false;
        input.focus();
      });
  }

  function appendMessage(text, type) {
    var div = document.createElement('div');
    div.className = 'msg ' + type;
    div.textContent = text;
    messages.appendChild(div);
    messages.scrollTop = messages.scrollHeight;
  }
})();
