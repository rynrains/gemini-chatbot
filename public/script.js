document.addEventListener('DOMContentLoaded', () => {
  const chatForm = document.getElementById('chat-form');
  const userInput = document.getElementById('user-input');
  const chatBox = document.getElementById('chat-box');

  const addMessage = (text, sender, elementId) => {
    const messageElement = document.createElement('div');
    messageElement.classList.add('message', `${sender}-message`);
    messageElement.textContent = text;
    if (elementId) messageElement.id = elementId;
    chatBox.appendChild(messageElement);
    chatBox.scrollTop = chatBox.scrollHeight;
  };

  const handleChatSubmit = async (event) => {
    event.preventDefault();

    const userMessage = userInput.value.trim();
    if (!userMessage) return;

    addMessage(userMessage, 'user');
    userInput.value = '';

    const thinkingMessageId = `bot-thinking-${Date.now()}`;
    addMessage('Thinking...', 'bot', thinkingMessageId);

    try {
      const response = await fetch('http://localhost:3000/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          conversation: [{ role: 'user', text: userMessage }],
        }),
      });

      const thinkingElement = document.getElementById(thinkingMessageId);

      if (!response.ok) {
        if (thinkingElement) thinkingElement.textContent = 'Failed to get response from server.';
        return;
      }

      const data = await response.json();
      if (thinkingElement) {
        thinkingElement.textContent = data?.result || 'Sorry, no response received.';
      }
    } catch (error) {
      console.error('Error fetching chat response:', error);
      const thinkingElement = document.getElementById(thinkingMessageId);
      if (thinkingElement) {
        thinkingElement.textContent = 'Failed to get response from server.';
      }
    }
  };

  chatForm.addEventListener('submit', handleChatSubmit);
});
