import { Button } from '../ui/button'

const Header = () => {
  return (
    <header className="fixed top-2 w-full  z-50">
      <div className="max-w-3xl mx-auto bg-white/10 backdrop-blur-2xl px-4 py-2 text-white text-sm font-medium rounded-full">
        <nav className="flex items-center justify-between">
          <div className="">Logo</div>
          <ul className="flex items-center gap-x-4">
            <li>Home</li>
            <li>About</li>
            <li>Contact</li>
          </ul>
          <div>
            <Button className="text-sm rounded-full">Log In</Button>
          </div>
        </nav>
      </div>
    </header>
  )
}

export default Header
