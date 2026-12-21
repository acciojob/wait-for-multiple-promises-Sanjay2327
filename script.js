const body = document.getElementById("output");

body.innerHTML =
    `<tr id="loading">
                <td colspan="2">Loading...</td>
            </tr>`

const promise1 = () => {
    const max = 3000;
    const min = 1000;
    let randomDelay1 = Math.floor(Math.random() * (max - min + 1)) + min;
    return new Promise((resolve) => {

        setTimeout(() => {
            document.getElementById("loading")?.remove();
            body.innerHTML +=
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
            document.getElementById("loading")?.remove();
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
            document.getElementById("loading")?.remove();
            body.innerHTML +=
                `<tr>
                <td>Promise 3</td>
                <td>${randomDelay3}</td>
            </tr>`
            resolve(randomDelay3)
        }, randomDelay3);
    })
}



Promise.all([promise1(), promise2(), promise3()])
    .then((data) => {
        const total = data[0] + data[1] + data[2]
        body.innerHTML +=
            `<tr>
                <td>Total</td>
                <td>${total/1000}</td>
            </tr>`
    })
    .catch((err) => err);
