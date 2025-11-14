let showorhide = function () {
    const showhide = document.querySelector('#message');
    showhide.style.display = 'none';
}

let accept = function () {
    const accept = document.querySelector('#card');
    const yes = document.querySelector('#yes');
    accept.style.display = 'none';
    yes.style.display = 'block';
}

let decline = function () {
    const decline = document.querySelector('#card');
    const no = document.querySelector('#no');
    decline.style.display = 'none';
    no.style.display = 'block';
}