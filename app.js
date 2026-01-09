// var div = document.getElementById("container");
// var h1E1 = document.createElement('h1');
// var h1Text = document.createTextNode("I am H1 Created by JS thry Muzammil");

// h1E1.appendChild(h1Text);
// div.appendChild(h1E1);

// var h2 = document.getElementsByTagName('h2');

// for(var i = 0;i < h2.length;i++){
//     console.log(h2[i]);
//     h2[i].style.color = 'Blue';
// }



// var init = 0;
// var arr = [1,2,3,4,5];

// function next(){
//     console.log(arr[init]);
//     init++;
// if(init == arr.length){
//     init = 0;
// }
// }

var init = 0;
var image = document.getElementsByTagName("img");
for(var i = 0;i<image.length;i++){
    image[i].style.display = "none";
};
image[init].style.display = "block";

function next1(){
    image[init].style.display = "none";
    init++;
    if(init == image.length){
     init = 0;   
    }
    image[init].style.display = "block";
    
}
function preview(){
    image[init].style.display = "none";
    init--;
    if(init < 0){
     init = image.length - 1;   
    }
    image[init].style.display = "block";

}