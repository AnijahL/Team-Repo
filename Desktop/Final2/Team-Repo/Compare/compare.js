console.log("hello")
const titleContainer = document.getElementById('title-container'); 
const priceContainer = document.getElementById('price-container'); 
const videoContainer = document.getElementById('video-container'); 
const featuresContainer = document.getElementById('features-container'); 
const showsContainer = document.getElementById('shows-container'); 
const companyContainer = document.getElementById('company-container'); 

titleContainer.style.display = 'block';
priceContainer.style.display = 'none';
videoContainer.style.display = 'none';
featuresContainer.style.display = 'none';
showsContainer.style.display = 'none';
companyContainer.style.display = 'none';

// get the data from the json file and put it in each chart
fetch('compare.json')
    .then(response => response.json())
    .then(data => {
        fillChart('price-rows', data.price);
        fillChart('video-rows', data.video);
        fillChart('features-rows', data.features);
        fillChart('shows-rows', data.shows);
        fillChart('company-rows', data.company);
    });

function fillChart(id, list){
    document.getElementById(id).innerHTML = list.map(item => `
        <tr>
            <td>${item.topic}</td>
            <td class="netflix">${item.netflix}</td>
            <td class="hbo">${item.hbo}</td>
            <td>${item.better}</td>
        </tr>`).join('');
}

function handle_click(name){
    console.log("Debug: Function handle_click has been triggered"); 
    switch(name){
        case 'title': 
            titleContainer.style.display = 'block';
            priceContainer.style.display = 'none';
            videoContainer.style.display = 'none';
            featuresContainer.style.display = 'none';
            showsContainer.style.display = 'none';
            companyContainer.style.display = 'none';
            break;
        case 'price': 
            titleContainer.style.display = 'none';
            priceContainer.style.display = 'block';
            videoContainer.style.display = 'none';
            featuresContainer.style.display = 'none';
            showsContainer.style.display = 'none';
            companyContainer.style.display = 'none';
            break;
        case 'video': 
            titleContainer.style.display = 'none';
            priceContainer.style.display = 'none';
            videoContainer.style.display = 'block';
            featuresContainer.style.display = 'none';
            showsContainer.style.display = 'none';
            companyContainer.style.display = 'none';
            break;
        case 'features': 
            titleContainer.style.display = 'none';
            priceContainer.style.display = 'none';
            videoContainer.style.display = 'none';
            featuresContainer.style.display = 'block';
            showsContainer.style.display = 'none';
            companyContainer.style.display = 'none';
            break;
        case 'shows': 
            titleContainer.style.display = 'none';
            priceContainer.style.display = 'none';
            videoContainer.style.display = 'none';
            featuresContainer.style.display = 'none';
            showsContainer.style.display = 'block';
            companyContainer.style.display = 'none';
            break;
        case 'company': 
            titleContainer.style.display = 'none';
            priceContainer.style.display = 'none';
            videoContainer.style.display = 'none';
            featuresContainer.style.display = 'none';
            showsContainer.style.display = 'none';
            companyContainer.style.display = 'block';
            break;
    }
}
