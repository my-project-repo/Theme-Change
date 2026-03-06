const media = window.matchMedia("(prefers-color-scheme: dark)");
const storage = localStorage.getItem("theme");
addTheme(storage ? storage === "dark" : media.matches);
media.addEventListener("change", (e) => 
{
    addTheme(media.matches);
    localStorage.setItem("theme", media.matches ? "dark" : "light");
});
function addTheme (isDark)
{
    document.documentElement.classList.toggle("dark",isDark);
    document.documentElement.classList.toggle("light",!isDark);
};

// toggle button
const button = document.querySelector("#toggle");
button.addEventListener('click',() => {
    const val = localStorage.getItem("theme");
    if (val) // got value
    {
        addTheme(val !== "dark");
        localStorage.setItem("theme", val === "dark" ? "light" : "dark");
    } else // didn't get
    {
        addTheme(!media.matches);
        localStorage.setItem("theme", media.matches ? "light" : "dark"); // if dark save light if light save dark (since we changed it already)

    }
});


