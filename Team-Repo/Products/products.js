console.log("hello")
const titleContainer = document.getElementById('title-container'); 
const product1Container = document.getElementById('p1-container'); 
const product2Container = document.getElementById('p2-info'); 
const product3Container = document.getElementById('p3-container'); 
const product4Container = document.getElementById('p4-info'); 
const product5Container = document.getElementById('p5-container'); 
const product6Container = document.getElementById('p6-info'); 
const product7Container = document.getElementById('p7-container'); 
const product8Container = document.getElementById('p8-info'); 
const product9Container = document.getElementById('p9-container'); 
const product10Container = document.getElementById('p10-info'); 

titleContainer.style.display = 'block';
product1Container.style.display = 'none';
product2Container.style.display = 'none'; 
product3Container.style.display = 'none'; 
product4Container.style.display = 'none'; 
product5Container.style.display = 'none'; 
product6Container.style.display = 'none'; 
product7Container.style.display = 'none'; 
product8Container.style.display = 'none'; 
product9Container.style.display = 'none'; 
product10Container.style.display = 'none'; 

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
            product1Container.style.display = 'none';
            product2Container.style.display = 'none'; 
            product3Container.style.display = 'none'; 
            product4Container.style.display = 'none'; 
            product5Container.style.display = 'none'; 
            product6Container.style.display = 'none'; 
            product7Container.style.display = 'none'; 
            product8Container.style.display = 'none'; 
            product9Container.style.display = 'none'; 
            product10Container.style.display = 'none'; 
            break;
        case 'product1': 
            titleContainer.style.display = 'none';
            product1Container.style.display = 'block';
            product2Container.style.display = 'none'; 
            product3Container.style.display = 'none'; 
            product4Container.style.display = 'none'; 
            product5Container.style.display = 'none'; 
            product6Container.style.display = 'none'; 
            product7Container.style.display = 'none'; 
            product8Container.style.display = 'none'; 
            product9Container.style.display = 'none'; 
            product10Container.style.display = 'none'; 
            break; 
        case 'product2': 
            titleContainer.style.display = 'none';
            product1Container.style.display = 'none';
            product2Container.style.display = 'block'; 
            product3Container.style.display = 'none'; 
            product4Container.style.display = 'none'; 
            product5Container.style.display = 'none'; 
            product6Container.style.display = 'none'; 
            product7Container.style.display = 'none'; 
            product8Container.style.display = 'none'; 
            product9Container.style.display = 'none'; 
            product10Container.style.display = 'none'; 
            break; 
        case 'product3': 
            titleContainer.style.display = 'none';
            product1Container.style.display = 'none';
            product2Container.style.display = 'none'; 
            product3Container.style.display = 'block'; 
            product4Container.style.display = 'none'; 
            product5Container.style.display = 'none'; 
            product6Container.style.display = 'none'; 
            product7Container.style.display = 'none'; 
            product8Container.style.display = 'none'; 
            product9Container.style.display = 'none'; 
            product10Container.style.display = 'none'; 
            break; 
        case 'product4': 
            titleContainer.style.display = 'none';
            product1Container.style.display = 'none';
            product2Container.style.display = 'none'; 
            product3Container.style.display = 'none'; 
            product4Container.style.display = 'block'; 
            product5Container.style.display = 'none'; 
            product6Container.style.display = 'none'; 
            product7Container.style.display = 'none'; 
            product8Container.style.display = 'none'; 
            product9Container.style.display = 'none'; 
            product10Container.style.display = 'none'; 
            break; 
        case 'product5': 
            titleContainer.style.display = 'none';
            product1Container.style.display = 'none';
            product2Container.style.display = 'none'; 
            product3Container.style.display = 'none'; 
            product4Container.style.display = 'none'; 
            product5Container.style.display = 'block'; 
            product6Container.style.display = 'none'; 
            product7Container.style.display = 'none'; 
            product8Container.style.display = 'none'; 
            product9Container.style.display = 'none'; 
            product10Container.style.display = 'none'; 
            break; 
        case 'product6': 
            titleContainer.style.display = 'none';
            product1Container.style.display = 'none';
            product2Container.style.display = 'none'; 
            product3Container.style.display = 'none'; 
            product4Container.style.display = 'none'; 
            product5Container.style.display = 'none'; 
            product6Container.style.display = 'block'; 
            product7Container.style.display = 'none'; 
            product8Container.style.display = 'none'; 
            product9Container.style.display = 'none'; 
            product10Container.style.display = 'none'; 
            break; 
        case 'product7': 
            titleContainer.style.display = 'none';
            product1Container.style.display = 'none';
            product2Container.style.display = 'none'; 
            product3Container.style.display = 'none'; 
            product4Container.style.display = 'none'; 
            product5Container.style.display = 'none'; 
            product6Container.style.display = 'none'; 
            product7Container.style.display = 'block'; 
            product8Container.style.display = 'none'; 
            product9Container.style.display = 'none'; 
            product10Container.style.display = 'none'; 
            break; 
        case 'product8': 
            titleContainer.style.display = 'none';
            product1Container.style.display = 'none';
            product2Container.style.display = 'none'; 
            product3Container.style.display = 'none'; 
            product4Container.style.display = 'none'; 
            product5Container.style.display = 'none'; 
            product6Container.style.display = 'none'; 
            product7Container.style.display = 'none'; 
            product8Container.style.display = 'block'; 
            product9Container.style.display = 'none'; 
            product10Container.style.display = 'none';  
            break; 
        case 'product9': 
            titleContainer.style.display = 'none';
            product1Container.style.display = 'none';
            product2Container.style.display = 'none'; 
            product3Container.style.display = 'none'; 
            product4Container.style.display = 'none'; 
            product5Container.style.display = 'none'; 
            product6Container.style.display = 'none'; 
            product7Container.style.display = 'none'; 
            product8Container.style.display = 'none'; 
            product9Container.style.display = 'block'; 
            product10Container.style.display = 'none'; 
            break;       
        case 'product10': 
            titleContainer.style.display = 'none';
            product1Container.style.display = 'none';
            product2Container.style.display = 'none'; 
            product3Container.style.display = 'none'; 
            product4Container.style.display = 'none'; 
            product5Container.style.display = 'none'; 
            product6Container.style.display = 'none'; 
            product7Container.style.display = 'none'; 
            product8Container.style.display = 'none'; 
            product9Container.style.display = 'none'; 
            product10Container.style.display = 'block'; 
            break;      
    }

}


fetch('products.json')
    .then(response => response.json())
    .then(data => {
        data.forEach(item => {
            document.querySelectorAll(`#${item.id} h1`).forEach((row, i) => {
                row.innerHTML += `<p class="${item.company}">${item.answers[i]}</p>`;
            });
        });
    });