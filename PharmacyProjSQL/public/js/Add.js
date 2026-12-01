'use strict'
const addForm = document.getElementById('AddBtn');
const pName = document.getElementById('pName');
const pBarcode = document.getElementById('pBarcode');
const pCompany = document.getElementById('pCompany');
const pPrice = document.getElementById('pPrice');
const pQty = document.getElementById('pQty');
const pExpiry = document.getElementById('pExpiry');
const pDesc = document.getElementById('pDesc');
const msg = document.getElementById('msg');
const productList = document.getElementById('productList');
const toast = document.getElementById('toast');
const ShowBtn = document.getElementById('ShowBtn');

ShowBtn.addEventListener('click' , (e)=>{
    window.location.href = '../html/ShowProd.html'
})
// الريجيكس
const nameRegex = /^[A-Za-z\u0600-\u06FF0-9\s\-]{2,50}$/; // اسم المنتج: حروف عربي وانجليزي وارقام ومسافات، من 2 لـ 50
const barcodeRegex = /^\d{8,14}$/; // باركود: ارقام بس، من 8 لـ 14 رقم
const companyRegex = /^[A-Za-z\u0600-\u06FF0-9\s\-]{2,30}$/; // الشركة: زي الاسم
const priceRegex = /^\d+(\.\d{1,2})?$/; // السعر: رقم، وممكن كسر برقمين زي 25.50
const qtyRegex = /^\d+$/; // الكمية: رقم صحيح بس، من غير كسر ولا سالب
const expiryRegex = /^\d{4}-\d{2}-\d{2}$/; // التاريخ: YYYY-MM-DD
const descRegex = /^.{0,200}$/; // الوصف: اي حاجة، اقصى حاجة 200 حرف، وممكن يبقى فاضي

function check_validate(inp, reg) {
    let Validate = reg.test(inp.value);
    if (Validate) {
        return inp.value
    } else {
        return
    }
}
// ADDING MIDICINE
async function AddTheProduct(url, mid_Barcode, mid_name, mid_company, mid_price, mid_qty, mid_expiry, mid_desc) {
    console.log(url)
    try {
        if (mid_Barcode && mid_name && mid_company && mid_price && mid_qty && mid_expiry && mid_desc) {
            
            let Data = {
                mid_Barcode: mid_Barcode,
                mid_name: mid_name,
                mid_company: mid_company,
                mid_qty: mid_qty,
                mid_price: mid_price,
                mid_expiry: mid_expiry,
                mid_desc: mid_desc
            };

            let Requesting_Data = await fetch(url, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(Data)
            });
            let Responsing = await Requesting_Data.json();
            alert(Responsing.msg)
        
        } else {
            alert('enter all fields') 
        }
    } catch (error) {
        console.log(error.message)
    }
}
addForm.addEventListener('click', (e) => {
    e.preventDefault()
    AddTheProduct('http://localhost:3003/post',
        check_validate(pBarcode, barcodeRegex), check_validate(pName, nameRegex),
        check_validate(pCompany, companyRegex), check_validate(pPrice, priceRegex), check_validate(pQty, qtyRegex),
        check_validate(pExpiry, expiryRegex), check_validate(pDesc, descRegex)
    )
})




