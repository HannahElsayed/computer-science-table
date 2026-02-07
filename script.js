const days = ["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];
const todayName = days[new Date().getDay()];

document.querySelectorAll("tbody tr").forEach(row => {
  if(row.dataset.day === todayName){
    row.classList.add("today");
  }
});