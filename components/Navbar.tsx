"use client"

import Link from "next/link"
import { useEffect, useState } from "react"
import { useTheme } from "next-themes"
import { Menu, Moon, Sun, Search, Bell, Film, Tv, List } from "lucide-react"
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
} from "@/components/ui/navigation-menu"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"

export function Navbar() {
  const { theme, setTheme } = useTheme()
  const [scrolled, setScrolled] = useState(false)
  const [mounted, setMounted] = useState(false)

  useEffect(() => setMounted(true), [])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10)
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  if (!mounted) {
    return <nav className="h-16 bg-background" />
  }

  return (
    <nav
      className={`sticky top-0 z-50 w-full transition-colors ${
        scrolled
          ? "bg-background/80 backdrop-blur-md shadow-sm"
          : "bg-background"
      }`}
    >
      <div className="container mx-auto flex items-center justify-between px-6 py-4">
        {/* Left: Logo */}
        <Link href="/" className="text-2xl font-bold text-accent">
          HFlix
        </Link>

        {/* Center: Desktop Nav */}
        <div className="hidden md:flex">
          <NavigationMenu>
            <NavigationMenuList className="space-x-8 text-lg font-medium">
              <NavigationMenuItem>
                <NavigationMenuLink asChild>
                  <Link href="/movies" className="hover:text-accent transition flex items-center gap-2">
                    <Film className="h-5 w-5" /> Movies
                  </Link>
                </NavigationMenuLink>
              </NavigationMenuItem>
              <NavigationMenuItem>
                <NavigationMenuLink asChild>
                  <Link href="/series" className="hover:text-accent transition flex items-center gap-2">
                    <Tv className="h-5 w-5" /> TV Series
                  </Link>
                </NavigationMenuLink>
              </NavigationMenuItem>
              <NavigationMenuItem>
                <NavigationMenuLink asChild>
                  <Link href="/my-list" className="hover:text-accent transition flex items-center gap-2">
                    <List className="h-5 w-5" /> My List
                  </Link>
                </NavigationMenuLink>
              </NavigationMenuItem>
            </NavigationMenuList>
          </NavigationMenu>
        </div>

        {/* Right: Desktop Actions */}
        <div className="hidden md:flex items-center gap-5">
          <Button variant="ghost" size="icon" className="hover:opacity-75" aria-label="Search">
            <Search className="h-5 w-5" />
          </Button>
          <Button variant="ghost" size="icon" className="hover:opacity-75" aria-label="Notifications">
            <Bell className="h-5 w-5" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            className="hover:opacity-75"
            aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
          >
            {theme === "dark" ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
          </Button>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Avatar className="cursor-pointer">
                <AvatarImage src="/avatar.png" alt="Account" />
                <AvatarFallback>N</AvatarFallback>
              </Avatar>
            </DropdownMenuTrigger>
            <DropdownMenuContent
              className="bg-card text-card-foreground w-48 animate-in fade-in-80 slide-in-from-top-2"
              align="end"
              sideOffset={8}
            >
              <DropdownMenuLabel>Account</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem>Profile</DropdownMenuItem>
              <DropdownMenuItem>Settings</DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem>Logout</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        {/* Mobile: Hamburger Dropdown */}
        <div className="md:hidden">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" aria-label="Open menu">
                <Menu className="h-6 w-6" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent
              className="bg-background text-foreground w-72 p-4 space-y-4 shadow-md rounded-xl animate-in fade-in-80 slide-in-from-top-2"
              align="end"
              sideOffset={12}
            >
              {/* Nav Links with icons */}
              <div className="flex flex-col space-y-3 text-lg font-medium">
                <Link href="/search" className="hover:text-accent transition flex items-center gap-2">
                  <Search className="h-5 w-5" /> Search
                </Link>
                <Link href="/movies" className="hover:text-accent transition flex items-center gap-2">
                  <Film className="h-5 w-5" /> Movies
                </Link>
                <Link href="/series" className="hover:text-accent transition flex items-center gap-2">
                  <Tv className="h-5 w-5" /> TV Series
                </Link>
                <Link href="/my-list" className="hover:text-accent transition flex items-center gap-2">
                  <List className="h-5 w-5" /> My List
                </Link>
              </div>

              <hr className="border-border" />

              {/* Account + Utilities */}
              <div className="flex items-center gap-3">
                <Avatar>
                  <AvatarImage src="/avatar.png" alt="Account" />
                  <AvatarFallback>N</AvatarFallback>
                </Avatar>
                <span className="font-medium">Account</span>
              </div>
              <div className="flex flex-col space-y-2">
                <Button variant="ghost" className="justify-start">
                  <Bell className="h-5 w-5 mr-2" /> Notifications
                </Button>
                <Button
                  variant="ghost"
                  className="justify-start"
                  onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                >
                  {theme === "dark" ? (
                    <>
                      <Sun className="h-5 w-5 mr-2" /> Light Mode
                    </>
                  ) : (
                    <>
                      <Moon className="h-5 w-5 mr-2" /> Dark Mode
                    </>
                  )}
                </Button>
                <Button variant="ghost" className="justify-start">
                  Logout
                </Button>
              </div>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </nav>
  )
}
