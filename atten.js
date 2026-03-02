const students = [
    "Arun","Bala","Kumar","Divya","Priya",
    "Ravi","Sneha","Vijay","Anu","Karthik"
];

// LOGIN
function login(){
    const dept = document.getElementById("dept").value;
    const year = document.getElementById("year").value;

    if(dept=="" || year==""){
        alert("Select department & year");
        return;
    }

    localStorage.setItem("dept",dept);
    localStorage.setItem("year",year);

    window.location="attendance.html";
}

// LOAD ATTENDANCE PAGE
if(document.getElementById("table")){
    const dept = localStorage.getItem("dept");
    const year = localStorage.getItem("year");

    document.getElementById("title").innerText =
        dept + " - " + year + " Year";

    const table = document.getElementById("table");

    students.forEach(name=>{
        const row = table.insertRow();

        row.insertCell(0).innerText = name;
        row.insertCell(1).innerHTML =
            `<input type="radio" name="${name}" checked>`;
        row.insertCell(2).innerHTML =
            `<input type="radio" name="${name}">`;
    });
}

// SAVE ATTENDANCE
function saveAttendance(){
    const data = JSON.parse(localStorage.getItem("report")) || {};

    students.forEach(name=>{
        const radios = document.getElementsByName(name);
        const present = radios[0].checked;

        if(!data[name]) data[name]={present:0,total:0};

        if(present) data[name].present++;
        data[name].total++;
    });

    localStorage.setItem("report",JSON.stringify(data));
    alert("Attendance Saved");
}

function goReport(){
    window.location="report.html";
}

function logout(){
    window.location="login.html";
}

// REPORT PAGE
if(document.getElementById("reportTable")){
    const report = JSON.parse(localStorage.getItem("report")) || {};
    const table = document.getElementById("reportTable");

    for(let name in report){
        const row = table.insertRow();
        const percent =
        ((report[name].present/report[name].total)*100).toFixed(1)+"%";

        row.insertCell(0).innerText=name;
        row.insertCell(1).innerText=report[name].present;
        row.insertCell(2).innerText=report[name].total;
        row.insertCell(3).innerText=percent;
    }
}

function back(){
    window.location="attendance.html";
}