import { useEffect, useState } from "react";

export default function Navbar(){

const [darkMode,setDarkMode]=useState(true);

useEffect(()=>{

const theme=
localStorage.getItem("theme") || "dark";

document.body.className=theme;

setDarkMode(
theme==="dark"
);

},[]);

const toggleTheme=()=>{

const newTheme=
darkMode ? "light":"dark";

document.body.className=
newTheme;

localStorage.setItem(
"theme",
newTheme
);

setDarkMode(!darkMode);

};

return(

<nav
style={{

display:"flex",
justifyContent:"space-between",
alignItems:"center",
padding:"20px 40px",
background:"rgba(0,0,0,.1)",
backdropFilter:"blur(20px)",
position:"sticky",
top:0,
zIndex:999

}}
>

<h2
style={{
margin:0,
color:"#9333ea"
}}
>
Farah
</h2>

<button
onClick={toggleTheme}
style={{

border:"none",
padding:"10px 18px",
borderRadius:"30px",
cursor:"pointer",
background:
"linear-gradient(90deg,#7c3aed,#9333ea)",
color:"white"

}}
>

{darkMode
? "☀ Light"
: "🌙 Dark"}

</button>

</nav>

)

}