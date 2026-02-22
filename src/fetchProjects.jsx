import { createClient } from "contentful";
import {useState, useEffect} from "react"

const client = createClient({
    space: import.meta.env.VITE_SPACE_ID,
    environment: "master",
    accessToken: import.meta.env.VITE_ACCESS_TOKEN,
})

export const useFetchProject = () => {
    const [loading, setLoading] = useState(true)
    const [projects, setProjects] = useState(null)

const getData = async () => {
    try {
        const {items} = await client.getEntries({ content_type: "projects" })
       const newItems = items.map((item) => {
            const {sys: {id} ,fields: {title,url, image:{fields: {file:{url:photoImg}}}}} = item
            const newItem = {title, url, photoImg, id}
            return newItem
        }) 
        setProjects(newItems)
        setLoading(false)
    
    } catch (error) {
        setLoading(false)
        throw new Error(`we ran into an error. Error: ${error}`)
        
    }

}
    useEffect(() => {
        getData()
    }, [])

    return [loading, projects]
}



