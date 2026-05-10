import { Head } from '@inertiajs/react'
import About from '../Components/About'
import Benefits from '../Components/Benefits'
import Faq from '../Components/Faq'
import Hero from '../Components/Hero'
import Howto from '../Components/Howto'
import Ingredients from '../Components/Ingredients'
import ProductFamily from '../Components/ProductFamily'
import Reviews from '../Components/Reviews'
import VideoStrip from '../Components/VideoStrip'
import SiteLayout from '../Layouts/SiteLayout'

function Home() {
  return (
    <>
      <Head title="Actimed — Tabiiy sog'liq mahsulotlari" />
      <Hero />
      <About />
      <Benefits />
      <Ingredients />
      <Howto />
      <Reviews />
      <VideoStrip />
      <Faq />
      <ProductFamily />
    </>
  )
}

Home.layout = (page: React.ReactNode) => <SiteLayout>{page}</SiteLayout>

export default Home
