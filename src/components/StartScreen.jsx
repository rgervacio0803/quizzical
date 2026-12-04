import blobBottom from "../images/blobs1.png"
import blobTop from "../images/blobs2.png"


export default function StartScreen(props) {
   return (
    <section className="start-screen">
    <img src={blobTop} alt="blue colored blob" className="blob-top" />
    <h1 className="startscreen-text">Quizzical</h1>
    <p className="startscreen-para">Some description if needed</p>
    <button className="startscreen-button" onClick={props.startQuiz}>Start quiz</button>
    <img src={blobBottom} alt="" className="blob-bottom" />
    </section>
   ) 
}