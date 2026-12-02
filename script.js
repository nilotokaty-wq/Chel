
let currentPage = 0;

const pages = document.querySelectorAll('.page');

// Function to turn pages
function nextPage(event) {

    if (event) {
        event.stopPropagation();
    }

    if (currentPage < pages.length - 1) {

        pages[currentPage].classList.remove('active');

        currentPage++;

        pages[currentPage].classList.add('active');

    }

}


// Function to reveal the sweater
function revealSweater(event) {

    event.stopPropagation();

    const sweater = document.getElementById('sweater');

    sweater.classList.add('show');

    document.querySelector('.reveal-btn').style.display = 'none';

    document.getElementById('hint').textContent =
        'I wish I could give you the real thing. ♡';

}


// Click anywhere on the notebook to turn pages
document.getElementById('book').addEventListener('click', function(e) {

    if (e.target.closest('button')) {
        return;
    }

    if (currentPage < pages.length - 1) {
        nextPage(e);
    }

});
