export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 py-8 mt-auto">
      <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8">
        
        {/* Left Section - Brand */}
        <div>
          <h1 className="text-2xl font-bold text-green-500">Cricket Lover</h1>
          <p className="mt-2 text-sm text-gray-400">
            Live cricket scores, commentary, and updates from around the world.
          </p>
        </div>

        {/* Middle Section - Links */}
        <div>
          <h2 className="text-lg font-semibold text-white mb-3">Quick Links</h2>
          <ul className="space-y-2 cursor-pointer flex flex-row md:flex-col gap-4">
            <li><a href="/" className="hover:text-green-400">Home</a></li>
            <li><a href="#" className="hover:text-green-400">Matches</a></li>
            <li><a href="#" className="hover:text-green-400">News</a></li>
            <li><a href="#" className="hover:text-green-400">Videos</a></li>
            <li><a href="#" className="hover:text-green-400">Rankings</a></li>
          </ul>
        </div>

        {/* Right Section - Social */}
        <div>
          <h2 className="text-lg font-semibold text-white mb-3">Follow Us</h2>
          <div className="flex space-x-4">
            <a href="#" className="hover:text-green-400">Facebook</a>
            <a href="#" className="hover:text-green-400">Twitter</a>
            <a href="#" className="hover:text-green-400">Instagram</a>
            <a href="#" className="hover:text-green-400">YouTube</a>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-700 mt-6 pt-4 text-center text-sm text-gray-500">
        © {new Date().getFullYear()} Cricket Lover. All rights reserved.
      </div>
    </footer>
  );
}
