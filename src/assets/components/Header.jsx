import { NavLink } from 'react-router-dom'

export default function Header() {
    const handleScroll = () => {
    const menuId = document.getElementById('menu');
    menuId.scrollIntoView({ behavior: 'smooth' })
  }

  const ScrollAbout = () => {
    const aboutId = document.getElementById('about');
    aboutId.scrollIntoView({ behavior: 'smooth' })
  }

  const ScrollContact = () => {
    const contactId = document.getElementById('contact');
    contactId.scrollIntoView({ behavior: 'smooth' })
  }
return (
    <header className="fixed top-0 left-0 w-full z-50 bg-black/60 text-white h-12">
      <nav className="flex items-center gap-5 h-full px-5">
        <NavLink to={"/"} className="hover:bg-amber-50 hover:text-black px-4 py-2">HOME</NavLink>
        <NavLink onClick={handleScroll} className="hover:bg-amber-50 hover:text-black px-4 py-2">MENU</NavLink>
        <NavLink onClick={ScrollAbout} className="hover:bg-amber-50 hover:text-black px-4 py-2">ABOUT</NavLink>
        <NavLink onClick={ScrollContact} className="hover:bg-amber-50 hover:text-black px-4 py-2">CONTACT</NavLink>
      </nav>
    </header>
  )
}
