// let product={
//     data:[
//     {
//         productName:"uuu",
//         category:"topwear",
//         price:"20",
//         image:"photos/boy.png"

//     },
//     {
//         productName:"gg",
//         category:"jakets",
//         price:"50",
//         image:"photos/boy.png"

//     },
//     {
//         productName:"mmm",
//         category:"topwear",
//         price:"40",
//         image:"photos/photo_2024-11-06_20-34-38.jpg"

//     },
//     {
//         productName:"kk",
//         category:"bottomwear",
//         price:"30",
//         image:"photos/images (12).png",

//     },
//     {
//         productName:"kk",
//         category:"bottomwear",
//         price:"30",
//         image:"photos/images (12).png",

//     },
//     {
//         productName:"toot",
//         category:"watch",
//         price:"30",
//         image:"photos/images (12).png",

//     },
// ],
// }
// for(let i of product.data){
// let card=document.createElement("div");
// card.classList.add("card",i.category,"hide");
// let imageContainer=document.createElement("div");
// imageContainer.classList.add("img-wrapper");
// let img=document.createElement("img");
// img.setAttribute("src",i.image);
// imageContainer.appendChild(img);
// card.appendChild(imageContainer);
// document.querySelector(".products").appendChild(card);
// let name=document.createElement("h3");
// name.textContent=`Product Name :${i.productName}`;
// name.classList.add("product-name")
// card.appendChild(name);
// let price=document.createElement("p");
// price.textContent=`$${i.price}`
// card.appendChild(price);
// }

//     function filterProduct(value) {
        
    
//     let buttons=document.querySelectorAll(".button");
//     buttons.forEach((button)=>{
//         if (value.toUpperCase()==button.innerText.toUpperCase()) {
//             button.classList.add("active")
            
//         }else{
//             button.classList.remove("active")
//         }
        

//     })
//     let elements=document.querySelectorAll(".card");
// elements.forEach((element)=>{
//     if (value=="all") {
//         element.classList.remove("hide")
        
//     }
//     else{
//         if (element.classList.contains(value)) {
//             element.classList.remove("hide")
            
//         }
//         else{
//             element.classList.add("hide")
//         }
//     }
    
// })

// }
// window.onload=()=>{
//     filterProduct("all");
// }
// document.getElementById("search-button").addEventListener("click",()=>{
//     let searchInput=document.getElementById("search-input").value;
//     let elements=document.querySelectorAll(".product-name");
//     let cards=document.querySelectorAll(".card");
//     elements.forEach((element,index)=>{
//         if (element.innerText.includes(searchInput)) {
//              cards[index].classList.remove("hide")
           
            
//         }
//         else{
//             cards[index].classList.add("hide")
//         }
//     })

// })

let products={
    data:[
            {
                productName:"uuu",
                category:"topwear",
                price:"20",
                image:"photos/boy.png"
        
            },
            {
                productName:"gg",
                category:"jakets",
                price:"50",
                image:"photos/boy.png"
        
            },
            {
                productName:"mmm",
                category:"topwear",
                price:"40",
                image:"photos/photo_2024-11-06_20-34-38.jpg"
        
            },
            {
                productName:"kk",
                category:"bottomwear",
                price:"30",
                image:"photos/images (12).png",
        
            },
            {
                productName:"kk",
                category:"jakets",
                price:"30",
                image:"photos/images (12).png",
        
            },
            {
                productName:"toot",
                category:"watch",
                price:"30",
                image:"photos/images (12).png",
        
            },
        ],
        }
        // apear the data in html elements not only in js element
        for (let i of products.data) {
            
        
    
        let card=document.createElement("div");
        card.classList.add("card",i.category,"hide")
       
        let imageContainer=document.createElement("div");
        imageContainer.classList.add("img-wrapper")
        let img=document.createElement("img");
        img.setAttribute("src",i.image);
        imageContainer.appendChild(img);
        card.appendChild(imageContainer)
        let nameProduct=document.createElement("h3");
        nameProduct.classList.add("name");
        nameProduct.textContent=`product name ${i.productName}`
        let priceProduct=document.createElement("p");
        priceProduct.setAttribute("id","p");
        priceProduct.textContent=`product price ${i.price}`
        card.appendChild(nameProduct,priceProduct);
        
        document.querySelector(".products").appendChild(card);
        
        }
        // filter products
        function filterProduct(value){
            let buttons=document.querySelectorAll(".button");
            buttons.forEach((button)=>{
               if (value.toUpperCase()==button.innerText.toUpperCase()) {
                
                button.classList.add("active")
                
               }
               else{
                button.classList.remove("active")
               }
            })
            let elements=document.querySelectorAll(".card");
        elements.forEach((element)=>{
            if (value=="all") {
                element.classList.remove("hide");
                
            }else{
                if (element.classList.contains(value)) {
                    element.classList.remove("hide")
                    
                }else{
                    element.classList.add("hide")
                }
            }
        })
        }
        
       
        
       
    document.querySelector("#search-button").addEventListener("click",()=>{
        let searchInput=document.getElementById("search-input").value;
        let productsName=document.querySelectorAll(".name");
        let cards=document.querySelectorAll(".card");
        productsName.forEach((productName,index)=>{
            if (productName.innerText.includes(searchInput)) {
                cards[index].classList.remove("hide")
                
            }else{
                cards[index].classList.add("hide")
            }
          

        })

    });
    window.onload=()=>{
        filterProduct("all")
    }
       