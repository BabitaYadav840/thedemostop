
	
var videoWrapper1 = document.getElementById('video-iframe-1');
var videoLoader1 = document.getElementById('video-placeholder1');
var video_src1 = "https://event.thedemostop.com/images/Siena Anthem Singer-Video.mp4"
    videoLoader1.addEventListener('click', function() {
    videoWrapper1.src = video_src1;
    videoLoader1.parentNode.removeChild(videoLoader1);
}, false);
