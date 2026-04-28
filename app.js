// This script runs in the browser
// It fetches data from a public API and shows it on the web page

var apiUrl = "https://jsonplaceholder.typicode.com/posts";

// Find the HTML element with id="app" so we can put our data inside it
var appContainer = document.getElementById("app");

// This function fetches data from the internet
async function fetchPosts() {
    try {
        // Wait for the response from the server
        var response = await fetch(apiUrl);

       
        if (response.ok === false) {
            appContainer.innerHTML = "<p style='color:red;'>HTTP error! Status: " + response.status + "</p>";
            return;
        }

        // Turn the response into a JavaScript list
        var posts = await response.json();

        // Show the posts on the page
        displayPosts(posts);
    } catch (error) {
        
        appContainer.innerHTML = "<p style='color:red;'>Error fetching data: " + error.message + "</p>";
    }
}

// This function takes the list of posts and shows them on the page
function displayPosts(posts) {
    // Start with an empty string to build our HTML
    var html = "<ul>";

    // Only show the first 5 posts to keep it simple
    for (var i = 0; i < 5; i = i + 1) {
        var post = posts[i];

        // Add each post as a list item with a title and body
        html = html + "<li>";
        html = html + "<h3>" + post.title + "</h3>";
        html = html + "<p>" + post.body + "</p>";
        html = html + "</li>";
    }

    html = html + "</ul>";

    // Put the built HTML string inside the app container
    appContainer.innerHTML = html;
}

// Start the fetch when the page loads
fetchPosts();

