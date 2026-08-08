import Logo from "./Logo";
import Navigation from "./Navigation";
import SearchBar from "./SearchBar";
import HeaderActions from "./HeaderActions";
import MobileMenu from "./MobileMenu";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80">
      <div className="container mx-auto flex h-20 items-center">

        <MobileMenu />

        <Logo />

        <Navigation />

        <SearchBar />

        <HeaderActions />

      </div>
    </header>
  );
}