// roadmap to this project
//get total
// create product
//save localstorage
//clear inputs
//read
//count
// delte
// update
// search
// clean data 

let title = document.getElementById("title");
let price = document.getElementById("price");
let taxes = document.getElementById("taxes");
let ads = document.getElementById("ads");
let discount = document.getElementById("discount");
let total = document.getElementById("total");
let count = document.getElementById("count");
let category = document.getElementById("category");
let submit = document.getElementById("submit");

let mood = "create";
let tmp;

// console.log(title,price,taxes,ads,discount,total,total,count,category,submit);
//get total
function getTotal(){
    // add + to convert it to number,cause before it be string
    if(price.value != ''){
        let result = (+price.value + +taxes.value + +ads.value) - +discount.value;
        total.innerHTML = result;
        total.style.background = "#040";
    }else {
        total.innerHTML = "";
        total.style.background = "grey";
    }
}
//CREATE PRODUCT    

let dataPro;
if(localStorage.product != null){ // eza feh data msayfe b esm product bl localstorage
    dataPro = JSON.parse(localStorage.product) // localstorage by5zen nas string
}else{                                       //nhna bdna n7awlo la object,array,JSON by7wlo la array
    dataPro = [];
}

submit.onclick = function(){
    let newPro = {
        title:title.value.toLowerCase(),
        price:price.value,
        taxes:taxes.value,
        ads:ads.value,
        discount:discount.value,
        total:total.innerHTML,
        count:count.value,
        category:category.value.toLowerCase(),
    }
    // dataPro.push(newPro); // ضفنا المنتج الجديد
    if(title.value != ''
         && price.value != ''
          && category.value != ''
        && newPro.count <= 100
        ){
        if(mood === 'create'){
         if(newPro.count > 1){
        for(let i=0; i<newPro.count; i++){
            dataPro.push(newPro);
        }
    }else{
        dataPro.push(newPro);
    }
    }else{
        dataPro [tmp] =newPro;
        mood = 'create';
        submit.innerHTML = 'Create';
        count.style.display = 'block';
    }
    clearData();
    }
    
    
   
   
   
   
    //save localstorage
    localStorage.setItem('product',             JSON.stringify(dataPro)   )
    // console.log(dataPro)
    showData();
}
//clear inputs
function clearData(){
    title.value = '';
    price.value = '';
    taxes.value = '';
    ads.value = '';
    discount.value = '';
    total.innerHTML = '';
    count.value = '';
    category.value = '';
    
}

// //read
function showData() {
    getTotal();
    let table = '';
    for(let i = 0; i < dataPro.length; i++){
        // += y3ne ضيف الجديد على القديم
        table += `   
    <tr>
        <td>${i+1}</td>
        <td>${dataPro[i].title}</td>
        <td>${dataPro[i].price}</td>
        <td>${dataPro[i].taxes}</td>
        <td>${dataPro[i].ads}</td>
        <td>${dataPro[i].discount}</td>
        <td>${dataPro[i].total}</td>
        <td>${dataPro[i].category}</td>
        <td><button onclick="updatedata( ${i})" id="update">update</button></td>
        <td><button id="delete" onclick="deleteData( ${i} )">Delete</button></td>
    
    </tr>        
`
    }
    document.getElementById("tbody").innerHTML = table;
    let btnDelete = document.getElementById("deleteAll");
    if(dataPro.length > 0){
        btnDelete.innerHTML = `
         <button onclick="deleteAll()">delete All (${dataPro.length})</button>
        `
    }else{
        btnDelete.innerHTML = "";
    }

}
showData();

//delete

function deleteData(i){
// splice(start, count)

// start → من وين نبلّش

// count → قديش نحذف
    dataPro.splice(i,1); 
// بعد ما حذفنا من الـ array:

// لازم نحدّث التخزين

// ليش؟

// لأنو localStorage ما بيتحدّث لوحدو

//  حولنا الـ array → string
//  خزّنّاه من جديد
    localStorage.product = JSON.stringify(dataPro);
    showData();

}
function deleteAll(){
    localStorage.clear()
    dataPro.splice(0)
    showData()
}


//update
function updatedata(i){
  title.value = dataPro[i].title;
  price.value = dataPro[i].price;
  taxes.value = dataPro[i].taxes;
  ads.value = dataPro[i].ads;
  discount.value = dataPro[i].discount;
  category.value = dataPro[i].category;
  getTotal();
  count.style.display = "none";
  submit.innerHTML = "update";
  mood = "update";
  tmp = i;
  scroll ({
    top:0,
    behavior:'smooth',
  })
}

// search
let searchMood = 'title';

function getSearchMood(id){
    let search = document.getElementById('search');
    if(id == 'searchTitle'){
        searchMood = 'title';
        
    }else{
        searchMood = 'category';
    }
    search.placeholder = 'search By ' + searchMood;

    search.focus()
    search.value = '';
    showData();
  console.log(searchMood)
}

function searchData(value){
    let table = '';
    for(let i=0; i < dataPro.length; i++){
    if(searchMood == "title")
    {   
          
            if(dataPro[i].title.includes(value.toLowerCase())){
         table += `   
                <tr>
                <td>${i}</td>
                <td>${dataPro[i].title}</td>
                <td>${dataPro[i].price}</td>
                <td>${dataPro[i].taxes}</td>
                <td>${dataPro[i].ads}</td>
                <td>${dataPro[i].discount}</td>
                <td>${dataPro[i].total}</td>
                <td>${dataPro[i].category}</td>
                <td><button onclick="updatedata( ${i})" id="update">update</button></td>
                <td><button id="delete" onclick="deleteData( ${i} )">Delete</button></td>
            
                </tr>        
            `
            }
          
    }
    else{
            if(dataPro[i].category.includes(value.toLowerCase())){
         table += `   
                <tr>
                <td>${i}</td>
                <td>${dataPro[i].title}</td>
                <td>${dataPro[i].price}</td>
                <td>${dataPro[i].taxes}</td>
                <td>${dataPro[i].ads}</td>
                <td>${dataPro[i].discount}</td>
                <td>${dataPro[i].total}</td>
                <td>${dataPro[i].category}</td>
                <td><button onclick="updatedata( ${i})" id="update">update</button></td>
                <td><button id="delete" onclick="deleteData( ${i} )">Delete</button></td>
            
                </tr>        
`
            }    
    }
  }
     document.getElementById("tbody").innerHTML = table;


}