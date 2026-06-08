const getRandomColor = () => {
    
    const btn = document.querySelector(".btn")
    const box = document.querySelector(".color-box")
    
    btn.addEventListener('click', function() {
        const r = Math.floor(Math.random() * 256);
        const g = Math.floor(Math.random() * 256);
        const b = Math.floor(Math.random() * 256);

        box.style.backgroundColor = `rgb(${r}, ${g}, ${b})`;
        box.style.boxShadow = `0 0 50px rgb(${r}, ${g}, ${b})`
    })
}

getRandomColor()