import { useEffect, useState } from 'react';
import Loading from '../components/Loader/Loader.jsx';
import Navbar from '../components/Navbar/Navbar.jsx';
import SideNav from '../components/SideNav/SideNav.jsx';
import Products from '../components/Products/Products.jsx';
import Footer from '../components/Footer/Footer.jsx';

import { ChatButton } from "../components/Assistant/ChatButton.jsx";
import { ChatModal } from "../components/Assistant/ChatModal.jsx";


function Shop() {
    const [loading, setLoading] = useState(false);
    const [isChatModalOpen, setIsChatModalOpen] = useState(false)

    useEffect(() => {
        setLoading(true);
        setTimeout(() => {
            setLoading(false);
        }, 3000);
    }, [])

    return (
        <>
            {
                loading ?

                    <Loading />

                    :

                    <>
                        <SideNav />
                        <Products />
                        <Footer page="shop" />

                        <ChatButton onClick={() => setIsChatModalOpen(true)} />
                        <ChatModal isOpen={isChatModalOpen} onClose={() => setIsChatModalOpen(false)}
                        />
                    </>
            }
        </>
    );
}

export default Shop