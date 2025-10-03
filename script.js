//Used this to check if the API worked in the console
// axios.get('https://restcountries.com/v3.1/all?fields=name,flags')
// .then(res=>{
//     console.log(res.data);
// }).catch(error =>{
//     console.log(error)
// })

//DOM Manipulation
const containerDiv = document.querySelector(".container");
const searchBtn = document.getElementById("search-button");
const showAllBtn = document.getElementById('getAllCountries')
const searchInput = document.getElementById('search-input')
const selectRegion = document.getElementById('select-region')




function createCountryCard(country) {
    const card = document.createElement("div");
    //css styling in JS
    card.style.border = "1px solid #ccc";
    card.style.padding = "10px";
    card.style.margin = "10px";
    card.style.width = "200px";

    card.innerHTML = `
        <img src="${country.flags.svg}" alt="Flag of ${country.name.common}" width="100">
        <h3>${country.name.common}</h3>
        <p><strong>Region:</strong> ${country.region}</p>
        <p><strong>Population:</strong> ${country.population.toLocaleString()}</p>
        <p><a href="${country.maps.googleMaps}" target="_blank">show map</p>`
    ;

    // const mapsButton =  document.createElement("button");
    // mapsButton.style.border = "1px solid #ccc";
    // mapsButton.style.padding = "10px";
    // mapsButton.style.margin = "10px";
    // mapsButton.style.width = "200px";

    // mapsButton.innerHTML=``

    // mapsButton.append(createCountryCard);

    return card;
}


//function to search a country by name, Ai assisted partially
searchBtn.addEventListener("click", searchCountry);
async function searchCountry() {
    containerDiv.innerHTML = ""; 
    const countryName = searchInput.value.trim();

    if (!countryName) {
        containerDiv.innerHTML = "<p>Please enter a country name.</p>";
        return;
    }

    try {
        const res = await axios.get(
            `https://restcountries.com/v3.1/name/${countryName}?fields=name,flags,maps,region,population`
        );

        const country = res.data[0]; 

        const countryCard = document.createElement("div");
        countryCard.style.border = "1px solid #ccc";
        countryCard.style.padding = "10px";
        countryCard.style.margin = "10px";
        countryCard.style.width = "250px";

        countryCard.innerHTML = `
            <img src="${country.flags.svg}" alt="Flag of ${country.name.common}" width="100">
            <h3>${country.name.common}</h3>
            <p><strong>Region:</strong> ${country.region}</p>
            <p><strong>Population:</strong> ${country.population.toLocaleString()}</p>
            <p><a href="${country.maps.googleMaps}" target="_blank">show map</p>`
            //  const button = document.createElement("button")
            //  button.textContent = "show map"
            //  containerDiv.append(button)
            ;

        containerDiv.appendChild(countryCard);


    } catch (error) {
        console.error("Error fetching country:", error.message);
        containerDiv.innerHTML = `<p style="color: red;">Country not found. Please try again.</p>`;
    }
}

showAllBtn.addEventListener('click', showCountries)

async function showCountries() {
    
    
    containerDiv.innerHTML = "";

    try {
        const res = await axios.get(
            "https://restcountries.com/v3.1/all?fields=name,flags,region,maps,population"
        );

        const countries = res.data;

       countries.forEach((country) => {
            const card = createCountryCard(country);
            containerDiv.appendChild(card);
        });

        
    } catch (error) {
        console.error("Error fetching countries:", error.message);
        containerDiv.innerHTML = `<p style="color: red;">Failed to fetch countries. Please try again.</p>`;
    }
}


selectRegion.addEventListener("change", async () => {
    const selectedRegion = selectRegion.value;
    containerDiv.innerHTML = "";

    if (!selectedRegion) {
        return; 
    }

    try {
        const res = await axios.get(
            `https://restcountries.com/v3.1/region/${selectedRegion}?fields=name,flags,region,maps,population`
        );

        const countries = res.data;

        if (countries.length === 0) {
            containerDiv.innerHTML = "<p>No countries found in this region.</p>";
            return;
        }

        countries.forEach((country) => {
            const card = createCountryCard(country);
            containerDiv.appendChild(card);
        });

    } catch (error) {
        console.error("Error fetching region data:", error.message);
        containerDiv.innerHTML = `<p style="color: red;">Failed to fetch countries for region.</p>`;
    }
});

// used Ai for the toggle
const darkToggle = document.getElementById("dark-toggle");

darkToggle.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");
});


