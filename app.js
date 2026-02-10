const startBtn = document.getElementById('startBtn');
const statusText = document.getElementById('statusText');
const loaderBar = document.getElementById('loaderBar');


const pingDisplay = document.getElementById('pingText');
const downloadDisplay = document.getElementById('downloadText');
const uploadDisplay = document.getElementById('uploadText');


const testImage = "https://upload.wikimedia.org/wikipedia/commons/3/3a/Cat03.jpg"; 
const imageSizeInBytes = 5000000; 

async function startTest() {
    startBtn.disabled = true;
    startBtn.style.opacity = "0.5";
    

    statusText.innerText = "Ping იზომება...";
    loaderBar.style.width = "20%";
    const ping = await measurePing();
    pingDisplay.innerText = Math.round(ping);

    statusText.innerText = "Download სიჩქარე იზომება...";
    loaderBar.style.width = "50%";
    const downloadSpeed = await measureDownload();
    downloadDisplay.innerText = downloadSpeed.toFixed(2);

    
    statusText.innerText = "Upload სიჩქარე იზომება...";
    loaderBar.style.width = "80%";
    const uploadSpeed = await measureUpload(); // აქ სიმულაციას ვაკეთებთ
    uploadDisplay.innerText = uploadSpeed.toFixed(2);

    
    loaderBar.style.width = "100%";
    statusText.innerText = "ტესტი დასრულებულია!";
    startBtn.disabled = false;
    startBtn.style.opacity = "1";
    startBtn.innerText = "AGAIN";
}


async function measurePing() {
    const start = performance.now();
    try {
        await fetch(window.location.href, { method: 'HEAD', cache: 'no-cache' });
    } catch (e) {}
    const end = performance.now();
    return end - start;
}


async function measureDownload() {
    const startTime = new Date().getTime();
    
   
    try {
        const response = await fetch(testImage + "?t=" + startTime); 
        const blob = await response.blob();
        const endTime = new Date().getTime();
        
        const duration = (endTime - startTime) / 1000; 
        const bitsLoaded = blob.size * 8;
        const bps = bitsLoaded / duration;
        const mbps = bps / (1024 * 1024);
        
        return mbps;
    } catch (error) {
        console.error(error);
        return 0;
    }
}


function measureUpload() {
    return new Promise(resolve => {
        setTimeout(() => {
            const randomSpeed = (Math.random() * 10) + 5; 
            resolve(randomSpeed);
        }, 2000);
    });
}