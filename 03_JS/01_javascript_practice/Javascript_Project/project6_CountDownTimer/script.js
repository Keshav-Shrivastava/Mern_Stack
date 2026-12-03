
setInterval(()=>{
    const result = document.getElementById("result")

    const currentTime = Date.now()
    const OlympicTime = new Date(2028,6,14)

    let time = OlympicTime-currentTime

    const day = Math.floor(time/(1000*60*60*24))
    time %= 1000*60*60*24

    const hour = Math.floor(time/(1000*60*60))
    time %= 1000*60*60

    const minute = Math.floor(time/(1000*60))
    time %= 1000*60

    const second = Math.floor(time/(1000))
    time %= 1000

    result.textContent = `${day} Day, ${hour}:Hour ${minute}:Minute ${second}:Second` 
},1000)


