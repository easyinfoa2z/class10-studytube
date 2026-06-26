// ===============================
// Class 10 StudyTube
// Part 1
// ===============================

let videos = JSON.parse(localStorage.getItem("videos")) || [];

function getYoutubeId(url) {
    let regExp =
        /^.*((youtu.be\/)|(v\/)|(\/u\/\w\/)|(embed\/)|(watch\?v=)|(&v=))([^#&?]*).*/;

    let match = url.match(regExp);

    return (match && match[8].length === 11)
        ? match[8]
        : null;
}

function saveVideos() {
    localStorage.setItem("videos", JSON.stringify(videos));
}

function displayVideos(list = videos) {

    const container = document.getElementById("videos");

    container.innerHTML = "";

    if(list.length === 0){

        container.innerHTML = `
        <h2>No Videos Found</h2>
        `;

        return;

    }

    list.forEach((video,index)=>{

        let id = getYoutubeId(video.link);

        container.innerHTML += `

        <div class="card">

        <iframe
        src="https://www.youtube.com/embed/${id}"
        frameborder="0"
        allowfullscreen>
        </iframe>

        <div class="content">

        <div class="subject">
        ${video.subject}
        </div>

        <div class="chapter">
        <b>Chapter:</b> ${video.chapter}
        </div>

        <div class="lesson">
        <b>Lesson:</b> ${video.lesson}
        </div>

        <div class="buttons">

        <button
        class="edit"
        onclick="editVideo(${index})">
        Edit
        </button>

        <button
        class="delete"
        onclick="deleteVideo(${index})">
        Delete
        </button>

        </div>

        </div>

        </div>

        `;

    });

}
// ===============================
// Class 10 StudyTube
// Part 2
// ===============================

function addVideo(){

    let subject=document.getElementById("subject").value.trim();

    let chapter=document.getElementById("chapter").value.trim();

    let lesson=document.getElementById("lesson").value.trim();

    let link=document.getElementById("link").value.trim();

    if(subject==="" || chapter==="" || lesson==="" || link===""){

        alert("Please fill all fields.");

        return;

    }

    if(getYoutubeId(link)==null){

        alert("Please enter a valid YouTube Link.");

        return;

    }

    videos.push({

        subject,

        chapter,

        lesson,

        link

    });

    saveVideos();

    displayVideos();

    document.getElementById("subject").value="";

    document.getElementById("chapter").value="";

    document.getElementById("lesson").value="";

    document.getElementById("link").value="";

}

function deleteVideo(index){

    if(confirm("Delete this video?")){

        videos.splice(index,1);

        saveVideos();

        displayVideos();

    }

}

function editVideo(index){

    let video=videos[index];

    document.getElementById("subject").value=video.subject;

    document.getElementById("chapter").value=video.chapter;

    document.getElementById("lesson").value=video.lesson;

    document.getElementById("link").value=video.link;

    videos.splice(index,1);

    saveVideos();

    displayVideos();

}
// ===============================
// Class 10 StudyTube
// Part 3
// ===============================

function searchVideos() {

    let keyword = document
        .getElementById("search")
        .value
        .toLowerCase()
        .trim();

    if (keyword === "") {
        displayVideos();
        return;
    }

    let filtered = videos.filter(video =>

        video.subject.toLowerCase().includes(keyword) ||

        video.chapter.toLowerCase().includes(keyword) ||

        video.lesson.toLowerCase().includes(keyword)

    );

    displayVideos(filtered);

}

// Press Enter to search
document.getElementById("search").addEventListener("keyup", function(event){

    if(event.key === "Enter"){
        searchVideos();
    }

});

// Load videos when website opens
displayVideos();
