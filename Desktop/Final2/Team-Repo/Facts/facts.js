console.log("hello")
const titleContainer = document.getElementById('title-container'); 
const netflix1Container = document.getElementById('n1-container'); 
const netflix2Container = document.getElementById('n2-info'); 
const netflix3Container = document.getElementById('n3-container'); 
const netflix4Container = document.getElementById('n4-info'); 
const netflix5Container = document.getElementById('n5-container'); 
const hbo1Container = document.getElementById('h1-info'); 
const hbo2Container = document.getElementById('h2-container'); 
const hbo3Container = document.getElementById('h3-info'); 
const hbo4Container = document.getElementById('h4-container'); 
const hbo5Container = document.getElementById('h5-info'); 

titleContainer.style.display = 'block';
netflix1Container.style.display = 'none';
netflix2Container.style.display = 'none'; 
netflix3Container.style.display = 'none'; 
netflix4Container.style.display = 'none'; 
netflix5Container.style.display = 'none'; 
hbo1Container.style.display = 'none'; 
hbo2Container.style.display = 'none'; 
hbo3Container.style.display = 'none'; 
hbo4Container.style.display = 'none'; 
hbo5Container.style.display = 'none'; 

const productsItem = document.getElementById('products-nav'); 

Object.values(productsItem).forEach(productsInfo => {
    console.log(productsItem); 
}); 

const productsInfoHTML = document.querySelectorAll(".products-info"); 
productsInfoHTML.forEach(element => {
    console.log(element.textContent); 
    element.addEventListener('click', () => handleSettings(element.textContent)); 
}); 

let productsTitle = document.getElementById("products-title");


function handleSettings(title){
    console.log(title);
     productsTitle.textContent = title; 

}

