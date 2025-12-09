import {useState, useEffect} from 'react'
import MemeImage from "./assets/empty_meme.jpeg"

export default function Main() {
  const [memeContent, setMemeContent] = useState({
    image: MemeImage,
    topText: "One doesn't simply",
    bottomText: "walk into morder"
  })

  const [memes, setMemes] = useState([])

  useEffect(() => {
    fetch("https://api.imgflip.com/get_memes")
      .then(res => res.json())
      .then(data => {
        console.log(data.data.memes)
        setMemes(data.data.memes)
      })
  }, [])

  function handleChange(event) {
    const {value, name} = event.currentTarget

    setMemeContent(prevMeme => (
      {...prevMeme, [name]: value}
    ))
  }

  function updateImage() {
    let index = Math.floor(Math.random() * 100)
    let url = memes[index].url

    setMemeContent(prev => (
      {
        ...prev,
        image: url
      }
    ))
  }

  return (
    <main>
      <div className = "form">
        <label>Top Text
          <input 
            type = "text" 
            name = "topText" 
            placeholder = "One does not simply"
            onChange = {handleChange}
            value = {memeContent.topText}
          />
        </label>

        <label>Bottom Text
          <input 
            type = "text" 
            name = "bottomText" 
            placeholder = "walk into mordor"
            onChange = {handleChange}
            value = {memeContent.bottomText}
          />
        </label>

        <button onClick = {updateImage}>Get a new image</button>
      </div>

      <div className = "meme">
        <img src = {memeContent.image} alt = "meme image" />
        <span className = "top">{memeContent.topText}</span>
        <span className = "bottom">{memeContent.bottomText}</span>
      </div>
    </main>
  )
}
