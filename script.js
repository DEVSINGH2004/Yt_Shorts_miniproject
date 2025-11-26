const reels = [
    {
        isMuted:true,
        username: "codewithayush",
        likeCount: 14820,
        isLiked: false,
        commentCount: 423,
        shareCount: 92,
        isFollowed: false,
        caption: "Dark mode > light mode. Change my mind.",
        video: "./v1.mp4",
        userprofile: "https://images.unsplash.com/photo-1613915617430-8ab0fd7c6baf?q=80&w=930&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
    },
    {
        isMuted:true,
        username: "designbysan",
        likeCount: 9820,
        isLiked: true,
        commentCount: 184,
        shareCount: 41,
        isFollowed: false,
        caption: "UI tip: Padding is personality. Give your elements some space.",
        video: "./v2.mp4",

        userprofile: "https://images.unsplash.com/photo-1531427186611-ecfd6d936c79"
    },
    {
        isMuted:true,
        username: "frontend.ninja",
        likeCount: 22150,
        isLiked: false,
        commentCount: 612,
        shareCount: 138,
        isFollowed: true,
        caption: "When flexbox finally aligns the way you wanted 😭🔥",
        video: "./3.mp4",

        userprofile: "https://images.unsplash.com/photo-1552374196-c4e7ffc6e126"
    },
    {
        isMuted:true,
        username: "travelwithriya",
        likeCount: 54200,
        isLiked: false,
        commentCount: 822,
        shareCount: 201,
        isFollowed: false,
        caption: "My solo Bali trip changed everything 🌴",
        video: "./4.mp4",

        userprofile: "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e"
    },
    {   isMuted:true,
        username: "daily.dev.quotes",
        likeCount: 3120,
        isLiked: true,
        commentCount: 102,
        shareCount: 55,
        isFollowed: true,
        caption: "Code. Sleep. Repeat. That’s the cycle.",
        video: "./5.mp4",

        userprofile: "https://images.unsplash.com/photo-1599566150163-29194dcaad36"
    },
    {
        isMuted:true,
        username: "fitnessbymegha",
        likeCount: 27450,
        isLiked: false,
        commentCount: 540,
        shareCount: 87,
        isFollowed: true,
        caption: "No gym? No problem. Do this 12-min workout at home.",
        video: "./6.mp4",

        userprofile: "https://images.unsplash.com/photo-1595152772835-219674b2a8a6"
    },
    {
        isMuted:true,
        username: "streetfoodlover",
        likeCount: 68000,
        isLiked: true,
        commentCount: 1304,
        shareCount: 412,
        isFollowed: false,
        caption: "You won’t believe this burger exists 🤯🍔",
        video: "./7.mp4",

        userprofile: "https://images.unsplash.com/photo-1552058544-f2b08422138a"
    },
    {
        isMuted:true,
        username: "musicbytara",
        likeCount: 14500,
        isLiked: false,
        commentCount: 267,
        shareCount: 73,
        isFollowed: true,
        caption: "Late night vibes // piano version 🎹✨",
        video: "./1.mp4",

        userprofile: "https://images.unsplash.com/photo-1502685104226-ee32379fefbe"
    },
    {
        isMuted:true,
        username: "techreviews101",
        likeCount: 23180,
        isLiked: true,
        commentCount: 481,
        shareCount: 120,
        isFollowed: false,
        caption: "The most underrated smartphone of 2024 📱",
        video: "./2.mp4",

        userprofile: "https://images.unsplash.com/photo-1511367461989-f85a21fda167"
    },
    {
        isMuted:true,
        username: "learnanimations",
        likeCount: 18740,
        isLiked: false,
        commentCount: 350,
        shareCount: 92,
        isFollowed: true,
        caption: "GSAP can literally change your career. Start today.",
        video: "./3.mp4",

        userprofile: "https://images.unsplash.com/photo-1494790108377-be9c29b29330"
    }
];



let allReels = document.querySelector(".reels");
function addData(){
let sum = 0;
reels.forEach((data,idx)=>{
    sum += `<div class="reel">
                    <div class="top">
                        <video autoplay loop ${data.isMuted?"muted":""} src="${data.video}"></video>
                    </div>
                    <div id=${idx} class="mute">
                       ${data.isMuted?"<i class='ri-volume-mute-fill'></i>":"<i class='ri-volume-up-fill'></i>"} 
                    </div>
                    <div class="bottom">
                        <div class="user">
                            <img src="${data.userprofile}" alt="">
                            <h3>${data.username}</h3>
                            <button id=${idx} class="follow">${data.isFollowed ? "Unsubscribe" : "Subscribe"}</button>
                            
                        </div>
                        <h3 class="caption">${data.caption}</h3>
                    </div>
                    <div class="right">
                    <div class="like" id=${idx}>
                        <h5> ${data.isLiked ? "<i class='ri-heart-fill'></i>" : "<i class='ri-heart-line'></i>"}</h5>
                        <p>${data.likeCount}</p>
                    </div>
                    <div class="chat">
                        <h5><i class="ri-chat-1-line"></i></h5>
                        <p>${data.commentCount}</p>
                    </div>
                    <div class="menu">
                        <h5><i class="ri-more-2-fill"></i></h5>
                    </div>
                </div>
                </div>`
})
    allReels.innerHTML = sum;
}

addData();


allReels.addEventListener("click",function(e){
    if(e.target.className == "like"){
        if(!reels[e.target.id].isLiked){
        reels[e.target.id].likeCount++;
        reels[e.target.id].isLiked = true;
    } else {
        reels[e.target.id].likeCount--;
        reels[e.target.id].isLiked = false;
    }
    addData();
    }
    
    if(e.target.className == "follow"){
        if(!reels[e.target.id].isFollowed){
        reels[e.target.id].isFollowed = true;
    } else {
        reels[e.target.id].isFollowed = false;
    }
    addData();
    }

    if(e.target.className == "mute"){
        if(!reels[e.target.id].isMuted){
        reels[e.target.id].isMuted = true;
    } else {
        reels[e.target.id].isMuted = false;
    }
    addData();
    }


    
    
    
})



