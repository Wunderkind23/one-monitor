import { 
  SideBarComponent, MainPageComponent, HeaderComponent, 
  DashboardContentComponent, DashboardCard } from '../middleware.jsx'
  
  
  
  export default function ProductTP() {
    return (
      <div className="flex h-screen bg-gray-100">
        {/* Main Content */}
        <MainPageComponent >
          {/* Top Header */}
          <HeaderComponent />
          {/* Dashboard Content */}
          <DashboardContentComponent>
            <DashboardCard
                title="Third Party Transactions" 
                cardCount={2}
                dashboardDataName="third-party"
                themes={["#4068E1", "#008080", "#5839D2"]}
                customizations={{
                    revenueSection: false,
                    trendLineFill: false,
                    subcategories:{
                    hasSubCategories:{
                        "Swift": false,
                        
                    }
                    },
                    undelivered: {
                    type: "table",
                    hasTabs: {
                        "Swift": true,
                        
                    },
                    tabData: {
                        "Swift": {"Undelivered":"status", "Others":"currency"},
                    }
                    }

                }}
            />
          </DashboardContentComponent>
        </MainPageComponent>
      </div>
    )
  }