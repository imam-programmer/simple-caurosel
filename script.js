    let btn1=document.querySelector('.prev')
    let btn2=document.querySelector('.next')
    const slides = document.getElementById("slides");
    let index = 0;
    btn1.addEventListener('click',()=>{
        slides.style.transform = `translateX(-${index * 100}%)`;
        index = (index - 1) % totalSlides;
    })
    btn2.addEventListener('click',()=>{
        index = (index+1) % totalSlides;
        slides.style.transform = `translateX(-${index * 100}%)`;
    })
    const totalSlides = slides.children.length
