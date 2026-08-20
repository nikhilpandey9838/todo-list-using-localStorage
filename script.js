let inp = document.querySelector("#inp");
let btn = document.querySelector("#btn");
let clr = document.querySelector("#clr-btn");
let sml = document.querySelector("#sml");
let theme = document.querySelector("#theme-pref"); 
let ulist = document.querySelector("#ul-list");

let lists = JSON.parse(localStorage.getItem("items")) || [];
let editIndex = null;

let checked = JSON.parse(localStorage.getItem("checkb")) || [];

function getList(){

    if(inp.value.trim() === ""){
        sml.style.display = "block";
        return;
    }
    sml.style.display = "none";

    if(editIndex !== null){
        lists[editIndex] = inp.value;
    }
    else{
        lists.push(inp.value);
    }
    
    editIndex = null;
    localStorage.setItem("items", JSON.stringify(lists));
    render(lists);
    inp.value = "";
};

function render(lists){
    ulist.innerHTML = "";
    lists.forEach(function(dets, index){
        let lis = document.createElement("li");
        lis.classList.add("lis");
        lis.textContent = dets;

        let delbtn = document.createElement("button");
        delbtn.classList.add("delbtn");
        delbtn.textContent = "Delete";

        let edt = document.createElement("button");
        edt.classList.add("edt");
        edt.textContent = "Edit";

        let check = document.createElement("input")
        check.classList.add("check");
        check.type = "checkbox";

        edt.addEventListener("click", function(){
            inp.value = dets;
            editIndex = index;
            sml.style.display = "none";
        });

        delbtn.addEventListener("click", function(){
            lists.splice(index, 1);
            checked.splice(index, 1);
            localStorage.setItem("items", JSON.stringify(lists));
            localStorage.setItem("checkb", JSON.stringify(checked));
            editIndex = null;
            render(lists);
        });

        check.addEventListener("change", function(dets){
            checked[index] = check.checked;
            localStorage.setItem("checkb", JSON.stringify(checked));
            lis.classList.toggle("tgl");
        });

        check.checked = checked[index] || false;

        if(checked[index]){
        lis.classList.add("tgl");
        }


        lis.prepend(check);
        lis.append(edt);
        lis.append(delbtn);
        ulist.appendChild(lis);
    });

    
};


function getClear(){
    lists = [];
    checked = [];
    localStorage.removeItem("items");
    localStorage.removeItem("checkb");
    editIndex = null;
    render(lists);
};

function getEnter(dets){
    if(dets.key === "Enter"){
        getList();
    }
}


function setLightDark(){
    if(window.matchMedia('(prefers-color-scheme: dark)').matches){
        document.body.classList.add("dark");
        document.body.classList.remove("light");
    }
    else{
        document.body.classList.remove("dark");
        document.body.classList.add("light");
    }
};


if(lists.length > 0){
    render(lists);
};

inp.addEventListener("keydown", getEnter);
btn.addEventListener("click", getList);
clr.addEventListener("click", getClear);


window.matchMedia('(prefers-color-scheme: dark)').addEventListener("change", function(){
    if(!localStorage.getItem("theme")){
        setLightDark();
    }
});

theme.addEventListener("change", function(){

    if(theme.value === "Dark"){
        document.body.classList.add("dark");
        document.body.classList.remove("light");

        localStorage.setItem("theme", "dark");
    }

    else if(theme.value === "Light"){
        document.body.classList.add("light");
        document.body.classList.remove("dark");

        localStorage.setItem("theme", "light");
    }

    else if(theme.value === "System"){
        localStorage.removeItem("theme");

        setLightDark();
    }

});

if(localStorage.getItem("theme")){
    let savedTheme = localStorage.getItem("theme");

    document.body.classList.add(savedTheme);
    theme.value = savedTheme === "dark" ? "Dark" : "Light";
}
else{
    theme.value = "System";
    setLightDark();
}