//your JS code here. If required.
const body = document.getElementById("output");

body.innerHTML =
    `<tr>
                <td colspan="2">Loading...</td>
            </tr>`

const promise1 = () => {
    const max = 3000;
    const min = 1000;
    let randomDelay1 = Math.floor(Math.random() * (max - min + 1)) + min;
    return new Promise((resolve) => {

        setTimeout(() => {
            body.innerHTML =
                `<tr>
                <td>Promise 1</td>
                <td>${randomDelay1}</td>
            </tr>`
            resolve(randomDelay1)
        }, randomDelay1);
    })
}

const promise2 = () => {
    const max = 3000;
    const min = 1000;
    let randomDelay2 = Math.floor(Math.random() * (max - min + 1)) + min;
    return new Promise((resolve) => {
        setTimeout(() => {
            body.innerHTML +=
                `<tr>
                <td>Promise 2</td>
                <td>${randomDelay2}</td>
            </tr>`
            resolve(randomDelay2)
        }, randomDelay2);
    })
}

const promise3 = () => {
    const max = 3000;
    const min = 1000;
    let randomDelay3 = Math.floor(Math.random() * (max - min + 1)) + min;
    return new Promise((resolve) => {
        setTimeout(() => {
            body.innerHTML +=
                `<tr>
                <td>Promise 3</td>
                <td>${randomDelay3}</td>
            </tr>`
            resolve(randomDelay3)
        }, randomDelay3);
    })
}

const promise4 = () => {
    return new Promise((resolve) => {
        resolve(body.innerHTML +=
            `<tr>
                <td>Total</td>
                <td>${randomDelay1.value +randomDelay2+randomDelay3}</td>
            </tr>`)
    })
}

promise1().then((data) => promise2(data))
    .then((data2) => promise3(data2))
    .then((data3) => promise4(data3))
    .then((data4) => data4)

