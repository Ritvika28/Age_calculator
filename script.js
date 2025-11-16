let userinput=document.getElementById("date");
userinput.max=new Date().toISOString().split("T")[0];
function calculateage(){
    let birthdate=new Date(userinput.value);
    let d1=birthdate.getDate();
    let m1=birthdate.getMonth()+1;
    let y1=birthdate.getFullYear();

    let today=new Date();
    
    let d2=today.getDate();
    let m2=today.getMonth()+1;
    let y2=today.getFullYear();
}