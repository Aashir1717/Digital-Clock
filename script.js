function clock(){
    var today = new Date();

    var hours = today.getHours();
    var minutes = today.getMinutes();
    var seconds = today.getSeconds();
    let period = "AM";


    //Set Time Periods (AM/PM)
    if(hours >=12){
        period="PM";
    }

    //Set The 12-Hours Clock Format
    hours = hours > 12 ? hours % 12 : hours;

    document.querySelector(".hours").innerHTML = hours;
    document.querySelector(".minutes").innerHTML = minutes;
    document.querySelector(".seconds").innerHTML = seconds;
    document.querySelector(".period").innerHTML = period;

}

var updateClock = setInterval(clock,1000)