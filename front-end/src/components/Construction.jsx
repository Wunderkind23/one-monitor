import { Home, ArrowLeft, Search } from "lucide-react"
import config from '../AppConfig.js';

const homePagePath = config["default-module"] + Object.keys(config["endpoints"]["oneMonitor_api_paths"])[0]

export default function Construction() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 flex items-center justify-center ml-[3.0rem] sm:ml-[3.4rem] p-4">
      <div className="w-full text-center">
        <div className="pt-8 pb-8 px-6">
          {/* Large 404 Text */}
          <div className="mb-6">
            <h1 className="text-4xl font-bold text-slate-300 mb-2">🚧 Page Under Construction 🚧</h1>
            <div className="w-16 h-1 bg-primary mx-auto rounded-full"></div>
          </div>

          {/* Error Message */}
          <div className="mb-8">
            <h5 className="text-2xl font-semibold text-slate-800 mb-3">Please check back soon</h5>
          </div>
          {/* Action Buttons */}
          <div className="space-y-3">
           
            <button className="w-full md:max-w-xs mx-auto bg-indigo-700 text-gray-100 hover:bg-primary/90 h-11 px-8 py-2 rounded-md font-medium transition-colors flex items-center justify-center"
            onClick={() => window.location.href = '/one-monitor-v2/'+ homePagePath}
            >
            <Home className="w-4 h-4 mr-2" />
            Go Home
            </button>
            
            <div className="flex gap-2 w-full md:max-w-xs mx-auto">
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
          <div className="mt-8 pt-6">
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
