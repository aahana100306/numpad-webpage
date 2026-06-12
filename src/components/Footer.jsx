function Footer() {
  return (
    <footer className="border-t border-red-950 mt-24">

      <div className="max-w-7xl mx-auto px-8 py-10">

        <div className="flex flex-col md:flex-row justify-between items-center gap-4">

          <div>
            <h2 className="text-white font-bold uppercase tracking-wider">
              NUMPAD_CONTROLLER.exe
            </h2>

            <p className="text-gray-500 mt-2">
              STATUS: ONLINE
            </p>
          </div>

          <div className="text-gray-600 text-sm">
            © 2026 Team Numpad
          </div>

        </div>

      </div>

    </footer>
  );
}

export default Footer;