function handle_click(name){
    console.log("Debug: Function handle_click has been triggered"); 
    switch(name){
        case 'title': 
            titleContainer.style.display = 'block';
            netflix1Container.style.display = 'none';
            netflix2Container.style.display = 'none'; 
            netflix3Container.style.display = 'none'; 
            netflix4Container.style.display = 'none'; 
            netflix5Container.style.display = 'none'; 
            hbo1Container.style.display = 'none'; 
            hbo2Container.style.display = 'none'; 
            hbo3Container.style.display = 'none'; 
            hbo4Container.style.display = 'none'; 
            hbo5Container.style.display = 'none'; 
            break;
        case 'netflix1': 
            titleContainer.style.display = 'none';
            netflix1Container.style.display = 'block';
            netflix2Container.style.display = 'none'; 
            netflix3Container.style.display = 'none'; 
            netflix4Container.style.display = 'none'; 
            netflix5Container.style.display = 'none'; 
            hbo1Container.style.display = 'none'; 
            hbo2Container.style.display = 'none'; 
            hbo3Container.style.display = 'none'; 
            hbo4Container.style.display = 'none'; 
            hbo5Container.style.display = 'none'; 
            break; 
        case 'netflix2': 
            titleContainer.style.display = 'none';
            netflix1Container.style.display = 'none';
            netflix2Container.style.display = 'block'; 
            netflix3Container.style.display = 'none'; 
            netflix4Container.style.display = 'none'; 
            netflix5Container.style.display = 'none'; 
            hbo1Container.style.display = 'none'; 
            hbo2Container.style.display = 'none'; 
            hbo3Container.style.display = 'none'; 
            hbo4Container.style.display = 'none'; 
            hbo5Container.style.display = 'none'; 
            break; 
        case 'netflix3': 
            titleContainer.style.display = 'none';
            netflix1Container.style.display = 'none';
            netflix2Container.style.display = 'none'; 
            netflix3Container.style.display = 'block'; 
            netflix4Container.style.display = 'none'; 
            netflix5Container.style.display = 'none'; 
            hbo1Container.style.display = 'none'; 
            hbo2Container.style.display = 'none'; 
            hbo3Container.style.display = 'none'; 
            hbo4Container.style.display = 'none'; 
            hbo5Container.style.display = 'none'; 
            break; 
        case 'netflix4': 
            titleContainer.style.display = 'none';
            netflix1Container.style.display = 'none';
            netflix2Container.style.display = 'none'; 
            netflix3Container.style.display = 'none'; 
            netflix4Container.style.display = 'block'; 
            netflix5Container.style.display = 'none'; 
            hbo1Container.style.display = 'none'; 
            hbo2Container.style.display = 'none'; 
            hbo3Container.style.display = 'none'; 
            hbo4Container.style.display = 'none'; 
            hbo5Container.style.display = 'none'; 
            break; 
        case 'netflix5': 
            titleContainer.style.display = 'none';
            netflix1Container.style.display = 'none';
            netflix2Container.style.display = 'none'; 
            netflix3Container.style.display = 'none'; 
            netflix4Container.style.display = 'none'; 
            netflix5Container.style.display = 'block'; 
            hbo1Container.style.display = 'none'; 
            hbo2Container.style.display = 'none'; 
            hbo3Container.style.display = 'none'; 
            hbo4Container.style.display = 'none'; 
            hbo5Container.style.display = 'none'; 
            break; 
        case 'hbo1': 
            titleContainer.style.display = 'none';
            netflix1Container.style.display = 'none';
            netflix2Container.style.display = 'none'; 
            netflix3Container.style.display = 'none'; 
            netflix4Container.style.display = 'none'; 
            netflix5Container.style.display = 'none'; 
            hbo1Container.style.display = 'block'; 
            hbo2Container.style.display = 'none'; 
            hbo3Container.style.display = 'none'; 
            hbo4Container.style.display = 'none'; 
            hbo5Container.style.display = 'none'; 
            break; 
        case 'hbo2': 
            titleContainer.style.display = 'none';
            netflix1Container.style.display = 'none';
            netflix2Container.style.display = 'none'; 
            netflix3Container.style.display = 'none'; 
            netflix4Container.style.display = 'none'; 
            netflix5Container.style.display = 'none'; 
            hbo1Container.style.display = 'none'; 
            hbo2Container.style.display = 'block'; 
            hbo3Container.style.display = 'none'; 
            hbo4Container.style.display = 'none'; 
            hbo5Container.style.display = 'none'; 
            break; 
        case 'hbo3': 
            titleContainer.style.display = 'none';
            netflix1Container.style.display = 'none';
            netflix2Container.style.display = 'none'; 
            netflix3Container.style.display = 'none'; 
            netflix4Container.style.display = 'none'; 
            netflix5Container.style.display = 'none'; 
            hbo1Container.style.display = 'none'; 
            hbo2Container.style.display = 'none'; 
            hbo3Container.style.display = 'block'; 
            hbo4Container.style.display = 'none'; 
            hbo5Container.style.display = 'none';  
            break; 
        case 'hbo4': 
            titleContainer.style.display = 'none';
            netflix1Container.style.display = 'none';
            netflix2Container.style.display = 'none'; 
            netflix3Container.style.display = 'none'; 
            netflix4Container.style.display = 'none'; 
            netflix5Container.style.display = 'none'; 
            hbo1Container.style.display = 'none'; 
            hbo2Container.style.display = 'none'; 
            hbo3Container.style.display = 'none'; 
            hbo4Container.style.display = 'block'; 
            hbo5Container.style.display = 'none'; 
            break;       
        case 'hbo5': 
            titleContainer.style.display = 'none';
            netflix1Container.style.display = 'none';
            netflix2Container.style.display = 'none'; 
            netflix3Container.style.display = 'none'; 
            netflix4Container.style.display = 'none'; 
            netflix5Container.style.display = 'none'; 
            hbo1Container.style.display = 'none'; 
            hbo2Container.style.display = 'none'; 
            hbo3Container.style.display = 'none'; 
            hbo4Container.style.display = 'none'; 
            hbo5Container.style.display = 'block'; 
            break;      
    }

}




fetch('facts.json')
    .then(response => response.json())
    .then(data => {
        data.forEach(item => {
            document.querySelectorAll(`#${item.id} h1`).forEach((row, i) => {
                row.innerHTML += `<p class="${item.company}">${item.answers[i]}</p>`;
            });
        });
    });