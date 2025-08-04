import React,{ useState, useEffect} from 'react'
import service from '../appwrite/configu'
import { Container, PostCard } from '../components/index'
function AllPost() {
    const [post, setPost] = useState([])
    useEffect(()=>{
        service.getPost([]).then((posts) => {
            if(posts){
                setPost(posts.documents)
            }
        })
    })
  return (
    <div className='w-full py-8'>
        <Container>
           <div className='flex flex-wrap'>
             {
                post.map((posts)=>(
                    <div key={posts.$id} className='p-2 w-1/4'>
                        <PostCard post = {posts} />
                    </div>
                ))
            }
           </div>
        </Container>
      
    </div>
  )
}

export default AllPost
