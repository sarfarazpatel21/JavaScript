let hasCompletedCourse = true;
let giveCertificate = true;

if(hasCompletedCourse === true && giveCertificate === true){
    generateCertificate();
}

function generateCertificate(){
    console.log("Generating certificate...");
}


let likesDocumentaries = false;
let likesStartups = true;

if(likesDocumentaries === true || likesStartups === true){
    recommendMovie();
}

function recommendMovie(){
    console.log("Hey, check out this new movie we think you will like!");
}