let arr=[
     "https://interestingengineering.com/_next/image?url=https%3A%2F%2Fcms.interestingengineering.com%2Fwp-content%2Fuploads%2F2025%2F06%2FIE-Photo-99.jpg&w=3840&q=75"
     ,"https://interestingengineering.com/_next/image?url=https%3A%2F%2Fcms.interestingengineering.com%2Fwp-content%2Fuploads%2F2025%2F06%2FIE-Photo-98.jpg&w=3840&q=75"
     ,"https://interestingengineering.com/_next/image?url=https%3A%2F%2Fcms.interestingengineering.com%2Fwp-content%2Fuploads%2F2025%2F06%2FIE-Photo-97.jpg&w=3840&q=75"
     ,"https://interestingengineering.com/_next/image?url=https%3A%2F%2Fcms.interestingengineering.com%2Fwp-content%2Fuploads%2F2025%2F06%2FIE-Photo-96.jpg&w=3840&q=75"
     ,"https://interestingengineering.com/_next/image?url=https%3A%2F%2Fcms.interestingengineering.com%2Fwp-content%2Fuploads%2F2025%2F06%2FIE-Photo-95.jpg&w=3840&q=75"
     ,"https://interestingengineering.com/_next/image?url=https%3A%2F%2Fcms.interestingengineering.com%2Fwp-content%2Fuploads%2F2025%2F06%2FIE-Photo-94.jpg&w=3840&q=75"

]
let container=document.getElementById('container')

let i=0

   let img=document.createElement("img")
   img.src=arr[i]
  container.append(img)
  i++
let qqq;

  xyz()

function xyz(){


 qqq=setInterval(function(){
  container.innerHTML=""
 let img=document.createElement("img")
    if(i>=arr.length){
        i=0
    }    
    console.log(i)
   img.src=arr[i]
  container.append(img)
  i++
  
       },2000)



  }

function next(){
      
    
    clearInterval(qqq)
    i++
    
    container.innerHTML=""
        if(i>=arr.length){
        i=0
    }  
    let img=document.createElement("img")
    img.src=arr[i]
    container.append(img)

    setTimeout(xyz,4000)


}