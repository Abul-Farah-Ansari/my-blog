import {useEffect,useState}
from "react";

import {Link}
from "react-router-dom";

import client from "../sanity";

import {urlFor}
from "../imageUrl";

import Navbar
from "../components/Navbar";
 import Footer from "../components/Footer";

export default function Blog(){

const [posts,setPosts]=
useState([]);

useEffect(()=>{

client.fetch(

`*[_type=="post"]{
_id,
title,
slug,
image{
asset->
}
}`

)

.then((data)=>{

setPosts(data)

})

.catch(console.log)

},[]);

return(

<>

<Navbar/>

<div
style={{

padding:"50px 20px",
minHeight:"100vh"

}}
>

<h1
style={{
textAlign:"center",
fontSize:"55px"
}}
>
My Blogs
</h1>

<div
style={{

maxWidth:"1100px",
margin:"auto",

display:"grid",

gridTemplateColumns:
"repeat(auto-fit,minmax(350px,1fr))",

gap:"30px"

}}
>

{posts.map((post)=>(

<div
key={post._id}

style={{

background:
"rgba(255,255,255,.08)",

borderRadius:"20px",

overflow:"hidden",

backdropFilter:
"blur(20px)"

}}
>

{post.image &&(

<img
src={
urlFor(
post.image
).url()
}

alt=""

style={{

width:"100%",
height:"250px",
objectFit:"cover"

}}
/>

)}

<div
style={{

padding:"25px",
textAlign:"center"

}}
>

<h2>
{post.title}
</h2>

<p>
{post.slug?.current}
</p>

<Link
to={`/blog/${post.slug?.current}`}
>

<button
style={{

padding:"12px 30px",

border:"none",

borderRadius:"12px",

background:
"linear-gradient(90deg,#7c3aed,#9333ea)",

color:"white",

cursor:"pointer"

}}
>

Read More

</button>

</Link>

</div>

</div>

))}

</div>

</div>
<Footer />
</>

)

}