function getTimeOnToday(timeHMS){
    const n = new Date();
    const year = n.getFullYear();
    const month = String(n.getMonth() + 1).padStart(2, '0');
    const day = String(n.getDate()).padStart(2, '0');
    return new Date(`${year}-${month}-${day}` + 'T' + timeHMS);
}

function getTimeFormatNum(hms){
    return `${String(hms[0]).padStart(2, "0")}:${String(hms[1]).padStart(2, "0")}:${String(hms[2]).padStart(2, "0")}`;
}

function getTimeFormatObj(timeObj){
    const hours = String(timeObj.getHours()).padStart(2, '0');
    const minutes = String(timeObj.getMinutes()).padStart(2, '0');
    const seconds = String(timeObj.getSeconds()).padStart(2, '0');
    return getTimeFormatNum([hours, minutes, seconds]);
}

function timeDifference(lhand, rhand){
    if (lhand > rhand){
        let diff = new Date(lhand.getTime() - rhand.getTime());
        let hours = diff.getUTCHours();     // 시간
        let minutes = diff.getUTCMinutes(); // 분
        let seconds = diff.getUTCSeconds(); // 초
        return [hours, minutes, seconds];
    } else {
        return [0, 0, 0];
    }
}

function timerToggle(index){
    if (timerObj[index].dataset.toggle === "ON"){
        timerObj[index].dataset.toggle = "OFF";
        timerObj[index].querySelector(".timerToggleBtn").value = "재시작";
        timerObj[index].querySelectorAll("div")[0].style.gridRow = 'span 1';
        timerObj[index].querySelectorAll("div")[1].style.display = 'block';
    } else{
        timerObj[index].dataset.toggle = "ON";
        timerObj[index].querySelector(".timerToggleBtn").value = "일시정지";
        timerObj[index].querySelectorAll("div")[0].style.gridRow = 'span 4';
        timerObj[index].querySelectorAll("div")[1].style.display = 'none';
        timerObj[index].style.backgroundColor = 'powderblue';
    }
}

function setTime(index){
    timerData[index] = getTimeOnToday(timerObj[index].querySelector(".timerSetText").value);
    timerObj[index].querySelector(".timerClock").innerText = getTimeFormatObj(timerData[index]);
}