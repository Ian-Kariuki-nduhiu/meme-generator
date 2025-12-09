import TrollFace from "./assets/troll_face_no_bg.png"

export default function Header() {
  return (
    <header>
      <img src = {TrollFace} alt = "troll-face"/>
      <h1>Meme generator</h1>
    </header>
  )
}
