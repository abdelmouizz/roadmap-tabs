let tabs= document.querySelectorAll('.tab');
let texts = document.querySelectorAll('.txt');

tabs.forEach( (tab, index) => {
    tab.addEventListener('click', (e)=> {
        tabs.forEach(el=>(
            el.classList.remove('active')
        ))
e.target.classList.add('active');

texts.forEach(text => {
    text.classList.remove('active');
})
texts[index].classList.add('active');
    })
})