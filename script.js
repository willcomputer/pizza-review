async function loadFileToElement(fileUrl) {
    await fetch(fileUrl)
        .then(response => {
        if (!response.ok) {
            throw new Error('Network response error');
        }
        return response.text(); // Parse the file content as plain text
        })
        .then(htmlText => {
        document.getElementById('root').innerHTML = htmlText;
        })
        .catch(error => console.error('Error loading file:', error));
}

loadFileToElement('pages/review-grid/review-grid.html')