import { 
  SideBarComponent, MainPageComponent, HeaderComponent, 
  DashboardContentComponent, DashboardCard } from '../middleware.jsx'
  
  
  
  export default function IntrabankConv() {
    return (
      <div className="flex h-screen bg-gray-100">
        {/* Main Content */}
        <MainPageComponent >
          {/* Top Header */}
          <HeaderComponent />
          {/* Dashboard Content */}
          <DashboardContentComponent>
            <DashboardCard
                title="Intrabank (Sterling to Sterling)" 
                cardCount={2}
                dashboardDataName="intrabank-conv"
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