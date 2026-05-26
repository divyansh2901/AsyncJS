function wait() {
    return new Promise((resolve)=>{
        setTimeout(()=>{
            resolve("Finished waiting");
        },5000);
    });
}

console.log("Start");

wait().then((data)=>{
    console.log(data);
});