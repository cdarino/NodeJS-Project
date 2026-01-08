import Link from 'next/link';

export default function Header() {

 return (
 <>
       {/* This is our new header  */}
      <div className="sticky top-0">
        <div className = "flex justify-between border-b border-t pt-2" >
          <div className="ml-8 mb-4 mt-2">
            <span >
              <h3><strong>Dashboard</strong></h3>
            </span>
          </div>
            <nav className = "space-x-4 mr-16" >
              <Link href="/">Home</Link>
              <Link href="/about">About</Link>
              <Link href="/contact">Contact</Link>
            </nav>
          </div>
        </div>
       {/* End of Header and start of the main div */}
  </>
);
}