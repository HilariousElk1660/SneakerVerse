import Page from '../components/Landing Page/Page.jsx';
import Category from '../components/Category/Category.jsx';
import Featured from '../components/Featured/Featured.jsx';
import Quality from '../components/Quality/Quality.jsx';
import Footer from '../components/Footer/Footer.jsx';
import { useState } from "react"
import { ChatButton } from "../components/Assistant/ChatButton.jsx";
import { ChatModal } from "../components/Assistant/ChatModal.jsx";


function Home() {
  const [isChatModalOpen, setIsChatModalOpen] = useState(false)

  return (
    <>
      <Page />
      <Category />
      <Featured />
      <Quality />
      <Footer page="home" />

      <ChatButton onClick={() => setIsChatModalOpen(true)} />
      <ChatModal isOpen={isChatModalOpen} onClose={() => setIsChatModalOpen(false)}
      />
    </>
  )
}

export default Home
