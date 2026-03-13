function showProject(projectId){

document.querySelector(".project-options").style.display="none";

document.getElementById(projectId).style.display="block";

}

function goBack(){

document.querySelector(".project-options").style.display="flex";

document.querySelectorAll(".project-content").forEach(section => {
section.style.display="none";
});

}