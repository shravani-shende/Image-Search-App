const accessKey = "GocJF5nLJPsRsY0w2I_11H30LsUwPQDPQ1n7pErrvu0";
const inputField = document.querySelector("#searchInput");
const submitBtn = document.querySelector("#btn");
const serachResults = document.querySelector(".serachResults");
const showMore = document.querySelector(".showBtn")

let inputData = "";
let page = 1;

submitBtn.addEventListener("submit",searchIamges);

async function searchIamges(){
    inputData=inputField.value;
    const url = `https://api.unsplash.com/search/photos?page=${page}&query=${inputData}&client_id=${accessKey}`;
    let response = await fetch(url);
    let data = await response.json();
    console.log(data);

    let results = data.results;
    if(page ===1 ){
        serachResults.innerHTML="";
    }
    results.map((results)=>{
        const imageWrapper = document.createElement("div");
        imageWrapper.classList.add("card");
        const image = document.createElement("img");
        image.src=results.urls.small;
        image.alt= results.alt_description;
        console.log(image.alt);
        const imageLink = document.createElement("a");
        imageLink.href=results.links.html;
        imageLink.innerHTML=results.alt_description;
        imageLink.target="_blank";

        imageWrapper.appendChild(image);
        imageWrapper.appendChild(imageLink);
        serachResults.appendChild(imageWrapper);
    })

    page++;

    if(page > 1){
        showMore.style.display = "block";
    }
}

submitBtn.addEventListener("click",(event)=>{
    event.preventDefault();
    page=1;
    searchIamges();
});

showMore.addEventListener("click",searchIamges
);






































































