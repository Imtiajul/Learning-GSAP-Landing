import gsap from "gsap";
import { ScrollTrigger, SplitText } from "gsap/all";

gsap.registerPlugin(ScrollTrigger, SplitText);


function App() {
  return (
    <>
      <div>
        <h1 className="text-4xl text-red-200">Hello Gsap!</h1>
       </div>
    </>
  )
}

export default App
