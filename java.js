let posts = [];


function getRandomColor() {
    const colors = ["#f8d7da", "#d1ecf1", "#d4edda", "#fff3cd", "#e2e3e5", "#f5c6cb"];
    return colors[Math.floor(Math.random() * colors.length)];
}

function createPost() {
    const title = document.getElementById("postTitle").value;
    const content = document.getElementById("postContent").value;
    const color = document.getElementById("postColor").value;

    if (!title || !content) {
        alert("Please fill in both the title and content!");
        return;
    }
    const newPost = {
        id: Date.now(),
        title,
        content,
        color: color || getRandomColor() 
    };
   
    posts.unshift(newPost);  
    displayPosts();

    document.getElementById("postTitle").value = "";
    document.getElementById("postContent").value = "";
}

function displayPosts() {
    const postsList = document.getElementById("postsList");
    postsList.innerHTML = ""; 

    posts.forEach(post => {
        const postElement = document.createElement("div");
        postElement.classList.add("post");
        postElement.style.backgroundColor = post.color;
        postElement.innerHTML = `
            <h4>${post.title}</h4>
            <p>${post.content}</p>
            <div class="actions">
                <button onclick="editPost(${post.id})">Edit</button>
                <button class="delete" onclick="deletePost(${post.id})">Delete</button>
            </div>
        `;
        postsList.appendChild(postElement);
    });
}

function editPost(postId) {
    const post = posts.find(p => p.id === postId);
    if (post) {
        document.getElementById("postTitle").value = post.title;
        document.getElementById("postContent").value = post.content;
        document.getElementById("postColor").value = post.color; 
        deletePost(postId);
    }
}
function deletePost(postId) {
    posts = posts.filter(post => post.id !== postId);
    displayPosts();
}