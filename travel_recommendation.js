async function searchRecommendation() {

    const keyword = document
        .getElementById("searchInput")
        .value
        .toLowerCase()
        .trim();

    const response = await fetch("travel_recommendation_api.json");
    const data = await response.json();

    let results = [];

    if(keyword.includes("beach")){
        results = data.beaches;
    }
    else if(keyword.includes("temple")){
        results = data.temples;
    }
    else if(
        keyword.includes("country") ||
        keyword.includes("countries")
    ){
        results = data.countries;
    }

    displayResults(results);
}

function displayResults(results){

    const container = document.getElementById("results");

    container.innerHTML = "";

    results.forEach(item => {

        container.innerHTML += `
            <div class="card">
                <img src="${item.imageUrl}" alt="${item.name}">
                <div class="card-content">
                    <h3>${item.name}</h3>
                    <p>${item.description}</p>
                </div>
            </div>
        `;
    });
}

function clearResults(){

    document.getElementById("searchInput").value = "";

    document.getElementById("results").innerHTML = "";
}