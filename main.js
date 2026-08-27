
function button_status(){
    // alert("working");
    var window_status = document.getElementById('window');

    var value = window_status.value;
    if(value == 0){
        document.getElementById('window').data = "/img/night-window.svg";
        document.getElementById('window').value = 1;

        document.body.style.backgroundColor = "#fef2ff";
        document.querySelector('.heading').style.color = "#d5a7d9"
    }
    else{
        document.getElementById('window').data = "/img/day-window.svg";
        document.getElementById('window').value = 0;

        document.body.style.backgroundColor = "#ffdde6";
        document.querySelector('.heading').style.color = "#f67499"
    }
}


document.addEventListener('DOMContentLoaded', function () {
    const toggleButton = document.getElementById('toggleLight');
    const svgContainer = document.getElementById('svg-container');

    toggleButton.addEventListener('click', function () {
        if (svgContainer.classList.contains('hidden')) {
            svgContainer.classList.remove('hidden');
            svgContainer.classList.add('light-on');
        } else {
            svgContainer.classList.remove('light-on');
            svgContainer.classList.add('light-off');
        }
    });
});