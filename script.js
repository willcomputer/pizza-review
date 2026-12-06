buildGrid()
////////////////////////////////////////////////////////////////////////////////////////////////////////////
/// Data Fetching ///
////////////////////////////////////////////////////////////////////////////////////////////////////////////

async function loadGridData() {
    try {
        const response = await fetch('data/grid.json');
        const data = await response.json();
        return data.items;
    } catch (error) {
        console.error('Error loading JSON:', error);
    }
}

async function loadReviewData() {
    try {
        const response = await fetch('data/reviews.json');
        const data = await response.json();
        return data;
    } catch (error) {
        console.error('Error loading JSON:', error);
    }
}

////////////////////////////////////////////////////////////////////////////////////////////////////////////
/// Render Grid ///
////////////////////////////////////////////////////////////////////////////////////////////////////////////

async function buildGrid() {
    const data = await loadGridData()
    let gridContainer = document.createElement('div');
    gridContainer.id = "grid";
    gridContainer.className = "grid-flex-box centering";

    for (let i = 0 ; i < data.length ; i++) {
        gridContainer.appendChild(createGridHtml('photos/' + data[i].key + '.jpg', data[i].key));
    }

    const container = document.getElementById('root');
    container.innerHTML = '';
    container.appendChild(gridContainer);
}

function createGridHtml(link, key) {

    //    <div class="grid-item">
    //        <img src="<LINK>" />
    //    </div>

    let containerElement = document.createElement('div');
    containerElement.className = "grid-item";

    let imageElement = document.createElement('img');
    imageElement.src = link;
    imageElement.onclick = () => displayReview(key);

    containerElement.appendChild(imageElement);
    return containerElement;
}


////////////////////////////////////////////////////////////////////////////////////////////////////////////
/// Render Review ///
////////////////////////////////////////////////////////////////////////////////////////////////////////////


async function displayReview(key) {
    let reviews = await loadReviewData();
    let review = reviews[key];

    if (review == undefined) {
        console.error(`No review found for: ${key}`);
        return;
    }
    
    renderReview(review);
}


function renderReview(review) {
    const reviewContainer = document.createElement('div');

    const backButton = document.createElement('button');
    backButton.className = "back-button";
    backButton.innerText = "Back";
    backButton.onclick = () => buildGrid();

    const reviewTitle = document.createElement('h1');
    reviewTitle.innerText = review.pizza;

    const reviewBodyContainer = document.createElement('p');
    for (let i = 0; i < review.review.length ; i++) {
        const reviewBody = document.createElement('p');
        reviewBody.innerText = review.review[i];
        reviewBodyContainer.appendChild(reviewBody);
    }
    

    const reviewScore = document.createElement('p');
    reviewScore.innerText = "Score: " + review.score + "/10";

    const pizzaPrice = document.createElement('p');
    pizzaPrice.innerText = "Price: " + review.price;


    reviewContainer.appendChild(backButton);
    reviewContainer.appendChild(reviewTitle);
    reviewContainer.appendChild(reviewBodyContainer);
    reviewContainer.appendChild(pizzaPrice);
    reviewContainer.appendChild(reviewScore);


    const container = document.getElementById('root');
    container.innerHTML = '';
    container.appendChild(reviewContainer);

    return;
}

