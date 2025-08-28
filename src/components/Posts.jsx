import React, { useState } from "react";
import {useQuery, useQueryClient, useMutation} from "@tanstack/react-query";
import axios from "axios";

const fetchPosts = async () => {
    const res = await axios.get("https://jsonplaceholder.typicode.com/posts")
    return res.data;
};
const addPosts = async (newPost) => {
    const res = await axios.post("https://jsonplaceholder.typicode.com/posts", newPost);
    return  (res.data);
};

function Posts(){
    const queryClient = useQueryClient();

    const {data, isLoading,isError,error, isFetching} = useQuery({
        queryKey: ["posts"],
        queryFn:fetchPosts,
        staleTime:5000,
    });
    
    const mutation = useMutation({
        mutationFn: addPosts,
        onSuccess: (newPost) =>{
            queryClient.setQueryData(["posts"], (oldPosts) => [newPost, ...oldPosts]);
        },
    });

    const [title,setTitle] = useState("");
    const [body,setBody] = useState("");

    const handleSubmit = (e) =>{
        e.preventDefault();
        if (!title || !body)
        {
            return alert ("Both fields are Required!!!")
        }
        mutation.mutate({title,body});
        setTitle("");
        setBody("");
    };
    if(isLoading){
        return <h2>Loading Posts...</h2>
    };
    if(isError){
        return <h2 style={{color:"red"}}>Error: {error.message}</h2>
    };

    return (
        <div>
            <h2>
                Posts{isFetching && <span style={{fontSize:"14px"}}>Updating....</span>}
            </h2>
        
        <form onSubmit={handleSubmit} style={{marginBottom:"20px"}}>
            <input 
                type="text"
                name="title"
                placeholder="Post Title"
                value={title}
                onChange= {(e)=>{setTitle(e.target.value)}}
                style={{padding:"8px", marginRight:"10px", width:"200px"}}
                />
            <input 
                type="text"
                name="body"
                placeholder="Post Body"
                value={body}
                onChange= {(e)=>{setBody(e.target.value)}}
                style={{padding:"8px", marginRight:"10px", width:"200px"}}
            />

            <button type="submit" style={{padding:"8px 16px" }}>
                {mutation.isPending ? "Adding..." : "Add Post"}
            </button>      
        </form>  

        <ul style={{ listStyle: "none", padding: 0 }}>
        {data.slice(0, 10).map((post) => (
          <li
            key={post.id}
            style={{
              border: "1px solid #615f4c",
              marginBottom: "10px",
              padding: "10px",
              borderRadius: "8px",
            }}
          >
            <h3>{post.title}</h3>
            <p>{post.body}</p>
          </li>
        ))}
      </ul>
       </div>
    );
}

export default Posts;