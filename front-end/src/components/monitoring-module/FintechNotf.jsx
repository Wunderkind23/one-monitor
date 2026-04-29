import { 
    SideBarComponent, MainPageComponent, HeaderComponent, 
    DashboardContentComponent, DashboardCard } from '../middleware.jsx'
  
  
  
  export default function FintechNotf() {
    return (
      <div className="flex h-screen bg-gray-100">
        {/* Main Content */}
        <MainPageComponent >
          {/* Top Header */}
          <HeaderComponent />
          {/* Dashboard Content */}
          <DashboardContentComponent>
            <DashboardCard
                title="Fintech Notifications" 
                cardCount={2}
                dashboardDataName="fintech-notifications"
                themes="#2D91FF"
                customizations={{
                    revenueSection: false,
                    trendLineFill: true,
                    subcategories:{
                    hasSubCategories:{
                        "Fintech": false,
                    }
                    }

                }}
            />
          </DashboardContentComponent>
        </MainPageComponent>
      </div>
    )
  }