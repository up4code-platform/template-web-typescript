const counter = document.querySelector<HTMLDivElement>("#counter")!
let clicks = 0
counter.addEventListener("click", () => counter.textContent = `You clicked ${++clicks} times`)
