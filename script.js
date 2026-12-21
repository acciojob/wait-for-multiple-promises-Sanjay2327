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
            body.innerHTML +=
                `<tr>
                <th>Promise 1</th>
                <th>${(randomDelay1 / 1000).toFixed(3)}</th>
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
                <th>Promise 2</th>
                <th>${(randomDelay2 / 1000).toFixed(3)}</th>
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
                <th>Promise 3</th>
                <th>${(randomDelay3 / 1000).toFixed(3)}</th>
            </tr>`
            resolve(randomDelay3)
        }, randomDelay3);
    })
}



Promise.all([promise1(), promise2(), promise3()])
    .then((data) => {
        const total = Math.max(...data) / 1000 ;
        body.innerHTML +=
            `<tr>
                <td>Total</td>
                <td>${total}</td>
            </tr>`
        document.getElementById("loading")?.remove();
        
    })
    .catch((err) => err);

