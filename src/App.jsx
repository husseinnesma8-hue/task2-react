import ProfileCard from "./Components/ProfileCard"
import Omar from "./assets/omar elmokhatar.jpg"
import Ahmed from "./assets/ahmed tark.jpg"
import Sadat from "./assets/sadat.jpg"
import Counter from "./Components/Counter"
import LiveInput from "./Components/LiveInput"
import ProductCard from "./Components/ProductCard"
// import Task3 from "./Components/Task3"
import PostCard from "./Components/PostCard"

import Task6 from "./Components/Task6.jsx"
import OnlineStatus from "./Components/OnlineStatus.jsx"
import Notification from "./Components/Notification.jsx"
import ProductAvaliability from "./Components/ProductAvaliability.jsx"
import ExamResult from "./Components/ExamResult.jsx"

function App() {
  return (
    <>
    <div className="flex gap-6 mx-auto  max-w-6xl">
     <ProfileCard image={Omar} name={"Omar ElMokhatar."} jobTitle={"leader of libyan resistance."} description={"A man in an era when true man were rare.He was Very Intelligent,courageous and did not fear anything . He lived with pride and left impact will never forgot. "} /> 
     <ProfileCard image={Sadat} name={"Mohamed Anwer ElSadat."} jobTitle ={"President of Egypt."} description={"He was an Army officer and a truly brilliant leader in every sense of the word ."} />
     <ProfileCard image={Ahmed} name={"Ahmed Tarek."} jobTitle={"Businessman and Investor."} description={"Businessman ,i have never seen anyone like him in terms of strong personality ,confidence,remarkable mindset ."} />
    </div>
    <Counter/>
    <br />
    <LiveInput />
    <br />
    <ProductCard name="Laptop" price={500}/>
    <PostCard /> 
    {/* <Task3 /> */}
    <Task6 />
    <OnlineStatus />
    <Notification />
    <ProductAvaliability name="labtop" price={25000} />
    <ProductAvaliability name="laptop" price={25000} isAvaliable={true} />
    <ExamResult />
    </>
   
  )
}

export default App
