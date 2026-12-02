// const p1 = fetch("https://api.github.com/users")

// const p2 = p1.then((response)=>{
//     return response.json();
// })

// p2.then((data)=>{
//     console.log(data)
// })


fetch("https://api.github.com/users")
.then((response)=>{
    return response.json();
})
.then((data)=>{
    // console.log(data)

    for(let i=0; i<data.length; i++){
        const parent = document.getElementById('first')
        const image = document.createElement('img')
        image.src = data[i].avatar_url;


        image.style.height = "80px"
        image.style.width = "80px"

        parent.append(image)

    }

})
