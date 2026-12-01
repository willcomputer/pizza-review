async function loadGridData() {
    try {
        const response = await fetch('data/grid.json');
        const data = await response.json();
        return data.items;
    } catch (error) {
        console.error('Error loading JSON:', error);
    }
}

async function buildGrid() {
    const data = await loadGridData()
    let gridContainer = document.getElementById("grid");
    for (let i = 0 ; i < data.length ; i++) {
        gridContainer.appendChild(createGridHtml('photos/' + data[i].key + '.jpg'))
    }
}

function createGridHtml(link) {

    //    <div class="grid-item">
    //        <img src="<LINK>" />
    //    </div>

    let containerElement = document.createElement('div');
    containerElement.className = "grid-item";

    let imageElement = document.createElement('img');
    imageElement.src = link;

    containerElement.appendChild(imageElement);
    return containerElement;
}

buildGrid()