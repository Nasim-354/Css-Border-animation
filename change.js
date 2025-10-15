const photo = ['imge/Nasim-1.jpg','imge/Nasim-2.jpg', 'imge/Nasim-3.jpg'];
const imgTag = document.querySelector('img');
var count = 0;
function next(){
    count++;
    if(count >= photo.length){
        count = 0;
        imgTag.src =photo[count];
    }
    else{
         imgTag.src = photo[count];
     }
}
function previous(){
    count--;
    if(count < 0){
        count = photo.length -1 ;
        imgTag.src =photo[count];
    }
    else{
         imgTag.src = photo[count];
    }
}