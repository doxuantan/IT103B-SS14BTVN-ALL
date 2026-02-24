const products = [
    { id: 1, name: "Bánh Chưng", price: 150000},
     { id: 2, name: "Gio lụa", price: 180000},
      { id: 3, name: "Cành đào", price: 500000},
       { id: 4, name: "Mứt tết", price: 120000},
        { id: 5, name: "Bao lì xì", price: 250000},
         { id: 6, name: "Dưa hấu tết", price: 80000}
];
// truy xuất product-list
let productslist = document.getElementById("product-list")
console.log(productslist);



// duyệt qua mảng products
products.forEach(product =>{
  let li = document.createElement("li");
    li.classList.add("product-item");

    li.innerHTML = `
        <h3>${product.name}</h3>
        <p>${product.price}</p>
        <button class="delete-btn">Xóa</button>
        <button class="update-price">Sửa giá</button>
    `;


    productslist.appendChild(li)
})
// lấy các giá trị 

let form = document.getElementById("product-form")
let nameInput = document.getElementById("product-name")
let priceInput = document.getElementById("product-price")

// lắng nghe submit

form.addEventListener("submit", function(value){
    // ngăn chặn reload
    value.preventDefault();
    // lấy giá trị input
    let name = nameInput.value;
    let price = Number(priceInput.value);
    // kiểm tra dữu liệu rỗng
    if (!name|| !price) {
        alert("vui lòng nhập đầy đủ thông tin!")
        return;
    } 

    // tạo objects sản phẩm mới

    let newProducts = {
        id: products.length + 1, name: name, price: price
    }
products.push(newProducts)
    // tạo thẻ li
    let li1 = document.createElement("li")
    li1.classList.add("product-item");

    li1.innerHTML = `<h3>${newProducts.name}</h3>
                    <p>${newProducts.price}</p>
                    <button class="delete-btn">Xóa</button>
                    <button class="update-price">Sửa giá</button>`
    // thêm product vào product-list
    productslist.appendChild(li1)
    // xóa sạch input
    nameInput.value = "";
    priceInput.value = "";
})



// xóa sản phẩm
productslist.addEventListener("click", function(event) {
    // kiểm tra click có nút xóa không
     if(event.target.classList.contains("delete-btn")){
        let check = confirm("bạn có muốn xóa sản phẩm này không?")
        if(check){
            // tìm thẻ li chứa nút
                let li = event.target.closest("li");
                li.remove();
        }
     }
        
})




// sửa giá sản phẩm
productslist.addEventListener("click", function(event){
    if(event.target.classList.contains("update-price")){
        let check = confirm("Bạn có muốn sửa giá sản phẩm này không?")
        if (check) {
            let newPrice = +prompt("Nhập giá mới(VNĐ):")
            let price = newPrice.toLocaleString()

            let li = event.target.closest("li")
             let Pprice = li.querySelector("p")
             Pprice.innerText = newPrice.toLocaleString()
        }
    }
})



// Tìm kiếm sản phẩm theo tên
let searchInput = document.getElementById("search-input")
console.log(searchInput);

searchInput.addEventListener("input", function(event) {
    let keyWord = searchInput.value;
    let items = document.querySelectorAll(".product-item")

    items.forEach(function (item) {
        let productName = item.querySelector("h3").innerText
        if(productName.includes(keyWord)){
            item.style.display = "";
        }else{
            item.style.display = "none"
        }
    })
})


// sắp xếp giá


let sortAsc = document.getElementById("sort-asc");
let sortDesc = document.getElementById("sort-desc");

sortAsc.onclick = function () {

    products.sort((a, b) => a.price - b.price);

    productslist.innerHTML = "";

    products.forEach(product => {
        let li = document.createElement("li");
        li.classList.add("product-item");

        li.innerHTML = `
            <h3>${product.name}</h3>
            <p>${product.price}</p>
            <button class="delete-btn">Xóa</button>
            <button class="update-price">Sửa giá</button>
        `;

        productslist.appendChild(li);
    });

};



sortDesc.onclick = function () {

    products.sort((a, b) => b.price - a.price);

    productslist.innerHTML = "";

    products.forEach(product => {
        let li = document.createElement("li");
        li.classList.add("product-item");

        li.innerHTML = `
            <h3>${product.name}</h3>
            <p>${product.price}</p>
            <button class="delete-btn">Xóa</button>
            <button class="update-price">Sửa giá</button>
        `;

        productslist.appendChild(li);
    });

};
