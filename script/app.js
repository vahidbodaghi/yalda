const images = document.querySelectorAll(".image")
let delay = 0

images.forEach(image => {
    setTimeout(() => {
        image.style.opacity = 1
        image.style.transform = 'translate(-50% , -50%) scale(1)'
    }, delay)
    delay += 250
})