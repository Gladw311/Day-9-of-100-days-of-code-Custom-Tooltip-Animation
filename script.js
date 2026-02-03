<script>
// Create a toast container dynamically
const style = document.createElement('style');
style.innerHTML = `
  .toast-msg {
    position: fixed;
    bottom: 30px;
    left: 50%;
    transform: translateX(-50%);
    background: #333;
    color: #fff;
    padding: 12px 24px;
    border-radius: 30px;
    font-size: 14px;
    box-shadow: 0 5px 15px rgba(0,0,0,0.3);
    opacity: 0;
    transition: opacity 0.3s, bottom 0.3s;
    z-index: 1000;
  }
  .toast-msg.show {
    opacity: 1;
    bottom: 50px;
  }
`;
document.head.appendChild(style);

const toast = document.createElement('div');
toast.className = 'toast-msg';
document.body.appendChild(toast);

// Function to show toast
function showToast(message) {
  toast.innerText = message;
  toast.classList.add('show');
  setTimeout(() => {
    toast.classList.remove('show');
  }, 2500);
}

// Add click events to all icon containers
document.querySelectorAll('.icon-container').forEach(item => {
  item.addEventListener('click', () => {
    const action = item.querySelector('.tooltip').innerText;
    showToast(`Action Triggered: ${action}`);
  });
});
</script>