import { 
  SideBarComponent, MainPageComponent, HeaderComponent, 
  DashboardContentComponent, DashboardCard } from '../middleware.jsx'



export default function IntrabankTAB() {
  return (
    <div className="flex h-screen bg-gray-100">
      {/* Main Content */}
      <MainPageComponent >
        {/* Top Header */}
        <HeaderComponent />
        {/* Dashboard Content */}
        <DashboardContentComponent>
          <DashboardCard
              title="TAB Intrabank Transactions" 
              cardCount={2}
              dashboardDataName="intrabank-tab"
              themes="#007BFF"
              customizations={{
                  revenueSection: false,
                  trendLineFill: true,
                  subcategories:{
                  hasSubCategories:{
                      "Intrabank": false,
                  }
                  }

              }}
          />
        </DashboardContentComponent>
      </MainPageComponent>
    </div>
  )
}