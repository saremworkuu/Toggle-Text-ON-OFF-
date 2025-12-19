const statusText = document.getElementById('status-text');
const toggleButton = document.getElementById('toggle-btn');

let isOn = false;
toggleButton.addEventListener('click', function() {

    isOn = !isOn;

    if (isOn) {
        statusText.textContent = "ON";
    } else {
        statusText.textContent = "OFF";
    }
});