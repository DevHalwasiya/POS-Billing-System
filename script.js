const products=[
    {productId:"101", productName:"Samosa",productPrice:10},
    {productId:"102", productName:"pizza",productPrice:190},
    {productId:"103", productName:"burger",productPrice:80},
    {productId:"104", productName:"pasta",productPrice:190},
    

];

const productfilterinput=document.getElementById("product-filter");
const productpriceinput=document.getElementById("product-price");
const productquantityinput=document.getElementById("product-quantity");
const addtocartbtn=document.getElementById("add-to-cart");
const tablebody=document.getElementById("cart-items-body");

const totalitems=document.getElementById("totalitems");
const subtotal=document.getElementById("subtotal");
const gst= document.getElementById("gst");
const grandtotal=document.getElementById("grandtotal");
const createInvoiceButton=document.getElementById("create-invoice");

function saveCartToLocalStorage(){
    localStorage.setItem("myCart", JSON.stringify(Cart));
}

function saveInvoicesToLocalStorage(invoices){
    localStorage.setItem("invoices", JSON.stringify(invoices));
}

let Cart=JSON.parse(localStorage.getItem("myCart")) || [];
let invoices=JSON.parse(localStorage.getItem("invoices")) || [];

function getData(value){
    const product =products.filter((data)=>{
    if(data.productId===value){
        return true
    }

    })
    if(product.length<=0){
        window.alert("Product not found");
    }else{
        console.log(product);
        productpriceinput.value=product[0].productPrice;
        productfilterinput.value=product[0].productName;
        productquantityinput.focus();
    }
}
function renderDataToDOM(){
    Cart.forEach(item=>{
        const row=tablebody.insertRow();
        row.setAttribute("data-in", item.id);
        
        const cell1=row.insertCell(0);
        const cell2=row.insertCell(1);
        const cell3=row.insertCell(2);
        const cell4=row.insertCell(3);
        const cell5=row.insertCell(4);
        
        cell1.textContent=item.productName;
        cell2.textContent=item.productPrice;
        cell3.textContent=item.productQuantity;
        cell4.textContent=item.productTotal;
        cell5.innerHTML='<button class="delete-btn">&#10060;</button>'; 
    })

}
document.addEventListener("DOMContentLoaded", ()=>{
    renderDataToDOM();
    billCalculate();
});

function addNewRow(Desc, Price, Quantity){
    const newRow=tablebody.insertRow();
    const uniqueId=Date.now().toString();
    newRow.setAttribute("data-id", uniqueId);
    const cell1=newRow.insertCell(0);
    const cell2=newRow.insertCell(1);
    const cell3=newRow.insertCell(2);
    const cell4=newRow.insertCell(3);
    const cell5=newRow.insertCell(4);

    cell1.textContent=Desc;
    cell2.textContent=Price;
    cell3.textContent=Quantity; 
    cell4.textContent=(Price*Quantity).toFixed(2); 
    cell5.innerHTML='<button class="delete-btn">&#10060;</button>'; 

  const item={
    id:uniqueId,
    productName:Desc,
    productPrice:Price,
    productQuantity:Quantity,
    productTotal:(Price*Quantity).toFixed(2),
  }

    Cart.push(item);
    saveCartToLocalStorage();
    billCalculate();
    console.log(Cart);
}

function billCalculate(){
    let st=0.0;
    let gstax=0.0;

    totalitems.textContent=Cart.length;
    Cart.forEach(item=>{
        st+=parseFloat(item.productTotal) || 0;
    }) 
    gstax=st*0.18;
    subtotal.textContent=st.toFixed(2);
    gst.textContent=gstax.toFixed(2);
    grandtotal.textContent=(st+gstax).toFixed(2);
}

function createInvoice(){
    if(Cart.length === 0){
        window.alert("Add items to the cart before creating an invoice.");
        return;
    }

    const now = new Date();
    const invoiceNumber = `INV-${now.getTime()}`;
    const invoice = {
        invoiceNumber,
        dateTime: now.toISOString(),
        items: Cart.map(item => ({
            productName: item.productName,
            productPrice: item.productPrice,
            productQuantity: item.productQuantity,
            totalPrice: item.productTotal
        })),
        grandTotal: parseFloat(grandtotal.textContent) || 0
    };

    invoices.push(invoice);
    saveInvoicesToLocalStorage(invoices);
    window.alert(`Invoice ${invoiceNumber} saved to local storage.`);
}

productfilterinput.addEventListener("keydown", (event)=>{
    if(event.key === "Enter" && event.target.value!==""){
        getData(event.target.value);

    }
});

addtocartbtn.addEventListener("click", (e)=>{
    if(productfilterinput.value==="" || productpriceinput.value==="" || productquantityinput.value===""){
        window.alert("Please fill all the fields");
        return;
    }

    addNewRow(productfilterinput.value, productpriceinput.value, productquantityinput.value);
    productfilterinput.value="";
    productpriceinput.value="";
    productquantityinput.value=1;
    productfilterinput.focus();

})

createInvoiceButton.addEventListener("click", createInvoice);

tablebody.addEventListener("click",(e)=>{
    const button= e.target.closest(".delete-btn");
    
    if(button){
        const row=button.closest("tr");
        const rowId=row.getAttribute("data-id");
        Cart=Cart.filter((item)=>item.id!==rowId);
        saveCartToLocalStorage();
      billCalculate();
        row.remove();
    }
})
