import {
useEffect,
useState
}
from "react";

import {
useParams,
Link
}
from "react-router-dom";

import {
PortableText
}
from "@portabletext/react";

import client
from "../sanity";

import Footer from "../components/Footer";

import Navbar
from "../components/Navbar";

export default function BlogDetails(){

const {slug}=
useParams();

const [post,setPost]=
useState(null);

useEffect(()=>{

client.fetch(

`*[_type=="post"
&& slug.current==$slug][0]{
title,
image{
asset->
},
content
}`,

{slug}

)

.then((data)=>{

setPost(data)

})

.catch(console.log)

},[slug]);

if(!post){

return(

<>

<Navbar/>

<div
style={{

height:"100vh",

display:"flex",

justifyContent:"center",

alignItems:"center"

}}
>

Loading...

</div>

</>

)

}

return(

<>

<Navbar/>

<div
style={{

maxWidth:"1000px",

margin:"auto",

padding:"40px"

}}
>

<Link
to="/"
style={{
color:"#9333ea"
}}
>

← Back

</Link>

<h1>

{post.title}

</h1>

{post.image &&(

<img

src={
post.image.asset.url
}

alt=""

style={{

width:"100%",

borderRadius:"20px",

marginTop:"20px"

}}

/>

)}

<div
style={{

marginTop:"40px",

lineHeight:"2"

}}
>

<PortableText
value={
post.content
}
/>

</div>

</div>
<Footer />
</>

)

}