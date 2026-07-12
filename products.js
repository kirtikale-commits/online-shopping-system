const products=[
    {
        id:1,
        name:"Laptop",
        price:50000,
        image:"https://sm.pcmag.com/pcmag_me/photo/default/macbook-6_hgfm.jpg"
    },

    {
        id:2,
        name:"Phone",
        price:75000,
        image:"https://cdn.jiostore.online/v2/jmd-asp/jdprod/wrkr/products/pictures/item/free/original/apple/494741644/0/nJ4HM-VAzo-w2UMH0w2JC-AppleiPhone17ProMax-MP-494741644-i-1-1200Wx1200H.jpeg"
    },

    {
        id:3,
        name:"Headphone",
        price:8000,
        image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSsuHAJCW-qz5sZZQS8fORe9zNEXzjZm9WTJerrJwOx1A&s=10"
    },

    {
        id:4,
        name:"Smart watch",
        price:9000,
        image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT-e-G69OxfTydQLS0Ov003bMJF8ws1IUQAho2Qmq0ZI6nvkj67jcsm_vg&s=10"
    },


    {
        id:5,
        name:"Speaker",
        price:5200,
        image:"https://m.media-amazon.com/images/I/81oRzXfs2zL.jpg"
    },


    {
        id:6,
        name:"Camera",
        price:10000,
        image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSkvbf3Pr9if5xDKNws81ht6Qf3C9yHZshmwOJC470dku9jxnWtUM0TdVF0&s=10"
    },


    {
        id:7,
        name:"Monitor",
        price:50000,
        image:"https://www.simplyshopping.in/cdn/shop/files/27MP400_2048x.jpg?v=1712734879"
    },

    {
        id:8,
        name:"Tablets",
        price:9000,
        image:"https://m.media-amazon.com/images/I/718N62+jU7S._AC_UF1000,1000_QL80_.jpg"
    },

    {
        id:9,
        name:"Printer",
        price:7000,
        image:"https://www.simplyshopping.in/cdn/shop/files/3770_2048x2048.jpg?v=1730183331"
    },
    {
        id:10,
        name:"Power bank",
        price:50000,
        image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRrsNN6f1Ak6FcxjIvjyEi9xamgqpV2cnPJ4ebzfBhtZ7YULTSm7SjbgJA&s=10"
    },{
        id:11,
        name:"gaming",
        price:50000,
        image:"https://m.media-amazon.com/images/I/61GLoeuk2qL._AC_UF1000,1000_QL80_.jpg"
    },
    {
        id:12,
        name:"Charger",
        price:500,
        image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTnnIvFmvKb4hpG8DFYqb-aktTfDQjqjPBhbjktV8PrK_2rN5MiISLT76U&s=10"
    },


]

const productDiv = document.getElementById("products");
let cart=JSON.parse(localStorage.getItem("cart")) || [];

products.map((product) => {
productDiv.innerHTML+=`
<div class="card">
    <img src="${product.image}">
    <h2>${product.name}</h2>
    <p>${product.price}</p>
    <button onclick="addToCart(${product.id})">
    Add To Cart
    </button>
</div>
`;
});

function addToCart(id){

    const product = products.find((item)=>item.id===id)
    cart.push(product);
    localStorage.setItem("cart",JSON.stringify(cart));
    alert("Product Added Successfully");
}
function goToCart(){
    window.location.href="cart.html";
}
function logout(){
    window.location.href="index.html";
}
