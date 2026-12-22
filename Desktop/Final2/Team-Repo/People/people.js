
console.log("hello")
const titleContainer = document.getElementById('title-container'); 
const person1Container = document.getElementById('p1-container'); 
const person2Container = document.getElementById('p2-info'); 
const person3Container = document.getElementById('p3-container'); 
const person4Container = document.getElementById('p4-info'); 
const person5Container = document.getElementById('p5-container'); 
const person6Container = document.getElementById('p6-info'); 
const person7Container = document.getElementById('p7-container'); 
const person8Container = document.getElementById('p8-info'); 
const person9Container = document.getElementById('p9-container'); 
const person10Container = document.getElementById('p10-info'); 
 
titleContainer.style.display = 'block';
person1Container.style.display = 'none';
person2Container.style.display = 'none'; 
person3Container.style.display = 'none'; 
person4Container.style.display = 'none'; 
person5Container.style.display = 'none'; 
person6Container.style.display = 'none'; 
person7Container.style.display = 'none'; 
person8Container.style.display = 'none'; 
person9Container.style.display = 'none'; 
person10Container.style.display = 'none'; 
 
const peopleItem = document.getElementById('people-nav'); 
 
Object.values(peopleItem).forEach(peopleInfo => {
    console.log(peopleItem); 
}); 
 
const peopleInfoHTML = document.querySelectorAll(".people-info"); 
peopleInfoHTML.forEach(element => {
    console.log(element.textContent); 
    element.addEventListener('click', () => handleSettings(element.textContent)); 
}); 
 
let peopleTitle = document.getElementById("people-title");
 
 
function handleSettings(title){
    console.log(title);
     peopleTitle.textContent = title; 
 
}
 
function handle_click(name){
    console.log("Debug: Function handle_click has been triggered"); 
    switch(name){
        case 'title': 
            titleContainer.style.display = 'block';
            person1Container.style.display = 'none';
            person2Container.style.display = 'none'; 
            person3Container.style.display = 'none'; 
            person4Container.style.display = 'none'; 
            person5Container.style.display = 'none'; 
            person6Container.style.display = 'none'; 
            person7Container.style.display = 'none'; 
            person8Container.style.display = 'none'; 
            person9Container.style.display = 'none'; 
            person10Container.style.display = 'none'; 
            break;
        case 'person1': 
            titleContainer.style.display = 'none';
            person1Container.style.display = 'block';
            person2Container.style.display = 'none'; 
            person3Container.style.display = 'none'; 
            person4Container.style.display = 'none'; 
            person5Container.style.display = 'none'; 
            person6Container.style.display = 'none'; 
            person7Container.style.display = 'none'; 
            person8Container.style.display = 'none'; 
            person9Container.style.display = 'none'; 
            person10Container.style.display = 'none'; 
            break; 
        case 'person2': 
            titleContainer.style.display = 'none';
            person1Container.style.display = 'none';
            person2Container.style.display = 'block'; 
            person3Container.style.display = 'none'; 
            person4Container.style.display = 'none'; 
            person5Container.style.display = 'none'; 
            person6Container.style.display = 'none'; 
            person7Container.style.display = 'none'; 
            person8Container.style.display = 'none'; 
            person9Container.style.display = 'none'; 
            person10Container.style.display = 'none'; 
            break; 
        case 'person3': 
            titleContainer.style.display = 'none';
            person1Container.style.display = 'none';
            person2Container.style.display = 'none'; 
            person3Container.style.display = 'block'; 
            person4Container.style.display = 'none'; 
            person5Container.style.display = 'none'; 
            person6Container.style.display = 'none'; 
            person7Container.style.display = 'none'; 
            person8Container.style.display = 'none'; 
            person9Container.style.display = 'none'; 
            person10Container.style.display = 'none'; 
            break; 
        case 'person4': 
            titleContainer.style.display = 'none';
            person1Container.style.display = 'none';
            person2Container.style.display = 'none'; 
            person3Container.style.display = 'none'; 
            person4Container.style.display = 'block'; 
            person5Container.style.display = 'none'; 
            person6Container.style.display = 'none'; 
            person7Container.style.display = 'none'; 
            person8Container.style.display = 'none'; 
            person9Container.style.display = 'none'; 
            person10Container.style.display = 'none'; 
            break; 
        case 'person5': 
            titleContainer.style.display = 'none';
            person1Container.style.display = 'none';
            person2Container.style.display = 'none'; 
            person3Container.style.display = 'none'; 
            person4Container.style.display = 'none'; 
            person5Container.style.display = 'block'; 
            person6Container.style.display = 'none'; 
            person7Container.style.display = 'none'; 
            person8Container.style.display = 'none'; 
            person9Container.style.display = 'none'; 
            person10Container.style.display = 'none'; 
            break; 
        case 'person6': 
            titleContainer.style.display = 'none';
            person1Container.style.display = 'none';
            person2Container.style.display = 'none'; 
            person3Container.style.display = 'none'; 
            person4Container.style.display = 'none'; 
            person5Container.style.display = 'none'; 
            person6Container.style.display = 'block'; 
            person7Container.style.display = 'none'; 
            person8Container.style.display = 'none'; 
            person9Container.style.display = 'none'; 
            person10Container.style.display = 'none'; 
            break; 
        case 'person7': 
            titleContainer.style.display = 'none';
            person1Container.style.display = 'none';
            person2Container.style.display = 'none'; 
            person3Container.style.display = 'none'; 
            person4Container.style.display = 'none'; 
            person5Container.style.display = 'none'; 
            person6Container.style.display = 'none'; 
            person7Container.style.display = 'block'; 
            person8Container.style.display = 'none'; 
            person9Container.style.display = 'none'; 
            person10Container.style.display = 'none'; 
            break; 
        case 'person8': 
            titleContainer.style.display = 'none';
            person1Container.style.display = 'none';
            person2Container.style.display = 'none'; 
            person3Container.style.display = 'none'; 
            person4Container.style.display = 'none'; 
            person5Container.style.display = 'none'; 
            person6Container.style.display = 'none'; 
            person7Container.style.display = 'none'; 
            person8Container.style.display = 'block'; 
            person9Container.style.display = 'none'; 
            person10Container.style.display = 'none';  
            break; 
        case 'person9': 
            titleContainer.style.display = 'none';
            person1Container.style.display = 'none';
            person2Container.style.display = 'none'; 
            person3Container.style.display = 'none'; 
            person4Container.style.display = 'none'; 
            person5Container.style.display = 'none'; 
            person6Container.style.display = 'none'; 
            person7Container.style.display = 'none'; 
            person8Container.style.display = 'none'; 
            person9Container.style.display = 'block'; 
            person10Container.style.display = 'none'; 
            break;       
        case 'person10': 
            titleContainer.style.display = 'none';
            person1Container.style.display = 'none';
            person2Container.style.display = 'none'; 
            person3Container.style.display = 'none'; 
            person4Container.style.display = 'none'; 
            person5Container.style.display = 'none'; 
            person6Container.style.display = 'none'; 
            person7Container.style.display = 'none'; 
            person8Container.style.display = 'none'; 
            person9Container.style.display = 'none'; 
            person10Container.style.display = 'block'; 
            break;      
    }
 
}

fetch('people.json')
    .then(response => response.json())
    .then(data => {
        data.forEach(item => {
            document.querySelectorAll(`#${item.id} h1`).forEach((row, i) => {
                row.innerHTML += `<p class="${item.company}">${item.answers[i]}</p>`;
            });
        });
    });