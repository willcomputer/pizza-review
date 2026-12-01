async function loadReviewData() {
    try {
        const response = await fetch('data/reviews.json');
        const data = await response.json();
        console.log(data);
        return data.items;
    } catch (error) {
        console.error('Error loading JSON:', error);
    }
}

