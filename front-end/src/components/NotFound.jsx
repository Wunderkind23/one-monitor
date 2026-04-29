import { Home, ArrowLeft, Search } from "lucide-react"
import config from '../AppConfig.js';

const homePagePath = config["default-module"] + Object.keys(config["endpoints"]["oneMonitor_api_paths"])[0]

export default function NotFound() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 flex items-center justify-center p-4 ml-[3.0rem] sm:ml-[3.4rem]">
      <div className="w-full max-w-md text-center bg-white rounded-lg shadow-lg border border-slate-200">
        <div className="pt-8 pb-8 px-6">
          {/* Large 404 Text */}
          <div className="mb-6">
            <h1 className="text-8xl font-bold text-slate-300 mb-2">404</h1>
            <div className="w-16 h-1 bg-primary mx-auto rounded-full"></div>
          </div>

          {/* Error Message */}
          <div className="mb-8">
            <h2 className="text-2xl font-semibold text-slate-800 mb-3">Page Not Found</h2>
            <p className="text-slate-600 leading-relaxed">
              Oops! The page you're looking for seems to have wandered off. Don't worry, it happens to the best of us.
            </p>
          </div>

          {/* Action Buttons */}
          <div className="space-y-3">
           
            <button className="w-full bg-indigo-700 text-gray-100 hover:bg-primary/90 h-11 px-8 py-2 rounded-md font-medium transition-colors flex items-center justify-center"
            onClick={() => window.location.href = '/one-monitor-v2/'+ homePagePath}
            >
            <Home className="w-4 h-4 mr-2" />
            Go Home
            </button>
            
            <div className="flex gap-2">
              <button
                className="flex-1 border border-input bg-background hover:bg-accent hover:text-accent-foreground h-10 px-4 py-2 rounded-md font-medium transition-colors flex items-center justify-center"
                onClick={() => window.history.back()}
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Go Back
              </button>

              {/* <a href="/search" className="flex-1">
                <button className="w-full border border-input bg-background hover:bg-accent hover:text-accent-foreground h-10 px-4 py-2 rounded-md font-medium transition-colors flex items-center justify-center">
                  <Search className="w-4 h-4 mr-2" />
                  Search
                </button>
              </a> */}
            </div>
          </div>

          {/* Help Text */}
          <div className="mt-8 pt-6 border-t border-slate-200">
            <p className="text-sm text-slate-500">
              Need help?{" "}
              <a href="#" className="text-primary hover:underline">
                Contact EOAM@sterling.ng
              </a>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
