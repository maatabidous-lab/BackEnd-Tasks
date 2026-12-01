const totalCount = document.getElementById('totalCount');
const totalQty = document.getElementById('totalQty');
const totalValue = document.getElementById('totalValue');
const totalAvg = document.getElementById('totalAvg');
const productsGrid = document.getElementById('productsGrid');
const emptyMsg = document.getElementById('emptyMsg');
const tableBody = document.getElementById('tableBody');

// DELETE PRODUCT
window.Del = async function (url, Id) {
    let Request = await fetch(`${url}/${Id}`, {
        method: 'DELETE',
    })
    let Reasponse = await Request.json();
    alert(Reasponse);
}

// GET ALL MIDICINE
async function GetTheProducts(url) {
    let Fetching_Req = await fetch(url);
    let Reasponse = await Fetching_Req.json();
    let Total_Count = Reasponse.length;
    let Total_Quantity = Reasponse.reduce((acc, Curr) => {
        return acc + Number(Curr.quantity);
    }, 0)
    let Total_Price_Array = Reasponse.map((value) => {
        return value.price * value.quantity
    })
    let Total_Price = Total_Price_Array.reduce((acc, curr) => {
        return acc + curr;
    }, 0)
    let Average = Total_Price / Total_Quantity;

    let Mapping = Reasponse.map((value) => {
        let CheckExpiry = Date(value.expiry) < new Date();
        return `
        <tr>
            <td>${value.Barcode}</td>
            <td><b>${value.Name}</b></td>
            <td>${value.company}</td>
            <td>${value.price} EGP</td>
            <td><span class="qty-low">${value.quantity}</span></td>
            <td>${value.expiry.split('T').at(0)}</td>
            ${Boolean(CheckExpiry) !== false ? `<td> منتهي الصلاحية</td>` : `<td> غير منتهي الصلاحية</td>`}
            <td>
                <button class="btn small delete" onclick="Del( 'http://localhost:3003/DeleteProduct' , ${value.Barcode})">Delete</button>
            </td>
        </tr>
        `
    }).join('');
    tableBody.innerHTML = Mapping;
    totalCount.innerHTML = Total_Count;
    totalQty.innerHTML = Total_Quantity;
    totalValue.innerHTML = `${Total_Price} جنيه مصري`;
    totalAvg.innerHTML = `${Average.toFixed(1)} جنيه مصري`;
}
GetTheProducts('http://localhost:3003/getProd')