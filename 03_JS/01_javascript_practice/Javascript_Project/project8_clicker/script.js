const body = document.querySelector('body')

body.addEventListener('click', (e)=>{
    
    const circleElement = document.createElement('div')
    circleElement.classList.add('circle')
    circleElement.textContent = 'HI'

    const color = ['orange', 'yellow', 'pink', 'green','purple', 'violet','blue','white', 'brown','red',]
    circleElement.style.backgroundColor = color[Math.floor(Math.random()*10)]

    circleElement.style.top = `${e.clientY-25}px`
    circleElement.style.left = `${e.clientX-25}px`

    body.append(circleElement)

    setTimeout(()=>{
        circleElement.remove()
    },5000)
})