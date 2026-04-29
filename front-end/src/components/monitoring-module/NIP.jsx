import { 
  SideBarComponent, MainPageComponent, HeaderComponent, 
  DashboardContentComponent, DashboardCard } from '../middleware.jsx'
// import { useGetData } from '../../hooks/useGetData.js';



export default function NIP() {

  return (
    <div className="flex h-screen bg-gray-100">
      {/* Main Content */}
      <MainPageComponent >
        {/* Top Header */}
        <HeaderComponent />
        {/* Dashboard Content */}
        <DashboardContentComponent> 
            <DashboardCard
              title="NIP Real-Time Dashboard"
              cardCount={2}
              dashboardDataName="home-page"
              customizations={{
                revenueSection: false,
                trendLineFill: false,
                subcategories:{
                  hasSubCategories:{
                      "NIP Inward": false,
                      "NIP Outward": false
                  }
                },
                undelivered: {
                  type: "bar",
                  hasTabs: {
                    "NIP Inward": false,
                    "NIP Outward": false,
                  },
                  tabData: {
                    "NIP Inward": {},
                    "NIP Outward": {},
                  }
                }

              }}
              // dashboardData= {pageData}
              // dashboardState = {isLoadingAll}
              // dashboardHaveError = {error}
              themes={["#10B981", "#14B8A6"]}
            />

            {/* <div>{pageData[0]==[]? pageData[0].overall.Products: null}</div>
                {isLoadingAll && <div>Loading...</div>}
                {error && <div>{error.message}</div>} */}
        </DashboardContentComponent>
      </MainPageComponent>
    </div>
  )
}